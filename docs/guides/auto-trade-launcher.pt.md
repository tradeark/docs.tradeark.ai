# Iniciar negociação automática

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/guides/auto-trade-launcher/)

`One-Click Auto Trade` É o rápido lançador dentro do menu AI da parte inferior direita da área de gráfico. não é “locar um pedido de mercado para mim agora”. é “crear e iniciar tarefas automaticamente rapidamente para o símbolo atual, tempo atual, e as contas que você selecionou”.

## Como é o diálogo de lançamento

![One-click auto trade launch dialog](../assets/ui/en/auto-trade-launcher.png)

Este diálogo coloca os parâmetros de start-up mais frequentemente usados em uma tela:

- Conta de seleção
- Total capital
- Levante
- Margem de moda
- Regra de monitoramento
- Análise do tempo
- Filtração de símbolos e seleção de multi-símbolos
- Percentagem de capital por símbolo

A linha acima, como `BYBIT / NOTUSDT / 1h`Isso significa que o lançador é herdeiro do intercâmbio, símbolo e tempo que seu gráfico está mostrando atualmente.

## Como é o modo multi-símbolo

![Multi-symbol auto trade setup](../assets/ui/en/auto-trade-launcher-multi-symbol.png)

Se você quiser monitorar mais de um mercado, este diálogo pode se tornar um lançador multi-simbolos diretamente:

- Você pode selecionar até 10 símbolos de uma vez.
- Cada símbolo pode ter seu próprio índice de alocação.
- O `Rebalance` O botão na direita superior pode redistribuir os símbolos atualmente selecionados de forma uniforme.
- Intercâmbio entre `Swap / Spot` Só muda o alcance do filtro. não reescreve silenciosamente as atribuições que já estabeleceu.

## O que esse passo realmente faz

Quando você clicar no botão de início, o sistema cria ou reutiliza tarefas Bot para as contas e símbolos selecionados e os inicia automaticamente.

Isso significa:

- Não se faz análise apenas uma vez e parar.
- Não é só um pedido e uma parada.
- Se você selecionar contas de várias trocas, o sistema as divide em tarefas específicas de câmbio.
- Se um símbolo não for combinado no intercâmbio alvo, ele é excluído em vez de forçar a tarefa errada para ser criada.
- Após um lançamento bem sucedido, o UI abre primeiro o painel de detalhes do Bot para que você possa verificar os logs e parâmetros imediatamente. [Auto Comércio Tab](auto-trade-tab.md) para a gestão contínua.

## Esses parâmetros são os mais

### Contas

Escolha apenas contas de testnet primeiro. Uma vez que muitas contas estão envolvidas, a resolução de problemas torna-se muito mais difícil.

Se você selecionar várias contas ao mesmo tempo, o sistema não as fusiona em uma tarefa vaga.

### Total capital

Isso é mais próximo do “pós-capital total disponível para esta tarefa automática”, não um capo de posição ilimitado por negociação.

Se você selecionar vários símbolos, este capital total é adicionado de acordo com as proporções de alocação abaixo.

### Levante

Este é o depósito padrão escrito na tarefa automática quando criado. não significa que cada pedido futuro pode depender de limites de câmbio ou conta. Se o depósito solicitado for fora do alcance permitido, o resultado final ainda depende da resposta de câmbio.

### Margem de moda

- `Cross` É mais adequado para testes previos porque é mais fácil de raciocinar e menos fragmentado.
- `Isolated` É melhor quando você explicitamente quer separação de risco por posição.

### Regra de monitoramento

- `Fixed interval analysis`Verifique em um momento fixo.
- `Analyze again after flat`Espere até que a posição anterior seja fechada antes de iniciar o próximo ciclo.

Se você ainda está validando o fluxo de trabalho, prefira `Fixed interval analysis` O ritmo é mais fácil de prever.

### Análise do tempo

Isso determina qual prazo a tarefa automática continuará usando após o início. geralmente deve corresponder ao prazo mostrado no gráfico quando você o lança, a menos que tenha uma razão clara para separá-los.

### Seleção de símbolos e as atribuições

Você pode escolher um ou mais símbolos.Se você escolher vários, não se esqueça de revisar a percentagem dividida para cada símbolo.

Se este é o seu primeiro teste, mantenha apenas um símbolo selecionado em vez de preencher todas as 10 slots imediatamente.

## Onde verificar após o lançamento

![Auto-trade task list](../assets/ui/en/auto-trade-panel.png)

Após um lançamento bem sucedido, o painel de detalhes Bot geralmente aparece primeiro. Este é o seu primeiro lugar para revisar os logs iniciais, parâmetros e tempo de análise seguinte.

Voltar para o fundo [Auto Comércio Tab](auto-trade-tab.md) Verifique três coisas:

- Se a tarefa foi realmente criada.
- Se o Estado atual é `running`, `analyzing`ou `stopped`.
- Se o lucro, a taxa de ganho e o tempo da análise seguinte estão mudando normalmente.

Se você precisar ajustar parâmetros mais detalhados mais tarde, entre as configurações detalhadas para a tarefa correspondente dos botões de ação no lado direito da lista de tarefas.

## Recomendação de primeira utilização

1. Escolha apenas uma conta de testes.
2. Escolha apenas um símbolo.
3. Use capital mínimo e elevada relativamente.
4. Deixe-o correr por um tempo e observar o estado de tarefa mais história.
5. Só depois disso você deve aumentar gradualmente o número de símbolos e o tamanho do capital.

!!! warning "Do not treat it as one-click managed trading"
    O valor deste botão é que acelera a tarefa startup. não remove a necessidade de confirmar permissões de conta, tipo de mercado, leverage, TP / SL ou diferenças específicas do intercâmbio.

Próximo, continue com [Auto Comércio Tab](auto-trade-tab.md) ou [A e a automação](ai-automation.md).
