# POST /ai/proxy

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/ai-proxy/)

Proxies un outbound HTTP solicitud por el ejecutivo local.

## Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `url` | Sí | URL de alta velocidad |
| `headers` | Sí | Mapa de los header String-to-String |
| `body` | Sí | Arbitralidad JSON El cuerpo de solicitud |

## El ejemplo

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

## Respuesta comportamiento

- El executivo regresa al upstream HTTP Código de estado.
- El ejecutivo devolve el cuerpo de respuesta ascendente.
- Esta ruta no atrae respuestas `ApiResponse<T>`.

## Notas

- El comerciante se retira hasta tres veces cuando el upstream vuelve HTTP `529`.
- Esta es una ruta de ayuda local; guardar secretos de terceros en la máquina local sólo.
