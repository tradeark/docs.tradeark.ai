# GET /market/symbols

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/market-symbols/)

Zurück der handelsfähigen Symbolliste aus den öffentlichen Api.

## Query Parameter

| Parameter | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `asset_type` | Optional | `spot` oder `swap` |

## Antwortfelder

| Feld | Bedeutung |
| --- | --- |
| `symbol` | Normalisiertes Symbol |
| `base` / `quote` | Basis und Quote |
| `asset_type` | `spot` oder `swap` |
| `exchange` | Wechseln Slug |
| `contract_size` | Basisvermögen pro Vertrag; `1` für Spot |
| `volume_usd_24h` | Umfang von 24 Stunden USD |

## Notizen

- Der Exekutor verfasst die Symbollisten für fünf Minuten, um den Wechsellast zu reduzieren.
- Dieses Endpunkt ist öffentlich und erfordert keine Bestätigung.
