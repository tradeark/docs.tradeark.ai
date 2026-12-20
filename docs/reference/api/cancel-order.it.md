# POST /cancel-order

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/cancel-order/)

Cancellazione di un ordine non-TP/SL aperto.

## Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `symbol` | Sì | Il simbolo dell’ordine originale |
| `asset_type` | Sì | `spot` o `swap` |
| `order_id` | Sì | Il ritorno di ordine `/place-order` o elencati in `/open-orders` |
| `order_kind` | Facoltativo | `regular` o `conditional` |
| `account_id` | raccomandato | Il conto salato UUID |
| `api_key` / `secret_key` | Condizionato | Credenziali quando `account_id` Non è usato |
| `passphrase` | Condizionato | Necessario per OKX e Bitget con credenziali diretti |
| `testnet` | Facoltativo | Il test o il bandiera |

## Risposta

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

## Nota

- Utilizzo `order_kind=conditional` Quando il cancello di un'ordine di ingresso è stato [GET /open-orders](open-orders.md).
- Gli ordini TP/SL utilizzano un punto di fine diverso: [POST /cancel-tpsl](cancel-tpsl.md).
