# POST /set-margin-mode

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/set-margin-mode/)

Um símbolo de troca entre a cruz e o margem isolado.

## Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `symbol` | Sim | Símbolo de Swap |
| `margin_mode` | Sim | `cross` ou `isolated` |
| `leverage` | Opcional | Usado por trocas que mudam o modo de casal com a leverage |
| `api_key` / `secret_key` | Sim | Crédito Direto |
| `passphrase` | condicional | Necessário para OKX e Bitget |
| `testnet` | Opcional | Flag ou bandeira |

## Notas

- OKX Aplicar o modo de margem e a leverage juntos.
- Bybit A porta pode ser usada `leverage` Quando se passa a um modo isolado.
- Bitget As contas unificadas podem rejeitar essa operação no nível de câmbio.
