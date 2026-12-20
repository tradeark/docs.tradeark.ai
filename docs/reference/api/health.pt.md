# GET /health

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/health/)

Verifique a disponibilidade do serviço local. `GET /api/health` Retorna a mesma resposta de saúde.

## Pedido

Não há parâmetros de consulta, não há corpo de solicitação e não há autenticação.

## Exemplo

```bash
curl -fsS http://127.0.0.1:38182/health
```

## Resposta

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

## Campos da resposta

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `status` | String | `ok` Quando o executante está |
| `service` | String | Atualidade do serviço; hoje, o relatório `TradeArk` |
| `version` | String | Versão de visualização facial |
| `base_version` | String | Versão de base |
| `build_timestamp_utc` | Remoção ou zero | Construa o tempo incorporado no binário |
| `embedded_ui` | Booleia | Se o binário inclui os ativos UI locais |
| `timestamp` | String | Tempo de resposta em ISO 8601 UTC |

## Notas

- Use este ponto final primeiro após a instalação, reinicialização ou recuperação de serviço.
- `GET /` A interface da web é aberta.Utilização `GET /health` para verificação automatizada.
