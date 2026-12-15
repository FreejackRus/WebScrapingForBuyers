import { NarrationError } from "../domain/narration-error.js";
import {
  boundedString,
  MAX_CONTEXT_CHARS,
  MAX_RESPONSE_BYTES,
  object,
  StructuredNarrator,
  readResponse,
  UNTRUSTED_DATA_RULE,
} from "./structured-narrator.js";

// vLLM grammar backends do not support uniqueItems. The existing response
// parsers still validate ID uniqueness; omit this keyword only on the wire.
function schemaForVllm(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(schemaForVllm);
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) => key !== "uniqueItems")
    .map(([key, nested]) => [key, schemaForVllm(nested)]));
}

/** vLLM transport over the existing bounded prompts, parsers, grounding, and history. */
export class VllmAnalysisNarrator extends StructuredNarrator {
  override readonly name: string;

  constructor(
    protected readonly baseUrl: string,
    protected readonly model: string,
    private readonly apiKey?: string,
    private readonly sampling: { temperature: number; top_p: number; top_k?: number; min_p?: number; presence_penalty?: number } = { temperature: 0.3, top_p: 0.8 },
  ) {
    super();
    this.name = `vLLM · ${model}`;
  }

  protected override async chatJson(
    system: string,
    userPayload: unknown,
    format: Record<string, unknown>,
    signal?: AbortSignal,
    extraHeaders: Record<string, string> = {},
  ): Promise<unknown> {
    const userContent = JSON.stringify(userPayload);
    if (userContent.length > MAX_CONTEXT_CHARS) throw new NarrationError("context_limit");
    const schema = object(schemaForVllm(format));
    const properties = object(schema.properties);
    if (userPayload && typeof userPayload === "object" && "trustedContext" in userPayload
      && userPayload.trustedContext && "offerIds" in properties) {
      // Grounded explanations must cite their facts. Free-form warnings cannot
      // introduce facts that are absent from the server's selected cards.
      schema.required = [...new Set([...(Array.isArray(schema.required) ? schema.required : []), "offerIds"])];
      schema.properties = { ...properties, warnings: { ...object(properties.warnings), maxItems: 0 } };
    }
    try {
      const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}/chat/completions`, {
        method: "POST",
        headers: {
          ...extraHeaders,
          "Content-Type": "application/json",
          ...(this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {}),
        },
        signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(120_000)]) : AbortSignal.timeout(120_000),
        body: JSON.stringify({
          model: this.model,
          stream: false,
          ...this.sampling,
          max_tokens: 1_024,
          chat_template_kwargs: { enable_thinking: false },
          response_format: {
            type: "json_schema",
            json_schema: { name: "analysis_response", strict: true, schema },
          },
          messages: [
            { role: "system", content: `${UNTRUSTED_DATA_RULE}${system}` },
            { role: "user", content: userContent },
          ],
        }),
      });
      if (!response.ok) {
        await response.body?.cancel();
        throw new NarrationError("unavailable");
      }
      const payload = object(await readResponse(response));
      if (!Array.isArray(payload.choices) || payload.choices.length !== 1) {
        throw new NarrationError("invalid_response");
      }
      const choice = object(payload.choices[0]);
      if (choice.finish_reason !== "stop") throw new NarrationError("incomplete");
      const message = object(choice.message);
      if (message.role !== "assistant") throw new NarrationError("invalid_response");
      const content = boundedString(message.content, MAX_RESPONSE_BYTES);
      try {
        return JSON.parse(content) as unknown;
      } catch {
        throw new NarrationError("invalid_response");
      }
    } catch (error) {
      if (error instanceof NarrationError) throw error;
      throw new NarrationError(
        error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError")
          ? "timeout"
          : "unavailable",
      );
    }
  }
}
