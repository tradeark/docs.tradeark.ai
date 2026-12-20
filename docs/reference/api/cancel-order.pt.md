# POST /cancel-order

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/cancel-order/)

Cancelar uma ordem não-TP/SL aberta.

## Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `symbol` | Sim | Símbolo da ordem original |
| `asset_type` | Sim | `spot` ou `swap` |
| `order_id` | Sim | ID devolvido por `/place-order` ou listado em `/open-orders` |
| `order_kind` | Opcional | `regular` ou `conditional` |
| `account_id` | Recomendação | Conta Salvação UUID |
| `api_key` / `secret_key` | condicional | A criação direta quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Com credenciais diretos |
| `testnet` | Opcional | Flag ou bandeira |

## Resposta

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "symbol": "SOL-USDT-SWAP",
    "order_id": "3500631285938315264"
  }
}
```

## Notas

- Usando `order_kind=conditional` Quando a cancelamento de encomendas de entrada surgiu por [GET /open-orders](open-orders.md).
- Os pedidos TP/SL usam um ponto de final diferente: [POST /cancel-tpsl](cancel-tpsl.md).
