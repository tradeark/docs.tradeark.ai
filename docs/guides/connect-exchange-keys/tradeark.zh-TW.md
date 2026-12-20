# 接入 TradeArk

當交易所已經生成 API Key 和 Secret Key 後，這一頁演示怎麼把它們接入 TradeArk。

## 開啟賬戶表單

1. 開啟本地 UI。
2. 進入 `账户` 視窗並開始新建賬戶。

![TradeArk 賬戶表單](../../assets/exchange-api/tradeark-account-form.png)

## 填寫交易所金鑰

1. 先選擇交易所和當前環境。
2. 再把 `API Key` 和 `Secret Key` 依次貼上到對應欄位裡。
3. 只有 `OKX` 和 `Bitget` 需要額外填寫 `Passphrase` 或 API 密碼。

![TradeArk 金鑰輸入欄位](../../assets/exchange-api/tradeark-key-input.png)

## 測試並儲存

1. 先點選 `测试连接`。
2. 測試成功後，再儲存賬戶配置。

![TradeArk 測試並儲存](../../assets/exchange-api/tradeark-test-save.png)

3. 儲存後，賬戶應該會出現在賬戶列表裡。

![TradeArk 賬戶列表](../../assets/exchange-api/tradeark-account-list.png)

只要賬戶已經顯示出來，且測試連線透過，就可以繼續看 [新增賬戶](../add-account.md) 或 [手動交易](../manual-trading.md)。
