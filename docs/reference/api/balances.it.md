# GET /balances

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/balances/)

Ritorna il punto e i bilanci futuri per un conto. su scambi di account unificati, il punto e i bilanci futuri possono descrivere lo stesso pool collaterale.

## Parametri di Query

| Parametri | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | `okx`, `binance`, `bitget`, `gate`o `bybit` |
| `account_id` | raccomandato | Il conto salato UUID |
| `api_key` | Condizionato | È necessario quando `account_id` Non è usato |
| `secret_key` | Condizionato | È necessario quando `account_id` Non è usato |
| `passphrase` | Condizionato | Necessario per OKX e Bitget con credenziali diretti |
| `testnet` | Facoltativo | Il test o il bandiera |

## Esempio

```bash
curl -G http://127.0.0.1:38182/balances \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID"
```

## Risposta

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

## I campi di equilibrio

| Campo | Significato |
| --- | --- |
| `currency` | Il codice di attività come `USDT` |
| `available` | Libero equilibrio |
| `frozen` | Lockato equilibrio |
| `total` | `available + frozen` |

## Nota

- `unified=true` Il cambio utilizza un pool collaterale condiviso per spot e futures.
- Binance Mantenere un posto separato e futuri portafogli, in modo che i due arani possono essere diversi.
