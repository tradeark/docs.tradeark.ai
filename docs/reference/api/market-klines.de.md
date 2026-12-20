# GET /market/klines

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/market-klines/)

Zurück der historischen OHLCV-Kleuchten.

## Query Parameter

| Parameter | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `symbol` | Ja | Symbol für Query |
| `interval` | Optional | Defekte zu `1h`• Beispiele : `1m`, `5m`, `15m`, `1h`, `4h`, `1d` |
| `limit` | Optional | Defekte zu `200` |
| `before` | Optional | Unix-Timestamp in Sekunden; Fettchbrillen älter als dieses Punkt |

## Candle Felder

| Feld | Bedeutung |
| --- | --- |
| `time` | Unix Sekunden |
| `open` | Öffnung Preis |
| `high` | hohe Preise |
| `low` | Niedriger Preis |
| `close` | Nahe Preis |
| `volume` | Volume |
