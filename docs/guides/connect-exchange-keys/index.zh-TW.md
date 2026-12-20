# 連線交易所金鑰

這一組頁面只講一件事：怎麼在交易所安全建立 API Key / Secret Key，並把這些金鑰接入 TradeArk。

如果你想先認識賬戶表單裡每個欄位分別是幹什麼的，先看 [賬戶管理視窗](../account-center.md)。如果你只想先看 UI 裡的新增流程，先看 [新增賬戶](../add-account.md)。

## 交易所註冊連結

如果你還沒有交易所賬戶，可以先透過下面這些 TradeArk 註冊連結完成註冊：

- [OKX 註冊連結](https://www.okx.com/join/TradeArk)
- [Binance 註冊連結](https://www.binance.com/join?ref=TradeArk)
- [Bitget 註冊連結](https://partner.bitget.com/bg/signalhors)
- [Bybit 註冊連結](https://www.bybit.com/invite?ref=4LORQ0)
- [Gate.io 註冊連結](https://www.gateport.business/share/SIGNALHO)

## 為什麼需要 API 金鑰

TradeArk 透過交易所 API 金鑰讀取餘額、讀取持倉，並在你確認後代表你的賬戶發出交易請求。

!!! warning "不要開啟提現許可權"
    在交易所建立 API 金鑰時，只保留交易和賬戶讀取所需的最小許可權，不要開啟提現許可權。

## 一個 API Key 通常可以覆蓋多個市場

對大多數交易所來說，一套 API Key 就能同時讀取現貨和合約資料。例外情況是某些交易所會把不同環境或不同市場拆成不同授權範圍，這時就需要為每個市場或每個環境單獨建立一套金鑰。

## 建立前先記住這些事

- 交易所彈出最終的 Key / Secret 視窗後，不要急著關閉，先完成複製。
- 第一次接入優先使用測試網或模擬盤憑據。
- 如果交易所要求 `passphrase` 或 API 密碼，請和金鑰一起立即儲存。
- 交易所頁面樣式和按鈕文案以後可能變化，但整體流程通常不會變。

## 分交易所教程

1. [OKX](okx.md)
2. [Binance](binance.md)
3. [Bitget](bitget.md)
4. [Gate.io](gate.md)
5. [Bybit](bybit.md)
6. [接入 TradeArk](tradeark.md)

建議順序：先在交易所側建立金鑰，再回到 TradeArk 完成連線測試和儲存。
