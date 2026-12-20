# POST /cancel-open-orders

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/cancel-open-orders/)

Cancela muchas órdenes abiertas en una sola solicitud. puede dirigir un símbolo o toda la cuenta, y puede incluir por opcional las órdenes TP/SL.

## Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `symbol` | Opcional | Limita la cancelación a un símbolo |
| `asset_type` | Opcional | `spot` o `swap`· No incluir los dos |
| `include_tpsl` | Opcional | Deficientes en `true` |
| `max_parallel` | Opcional | La lógica de la cancelación de fallback |
| `account_id` | Recomendado | Cuentas salvas UUID |
| `api_key` / `secret_key` | Condicional | Credenciales cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Con credenciales directas |
| `testnet` | Opcional | Flag o bandera |

## Campos de respuesta

| Campo | Descripción |
| --- | --- |
| `exchange` | Nombre de cambio |
| `total` | Total de las líneas consideradas |
| `cancelled` | Número cancelado con éxito |
| `failed` | El número que falleció |
| `errors` | Agregar las líneas de error |
| `results[]` | Los resultados de la orden |

Cada uno `results[]` El artículo incluye `order_id`, `symbol`, `kind`, `success`y opcional `message`.

## Notas

- Esta es la ruta de limpieza más rápida cuando necesita para desbloquear las órdenes pendentes de una cuenta antes de reiniciar la automatización.
- `kind` Es `order` o `tpsl` En el resultado de la per-ro.
