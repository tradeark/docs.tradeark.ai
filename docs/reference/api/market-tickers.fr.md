# GET /market/tickers

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/market-tickers/)

Retourne une carte de symbole au dernier prix pour plusieurs instruments à la fois.

## Paramètres de query

| Paramètres | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `asset_type` | Facultatif | `spot` ou `swap` |

## Réponse Formes

```json
{
  "success": true,
  "exchange": "bybit",
  "tickers": {
    "BTCUSDT": "64000.1",
    "ETHUSDT": "3100.2"
  }
}
```

## Notes

- Cette route ne remet que les derniers prix, pas les champs de billets uniques plus riches [GET /market/ticker](market-ticker.md).
