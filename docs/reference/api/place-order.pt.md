# POST /place-order

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/place-order/)

Localização de pedidos ou swap. `/order` É um legado alias que chama o mesmo trader.

## Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `symbol` | Sim | O casal de negociação como `BTCUSDT` ou `BTC/USDT` |
| `asset_type` | Sim | `spot` ou `swap` |
| `side` | Sim | `buy` ou `sell` |
| `quantity` | Sim | Tamanho pedido |
| `quantity_unit` | Opcional | `base` ou `exchange` |
| `order_type` | Opcional | Defeitos para `market`• Uso `limit` Para ordens de descanso |
| `price` | condicional | É necessário quando `order_type=limit` |
| `leverage` | Opcional | Avaliação de Vivo, Default `1` |
| `margin_mode` | Opcional | `cross` ou `isolated` |
| `position_side` | Opcional | `long` ou `short` Avaliação de contas hedge-mode |
| `action` | Opcional | `open` ou `close` |
| `trigger_price` | Opcional | Preço de entrada condicional |
| `trigger_direction` | Opcional | `above` ou `below` |
| `auto_reverse` | Opcional | `1` feche o lado oposto antes de abrir |
| `account_id` | Recomendação | Conta Salvação UUID |
| `api_key` / `secret_key` | condicional | A criação direta quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Com credenciais diretos |
| `testnet` | Opcional | Flag ou bandeira |

## Exemplo

```bash
curl -X POST http://127.0.0.1:38182/place-order \
  -H "Content-Type: application/json" \
  -d '{
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "asset_type": "swap",
    "side": "buy",
    "action": "open",
    "quantity": 0.001,
    "quantity_unit": "base",
    "leverage": 3,
    "order_type": "market",
    "account_id": "ACCOUNT_UUID",
    "testnet": true
  }'
```

## Resposta

```json
{
  "success": true,
  "data": {
    "success": true,
    "order_id": "1234567890",
    "exchange": "Bybit",
    "symbol": "BTCUSDT",
    "side": "buy",
    "quantity": "0.001",
    "message": null
  }
}
```

## Notas

- Quando `account_id` está presente, as credenciais faltantes são preenchidas da conta salvo.
- `trigger_price` Mais `trigger_direction` Solicita uma ordem de entrada condicional sobre trocas suportadas.
- Retorno de falhas `success=false` E um leitor `error` Mensagem →
