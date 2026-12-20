# GET /orders-history

返回已成交訂單歷史，並支援按資產型別、交易對、返回條數過濾。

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
| `limit` | 可選 | 最大返回條數，預設 `100` |

## 示例

```bash
curl -G http://127.0.0.1:38182/orders-history \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "asset_type=swap" \
  --data-urlencode "symbol=BTCUSDT" \
  --data-urlencode "limit=50"
```

## 響應欄位

| 欄位 | 說明 |
| --- | --- |
| `order_id` | 交易所訂單 ID |
| `symbol` | 交易所歸一化後的交易對 |
| `side` | `buy` 或 `sell` |
| `position_side` | `long`、`short` 或 null |
| `quantity` | 成交數量 |
| `price` | 平均成交價 |
| `value` | 報價幣計價的成交額 |
| `fee` / `fee_currency` | 手續費及手續費幣種 |
| `leverage` | 合約成交的槓桿，現貨為 null |
| `margin_mode` | `cross`、`isolated` 或 null |
| `asset_type` | `spot` 或 `swap` |
| `entry_price` | 交易所提供時的開倉價 |
| `realized_pnl` | 交易所提供時的已實現盈虧 |
| `order_type` | `market`、`limit` 或歸一化後的交易所值 |
| `created_at` / `filled_at` | ISO 8601 UTC 時間戳 |

## 說明

- 這個介面的整體返回是 `ApiResponse<OrdersHistoryResponse>`。
- 它關注的是已成交記錄；當前掛單請看 [GET /open-orders](open-orders.md)。