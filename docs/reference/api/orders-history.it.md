# GET /orders-history

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/orders-history/)

Ritorna la storia dell'ordine compilata e supporta il filtro per tipo di attività, simbolo e numero di risultati.

## Parametri di Query

| Parametri | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `account_id` | raccomandato | Il conto salato UUID |
| `api_key` / `secret_key` | Condizionato | Credenziali quando `account_id` Non è usato |
| `passphrase` | Condizionato | Necessario per OKX e Bitget con credenziali diretti |
| `testnet` | Facoltativo | Il test o il bandiera |
| `asset_type` | Facoltativo | `spot` o `swap` |
| `symbol` | Facoltativo | Filtrare un simbolo |
| `limit` | Facoltativo | Il massimo di rilievi; default `100` |

## Esempio

```bash
curl -G http://127.0.0.1:38182/orders-history \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "asset_type=swap" \
  --data-urlencode "symbol=BTCUSDT" \
  --data-urlencode "limit=50"
```

## Campi della risposta

| Campo | Significato |
| --- | --- |
| `order_id` | Scambio di ordine ID |
| `symbol` | Il simbolo di scambio normalizzato |
| `side` | `buy` o `sell` |
| `position_side` | `long`, `short`o zero |
| `quantity` | quantità riempita |
| `price` | Il prezzo medio |
| `value` | Valore in valuta quota |
| `fee` / `fee_currency` | Tariffe e tasse di trading |
| `leverage` | Sviluppo di scambi, altrimenti zero |
| `margin_mode` | `cross`, `isolated`o zero |
| `asset_type` | `spot` o `swap` |
| `entry_price` | Il prezzo di ingresso quando lo scambio fornisce |
| `realized_pnl` | Il PnL realizzato quando lo scambio fornisce |
| `order_type` | `market`, `limit`Valore di cambio specifico normalizzato |
| `created_at` / `filled_at` | ISO 8601 UTC di tempo |

## Nota

- La risposta è rivolta come `ApiResponse<OrdersHistoryResponse>`.
- Questo punto finale è riempito. per gli ordini in attesa, utilizzare [GET /open-orders](open-orders.md).
