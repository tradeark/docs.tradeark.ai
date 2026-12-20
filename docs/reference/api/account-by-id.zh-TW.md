# /accounts/:id

這個路徑透過 UUID 更新或刪除單個已儲存賬戶。

## PUT /accounts/:id

請求體和建立賬戶相同：`name`、`exchange`、`api_key`、`secret_key`，以及可選的 `passphrase`、`testnet`。

響應格式：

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

刪除這個已儲存賬戶。

響應格式：

```json
{ "ok": true }
```

## 說明

- 當前實現刪除成功後返回 JSON，而不是 HTTP 204。
- `:id` 必須是已經儲存過的賬戶 UUID。