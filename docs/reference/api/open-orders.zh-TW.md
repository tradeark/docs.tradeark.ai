# GET /open-orders

返回當前未成交的普通掛單。你可以按資產型別和交易對做可選過濾。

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
| `order_id` | 交易所訂單 ID |
| `symbol` | 交易所歸一化後的交易對 |
| `order_type` | `market` 或 `limit` |
| `order_kind` | 可用時為 `regular` 或 `conditional` |
| `side` | `buy` 或 `sell` |
| `price` | 限價單價格，可為空 |
| `trigger_price` | 條件開單的觸發價 |
| `quantity` | 原始下單數量 |
| `filled_quantity` | 已成交數量 |
| `status` | 當前掛單狀態 |
| `asset_type` | `spot` 或 `swap` |
| `position_side` | `long`、`short` 或 null |
| `created_at` | ISO 8601 UTC 時間戳 |

## 說明

- 想撤銷某一條掛單時，用 [POST /cancel-order](cancel-order.md) 並傳對應的 `order_id`。
- 條件開單有時也會出現在這裡，這類記錄通常會帶 `order_kind=conditional`。