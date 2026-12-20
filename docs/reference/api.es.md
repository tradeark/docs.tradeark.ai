# Referencia de API

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/api/)

Comenzar con [GET /health](api/health.md)Luego lea a [El mercado de snapshot](api/market-ticker.md)Navega los puntos finales por método o camino abajo.

## El mapa final

<div class="api-directory" markdown="1">

### Servicio y salud

- [GET /health](api/health.md)

### La lectura privada de APIs

- [GET /positions](api/positions.md)
- [GET /balances](api/balances.md)
- [GET /orders-history](api/orders-history.md)
- [GET /positions-history](api/positions-history.md)
- [GET /open-orders](api/open-orders.md)
- [GET /open-tpsl-orders](api/open-tpsl-orders.md)

### Comercio escribe APIs

- [POST /place-order](api/place-order.md)
- [POST /cancel-order](api/cancel-order.md)
- [POST /cancel-open-orders](api/cancel-open-orders.md)
- [POST /close-all](api/close-all.md)
- [POST /set-leverage](api/set-leverage.md)
- [POST /set-margin-mode](api/set-margin-mode.md)
- [POST /set-tpsl](api/set-tpsl.md)
- [POST /cancel-tpsl](api/cancel-tpsl.md)

### Cuentas y configuraciones locales

- [GET/POST /accounts](api/accounts.md)
- [PUT/DELETE /accounts/:id](api/account-by-id.md)
- [POST /accounts/test](api/account-test.md)
- [GET /accounts/:id/test](api/account-by-id-test.md)
- [GET/POST /settings/ai](api/settings-ai.md)
- [GET/POST /settings/bots](api/settings-bots.md)

### Los datos de mercado y

- [GET /market/symbols](api/market-symbols.md)
- [GET /market/ticker](api/market-ticker.md)
- [GET /market/tickers](api/market-tickers.md)
- [GET /market/klines](api/market-klines.md)
- [WS /ws/klines](api/ws-klines.md)
- [POST /ai/proxy](api/ai-proxy.md)

</div>

## El estudio y el fuego

| En el estudio | El punto final |
| --- | --- |
| Encontrar un símbolo | [GET /market/symbols](api/market-symbols.md) |
| Cambiar el calendario | [Las velas históricas](api/market-klines.md) · [Actualizados en vivo](api/ws-klines.md) |
| Verificar cuentas y activos | [Cuentas](api/accounts.md) · [Saldos](api/balances.md) |
| Revisión de posiciones y órdenes | [Posiciones](api/positions.md) · [Ordenes regulares](api/open-orders.md) · [TP/SL](api/open-tpsl-orders.md) |

!!! note "Connecting an AI client"
    Verificar el alcance de las cuentas y los permisos [Cortafuegos de IA](../guides/ai-firewall.md) → **Acceso IA**Las solicitudes de API deben identificar el cuenta objetivo independientemente de las cuentas en el panel de pedido.

## Dirección Base

Por defecto, el ejecutivo local enumera:

```text
http://127.0.0.1:38182
```

WebSocket El mercado de streaming utiliza el mismo host:

```text
ws://127.0.0.1:38182/ws/klines
```

## Modelo de autenticación

Los puntos de lectura privados y los puntos de escritura comerciales soportan dos estilos de credencia:

1. Preferido por: Enviar `account_id` para una cuenta que ya está guardada en la UI local.
2. Para la autenticación directa, utilice un punto final que acepta JSON Mantener las claves fuera de las URL para evitar que se exponan en los registros del navegador o proxy.

Detalles del contrato:

- `exchange` que se requiere sintectamente por la forma de solicitud, incluso cuando `account_id` está presente.
- Después de la búsqueda, el cuenta salvado `exchange` y `testnet` Los valores se vuelven autorizados.
- `passphrase` Sólo es necesario para OKX y Bitget.

## Los campos de solicitud

| Campo | Descripción |
| --- | --- |
| `exchange` | `okx`, `binance`, `bitget`, `gate`o `bybit` |
| `asset_type` | `spot` o `swap` |
| `symbol` | `BTCUSDT`, `BTC/USDT`y símbolos similares |
| `account_id` | UUID devuelto por `/accounts` Después de ahorrar una cuenta |
| `api_key` / `secret_key` | Cambios de credenciales |
| `passphrase` | Intercambio de pasaportes para OKX y Bitget |
| `testnet` | `true` para la demostración o prueba cuando se apoya; omitido o `false` para vivir |
| `quantity_unit` | `base` o `exchange`· Se utiliza cuando el tamaño de la orden se diferencia por intercambio |

## Respuesta Convenciones

Las familias de puntos finales utilizan unos envueltos ligeramente diferentes:

- La mayoría de los puntos finales de lectura y el comercio escriben puntos finales de retorno `ApiResponse<T>`.
- `/health` Regreso de rayo JSON Sin `success` o `data` envuelven.
- `/accounts`, `/settings/*`y `/market/*` Ruta específica JSON las formas.
- `/ai/proxy` Se pasa por el código de estado y el cuerpo directamente.

Tipo de éxito:

```json
{
  "success": true,
  "data": { "...": "..." }
}
```

Tipo de fracaso:

```json
{
  "success": false,
  "error": "human-readable error message"
}
```

## Orden de integración recomendado

!!! tip "Recommended local integration flow"
    1. Comenzar con [GET /health](api/health.md) Para confirmar que el servicio local está en funcionamiento.
    2. Utilizar cuentas salvas de [/ Cuentas](api/accounts.md) Cuando puedes.
    3. Valida el acceso con [GET /balances](api/balances.md), [GET /positions](api/positions.md)y [GET /orders-history](api/orders-history.md).
    4. Sólo luego, siga escribiendo puntos como [POST /place-order](api/place-order.md) y [POST /set-tpsl](api/set-tpsl.md).
