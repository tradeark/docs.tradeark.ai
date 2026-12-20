# WS /ws/klines

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/ws-klines/)

現時点でのクリーンストリームを交換からローカルブラウザまたはクライアントにプロキシします。

## 接続 URL

```text
ws://127.0.0.1:38182/ws/klines?exchange=okx&symbol=BTC-USDT-SWAP&interval=1m
```

## クエリパラメーター

| パラメーター | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `symbol` | はい | サブスクリプションのシンボル |
| `interval` | 任意 | 欠陥は `1m` |

## フレーム

最初のコントロールフレームは、サブスクリプションを確認します:

```json
{ "type": "subscribed", "exchange": "okx", "symbol": "BTC-USDT-SWAP", "interval": "1m" }
```

Then each text frame carries one normalized kline object:

```json
{ "time": 1700000000, "open": "50000", "high": "50100", "low": "49900", "close": "50050", "volume": "120.5" }
```

設定が失敗した場合、ソケットは発射することができます:

```json
{ "type": "error", "message": "..." }
```
