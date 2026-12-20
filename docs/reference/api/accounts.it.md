# /accounts

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/accounts/)

Questo percorso gestisce l'elenco del conto e la creazione di un account. i conti salvati consentono di utilizzare le richieste successive `account_id` Invece di scambiare i dati.

## Modello di Storage

I conti vengono memorizzati localmente in un file crittografato AES-256-GCM. L'API restituisce solo le previsioni chiave maschere.

## GET /accounts

Tutti i conti salvati.

### Campi della risposta

| Campo | Significato |
| --- | --- |
| `id` | Il conto UUID |
| `name` | L’etichetta di conto umano |
| `exchange` | Scambio di slug |
| `api_key_masked` | Previsioni chiave |
| `testnet` | Se il conto salato mira a demo o testnet |

## POST /accounts

Crea un account salvataggio.

### Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `name` | Sì | Nome di mostra locale |
| `exchange` | Sì | Scambio di slug |
| `api_key` | Sì | Cambiamento di chiavi |
| `secret_key` | Sì | Il segreto di scambio |
| `passphrase` | Condizionato | Necessario per OKX e Bitget |
| `testnet` | Facoltativo | Salva questo account come demo o testnet |

### Risposta

Il ritorno `{ "account": { ...public account fields... } }`.

## Nota

- Utilizzare il ritorno `id` come `account_id` In caso di lettura e richieste commerciali.
- Questo punto finale è solo locale e non richiede autenticazione dello scambio.
