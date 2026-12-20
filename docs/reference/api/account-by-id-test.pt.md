# /accounts/:id/test

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/account-by-id-test/)

Testes de uma conta salvo UUID.

## GET /accounts/:id/test

Não é necessário nenhum corpo.

### Resposta

A forma de resposta é a mesma que `/accounts/test`:

```json
{ "ok": true }
```

ou

```json
{ "ok": false, "message": "account not found or exchange rejected the credentials" }
```

## Notas

- Contas perdidas devolvem uma resposta não encontrada antes que qualquer chamada de troca ocorra.
- A validação bem sucedida só prova que os credenciais armazenados podem ler balanços no momento do teste.
