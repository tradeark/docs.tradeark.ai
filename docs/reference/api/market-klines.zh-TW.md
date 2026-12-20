# GET /market/klines

返回歷史 OHLCV K 線資料。

## 查詢引數

| 引數 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `symbol` | 是 | 要查詢的交易對 |
| `interval` | 可選 | 預設 `1h`；例如 `1m`、`5m`、`15m`、`1h`、`4h`、`1d` |
| `limit` | 可選 | 預設 `200` |
| `before` | 可選 | Unix 秒級時間戳；用於取更早的資料 |

## K 線欄位

| 欄位 | 說明 |
| --- | --- |
| `time` | Unix 秒級時間戳 |
| `open` | 開盤價 |
| `high` | 最高價 |
| `low` | 最低價 |
| `close` | 收盤價 |
| `volume` | 成交量 |