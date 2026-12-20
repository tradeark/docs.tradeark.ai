# POST /cancel-order

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/cancel-order/)

Cancela una orden abierta no-TP/SL.

## Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `symbol` | Sí | Símbolo de la orden original |
| `asset_type` | Sí | `spot` o `swap` |
| `order_id` | Sí | El ID de la orden devuelto por `/place-order` o en la lista `/open-orders` |
| `order_kind` | Opcional | `regular` o `conditional` |
| `account_id` | Recomendado | Cuentas salvas UUID |
| `api_key` / `secret_key` | Condicional | Credenciales cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Con credenciales directas |
| `testnet` | Opcional | Flag o bandera |

## Respuesta

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "symbol": "SOL-USDT-SWAP",
    "order_id": "3500631285938315264"
  }
}
```

## Notas

- Uso `order_kind=conditional` Cuando el cancelamiento de los pedidos de entrada se extiende por [GET /open-orders](open-orders.md).
- Los pedidos de TP/SL utilizan un punto final diferente: [POST /cancel-tpsl](cancel-tpsl.md).
