# POST /set-tpsl

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/set-tpsl/)

Erstellt Take-Profit und/oder Stop-Lose-Schutz für Spot- oder Swap-Positionen.

## Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `symbol` | Ja | Symbol zum Schutz |
| `asset_type` | Ja | `spot` oder `swap` |
| `side` | Ja | Schließende Richtung: `sell` für eine lange Schutzzeit, `buy` für kurze Schutz |
| `quantity` | Optional | Schutzgröße |
| `quantity_unit` | Optional | `base` oder `exchange` |
| `take_profit_price` | Bedingte | erforderlich, wenn nicht `stop_loss_price` ist vorhanden |
| `stop_loss_price` | Bedingte | erforderlich, wenn nicht `take_profit_price` ist vorhanden |
| `position_side` | Optional | Hedge-Modus `long` oder `short` |
| `account_id` | Empfohlen | Sparen Konto UUID |
| `api_key` / `secret_key` | Bedingte | Direktvertreter, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget mit direkten Glaubenswürdigkeiten |
| `testnet` | Optional | Demo oder Testnet |

## Antwortfelder

| Feld | Bedeutung |
| --- | --- |
| `exchange` | Wechseln Name |
| `symbol` | Schutzsymbol |
| `take_profit_order_id` | TP-Füße, wenn er |
| `stop_loss_order_id` | S. Bein ID, wenn er |

## Notizen

- Zumindest eine von `take_profit_price` oder `stop_loss_price` muss vorhanden sein.
- Einige Austausch implementieren TP/SL an der Position, anstatt als zwei unabhängige Bestellungen.
- Bybit Der Swap TP/SL erfordert eine bereits offene Position.
