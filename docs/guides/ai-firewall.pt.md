# Firewall de IA

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/guides/ai-firewall/)

TradeArk inclui um firewall de risco local para OpenClaw, Codex, Claude CodeSeu objetivo é simples: permitir que a IA use a superfície de negociação local sem dar à IA credenciais de câmbio cru ilimitados.

## Comece em modo simples (de desenvolvimento)

Novos usuários começam em modo simples. Use o modo de interrupção na parte superior direita para abrir o editor completo. seu navegador lembra sua escolha. Se a versão instalada ainda abre o editor original, vá para a seção seguinte.

1. Escolha **Defina proteção** e escolha uma conta de negociação. tente uma conta demo primeiro. para uma configuração existente, selecione **Gestão de Proteção**.
2. Possui pelo menos uma opção **Definição de Proteção**.
    - **Limites de negociação** Pode ser aplicado ao **A assistência escolhida**, **Todas as ordens de conta**Quando ambos são selecionados, os pedidos de IA devem atender a ambos os conjuntos de limites. acesso à IA começa como leitura-somente. contas selecionadas juntos compartilham as novas permissões e quotas da IA. Limites conta cobrem manual, IA, bot e cópias pedidos enviados através TradeArk.
    - **Monitoramento de riscos** Suporte a várias regras. Escolha uma condição, duração e resposta para cada. Regras padrão apenas para alertas. Configura um canal de notificação para alertas externas.
3. Escolha **Previsão** Para revisar as contas e adições propostas. Preview não envia pedidos. Confirmar quaisquer ações e contas ao vivo separadamente antes de permitir proteção.

**Proteção** Mostra uma carta por conta com suas permissões de IA, verificações de encomendas e regras de monitoramento. **Gestão de Proteção** Adicionar acesso à IA, adicionar regras ou abrir o editor completo. alterações em permissões de IA compartilhadas afetam cada conta ligada. **Ver a atividade** mostra apenas a atividade da conta e aprovações pendentes.

Se você tiver acesso, selecione **Conecte a** Para verificar que o assistente está usando o cliente, envie uma consulta de leitura sob essa identidade e verifique o nome e tempo do cliente no log da atividade. TradeArk.

## Encontre os controles de firewall no Studio

Escolha **Firewall de IA** Na parte superior. Use a navegação esquerda em telas largas ou deslize através das tabelas em telas menores. Selecione um cliente ou monitor para ver sua política no centro e atividade na direita.

| Tab | Tarefa |
| --- | --- |
| Visão geral | Verifique clientes ativados, monitorize saúde, solicitações e blocos em 24 horas, aprovações pendentes e atividades recentes |
| Proteção | Gerenciar a proteção por conta de negociação, iniciar ou revisar a atividade da conta |
| Acesso IA | Escolha **+** Adicionar um cliente e limitar suas contas e ações |
| Proteção em tempo real | Configura o guardas de conta para seguir a AI ou usar seu próprio modo. **+** Escolha uma conta e intervalo de pesquisa |
| Ações | Veja quais ações uma regra pode desencadear |
| Registro de auditoria | Verificar pedidos por cliente |
| Blocos e Resposta | Revisão de pedidos bloqueados e ações de acompanhamento |

!!! warning "Check the active mode"
    No desenvolvimento da construção, **Simples** e **Avançado** A configuração só é alterada.O controle abaixo da navegação coloca o modo de firewall.A revisão geral indica quando a história de auditoria disponível limita as estatísticas.

    No desenvolvimento, o modo avançado oferece três opções. **Observe** A política de jogos, **Força** blocos de violação e **Desativado** interrompe tanto as políticas de AI quanto o monitoramento da conta.O switch preserva os congeladores existentes e não muda a conta entre a demonstração e o vivo.Os monitores de contas independentemente configurados reactivam seu próprio modo quando reativado.

    Mudanças de modo salvo automaticamente após qualquer confirmação solicitada. Salva a regra pendente editado primeiro. Em versões mais antigas, habilite o firewall, selecione **Avaliação ( Bloquear** e clique **Seguir as configurações de firewall**Verifique primeiro uma conta demo.

## Desenvolvimento de proteções

!!! warning "Version and scope"
    Essas funcionalidades exigem o cliente e serviço atualizados. publicar este guia não atualiza a sua instalação. salvar e recarregar as suas configurações em uma conta de demonstração primeiro.

- **Modo**O monitor herda o modo global, a menos que você o excedam. Observe registros sem cancelar pedidos, fechar posições ou congelar contas. TradeArk por clientes de API, AI, copiar e bots. ordens enviadas diretamente para um intercâmbio estão fora deste portal.
- **Orçamento**. Defina limites nocionais diárias, limitações de elevada e duplicadas, redução de modo exclusivo ou um requisito de frescura. limites diários usam UTC e estimados nocionais na apresentação. solicitações rejeitadas ou temporadas podem consumir capacidade.
- **Falta de dados e faltas**Drawdown usa o pico registado da equidade estimada, calculado a partir de USD, USDT e balanças USDC mais derivados não realizados P&L. Depósitos e retiradas afetam esta estimativa. dados perdidos interrompem condições sustentáveis.
- **Aprovação e alcance**. Aprova-se dentro de cinco minutos. o próximo monitor passa novamente as condições. reiniciar os pontos pendentes de aprovação. um fechamento de posição única requer um símbolo e lado indiscutível. um fechamento de conta pode afetar cada posição de troca. Verificar fracassos parciais e temporadas no intercâmbio antes de retorno.
- **Proteção necessária**Um preço de deslocação não estabelece cobertura TP/SL. Uma regra de proteção obrigatório bloqueia as swaps quando a interface de pedido não pode verificar a proteção necessária.

## O que o Firewall protege

O firewall se situa entre um cliente de IA e troca ações escritas como:

- Colocar uma ordem
- Cancelar uma ordem
- Cancelar todos os pedidos
- Posições fechadas
- Mudança de margem ou de modo

As leituras normais, como balanças, posições, história, símbolos e dados de mercado podem permanecer na mesma máquina local como antes.

## As duas camadas

TradeArk Use duas camadas em vez de uma:

### 1. Pre-trade Política

Antes de uma solicitação escrita ser enviada ao intercâmbio, TradeArk Você pode avaliar:

- que salvam as contas do cliente AI é permitido tocar
- Quais rotas são permitidas
- Quais símbolos ou tipos de mercado são permitidos
- Levante do telhado
- Quantidade max ou nocional
- Diário ou limite de taxa

Se a solicitação for fora de alcance, ela é bloqueada localmente antes que o intercâmbio a ver.

### 2. Post-trade de vigilância

Depois de existir uma exposição, uma segunda camada local pode manter o controle dos balanços, comandos abertos e posições.

- Alerta para um alerta
- Cancelar pedidos abertos
- Exposição de swap
- Congelar o cliente
- Conheça a conta afetada

Isso significa que a parede de fogo não é apenas sobre bloquear pedidos maus na frente. também pode reagir quando um fluxo de trabalho anteriormente aceito começa a virar para território inseguro.

## Tipo de fluxo

Se você quiser conectar uma ferramenta local de IA externa, a ordem de rollout mais segura é:

1. Crie um cliente chamado AI no UI local.
2. Conecte-o apenas com as contas salvas que o fluxo de trabalho deve usar.
3. Mantenha o alcance estreito no início.
4. Defina limites de elevada, quantidade, nocional e frequência antes de permitir o trabalho.
5. Gerar as instruções prontas para o cliente ou a partir da interface.
6. Comece com o comportamento de leitura ou testnet primeiro.
7. Permite rotas reais apenas após a rota completa ser validada.

## O que os operadores devem verificar

Antes de confiar em um fluxo de trabalho AI com escritores ao vivo, confirme:

- A conta-alvo é a única
- O tipo de mercado e o alcance do símbolo são corretos
- As permissões de troca correspondem ao fluxo de trabalho pretendido
- Os pedidos manuais já conseguem no mesmo ambiente
- O comportamento TP/SL foi verificado nessa configuração exata
- As ações do Watchdog são compreendidas antes da primeira corrida ao vivo

## Fronteiras importantes

O firewall melhora o controle, mas não substitui o julgamento do operador.

- Não se transforma uma estratégia ruim em uma boa.
- Não fixa uma conta de câmbio com permissões muito amplas.
- Não remove a necessidade de validação da rede.
- Não deve ser tratado como permissão para escapar de rolos de pequeno tamanho.

## Guia Prática

- Preferindo `account_id` e salvar contas locais em vez de enviar chaves crus em cada solicitação.
- Use um cliente chamado AI por fluxo de trabalho, bot ou operador em vez de compartilhar um token em tudo.
- Rotar ou revogar o cliente rapidamente quando um fluxo de trabalho muda a propriedade ou o propósito.
- Se um fluxo de trabalho só precisa de análise, mantenha-o apenas lido e não expor rotas escritas em nada.

## Onde continuar

- Para o modelo de fornecedor, continue com [O Centro Modelo](ai-model-center.md).
- Para os recursos do gráfico, continue [A análise de Bottom-Right](ai-chart-analysis.md).
- Para detalhes de integração e comportamento de rota, continue com [APE (Advanced Appendix) – Acesso à](../reference/api.md).
