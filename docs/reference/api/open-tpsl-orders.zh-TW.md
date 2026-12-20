# GET /open-tpsl-orders

返回當前待觸發的止盈止損訂單。

## 查詢引數

| 引數 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `account_id` | 推薦 | 已儲存賬戶 UUID |
| `api_key` / `secret_key` | 條件必填 | 不使用 `account_id` 時直接傳金鑰 |
| `passphrase` | 條件必填 | OKX 和 Bitget 直連金鑰時需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |
| `asset_type` | 可選 | `spot` 或 `swap` |
| `symbol` | 可選 | 限定單一交易對 |

## 響應欄位

| 欄位 | 說明 |
| --- | --- |
| `order_id` | TP/SL 訂單 ID |
| `symbol` | 交易所歸一化後的交易對 |
| `tp_trigger_price` | 有值時表示止盈觸發價 |
| `sl_trigger_price` | 有值時表示止損觸發價 |
| `side` | 平倉方向 |
| `quantity` | 受保護數量；整倉保護時可能為 null |
| `asset_type` | `spot` 或 `swap` |
| `position_side` | `long`、`short` 或 null |
| `created_at` | ISO 8601 UTC 時間戳 |

## 說明

- 想取消其中一腿或兩腿時，用 [POST /cancel-tpsl](cancel-tpsl.md)。
- Bybit 的合約 TP/SL 是倉位級，所以部分記錄不會返回 `quantity`。