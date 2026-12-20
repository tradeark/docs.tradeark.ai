# Primeiro acesso

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/getting-started/first-run/)

O objetivo deste capítulo não é colocar um pedido imediatamente. é confirmar que o serviço local, página, API, contas e conectividade de testnet todos funcionam primeiro.

## 1. Verifique a saúde

=== "PowerShell"

    ```powershell
    Invoke-WebRequest http://127.0.0.1:38182/health -UseBasicParsing
    ```

=== "Bash"

    ```bash
    curl -fsS http://127.0.0.1:38182/health
    ```

O resultado esperado é JSON Isso inclui `status: ok`.

## 2. Abre a UI

Abra o URL em um navegador:

```text
http://127.0.0.1:38182/
```

No âmbito do projeto, o caminho `/` É o ponto de entrada principal do comércio UI. `/health` É usado para verificação de disponibilidade.

## 3. Verifique qual modo de execução você está usando

Os dois modos comuns são:

- Windows Pacote portátil: começa com `Start TradeArk.cmd`.
- Instalação baseada: gerenciado através de comandos de serviço locais.

## 4. Faça uma primeira verificação de leitura

Antes de negociar, verifique três categorias de dados apenas leitura primeiro:

1. Se os balanços podem ser lidos.
2. Postagens podem ser lidas.
3. Se a história de encomenda ou a história de posição pode ser devolvida.

A razão é simples: se as permissões de conta, configurações de testnet, tipo de câmbio ou formatação de símbolo são erradas, APIs de leitura geralmente exponham o problema antes do que a colocação de ordem faz.

## 5. Redes de acesso remoto

Se você quiser acessar o UI de outro dispositivo:

- Ativado LinuxPermite o porto `38182`.
- Em servidores de nuvem, verifique o grupo de segurança e a firewall do sistema.
- Ativado Windows Desktop, o acesso ao navegador local é ainda a opção padrão e mais simples.

Exemplo de acesso remoto URL:

```text
http://<server-ip>:38182/
```

## 6. Comando de serviço comum

Em configurações baseadas no instalador, os comandos comuns são geralmente:

```bash
tradeark service status
tradeark service restart
tradeark service uninstall
```

Se o mandamento não for em PAH, Linux e macOS Os usuários podem precisar chamar o executável diretamente do directorio de instalação sob seu ambiente de utilizador.

## 7. Primeira sequência recomendada

!!! tip "Safe order of operations"
    1. Confirmando que `/health` trabalhos .
    2. Então, abra o UI.
    3. Adicione uma conta de teste primeiro.
    4. Verifique primeiro a APIs.
    5. Em seguida, coloque uma ordem mínima de teste.
    6. Só mudar para a negociação ao vivo depois disso.

Próximo, continue com [Adicionar contas](../guides/add-account.md).
