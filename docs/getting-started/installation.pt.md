# Instalação

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/getting-started/installation/)

Este capítulo explica como instalar TradeArk em sua máquina ou servidor local, e como confirmar que o pacote, método de início e URL de acesso corresponde ao comportamento do produto atual.

Se você quiser escolher um lugar para o atual Windows O ZIP, macOS DMG, ou instalar o script primeiro, abre a [Site oficial download](https://tradeark.ai/#install).

## Antes de instalar

- Prepare testnet ou credenciais de papel primeiro. não comece com uma conta ao vivo no dia um.
- Se você está em WindowsA opção mais fácil é o pacote ZIP portátil.
- Se você está em Linux ou macOSA opção mais fácil é o script de instalar uma linha.

## Métodos de instalação da plataforma

=== "Windows"

    O pacote recomendado é [tradeark_windows_portable.Zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

    E os passos:

    1. Download e extração [tradeark_windows_portable.Zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).
    2. Abra o folheto extraído.
    3. Correndo `Start TradeArk.cmd`.
    4. O programa vai tentar começar `TradeArk.exe` no fundo e, em seguida, abra o navegador local.

    Acesso de URL:

    ```text
    http://127.0.0.1:38182/
    ```

    Se você preferir um script-based `%LOCALAPPDATA%`Usando o:

    ```powershell
    Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
    powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
    ```

    O Windows O pacote portátil atualmente funciona no espaço do usuário, não requer privilégios de administrador e não cria automaticamente uma entrada auto-start a nível do sistema.

=== "macOS"

    Os atuais arquivos de libertação primária são geralmente:

    ```text
    tradeark-macos-arm64.dmg
    tradeark-macos-amd64.dmg
    ```

    Escolha o matching macOS Download do [Site oficial download](https://tradeark.ai/#install).

    Para usuários de desktop, o fluxo recomendado é:

    1. Descarregar o `.dmg` Isso corresponde à sua arquitetura de CPU.
    2. Entre na app `/Applications`.
    3. Abra o navegador do ícone da barra de menu após o primeiro lançamento.
    4. Use ações de menu como reiniciar o serviço ou instalar o serviço quando necessário.

    Se você precisar de uma linha de comando ou instalação inesperada:

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

=== "Linux"

    O atual recomendado Linux O método é o instalar de linha:

    Você também pode começar com o [Site oficial download](https://tradeark.ai/#install) Use a mesma entrada de instalação.

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

    O instalador tentará:

    1. Descarregue o executável correto para a arquitetura atual.
    2. Instale-o em um sistema ou diretório de usuários.
    3. Configuração do serviço local.
    4. Faça o serviço iniciar automaticamente no ambiente de usuário atual.

    Após a instalação, o URL local ainda é:

    ```text
    http://127.0.0.1:38182/
    ```

## A primeira coisa a fazer após a instalação

Não faça um pedido imediatamente após a instalação. começa com estes controlos:

1. aberta `http://127.0.0.1:38182/` Certifique-se de que a página carrega.
2. Chamando `GET /health` Para confirmar que o serviço está online.
3. Use apenas contas de testnet para verificar uma leitura e uma leitura.
4. Depois, continue com [Primeiro acesso](first-run.md) e [Adicionar contas](../guides/add-account.md).
