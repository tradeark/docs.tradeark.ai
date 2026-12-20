# GET /market/ticker

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/market-ticker/)

Retorna um snapshot de ticker normal.

## Queria Parâmetros

| Parâmetros | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `symbol` | Sim | Símbolo para query |

## Campos da resposta

| Campo | Descrição |
| --- | --- |
| `symbol` | Símbolo normalizado |
| `last` | Último preço negociado |
| `change_24h` | 24h Percentagem |
| `high_24h` | 24h de alta |
| `low_24h` | 24h baixa |
| `volume_24h` | 24h volume |
