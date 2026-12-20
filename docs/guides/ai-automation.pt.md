# IA e automação

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/guides/ai-automation/)

TradeArk Não é apenas uma página de negociação manual. também fornece uma superfície de execução local para fluxos de trabalho e tarefas automatizadas.

![AI model management window](../assets/ui/en/ai-settings.png)

Se você planeja deixar uma ferramenta local externa enviar ações, leia [Firewall de risco de IA](ai-firewall.md) A janela do modelo explica como conectar os provedores de inteligência artificial; a página da firewall explica como restringir o que cada cliente de inteligência artificial é permitido fazer depois que o modelo começa a fazer pedidos.

## Dois modos de uso

### 1. A análise com confirmação humana

Este método é adequado para novos usuários:

- A AI analisa o mercado e gera sugestões.
- Você inspeciona o lado, a quantidade, a leverage e TP / SL na UI.
- Você confirma manualmente a execução final.

### 2. Avaliação de robôs automatizados

Este modo é adequado para usuários que já tiveram contas, configurações de mercado e controlos de risco:

- Configure um provedor AI primeiro.
- Deixe o UI local ou scripts chamar o fluxo de análise.
- Use tarefas de bot para monitorar o mercado em um cronograma e executar a lógica estratégica.

## As duas primeiras coisas a fazer no UI

Se você usar principalmente a AI através da interface, comece com estes dois passos:

1. Clique em Top `AI` Clique no botão e entre na janela de gerenciamento.
2. Testar a conectividade do modelo primeiro, depois decidir se fazer o modelo padrão.

Se você quiser uma introdução de campo para campo nessa janela, vá diretamente para [O Centro Modelo](ai-model-center.md).

A análise de inteligência artificial e o auto-trade só são significativos depois que a conexão do modelo está funcionando.

## O que a janela de gerenciamento do modelo AI pode fazer

Na janela mostrada na imagem, as funções mais comuns são:

- Confira os modelos que estão atualmente configurados.
- Adicione um novo modelo.
- Defina o modelo padrão.
- Testes de conectividade para um modelo específico.
- Modificar a URL da base API, chave API, nome do modelo e instruções de sistema.
- Salve as mudanças.

## Artigos de configuração comuns para botes automatizados

Com base no UI atual, tarefas automatizadas geralmente giram em torno desses itens:

- Troca e Conta
- Um ou mais símbolos
- Frequência de TIME / TRIGGER
- tamanho capital
- Maneiras e Margem
- TP / SL estratégia
- Tempo de frio, limites de risco e limitações de direção

Os bots multi-símbolos geralmente podem definir uma relação de alocação individual para cada símbolo em vez de forçar uma divisão igual.

## A entrada no espaço do mapa

Além do topo `AI` O botão, a área do gráfico também contém entradas rápidas relacionadas à IA no canto inferior direito.

- Lançamento rápido do símbolo atual.
- Executar vários modelos no mesmo mercado para comparação.
- A automação de entrada flui diretamente do gráfico.

Se você quiser ver o que cada botão, estado de carregamento e resultado do cartão parece, vá diretamente para [A análise de Bottom-Right](ai-chart-analysis.md).

Se você já tem um resultado de AI e quer ver o que aparece após clicar no cartão de resultados, quais valores são preenchidos automaticamente e o que acontece depois da confirmação, vá diretamente para [Acessão rápida](ai-quick-order.md).

Se você quiser o fluxo de trabalho completo para o gráfico `One-Click Auto Trade` Bolo, vá diretamente para [Comércio de automóveis com um clique](auto-trade-launcher.md).

Para uso diário, as tarefas automáticas são principalmente revisadas e gerenciadas a partir do fundo [Auto Comércio Tab](auto-trade-tab.md).

Se você ainda é novo no produto, trata-se da AI como uma camada de observação adicional primeiro, não como algo que deve decidir tudo para você.

## Fatos que você precisa confirmar antes da automação

!!! warning "Do not skip this step"
    Antes de permitir a automação, você deve verificar manualmente:

    1. As permissões de conta são corretas.
    2. O caminho de teste é correto.
    3. O símbolo e o tipo de mercado são corretos.
    4. As ordens manuais podem ser bem sucedidas.
    5. TP / SL realmente funciona em seu ambiente de troca alvo.

## A ordem de rollout

1. Modo de leitura: começa apenas com a leitura dos dados do mercado.
2. Modo de sugestão AI: deixe que a AI sugere, mas não envia pedidos automaticamente.
3. Automatismo em pequena escala na rede de teste: execute Bots apenas na rede de teste.
4. Pequeno rolamento ao vivo: começa com o tamanho mínimo de capital.
5. O símbolo de escala e o capital só depois da estabilidade é provado.

## Conselhos de automação

- Em modo de capital fixo, o tratamento `positionSize` como o capital total da estratégia, não como um tamanho de comércio único infinito.
- Qualquer painel de estatísticas é apenas uma referência. real enchimento e realizado PnL deve sempre ser confirmada contra respostas de troca e história.
- Quando os mercados se movem violentamente, priorizar os logs de automação cruzada contra a história da encomenda.

## Limitações quando conectar ferramentas de IA externas

Se você conectar TradeArk Para OpenClaw, Claude Code, Codex, ou qualquer outro fluxo de trabalho local, tenha em mente este limite:

- Prefira armazenar credenciais dentro do executor local.
- Quando possível, use `account_id` Em vez de enviar chaves crus em cada pedido.
- Comece com permissões de leitura no lado da IA e expande o acesso a escrever gradualmente.

Para o fluxo completo de criação de clientes nomeados, estabelecer alcance da conta, definir limites pré-trade e entender ações do guarda, continue com [Firewall de risco de IA](ai-firewall.md).

Só quando você precisa de uma integração de inteligência artificial ou um fluxo de trabalho externo, você deve revisar [APE (Advanced Appendix) – Acesso à](../reference/api.md).
