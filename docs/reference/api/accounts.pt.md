# /accounts

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/accounts/)

Este caminho gerencia a lista de contas e criação de contas. contas salvas permitem que os pedidos sejam usados mais tarde `account_id` Em vez de trocas de crédito.

## Modelo de armazenamento

As contas são armazenadas localmente em um arquivo criptografado AES-256-GCM. A API só retorna as previsões de chave mascaradas.

## GET /accounts

Lista de contas salvas.

### Campos da resposta

| Campo | Descrição |
| --- | --- |
| `id` | Conta UUID |
| `name` | Límite de conta humano |
| `exchange` | Troca de Sluxo |
| `api_key_masked` | Previsão de chave |
| `testnet` | Se a conta salvida visa o demo ou testnet |

## POST /accounts

Crie uma conta salvável.

### Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `name` | Sim | Nome da exposição |
| `exchange` | Sim | Troca de Sluxo |
| `api_key` | Sim | Troca de chaves |
| `secret_key` | Sim | Troca de segredos |
| `passphrase` | condicional | Necessário para OKX e Bitget |
| `testnet` | Opcional | Salve esta conta como demo ou testnet |

### Resposta

Retorno `{ "account": { ...public account fields... } }`.

## Notas

- Use o Retorno `id` Como `account_id` em pedidos de leitura e negociação.
- Este ponto final é local e não requer autenticidade de troca.
