# POST /set-leverage

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/set-leverage/)

El símbolo de cambio es un símbolo.

## Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `symbol` | Sí | Símbolo de cambio |
| `leverage` | Sí | El objetivo de la levante |
| `margin_mode` | Opcional | Necesidad por OKX en la práctica; `cross` o `isolated` |
| `api_key` / `secret_key` | Sí | Credenciales directas |
| `passphrase` | Condicional | Necesidad para OKX y Bitget |
| `testnet` | Opcional | Flag o bandera |

## Respuesta

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "symbol": "SOL-USDT-SWAP",
    "leverage": 10
  }
}
```

## Notas

- Las solicitudes por encima del límite de seguridad local se rechazan antes de llegar al intercambio.
- El cápito de seguridad local es `100`controlado por `TRADEARK_MAX_LOCAL_LEVERAGE`.
- Porta utiliza `leverage=0` Interno para representar el modo cruzado.
