# GET /market/klines

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/market-klines/)

Ritorna la candela storica di OHLCV.

## Parametri di Query

| Parametri | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `symbol` | Sì | Il simbolo della query |
| `interval` | Facoltativo | Defatti per `1h`• Esempi di: `1m`, `5m`, `15m`, `1h`, `4h`, `1d` |
| `limit` | Facoltativo | Defatti per `200` |
| `before` | Facoltativo | Unicef in secondi; candele di fetta più vecchie di questo punto |

## Campi di candele

| Campo | Significato |
| --- | --- |
| `time` | Unico secondo |
| `open` | Prezzo aperto |
| `high` | Prezzo alto |
| `low` | Prezzo basso |
| `close` | Prezzo vicino |
| `volume` | Volume di |
