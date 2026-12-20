# WS /ws/klines

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/ws-klines/)

Proxia un flusso di clini in tempo reale dall'intervento al browser o cliente locale.

## Connessione URL

```text
ws://127.0.0.1:38182/ws/klines?exchange=okx&symbol=BTC-USDT-SWAP&interval=1m
```

## Parametri di Query

| Parametri | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `symbol` | Sì | Il simbolo per iscriversi |
| `interval` | Facoltativo | Defatti per `1m` |

## Frame

Il primo quadro di controllo conferma l'iscrizione:

```json
{ "type": "subscribed", "exchange": "okx", "symbol": "BTC-USDT-SWAP", "interval": "1m" }
```

Ogni quadro di testo porta un oggetto clinico normalizzato:

```json
{ "time": 1700000000, "open": "50000", "high": "50100", "low": "49900", "close": "50050", "volume": "120.5" }
```

Se la configurazione fallisce, il socket può emettere:

```json
{ "type": "error", "message": "..." }
```
