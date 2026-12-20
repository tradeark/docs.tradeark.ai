# GET /positions

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/positions/)

Retorna as posições de swap atualmente abertas para uma conta de câmbio. Este ponto final é apenas para posições de contrato e não inclui balanços.

## Queria Parâmetros

| Parâmetros | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | `okx`, `binance`, `bitget`, `gate`ou `bybit` |
| `account_id` | Recomendação | Conta Salvação UUIDPreferido em relação aos créditos |
| `api_key` | condicional | É necessário quando `account_id` Não é usado |
| `secret_key` | condicional | É necessário quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Quando usar credenciais diretos |
| `testnet` | Opcional | `true` para demo ou testnet, caso contrário vivo |

## Exemplo

```bash
curl -G http://127.0.0.1:38182/positions \
  --data-urlencode "exchange=bybit" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "testnet=true"
```

## Resposta

```json
{
  "success": true,
  "data": {
    "exchange": "Bybit",
    "positions": [
      {
        "symbol": "BTCUSDT",
        "side": "long",
        "size": "0.01",
        "entry_price": "64000",
        "mark_price": "64210",
        "liquidation_price": "61234",
        "unrealized_pnl": "2.10",
        "leverage": 5,
        "margin_mode": "cross"
      }
    ]
  }
}
```

## Campo de posição

| Campo | Descrição |
| --- | --- |
| `symbol` | Símbolo de contrato normalizado |
| `side` | `long` ou `short` |
| `size` | Posição tamanho |
| `entry_price` | Preço de entrada médio |
| `mark_price` | Preço de marca corrente quando a troca fornece |
| `liquidation_price` | Preço de liquidação quando disponível |
| `unrealized_pnl` | Profito ou perda não realizado |
| `leverage` | Aplicado Levante |
| `margin_mode` | `cross` ou `isolated` |

## Notas

- `exchange` É necessário mesmo quando você usa `account_id`A troca da conta salvo é aplicada após o lookup.
- Os pontos não são devolvidos aqui.Utilização [GET /balances](balances.md) para o balanço de carteiras.
