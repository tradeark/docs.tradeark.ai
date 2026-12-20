# /settings/bots

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/settings-bots/)

Speichert die Bott-Runtime und Konfigurationsstatus für den lokalen UI.

## GET /settings/bots

Rückkehr der Rückschlüssel JSONWenn nichts gespeichert wurde, kehrt der Exekutor zur Zeit zurück `null`.

## POST /settings/bots

Speichern Sie die Rohr JSON Körper und Rückkehr:

```json
{ "ok": true }
```

## Aktuelle UI Payload Form

Die UI schreibt derzeit eine Reihe von Bots wie:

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

## Notizen

- Der Exekutor speichert diesen Endpunkt als unsichtbar JSON Und es validiert nicht ein volles Bot-System.
- Diese Route ist für die lokale UI-Vertrauen bestimmt, nicht als stabile öffentliche Automatisierung API.
