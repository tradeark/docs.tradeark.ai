# Atualizações e manutenção

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/guides/update-maintenance/)

Este artigo é para usuários que já têm TradeArk O curso se concentra em três questões práticas:

1. Como verificar que o serviço está vivo
2. Como reiniciar ou recuperar
3. Como atualizar para uma versão mais recente

Se você precisar encontrar a entrada de download pública atual novamente, abra o [Site oficial download](https://tradeark.ai/#install).

## O que verificar primeiro na manutenção diária

O ponto final da saúde é sempre o primeiro exame:

```bash
curl -fsS http://127.0.0.1:38182/health
```

Se esse check falhar, não comece com botões de página. confirmar o processo, serviço e portão primeiro.

## Ações de manutenção comuns

### Verifique o status

```bash
tradeark service status
```

### Repita o serviço

```bash
tradeark service restart
```

### Desinstalar o serviço

```bash
tradeark service uninstall
```

Se você não estiver usando o modo de serviço e está executando o programa diretamente no antecedente, a manutenção geralmente significa:

1. Parar o velho processo
2. Comece o programa novamente
3. Verificar `/health` Mais uma vez

## Windows Método de atualização

A atual primária Windows O Artifício é [tradeark_windows_portable.Zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

O PowerShell A instalação de assistentes no projeto atual será:

1. Baixe o ZIP mais recente
2. Extrair no diretório de alvos
3. Compre arquivos existentes com `-Force`

Assim, o mais seguro Windows A atualização é uma dessas:

### Método 1: Baixe o ZIP mais recente e reescreva o velho diretório

E os passos:

1. Pare de correr atualmente `TradeArk.exe`
2. Descarregue o novo [tradeark_windows_portable.Zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip)
3. Extrair e escrever o velho diretório
4. Correndo `Start TradeArk.cmd` Mais uma vez

### Método 2: execute o script de ajuda de novo

```powershell
Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
```

Se você só quer parar o processo portátil, você pode executar:

```text
Stop TradeArk.cmd
```

## Linux / macOS Método de atualização

O script de instalação re-carrega ou substitui o binário alvo, então o fluxo de atualização mais direto é geralmente para executar o script do instalador novamente. [Site oficial download](https://tradeark.ai/#install):

```bash
curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
```

Depois disso, confirme:

```bash
tradeark service status
curl -fsS http://127.0.0.1:38182/health
```

## O que ver após cada atualização

Após cada atualização, faça pelo menos estas 5 verificações:

1. Se o `/health` Ainda funciona
2. Se a UI abre
3. Se a lista de contas ainda está presente
4. Se os balanços e as posições ainda podem ser lidos
5. Se a rede de teste pode completar um pedido mínimo e uma ação de limpeza

## Estratégias de Manutenção Comum

### Usuários normais

- Windows• Sobre-escrever com o ZIP mais recente
- Linux / macOS• Reprodução do script
- Após uma atualização, priorize a validação apenas pela leitura
