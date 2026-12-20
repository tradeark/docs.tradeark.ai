# GET /orders-history

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/orders-history/)

Retourne l'historique de commande remplie et soutient le filtrage par type d'actif, symbole et compte des résultats.

## Paramètres de query

| Paramètres | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `account_id` | recommandé | Le compte sauvé UUID |
| `api_key` / `secret_key` | Conditionnelles | Les crédits lorsqu’ils `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Avec des crédits directs |
| `testnet` | Facultatif | Test ou drapeau |
| `asset_type` | Facultatif | `spot` ou `swap` |
| `symbol` | Facultatif | Filtre à un symbole |
| `limit` | Facultatif | Maximum de la ligne ; défaut `100` |

## Exemple

```bash
curl -G http://127.0.0.1:38182/orders-history \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "asset_type=swap" \
  --data-urlencode "symbol=BTCUSDT" \
  --data-urlencode "limit=50"
```

## Champs de réponse

| Champ | Description |
| --- | --- |
| `order_id` | Échange de commande |
| `symbol` | Symbole de change |
| `side` | `buy` ou `sell` |
| `position_side` | `long`, `short`ou null |
| `quantity` | quantité remplie |
| `price` | Prix moyen |
| `value` | Valeur en monnaie de quota |
| `fee` / `fee_currency` | Tarifs et factures d'actifs |
| `leverage` | Le débit pour les swap filles, sinon null |
| `margin_mode` | `cross`, `isolated`ou null |
| `asset_type` | `spot` ou `swap` |
| `entry_price` | Le prix d'entrée lorsque l'échange le fournit |
| `realized_pnl` | Le PNL est réalisé lorsque l’échange le fournit |
| `order_type` | `market`, `limit`- valeur échange spécifique normalisée |
| `created_at` / `filled_at` | ISO 8601 UTC étiquette |

## Notes

- La réponse est enracinée comme `ApiResponse<OrdersHistoryResponse>`.
- Ce point de fin est orienté vers le remplissage. Pour les commandes en cours, utilisez [GET /open-orders](open-orders.md).
