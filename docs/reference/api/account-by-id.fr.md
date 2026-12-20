# /accounts/:id

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/account-by-id/)

Ce chemin met à jour ou supprime un compte sauvé par UUID.

## PUT /accounts/:id

Utilisez le même corps de demande que la création d'un compte : `name`, `exchange`, `api_key`, `secret_key`Optionnelles `passphrase`et optionnel `testnet`.

Formule de réponse :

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

Supprimer le compte sauvé.

Formule de réponse :

```json
{ "ok": true }
```

## Notes

- La mise en œuvre actuelle est de retour JSON Pour le succès, il ne revient pas HTTP 204.
- Le `:id` Le segment doit être un compte sauvé UUID.
