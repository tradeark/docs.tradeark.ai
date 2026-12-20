# GET /market/symbols

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/market-symbols/)

Retorna a lista de símbolos negociáveis da APIs.

## Queria Parâmetros

| Parâmetros | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `asset_type` | Opcional | `spot` ou `swap` |

## Campos da resposta

| Campo | Descrição |
| --- | --- |
| `symbol` | Símbolo normalizado |
| `base` / `quote` | Base e ativos de citação |
| `asset_type` | `spot` ou `swap` |
| `exchange` | Troca de Sluxo |
| `contract_size` | Aumento do ativo por contrato; `1` Para o spot |
| `volume_usd_24h` | Volume de 24h USD |

## Notas

- O executor cache as listas de símbolos por cinco minutos para reduzir a carga de câmbio.
- Este ponto final é público e não requer credenciais.
