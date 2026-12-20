# POST /cancel-tpsl

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/cancel-tpsl/)

Widerrufen TP und/oder SL Schutz durch `/set-tpsl`.

## Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `symbol` | Ja | Schutzsymbol |
| `asset_type` | Ja | `spot` oder `swap` |
| `position_side` | Optional | Hedge-Modus, wenn der Austausch es braucht |
| `take_profit_order_id` | Bedingte | TP Fuß ID |
| `stop_loss_order_id` | Bedingte | Füße ID |
| `account_id` | Empfohlen | Sparen Konto UUID |
| `api_key` / `secret_key` | Bedingte | Direktvertreter, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget mit direkten Glaubenswürdigkeiten |
| `testnet` | Optional | Demo oder Testnet |

## Notizen

- Für die meisten Austauschs ist mindestens ein Bestell-ID erforderlich.
- Bybit Swap ist die Ausnahme: Der Händler ermöglicht Positionslevel Clearing ohne explicite Bestell-IDs.
