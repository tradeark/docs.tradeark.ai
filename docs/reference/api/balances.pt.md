# GET /balances

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/balances/)

Retorna pontos e balanços futuros para uma conta.Nas trocas de contas unificadas, os pontos e as perspectivas futuras podem descrever o mesmo pool colateral.

## Queria Parâmetros

| Parâmetros | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | `okx`, `binance`, `bitget`, `gate`ou `bybit` |
| `account_id` | Recomendação | Conta Salvação UUID |
| `api_key` | condicional | É necessário quando `account_id` Não é usado |
| `secret_key` | condicional | É necessário quando `account_id` Não é usado |
| `passphrase` | condicional | Necessário para OKX e Bitget Com credenciais diretos |
| `testnet` | Opcional | Flag ou bandeira |

## Exemplo

```bash
curl -G http://127.0.0.1:38182/balances \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID"
```

## Resposta

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "spot": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "futures": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "unified": true
  }
}
```

## Campo de equilíbrio

| Campo | Descrição |
| --- | --- |
| `currency` | O código de ativos como `USDT` |
| `available` | O equilíbrio livre |
| `frozen` | Balanço fechado |
| `total` | `available + frozen` |

## Notas

- `unified=true` significa que o intercâmbio usa um pool colateral compartilhado para spot e futuras.
- Binance mantém o local e as carteiras futuras separadas, de modo que os dois arredores podem diferir.
