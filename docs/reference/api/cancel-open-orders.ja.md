# POST /cancel-open-orders

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/cancel-open-orders/)

Cancels many open orders in one request. It can target one symbol or the entire account, and it can optionally include TP/SL orders.

## リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `symbol` | 任意 | Limit cancellation to one symbol |
| `asset_type` | 任意 | `spot` あるいは `swap`二つを含むことは無く。 |
| `include_tpsl` | 任意 | 欠陥は `true` |
| `max_parallel` | 任意 | キャンセル論理のための通貨ヒント |
| `account_id` | 推奨 | 保存アカウント UUID |
| `api_key` / `secret_key` | 条件 | 直接認証時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証 |
| `testnet` | 任意 | デモ・テストネット |

## レスポンス項目

| フィールド | 説明 |
| --- | --- |
| `exchange` | 名称交換 |
| `total` | 総合評価 |
| `cancelled` | 順調にキャンセル |
| `failed` | 失敗した数字 |
| `errors` | エラーストレッチの追加 |
| `results[]` | 順番の結果 |

各 `results[]` 項目は含む `order_id`, `symbol`, `kind`, `success`オプションで `message`.

## ノート

- これは、自動化を再起動する前にアカウントの継続注文をフラットする必要があるときの最も速いクリーニングルートです。
- `kind` は、 `order` あるいは `tpsl` ペルロの結果をまとめました。
