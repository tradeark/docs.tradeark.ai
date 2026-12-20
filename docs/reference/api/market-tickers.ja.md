# GET /market/tickers

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/market-tickers/)

複数の楽器の最終価格にシンボルの地図を返します。

## クエリパラメーター

| パラメーター | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `asset_type` | 任意 | `spot` あるいは `swap` |

## 答えの形

```json
{
  "success": true,
  "exchange": "bybit",
  "tickers": {
    "BTCUSDT": "64000.1",
    "ETHUSDT": "3100.2"
  }
}
```

## ノート

- このルートは、最新の価格のみを返すだけでなく、より豊かなシングルチッカーフィールドから [GET /market/ticker](market-ticker.md).
