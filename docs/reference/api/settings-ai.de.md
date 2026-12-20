# /settings/ai

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/settings-ai/)

Die lokalen AI-Anbieterinstellungen für die eingebauten UI und lokale Automatisierung.

## GET /settings/ai

Rückkehr der Rückschlüssel JSONoder `{}` Wenn noch nichts gespeichert ist.

## POST /settings/ai

Speichern Sie die Rohr JSON Körper und Rückkehr:

```json
{ "ok": true }
```

## Aktuelle UI Payload Form

Der lokale UI schreibt derzeit diese Objektform:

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

## Notizen

- Der Täter speichert diesen Körper als unsichtbar JSONEs setzt keine strenge Schema ein.
- Gebrauch [POST /ai/proxy](ai-proxy.md) Für die tatsächlichen Outbound-Aufforderung.
