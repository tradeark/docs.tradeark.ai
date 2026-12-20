# POST /set-tpsl

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/set-tpsl/)

Crea protección de toma de beneficios y/o de parada de pérdida para posiciones de lugar o cambio.

## Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `symbol` | Sí | El símbolo para proteger |
| `asset_type` | Sí | `spot` o `swap` |
| `side` | Sí | La dirección de cierre: `sell` para una larga protección, `buy` Para una corta protección |
| `quantity` | Opcional | El tamaño protegido |
| `quantity_unit` | Opcional | `base` o `exchange` |
| `take_profit_price` | Condicional | Necesidad, a menos que `stop_loss_price` Está presente |
| `stop_loss_price` | Condicional | Necesidad, a menos que `take_profit_price` Está presente |
| `position_side` | Opcional | Modo de Hedge `long` o `short` |
| `account_id` | Recomendado | Cuentas salvas UUID |
| `api_key` / `secret_key` | Condicional | Credenciales cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Con credenciales directas |
| `testnet` | Opcional | Flag o bandera |

## Campos de respuesta

| Campo | Descripción |
| --- | --- |
| `exchange` | Nombre de cambio |
| `symbol` | El símbolo protegido |
| `take_profit_order_id` | Tp ID cuando se crea |
| `stop_loss_order_id` | El ID de la pierna cuando se crea |

## Notas

- Al menos uno de `take_profit_price` o `stop_loss_price` Debe estar presente.
- Algunos intercambios implementan TP/SL en el nivel de posición en lugar de como dos pedidos independientes.
- Bybit El cambio TP/SL requiere una posición ya abierta.
