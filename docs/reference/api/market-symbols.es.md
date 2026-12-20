# GET /market/symbols

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/market-symbols/)

Retorna la lista de símbolos comerciales de las APIs.

## Parámetros Query

| Parámetros | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `asset_type` | Opcional | `spot` o `swap` |

## Campos de respuesta

| Campo | Descripción |
| --- | --- |
| `symbol` | El símbolo normalizado |
| `base` / `quote` | Base y activo de cotas |
| `asset_type` | `spot` o `swap` |
| `exchange` | Cambios de Slogan |
| `contract_size` | Cuantía de los activos por contrato; `1` Por el Spot |
| `volume_usd_24h` | Volumen de 24 horas |

## Notas

- El ejecutor cache las listas de símbolos durante cinco minutos para reducir la carga de cambio.
- Este punto final es público y no necesita credenciales.
