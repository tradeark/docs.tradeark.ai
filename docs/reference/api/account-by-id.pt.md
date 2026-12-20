# /accounts/:id

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/account-by-id/)

Esta rota atualiza ou exclui uma conta salvo por UUID.

## PUT /accounts/:id

Use o mesmo corpo de solicitação como a criação de conta: `name`, `exchange`, `api_key`, `secret_key`Opcional `passphrase`e opcional `testnet`.

Forma de resposta:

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

Eliminar a conta salvável.

Forma de resposta:

```json
{ "ok": true }
```

## Notas

- A atual implementação retorna JSON para o sucesso; não retorna HTTP 204.
- O `:id` O segmento deve ser uma conta salvo UUID.
