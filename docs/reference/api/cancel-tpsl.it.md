# POST /cancel-tpsl

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/cancel-tpsl/)

Cancellate le protezioni TP e/o SL create da `/set-tpsl`.

## Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `symbol` | Sì | Il simbolo protettivo |
| `asset_type` | Sì | `spot` o `swap` |
| `position_side` | Facoltativo | Il modulo di hedge quando lo scambio ha bisogno |
| `take_profit_order_id` | Condizionato | Il piede ID |
| `stop_loss_order_id` | Condizionato | Il piede ID |
| `account_id` | raccomandato | Il conto salato UUID |
| `api_key` / `secret_key` | Condizionato | Credenziali quando `account_id` Non è usato |
| `passphrase` | Condizionato | Necessario per OKX e Bitget con credenziali diretti |
| `testnet` | Facoltativo | Il test o il bandiera |

## Nota

- Per la maggior parte degli scambi, è necessario almeno un ID di ordine.
- Bybit swap è l'eccezione: il trader consente la pulizia a livello di posizione senza identificazioni esplicite.
