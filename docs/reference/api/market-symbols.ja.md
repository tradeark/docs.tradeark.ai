# GET /market/symbols

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/market-symbols/)

公共取引所のAPIから取引可能なシンボルリストを返します。

## クエリパラメーター

| パラメーター | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `asset_type` | 任意 | `spot` あるいは `swap` |

## レスポンス項目

| フィールド | 説明 |
| --- | --- |
| `symbol` | 標準化シンボル |
| `base` / `quote` | 資産と引用 |
| `asset_type` | `spot` あるいは `swap` |
| `exchange` | 交換スルー |
| `contract_size` | 契約当たりの資産額 `1` スポット |
| `volume_usd_24h` | 約24時間のドル |

## ノート

- The executor caches symbol lists for five minutes to reduce exchange load.
- このポイントは公開であり、認証は必要ありません。
