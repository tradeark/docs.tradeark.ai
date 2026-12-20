# GET /balances

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/balances/)

Auf vereinheitlichen Konten können die Spot- und Futures-Räsen den gleichen Kollateralpool beschreiben.

## Query Parameter

| Parameter | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | `okx`, `binance`, `bitget`, `gate`oder `bybit` |
| `account_id` | Empfohlen | Sparen Konto UUID |
| `api_key` | Bedingte | Bedarf, wenn `account_id` nicht verwendet |
| `secret_key` | Bedingte | Bedarf, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget mit direkten Glaubenswürdigkeiten |
| `testnet` | Optional | Demo oder Testnet |

## Beispiel

```bash
curl -G http://127.0.0.1:38182/balances \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID"
```

## Antwort

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "spot": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "futures": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "unified": true
  }
}
```

## Balanzfelder

| Feld | Bedeutung |
| --- | --- |
| `currency` | Der Vermögenscode wie `USDT` |
| `available` | Freie Balance |
| `frozen` | Locked Balance |
| `total` | `available + frozen` |

## Notizen

- `unified=true` Das bedeutet, dass der Austausch einen gemeinsamen Kollateralpool für Spot und Futures verwendet.
- Binance Er hält separate Poste und Futures-Photels, so dass die beiden Aräys unterschiedlich sein können.
