# POST /cancel-order

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/cancel-order/)

Eine offene nicht-TP/SL Bestellung wird abgeschafft.

## Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `symbol` | Ja | Symbol der ursprünglichen Ordnung |
| `asset_type` | Ja | `spot` oder `swap` |
| `order_id` | Ja | Bestell-ID zurückgegeben `/place-order` oder aufgeführt `/open-orders` |
| `order_kind` | Optional | `regular` oder `conditional` |
| `account_id` | Empfohlen | Sparen Konto UUID |
| `api_key` / `secret_key` | Bedingte | Direktvertreter, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget mit direkten Glaubenswürdigkeiten |
| `testnet` | Optional | Demo oder Testnet |

## Antwort

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "symbol": "SOL-USDT-SWAP",
    "order_id": "3500631285938315264"
  }
}
```

## Notizen

- Gebrauch `order_kind=conditional` wenn die Aufrufe von Eintrittsentscheidungen durch [GET /open-orders](open-orders.md).
- TP/SL-Beträge verwenden einen anderen Endpunkt: [POST /cancel-tpsl](cancel-tpsl.md).
