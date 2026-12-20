# GET /orders-history

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/orders-history/)

Retorna la historia de pedido cumplida y soporta el filtro por tipo de activo, símbolo y cuento de resultados.

## Parámetros Query

| Parámetros | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `account_id` | Recomendado | Cuentas salvas UUID |
| `api_key` / `secret_key` | Condicional | Credenciales cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Con credenciales directas |
| `testnet` | Opcional | Flag o bandera |
| `asset_type` | Opcional | `spot` o `swap` |
| `symbol` | Opcional | Filtrado en un símbolo |
| `limit` | Opcional | Máxima línea; default `100` |

## El ejemplo

```bash
curl -G http://127.0.0.1:38182/orders-history \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "asset_type=swap" \
  --data-urlencode "symbol=BTCUSDT" \
  --data-urlencode "limit=50"
```

## Campos de respuesta

| Campo | Descripción |
| --- | --- |
| `order_id` | Cambios de ID |
| `symbol` | El símbolo de cambio |
| `side` | `buy` o `sell` |
| `position_side` | `long`, `short`o Null |
| `quantity` | cantidad de lleno |
| `price` | Precio promedio |
| `value` | Valor en la moneda de cotas |
| `fee` / `fee_currency` | Tasa y impuesto de activos |
| `leverage` | El cambio de los cambios, en caso contrario, es nulo. |
| `margin_mode` | `cross`, `isolated`o Null |
| `asset_type` | `spot` o `swap` |
| `entry_price` | El precio de entrada cuando el intercambio lo proporciona |
| `realized_pnl` | PnL cuando el intercambio lo proporciona |
| `order_type` | `market`, `limit`Valor normalizado específico de cambio |
| `created_at` / `filled_at` | ISO 8601 UTC para la hora |

## Notas

- La respuesta se envuelve como `ApiResponse<OrdersHistoryResponse>`.
- Este punto final es orientado a la cumplimentación. para las órdenes actuales, utilizar [GET /open-orders](open-orders.md).
