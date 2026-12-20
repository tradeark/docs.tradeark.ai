# GET /market/tickers

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/market-tickers/)

Ritorna una mappa di simbolo al prezzo finale per molti strumenti contemporaneamente.

## Parametri di Query

| Parametri | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `asset_type` | Facoltativo | `spot` o `swap` |

## La forma di risposta

```json
{
  "success": true,
  "exchange": "bybit",
  "tickers": {
    "BTCUSDT": "64000.1",
    "ETHUSDT": "3100.2"
  }
}
```

## Nota

- Questo percorso restituisce solo i prezzi più recenti, non i campi single-ticker più ricchi da [GET /market/ticker](market-ticker.md).
