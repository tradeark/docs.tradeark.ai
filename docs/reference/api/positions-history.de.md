# GET /positions-history

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/positions-history/)

Zurück geschlossener Swap-Positionshistorie. Dies ist eine Positions-Level-Systemgeschichte anstatt per-Full-Positiongeschichte.

## Query Parameter

| Parameter | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `account_id` | Empfohlen | Sparen Konto UUID |
| `api_key` / `secret_key` | Bedingte | Direktvertreter, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget mit direkten Glaubenswürdigkeiten |
| `testnet` | Optional | Demo oder Testnet |
| `symbol` | Optional | Filter ein Symbol |
| `limit` | Optional | Maximale Runden; Default `100` |

## Antwortfelder

| Feld | Bedeutung |
| --- | --- |
| `position_id` | Exchange-Rekord oder Position ID |
| `symbol` | Standardisiertes Symbol |
| `direction` | `long` oder `short` |
| `quantity` | Schlossene Größe |
| `entry_price` | Eintrittskurs, wenn der Austausch es enthält |
| `exit_price` | Ausgangpreis |
| `realized_pnl` | Gewinne oder Verluste |
| `fee` / `fee_currency` | Gebühren und Gebühren Asset |
| `leverage` | Positionelle Laufzeit, wenn verfügbar |
| `margin_mode` | `cross`, `isolated`oder null |
| `opened_at` | Öffnungszeit, wenn der Austausch es bietet |
| `closed_at` | Zeit in der Nähe |

## Notizen

- Dieser Endpunkt ist für `swap` Geschichte nur.
- Die Austausch unterscheidet sich in der Menge historischer Metadaten, die sie enthüllen. `entry_price` und `opened_at` Es kann null sein.
