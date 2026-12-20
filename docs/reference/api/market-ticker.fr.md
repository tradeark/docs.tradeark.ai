# GET /market/ticker

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/market-ticker/)

Retourner un snapshot de ticker.

## Paramètres de query

| Paramètres | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `symbol` | Oui | Symbole à demander |

## Champs de réponse

| Champ | Description |
| --- | --- |
| `symbol` | Symbole normalisé |
| `last` | Dernière valeur commerciale |
| `change_24h` | 24h pourcentage |
| `high_24h` | 24h de haute |
| `low_24h` | 24h basse |
| `volume_24h` | 24h Volume |
