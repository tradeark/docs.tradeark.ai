# POST /ai/proxy

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/ai-proxy/)

Apresentação de um outbound HTTP Pedido pelo executor local.

## Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `url` | Sim | Acesso completo URL |
| `headers` | Sim | String-to-string mapa de cabeçalho |
| `body` | Sim | Arbitragem JSON Solicitação do corpo |

## Exemplo

```json
{
  "url": "https://api.example.com/v1/chat/completions",
  "headers": {
    "Authorization": "Bearer sk-..."
  },
  "body": {
    "model": "gpt-5.4",
    "messages": [
      { "role": "user", "content": "Summarize BTC market structure." }
    ]
  }
}
```

## Comportamento de resposta

- O executivo retorna ao upstream HTTP Código de Estado.
- O executor devolve o corpo de resposta ascendente.
- Esta rota não traz respostas `ApiResponse<T>`.

## Notas

- O operador retira até três vezes quando o upstream volta HTTP `529`.
- Esta é uma rota de assistência local; manter segredos de terceiros apenas na máquina local.
