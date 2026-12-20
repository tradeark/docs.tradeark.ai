# /accounts/:id/test

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/account-by-id-test/)

Teste una cuenta salvada por UUID.

## GET /accounts/:id/test

No se requiere ningún cuerpo.

### Respuesta

La forma de respuesta es la misma que `/accounts/test`:

```json
{ "ok": true }
```

o

```json
{ "ok": false, "message": "account not found or exchange rejected the credentials" }
```

## Notas

- Las cuentas perdidas devuelven una respuesta no encontrada antes de que ocurra alguna llamada de cambio.
- La validación exitosa sólo demuestra que los credenciales almacenados pueden leer los equilibrios en el momento del test.
