# PromptGuard

PromptGuard scores prompt-injection risk using a lightweight pattern scanner.

## Quick start

```bash
python -m app.server --port 5173
```

Open http://localhost:5173

## API

- POST `/api/scan` `{ "text": "" }`

