# /accounts/test

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/account-test/)

Testar los credenciales de intercambio crudo sin ahorrarlos.

## POST /accounts/test

### Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `exchange` | Sí | Cambios de Slogan |
| `api_key` | Sí | Cambios de fuego |
| `secret_key` | Sí | El cambio de fuego |
| `passphrase` | Condicional | Necesidad para OKX y Bitget |
| `testnet` | Opcional | Flag o bandera |

### Respuesta

```json
{ "ok": true }
```

o

```json
{ "ok": false, "message": "exchange returned an authentication error" }
```

## Notas

- El ejecutivo valida las credenciales intentando una lectura de equilibrio.
- Un cambio fallido puede volver HTTP 200 con `ok=false`.
