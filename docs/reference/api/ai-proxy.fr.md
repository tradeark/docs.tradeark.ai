# POST /ai/proxy

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/ai-proxy/)

Un outbound à l'extérieur HTTP Demande par le commissaire local.

## Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `url` | Oui | Le full upstream |
| `headers` | Oui | String-to-string pour le titre |
| `body` | Oui | Arbitration JSON Le corps de demande |

## Exemple

```json
{
  "url": "https://api.example.com/v1/chat/completions",
  "headers": {
    "Authorization": "Bearer sk-..."
  },
  "body": {
    "model": "gpt-5.4",
    "messages": [
      { "role": "user", "content": "Summarize BTC market structure." }
    ]
  }
}
```

## Réponse comportementale

- Le député revient à l’aube HTTP Code de statut.
- Le responsable de l’exécution retourne le corps de réponse ascendante.
- Cette route ne donne pas de réponses `ApiResponse<T>`.

## Notes

- Le trader retire jusqu'à trois fois lorsque le upstream revient HTTP `529`.
- C’est une route d’aide locale ; garder des secrets de tiers sur la machine locale seulement.
