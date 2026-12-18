# TradeArk user guide

Explore Studio, connect an exchange or read market data through the local API.

<div class="doc-start" markdown="1">

- [**First run**](getting-started/first-run.md) Open the panel and check service access.
- [**Studio workspace**](guides/ui-tour.md) Find markets, order entry and chat.
- [**AI Firewall**](guides/ai-firewall.md) Set permissions and review blocked requests.
- [**API reference**](reference/api.md) Browse HTTP and WebSocket endpoints.

</div>

## From Studio to the API

| In Studio | Endpoint |
| --- | --- |
| Online status | [GET /health](reference/api/health.md) |
| Market strip | [GET /market/symbols](reference/api/market-symbols.md) |
| Chart | [GET /market/klines](reference/api/market-klines.md) |
| Accounts | [GET /accounts](reference/api/accounts.md) |
| Positions | [GET /positions](reference/api/positions.md) |
| Open orders | [GET /open-orders](reference/api/open-orders.md) |

## First session

1. [Install TradeArk](getting-started/installation.md) and open `http://127.0.0.1:38182/` on the same device.
2. Open **Trade Panel** and choose the exchange, market type and symbol in the [market strip](guides/market-sidebar.md).
3. [Add an account](guides/add-account.md) from **Accounts**. Check [assets](guides/assets-tab.md) and [positions](guides/positions-tab.md) on a demo account first.
4. Continue with [manual trading](guides/manual-trading.md), [AI and automation](guides/ai-automation.md) or [maintenance](guides/update-maintenance.md).

!!! note "Versions and themes"
    This guide uses Studio. Older clients and some screenshots use Classic. Open **Settings → Interface theme** to see the themes available in your version.
