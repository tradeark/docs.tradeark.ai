# AI クイック注文

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/guides/ai-quick-order/)

このモダルは、AIの結果カードと実際の注文提出の間の確認層です 価値はあなたのために判断を逃すのではなく、AIがすでに結論付けた方向と価格参照を事前に記入するため、すべてを再度入力する必要はありません。

![AI quick order modal](../assets/ui/en/ai-quick-order-modal.png)

## このモダンがどこから来るのか

結果カードを取得した場合 [正解分析](ai-chart-analysis.md)クリック `Quick Long` あるいは `Quick Short` 底にこのモダルが開きます。

- もし、AIがバリッシュであるならば、モダルは `Long`.
- もし、AIがバイアスであるならば、モダルは `Short`.
- AIの方向に反対する場合は、モダルの頂点で手動で切り替えることができます。

## 自動的に記入される値

このモデルは、あなたのためにこれらの価値を最初に記入しようとします:

- 現状 `symbol` 交換する。
- AIが指示した方向性
- 現在のデフォルトリバージョン
- TP / SL レファレンス価格は、サポートと抵抗から生じます。
- The accounts that are currently selected; if none were selected before, one available account is selected for you.

現行の実施では、当サイトを変更する場合 `Short` 帰り `Long`TP / SL 値はそれに応じて再計算されます. それはボタンの色の変更だけではありません。

## あなた自身が確認する価値観

誤解するのが一番簡単なのは、 `Quantity` 自動的に満たされない。

提出する前に、少なくともこれらの項目を確認する必要があります:

- 実際にどの量で使えるか。
- 欲しいアカウントだけが選ばれています。
- リバージョンは現在の市場とアカウント許可に合致するかどうか。
- TP/SLの参照が自分のリスク制限に合うかどうか。

If you select multiple accounts at once, the confirmation button does not mean “place one order only”. It will execute account by account for everything you selected.

## 確認した後に何が起こるか。

下の確認ボタンをクリックすると、システムはこの順序で動作します。

1. It submits a market open order for each selected account, one by one.
2. 開いたアカウントでは、短時間待って、別々のステップでTP / SLを送ります。
3. 成功と失敗の結果を現在のモダルに戻す。

ある重要な事実を引き起こす: `open order succeeded` で、 `TP / SL succeeded` 同じ原子力ではない。

アカウントが成功した場合、その後のTP/SLステップが失敗した場合、モダルは完全に完了したと仮定する代わりに部分的な成功を明確に報告します。

## 提出時に見るもの

提出が始まると、モダルの右側にリアルタイムのログパネルが拡張されます。

- 現時点で、オープンオーダーを送っているアカウントです。
- すでに成功したアカウントです。
- TP/SLが成功したか失敗したか
- 最終的な結果が完全な成功、部分的な成功、または完全な失敗だったかどうか。

すべてがうまくいったら、UIは自動的にスイッチします。 [ポジションタブ](positions-tab.md) 結果を確認できるので、部分的な失敗が発生した場合、モダルは開いており、ログを読み、入力を調整することができます。

## 初回の使用推奨

1. Keep only one testnet account selected first.
2. 非常に小さな量を手動で入力し、ユニットや側面を誤解していないことを確認します。
3. 義務値としてAIが提供されるTP/SLを扱わないでください. まず、それらを図面に反してチェックしてください。
4. 交渉後、直ちに和解 [ポジションタブ](positions-tab.md) で、 [歴史タブ](order-history-tab.md).

!!! warning "This is not no-confirmation trading"
    AIの迅速な注文モダルは、フォームをより速く記入するだけです。それは量、アカウント選択、リスクの仮定を確認する必要性を除去しません。

次へ:続く [正しいパネル](order-panel.md) あるいは [One-Click Auto Trade](auto-trade-launcher.md).
