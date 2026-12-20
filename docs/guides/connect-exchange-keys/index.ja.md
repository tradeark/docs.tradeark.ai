# 取引所 API キーの接続

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/guides/connect-exchange-keys/)

このガイドセットは、安全にAPIキーを作成する方法とそのキーを接続する方法だけに焦点を当てています。 TradeArk.

まず、アカウントのフィールド・パー・フィールド説明をしたい場合は、 [会計センター](../account-center.md)もし、アプリの流れを追加するだけなら、読む。 [会計を追加](../add-account.md).

## 交換登録

交換口座が無い場合は、これらの口座を使用してください。 TradeArk 登録リンクはまず:

- [OKX 登録リンク](https://www.okx.com/join/TradeArk)
- [Binance 登録リンク](https://www.binance.com/join?ref=TradeArk)
- [Bitget 登録リンク](https://partner.bitget.com/bg/signalhors)
- [Bybit 登録リンク](https://www.bybit.com/invite?ref=4LORQ0)
- [Gate.io 登録リンク](https://www.gateport.business/share/SIGNALHO)

## なぜ、火の鍵が必要なのか。

TradeArk 交換APIキーを使用してバランスを読み、ポジションを読み、選択した取引口座に取引を送信します。

!!! warning "Never enable withdrawal"
    交換 API キーを作成する際には、取引およびアカウントの読み込みに必要な最低限の許可のみを提供します。

## たまに複数の市場をカバーできる一つのAPIキー

ほとんどの取引では、APIキーはポイントとスワップデータを両方充電することができます。例外は、いくつかの交換環境や市場で異なるキーが必要です。

## 始まる前に

- 最後のキーディスプレイウィンドウを開いて、APIキーをコピーし終わるまで TradeArk.
- 最初の接続のためにテストネットまたはデモ認証を好む。
- 交換にはパスワードまたはAPIのパスワードが必要な場合は、すぐにキーと一緒に保存します。
- 交換サイトのスクリーンとボタンラベルは時間とともに変化する可能性がありますが、流れは広く同じです。

## 交換トゥトリエル

1. [OKX](okx.md)
2. [Binance](binance.md)
3. [Bitget](bitget.md)
4. [Gate.io](gate.md)
5. [Bybit](bybit.md)
6. [キーを追加する TradeArk](tradeark.md)

注文:まず交換キーを作成し、その後再び TradeArk コンピュータを保存する前に接続テストを完了します。
