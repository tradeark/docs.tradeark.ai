# /settings/bots

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/settings-bots/)

Armazenamento de tempo de execução e estado de configuração do bot para o UI local.

## GET /settings/bots

Retornar o salvo JSONQuando nada foi armazenado, o executor está de volta `null`.

## POST /settings/bots

Armazenando o raio JSON Corpo e retorno:

```json
{ "ok": true }
```

## Forma atual do UI

O UI atualmente escreve uma série de objetos bot como:

```json
[
  {
    "id": "bot-1",
    "name": "BTC trend bot",
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "assetType": "swap",
    "interval": "1h",
    "enabled": true,
    "config": { "mode": "semi_auto", "accountIds": ["ACCOUNT_UUID"] },
    "stats": { "trades": 0, "pnl": 0 },
    "logs": [],
    "runtime": { "state": "idle", "nextAt": null }
  }
]
```

## Notas

- O executivo armazena esse ponto final como opaco JSON Não há um esquema completo.
- Esta rota é destinada à persistência de UI local, não como uma API de automação pública estável.
