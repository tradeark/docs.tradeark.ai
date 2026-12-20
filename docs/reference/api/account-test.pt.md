# /accounts/test

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/account-test/)

Testar as credenciais de troca cru sem economizar.

## POST /accounts/test

### Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `api_key` | Sim | Troca de chaves |
| `secret_key` | Sim | Troca de segredos |
| `passphrase` | condicional | Necessário para OKX e Bitget |
| `testnet` | Opcional | Flag ou bandeira |

### Resposta

```json
{ "ok": true }
```

ou

```json
{ "ok": false, "message": "exchange returned an authentication error" }
```

## Notas

- O executor valida as credenciais tentando uma leitura de equilíbrio.
- Um teste de troca falhado ainda pode voltar HTTP 200 com `ok=false`.
