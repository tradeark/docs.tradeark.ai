# GET /positions

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/positions/)

Retorna las posiciones de cambio abiertas actualmente para una cuenta de cambio.Este punto final es sólo para las posiciones contractuales y no incluye balances.

## Parámetros Query

| Parámetros | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | `okx`, `binance`, `bitget`, `gate`o `bybit` |
| `account_id` | Recomendado | Cuentas salvas UUIDPreferido sobre los credenciales |
| `api_key` | Condicional | Necesidad cuando `account_id` No se utiliza |
| `secret_key` | Condicional | Necesidad cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Cuando se utilizan credenciales |
| `testnet` | Opcional | `true` para la prueba o el demo, de lo contrario, en vivo |

## El ejemplo

```bash
curl -G http://127.0.0.1:38182/positions \
  --data-urlencode "exchange=bybit" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "testnet=true"
```

## Respuesta

```json
{
  "success": true,
  "data": {
    "exchange": "Bybit",
    "positions": [
      {
        "symbol": "BTCUSDT",
        "side": "long",
        "size": "0.01",
        "entry_price": "64000",
        "mark_price": "64210",
        "liquidation_price": "61234",
        "unrealized_pnl": "2.10",
        "leverage": 5,
        "margin_mode": "cross"
      }
    ]
  }
}
```

## Los campos de posición

| Campo | Descripción |
| --- | --- |
| `symbol` | Símbolo de contrato normalizado |
| `side` | `long` o `short` |
| `size` | Posición tamaño |
| `entry_price` | Precio de entrada promedio |
| `mark_price` | El precio de la marca actual cuando el intercambio lo proporciona |
| `liquidation_price` | Precio de liquidación cuando esté disponible |
| `unrealized_pnl` | Los beneficios o pérdidas actuales |
| `leverage` | El Levante aplicado |
| `margin_mode` | `cross` o `isolated` |

## Notas

- `exchange` Se requiere incluso cuando se utiliza `account_id`El cambio de cuenta salvo se aplica después de la búsqueda.
- Los puntos no se devuelven aquí. [GET /balances](balances.md) para el balance de la bolsa.
