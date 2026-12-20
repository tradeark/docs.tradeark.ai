# POST /close-all

用於按一個交易對或整個資產型別執行平倉 / 清倉。

## 請求體欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `asset_type` | 是 | `spot` 或 `swap` |
| `symbol` | 可選 | 省略時表示清理當前 `asset_type` 下全部可關閉物件 |
| `account_id` | 推薦 | 已儲存賬戶 UUID |
| `api_key` / `secret_key` | 條件必填 | 不使用 `account_id` 時直接傳金鑰 |
| `passphrase` | 條件必填 | OKX 和 Bitget 直連金鑰時需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |

## 響應說明

整體返回型別是 `ApiResponse<Vec<OrderResponse>>`，每一行代表執行器生成的一筆平倉訂單。

## 說明

- 省略 `symbol` 時，執行器會盡量關閉當前資產型別下的全部倉位或持倉。
- 現貨清倉後仍可能因為手續費或最小精度限制留下少量 dust。