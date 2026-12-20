# TradeArk ユーザーガイド

Studio で取引所の口座を接続し、ローカル API で市場データを取得する方法を紹介します。

<div class="doc-start" markdown="1">

- [**初回起動**](getting-started/first-run.md) パネルを開き、接続を確認します。
- [**画面の概要**](guides/ui-tour.md) 市場、チャート、注文画面の場所を確認します。
- [**AI ファイアウォール**](guides/ai-firewall.md) 権限の設定とブロックされたリクエストの確認を行います。
- [**API リファレンス**](reference/api.md) HTTP と WebSocket の仕様を確認します。

</div>

## Studio と API の対応

| Studio | API |
| --- | --- |
| 稼働状態 | [GET /health](reference/api/health.md) |
| 市場と銘柄 | [GET /market/symbols](reference/api/market-symbols.md) |
| チャートと時間足 | [GET /market/klines](reference/api/market-klines.md) |
| 口座管理 | [GET /accounts](reference/api/accounts.md) |
| 建玉 | [GET /positions](reference/api/positions.md) |
| 未約定注文 | [GET /open-orders](reference/api/open-orders.md) |

まずデモ口座でお試しください。

[インストール](getting-started/installation.md) · [口座の追加](guides/add-account.md) · [手動取引](guides/manual-trading.md) · [AI と自動化](guides/ai-automation.md) · [更新と保守](guides/update-maintenance.md)
