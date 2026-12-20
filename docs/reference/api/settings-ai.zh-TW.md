# /settings/ai

用於給內建 UI 和本地自動化功能儲存 AI 提供方配置。

## GET /settings/ai

返回原樣儲存的 JSON；如果尚未儲存過，返回 `{}`。

## POST /settings/ai

把請求體 JSON 原樣儲存，並返回：

```json
{ "ok": true }
```

## 當前 UI 使用的 payload 結構

本地 UI 當前寫入的是下面這個物件：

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

## 說明

- 執行器會把這個請求體當作不透明 JSON 儲存，不會強制校驗嚴格 schema。
- 真正發起外部 AI 請求時，請看 [POST /ai/proxy](ai-proxy.md)。