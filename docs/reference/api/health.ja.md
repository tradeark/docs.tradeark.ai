# GET /health

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/health/)

現地サービスの利用可能性を確認する `GET /api/health` 同じ健康反応を返す。

## 要求

質問パラメーター、要求機関、認証はありません。

## 例

```bash
curl -fsS http://127.0.0.1:38182/health
```

## 答え

```json
{
  "status": "ok",
  "service": "TradeArk",
  "version": "<display-version>",
  "base_version": "<base-version>",
  "build_timestamp_utc": "2026-05-10T12:00:00Z",
  "embedded_ui": true,
  "timestamp": "2026-05-10T12:00:01Z"
}
```

## レスポンス項目

| フィールド | タイプ | 説明 |
| --- | --- | --- |
| `status` | ストリップ | `ok` 執行者が上昇したとき |
| `service` | ストリップ | 現行情報:現在の報告 `TradeArk` |
| `version` | ストリップ | 人間の顔の表示版 |
| `base_version` | ストリップ | ベースアプリケーション版 |
| `build_timestamp_utc` | ストリップまたはゼロ | ビナリーに組み込まれたタイムストンプを作る |
| `embedded_ui` | ボーリー | バイナリーには、地元のUI資産が含まれていますか? |
| `timestamp` | ストリップ | タイムステンプ ISO 8601 UTC |

## ノート

- このエンドポイントを使用して、インストール、再起動、またはサービス復元後に最初に使用します。
- `GET /` インターフェイスを開く:使用 `GET /health` 自動チェックのための
