# 初回起動

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/getting-started/first-run/)

この章の目的は、すぐに注文をしないことです。それは、地元のサービス、ページ、API、アカウント、テストネット接続がすべて最初に動作することを確認することです。

## 1. 健康サービスチェック

=== "PowerShell"

    ```powershell
    Invoke-WebRequest http://127.0.0.1:38182/health -UseBasicParsing
    ```

=== "Bash"

    ```bash
    curl -fsS http://127.0.0.1:38182/health
    ```

予想される結果は、 JSON 含む `status: ok`.

## 2. 地元のUIを開く

このURLをブラウザで開く:

```text
http://127.0.0.1:38182/
```

現在のプロジェクトでは、ルートパス `/` is the main local trading UI entry point. `/health` 利用可能なサービスチェックに使用されます。

## 3. どのタイムで使っているかをチェック

二つの一般的な方法は、

- Windows パッケージ:始まる `Start TradeArk.cmd`.
- インストララーベースの実装:地元サービスコマンドを通じて管理。

## 4. 最初の読み方検証

Before you trade, verify three categories of read-only data first:

1. バランスが読めます。
2. ポジションが読められるか。
3. 注文履歴または位置履歴が返却されるかどうか

理由は単純です:アカウントの許可、テストネット設定、交換タイプ、またはシンボル形式が間違っている場合は、通常、注文の配置よりも早く問題を明らかにします。

## 5. ネットワークのリモートアクセス

別のデバイスから接続したい場合は、

- オン Linux港を許可 `38182`.
- クラウドサーバーでは、セキュリティグループとシステムファイアウォールの両方をチェックします。
- オン Windows デスクトップ、ローカルブラウザアクセスはまだ既定の選択肢であり、より簡単です。

遠隔アクセス URL:

```text
http://<server-ip>:38182/
```

## 6. 共通サービスコマンド

インストラクターベースの設定では、一般的なコマンドは:

```bash
tradeark service status
tradeark service restart
tradeark service uninstall
```

命令がパスでない場合、 Linux で、 macOS ユーザーは、ユーザー環境の下でインストールディレクトリから直接実行可能なものに電話する必要があります。

## 7. 推奨順序

!!! tip "Safe order of operations"
    1. 確認する `/health` 働く
    2. 次に、UIを開きます。
    3. まずはテストネットアカウントを追加します。
    4. まずは、APIをチェック。
    5. 最低限のテストを注文します。
    6. その後、生きている取引に切り替えるだけです。

次へ:続く [会計を追加](../guides/add-account.md).
