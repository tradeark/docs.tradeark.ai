# POST /close-all

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/close-all/)

Chiude posizioni o liquidato possedimenti per un simbolo o per l'intero tipo di attività selezionata.

## Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `asset_type` | Sì | `spot` o `swap` |
| `symbol` | Facoltativo | Non chiudere tutto sotto la selezione `asset_type` |
| `account_id` | raccomandato | Il conto salato UUID |
| `api_key` / `secret_key` | Condizionato | Credenziali quando `account_id` Non è usato |
| `passphrase` | Condizionato | Necessario per OKX e Bitget con credenziali diretti |
| `testnet` | Facoltativo | Il test o il bandiera |

## Risposta

La risposta è `ApiResponse<Vec<OrderResponse>>`Una linea per ordine generato.

## Nota

- Quando `symbol` se non è stato eseguito, l'esecutore cerca di chiudere ogni posizione ammissibile o tenere per quel tipo di attività.
- La pulizia di punti può ancora lasciare piccoli bilanci di polvere a causa delle tasse o dei livelli minimi di passo sul cambio.
