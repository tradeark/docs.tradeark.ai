# Guía de usuario de TradeArk

Explora Studio, conecta una cuenta y consulta los datos del mercado con la API local.

<div class="doc-start" markdown="1">

- [**Primer inicio**](getting-started/first-run.md) Abre el panel y comprueba la conexión.
- [**Interfaz**](guides/ui-tour.md) Localiza los mercados, gráficos y órdenes.
- [**Cortafuegos de IA**](guides/ai-firewall.md) Configura los permisos y revisa las solicitudes bloqueadas.
- [**Referencia de API**](reference/api.md) Consulta las interfaces HTTP y WebSocket.

</div>

## De Studio a la API

| Studio | API |
| --- | --- |
| Estado del servicio | [GET /health](reference/api/health.md) |
| Mercados y símbolos | [GET /market/symbols](reference/api/market-symbols.md) |
| Gráfico e intervalos | [GET /market/klines](reference/api/market-klines.md) |
| Gestión de cuentas | [GET /accounts](reference/api/accounts.md) |
| Posiciones | [GET /positions](reference/api/positions.md) |
| Órdenes abiertas | [GET /open-orders](reference/api/open-orders.md) |

Prueba las funciones primero con una cuenta demo.

[Instalación](getting-started/installation.md) · [Añadir cuentas](guides/add-account.md) · [Trading manual](guides/manual-trading.md) · [IA y automatización](guides/ai-automation.md) · [Actualizaciones y mantenimiento](guides/update-maintenance.md)
