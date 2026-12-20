# GET /positions-history

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/positions-history/)

閉鎖されたスイッチポジションの歴史を返します. これは、パーフィールドオーダーの歴史ではなく、ポジションレベルの解決の歴史です。

## クエリパラメーター

| パラメーター | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `account_id` | 推奨 | 保存アカウント UUID |
| `api_key` / `secret_key` | 条件 | 直接認証時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証 |
| `testnet` | 任意 | デモ・テストネット |
| `symbol` | 任意 | Filter one symbol |
| `limit` | 任意 | 最大順位:デフォルト `100` |

## レスポンス項目

| フィールド | 説明 |
| --- | --- |
| `position_id` | 交換記録またはポジションID |
| `symbol` | 変換標準化 |
| `direction` | `long` あるいは `short` |
| `quantity` | 閉じたサイズ |
| `entry_price` | 入場料は交換が表示される場合 |
| `exit_price` | 出場価格 |
| `realized_pnl` | 利益または損失 |
| `fee` / `fee_currency` | 料金と資産の支払い |
| `leverage` | 利用可能な場所のリリース |
| `margin_mode` | `cross`, `isolated`あるいはゼロ |
| `opened_at` | 交換が提供する時点 |
| `closed_at` | 時間の近づき |

## ノート

- この最終点は、 `swap` 歴史だけ。
- 歴史的なデータがどれだけ異なるかを、 `entry_price` で、 `opened_at` ゼロかもしれない。
