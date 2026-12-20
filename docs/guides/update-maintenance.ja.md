# 更新と保守

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/guides/update-maintenance/)

このページは、既に利用しているユーザー向けです。 TradeArk running. It focuses on three practical questions:

1. サービスが生きていることを確認する方法
2. 再起動または復元する方法
3. どのように新しいバージョンにアップデートするか

現行の公開ダウンロードを再開する必要がある場合は、 [公式サイトダウンロード](https://tradeark.ai/#install).

## まずは、日々の維持に何をチェックするか。

健康の最終点は、常に最初のチェックです。

```bash
curl -fsS http://127.0.0.1:38182/health
```

このチェックが失敗した場合は、ページボタンで始まらないでください プロセス、サービス、ポートを確認する。

## 共同維持活動

### サービスの状態チェック

```bash
tradeark service status
```

### サービス再開

```bash
tradeark service restart
```

### サービスを解除する

```bash
tradeark service uninstall
```

サービスモードを使用していない場合、代わりに前面に直接プログラムを実行している場合は、通常、メンテナンスは以下のことを意味します。

1. 旧プロセスを止める
2. プログラムを再開
3. チェック `/health` もう一度

## Windows 更新方法

現在の主な Windows リリースアーティスト [tradeark_windows_portableジップ](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

☆ ☆ ☆ PowerShell 現在のプロジェクトにおけるインストールアシスタントは、

1. 最新のZIPをダウンロード
2. ターゲットディレクトリに追加
3. 既存のファイルを書き換える `-Force`

だから、一番安全 Windows update method is one of these:

### 方法1:最新のZIPを再ダウンロードして、古いディレクトリを書き直す

ステップ:

1. 現時点で走るのをやめる `TradeArk.exe`
2. ダウンロード新 [tradeark_windows_portableジップ](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip)
3. 取り出して、古いディレクトリを書き直す。
4. 走る `Start TradeArk.cmd` また、

### 方法2:インストールヘルパースクリプトを再起動

```powershell
Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
```

携帯プロセスを停止したい場合は、以下を実行できます。

```text
Stop TradeArk.cmd
```

## Linux / macOS 更新方法

インストールスクリプトは再ダウンロードまたはターゲットバイナリーを置き換えるので、最も直接の更新流は通常、インストールスクリプトを再起動します。 [公式サイトダウンロード](https://tradeark.ai/#install):

```bash
curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
```

その後、確認する:

```bash
tradeark service status
curl -fsS http://127.0.0.1:38182/health
```

## 毎回更新した後にチェックする

更新後、以下の5つのチェックを実行してください。

1. もしかしたら `/health` まだ働く
2. オープンするか
3. 会計リストがまだ存在しているか
4. バランスとポジションが読めますか?
5. Whether testnet can complete one minimal order and one cleanup action

## 共同維持戦略

### 普通のユーザー

- Windows最新のZIPを搭載
- Linux / macOS再起動:インストールスクリプト
- 更新後、まず読みのみの認証を優先します。
