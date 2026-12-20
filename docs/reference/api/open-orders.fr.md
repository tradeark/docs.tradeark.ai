# GET /open-orders

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/open-orders/)

Retourne actuellement les commandes non TP/SL. Vous pouvez filtrer par type d'actif et le symbole.

## Paramètres de query

| Paramètres | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `account_id` | recommandé | Le compte sauvé UUID |
| `api_key` / `secret_key` | Conditionnelles | Les crédits lorsqu’ils `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Avec des crédits directs |
| `testnet` | Facultatif | Test ou drapeau |
| `asset_type` | Facultatif | `spot` ou `swap` |
| `symbol` | Facultatif | Filtre un symbole |

## Champs de réponse

| Champ | Description |
| --- | --- |
| `order_id` | Échange de commande |
| `symbol` | Symbole de change |
| `order_type` | `market` ou `limit` |
| `order_kind` | `regular` ou `conditional` Lorsque la fourniture |
| `side` | `buy` ou `sell` |
| `price` | Prix limité, si |
| `trigger_price` | Prix de la commande conditionnelle |
| `quantity` | quantité demandée |
| `filled_quantity` | quantité déjà remplie |
| `status` | Le statut de l'Open Order |
| `asset_type` | `spot` ou `swap` |
| `position_side` | `long`, `short`ou null |
| `created_at` | ISO 8601 UTC Temps de détection |

## Notes

- Utiliser [POST /cancel-order](cancel-order.md) avec `order_id` Annuler une ligne.
- Les commandes d'entrée peuvent apparaître ici avec `order_kind=conditional`.
