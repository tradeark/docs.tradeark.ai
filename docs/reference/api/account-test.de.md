# /accounts/test

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/account-test/)

Testet Rohwechselkreditials ohne sie zu sparen.

## POST /accounts/test

### Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `api_key` | Ja | Ablenkung von Feuer |
| `secret_key` | Ja | Feuerwechsel |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget |
| `testnet` | Optional | Demo oder Testnet |

### Antwort

```json
{ "ok": true }
```

oder

```json
{ "ok": false, "message": "exchange returned an authentication error" }
```

## Notizen

- Der Exekutor validiert die Glaubwürdigkeiten, indem er versucht, eine Balance zu lesen.
- Ein erfolgloser Austauschstest kann noch zurückkehren HTTP 200 mit `ok=false`.
