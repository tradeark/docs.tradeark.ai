# /accounts/test

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/account-test/)

Testare le credenziali di scambio crudo senza risparmiarle.

## POST /accounts/test

### Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `api_key` | Sì | Cambiamento di chiavi |
| `secret_key` | Sì | Il segreto di scambio |
| `passphrase` | Condizionato | Necessario per OKX e Bitget |
| `testnet` | Facoltativo | Il test o il bandiera |

### Risposta

```json
{ "ok": true }
```

o

```json
{ "ok": false, "message": "exchange returned an authentication error" }
```

## Nota

- L’esecutore valida le credenziali cercando una lettura di equilibrio.
- Un test di scambio fallito può ancora tornare HTTP 200 con `ok=false`.
