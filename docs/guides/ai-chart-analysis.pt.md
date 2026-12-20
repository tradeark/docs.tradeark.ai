# Análise de IA

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/guides/ai-chart-analysis/)

Este grupo de botões é o ponto de entrada mais rápido dentro da área do gráfico. É projetado para o fluxo de trabalho “ver primeiro o símbolo atual, depois imediatamente pedir um modelo para uma avaliação técnica”, em vez de desviar através do diálogo das configurações superiores.

## Como a entrada parece

![Bottom-right AI menu](../assets/ui/en/ai-fab-panel.png)

Este grupo de entrada tem três camadas de uso:

- Clique em um único cartão de modelo para analisar o símbolo atual com apenas um modelo.
- Clique `Analyze with All Models` Compare vários modelos em um mesmo mercado.
- Clique `One-Click Auto Trade` Para entrar no lançador de tarefas automaticamente.

!!! tip "Two trigger styles"
    A pequena direita `AI` O botão pode desencadear a análise padrão diretamente. o seu passeio expande o menu completo, que é melhor quando você quer escolher um modelo explicitamente ou automatizar.

## O que acontece depois da análise

![AI analysis in progress](../assets/ui/en/ai-analysis-loading-glm-5-1.png)

Após o início da análise, a área do gráfico entra em um estado de espera.

- O botão AI da direita inferior muda para um estado de carga.
- Um visual de estilo de escaneamento no gráfico.
- O símbolo atual e o tempo permanecem inalterados, e o resultado é adicionado para o gráfico atual quando ele retorna.

Este passo pode levar alguns segundos ou muito mais, dependendo do fornecedor de modelo, condições da rede e comprimento atual. não continue clicando em vários modelos durante o carregamento, ou torna-se difícil dizer qual pedido produziu o resultado final.

## Como ler o cartão de resultado

![AI analysis result card](../assets/ui/en/ai-analysis-result-card.png)

Após a análise, um cartão de resultado aparece no lado esquerdo do gráfico.

- `Primary model`Quais modelos foram utilizados para a produção final?
- `Bullish / Bearish / Neutral`A decisão da direção do AI.
- `Strength`Uma referência numérica para o quão forte é essa visão.
- `Pattern`Uma etiqueta estrutural, como continuidade, retorno ou consolidação.
- `Summary`Uma conclusão comprimida e leitura humana com base no contexto multi-tempo e indicador.
- `Support / Resistance`As principais áreas de preço que vale a pena ver.

## O que o botão de baixo na placa significa

O `Quick Long` ou `Quick Short` O botão no fundo da carta de resultado não perca a confirmação e envia um pedido imediatamente.

Ele abre o [Acessão rápida](ai-quick-order.md) e pre-completos

- A direção proposta por
- A atual defesa
- TP / SL valores de referência resultantes do apoio e resistência
- As contas atualmente selecionadas, ou uma conta padrão se nenhuma foi selecionada antes

Mas um detalhe importante permanece: `Quantity` Não está preenchido automaticamente. você ainda precisa revisar e inserir por conta própria.

Em outras palavras, este passo é mais próximo de “utilizar a saída AI para preencher o formulário mais rápido”. Se a ordem é realmente enviada ainda está decidido dentro da modalidade de pedido.

## Uma ordem de uso mais segura

1. Confirme que o tipo de câmbio, símbolo e tempo são corretos.
2. Execute um modelo em que você confia primeiro e veja se a direção e o resumo fazem sentido.
3. Então, você decide se clicar `Analyze with All Models` para o cross-check.
4. Só se o resultado corresponde amplamente à sua própria leitura de gráficos, você deve avançar para a rápida ordem ou fluxo de auto-trade.

## Quando você não deve segui-lo diretamente

- Você não confirmou se a conta atual é uma conta de testnet.
- Ainda não completou com sucesso uma ordem manual.
- Você só olhou para a conclusão da IA e não revisou a estrutura do gráfico e as tabas de história.

Próximo, vá para [Acessão rápida](ai-quick-order.md), [Comércio de automóveis com um clique](auto-trade-launcher.md)ou [Manual de negociação](manual-trading.md).
