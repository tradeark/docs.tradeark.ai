# GET /market/tickers

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/market-tickers/)

Er gibt eine Karte des Symbols zum letzten Preis für viele Instrumente gleichzeitig zurück.

## Query Parameter

| Parameter | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `asset_type` | Optional | `spot` oder `swap` |

## Antwortform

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

## Notizen

- Diese Route gibt nur die letzten Preise zurück, nicht die reichsten Einzigarrenfelder von [GET /market/ticker](market-ticker.md).
