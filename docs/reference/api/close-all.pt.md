# POST /close-all

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/close-all/)

Cabe posições ou liquida postagens para um símbolo ou para todo o tipo de ativo selecionado.

## Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `asset_type` | Sim | `spot` ou `swap` |
| `symbol` | Opcional | Não feche tudo sob o selecionado `asset_type` |
| `account_id` | Recomendação | Conta Salvação UUID |
| `api_key` / `secret_key` | condicional | A criação direta quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Com credenciais diretos |
| `testnet` | Opcional | Flag ou bandeira |

## Resposta

A resposta é `ApiResponse<Vec<OrderResponse>>`Uma linha por ordem próxima.

## Notas

- Quando `symbol` se for omitido, o executante tenta fechar cada posição elegível ou deter para esse tipo de ativo.
- A limpeza de pontos ainda pode deixar pequenos balanços de poeira devido a taxas ou tamanhos mínimos de passos na troca.
