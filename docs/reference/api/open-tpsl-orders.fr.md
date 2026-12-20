# GET /open-tpsl-orders

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/open-tpsl-orders/)

Il revient actuellement en attente de prélèvements et d’ordre stop-loss.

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
| `order_id` | TP/SL ID de commande |
| `symbol` | Symbole de change |
| `tp_trigger_price` | Le prix de la prise en charge lorsqu'il est présent |
| `sl_trigger_price` | Stop-loss trigger prix quand il est présent |
| `side` | direction de fermeture |
| `quantity` | Quantité protégée ou nulle pour la protection de position complète |
| `asset_type` | `spot` ou `swap` |
| `position_side` | `long`, `short`ou null |
| `created_at` | ISO 8601 UTC Temps de détection |

## Notes

- Utiliser [POST /cancel-tpsl](cancel-tpsl.md) Annuler une ou les deux jambes.
- Bybit le swap TP/SL est positionnel, de sorte que certaines lignes peuvent être omis `quantity`.
