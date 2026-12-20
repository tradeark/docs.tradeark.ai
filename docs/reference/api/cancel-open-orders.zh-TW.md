# POST /cancel-open-orders

用於一次性取消多筆未成交訂單。既可以只針對一個交易對，也可以清理整個賬戶，還可以選擇是否把 TP/SL 一併取消。

## 請求體欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `symbol` | 可選 | 只取消指定交易對 |
| `asset_type` | 可選 | `spot` 或 `swap`；省略則兩者都包含 |
| `include_tpsl` | 可選 | 預設 `true` |
| `max_parallel` | 可選 | fallback 批次取消時的併發提示 |
| `account_id` | 推薦 | 已儲存賬戶 UUID |
| `api_key` / `secret_key` | 條件必填 | 不使用 `account_id` 時直接傳金鑰 |
| `passphrase` | 條件必填 | OKX 和 Bitget 直連金鑰時需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |

## 響應欄位

| 欄位 | 說明 |
| --- | --- |
| `exchange` | 交易所名稱 |
| `total` | 總共處理的訂單數 |
| `cancelled` | 成功取消數量 |
| `failed` | 失敗數量 |
| `errors` | 彙總錯誤資訊列表 |
| `results[]` | 每一條訂單的結果 |

每個 `results[]` 項包含 `order_id`、`symbol`、`kind`、`success` 和可選的 `message`。

## 說明

- 當你需要在重啟自動化前快速清空賬戶掛單時，這個介面最方便。
- 每條結果中的 `kind` 只會是 `order` 或 `tpsl`。