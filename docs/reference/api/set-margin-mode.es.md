# POST /set-margin-mode

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/set-margin-mode/)

Se abre un símbolo de cambio entre la cruz y el margen aislado.

## Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `symbol` | Sí | Símbolo de cambio |
| `margin_mode` | Sí | `cross` o `isolated` |
| `leverage` | Opcional | Usado por los intercambios que el modo de cambio con el levante |
| `api_key` / `secret_key` | Sí | Credenciales directas |
| `passphrase` | Condicional | Necesidad para OKX y Bitget |
| `testnet` | Opcional | Flag o bandera |

## Notas

- OKX Se aplica el modo de margen y la levatación juntos.
- Bybit La puerta puede utilizar `leverage` El campo cuando se convierte en un modo aislado.
- Bitget Las cuentas unificadas pueden rechazar esta operación a nivel de cambio.
