# GET /open-orders

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/open-orders/)

Returne actualmente las órdenes no-TP/SL. Puede filtrar por tipo y símbolo del activo.

## Parámetros Query

| Parámetros | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `account_id` | Recomendado | Cuentas salvas UUID |
| `api_key` / `secret_key` | Condicional | Credenciales cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Con credenciales directas |
| `testnet` | Opcional | Flag o bandera |
| `asset_type` | Opcional | `spot` o `swap` |
| `symbol` | Opcional | Filtrado un símbolo |

## Campos de respuesta

| Campo | Descripción |
| --- | --- |
| `order_id` | Cambios de ID |
| `symbol` | El símbolo de cambio |
| `order_type` | `market` o `limit` |
| `order_kind` | `regular` o `conditional` Cuando se proporciona |
| `side` | `buy` o `sell` |
| `price` | El precio, si hay |
| `trigger_price` | Precio de la entrada condicional |
| `quantity` | cantidad requerida |
| `filled_quantity` | La cantidad ya cumplida |
| `status` | El estado de orden abierto |
| `asset_type` | `spot` o `swap` |
| `position_side` | `long`, `short`o Null |
| `created_at` | ISO 8601 UTC |

## Notas

- Uso [POST /cancel-order](cancel-order.md) con `order_id` Anular una línea.
- Las pedidos de entrada condicionales pueden aparecer aquí `order_kind=conditional`.
