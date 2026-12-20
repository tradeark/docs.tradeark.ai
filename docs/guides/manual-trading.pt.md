# Negociação manual

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/guides/manual-trading/)

O local TradeArk O UI é adequado para duas coisas:

1. Ver gráficos, contas, posições, pedidos e registros históricos de uma única interface.
2. Complete a colocação manual de encomendas, TP / SL configuração e batch ações em uma mesma página.

Se você ainda não está familiarizado com a layout da página, leia [UI Visão geral](ui-tour.md) Primeiro de tudo.

## As áreas mais importantes para entender primeiro

- Mapa e área de mercado: usado para o símbolo atual, tempo e contexto de preço. [Cartão e Timeframe](chart-workspace.md).
- Conta e área de ativos: usados para contas conectadas, balanças e status. [Atividades Tab](assets-tab.md) e [Centro de Conta](account-center.md).
- Localização e área de ordens: usada para localizações atuais, ordens abertas, TP / SL e história. [Posição Tab](positions-tab.md), [Comando aberto Tab](open-orders-tab.md), [História Tab](order-history-tab.md)e [História Tab](position-history-tab.md).
- Área de entrada de encomenda: usada para ordens manuais, levagem, modo de margem e ordens de deslocação. [O bom painel](order-panel.md).

## Funções básicas da área de ordem certa

A área de ordem direita é o principal campo de batalha para a negociação manual. as funções mais comuns são:

- Escolha uma ou mais contas.
- Escolha `Open` / `Close`.
- Escolha `Long` / `Short`.
- Escolha `Market` / `Limit` / `Trigger`.
- Entre em quantidade.
- Ajuste o modo de margem e a velocidade.
- Possui `TP / SL`.
- Após a execução, confirme o resultado através das tabelas de fundo.

## Controle mínimo antes da ordem manual

!!! tip "Check first, then click"
    1. A conta atual é uma conta de testnet?
    2. O mercado atual `spot` ou `swap`?
    3. O símbolo é realmente o que você quer, como `BTCUSDT`?
    4. A quantidade inserida em moedas, em vez de o que você errada é contratos ou USDT Nocionalidade ?
    5. A ação de abertura, lado e fechamento é correta?

## Tipos de ordem

| Tipo | Utilização típica | Notas |
| --- | --- | --- |
| Ordem do Mercado | Execução imediata | A maneira mais fácil de verificar se o caminho final funciona |
| Limites de ordem | Reserve uma ordem a um preço alvo | Requer a `price` |
| Trigger ordem | Após o preço do trigger | Principalmente destinado a fluxos de trabalho e necessidades `trigger_price` Mais `trigger_direction` |

O UI atual tem suporte mais completo para as ordens de deslocação em mercados perpétuos. Em fluxos de trabalho, prefere o mercado ou limitar as ordens e confia no estado real do câmbio sobre as hipóteses.

## O fluxo de negociação swap

1. Escolha o intercâmbio e `swap`.
2. Escolha o símbolo e o tempo.
3. Escolha `buy` ou `sell`.
4. Escolha `open` ou `close`.
5. Na UI atual, o significado de entrada padrão é a quantidade base.
6. Defina o modo de margem e de elevador, se necessário.
7. Escolha o mercado, limite ou arranque.
8. Configure TP / SL após a encomenda ser aberta se necessário.

## Onde verificar após a execução

Depois de colocar uma ordem, não apenas verifique se o botão apareceu para ter sucesso.

- `Positions`Confirmando se uma posição real apareceu.
- `Open Orders`Confirmar se uma ordem de limite ou trigger está realmente pendente.
- `Order History`Confirmando se a encomenda foi enviada e preenchida.
- `Position History`Confirmando como a posição foi finalmente fechada.
- `Assets`Confirmando se os balanços mudaram.

## Tipo de fluxo de negociação

1. Escolha o intercâmbio e `spot`.
2. Escolha o símbolo.
3. Entre na compra ou venda da quantidade.
4. Use um mercado ou limite para concluir o comércio.
5. Use batch clos ou ações de cancelamento individuais quando necessário.

## TP / SL sugestões de uso

TradeArk A solução é a de ganhar e parar as perdas.O conselho principal é:

- Confirmamos que a posição realmente existe primeiro.
- Em seguida, coloque o TP / SL de acordo com a direção longa ou curta.
- Sempre que o relatório de câmbio limite, tamanho insuficiente da posição ou diferentes capacidades de teste, confie no resultado da API sobre as suposições.

No interior da interface, o fluxo de trabalho mais fácil é abrir a posição primeiro, depois usar `TP/SL` No botão de posições, adicione proteção.

## Cancelação e limpeza de um clique

As ações de limpeza mais comuns no comércio manual são geralmente:

- Cancelar ordens abertas normais.
- Cancelamento do TP/SL
- Um clique para fechar a posição de swap atual ou um clique para vender os pontos atuais.

O `Batch Tools` A seção no fundo do painel direito pode ajudá-lo a limpar rapidamente o risco em várias contas, mas sempre verificar as contas atualmente selecionadas novamente antes de executar.

Antes de qualquer ação, confira a conta atual e marque o mercado mais um tempo para evitar operar na conta errada.

## Primeiro exercício manual recomendado

Use o testnet para completar uma sequência mínima primeiro:

1. Leia os balanços.
2. Apenas um mínimo de ordem de mercado.
3. Confirmem que a posição aparece.
4. Faça um par TP / SL.
5. Em seguida, execute uma ação de fechamento ou limpeza.

Após a conclusão desta sequência, continuaremos [A e a automação](ai-automation.md).

Se você quiser automatizar essas ações, vá para [APE (Advanced Appendix) – Acesso à](../reference/api.md).
