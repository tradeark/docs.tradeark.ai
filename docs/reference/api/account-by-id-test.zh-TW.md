# /accounts/:id/test

用於按 UUID 測試一個已儲存賬戶。

## GET /accounts/:id/test

不需要請求體。

### 響應說明

返回結構和 `/accounts/test` 相同：

```json
{ "ok": true }
```

或

```json
{ "ok": false, "message": "account not found or exchange rejected the credentials" }
```

## 說明

- 如果賬戶不存在，會在發起任何交易所呼叫之前先返回未找到錯誤。
- 測試成功只表示這組已儲存憑據在當前時刻可以完成餘額讀取。