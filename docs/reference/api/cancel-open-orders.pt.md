# POST /cancel-open-orders

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/cancel-open-orders/)

Cancelar várias ordens abertas em uma única solicitação. pode direcionar um símbolo ou toda a conta, e pode opcionalmente incluir ordens TP/SL.

## Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `symbol` | Opcional | Limite a anulação para um símbolo |
| `asset_type` | Opcional | `spot` ou `swap`Não incluir os dois |
| `include_tpsl` | Opcional | Defeitos para `true` |
| `max_parallel` | Opcional | A lógica de cancelamento do Fallback |
| `account_id` | Recomendação | Conta Salvação UUID |
| `api_key` / `secret_key` | condicional | A criação direta quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Com credenciais diretos |
| `testnet` | Opcional | Flag ou bandeira |

## Campos da resposta

| Campo | Descrição |
| --- | --- |
| `exchange` | Nome de troca |
| `total` | Total de Renas consideradas |
| `cancelled` | Número cancelado com sucesso |
| `failed` | Número que falhou |
| `errors` | Agregar erros de linha |
| `results[]` | Resultados por ordem |

Cada um `results[]` O item inclui `order_id`, `symbol`, `kind`, `success`e opcional `message`.

## Notas

- Esta é a rota de limpeza mais rápida quando você precisa para flatulir as ordens pendentes de uma conta antes de reiniciar a automação.
- `kind` É `order` ou `tpsl` No resultado da Per-Roy.
