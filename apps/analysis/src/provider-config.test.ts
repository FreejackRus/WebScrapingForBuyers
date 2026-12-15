import { afterEach, describe, expect, it, vi } from "vitest";

import { buildAnalysisApp } from "./app.js";

const apps: Array<ReturnType<typeof buildAnalysisApp>> = [];

afterEach(async () => {
  vi.unstubAllEnvs();
  await Promise.all(apps.splice(0).map((app) => app.close()));
});

describe("analysis provider configuration", () => {
  it("runs the local vLLM narrator through DeepSeek Harness when selected", async () => {
    vi.stubEnv("AI_PROVIDER", "vllm");
    vi.stubEnv("AI_HARNESS", "deepseek");
    vi.stubEnv("VLLM_BASE_URL", "http://vllm:8000/v1");
    vi.stubEnv("VLLM_MODEL", "Qwen/Qwen3");
    const app = buildAnalysisApp();
    apps.push(app);
    expect((await app.inject({ method: "GET", url: "/health" })).json().provider)
      .toBe("DeepSeek Harness · vLLM · Qwen/Qwen3");
  });

  it.each(["unknown", "pi"])("rejects unsupported harness %s", (harness) => {
    vi.stubEnv("AI_HARNESS", harness);
    expect(() => buildAnalysisApp()).toThrow(/AI_HARNESS/);
  });

  it("requires explicit local vLLM configuration for DeepSeek Harness", () => {
    vi.stubEnv("AI_HARNESS", "deepseek");
    vi.stubEnv("AI_PROVIDER", "ollama");
    expect(() => buildAnalysisApp()).toThrow(/AI_HARNESS|AI_PROVIDER/);
  });

  it("selects vLLM explicitly", async () => {
    vi.stubEnv("AI_PROVIDER", "vllm");
    vi.stubEnv("VLLM_BASE_URL", "http://vllm:8000/v1");
    vi.stubEnv("VLLM_MODEL", "Qwen/Qwen3");
    vi.stubEnv("VLLM_API_KEY", "local-token");
    const app = buildAnalysisApp();
    apps.push(app);
    expect((await app.inject({ method: "GET", url: "/health" })).json().provider).toBe("vLLM · Qwen/Qwen3");
  });

  it("ignores old environment variables when AI is disabled", async () => {
    vi.stubEnv("AI_PROVIDER", "");
    vi.stubEnv("OLLAMA_BASE_URL", "http://ollama:11434");
    vi.stubEnv("OLLAMA_MODEL", "qwen3.8:27b-q8_0");
    const app = buildAnalysisApp();
    apps.push(app);
    expect((await app.inject({ method: "GET", url: "/health" })).json().provider).toBe("Анализ Price Radar без AI");
  });

  it.each([
    ["missing vLLM URL", { AI_PROVIDER: "vllm", VLLM_BASE_URL: "", VLLM_MODEL: "qwen" }],
    ["missing vLLM model", { AI_PROVIDER: "vllm", VLLM_BASE_URL: "http://vllm/v1", VLLM_MODEL: "" }],
    ["retired provider", { AI_PROVIDER: "ollama", OLLAMA_MODEL: "old", OLLAMA_BASE_URL: "http://legacy" }],
    ["unknown provider", { AI_PROVIDER: "paid-cloud" }],
  ])("fails explicitly for %s", (_case, env) => {
    for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value);
    expect(() => buildAnalysisApp()).toThrow(/AI_PROVIDER|VLLM_/);
  });
});
