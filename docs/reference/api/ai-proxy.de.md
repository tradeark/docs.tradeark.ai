# POST /ai/proxy

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/ai-proxy/)

Proxies ein Outbound HTTP Ersuchen durch den lokalen Exekutiv.

## Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `url` | Ja | Vollständige Upstream URL |
| `headers` | Ja | String-to-String Header Karte |
| `body` | Ja | Arbitrierung JSON Anfrage Körper |

## Beispiel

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

## Reaktion Verhalten

- Der Exekutor kehrt zurück HTTP Statuscode zu finden.
- Der Exekutor kehrt den Upstream-Reaktionsorgan zurück.
- Diese Route bringt keine Antworten `ApiResponse<T>`.

## Notizen

- Der Händler geht bis zu dreimal zurück, wenn der Upstream zurückkommt HTTP `529`.
- Dies ist eine lokale Helferroute; Sie bewahren Drittanbieter-Geheimnisse nur auf der lokalen Maschine.
