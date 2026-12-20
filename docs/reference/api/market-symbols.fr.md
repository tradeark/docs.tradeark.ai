# GET /market/symbols

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/market-symbols/)

Retourne la liste des symboles négociables de l'API.

## Paramètres de query

| Paramètres | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `asset_type` | Facultatif | `spot` ou `swap` |

## Champs de réponse

| Champ | Description |
| --- | --- |
| `symbol` | Symbole normalisé |
| `base` / `quote` | Base et actifs de quota |
| `asset_type` | `spot` ou `swap` |
| `exchange` | Échange de Slogan |
| `contract_size` | Le montant de l’actif par contrat ; `1` Pour le spot |
| `volume_usd_24h` | Volume d'environ 24h |

## Notes

- Le cache exécutif fait des listes de symboles pendant cinq minutes pour réduire la charge d'échanges.
- Ce point de vue est public et n’a pas besoin d’accréditations.
