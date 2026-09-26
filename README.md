# Prompt Injection Scanner

![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white)

Prompt Injection Scanner scores prompt-injection risk using a lightweight pattern scanner.

## Quick start

```bash
python -m prompt_injection_scanner.server --port 5173
```

Open http://localhost:5173

## API

- POST `/api/scan` `{ "text": "" }`

