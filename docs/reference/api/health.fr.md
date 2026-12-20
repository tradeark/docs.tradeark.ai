# GET /health

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/health/)

Vérifier la disponibilité du service local. `GET /api/health` Il revient à la même réponse de santé.

## Demande

Pas de paramètres de requête, pas de corps de demande et pas d'authentification.

## Exemple

```bash
curl -fsS http://127.0.0.1:38182/health
```

## Réponse

```json
{
  "status": "ok",
  "service": "TradeArk",
  "version": "<display-version>",
  "base_version": "<base-version>",
  "build_timestamp_utc": "2026-05-10T12:00:00Z",
  "embedded_ui": true,
  "timestamp": "2026-05-10T12:00:01Z"
}
```

## Champs de réponse

| Champ | Type | Description |
| --- | --- | --- |
| `status` | String | `ok` Quand l’exécuteur est |
| `service` | String | Actualité de l'information : aujourd'hui, il `TradeArk` |
| `version` | String | Version de l'affichage humain |
| `base_version` | String | Version de base |
| `build_timestamp_utc` | String ou null | Construire un timestamp intégré dans le binaire |
| `embedded_ui` | Boulien | Si le binaire comprend les actifs locaux |
| `timestamp` | String | Temps de réponse en ISO 8601 UTC |

## Notes

- Utilisez ce point de fin d’abord après l’installation, le réinitialisation ou la restauration du service.
- `GET /` Ouverture de l’interface Web. `GET /health` Pour les contrôles automatiques.
