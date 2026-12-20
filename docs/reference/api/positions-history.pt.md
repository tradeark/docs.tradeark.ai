# GET /positions-history

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/positions-history/)

Retorna a história de posição fechada. esta é a história de resolução de nível em vez de a história de ordem por enchimento.

## Queria Parâmetros

| Parâmetros | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `account_id` | Recomendação | Conta Salvação UUID |
| `api_key` / `secret_key` | condicional | A criação direta quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Com credenciais diretos |
| `testnet` | Opcional | Flag ou bandeira |
| `symbol` | Opcional | Filtra um símbolo |
| `limit` | Opcional | Máxima linha; default `100` |

## Campos da resposta

| Campo | Descrição |
| --- | --- |
| `position_id` | ID de posição ou registro de câmbio |
| `symbol` | Símbolo de troca normal |
| `direction` | `long` ou `short` |
| `quantity` | tamanho fechado |
| `entry_price` | Preço de entrada quando o intercâmbio expor |
| `exit_price` | Preço de saída |
| `realized_pnl` | Profito ou perda |
| `fee` / `fee_currency` | Quanto e que o ativo |
| `leverage` | Avaliação quando disponível |
| `margin_mode` | `cross`, `isolated`Ou zero |
| `opened_at` | Tempo aberto quando o intercâmbio fornece |
| `closed_at` | Tempo próximo |

## Notas

- Este ponto final é para `swap` História apenas.
- As trocas diferem em quantas metadadas históricas elas expõem, assim `entry_price` e `opened_at` Pode ser zero.
