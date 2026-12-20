# GET /positions

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/positions/)

Retourne les positions de swap actuellement ouvertes pour un compte de change. Ce point final est uniquement pour les positions contractuelles et ne comprend pas les balances.

## Paramètres de query

| Paramètres | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | `okx`, `binance`, `bitget`, `gate`ou `bybit` |
| `account_id` | recommandé | Le compte sauvé UUIDPréférez les crédits |
| `api_key` | Conditionnelles | Il faut quand `account_id` n'est pas utilisé |
| `secret_key` | Conditionnelles | Il faut quand `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Lorsque vous utilisez des crédits directs |
| `testnet` | Facultatif | `true` Pour la demo ou testnet, sinon |

## Exemple

```bash
curl -G http://127.0.0.1:38182/positions \
  --data-urlencode "exchange=bybit" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "testnet=true"
```

## Réponse

```json
{
  "success": true,
  "data": {
    "exchange": "Bybit",
    "positions": [
      {
        "symbol": "BTCUSDT",
        "side": "long",
        "size": "0.01",
        "entry_price": "64000",
        "mark_price": "64210",
        "liquidation_price": "61234",
        "unrealized_pnl": "2.10",
        "leverage": 5,
        "margin_mode": "cross"
      }
    ]
  }
}
```

## Les champs de position

| Champ | Description |
| --- | --- |
| `symbol` | Symbole de contrat d'échange |
| `side` | `long` ou `short` |
| `size` | Position de taille |
| `entry_price` | Prix d'entrée moyen |
| `mark_price` | Le prix de la marque actuelle lorsque l'échange le fournit |
| `liquidation_price` | Prix de liquidation quand disponible |
| `unrealized_pnl` | Profits ou pertes actuels |
| `leverage` | Le leverage appliqué |
| `margin_mode` | `cross` ou `isolated` |

## Notes

- `exchange` Il est nécessaire même lorsque vous utilisez `account_id`; l'échange de compte sauvé est appliqué après la recherche.
- Les points de stockage ne sont pas retournés ici. [GET /balances](balances.md) pour les balances.
