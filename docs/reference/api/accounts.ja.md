# /accounts

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/accounts/)

このコースは、アカウントのリストとアカウントの作成を管理します。 `account_id` 原料交換の代わりに

## ストレージモデル

アカウントはAES-256-GCM暗号化ファイルにローカルで保存されます。

## GET /accounts

すべての保存されたアカウントをリスト。

### レスポンス項目

| フィールド | 説明 |
| --- | --- |
| `id` | 会計 UUID |
| `name` | 人間読書のラベル |
| `exchange` | 交換スルー |
| `api_key_masked` | マスクプレビュー |
| `testnet` | 保存されたアカウントがデモまたはテストネットをターゲットにするかどうか |

## POST /accounts

保存されたアカウントを作成します。

### リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `name` | はい | 地元の名称 |
| `exchange` | はい | 交換スルー |
| `api_key` | はい | 火の交換 |
| `secret_key` | はい | 火の秘密 |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget |
| `testnet` | 任意 | デモまたはテストネットとしてのアカウントを保存 |

### 答え

帰還 `{ "account": { ...public account fields... } }`.

## ノート

- 返品利用 `id` として `account_id` 個人読書・取引の要請
- この最終点は、単に地元であり、交換の認証自体を必要としません。
