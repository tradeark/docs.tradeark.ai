# GET /market/tickers

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/market-tickers/)

Retorna un mapa de símbolo al último precio para muchos instrumentos a la vez.

## Parámetros Query

| Parámetros | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `asset_type` | Opcional | `spot` o `swap` |

## Respuesta forma

```json
{
  "success": true,
  "exchange": "bybit",
  "tickers": {
    "BTCUSDT": "64000.1",
    "ETHUSDT": "3100.2"
  }
}
```

## Notas

- Esta ruta devuelve sólo los precios últimos, no los campos más ricos de un solo ticket [GET /market/ticker](market-ticker.md).
