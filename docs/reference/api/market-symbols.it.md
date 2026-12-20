# GET /market/symbols

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/market-symbols/)

Ritorna la lista dei simboli tradizionali da APIs di scambio pubblico.

## Parametri di Query

| Parametri | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `asset_type` | Facoltativo | `spot` o `swap` |

## Campi della risposta

| Campo | Significato |
| --- | --- |
| `symbol` | Il simbolo normalizzato |
| `base` / `quote` | Base e quote di attività |
| `asset_type` | `spot` o `swap` |
| `exchange` | Scambio di slug |
| `contract_size` | L’importo di base per contratto; `1` per il spot |
| `volume_usd_24h` | Volume di 24 ore |

## Nota

- L'esecutore cache i simboli per cinque minuti per ridurre il carico di cambio.
- Questo punto finale è pubblico e non richiede credenziali.
