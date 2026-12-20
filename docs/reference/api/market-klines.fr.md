# GET /market/klines

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/market-klines/)

Retour des bougies historiques.

## Paramètres de query

| Paramètres | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `symbol` | Oui | Symbole à demander |
| `interval` | Facultatif | Défauts à `1h`• Exemples : `1m`, `5m`, `15m`, `1h`, `4h`, `1d` |
| `limit` | Facultatif | Défauts à `200` |
| `before` | Facultatif | Unis timestamp en secondes; les bougies de foudre plus anciennes que ce point |

## Champs de candel

| Champ | Description |
| --- | --- |
| `time` | Unicode secondaire |
| `open` | Prix ouvert |
| `high` | Prix élevé |
| `low` | Prix bas |
| `close` | Près de prix |
| `volume` | Volume |
