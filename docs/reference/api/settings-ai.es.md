# /settings/ai

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/settings-ai/)

Persiste la configuración de proveedor local de inteligencia artificial para las características de UI integradas y de automatización local.

## GET /settings/ai

devolver el rescate JSONo `{}` Cuando aún no hay nada almacenado.

## POST /settings/ai

almacenan los rayos JSON El cuerpo y el regreso:

```json
{ "ok": true }
```

## Forma de pago actual

El local UI actualmente escribe esta forma de objeto:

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

- El ejecutivo almacena este cuerpo como opaco JSONNo se aplica un esquema estricto.
- Uso [POST /ai/proxy](ai-proxy.md) para las solicitudes de salida.
