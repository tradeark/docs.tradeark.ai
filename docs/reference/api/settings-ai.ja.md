# /settings/ai

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/settings-ai/)

内蔵UIおよびローカル自動化機能のための地元AIプロバイダー設定が継続します。

## GET /settings/ai

原料を返す JSONあるいは `{}` まだ何も保存されていないとき

## POST /settings/ai

原料を保管 JSON 体と帰り:

```json
{ "ok": true }
```

## 現状のパイロット

現地のUIは、このオブジェクト形式を書いている。

```json
{
  "defaultId": "profile-1",
  "profiles": [
    {
      "id": "profile-1",
      "name": "Primary model",
      "baseUrl": "https://api.example.com/v1",
      "apiKey": "sk-...",
      "model": "gpt-5.4",
      "systemInstruction": "You are a trading assistant."
    }
  ]
}
```

## ノート

- 犯人はこの体を無形に保管する。 JSON厳格なスケジュールを採用しない。
- 使用 [POST /ai/proxy](ai-proxy.md) 実際の出力要請
