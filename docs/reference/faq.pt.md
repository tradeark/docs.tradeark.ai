# FAQ

> Tradução automática. Consulte o original em inglês antes de negociar. [English](https://docs.tradeark.ai/reference/faq/)

## 1. A página não será aberta. o que eu preciso verificar primeiro?

Verifique se o serviço local está online primeiro:

```bash
curl -fsS http://127.0.0.1:38182/health
```

Se o check-in de saúde falhar, não comece culpando a página frontend. confirme que o processo realmente começou.

## 2. Por que posso abrir a página, mas o balanço não funciona?

Normalmente, você deve verificar essas categorias primeiro:

- O ambiente de conta é errado, por exemplo, uma chave ao vivo foi configurada com `testnet=true`.
- Os dados de testes de spot e swap não são os mesmos.
- A chave de API não tem permissões suficientes.
- A exigência `passphrase` Não foi preenchido.

## 3. Por que é o Windows Em vez de um ZIP?

A atual primária Windows O artífice é o ZIP portátil: `tradeark_windows_portable.zip`Seus benefícios são simplicidade, não dependência administrativa e comportamento de extração direta, que se encaixa bem com um navegador local.

Se você quiser atualizar as instruções, vá diretamente para [Atualização e manutenção](../guides/update-maintenance.md).

## 4. Onde o Windows Depois do Startup?

Por default, ele abre:

```text
http://127.0.0.1:38182/
```

## 5. Por que o testnet funciona, mas o comércio ao vivo falha?

Porque muitos intercâmbios separam testnet e ambientes vivos completamente: hospedadores, permissões, chaves e sistemas de conta são todos diferentes.

## 6. Como as pessoas podem acessar a página em Linux O servidor?

Duas condições devem ser verdadeiras:

1. TradeArk Já está ouvindo e correndo normalmente.
2. O firewall ou grupo de segurança permite o portão `38182`.

Então, acesse com:

```text
http://<server-ip>:38182/
```

## 7. GitHub Pages pode executar o site inteiro diretamente?

Não. as páginas do GitHub só podem hospedar um site de documentação estática. não pode executar o backend deste projeto e não pode substituir o executor local.

## 8. Depois de separar o site docs e o site principal, onde fazer download de links ao vivo?

A divisão recomendada é:

- O GitHub Páginas hospeda a documentação.
- Instalar scripts, ZIPs, DMGs e Linux Os binários permanecem na área de download principal [Avaliação / #Install](https://tradeark.ai/#install) Ou em GitHub.
- Os docs apenas referem-se a URLs oficiais de download.

## 9. Por que o meu TP / SL não funcionou como esperado?

Veja estes primeiro:

- A posição já existe.
- Se você está atualmente em teste.
- Se o ambiente de câmbio atual suporta esse modo TP / SL.
- O lado e o preço do trigger são razoáveis.

Em fluxos de trabalho da testnet, as limitações do lado de câmbio são geralmente mais confiáveis do que o estado do botão UI.

## 10. Devo aprender a negociação manual primeiro ou automatização primeiro?

Manual primeiro, depois de automação. ao mínimo, completar este fluxo uma vez terminado: ler os balanços -> Abra uma posição -> Verificação de posições -> Apresentação do TP/SL> Apenas depois disso você deve permitir que a AI execute automaticamente.
