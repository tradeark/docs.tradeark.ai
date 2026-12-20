# GET /positions-history

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/positions-history/)

Retorno de la historia de la posición de cambio cerrada. esta es la historia de la resolución de nivel de posición en lugar de la historia de orden por cumplimiento.

## Parámetros Query

| Parámetros | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `account_id` | Recomendado | Cuentas salvas UUID |
| `api_key` / `secret_key` | Condicional | Credenciales cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Con credenciales directas |
| `testnet` | Opcional | Flag o bandera |
| `symbol` | Opcional | Filtrado un símbolo |
| `limit` | Opcional | Máxima línea; default `100` |

## Campos de respuesta

| Campo | Descripción |
| --- | --- |
| `position_id` | -Cambios de datos o ID |
| `symbol` | El símbolo de cambio |
| `direction` | `long` o `short` |
| `quantity` | Closado tamaño |
| `entry_price` | El precio de entrada cuando el intercambio lo exponga |
| `exit_price` | El precio de salida |
| `realized_pnl` | Ganador o pérdida |
| `fee` / `fee_currency` | Impuesto y importe de los activos |
| `leverage` | La posición de la plataforma cuando está disponible |
| `margin_mode` | `cross`, `isolated`o Null |
| `opened_at` | El tiempo de apertura cuando el intercambio lo proporciona |
| `closed_at` | El tiempo cercano |

## Notas

- Este punto final es para `swap` Historia sólo.
- Los intercambios difieren en cuántos metadatos históricos expongan, por lo que `entry_price` y `opened_at` Puede ser nulo.
