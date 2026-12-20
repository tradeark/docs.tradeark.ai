# POST /place-order

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/place-order/)

Plazas de lugar o intercambios. `/order` Es un alias que llama al mismo trader.

## Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `symbol` | Sí | La pareja comercial como `BTCUSDT` o `BTC/USDT` |
| `asset_type` | Sí | `spot` o `swap` |
| `side` | Sí | `buy` o `sell` |
| `quantity` | Sí | tamaño de la orden |
| `quantity_unit` | Opcional | `base` o `exchange` |
| `order_type` | Opcional | Deficientes en `market`· Uso `limit` Para la orden de descanso |
| `price` | Condicional | Necesidad cuando `order_type=limit` |
| `leverage` | Opcional | El cambio de la carga, default `1` |
| `margin_mode` | Opcional | `cross` o `isolated` |
| `position_side` | Opcional | `long` o `short` Para el modo de cambio de headset |
| `action` | Opcional | `open` o `close` |
| `trigger_price` | Opcional | Precio de la entrada condicional |
| `trigger_direction` | Opcional | `above` o `below` |
| `auto_reverse` | Opcional | `1` Cierra el lado opuesto antes de abrir |
| `account_id` | Recomendado | Cuentas salvas UUID |
| `api_key` / `secret_key` | Condicional | Credenciales cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Con credenciales directas |
| `testnet` | Opcional | Flag o bandera |

## El ejemplo

```bash
curl -X POST http://127.0.0.1:38182/place-order \
  -H "Content-Type: application/json" \
  -d '{
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "asset_type": "swap",
    "side": "buy",
    "action": "open",
    "quantity": 0.001,
    "quantity_unit": "base",
    "leverage": 3,
    "order_type": "market",
    "account_id": "ACCOUNT_UUID",
    "testnet": true
  }'
```

## Respuesta

```json
{
  "success": true,
  "data": {
    "success": true,
    "order_id": "1234567890",
    "exchange": "Bybit",
    "symbol": "BTCUSDT",
    "side": "buy",
    "quantity": "0.001",
    "message": null
  }
}
```

## Notas

- Cuando `account_id` Se encuentran presentes, los credenciales faltantes se rellenan de la cuenta salvada.
- `trigger_price` Más `trigger_direction` Solicita una orden de entrada condicional en los intercambios de cambio apoyados.
- Retorno de fracasos `success=false` y una lectura `error` El mensaje.
