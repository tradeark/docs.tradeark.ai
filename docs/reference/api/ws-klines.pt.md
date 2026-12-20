# WS /ws/klines

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/api/ws-klines/)

Proxiza um fluxo de clínica em tempo real do intercâmbio para o navegador local ou cliente.

## Conectar URL

```text
ws://127.0.0.1:38182/ws/klines?exchange=okx&symbol=BTC-USDT-SWAP&interval=1m
```

## Queria Parâmetros

| Parâmetros | Obrigatório | Descrição |
| --- | --- | --- |
| `exchange` | Sim | Troca de Sluxo |
| `symbol` | Sim | Símbolo para assinar |
| `interval` | Opcional | Defeitos para `1m` |

## Frameiras

O primeiro quadro de controle confirma a assinatura:

```json
{ "type": "subscribed", "exchange": "okx", "symbol": "BTC-USDT-SWAP", "interval": "1m" }
```

Cada quadro de texto traz um objeto clínico normalizado:

```json
{ "time": 1700000000, "open": "50000", "high": "50100", "low": "49900", "close": "50050", "volume": "120.5" }
```

Se a configuração falhar, o socket pode emitir:

```json
{ "type": "error", "message": "..." }
```
