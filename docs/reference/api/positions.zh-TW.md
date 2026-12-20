# GET /positions

返回指定交易賬戶當前持有的 `swap` 持倉。這個介面只看合約倉位，不返回餘額。

## 查詢引數

| 引數 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | `okx`、`binance`、`bitget`、`gate`、`bybit` |
| `account_id` | 推薦 | 已儲存賬戶的 UUID，優先於原始金鑰 |
| `api_key` | 條件必填 | 不使用 `account_id` 時必填 |
| `secret_key` | 條件必填 | 不使用 `account_id` 時必填 |
| `passphrase` | 條件必填 | OKX 和 Bitget 直連金鑰時需要 |
| `testnet` | 可選 | `true` 走測試網或模擬盤，否則走實盤 |

## 示例

```bash
curl -G http://127.0.0.1:38182/positions \
  --data-urlencode "exchange=bybit" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "testnet=true"
```

## 響應示例

```json
{
  "success": true,
  "data": {
    "exchange": "Bybit",
    "positions": [
      {
        "symbol": "BTCUSDT",
        "side": "long",
        "size": "0.01",
        "entry_price": "64000",
        "mark_price": "64210",
        "liquidation_price": "61234",
        "unrealized_pnl": "2.10",
        "leverage": 5,
        "margin_mode": "cross"
      }
    ]
  }
}
```

## 持倉欄位

| 欄位 | 說明 |
| --- | --- |
| `symbol` | 交易所歸一化後的合約符號 |
| `side` | `long` 或 `short` |
| `size` | 倉位數量 |
| `entry_price` | 平均開倉價 |
| `mark_price` | 交易所提供時的當前標記價 |
| `liquidation_price` | 可用時返回的強平價 |
| `unrealized_pnl` | 當前未實現盈虧 |
| `leverage` | 當前槓桿 |
| `margin_mode` | `cross` 或 `isolated` |

## 說明

- 即使使用 `account_id`，請求裡仍然需要 `exchange`；賬戶查詢到之後會自動應用賬戶儲存的交易所資訊。
- 這裡不返回現貨資產。錢包餘額請看 [GET /balances](balances.md)。