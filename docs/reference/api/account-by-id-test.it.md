# /accounts/:id/test

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/account-by-id-test/)

Testare un account salvato UUID.

## GET /accounts/:id/test

Non è necessario alcun corpo.

### Risposta

La forma di risposta è la stessa `/accounts/test`:

```json
{ "ok": true }
```

o

```json
{ "ok": false, "message": "account not found or exchange rejected the credentials" }
```

## Nota

- I conti mancati restituiscono una risposta non trovata prima che accada qualsiasi chiamata di cambio.
- La validazione di successo dimostra solo che le credenziali memorizzate possono leggere i bilanci al momento del test.
