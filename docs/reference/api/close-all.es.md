# POST /close-all

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/close-all/)

Cierra posiciones o liquida las posesiones de un símbolo o del tipo completo de activo seleccionado.

## Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `asset_type` | Sí | `spot` o `swap` |
| `symbol` | Opcional | No se cierra todo bajo el seleccionado `asset_type` |
| `account_id` | Recomendado | Cuentas salvas UUID |
| `api_key` / `secret_key` | Condicional | Credenciales cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Con credenciales directas |
| `testnet` | Opcional | Flag o bandera |

## Respuesta

La respuesta es `ApiResponse<Vec<OrderResponse>>`Una línea por orden cercano.

## Notas

- Cuando `symbol` Si se omite, el ejecutivo intenta cerrar cada posición elegible o tener ese tipo de activo.
- La limpieza de puntos puede dejar pequeños equilibrios de polvo debido a los gastos o las medidas mínimas en el intercambio.
