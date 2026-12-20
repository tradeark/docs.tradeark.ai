# POST /cancel-tpsl

用於取消由 `/set-tpsl` 建立的止盈 / 止損保護。

## 請求體欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `symbol` | 是 | 受保護交易對 |
| `asset_type` | 是 | `spot` 或 `swap` |
| `position_side` | 可選 | 某些交易所在對沖模式下需要這個方向 |
| `take_profit_order_id` | 條件必填 | 止盈腿 ID |
| `stop_loss_order_id` | 條件必填 | 止損腿 ID |
| `account_id` | 推薦 | 已儲存賬戶 UUID |
| `api_key` / `secret_key` | 條件必填 | 不使用 `account_id` 時直接傳金鑰 |
| `passphrase` | 條件必填 | OKX 和 Bitget 直連金鑰時需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |

## 說明

- 大多數交易所至少需要提供一個訂單 ID。
- Bybit 合約是例外：處理器允許不帶顯式訂單 ID，直接按倉位級清除 TP/SL。