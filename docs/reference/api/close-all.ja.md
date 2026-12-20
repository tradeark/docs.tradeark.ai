# POST /close-all

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/close-all/)

ポジションを閉じたり、単一のシンボルまたは選択された資産タイプ全体のためにポイントをリクエストします。

## リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `asset_type` | はい | `spot` あるいは `swap` |
| `symbol` | 任意 | すべての選択肢に閉じ込められません。 `asset_type` |
| `account_id` | 推奨 | 保存アカウント UUID |
| `api_key` / `secret_key` | 条件 | 直接認証時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証 |
| `testnet` | 任意 | デモ・テストネット |

## 答え

答えは `ApiResponse<Vec<OrderResponse>>`, one row per generated close order.

## ノート

- いつ `symbol` 無視された場合、執行者はその資産の所有権をすべて閉鎖しようとする。
- ポイントクリーニングは、料金や交換の最小ステップサイズのためにまだ小さな粉末バランスを残すことができます。
