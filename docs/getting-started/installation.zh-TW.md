# 安裝部署

本章說明如何把 TradeArk 安裝到你的本機或伺服器，並確認安裝物、啟動方式和訪問地址都符合當前專案事實。

如果你想先到一個統一入口選擇 Windows ZIP、macOS DMG 或安裝指令碼，直接開啟 [官網下載安裝區](https://tradeark.ai/#install)。

## 安裝前準備

- 優先準備測試網或模擬盤憑據，不要第一次就直接使用實盤賬戶。
- 如果你是 Windows 使用者，最簡單的方式是使用當前的便攜 ZIP。
- 如果你是 Linux / macOS 使用者，最簡單的方式是使用一鍵安裝指令碼。

## 平臺安裝方式

=== "Windows"

    當前推薦安裝物是 [tradeark_windows_portable.zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip)。

    操作步驟：

    1. 下載並解壓 [tradeark_windows_portable.zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip)。
    2. 開啟解壓後的目錄。
    3. 執行 `Start TradeArk.cmd`。
    4. 程式會嘗試在後臺啟動 `TradeArk.exe`，然後開啟本地瀏覽器介面。

    預設訪問地址：

    ```text
    http://127.0.0.1:38182/
    ```

    如果你更喜歡指令碼安裝到 `%LOCALAPPDATA%`，可使用：

    ```powershell
    Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
    powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
    ```

    Windows 便攜包當前保持在使用者空間內執行，不要求管理員許可權，也不會自動寫入系統級自啟動項。

=== "macOS"

    當前主釋出物通常分為兩類：

    ```text
    tradeark-macos-arm64.dmg
    tradeark-macos-amd64.dmg
    ```

    可從 [官網下載安裝區](https://tradeark.ai/#install) 選擇對應架構的 macOS 下載項。

    桌面使用者建議：

    1. 下載對應架構的 `.dmg`。
    2. 將應用拖入 `/Applications`。
    3. 首次開啟後，透過選單欄圖示開啟瀏覽器 UI。
    4. 需要時使用選單執行重啟服務、安裝服務等動作。

    如果你要做命令列部署或無人值守安裝：

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

=== "Linux"

    Linux 當前推薦使用一鍵安裝指令碼：

    如果你想先從官網入口進入，也可以直接開啟 [官網下載安裝區](https://tradeark.ai/#install)。

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

    安裝指令碼會嘗試：

    1. 下載正確架構的可執行檔案。
    2. 安裝到系統目錄或使用者目錄。
    3. 配置本地服務。
    4. 讓服務在當前使用者環境中自動啟動。

    安裝完成後，本地訪問地址仍然是：

    ```text
    http://127.0.0.1:38182/
    ```

## 安裝後的第一件事

安裝完不要馬上下單。先做以下檢查：

1. 訪問 `http://127.0.0.1:38182/` 看頁面是否能開啟。
2. 呼叫 `GET /health` 確認服務線上。
3. 只用測試網賬戶驗證一次餘額和持倉讀取。
4. 再進入 [首次啟動](first-run.md) 和 [新增賬戶](../guides/add-account.md) 繼續配置。