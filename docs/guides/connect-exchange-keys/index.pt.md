# Conectar chaves API

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/guides/connect-exchange-keys/)

Este guia concentra-se em apenas uma coisa: como criar chaves de API com segurança e como conectar essas chaves a TradeArk.

Se você quiser a explicação de campo por campo do formulário primeiro, leia [Centro de Conta](../account-center.md)Se você precisar apenas do fluxo in-app, leia [Adicionar contas](../add-account.md).

## Acompanhamento de links

Se você não tem uma conta de câmbio, use estas TradeArk Primeiro o link de inscrição:

- [OKX Registo Link](https://www.okx.com/join/TradeArk)
- [Binance Registo Link](https://www.binance.com/join?ref=TradeArk)
- [Bitget Registo Link](https://partner.bitget.com/bg/signalhors)
- [Bybit Registo Link](https://www.bybit.com/invite?ref=4LORQ0)
- [Gate.io Registo Link](https://www.gateport.business/share/SIGNALHO)

## Por que você precisa de chaves

TradeArk Use as chaves de API para ler balanças, ler posições e enviar transações na conta de câmbio que você escolhe.

!!! warning "Never enable withdrawal"
    Ao criar uma chave API de câmbio, conceda apenas as permissões mínimas necessárias para a negociação e leitura da conta.

## Uma chave API pode cobrir vários mercados

Para a maioria dos intercâmbios, uma chave API pode carregar tanto os dados de localização como o swap. A exceção é que alguns intercâmbios ambientes ou mercados separados e requerem chaves diferentes para diferentes espinhos.

## Antes de começar

- Mantenha a janela de tela chave final aberta até que você termine copiando a chave API e segredo para TradeArk.
- Preferir testnet ou credenciais de demonstração para a primeira conexão.
- Se a troca requer uma palavra-passe ou uma senha API, salve-a com a chave imediatamente.
- As tela e as etiquetas de botões em sites de intercâmbio podem mudar ao longo do tempo, mas o fluxo permanece amplamente o mesmo.

## TUTORIALS ESPECÍFICOS DE EXAMINÇÃO

1. [OKX](okx.md)
2. [Binance](binance.md)
3. [Bitget](bitget.md)
4. [Gate.io](gate.md)
5. [Bybit](bybit.md)
6. [Adicione as chaves para TradeArk](tradeark.md)

Ordem recomendada: crie a chave no intercâmbio primeiro, depois volte para TradeArk e concluir o teste de conexão antes de salvar a conta.
