# /settings/bots

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/settings-bots/)

Storia il tempo di funzionamento e lo stato di configurazione del bot per l'UI locale.

## GET /settings/bots

Ritorna il salvataggio JSONQuando non è stato riservato nulla, l'esecutore viene ora `null`.

## POST /settings/bots

Il riso è JSON Il corpo e il ritorno:

```json
{ "ok": true }
```

## Modalità di pagamento

L'UI sta attualmente scrivendo una serie di oggetti bot come:

```json
[
  {
    "id": "bot-1",
    "name": "BTC trend bot",
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "assetType": "swap",
    "interval": "1h",
    "enabled": true,
    "config": { "mode": "semi_auto", "accountIds": ["ACCOUNT_UUID"] },
    "stats": { "trades": 0, "pnl": 0 },
    "logs": [],
    "runtime": { "state": "idle", "nextAt": null }
  }
]
```

## Nota

- Il giudice lo definisce come opaco JSON Non è possibile valutare un programma completo.
- Questa rotta è destinata alla persistenza dell'UI locale, non come una stabile API di automazione pubblica.
