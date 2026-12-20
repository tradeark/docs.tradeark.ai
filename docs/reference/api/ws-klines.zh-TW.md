# WS /ws/klines

把交易所的實時 K 線流代理到本地瀏覽器或客戶端。

## 連線地址

```text
ws://127.0.0.1:38182/ws/klines?exchange=okx&symbol=BTC-USDT-SWAP&interval=1m
```

## 查詢引數

| 引數 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `symbol` | 是 | 要訂閱的交易對 |
| `interval` | 可選 | 預設 `1m` |

## 訊息幀

第一條控制幀用於確認訂閱成功：

```json
{ "type": "subscribed", "exchange": "okx", "symbol": "BTC-USDT-SWAP", "interval": "1m" }
```

之後每條文字幀都會攜帶一個歸一化 K 線物件：

```json
{ "time": 1700000000, "open": "50000", "high": "50100", "low": "49900", "close": "50050", "volume": "120.5" }
```

如果初始化失敗，socket 可能先發一條錯誤幀：

```json
{ "type": "error", "message": "..." }
```