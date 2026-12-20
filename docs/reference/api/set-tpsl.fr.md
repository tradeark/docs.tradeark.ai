# POST /set-tpsl

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/set-tpsl/)

Créer une protection de prise en profit et/ou d’arrêt pour les positions de spot ou de swap.

## Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `symbol` | Oui | Symbole pour protéger |
| `asset_type` | Oui | `spot` ou `swap` |
| `side` | Oui | La direction de fermeture : `sell` Pour une longue protection, `buy` Pour une courte protection |
| `quantity` | Facultatif | Taille protégée |
| `quantity_unit` | Facultatif | `base` ou `exchange` |
| `take_profit_price` | Conditionnelles | Il est nécessaire, sauf si `stop_loss_price` Il est présent |
| `stop_loss_price` | Conditionnelles | Il est nécessaire, sauf si `take_profit_price` Il est présent |
| `position_side` | Facultatif | Hédé-Mod `long` ou `short` |
| `account_id` | recommandé | Le compte sauvé UUID |
| `api_key` / `secret_key` | Conditionnelles | Les crédits lorsqu’ils `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Avec des crédits directs |
| `testnet` | Facultatif | Test ou drapeau |

## Champs de réponse

| Champ | Description |
| --- | --- |
| `exchange` | Nom de change |
| `symbol` | Symbole protégé |
| `take_profit_order_id` | Le TP ID lorsqu'il est créé |
| `stop_loss_order_id` | Le code de la jambe quand il est créé |

## Notes

- Au moins une `take_profit_price` ou `stop_loss_price` Il faut être présent.
- Certains échanges mettent en œuvre le TP/SL au niveau de position plutôt que comme deux commandes indépendantes.
- Bybit Le TP/SL nécessite une position ouverte.
