# GET /market/ticker

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/market-ticker/)

Retorna una snapshot de ticker normalizada.

## Parámetros Query

| Parámetros | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `symbol` | Sí | Símbolo de la pregunta |

## Campos de respuesta

| Campo | Descripción |
| --- | --- |
| `symbol` | El símbolo normalizado |
| `last` | Último precio comercial |
| `change_24h` | 24 horas cambio de porcentaje |
| `high_24h` | 24h de alta |
| `low_24h` | 24 horas bajo |
| `volume_24h` | 24 horas volumen |
