# Painel de ordens

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/guides/order-panel/)

O painel de encomenda certo é a área em todo o UI onde você precisa operar com mais cuidado. é responsável pela entrega real de encomendas, e também mantém as ferramentas de limpeza de batch.

![Right order panel](../assets/ui/en/order-panel.png)

## O que este painel contém

- Um seletor de conta com suporte multi-account.
- `Open / Close` A troca.
- `Long / Short` Comprar ou vender em modo de localização.
- `Market / Limit / Trigger` Tipo de ordem de troca.
- Preço, preço de deslocação, quantidade, levantação e campos de modo margem.
- A `TP / SL` Togo em
- O botão de envio.
- Um botão de dados atualizado.
- Ferramentas de batch, como fechar um clique e cancelar um clique para encomendas abertas.

## A primeira ordem de uso

1. Primeiro, confirme que o tipo de câmbio, mercado e símbolo são corretos.
2. Escolha uma conta de testes aqui.
3. Escolha se você é `opening` ou `closing`.
4. Escolha a direção.
5. Escolha o tipo de ordem.
6. Entre a quantidade e, somente depois, confira o modo de levagem e margem se necessário.
7. Possui `TP / SL` quando a proteção é necessária.
8. Após o envio, verifique imediatamente o resultado das posições de fundo, ordens e tabas de história.

## Os erros mais fáceis nesta área

- Esqueça de verificar os chips da conta atualmente selecionados.
- Reversão `Open` e `Close`.
- Reversão `Long` e `Short`.
- Tente usar um tipo de pedido que não se encaixa no tipo de mercado atual.
- Não compreender que a quantidade é atualmente inserida em unidades de base.

## Quando usar as ferramentas de batch

- Quando limpar riscos em várias contas ao mesmo tempo.
- Quando você precisa fechar todas as posições atuais rapidamente.
- Quando você precisa cancelar todos os pedidos atualmente abertos em um único passaporte.

!!! warning "Batch tools usually have a wider blast radius"
    Sempre rever as contas atualmente selecionadas antes de executar. erros aqui geralmente têm um impacto maior do que erros em uma única ordem.

Próximo, continue com [Posição Tab](positions-tab.md), [Comando aberto Tab](open-orders-tab.md)e [Manual de negociação](manual-trading.md).
