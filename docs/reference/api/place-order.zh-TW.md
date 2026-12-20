# POST /place-order

用於下現貨或合約訂單。`/order` 是歷史相容別名，最終走同一個處理器。

## 請求體欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `symbol` | 是 | 交易對，例如 `BTCUSDT` 或 `BTC/USDT` |
| `asset_type` | 是 | `spot` 或 `swap` |
| `side` | 是 | `buy` 或 `sell` |
| `quantity` | 是 | 下單數量 |
| `quantity_unit` | 可選 | `base` 或 `exchange` |
| `order_type` | 可選 | 預設為 `market`；限價掛單請用 `limit` |
| `price` | 條件必填 | `order_type=limit` 時必填 |
| `leverage` | 可選 | 合約槓桿，預設 `1` |
| `margin_mode` | 可選 | `cross` 或 `isolated` |
| `position_side` | 可選 | 對沖模式合約可傳 `long` 或 `short` |
| `action` | 可選 | `open` 或 `close` |
| `trigger_price` | 可選 | 條件開單觸發價 |
| `trigger_direction` | 可選 | `above` 或 `below` |
| `auto_reverse` | 可選 | `1` 表示開倉前先嚐試平掉反向倉位 |
| `account_id` | 推薦 | 已儲存賬戶 UUID |
| `api_key` / `secret_key` | 條件必填 | 不使用 `account_id` 時直接傳金鑰 |
| `passphrase` | 條件必填 | OKX 和 Bitget 直連金鑰時需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |

## 示例

```bash
curl -X POST http://127.0.0.1:38182/place-order \
  -H "Content-Type: application/json" \
  -d '{
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "asset_type": "swap",
    "side": "buy",
    "action": "open",
    "quantity": 0.001,
    "quantity_unit": "base",
    "leverage": 3,
    "order_type": "market",
    "account_id": "ACCOUNT_UUID",
    "testnet": true
  }'
```

## 響應示例

```json
{
  "success": true,
  "data": {
    "success": true,
    "order_id": "1234567890",
    "exchange": "Bybit",
    "symbol": "BTCUSDT",
    "side": "buy",
    "quantity": "0.001",
    "message": null
  }
}
```

## 說明

- 傳入 `account_id` 後，缺失的金鑰欄位會自動從已儲存賬戶中補齊。
- 在支援的合約交易所上，`trigger_price + trigger_direction` 會觸發條件開單而不是立即成交。
- 失敗時返回 `success=false`，並在 `error` 欄位給出可讀錯誤資訊。