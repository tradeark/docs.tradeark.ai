# /settings/ai

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/settings-ai/)

Persiste les paramètres de fournisseur d'IA local pour l'UI intégré et les fonctionnalités d'automatisation locale.

## GET /settings/ai

Retourner la racine sauvée JSONou `{}` Quand rien n’a encore été stocké.

## POST /settings/ai

Équiper la raide JSON Le corps et le retour :

```json
{ "ok": true }
```

## Le mode payload actuel

Le site local écrit actuellement cette forme d'objet :

```json
{
  "defaultId": "profile-1",
  "profiles": [
    {
      "id": "profile-1",
      "name": "Primary model",
      "baseUrl": "https://api.example.com/v1",
      "apiKey": "sk-...",
      "model": "gpt-5.4",
      "systemInstruction": "You are a trading assistant."
    }
  ]
}
```

## Notes

- Le tueur dévoile ce corps comme opaque JSONIl ne s’agit pas d’un régime strict.
- Utiliser [POST /ai/proxy](ai-proxy.md) Pour les exigences de l’outbound.
