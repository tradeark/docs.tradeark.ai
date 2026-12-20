# GET /market/tickers

一次性返回多個交易對的最新價格對映。

## 查詢引數

| 引數 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `asset_type` | 可選 | `spot` 或 `swap` |

## 響應結構

```json
{
  "success": true,
  "exchange": "bybit",
  "tickers": {
    "BTCUSDT": "64000.1",
    "ETHUSDT": "3100.2"
  }
}
```

## 說明

- 這個介面只返回最新價，不返回 [GET /market/ticker](market-ticker.md) 那種更豐富的單標的欄位。