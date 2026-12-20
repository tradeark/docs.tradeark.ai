# POST /place-order

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/place-order/)

Places de place ou des commandes de swap. `/order` C’est un héritage qui appelle le même opérateur.

## Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `symbol` | Oui | Les paires de trading comme `BTCUSDT` ou `BTC/USDT` |
| `asset_type` | Oui | `spot` ou `swap` |
| `side` | Oui | `buy` ou `sell` |
| `quantity` | Oui | Taille de commande demandée |
| `quantity_unit` | Facultatif | `base` ou `exchange` |
| `order_type` | Facultatif | Défauts à `market`Utiliser `limit` Pour les ordres |
| `price` | Conditionnelles | Il faut quand `order_type=limit` |
| `leverage` | Facultatif | Le défaut, le défaut `1` |
| `margin_mode` | Facultatif | `cross` ou `isolated` |
| `position_side` | Facultatif | `long` ou `short` Pour les comptes de mode hedge |
| `action` | Facultatif | `open` ou `close` |
| `trigger_price` | Facultatif | Prix de la commande conditionnelle |
| `trigger_direction` | Facultatif | `above` ou `below` |
| `auto_reverse` | Facultatif | `1` Fermer le côté opposé avant l'ouverture |
| `account_id` | recommandé | Le compte sauvé UUID |
| `api_key` / `secret_key` | Conditionnelles | Les crédits lorsqu’ils `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Avec des crédits directs |
| `testnet` | Facultatif | Test ou drapeau |

## Exemple

```bash
curl -X POST http://127.0.0.1:38182/place-order \
  -H "Content-Type: application/json" \
  -d '{
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "asset_type": "swap",
    "side": "buy",
    "action": "open",
    "quantity": 0.001,
    "quantity_unit": "base",
    "leverage": 3,
    "order_type": "market",
    "account_id": "ACCOUNT_UUID",
    "testnet": true
  }'
```

## Réponse

```json
{
  "success": true,
  "data": {
    "success": true,
    "order_id": "1234567890",
    "exchange": "Bybit",
    "symbol": "BTCUSDT",
    "side": "buy",
    "quantity": "0.001",
    "message": null
  }
}
```

## Notes

- Quand `account_id` Les informations manquantes sont remplies du compte sauvé.
- `trigger_price` Plus `trigger_direction` Demande d'une commande conditionnelle sur les échanges de change soutenus.
- Le retour des échecs `success=false` et une lecture `error` Message de .
