# POST /cancel-open-orders

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/cancel-open-orders/)

Es kann ein Symbol oder das ganze Konto zielen und kann optionell TP/SL-Bestellungen enthalten.

## Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `symbol` | Optional | - Einschränkung auf ein Symbol |
| `asset_type` | Optional | `spot` oder `swap`• Vermeiden Sie beide |
| `include_tpsl` | Optional | Defekte zu `true` |
| `max_parallel` | Optional | Konkurs-Hinzug für Fallback-Bekündigung |
| `account_id` | Empfohlen | Sparen Konto UUID |
| `api_key` / `secret_key` | Bedingte | Direktvertreter, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget mit direkten Glaubenswürdigkeiten |
| `testnet` | Optional | Demo oder Testnet |

## Antwortfelder

| Feld | Bedeutung |
| --- | --- |
| `exchange` | Wechseln Name |
| `total` | Gesamtbewertung |
| `cancelled` | Zahl erfolgreich gelöscht |
| `failed` | Die Zahl, die versagt |
| `errors` | Fehlstring Aggregate |
| `results[]` | Per-Order Ergebnisse |

Jeder `results[]` Das Element enthält `order_id`, `symbol`, `kind`, `success`und Optional `message`.

## Notizen

- Dies ist die schnellste Reinigungsroute, wenn Sie die laufenden Bestellungen eines Kontos vor dem Wiederstart der Automatisierung abschalten müssen.
- `kind` ist `order` oder `tpsl` In der Per-Row-Resultate
