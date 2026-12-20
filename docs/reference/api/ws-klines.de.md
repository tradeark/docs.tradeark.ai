# WS /ws/klines

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/ws-klines/)

Proxies ein Echtzeit-Klinetrieb vom Austausch zum lokalen Browser oder Client.

## Verbindung URL

```text
ws://127.0.0.1:38182/ws/klines?exchange=okx&symbol=BTC-USDT-SWAP&interval=1m
```

## Query Parameter

| Parameter | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `symbol` | Ja | Symbol zur Abonnements |
| `interval` | Optional | Defekte zu `1m` |

## Frame

Das erste Kontrollrahmen bestätigt die Abonnements:

```json
{ "type": "subscribed", "exchange": "okx", "symbol": "BTC-USDT-SWAP", "interval": "1m" }
```

Dann trägt jeder Textrahmen ein normalisiertes klinisches Objekt:

```json
{ "time": 1700000000, "open": "50000", "high": "50100", "low": "49900", "close": "50050", "volume": "120.5" }
```

Wenn die Einstellung nicht funktioniert, kann der Socket ausbreiten:

```json
{ "type": "error", "message": "..." }
```
