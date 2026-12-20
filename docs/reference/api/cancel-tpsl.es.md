# POST /cancel-tpsl

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/cancel-tpsl/)

Cancelación de la protección TP y/o SL creada por `/set-tpsl`.

## Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `symbol` | Sí | El símbolo protegido |
| `asset_type` | Sí | `spot` o `swap` |
| `position_side` | Opcional | El lado de la moda de hedge cuando el intercambio lo necesita |
| `take_profit_order_id` | Condicional | Pegado ID |
| `stop_loss_order_id` | Condicional | El ID de la pierna |
| `account_id` | Recomendado | Cuentas salvas UUID |
| `api_key` / `secret_key` | Condicional | Credenciales cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Con credenciales directas |
| `testnet` | Opcional | Flag o bandera |

## Notas

- Para la mayoría de los intercambios, se requiere al menos un ID de pedido.
- Bybit El cambio es la excepción: el comerciante permite la limpieza de nivel de posición sin los IDs de pedido explícitos.
