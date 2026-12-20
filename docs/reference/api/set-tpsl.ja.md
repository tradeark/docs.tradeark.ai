# POST /set-tpsl

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/set-tpsl/)

ポイントまたはスワップポジションのための利益と停止損失保護を生み出します。

## リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `symbol` | はい | 保護するシンボル |
| `asset_type` | はい | `spot` あるいは `swap` |
| `side` | はい | 閉鎖方向: `sell` 長い保護のために、 `buy` 短い保護 |
| `quantity` | 任意 | 保護サイズ |
| `quantity_unit` | 任意 | `base` あるいは `exchange` |
| `take_profit_price` | 条件 | 必要ならず `stop_loss_price` 存在する |
| `stop_loss_price` | 条件 | 必要ならず `take_profit_price` 存在する |
| `position_side` | 任意 | ヘッジモード `long` あるいは `short` |
| `account_id` | 推奨 | 保存アカウント UUID |
| `api_key` / `secret_key` | 条件 | 直接認証時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証 |
| `testnet` | 任意 | デモ・テストネット |

## レスポンス項目

| フィールド | 説明 |
| --- | --- |
| `exchange` | 名称交換 |
| `symbol` | 保護シンボル |
| `take_profit_order_id` | 足のIDを作成する |
| `stop_loss_order_id` | 足のアイドルを作成 |

## ノート

- At least one of `take_profit_price` あるいは `stop_loss_price` 出席しなければならない。
- Some exchanges implement TP/SL at the position level rather than as two independent orders.
- Bybit TP/SLのスイッチは、すでにオープンポジションが必要です。
