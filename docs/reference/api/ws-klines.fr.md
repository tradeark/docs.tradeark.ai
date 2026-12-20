# WS /ws/klines

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/ws-klines/)

Proxie un flux de cline en temps réel de l'échange au navigateur local ou client.

## Connexion URL

```text
ws://127.0.0.1:38182/ws/klines?exchange=okx&symbol=BTC-USDT-SWAP&interval=1m
```

## Paramètres de query

| Paramètres | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `symbol` | Oui | Symbole pour s'abonner |
| `interval` | Facultatif | Défauts à `1m` |

## Frameurs

Le premier cadre de contrôle confirme l'abonnement :

```json
{ "type": "subscribed", "exchange": "okx", "symbol": "BTC-USDT-SWAP", "interval": "1m" }
```

Chaque tableau contient un objet clinique :

```json
{ "time": 1700000000, "open": "50000", "high": "50100", "low": "49900", "close": "50050", "volume": "120.5" }
```

Si la configuration échoue, le socket peut émettre:

```json
{ "type": "error", "message": "..." }
```
