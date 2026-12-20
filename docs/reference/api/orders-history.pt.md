# GET /orders-history

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/orders-history/)

Retorna a história de encomenda e suporta o filtragem por tipo de ativo, símbolo e resultado.

## Queria Parâmetros

| Parâmetros | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `account_id` | Recomendação | Conta Salvação UUID |
| `api_key` / `secret_key` | condicional | A criação direta quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Com credenciais diretos |
| `testnet` | Opcional | Flag ou bandeira |
| `asset_type` | Opcional | `spot` ou `swap` |
| `symbol` | Opcional | Filtros para um símbolo |
| `limit` | Opcional | Máxima linha; default `100` |

## Exemplo

```bash
curl -G http://127.0.0.1:38182/orders-history \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "asset_type=swap" \
  --data-urlencode "symbol=BTCUSDT" \
  --data-urlencode "limit=50"
```

## Campos da resposta

| Campo | Descrição |
| --- | --- |
| `order_id` | Acompanhamento de ID |
| `symbol` | Símbolo de troca normal |
| `side` | `buy` ou `sell` |
| `position_side` | `long`, `short`Ou zero |
| `quantity` | Quantidade de preenchimento |
| `price` | Preço médio |
| `value` | Valor em moeda de quota |
| `fee` / `fee_currency` | Taxa de negociação e taxa de ativo |
| `leverage` | Avaliação de swap, caso contrário nula |
| `margin_mode` | `cross`, `isolated`Ou zero |
| `asset_type` | `spot` ou `swap` |
| `entry_price` | Preço de entrada quando o intercâmbio fornece |
| `realized_pnl` | O PNL é realizado quando a troca o fornece |
| `order_type` | `market`, `limit`Valor normal ou valor de câmbio específico |
| `created_at` / `filled_at` | ISO 8601 UTC Tempo de Estágio |

## Notas

- A resposta é feita como `ApiResponse<OrdersHistoryResponse>`.
- Este ponto final é orientado para encher. Para pedidos pendentes atuais, use [GET /open-orders](open-orders.md).
