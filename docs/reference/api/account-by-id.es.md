# /accounts/:id

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/account-by-id/)

Esta ruta actualiza o supera una cuenta salvada por UUID.

## PUT /accounts/:id

Utiliza el mismo cuerpo de solicitud como la creación de cuenta: `name`, `exchange`, `api_key`, `secret_key`Opcional `passphrase`y opcional `testnet`.

Forma de respuesta:

```json
{
  "account": {
    "id": "ACCOUNT_UUID",
    "name": "Updated account",
    "exchange": "okx",
    "api_key_masked": "ABCD...WXYZ",
    "testnet": false
  }
}
```

## DELETE /accounts/:id

Elimina la cuenta salvo.

Forma de respuesta:

```json
{ "ok": true }
```

## Notas

- La actual implementación regresa JSON El éxito se desvía; no regresa HTTP 204.
- El `:id` El segmento debe ser una cuenta salvada UUID.
