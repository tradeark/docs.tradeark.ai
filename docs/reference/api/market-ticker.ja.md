# GET /market/ticker

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/market-ticker/)

標準化されたスナップショットを返す。

## クエリパラメーター

| パラメーター | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `symbol` | はい | アイデアを問う |

## レスポンス項目

| フィールド | 説明 |
| --- | --- |
| `symbol` | 標準化シンボル |
| `last` | 最終取引価格 |
| `change_24h` | 24時間の割合変更 |
| `high_24h` | 24時間高 |
| `low_24h` | 24時間低い |
| `volume_24h` | 24時間 ボリューム |
