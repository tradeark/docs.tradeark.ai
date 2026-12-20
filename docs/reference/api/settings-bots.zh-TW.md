# /settings/bots

用於給本地 UI 儲存自動做單任務的配置和執行狀態。

## GET /settings/bots

返回原樣儲存的 JSON。當前如果還沒有儲存過內容，執行器會返回 `null`。

## POST /settings/bots

把請求體 JSON 原樣儲存，並返回：

```json
{ "ok": true }
```

## 當前 UI 使用的 payload 結構

UI 目前寫入的是 bot 物件陣列，例如：

```json
[
  {
    "id": "bot-1",
    "name": "BTC trend bot",
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "assetType": "swap",
    "interval": "1h",
    "enabled": true,
    "config": { "mode": "semi_auto", "accountIds": ["ACCOUNT_UUID"] },
    "stats": { "trades": 0, "pnl": 0 },
    "logs": [],
    "runtime": { "state": "idle", "nextAt": null }
  }
]
```

## 說明

- 執行器把這個介面當作不透明 JSON 儲存，不會做完整 bot schema 校驗。
- 這個介面主要服務本地 UI 持久化，不建議把它當成穩定的外部自動化 API。