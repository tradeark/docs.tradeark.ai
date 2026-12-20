# /settings/ai

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/settings-ai/)

Persiste as configurações do provedor de inteligência artificial local para os recursos de interface e automação locais.

## GET /settings/ai

Retornar o salvo JSONou `{}` Quando nada ainda não foi armazenado.

## POST /settings/ai

Armazenando o raio JSON Corpo e retorno:

```json
{ "ok": true }
```

## Forma atual do UI

O local UI atualmente escreve esta forma de objeto:

```json
{
  "defaultId": "profile-1",
  "profiles": [
    {
      "id": "profile-1",
      "name": "Primary model",
      "baseUrl": "https://api.example.com/v1",
      "apiKey": "sk-...",
      "model": "gpt-5.4",
      "systemInstruction": "You are a trading assistant."
    }
  ]
}
```

## Notas

- O executivo armazena esse corpo como opaco JSONNão é necessário um regime rigoroso.
- Usando [POST /ai/proxy](ai-proxy.md) para os exames de outbound.
