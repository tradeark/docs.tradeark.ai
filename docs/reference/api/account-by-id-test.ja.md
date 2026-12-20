# /accounts/:id/test

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/account-by-id-test/)

Tests one saved account by UUID.

## GET /accounts/:id/test

体は必要ない。

### 答え

反応形式は同じです。 `/accounts/test`:

```json
{ "ok": true }
```

あるいは

```json
{ "ok": false, "message": "account not found or exchange rejected the credentials" }
```

## ノート

- 欠けているアカウントは、交換通話が発生する前に見つからなかった回答を返します。
- 成功した認証は、保存された認証がテスト時にバランスを読むことができることを証明するだけです。
