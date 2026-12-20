# POST /ai/proxy

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/ai-proxy/)

Proxies uno outbound AI HTTP richiesta dal giudice locale.

## Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `url` | Sì | URL di upstream |
| `headers` | Sì | String-to-string mappa di capo |
| `body` | Sì | Arbitrato JSON Il corpo richiesto |

## Esempio

```json
{
  "url": "https://api.example.com/v1/chat/completions",
  "headers": {
    "Authorization": "Bearer sk-..."
  },
  "body": {
    "model": "gpt-5.4",
    "messages": [
      { "role": "user", "content": "Summarize BTC market structure." }
    ]
  }
}
```

## Il comportamento di risposta

- Il reato ritorna al upstream HTTP Il codice di stato.
- L’esecutore restituisce il corpo di risposta ascendente.
- Questa strada non ha risposte `ApiResponse<T>`.

## Nota

- Il trader si ritira fino a tre volte quando il upstream ritorna HTTP `529`.
- Questo è un percorso di aiuto locale; tenere segreti di terze parti solo sulla macchina locale.
