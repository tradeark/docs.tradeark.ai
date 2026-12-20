# /accounts/:id

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/account-by-id/)

このパスワードは、保存されたアカウントを更新または削除します。 UUID.

## PUT /accounts/:id

アカウント作成と同じ要求機関を使用します。 `name`, `exchange`, `api_key`, `secret_key`オプション `passphrase`オプションで `testnet`.

答えの形:

```json
{
  "account": {
    "id": "ACCOUNT_UUID",
    "name": "Updated account",
    "exchange": "okx",
    "api_key_masked": "ABCD...WXYZ",
    "testnet": false
  }
}
```

## DELETE /accounts/:id

保存されたアカウントを削除します。

答えの形:

```json
{ "ok": true }
```

## ノート

- 現在の実施は復活 JSON 成功を失うため、戻ってこない。 HTTP 204.
- ☆ ☆ ☆ `:id` セグメントは保存されたアカウントである必要があります。 UUID.
