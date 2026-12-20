# Referência da API

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/)

Começando com [GET /health](api/health.md)Então, leia a [O mercado de snapshot](api/market-ticker.md)Navegue por meio do método ou caminho abaixo.

## Endpoint Mapa

<div class="api-directory" markdown="1">

### Serviço e Saúde

- [GET /health](api/health.md)

### Leia mais APIs

- [GET /positions](api/positions.md)
- [GET /balances](api/balances.md)
- [GET /orders-history](api/orders-history.md)
- [GET /positions-history](api/positions-history.md)
- [GET /open-orders](api/open-orders.md)
- [GET /open-tpsl-orders](api/open-tpsl-orders.md)

### Comércio Escrever APIs

- [POST /place-order](api/place-order.md)
- [POST /cancel-order](api/cancel-order.md)
- [POST /cancel-open-orders](api/cancel-open-orders.md)
- [POST /close-all](api/close-all.md)
- [POST /set-leverage](api/set-leverage.md)
- [POST /set-margin-mode](api/set-margin-mode.md)
- [POST /set-tpsl](api/set-tpsl.md)
- [POST /cancel-tpsl](api/cancel-tpsl.md)

### Contas e configurações locais

- [GET/POST /accounts](api/accounts.md)
- [PUT/DELETE /accounts/:id](api/account-by-id.md)
- [POST /accounts/test](api/account-test.md)
- [GET /accounts/:id/test](api/account-by-id-test.md)
- [GET/POST /settings/ai](api/settings-ai.md)
- [GET/POST /settings/bots](api/settings-bots.md)

### Dados de mercado e

- [GET /market/symbols](api/market-symbols.md)
- [GET /market/ticker](api/market-ticker.md)
- [GET /market/tickers](api/market-tickers.md)
- [GET /market/klines](api/market-klines.md)
- [WS /ws/klines](api/ws-klines.md)
- [POST /ai/proxy](api/ai-proxy.md)

</div>

## O estúdio e o fogo

| Em Estúdio | Endpoint |
| --- | --- |
| Encontre um símbolo | [GET /market/symbols](api/market-symbols.md) |
| Mude o calendário | [Candeias Históricas](api/market-klines.md) · [Atualizar ao vivo](api/ws-klines.md) |
| Verifique as contas e os ativos | [Contas](api/accounts.md) · [Saldos](api/balances.md) |
| Revisão de posições e ordens | [Posições](api/positions.md) · [Ordem Regular](api/open-orders.md) · [TP/SL](api/open-tpsl-orders.md) |

!!! note "Connecting an AI client"
    Verifique o alcance da conta e as permissões [Firewall de IA](../guides/ai-firewall.md) → **Acesso IA**Os pedidos de API devem identificar a conta alvo independentemente das caixas de verificação no painel de ordem.

## Endereço Base

Por padrão, o executor local enumera:

```text
http://127.0.0.1:38182
```

WebSocket O mercado de streaming usa o mesmo host:

```text
ws://127.0.0.1:38182/ws/klines
```

## Modelo de autenticação

Endpoints de leitura privada e endpoints de negociação suportam dois estilos de credencial:

1. Preferido em: Enviar `account_id` para uma conta que já está salvo no UI local.
2. Para a criação de dados, use um endpoint que aceita JSON Mantenha as chaves fora das URLs para evitar expostas em histórico de navegador ou logs proxy.

Detalhes do contrato:

- `exchange` ainda é sintáctica exigida pela forma de pedido, mesmo quando `account_id` está presente.
- Após a verificação da conta, o `exchange` e `testnet` Os valores são autoritários.
- `passphrase` É necessário apenas para OKX e Bitget.

## Campo de solicitação comum

| Campo | Descrição |
| --- | --- |
| `exchange` | `okx`, `binance`, `bitget`, `gate`ou `bybit` |
| `asset_type` | `spot` ou `swap` |
| `symbol` | `BTCUSDT`, `BTC/USDT`Similares símbolos de troca |
| `account_id` | UUID Retornado por `/accounts` Depois de salvar uma conta |
| `api_key` / `secret_key` | CREEDENTIAL DE EXAMINÇÃO DIRETA |
| `passphrase` | Troca de passaporte para OKX e Bitget |
| `testnet` | `true` para o demo ou testnet quando suportado; omitido ou `false` Para Vivo |
| `quantity_unit` | `base` ou `exchange`Quando o tamanho da ordem varia por troca |

## Convenções de resposta

As famílias de ponto final diferentes usam um pouco diferentes envelopes de resposta:

- A maioria dos endpoints de leitura e o retorno do endpoints de negociação `ApiResponse<T>`.
- `/health` Retorno de raio JSON Sem `success` ou `data` Avaliação .
- `/accounts`, `/settings/*`e `/market/*` Rotação específica JSON As formas.
- `/ai/proxy` Passar através do código de estado e corpo.

Tipicamente, o sucesso é um sucesso:

```json
{
  "success": true,
  "data": { "...": "..." }
}
```

Tipicamente falhas em torno:

```json
{
  "success": false,
  "error": "human-readable error message"
}
```

## Ordem de integração

!!! tip "Recommended local integration flow"
    1. Começando com [GET /health](api/health.md) Para confirmar que o serviço local está em andamento.
    2. Utilize contas salvas de [/ Contas](api/accounts.md) Quando você pode.
    3. Leia o acesso com [GET /balances](api/balances.md), [GET /positions](api/positions.md)e [GET /orders-history](api/orders-history.md).
    4. Depois, continue a escrever pontos como [POST /place-order](api/place-order.md) e [POST /set-tpsl](api/set-tpsl.md).
