# GET /balances

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/balances/)

Retorno de los puntos y futuras para una cuenta.En las intercambias de la cuenta unificada, el punto y futuras pueden describir el mismo pool colateral.

## Parámetros Query

| Parámetros | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | `okx`, `binance`, `bitget`, `gate`o `bybit` |
| `account_id` | Recomendado | Cuentas salvas UUID |
| `api_key` | Condicional | Necesidad cuando `account_id` No se utiliza |
| `secret_key` | Condicional | Necesidad cuando `account_id` No se utiliza |
| `passphrase` | Condicional | Necesidad para OKX y Bitget Con credenciales directas |
| `testnet` | Opcional | Flag o bandera |

## El ejemplo

```bash
curl -G http://127.0.0.1:38182/balances \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID"
```

## Respuesta

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "spot": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "futures": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "unified": true
  }
}
```

## Los campos de equilibrio

| Campo | Descripción |
| --- | --- |
| `currency` | Código de activos como `USDT` |
| `available` | El equilibrio libre |
| `frozen` | El equilibrio cerrado |
| `total` | `available + frozen` |

## Notas

- `unified=true` El cambio utiliza un solo pool colateral para el spot y futuras.
- Binance Mantener un lugar separado y las bolsas futuras, por lo que los dos arágenes pueden diferir.
