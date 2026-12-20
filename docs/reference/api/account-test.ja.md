# /accounts/test

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/account-test/)

原料交換の証明書をテストし、保存しない。

## POST /accounts/test

### リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `api_key` | はい | 火の交換 |
| `secret_key` | はい | 火の秘密 |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget |
| `testnet` | 任意 | デモ・テストネット |

### 答え

```json
{ "ok": true }
```

あるいは

```json
{ "ok": false, "message": "exchange returned an authentication error" }
```

## ノート

- 執行者は、バランス読み取りを試みることによって認証を確認します。
- 失敗した交換試験が再開される。 HTTP 200 つ `ok=false`.
