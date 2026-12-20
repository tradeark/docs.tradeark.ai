# /accounts/test

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/account-test/)

Testez les crédits d’échange sans les économiser.

## POST /accounts/test

### Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `api_key` | Oui | Changer la clé |
| `secret_key` | Oui | Échange de secrets |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget |
| `testnet` | Facultatif | Test ou drapeau |

### Réponse

```json
{ "ok": true }
```

ou

```json
{ "ok": false, "message": "exchange returned an authentication error" }
```

## Notes

- L’exécuteur valide les crédits en essayant une lecture d’équilibre.
- Un test échoué peut encore revenir HTTP 200 avec `ok=false`.
