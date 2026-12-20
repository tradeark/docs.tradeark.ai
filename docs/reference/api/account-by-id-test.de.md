# /accounts/:id/test

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/account-by-id-test/)

Testet ein gespeichertes Konto UUID.

## GET /accounts/:id/test

Kein Körper ist erforderlich.

### Antwort

Die Reaktionsform ist die gleiche wie `/accounts/test`:

```json
{ "ok": true }
```

oder

```json
{ "ok": false, "message": "account not found or exchange rejected the credentials" }
```

## Notizen

- Vermisse Konten geben eine nicht gefundene Antwort zurück, bevor ein Austauschruf stattfindet.
- Eine erfolgreiche Validierung zeigt nur, dass die gespeicherten Zertifikate im Zeitpunkt des Tests Balanzen lesen können.
