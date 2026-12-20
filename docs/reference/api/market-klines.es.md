# GET /market/klines

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/market-klines/)

Retorno a las velas históricas de OHLCV.

## Parámetros Query

| Parámetros | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `symbol` | Sí | Símbolo de la pregunta |
| `interval` | Opcional | Deficientes en `1h`· Los ejemplos: `1m`, `5m`, `15m`, `1h`, `4h`, `1d` |
| `limit` | Opcional | Deficientes en `200` |
| `before` | Opcional | Unicef en segundos; las velas de feto son más antiguas que este punto |

## Campos de vela

| Campo | Descripción |
| --- | --- |
| `time` | Unicef Secundario |
| `open` | Precio abierto |
| `high` | El precio alto |
| `low` | Precio bajo |
| `close` | Precio cercano |
| `volume` | Volumen |
