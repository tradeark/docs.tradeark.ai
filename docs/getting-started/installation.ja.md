# インストール

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/getting-started/installation/)

この章では、どのようにインストールするかを説明します。 TradeArk あなたの地元の機械やサーバーで、パッケージ、スタートアップ方法、およびアクセスURLが現在の製品行動と一致していることを確認する方法。

現状を選ぶ場所があれば Windows ジップ macOS DMG、またはインストールスクリプトを最初に開く [公式サイトダウンロード](https://tradeark.ai/#install).

## インストールする前に

- テストネットや紙取引の認証を最初に準備し、一日にライブアカウントで始まらないでください。
- もしあなたがたが Windows最も簡単な選択肢は、現在のポータブルZIPパッケージです。
- もしあなたがたが Linux あるいは macOS最も簡単な選択肢は、単一のインストールスクリプトです。

## プラットフォームの設置方法

=== "Windows"

    現在推奨されているパッケージは、 [tradeark_windows_portableジップ](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

    ステップ:

    1. ダウンロード&エクストラクト [tradeark_windows_portableジップ](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).
    2. 抽出されたフォルダーを開く
    3. 走る `Start TradeArk.cmd`.
    4. プログラムは始まる `TradeArk.exe` 背景に、その後ローカルブラウザのUIを開きます。

    デフォルトアクセス URL:

    ```text
    http://127.0.0.1:38182/
    ```

    スクリプトベースのインストールが好ましい場合 `%LOCALAPPDATA%`使用する:

    ```powershell
    Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
    powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
    ```

    ☆ ☆ ☆ Windows 携帯パッケージは現在、ユーザースペースで動作し、管理者の特権を必要とし、システムレベルの自動スタートエントリーを作成することはありません。

=== "macOS"

    現在の主なリリースアーティファクトは、通常:

    ```text
    tradeark-macos-arm64.dmg
    tradeark-macos-amd64.dmg
    ```

    合併を選択 macOS ダウンロード The [公式サイトダウンロード](https://tradeark.ai/#install).

    デスクトップユーザーにとって、推奨される流れは以下の通りです。

    1. ダウンロード `.dmg` それはCPUのアーキテクチャと一致する。
    2. アプリを押す `/Applications`.
    3. 最初のリリース後、メニューバーアイコンからブラウザのUIを開きます。
    4. 必要に応じてサービス再起動やサービスインストールなどのメニューアクションを使用します。

    コマンドラインまたは未確認のインストールが必要な場合:

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

=== "Linux"

    現在の推奨 Linux インストール方法は、単一線:

    あなたも始めることができます。 [公式サイトダウンロード](https://tradeark.ai/#install) 同じインストールを入力します。

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

    インストラクターは、試みます:

    1. 正しい実行を現在のアーキテクチャにダウンロードします。
    2. システムまたはユーザーディレクトリにインストールします。
    3. 地元サービスを設定する
    4. サービスを現在のユーザー環境で自動的に開始します。

    インストール後、地元のアクセスURLはまだあります:

    ```text
    http://127.0.0.1:38182/
    ```

## インストール後に行うべき事

インストール後すぐに注文しないでください.これらのチェックから始まります:

1. オープン `http://127.0.0.1:38182/` ページが充電していることを確認します。
2. 電話 `GET /health` サービスがオンラインであることを確認する
3. Use only testnet accounts to verify one balance read and one positions read.
4. 続けて、 [初回起動](first-run.md) で、 [会計を追加](../guides/add-account.md).
