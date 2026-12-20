# GET /open-tpsl-orders

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/open-tpsl-orders/)

Actualmente, se retorna a las órdenes de toma y parada.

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
| `order_id` | T/S orden ID |
| `symbol` | El símbolo de cambio |
| `tp_trigger_price` | El precio de los beneficios cuando se presentan |
| `sl_trigger_price` | Stop-loss trigger precio cuando presente |
| `side` | Closado en dirección |
| `quantity` | Cuantidad protegida o cero para la protección de posición completa |
| `asset_type` | `spot` o `swap` |
| `position_side` | `long`, `short`o Null |
| `created_at` | ISO 8601 UTC |

## Notas

- Uso [POST /cancel-tpsl](cancel-tpsl.md) Anular una o ambas piernas.
- Bybit el cambio TP/SL es de nivel de posición, por lo que algunas líneas pueden omitir `quantity`.
