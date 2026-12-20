# /accounts

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/accounts/)

Este camino gestiona la lista de cuentas y la creación de cuentas. cuentas guardadas permiten que las solicitudes posteriores se utilizen `account_id` En lugar de los intercambios.

## Modelo de almacenamiento

Las cuentas se almacenan localmente en un archivo cifrado AES-256-GCM. La API sólo devuelve las previstas clave más ocultas.

## GET /accounts

Todos los cuentas salvos.

### Campos de respuesta

| Campo | Descripción |
| --- | --- |
| `id` | Cuentas UUID |
| `name` | Etiquetas de cuenta lectable |
| `exchange` | Cambios de Slogan |
| `api_key_masked` | El Preview de la clave |
| `testnet` | Si el cuadro se ha guardado al objetivo de la prueba o de la demo |

## POST /accounts

Crea una cuenta salvada.

### Cuerpo de la solicitud

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `name` | Sí | Nombre de muestra local |
| `exchange` | Sí | Cambios de Slogan |
| `api_key` | Sí | Cambios de fuego |
| `secret_key` | Sí | El cambio de fuego |
| `passphrase` | Condicional | Necesidad para OKX y Bitget |
| `testnet` | Opcional | Salva esta cuenta como demo o testnet |

### Respuesta

regreso `{ "account": { ...public account fields... } }`.

## Notas

- Utilice el devuelto `id` como `account_id` En las solicitudes de lectura y comercio.
- Este punto final es local y no requiere autenticidad de intercambio.
