# Переход Price Radar на vLLM

## Контур

Analysis использует `AI_PROVIDER=vllm`, `VLLM_BASE_URL=http://vllm:8000/v1`,
`VLLM_MODEL=procurement-qwen3.8-27b`, необязательный `VLLM_API_KEY`.
Маршруты чата, детерминированные действия, grounding и обработка ошибок сохранены.
Поддерживается только vLLM. Для отключения Harness задайте `AI_HARNESS=direct`
и выпустите Analysis через `scripts/deploy.sh` из проверенного коммита.
Для запуска сервиса модели нужен профиль `vllm` и свободная видеокарта.
Проверяйте доступность модели отдельным запросом к копайлоту.

## Проверки

- RED 74a194b6 → GREEN 4e11831b: OpenAI-compatible transport/config,
  bounded response, timeout, completed assistant response, проверка ID.
- Review выявил несовместимое `uniqueItems`: RED 968b5729, 8 focused GREEN.
  Ключ убирается только из wire schema, повторные ID по-прежнему отклоняются.
- Compose проверяется через `docker compose ... --profile vllm config --quiet`
  с тестовыми секретами. CLI flags проверены на фактическом образе с GPU.
- Не обещаем ускорение относительно Ollama без сопоставимого замера; FP8,
  контекст, cold/warm запуск и параллельность влияют на результаты.

## Фактический выпуск 2026-10-12

Analysis deployed ref `065d4671`; health сообщает vLLM. 530 тестов,
typecheck/build, независимое review прошли. Реальная модель: 17/17 fixture
сценариев; live NETLAB API прошёл поиск → OEM → наличие → объяснение →
сравнение моделью, ссылки проверены. Доказательства в `docs/research/2026-10-12-vllm-*.json`.
Chrome сохранил время старта 2026-10-09T10:34:50.915918994Z.
Модель не загружалась на локальной машине. UI не менялся; проверка этого
выпуска выполнена через авторизованный API, без браузерного повтора.
