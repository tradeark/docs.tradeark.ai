# Adicionar contas

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/guides/add-account/)

Esta página concentra-se apenas em uma coisa: como conectar uma conta através do UI e confirmar que pode ler balanças, ler posições e passar um teste de conexão.

![Account center](../assets/ui/en/account-modal.png)

## Onde entrar esse fluxo

1. Abre a UI local.
2. Clique em `Accounts` O botão na área superior.
3. Na janela de gestão da conta, clique `Add Account`.

Se você quiser uma explicação de campo por campo dos botões e formular nessa janela, leia [Centro de Conta](account-center.md) Primeiro de tudo.

Se este é o seu primeiro teste, adicionar apenas uma conta de testnet é suficiente.

## Intercâmbio e diferenças de campo

| Corretora | Requerido `passphrase` | Notas |
| --- | --- | --- |
| OKX | Sim | É melhor validar a conectividade em negociação simulada primeiro |
| Binance | Não | Spot e futures testnet são sistemas separados |
| Bybit | Não | Demo / testnet é suportado |
| Bitget | Sim | As contas da UTA são as melhores no momento |
| Gate.io | Não | Os balanços de spot e swap podem se comportar como se fossem partilhados por uma piscina |

## Recomendações antes de criar chaves API

- Não permita a retirada.
- Apenas as permissões mínimas de negociação necessárias.
- Preferir testnet ou ambientes de demonstração para a primeira conexão.
- Se um intercâmbio usa credenciais de teste diferentes para spot e swap, não os misture.

## Adicionar uma conta à UI

Fluxo recomendado:

1. Entre no local.
2. Clique `Accounts` Na parte superior.
3. Clique `Add Account` Na modalidade.
4. Escolha o intercâmbio.
5. Fila em `API Key` e `Secret Key`.
6. Para `OKX` ou `Bitget`Também preencha `Passphrase`.
7. Escolha se a conta é ao vivo ou testnet.
8. Depois de poupar, execute primeiro um teste de conexão.

## O que verificar imediatamente após adicioná-lo

Não faça uma encomenda imediatamente após a poupança. verifique estas três coisas primeiro:

1. Se a etiqueta da conta está exibindo corretamente ao vivo ou testnet.
2. Se a página de balanço pode ler dados.
3. Seja a posição, o histórico de encomenda ou a história da posição podem retornar dados.

Se todos os três forem normais, proceda ao comércio manual.

## Batch testando todas as contas

A janela conta fornece uma `Test All` A ação, que é útil nestas situações:

- Você apenas importou contas de várias trocas.
- Não sei quais são os testes e quais estão vivos.
- Você atualizou uma chave API e quer rever tudo juntos.

Antes de fazer um teste, certifique-se de que as permissões da API dessas contas são corretas.

## Como fazer testes em frente ao vivo

Nos termos das convenções de projeto:

- Contas marcadas como `testnet` Primeiro, deve ser utilizado para a validação e prática.
- Contas marcadas como `live` Só deve ser usado depois de ter confirmado o fluxo de trabalho.

!!! warning "Do not assume one credential set covers every environment"
    Alguns trocam a rede de testes dividida, a rede de testes de intercâmbio e o acesso ao API em sistemas de credenciais separados. Sempre que uma API de leitura relata um erro de permissão, verifique se o ambiente e a chave realmente coincidem antes de assumir que o produto é errado.

## Checklist após adicionar uma conta

Depois de adicionar uma conta, complete pelo menos estas três verificações:

1. Leia os balanços.
2. Leia as posições.
3. Leia a história da ordem ou a história da posição.

Depois de todos os três, continue [Manual de negociação](manual-trading.md).

Se você precisar de acesso scriptado a contas salvas, vá para [APE (Advanced Appendix) – Acesso à](../reference/api.md).
