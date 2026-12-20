# POST /ai/proxy

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/ai-proxy/)

Proxies one outbound AI HTTP 地元の執行官による要求

## リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `url` | はい | フルアップストリームURL |
| `headers` | はい | ストリング・トゥリングヘッダーマップ |
| `body` | はい | 仲裁 JSON 要求体 |

## 例

```json
{
  "url": "https://api.example.com/v1/chat/completions",
  "headers": {
    "Authorization": "Bearer sk-..."
  },
  "body": {
    "model": "gpt-5.4",
    "messages": [
      { "role": "user", "content": "Summarize BTC market structure." }
    ]
  }
}
```

## 反応行動

- 監督がアップストリームに戻る HTTP ステータスコード
- 執行者は、上流反応体を返します。
- この道は、答えを引きずり出さない。 `ApiResponse<T>`.

## ノート

- The handler retries up to three times when the upstream returns HTTP `529`.
- これは地元の助手ルートであり、地元の機械だけに第三者の秘密を保管しています。
