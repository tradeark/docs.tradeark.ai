# Ordem rápida com IA

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/guides/ai-quick-order/)

Este modal é a camada de confirmação entre o resultado da AI e uma real encomenda. seu valor não é para deixar o julgamento para você, mas para pre-encher a direção e referências de preço que a AI já concluiu, então você não precisa escrever tudo novamente.

![AI quick order modal](../assets/ui/en/ai-quick-order-modal.png)

## Onde esta modalidade vem

Quando você receber um cartão de [A análise de Bottom-Right](ai-chart-analysis.md)Clique `Quick Long` ou `Quick Short` No fundo, abre-se esse modelo.

- Se a A é bias, o modal de `Long`.
- Se a pessoa for desempregada, o modelo de `Short`.
- Se você não concorda com a direção da AI, você ainda pode trocar manualmente na parte superior do modal.

## Quais valores são preenchidos automaticamente

Este modal tentará preencher esses valores para você primeiro:

- O atual `symbol` e troca de
- A direção que a.
- A atual defesa.
- Preços de referência TP / SL derivados do apoio e resistência.
- As contas que estão atualmente selecionadas; se nenhuma foi selecionada antes, uma conta disponível é selecionada para você.

No momento em que você vai mudar de `Short` Voltar para `Long`Os valores TP / SL são re-calculados de acordo. não é apenas uma mudança de cor no botão.

## Quais valores você ainda precisa confirmar

A coisa mais fácil de entender é esta: `Quantity` Não é preenchido automaticamente.

Antes de enviar, você ainda precisa confirmar pelo menos estes itens por si mesmo:

- Quanta quantidade deve ser utilizada.
- Se apenas as contas que você deseja ainda são selecionadas.
- Se o leilão corresponde ao mercado atual e às permissões da conta.
- Se as referências TP / SL se encaixam no seu próprio limite de risco.

Se você selecionar várias contas de uma vez, o botão de confirmação não significa “só colocar um pedido”.

## O que acontece depois de você confirmar

Depois de clicar no botão de confirmação, o sistema funciona neste ordem:

1. Ele envia uma ordem de mercado aberta para cada conta selecionada, um por um.
2. Para contas onde o aberto foi bem sucedido, ele espera brevemente e depois envia TP / SL em um passo separado.
3. Ele agrupou o sucesso e os resultados de falha para a modalidade atual.

Isso leva a um fato importante: `open order succeeded` e `TP / SL succeeded` Não é a mesma ação atômica.

Se uma conta for aberta com sucesso, mas o passo posterior TP / SL falhará, o modal irá claramente relatar um sucesso parcial em vez de pretender que todo o processo tenha sido concluído limpo.

## O que você verá durante a apresentação

Uma vez que a apresentação começa, um painel de log em tempo real se expande no lado direito do modal. É útil para identificar exatamente onde o processo está preso:

- Qual conta está atualmente enviando um pedido aberto.
- que já foi aberta com sucesso.
- onde o TP/SL foi ou falhou.
- Se o resultado final foi um sucesso total, fracasso parcial ou fracasso total.

Se tudo for bem sucedido, o UI se interrompe automaticamente para [Posição Tab](positions-tab.md) Se houver um fracasso parcial, o modal permanece aberto para que você possa continuar lendo o log e ajustando a entrada.

## Recomendação de primeira utilização

1. Mantenha apenas uma conta de testes selecionada primeiro.
2. Entre uma pequena quantidade manualmente e confirme que não entendeu mal a unidade ou o lado.
3. Não trate os valores fornecidos pela AI como obrigatórios. verifique-os contra o gráfico primeiro.
4. Após a apresentação, concilia-se imediatamente [Posição Tab](positions-tab.md) e [História Tab](order-history-tab.md).

!!! warning "This is not no-confirmation trading"
    O modal de encomenda rápida da AI só faz o preenchimento mais rápido. não remove a necessidade de confirmar a quantidade, seleção da conta e as suposições de risco por si mesmo.

Próximo, continue com [O bom painel](order-panel.md) ou [Comércio de automóveis com um clique](auto-trade-launcher.md).
