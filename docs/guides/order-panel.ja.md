# 注文パネル

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/guides/order-panel/)

正しい注文パネルは、あなたが最も慎重に動作する必要があるUI全体の領域です。それは実際の注文の提出を担当し、またバッチクリーニングツールを保持しています。

![Right order panel](../assets/ui/en/order-panel.png)

## このパネルには何が含まれているのか。

- 複数のアカウントをサポートするアカウントセレクター
- `Open / Close` 交換
- `Long / Short` スイッチ、またはショッピング/販売方向
- `Market / Limit / Trigger` オーダータイプのスイッチ
- 価格、引き出し価格、量、リバージョンモードのフィールド
- A `TP / SL` トグレ
- 注文ボタン
- データの更新ボタン
- Bottom batch tools, such as one-click close and one-click cancel for open orders.

## 初回の使用予定

1. まず、取引所、市場タイプ、シンボルが正しいことを確認します。
2. ここでテストネットアカウントを選択します。
3. あなたが選ぶか `opening` あるいは `closing`.
4. 方向を選ぶ。
5. オーダータイプを選択します。
6. 量を入力し、必要に応じてリバージョンとマージョンモードを設定します。
7. 可能 `TP / SL` 保護が必要な場合
8. 提出後、下の位置、オーダー、および歴史タブから直ちに結果を確認します。

## この分野で最も簡単なミス

- 現在選ばれたアカウントチップをチェックすることを忘れました。
- 逆転 `Open` で、 `Close`.
- 逆転 `Long` で、 `Short`.
- 現在の市場に合わない注文タイプを使用しようとします。
- 現時点では、資産の基本単位に含まれている量を理解できません。

## バッチツールの使い方

- 複数のアカウントを同時にリスクアップする場合
- すべての現状をすぐに閉じる必要がある場合
- すべての注文を一つのパスでキャンセルする必要がある場合

!!! warning "Batch tools usually have a wider blast radius"
    Always re-check the currently selected accounts before you execute. Mistakes here usually have a larger impact than mistakes on a single order.

次へ:続く [ポジションタブ](positions-tab.md), [オープンオーダータブ](open-orders-tab.md)で、 [マニュアル取引](manual-trading.md).
