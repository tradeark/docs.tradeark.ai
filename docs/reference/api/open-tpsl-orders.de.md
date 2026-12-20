# GET /open-tpsl-orders

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/open-tpsl-orders/)

Zurück in der Zeit auf Take-Profit und Stop-Lost Bestellungen.

## Query Parameter

| Parameter | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `account_id` | Empfohlen | Sparen Konto UUID |
| `api_key` / `secret_key` | Bedingte | Direktvertreter, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget mit direkten Glaubenswürdigkeiten |
| `testnet` | Optional | Demo oder Testnet |
| `asset_type` | Optional | `spot` oder `swap` |
| `symbol` | Optional | Filter ein Symbol |

## Antwortfelder

| Feld | Bedeutung |
| --- | --- |
| `order_id` | TP/SL Order ID |
| `symbol` | Standardisiertes Symbol |
| `tp_trigger_price` | Take-profit-Preis, wenn es vorliegt |
| `sl_trigger_price` | Stop-Lost-Trigger Preis, wenn vorhanden |
| `side` | Schließende Richtung |
| `quantity` | Schutzmenge oder Null für den vollständigen Schutz |
| `asset_type` | `spot` oder `swap` |
| `position_side` | `long`, `short`oder null |
| `created_at` | ISO 8601 UTC Zeitstamp |

## Notizen

- Gebrauch [POST /cancel-tpsl](cancel-tpsl.md) Eine oder beide Beine abgeben.
- Bybit Swap TP/SL ist Position-Level, so dass einige Runden verpassen können `quantity`.
