# /settings/bots

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/settings-bots/)

Réserver le temps de fonctionnement et l'état de configuration pour l'UI local.

## GET /settings/bots

Retourner la racine sauvée JSONLorsque rien n’a été stocké, l’exécuteur revient actuellement `null`.

## POST /settings/bots

Équiper la raide JSON Le corps et le retour :

```json
{ "ok": true }
```

## Le mode payload actuel

L’UI écrit actuellement une série d’objets comme :

```json
[
  {
    "id": "bot-1",
    "name": "BTC trend bot",
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "assetType": "swap",
    "interval": "1h",
    "enabled": true,
    "config": { "mode": "semi_auto", "accountIds": ["ACCOUNT_UUID"] },
    "stats": { "trades": 0, "pnl": 0 },
    "logs": [],
    "runtime": { "state": "idle", "nextAt": null }
  }
]
```

## Notes

- Le député a considéré ce point comme opaque JSON Il ne fait pas de programme complet.
- Cette route est destinée à la persistance de l'UI local, et non comme une API d'automatisation publique stable.
