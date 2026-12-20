# GET /market/ticker

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/market-ticker/)

Wieder ein normalisiertes Tickerspiel.

## Query Parameter

| Parameter | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `symbol` | Ja | Symbol für Query |

## Antwortfelder

| Feld | Bedeutung |
| --- | --- |
| `symbol` | Normalisiertes Symbol |
| `last` | Der letzte verkaufte Preis |
| `change_24h` | 24 Stunden Prozentsatzwechsel |
| `high_24h` | 24h hoch |
| `low_24h` | 24h niedriger |
| `volume_24h` | 24h Volumen |
