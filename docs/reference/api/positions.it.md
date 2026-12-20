# GET /positions

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/positions/)

Ritorna le posizioni di cambio attualmente aperte per un conto di cambio.Questo punto finale è solo per le posizioni contrattuali e non include i bilanci.

## Parametri di Query

| Parametri | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | `okx`, `binance`, `bitget`, `gate`o `bybit` |
| `account_id` | raccomandato | Il conto salato UUIDPreferito rispetto alle credenziali |
| `api_key` | Condizionato | È necessario quando `account_id` Non è usato |
| `secret_key` | Condizionato | È necessario quando `account_id` Non è usato |
| `passphrase` | Condizionato | Necessario per OKX e Bitget Quando si utilizzano credenziali |
| `testnet` | Facoltativo | `true` per demo o testnet, altrimenti vivo |

## Esempio

```bash
curl -G http://127.0.0.1:38182/positions \
  --data-urlencode "exchange=bybit" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "testnet=true"
```

## Risposta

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

## I campi di posizione

| Campo | Significato |
| --- | --- |
| `symbol` | Il simbolo di contratto normalizzato |
| `side` | `long` o `short` |
| `size` | Dimensioni di posizione |
| `entry_price` | Prezzo di ingresso medio |
| `mark_price` | Il prezzo di marchio corrente quando lo scambio fornisce |
| `liquidation_price` | Prezzo di liquidazione quando disponibile |
| `unrealized_pnl` | Profitto o perdita non realizzata |
| `leverage` | Il leverage applicato |
| `margin_mode` | `cross` o `isolated` |

## Nota

- `exchange` è ancora necessario anche quando si utilizza `account_id`Il conto salato viene applicato dopo la ricerca.
- I punti di deposito non vengono restituiti qui. [GET /balances](balances.md) per il bilancio della borsa.
