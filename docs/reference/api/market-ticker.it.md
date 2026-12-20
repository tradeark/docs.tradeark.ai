# GET /market/ticker

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/market-ticker/)

Ritorna un snapshot di ticker normalizzato.

## Parametri di Query

| Parametri | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `symbol` | Sì | Il simbolo della query |

## Campi della risposta

| Campo | Significato |
| --- | --- |
| `symbol` | Il simbolo normalizzato |
| `last` | Ultimo prezzo tradotto |
| `change_24h` | 24 ore di variazione |
| `high_24h` | 24 ore di alto |
| `low_24h` | 24 ore di basso |
| `volume_24h` | 24 ore di volume |
