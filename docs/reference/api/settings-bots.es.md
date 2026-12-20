# /settings/bots

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/settings-bots/)

Almacenar el estado de funcionamiento y configuración del bot para la UI local.

## GET /settings/bots

devolver el rescate JSONCuando no hay nada almacenado, el ejecutivo regresa `null`.

## POST /settings/bots

almacenan los rayos JSON El cuerpo y el regreso:

```json
{ "ok": true }
```

## Forma de pago actual

El UI actualmente escribe una serie de objetos bot como:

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

## Notas

- El executivo almacena este punto final como opaco JSON No se puede hacer un esquema completo.
- Esta ruta está destinada a la persistencia de UI local, no como una API de automatización pública estable.
