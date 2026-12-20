# GET /market/symbols

返回來自公開交易所介面的可交易 symbol 列表。

## 查詢引數

| 引數 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `asset_type` | 可選 | `spot` 或 `swap` |

## 響應欄位

| 欄位 | 說明 |
| --- | --- |
| `symbol` | 歸一化後的交易對 |
| `base` / `quote` | 基礎幣和報價幣 |
| `asset_type` | `spot` 或 `swap` |
| `exchange` | 交易所標識 |
| `contract_size` | 每張合約對應的基礎幣數量；現貨固定為 `1` |
| `volume_usd_24h` | 近 24 小時近似美元成交量 |

## 說明

- 為了減輕交易所壓力，執行器會把 symbol 列表快取五分鐘。
- 這是公開介面，不需要任何憑據。