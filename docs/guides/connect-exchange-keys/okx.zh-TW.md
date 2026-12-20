# OKX

這一頁演示怎麼為 TradeArk 建立 OKX API 金鑰。

如果你還沒有 OKX 賬戶，可以先透過這裡註冊：

[OKX 註冊連結](https://www.okx.com/join/TradeArk)

OKX API 建立地址：

`https://www.okx.com/account/my-api/batch-add`

## 建立金鑰

1. 登入 OKX 並開啟 API 建立頁面。
2. 按頁面要求填寫相關欄位，開始建立 API。

![OKX API 建立表單](../../assets/exchange-api/okx-create-form.png)

3. 如果你是固定 IP 的伺服器環境，可以填寫 IP 白名單；如果你平時使用會變化的家庭網路或 VPN，這裡不要隨便限制 IP。
4. 只勾選交易許可權，不要開啟提現許可權。然後按 OKX 要求完成 2FA 或郵箱驗證，完成建立。

![OKX 已建立 API](../../assets/exchange-api/okx-created-keys.png)

!!! warning "建立完成後立即複製金鑰"
    交易所展示的 API Key 和 Secret Key 都是敏感資訊。不要分享截圖，不要發給其他人，也不要長時間暴露在螢幕上。

建立完成後，繼續看 [接入 TradeArk](tradeark.md)。
