# GET /open-tpsl-orders

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/open-tpsl-orders/)

In questo momento, si ritorna a prendere i profitti e gli ordini di stop-loss.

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

## Campi della risposta

| Campo | Significato |
| --- | --- |
| `order_id` | TP/SL ID di ordine |
| `symbol` | Il simbolo di scambio normalizzato |
| `tp_trigger_price` | Prossimo articoloTake-profit trigger prezzo quando presente |
| `sl_trigger_price` | Stop-loss trigger prezzo quando presente |
| `side` | La direzione di chiusura |
| `quantity` | Protezione di quantità o zero per la protezione a posizione completa |
| `asset_type` | `spot` o `swap` |
| `position_side` | `long`, `short`o zero |
| `created_at` | ISO 8601 UTC di tempo |

## Nota

- Utilizzo [POST /cancel-tpsl](cancel-tpsl.md) Rimuovere una o entrambe le gambe.
- Bybit swap TP/SL è a livello di posizione, quindi alcune righe possono essere escluse `quantity`.
