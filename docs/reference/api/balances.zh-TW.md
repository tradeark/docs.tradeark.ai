# GET /balances

返回一個賬戶的現貨餘額和合約餘額。對於統一賬戶交易所，這兩個陣列可能描述的是同一份保證金池。

## 查詢引數

| 引數 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | `okx`、`binance`、`bitget`、`gate`、`bybit` |
| `account_id` | 推薦 | 已儲存賬戶 UUID |
| `api_key` | 條件必填 | 不使用 `account_id` 時必填 |
| `secret_key` | 條件必填 | 不使用 `account_id` 時必填 |
| `passphrase` | 條件必填 | OKX 和 Bitget 直連金鑰時需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |

## 示例

```bash
curl -G http://127.0.0.1:38182/balances \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID"
```

## 響應示例

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "spot": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "futures": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "unified": true
  }
}
```

## 餘額欄位

| 欄位 | 說明 |
| --- | --- |
| `currency` | 資產程式碼，例如 `USDT` |
| `available` | 可用餘額 |
| `frozen` | 凍結或佔用中的餘額 |
| `total` | `available + frozen` |

## 說明

- `unified=true` 表示交易所使用統一賬戶，現貨和合約共享一份保證金池。
- Binance 的現貨和合約錢包分離，所以兩個陣列通常不同。