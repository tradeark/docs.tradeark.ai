# GET /positions

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/positions/)

Zurück die derzeit offenen Swap-Positionen für einen Austauschkonto. Dieses Endpunkt ist nur für Vertragspositionen und enthält keine Balance.

## Query Parameter

| Parameter | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | `okx`, `binance`, `bitget`, `gate`oder `bybit` |
| `account_id` | Empfohlen | Sparen Konto UUIDVorzugsweise über Rohkreditials |
| `api_key` | Bedingte | Bedarf, wenn `account_id` nicht verwendet |
| `secret_key` | Bedingte | Bedarf, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget Wenn Sie direkte Credentials verwenden |
| `testnet` | Optional | `true` für Demo oder Testnet, sonst live |

## Beispiel

```bash
curl -G http://127.0.0.1:38182/positions \
  --data-urlencode "exchange=bybit" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "testnet=true"
```

## Antwort

```json
{
  "success": true,
  "data": {
    "exchange": "Bybit",
    "positions": [
      {
        "symbol": "BTCUSDT",
        "side": "long",
        "size": "0.01",
        "entry_price": "64000",
        "mark_price": "64210",
        "liquidation_price": "61234",
        "unrealized_pnl": "2.10",
        "leverage": 5,
        "margin_mode": "cross"
      }
    ]
  }
}
```

## Position Felder

| Feld | Bedeutung |
| --- | --- |
| `symbol` | Standardisierte Vertragssymbolen |
| `side` | `long` oder `short` |
| `size` | Position Größe |
| `entry_price` | Durchschnittlicher Eintritt |
| `mark_price` | Aktuelle Markpreise, wenn die Austausch sie |
| `liquidation_price` | Liquidierung, wenn verfügbar |
| `unrealized_pnl` | Aktuelle unerfüllte Gewinne oder Verluste |
| `leverage` | Anwendung von Lift |
| `margin_mode` | `cross` oder `isolated` |

## Notizen

- `exchange` Sie sind auch immer nötig, wenn Sie `account_id`Der geschützte Konto wird nach der Suche angewendet.
- Die Spot-Holdungen werden hier nicht zurückgegeben. [GET /balances](balances.md) für die Portemonnaie.
