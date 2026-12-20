# GET /market/klines

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/market-klines/)

Retornar as velas históricas.

## Queria Parâmetros

| Parâmetros | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `symbol` | Sim | Símbolo para query |
| `interval` | Opcional | Defeitos para `1h`• Exemplos de: `1m`, `5m`, `15m`, `1h`, `4h`, `1d` |
| `limit` | Opcional | Defeitos para `200` |
| `before` | Opcional | Tempo de Unix em segundos; velas de fetch mais antigas do que este ponto |

## Campos de vela

| Campo | Descrição |
| --- | --- |
| `time` | Unix em segundo |
| `open` | Preço aberto |
| `high` | Preço alto |
| `low` | Preço baixo |
| `close` | Preço próximo |
| `volume` | Volume |
