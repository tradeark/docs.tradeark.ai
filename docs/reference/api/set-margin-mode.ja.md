# POST /set-margin-mode

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/set-margin-mode/)

Switches one swap symbol between cross and isolated margin.

## リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `symbol` | はい | シンボル交換 |
| `margin_mode` | はい | `cross` あるいは `isolated` |
| `leverage` | 任意 | 交換によって使用され、カップルモードはリバージョンとともに変更されます。 |
| `api_key` / `secret_key` | はい | 直接認証 |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget |
| `testnet` | 任意 | デモ・テストネット |

## ノート

- OKX マージンモードとリバージョンを組み合わせる。
- Bybit ゲートは使える `leverage` フィールドを隔離モードに切り替える。
- Bitget 統一アカウントは、交換レベルでこの操作を拒否することができます。
