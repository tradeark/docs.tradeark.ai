# POST /set-tpsl

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/set-tpsl/)

Cria proteção de take-profit e/ou stop-loss para posições de localização ou de troca.

## Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `symbol` | Sim | Símbolo para proteger |
| `asset_type` | Sim | `spot` ou `swap` |
| `side` | Sim | Direção de fechamento: `sell` Para uma longa proteção, `buy` Para uma curta proteção |
| `quantity` | Opcional | tamanho protegido |
| `quantity_unit` | Opcional | `base` ou `exchange` |
| `take_profit_price` | condicional | Necessário, a menos que `stop_loss_price` Está presente |
| `stop_loss_price` | condicional | Necessário, a menos que `take_profit_price` Está presente |
| `position_side` | Opcional | Modo de Hedge `long` ou `short` |
| `account_id` | Recomendação | Conta Salvação UUID |
| `api_key` / `secret_key` | condicional | A criação direta quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Com credenciais diretos |
| `testnet` | Opcional | Flag ou bandeira |

## Campos da resposta

| Campo | Descrição |
| --- | --- |
| `exchange` | Nome de troca |
| `symbol` | Símbolo protegido |
| `take_profit_order_id` | ID da perna quando criada |
| `stop_loss_order_id` | ID da perna quando criada |

## Notas

- Pelo menos uma `take_profit_price` ou `stop_loss_price` Tem que estar presente.
- Alguns intercâmbios implementam TP/SL no nível de posição em vez de como duas ordens independentes.
- Bybit O swap TP/SL requer uma posição já aberta.
