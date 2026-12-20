# Guia do usuário do TradeArk

Explore o Studio, conecte uma conta e consulte dados de mercado pela API local.

<div class="doc-start" markdown="1">

- [**Primeiro acesso**](getting-started/first-run.md) Abra o painel e verifique a conexão.
- [**Interface**](guides/ui-tour.md) Encontre mercados, gráficos e ordens.
- [**Firewall de IA**](guides/ai-firewall.md) Configure permissões e confira as solicitações bloqueadas.
- [**Referência da API**](reference/api.md) Consulte as interfaces HTTP e WebSocket.

</div>

## Do Studio à API

| Studio | API |
| --- | --- |
| Estado do serviço | [GET /health](reference/api/health.md) |
| Mercados e símbolos | [GET /market/symbols](reference/api/market-symbols.md) |
| Gráfico e intervalos | [GET /market/klines](reference/api/market-klines.md) |
| Gestão de contas | [GET /accounts](reference/api/accounts.md) |
| Posições | [GET /positions](reference/api/positions.md) |
| Ordens abertas | [GET /open-orders](reference/api/open-orders.md) |

Teste os recursos primeiro em uma conta de demonstração.

[Instalação](getting-started/installation.md) · [Adicionar contas](guides/add-account.md) · [Negociação manual](guides/manual-trading.md) · [IA e automação](guides/ai-automation.md) · [Atualizações e manutenção](guides/update-maintenance.md)
