# /settings/ai

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/settings-ai/)

Persiste le impostazioni del fornitore di AI locale per gli interfacci interattivi e le caratteristiche di automatizzazione locale.

## GET /settings/ai

Ritorna il salvataggio JSONo `{}` Quando non è ancora stato conservato nulla.

## POST /settings/ai

Il riso è JSON Il corpo e il ritorno:

```json
{ "ok": true }
```

## Modalità di pagamento

Il locale UI scrive attualmente questo oggetto:

```json
{
  "defaultId": "profile-1",
  "profiles": [
    {
      "id": "profile-1",
      "name": "Primary model",
      "baseUrl": "https://api.example.com/v1",
      "apiKey": "sk-...",
      "model": "gpt-5.4",
      "systemInstruction": "You are a trading assistant."
    }
  ]
}
```

## Nota

- Il responsabile del processo lo sta rivelando opaco JSONNon si applica un regime rigoroso.
- Utilizzo [POST /ai/proxy](ai-proxy.md) Per le richieste di outbound.
