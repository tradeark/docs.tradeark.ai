# GET /open-orders

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/open-orders/)

Retorna agora pedidos não-TP/SL. Você pode filtrar opcionalmente pelo tipo de ativo e símbolo.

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
| `order_id` | Acompanhamento de ID |
| `symbol` | Símbolo de troca normal |
| `order_type` | `market` ou `limit` |
| `order_kind` | `regular` ou `conditional` Quando fornecido |
| `side` | `buy` ou `sell` |
| `price` | O preço é limitado, se |
| `trigger_price` | Preço de entrada condicional |
| `quantity` | Quantidade requerida |
| `filled_quantity` | Quantidade já preenchida |
| `status` | O Estado de Ordem Aberta |
| `asset_type` | `spot` ou `swap` |
| `position_side` | `long`, `short`Ou zero |
| `created_at` | ISO 8601 UTC Tempo de Imagem |

## Notas

- Usando [POST /cancel-order](cancel-order.md) com `order_id` cancelar uma linha.
- As ordens de entrada condicionais podem aparecer aqui `order_kind=conditional`.
