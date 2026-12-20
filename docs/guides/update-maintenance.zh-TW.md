# 更新與維護

這一章面向已經把 TradeArk 用起來的人。重點是三件事：

1. 怎麼確認服務還活著
2. 怎麼重啟或恢復執行
3. 怎麼更新到新版本

如果你需要重新找到當前公開下載入口，直接開啟 [官網下載安裝區](https://tradeark.ai/#install)。

## 日常維護先看什麼

最先檢查的永遠是健康介面：

```bash
curl -fsS http://127.0.0.1:38182/health
```

如果這裡失敗，不要先研究頁面按鈕。先確認程序、服務和埠。

## 常用維護動作

### 檢查服務狀態

```bash
tradeark service status
```

### 重啟服務

```bash
tradeark service restart
```

### 解除安裝服務

```bash
tradeark service uninstall
```

如果你不是服務模式，而是直接前臺執行程式，那麼維護動作通常是：

1. 停掉當前舊程序
2. 重新啟動程式
3. 再檢查 `/health`

## Windows 更新方式

當前 Windows 主釋出物是 [tradeark_windows_portable.zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip)。

當前專案裡的 PowerShell 安裝輔助指令碼會：

1. 下載最新 ZIP
2. 解壓到目標目錄
3. 用 `-Force` 覆蓋已有檔案

所以 Windows 最穩妥的更新方式是二選一：

### 方式 1：重新下載最新 ZIP 並覆蓋舊目錄

步驟：

1. 停掉當前執行的 `TradeArk.exe`
2. 下載新的 [tradeark_windows_portable.zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip)
3. 解壓並覆蓋舊目錄
4. 再執行 `Start TradeArk.cmd`

### 方式 2：重新執行安裝輔助指令碼

```powershell
Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
```

如果只是想停止便攜版程序，可以直接執行：

```text
Stop TradeArk.cmd
```

## Linux / macOS 更新方式

安裝指令碼會重新下載或替換目標二進位制，所以最直接的更新方式通常是重新執行安裝指令碼。這個安裝入口也會出現在 [官網下載安裝區](https://tradeark.ai/#install)：

```bash
curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
```

執行完後，再確認：

```bash
tradeark service status
curl -fsS http://127.0.0.1:38182/health
```

## 更新後應該檢查什麼

每次更新後，至少做這 5 件事：

1. `/health` 是否正常
2. UI 能否開啟
3. 賬戶列表是否還在
4. 餘額和持倉讀取是否正常
5. 測試網能否完成一次最小下單和清理

## 常見維護策略

### 普通使用者

- Windows：覆蓋解壓最新 ZIP
- Linux / macOS：重跑安裝指令碼
- 更新後優先做只讀驗證
