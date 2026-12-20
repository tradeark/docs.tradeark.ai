# POST /set-margin-mode

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/set-margin-mode/)

Si scende un simbolo di cambio tra la croce e il margine isolato.

## Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `symbol` | Sì | Il simbolo di Swap |
| `margin_mode` | Sì | `cross` o `isolated` |
| `leverage` | Facoltativo | Utilizzato da scambi che il modo di coppia cambia con l'eruzione |
| `api_key` / `secret_key` | Sì | Credenziali diretti |
| `passphrase` | Condizionato | Necessario per OKX e Bitget |
| `testnet` | Facoltativo | Il test o il bandiera |

## Nota

- OKX Applicare il modo di margine e l'erogazione insieme.
- Bybit La porta può usare `leverage` Quando si scende in modalità isolata.
- Bitget I conti unificati possono rifiutare questa operazione a livello di cambio.
