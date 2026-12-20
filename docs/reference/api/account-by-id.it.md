# /accounts/:id

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/account-by-id/)

Questo percorso aggiornamento o cancella un account salvato da UUID.

## PUT /accounts/:id

Utilizza lo stesso corpo di richiesta come la creazione del conto: `name`, `exchange`, `api_key`, `secret_key`Opzionale `passphrase`e opzionale `testnet`.

La forma di risposta:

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

Rimuovere il conto salvato.

La forma di risposta:

```json
{ "ok": true }
```

## Nota

- La attuale realizzazione è tornata JSON per il successo; non ritorna HTTP 204.
- Il `:id` Il segmento deve essere un conto salvato UUID.
