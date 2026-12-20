# GET /orders-history

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/orders-history/)

Ersetzt die gefüllte Bestellgeschichte und unterstützt Filterung durch Vermögenstyp, Symbol und Ergebniszahlen.

## Query Parameter

| Parameter | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `account_id` | Empfohlen | Sparen Konto UUID |
| `api_key` / `secret_key` | Bedingte | Direktvertreter, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget mit direkten Glaubenswürdigkeiten |
| `testnet` | Optional | Demo oder Testnet |
| `asset_type` | Optional | `spot` oder `swap` |
| `symbol` | Optional | Filter zu einem Symbol |
| `limit` | Optional | Maximale Runden; Default `100` |

## Beispiel

```bash
curl -G http://127.0.0.1:38182/orders-history \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "asset_type=swap" \
  --data-urlencode "symbol=BTCUSDT" \
  --data-urlencode "limit=50"
```

## Antwortfelder

| Feld | Bedeutung |
| --- | --- |
| `order_id` | Exchange-Betrieb ID |
| `symbol` | Standardisiertes Symbol |
| `side` | `buy` oder `sell` |
| `position_side` | `long`, `short`oder null |
| `quantity` | Füllung Menge |
| `price` | Durchschnittlicher Preis |
| `value` | Füllte Wert in Quittum |
| `fee` / `fee_currency` | Handelsgebühr und Gebührvermögen |
| `leverage` | Schaltfläche für Swap Füllungen, sonst null |
| `margin_mode` | `cross`, `isolated`oder null |
| `asset_type` | `spot` oder `swap` |
| `entry_price` | Eintrittskurs, wenn der Austausch es bietet |
| `realized_pnl` | PnL realisiert, wenn der Austausch es |
| `order_type` | `market`, `limit`, oder gewöhnlich ausgetauschtes Wert |
| `created_at` / `filled_at` | ISO 8601 UTC Zeitzahl |

## Notizen

- Die Antwort wird wie `ApiResponse<OrdersHistoryResponse>`.
- Dieser Endpunkt ist vollständig orientiert. Für aktuelle Bestellungen, verwenden Sie [GET /open-orders](open-orders.md).
