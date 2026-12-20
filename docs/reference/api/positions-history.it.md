# GET /positions-history

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/positions-history/)

Questo è la storia di risoluzione del livello di posizione piuttosto che la storia dell'ordine per compilazione.

## Parametri di Query

| Parametri | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `account_id` | raccomandato | Il conto salato UUID |
| `api_key` / `secret_key` | Condizionato | Credenziali quando `account_id` Non è usato |
| `passphrase` | Condizionato | Necessario per OKX e Bitget con credenziali diretti |
| `testnet` | Facoltativo | Il test o il bandiera |
| `symbol` | Facoltativo | Filtrare un simbolo |
| `limit` | Facoltativo | Il massimo di rilievi; default `100` |

## Campi della risposta

| Campo | Significato |
| --- | --- |
| `position_id` | Scambio di dati o ID di posizione |
| `symbol` | Il simbolo di scambio normalizzato |
| `direction` | `long` o `short` |
| `quantity` | Dimensioni chiuse |
| `entry_price` | Il prezzo di ingresso quando lo scambio lo esprime |
| `exit_price` | Prezzo di uscita |
| `realized_pnl` | Profitto o perdita realizzata |
| `fee` / `fee_currency` | Quantità e tassa di attività |
| `leverage` | Posizione di ricarica quando disponibile |
| `margin_mode` | `cross`, `isolated`o zero |
| `opened_at` | Il tempo aperto quando lo scambio |
| `closed_at` | Il tempo vicino |

## Nota

- Questo punto finale è per `swap` Solo la storia.
- Le scambi differiscono in quanto metadati storici esposano, quindi `entry_price` e `opened_at` Può essere zero.
