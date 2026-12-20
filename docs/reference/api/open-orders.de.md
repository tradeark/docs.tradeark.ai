# GET /open-orders

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/open-orders/)

Zurück gelangt derzeit nicht-TP/SL Bestellungen. Sie können optionell durch den Asset Typ und das Symbol filtern.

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
| `order_id` | Exchange-Betrieb ID |
| `symbol` | Standardisiertes Symbol |
| `order_type` | `market` oder `limit` |
| `order_kind` | `regular` oder `conditional` Wenn er bereitgestellt |
| `side` | `buy` oder `sell` |
| `price` | Preisgrenze, wenn es |
| `trigger_price` | Trigger Preis für Bedingungen Einträge |
| `quantity` | Anforderte Menge |
| `filled_quantity` | bereits gefüllte Menge |
| `status` | Offene Ordnung |
| `asset_type` | `spot` oder `swap` |
| `position_side` | `long`, `short`oder null |
| `created_at` | ISO 8601 UTC Zeitstamp |

## Notizen

- Gebrauch [POST /cancel-order](cancel-order.md) mit `order_id` Eine Reihe abgeben.
- Bedingte Eintrittsbestellungen können hier angezeigt werden `order_kind=conditional`.
