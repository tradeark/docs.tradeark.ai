# GET /positions-history

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/positions-history/)

Retourne l'historique de position fermée.Cette est l'historique de réglage du niveau de position plutôt que l'historique de commande par remplissage.

## Paramètres de query

| Paramètres | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `account_id` | recommandé | Le compte sauvé UUID |
| `api_key` / `secret_key` | Conditionnelles | Les crédits lorsqu’ils `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Avec des crédits directs |
| `testnet` | Facultatif | Test ou drapeau |
| `symbol` | Facultatif | Filtre un symbole |
| `limit` | Facultatif | Maximum de la ligne ; défaut `100` |

## Champs de réponse

| Champ | Description |
| --- | --- |
| `position_id` | Échange de données ou position |
| `symbol` | Symbole de change |
| `direction` | `long` ou `short` |
| `quantity` | taille ferme |
| `entry_price` | Le prix d'entrée lorsque l'échange le dévoile |
| `exit_price` | Prix de sortie |
| `realized_pnl` | Profits ou pertes réalisés |
| `fee` / `fee_currency` | Le montant et le facturage des actifs |
| `leverage` | Le site de la mise à disposition |
| `margin_mode` | `cross`, `isolated`ou null |
| `opened_at` | Le temps ouvert lorsque l’échange le fournit |
| `closed_at` | Le temps proche |

## Notes

- Ce point de fin est pour `swap` Histoire seulement.
- Les échanges diffèrent dans la quantité de métadonnées historiques qu’ils exposent, donc `entry_price` et `opened_at` peut être nulle.
