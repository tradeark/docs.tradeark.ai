# POST /set-margin-mode

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/set-margin-mode/)

Un symbole de change entre la croix et la marge isolée.

## Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `symbol` | Oui | Symbole de Swap |
| `margin_mode` | Oui | `cross` ou `isolated` |
| `leverage` | Facultatif | Utilisé par les échanges que le couple de mode change avec le leverage |
| `api_key` / `secret_key` | Oui | Crédit direct |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget |
| `testnet` | Facultatif | Test ou drapeau |

## Notes

- OKX Il s’agit de la marge et du leverage.
- Bybit La porte peut être utilisée `leverage` Lorsque vous passez en mode isolé.
- Bitget Les comptes unifiés peuvent refuser cette opération au niveau de l'échange.
