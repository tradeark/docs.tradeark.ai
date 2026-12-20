# POST /cancel-order

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/cancel-order/)

Annuler une commande non-TP/SL ouverte.

## Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `symbol` | Oui | Symbole de l'ordre original |
| `asset_type` | Oui | `spot` ou `swap` |
| `order_id` | Oui | L’identité de commande remis par `/place-order` ou enregistré `/open-orders` |
| `order_kind` | Facultatif | `regular` ou `conditional` |
| `account_id` | recommandé | Le compte sauvé UUID |
| `api_key` / `secret_key` | Conditionnelles | Les crédits lorsqu’ils `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Avec des crédits directs |
| `testnet` | Facultatif | Test ou drapeau |

## Réponse

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "symbol": "SOL-USDT-SWAP",
    "order_id": "3500631285938315264"
  }
}
```

## Notes

- Utiliser `order_kind=conditional` Lorsque le déclenchement des commandes d'entrée survient par [GET /open-orders](open-orders.md).
- Les commandes TP/SL utilisent un point de fin différent : [POST /cancel-tpsl](cancel-tpsl.md).
