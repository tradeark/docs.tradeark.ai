# AI 分析

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/guides/ai-chart-analysis/)

このボタングループは、グラフエリア内で最も速い分析入り点です. 作業流のための設計は、「現在のシンボルをまず見て、すぐに技術的な判断のためのモデルを要求する」ではなく、トップ設定の対話を通して回転します。

## 入り口はどう見えるか

![Bottom-right AI menu](../assets/ui/en/ai-fab-panel.png)

This entry group has three layers of use:

- Click a single model card to analyze the current symbol with just one model.
- クリック `Analyze with All Models` 同じ市場で複数の実行モデルを比較する。
- クリック `One-Click Auto Trade` 自動タスクのリリースに直接入力します。

!!! tip "Two trigger styles"
    小さな右 `AI` ボタンはデフォルト分析を直接起動することができます. それを超えて、完全なメニューを拡張する場合、モデルを明確に選択したりオープン自動化したりする方が良いです。

## 分析が始まってから何が起こるのか。

![AI analysis in progress](../assets/ui/en/ai-analysis-loading-glm-5-1.png)

分析が始まると、図面は待機状態に入ります。

- 右下のAIボタンが充電状態に切り替えます。
- スキャンスタイルの視覚的な表面。
- 現在のシンボルとタイムフレームは変わらず、現在のグラフに戻ると結果が追加されます。

このステップは、モデルプロバイダー、ネットワーク条件、および現在のクイーの長さに応じて数秒または長くなる可能性があります。

## 結果カードを読む方法

![AI analysis result card](../assets/ui/en/ai-analysis-result-card.png)

分析が完了した後、結果カードは図の左側に表示されます。

- `Primary model`最終的な出力に実際に使用されたモデル。
- `Bullish / Bearish / Neutral`判決の方向性は、
- `Strength`数値は、その視点がどれほど強いかを示す。
- `Pattern`続編、引き戻し、または統合などの構造的なラベル。
- `Summary`複数のタイムフレームと指標の文脈に基づく人間読みやすい結論。
- `Support / Resistance`次の価格を見る価値のあるポイント

## カードの下のボタンが何を意味するか

☆ ☆ ☆ `Quick Long` あるいは `Quick Short` 結果カードの下部にあるボタンは確認を超えず、すぐに注文を送信します。

開くのは [急速注文](ai-quick-order.md) プレフィールド:

- 提案された方向性は、
- 現在のデフォルトリバージョン
- TP / SL サポートと抵抗から得られた参照値
- 現在選択されているアカウント、または既定のアカウントが選ばれていない場合

重要な詳細は残ります: `Quantity` 自動的に入力されていませんので、自分でチェックして入力する必要があります。

言い換えれば、このステップは「AIの出力をより速く記入するために使用する」と近づいている。

## 安全な使用順序

1. 取引所、市場タイプ、シンボル、タイムフレームが正しいことを確認します。
2. まず、信頼できるモデルを実行し、方向性と概要が意味があるかどうかを確認します。
3. クリックするかどうかを決める `Analyze with All Models` クロスチェック
4. 結果が広くあなたのグラフの読み方と一致する場合にのみ、あなたは迅速な注文または自動取引の流れに進むべきです。

## 直接追いかけるべきではないとき

- 現在のアカウントがテストネットであるかどうかを確認していません。
- まだ普通の手順を完了していない。
- あなたはAIの結論を見て、図構造と底の歴史タブを検討しませんでした。

次へ行って [急速注文](ai-quick-order.md), [One-Click Auto Trade](auto-trade-launcher.md)あるいは [マニュアル取引](manual-trading.md).
