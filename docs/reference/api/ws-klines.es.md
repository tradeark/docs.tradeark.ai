# WS /ws/klines

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/ws-klines/)

Proxiza un flujo de clina en tiempo real desde el intercambio al navegador o cliente local.

## Conectar URL

```text
ws://127.0.0.1:38182/ws/klines?exchange=okx&symbol=BTC-USDT-SWAP&interval=1m
```

## Parámetros Query

| Parámetros | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `symbol` | Sí | Símbolo para suscribirse |
| `interval` | Opcional | Deficientes en `1m` |

## Frame

El primer marco de control confirma la suscripción:

```json
{ "type": "subscribed", "exchange": "okx", "symbol": "BTC-USDT-SWAP", "interval": "1m" }
```

Entonces cada marco de texto lleva un objeto clínico normalizado:

```json
{ "time": 1700000000, "open": "50000", "high": "50100", "low": "49900", "close": "50050", "volume": "120.5" }
```

Si la configuración falló, el socket puede emitir:

```json
{ "type": "error", "message": "..." }
```
