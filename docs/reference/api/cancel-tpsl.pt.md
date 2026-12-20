# POST /cancel-tpsl

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/cancel-tpsl/)

Cancelam a proteção TP e/ou SL criada por `/set-tpsl`.

## Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `symbol` | Sim | Símbolo protegido |
| `asset_type` | Sim | `spot` ou `swap` |
| `position_side` | Opcional | O lado de hedge quando o intercâmbio precisa |
| `take_profit_order_id` | condicional | Pessoa ID |
| `stop_loss_order_id` | condicional | ID da perna |
| `account_id` | Recomendação | Conta Salvação UUID |
| `api_key` / `secret_key` | condicional | A criação direta quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Com credenciais diretos |
| `testnet` | Opcional | Flag ou bandeira |

## Notas

- Para a maioria das trocas, é necessário pelo menos um ID de pedido.
- Bybit A swap é a exceção: o operador permite o clearing de nível de posição sem IDs de pedido explícitos.
