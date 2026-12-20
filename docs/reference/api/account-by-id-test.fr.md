# /accounts/:id/test

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/account-by-id-test/)

Tests d'un compte sauvé UUID.

## GET /accounts/:id/test

Pas besoin de corps.

### Réponse

La forme de réponse est la même que `/accounts/test`:

```json
{ "ok": true }
```

ou

```json
{ "ok": false, "message": "account not found or exchange rejected the credentials" }
```

## Notes

- Les comptes manquants retournent une réponse non trouvée avant que tout appel d'échange ne se produise.
- La validation réussie ne prouve que les certificats stockés peuvent lire des équilibres au moment de l'essai.
