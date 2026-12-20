# GET /market/tickers

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/market-tickers/)

Retorna um mapa de símbolo ao último preço para muitos instrumentos de uma vez.

## Queria Parâmetros

| Parâmetros | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `asset_type` | Opcional | `spot` ou `swap` |

## A forma da resposta

```json
{
  "success": true,
  "exchange": "bybit",
  "tickers": {
    "BTCUSDT": "64000.1",
    "ETHUSDT": "3100.2"
  }
}
```

## Notas

- Esta rota retorna apenas os preços finais, não os campos de single-ticker mais ricos [GET /market/ticker](market-ticker.md).
