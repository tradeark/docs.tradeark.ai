# POST /place-order

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/place-order/)

Platz oder Swap-Bestellungen `/order` Es ist ein Alia, der den gleichen Handler nennt.

## Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `symbol` | Ja | Ein Handelspaar wie `BTCUSDT` oder `BTC/USDT` |
| `asset_type` | Ja | `spot` oder `swap` |
| `side` | Ja | `buy` oder `sell` |
| `quantity` | Ja | Anforderte Größe |
| `quantity_unit` | Optional | `base` oder `exchange` |
| `order_type` | Optional | Defekte zu `market`• Gebrauch `limit` für die Aufträge |
| `price` | Bedingte | Bedarf, wenn `order_type=limit` |
| `leverage` | Optional | Swap Liverage, Standard `1` |
| `margin_mode` | Optional | `cross` oder `isolated` |
| `position_side` | Optional | `long` oder `short` für Hedge-Mode Swap Konten |
| `action` | Optional | `open` oder `close` |
| `trigger_price` | Optional | Trigger Preis für Bedingungen Einträge |
| `trigger_direction` | Optional | `above` oder `below` |
| `auto_reverse` | Optional | `1` Schließen Sie die Gegenteilseite vor der Öffnung |
| `account_id` | Empfohlen | Sparen Konto UUID |
| `api_key` / `secret_key` | Bedingte | Direktvertreter, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget mit direkten Glaubenswürdigkeiten |
| `testnet` | Optional | Demo oder Testnet |

## Beispiel

```bash
curl -X POST http://127.0.0.1:38182/place-order \
  -H "Content-Type: application/json" \
  -d '{
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "asset_type": "swap",
    "side": "buy",
    "action": "open",
    "quantity": 0.001,
    "quantity_unit": "base",
    "leverage": 3,
    "order_type": "market",
    "account_id": "ACCOUNT_UUID",
    "testnet": true
  }'
```

## Antwort

```json
{
  "success": true,
  "data": {
    "success": true,
    "order_id": "1234567890",
    "exchange": "Bybit",
    "symbol": "BTCUSDT",
    "side": "buy",
    "quantity": "0.001",
    "message": null
  }
}
```

## Notizen

- Wann `account_id` ist vorhanden, fehlende Bestätigungen werden aus dem gespeicherten Konto gefüllt.
- `trigger_price` Plus `trigger_direction` Erfordert eine bedingungslose Eintrittsanordnung für unterstützte Swap-Austausch.
- Versagen zurück `success=false` und eine Lesbarkeit `error` Nachricht zu
