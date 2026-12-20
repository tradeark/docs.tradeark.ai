# POST /cancel-open-orders

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/cancel-open-orders/)

Cancelerà molti ordini aperti in una sola richiesta. può mirare a un simbolo o l'intero account, e può includere opzionalmente ordini TP/SL.

## Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `symbol` | Facoltativo | Limitare la cancellazione a un simbolo |
| `asset_type` | Facoltativo | `spot` o `swap`Non includere entrambi |
| `include_tpsl` | Facoltativo | Defatti per `true` |
| `max_parallel` | Facoltativo | Il ritorno della logica di cancellazione |
| `account_id` | raccomandato | Il conto salato UUID |
| `api_key` / `secret_key` | Condizionato | Credenziali quando `account_id` Non è usato |
| `passphrase` | Condizionato | Necessario per OKX e Bitget con credenziali diretti |
| `testnet` | Facoltativo | Il test o il bandiera |

## Campi della risposta

| Campo | Significato |
| --- | --- |
| `exchange` | Nome di scambio |
| `total` | Tutte le linee considerate |
| `cancelled` | Numero annullato con successo |
| `failed` | Il numero che fallisce |
| `errors` | Aggiungi i stringhe errori |
| `results[]` | Per ordine risultati |

Ogni `results[]` Il punto include `order_id`, `symbol`, `kind`, `success`e opzionale `message`.

## Nota

- Questo è il percorso di pulizia più veloce quando è necessario per la flessione degli ordini in attesa di un account prima di riavviare l'automazione.
- `kind` è `order` o `tpsl` Il risultato per ro.
