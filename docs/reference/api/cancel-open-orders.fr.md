# POST /cancel-open-orders

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/cancel-open-orders/)

Il peut cibler un symbole ou l'ensemble du compte, et il peut facultativement inclure les commandes TP/SL.

## Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `symbol` | Facultatif | Limitation à un symbole |
| `asset_type` | Facultatif | `spot` ou `swap`• Ne pas inclure les deux |
| `include_tpsl` | Facultatif | Défauts à `true` |
| `max_parallel` | Facultatif | L’indice de la concurrence pour la logique d’annulation |
| `account_id` | recommandé | Le compte sauvé UUID |
| `api_key` / `secret_key` | Conditionnelles | Les crédits lorsqu’ils `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Avec des crédits directs |
| `testnet` | Facultatif | Test ou drapeau |

## Champs de réponse

| Champ | Description |
| --- | --- |
| `exchange` | Nom de change |
| `total` | Total de la ligne considérée |
| `cancelled` | Le numéro annulé |
| `failed` | Le nombre qui échoue |
| `errors` | Aggrégation de la ligne d'erreur |
| `results[]` | Résultats par commande |

Chaque `results[]` L’article comprend `order_id`, `symbol`, `kind`, `success`et optionnel `message`.

## Notes

- C'est la route de nettoyage la plus rapide lorsque vous devez flatter les commandes pendantes d'un compte avant de revenir à l'automatisation.
- `kind` est `order` ou `tpsl` Le résultat par-ro.
