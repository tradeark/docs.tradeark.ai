# GET /market/klines

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/market-klines/)

歴史的なオフライトが戻ってくる。

## クエリパラメーター

| パラメーター | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `symbol` | はい | アイデアを問う |
| `interval` | 任意 | 欠陥は `1h`例: `1m`, `5m`, `15m`, `1h`, `4h`, `1d` |
| `limit` | 任意 | 欠陥は `200` |
| `before` | 任意 | ユニックスタイムストンプ:この点より古い花のろうそく |

## ろうそくフィールド

| フィールド | 説明 |
| --- | --- |
| `time` | ユニックス秒 |
| `open` | オープン価格 |
| `high` | 高い価格 |
| `low` | 低価格 |
| `close` | 価格近い |
| `volume` | ボリューム |
