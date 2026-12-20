# GET /open-orders

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/open-orders/)

Ritorna attualmente in attesa di ordini non-TP/SL. È possibile filtrare opzionalmente per tipo e simbolo dell'acquisizione.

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
| `order_id` | Scambio di ordine ID |
| `symbol` | Il simbolo di scambio normalizzato |
| `order_type` | `market` o `limit` |
| `order_kind` | `regular` o `conditional` Quando fornite |
| `side` | `buy` o `sell` |
| `price` | Il prezzo è limitato, se |
| `trigger_price` | Prezzo di ingresso condizionato |
| `quantity` | Quantità richiesta |
| `filled_quantity` | Quantità già riempita |
| `status` | Il status di ordine aperto |
| `asset_type` | `spot` o `swap` |
| `position_side` | `long`, `short`o zero |
| `created_at` | ISO 8601 UTC di tempo |

## Nota

- Utilizzo [POST /cancel-order](cancel-order.md) con `order_id` Annullare una riga.
- Gli ordini di ingresso condizionati possono essere visualizzati qui `order_kind=conditional`.
