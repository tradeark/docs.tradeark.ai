# POST /close-all

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/close-all/)

Fermez les positions ou liquidez les titres pour un symbole ou pour l'ensemble du type d'actif choisi.

## Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `asset_type` | Oui | `spot` ou `swap` |
| `symbol` | Facultatif | Ne pas fermer tout sous le choix `asset_type` |
| `account_id` | recommandé | Le compte sauvé UUID |
| `api_key` / `secret_key` | Conditionnelles | Les crédits lorsqu’ils `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Avec des crédits directs |
| `testnet` | Facultatif | Test ou drapeau |

## Réponse

La réponse est `ApiResponse<Vec<OrderResponse>>`Une ligne par ordre proche généré.

## Notes

- Quand `symbol` si l'exécuteur est omis, il tente de fermer chaque position éligible ou de détenir pour ce type d'actif.
- Le nettoyage de points peut encore laisser des petites balances en poussière en raison des frais ou des mesures minimales sur l'échange.
