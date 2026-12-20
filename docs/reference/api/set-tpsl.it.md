# POST /set-tpsl

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/set-tpsl/)

Crea una protezione di take-profit e/o stop-loss per posizioni di spot o swap.

## Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `symbol` | Sì | Il simbolo per proteggere |
| `asset_type` | Sì | `spot` o `swap` |
| `side` | Sì | La direzione di chiusura: `sell` per una lunga protezione, `buy` per la breve protezione |
| `quantity` | Facoltativo | Dimensioni protette |
| `quantity_unit` | Facoltativo | `base` o `exchange` |
| `take_profit_price` | Condizionato | richiesto se non `stop_loss_price` è presente |
| `stop_loss_price` | Condizionato | richiesto se non `take_profit_price` è presente |
| `position_side` | Facoltativo | Modalità Hedge `long` o `short` |
| `account_id` | raccomandato | Il conto salato UUID |
| `api_key` / `secret_key` | Condizionato | Credenziali quando `account_id` Non è usato |
| `passphrase` | Condizionato | Necessario per OKX e Bitget con credenziali diretti |
| `testnet` | Facoltativo | Il test o il bandiera |

## Campi della risposta

| Campo | Significato |
| --- | --- |
| `exchange` | Nome di scambio |
| `symbol` | Il simbolo protettivo |
| `take_profit_order_id` | Il TP leg ID quando creato |
| `stop_loss_order_id` | Il legno ID quando creato |

## Nota

- Almeno uno di `take_profit_price` o `stop_loss_price` Deve essere presente.
- Alcuni scambi implementano TP/SL al livello di posizione piuttosto che come due ordini indipendenti.
- Bybit Il cambio TP/SL richiede una posizione già aperta.
