# POST /set-tpsl

用於給現貨或合約倉位建立止盈 / 止損保護。

## 請求體欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `symbol` | 是 | 需要保護的交易對 |
| `asset_type` | 是 | `spot` 或 `swap` |
| `side` | 是 | 平倉方向：保護多頭用 `sell`，保護空頭用 `buy` |
| `quantity` | 可選 | 受保護數量 |
| `quantity_unit` | 可選 | `base` 或 `exchange` |
| `take_profit_price` | 條件必填 | 如果沒有 `stop_loss_price`，則必須提供 |
| `stop_loss_price` | 條件必填 | 如果沒有 `take_profit_price`，則必須提供 |
| `position_side` | 可選 | 對沖模式下的 `long` 或 `short` |
| `account_id` | 推薦 | 已儲存賬戶 UUID |
| `api_key` / `secret_key` | 條件必填 | 不使用 `account_id` 時直接傳金鑰 |
| `passphrase` | 條件必填 | OKX 和 Bitget 直連金鑰時需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |

## 響應欄位

| 欄位 | 說明 |
| --- | --- |
| `exchange` | 交易所名稱 |
| `symbol` | 受保護交易對 |
| `take_profit_order_id` | 建立成功時的止盈腿 ID |
| `stop_loss_order_id` | 建立成功時的止損腿 ID |

## 說明

- `take_profit_price` 和 `stop_loss_price` 至少要提供一個。
- 有些交易所是按倉位級設定 TP/SL，不一定真的產生兩張獨立訂單。
- Bybit 合約 TP/SL 需要賬戶裡已經有對應持倉。