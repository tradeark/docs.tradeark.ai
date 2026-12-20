# POST /ai/proxy

透過本地執行器代理一筆對外的 AI HTTP 請求。

## 請求體欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `url` | 是 | 完整上游 URL |
| `headers` | 是 | 字串到字串的請求頭對映 |
| `body` | 是 | 任意 JSON 請求體 |

## 示例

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

## 響應行為

- 執行器會直接返回上游 HTTP 狀態碼。
- 執行器會原樣返回上游響應體。
- 這個介面不會使用 `ApiResponse<T>` 做包裹。

## 說明

- 當上遊返回 HTTP `529` 時，處理器最多會重試三次。
- 這是本地輔助介面，第三方金鑰應該只保留在本機環境裡。