# POST /cancel-tpsl

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/cancel-tpsl/)

Annuler la protection TP et/ou SL créée par `/set-tpsl`.

## Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `symbol` | Oui | Symbole protégé |
| `asset_type` | Oui | `spot` ou `swap` |
| `position_side` | Facultatif | Le côté de l'hébergement quand le échange en a besoin |
| `take_profit_order_id` | Conditionnelles | Le pied ID |
| `stop_loss_order_id` | Conditionnelles | Le pied ID |
| `account_id` | recommandé | Le compte sauvé UUID |
| `api_key` / `secret_key` | Conditionnelles | Les crédits lorsqu’ils `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Avec des crédits directs |
| `testnet` | Facultatif | Test ou drapeau |

## Notes

- Pour la plupart des échanges, au moins un identifiant de commande est requis.
- Bybit swap est l'exception : le trader permet la clarification de niveau de position sans identifiants d'ordre explicites.
