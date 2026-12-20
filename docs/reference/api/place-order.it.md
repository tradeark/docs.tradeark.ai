# POST /place-order

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/place-order/)

Posizione di ordine o scambio. `/order` Un legame che chiama lo stesso operatore.

## Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `symbol` | Sì | Il coppia di trading come `BTCUSDT` o `BTC/USDT` |
| `asset_type` | Sì | `spot` o `swap` |
| `side` | Sì | `buy` o `sell` |
| `quantity` | Sì | Dimensioni richieste |
| `quantity_unit` | Facoltativo | `base` o `exchange` |
| `order_type` | Facoltativo | Defatti per `market`• Utilizzo `limit` per ordinare |
| `price` | Condizionato | È necessario quando `order_type=limit` |
| `leverage` | Facoltativo | Sviluppo di Valutazione, default `1` |
| `margin_mode` | Facoltativo | `cross` o `isolated` |
| `position_side` | Facoltativo | `long` o `short` per gli account hedge-mode |
| `action` | Facoltativo | `open` o `close` |
| `trigger_price` | Facoltativo | Prezzo di ingresso condizionato |
| `trigger_direction` | Facoltativo | `above` o `below` |
| `auto_reverse` | Facoltativo | `1` Chiudere il lato opposto prima di aprire |
| `account_id` | raccomandato | Il conto salato UUID |
| `api_key` / `secret_key` | Condizionato | Credenziali quando `account_id` Non è usato |
| `passphrase` | Condizionato | Necessario per OKX e Bitget con credenziali diretti |
| `testnet` | Facoltativo | Il test o il bandiera |

## Esempio

```bash
curl -X POST http://127.0.0.1:38182/place-order \
  -H "Content-Type: application/json" \
  -d '{
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "asset_type": "swap",
    "side": "buy",
    "action": "open",
    "quantity": 0.001,
    "quantity_unit": "base",
    "leverage": 3,
    "order_type": "market",
    "account_id": "ACCOUNT_UUID",
    "testnet": true
  }'
```

## Risposta

```json
{
  "success": true,
  "data": {
    "success": true,
    "order_id": "1234567890",
    "exchange": "Bybit",
    "symbol": "BTCUSDT",
    "side": "buy",
    "quantity": "0.001",
    "message": null
  }
}
```

## Nota

- Quando `account_id` Sono presenti, le credenziali mancanti sono riempite dal conto salvo.
- `trigger_price` più `trigger_direction` Richiede un ordine di ingresso condizionato su scambi supportati.
- Il ritorno dei fallimenti `success=false` e una lettura `error` Il messaggio.
