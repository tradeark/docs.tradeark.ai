# POST /set-leverage

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/set-leverage/)

Avalie o símbolo de uma única mudança.

## Corpo da solicitação

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `symbol` | Sim | Símbolo de Swap |
| `leverage` | Sim | Alimentação alvo |
| `margin_mode` | Opcional | Necessário por OKX Na prática; `cross` ou `isolated` |
| `api_key` / `secret_key` | Sim | Crédito Direto |
| `passphrase` | condicional | Necessário para OKX e Bitget |
| `testnet` | Opcional | Flag ou bandeira |

## Resposta

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "symbol": "SOL-USDT-SWAP",
    "leverage": 10
  }
}
```

## Notas

- Pedidos acima do limite de segurança local são rejeitados antes de chegar ao intercâmbio.
- A segurança local é `100`controlado por `TRADEARK_MAX_LOCAL_LEVERAGE`.
- Portas usadas `leverage=0` Interno para representar a moda cruzada.
