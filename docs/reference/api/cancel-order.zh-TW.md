# POST /cancel-order

用於取消一筆未成交的普通訂單，不處理 TP/SL 訂單。

## 請求體欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `symbol` | 是 | 原訂單所屬交易對 |
| `asset_type` | 是 | `spot` 或 `swap` |
| `order_id` | 是 | `/place-order` 返回的訂單 ID，或 `/open-orders` 中列出的訂單 ID |
| `order_kind` | 可選 | `regular` 或 `conditional` |
| `account_id` | 推薦 | 已儲存賬戶 UUID |
| `api_key` / `secret_key` | 條件必填 | 不使用 `account_id` 時直接傳金鑰 |
| `passphrase` | 條件必填 | OKX 和 Bitget 直連金鑰時需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |

## 響應示例

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "symbol": "SOL-USDT-SWAP",
    "order_id": "3500631285938315264"
  }
}
```

## 說明

- 取消條件開單時，建議帶上 `order_kind=conditional`，這類訂單通常來自 [GET /open-orders](open-orders.md)。
- TP/SL 訂單要走單獨介面：[POST /cancel-tpsl](cancel-tpsl.md)。