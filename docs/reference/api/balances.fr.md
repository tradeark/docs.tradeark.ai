# GET /balances

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/balances/)

Retourner les points et futures pour un compte. Sur les échanges de comptes unifiés, le point et futures peuvent décrire la même base collatérale.

## Paramètres de query

| Paramètres | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | `okx`, `binance`, `bitget`, `gate`ou `bybit` |
| `account_id` | recommandé | Le compte sauvé UUID |
| `api_key` | Conditionnelles | Il faut quand `account_id` n'est pas utilisé |
| `secret_key` | Conditionnelles | Il faut quand `account_id` n'est pas utilisé |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget Avec des crédits directs |
| `testnet` | Facultatif | Test ou drapeau |

## Exemple

```bash
curl -G http://127.0.0.1:38182/balances \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID"
```

## Réponse

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "spot": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "futures": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "unified": true
  }
}
```

## Les champs d’équilibre

| Champ | Description |
| --- | --- |
| `currency` | Code d’actifs comme `USDT` |
| `available` | Le libre équilibre |
| `frozen` | Locké de l’équilibre |
| `total` | `available + frozen` |

## Notes

- `unified=true` Le change utilise un seul bassin collatéral pour le spot et les futures.
- Binance Il maintient des portefeuilles séparées et futures, de sorte que les deux rayons peuvent différer.
