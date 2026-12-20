# GET /positions-history

返回已結束的 `swap` 倉位歷史。它是按整筆倉位生命週期彙總的歷史，不是逐筆成交歷史。

## 查詢引數

| 引數 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `account_id` | 推薦 | 已儲存賬戶 UUID |
| `api_key` / `secret_key` | 條件必填 | 不使用 `account_id` 時直接傳金鑰 |
| `passphrase` | 條件必填 | OKX 和 Bitget 直連金鑰時需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |
| `symbol` | 可選 | 限定單一交易對 |
| `limit` | 可選 | 最大返回條數，預設 `100` |

## 響應欄位

| 欄位 | 說明 |
| --- | --- |
| `position_id` | 交易所記錄 ID 或倉位 ID |
| `symbol` | 交易所歸一化後的交易對 |
| `direction` | `long` 或 `short` |
| `quantity` | 已平數量 |
| `entry_price` | 交易所提供時的開倉均價 |
| `exit_price` | 平倉均價 |
| `realized_pnl` | 已實現盈虧 |
| `fee` / `fee_currency` | 手續費金額與幣種 |
| `leverage` | 可用時返回的槓桿值 |
| `margin_mode` | `cross`、`isolated` 或 null |
| `opened_at` | 交易所提供時的開倉時間 |
| `closed_at` | 平倉時間 |

## 說明

- 這個介面只看 `swap` 歷史。
- 不同交易所返回的歷史欄位不一致，所以 `entry_price` 和 `opened_at` 可能為 null。