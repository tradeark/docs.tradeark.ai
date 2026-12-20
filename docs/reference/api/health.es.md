# GET /health

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/health/)

Verificar la disponibilidad de servicios locales. `GET /api/health` devolver la misma respuesta sanitaria.

## Requisitos

No hay parámetros de consulta, no hay cuerpo de solicitud y no hay autenticación.

## El ejemplo

```bash
curl -fsS http://127.0.0.1:38182/health
```

## Respuesta

```json
{
  "status": "ok",
  "service": "TradeArk",
  "version": "<display-version>",
  "base_version": "<base-version>",
  "build_timestamp_utc": "2026-05-10T12:00:00Z",
  "embedded_ui": true,
  "timestamp": "2026-05-10T12:00:01Z"
}
```

## Campos de respuesta

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `status` | El string | `ok` Cuando el ejecutivo se |
| `service` | El string | El actual servicio de identificación; hoy informa `TradeArk` |
| `version` | El string | Versión de visualización facial |
| `base_version` | El string | Versión de aplicación |
| `build_timestamp_utc` | Título: string o zero | El tiempo de la construcción en el binario |
| `embedded_ui` | Boolean | ¿El binario incluye los activos de UI locales? |
| `timestamp` | El string | Tamaño de respuesta en ISO 8601 UTC |

## Notas

- Utilice este punto final primero después de la instalación, reinicio o recuperación del servicio.
- `GET /` Descarga la interfaz web.Utilizar `GET /health` para los controles automatizados.
