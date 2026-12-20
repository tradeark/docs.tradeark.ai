# GET /open-tpsl-orders

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/open-tpsl-orders/)

Atualmente, retorna para receita e ordens de parada.

## Queria Parâmetros

| Parâmetros | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `account_id` | Recomendação | Conta Salvação UUID |
| `api_key` / `secret_key` | condicional | A criação direta quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Com credenciais diretos |
| `testnet` | Opcional | Flag ou bandeira |
| `asset_type` | Opcional | `spot` ou `swap` |
| `symbol` | Opcional | Filtra um símbolo |

## Campos da resposta

| Campo | Descrição |
| --- | --- |
| `order_id` | TP/SL ID de ordem |
| `symbol` | Símbolo de troca normal |
| `tp_trigger_price` | Principais resultados quando o preço é presente |
| `sl_trigger_price` | Preço de Stop-Lost quando presente |
| `side` | Direção de fechamento |
| `quantity` | Proteção de quantidade ou zero para proteção em posição completa |
| `asset_type` | `spot` ou `swap` |
| `position_side` | `long`, `short`Ou zero |
| `created_at` | ISO 8601 UTC Tempo de Imagem |

## Notas

- Usando [POST /cancel-tpsl](cancel-tpsl.md) Cancelar uma ou ambas as pernas.
- Bybit A troca TP/SL é posição-nivel, então algumas linhas podem ser omitidas `quantity`.
