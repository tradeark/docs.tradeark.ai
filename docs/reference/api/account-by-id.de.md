# /accounts/:id

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/account-by-id/)

Dieser Weg aktualisiert oder löscht ein gespeichertes Konto durch UUID.

## PUT /accounts/:id

Verwenden Sie das gleiche Antragsorgan wie die Konto-Erstellung: `name`, `exchange`, `api_key`, `secret_key`Optional `passphrase`und Optional `testnet`.

Antwortform ist:

```json
{
  "account": {
    "id": "ACCOUNT_UUID",
    "name": "Updated account",
    "exchange": "okx",
    "api_key_masked": "ABCD...WXYZ",
    "testnet": false
  }
}
```

## DELETE /accounts/:id

Löschen Sie das gespeicherte Konto.

Antwortform ist:

```json
{ "ok": true }
```

## Notizen

- Die aktuelle Umsetzung kehrt zurück JSON für den Erfolg gelöscht; es kehrt nicht zurück HTTP 204.
- Die `:id` Das Segment muss ein gespartes Konto sein UUID.
