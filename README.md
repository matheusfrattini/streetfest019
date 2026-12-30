# streetfest019
Projeto desenvolvido para o Street Fest 019. Site institucional

## Rodando

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
```

```bash
npm run build:pages   # export estático para o GitHub Pages (basePath /streetfest019)
```

Stack: Next.js 14 (App Router) + TypeScript. O estilo vive em `app/globals.css`,
com os tokens de cor no `:root`; os textos e listas ficam nos módulos tipados
em `data/`.

Rotas: `/` (hero, galeria e as 10 linguagens em `#frentes`), `/quem-somos`
(`#equipe`), `/eventos` (mapa e agenda), `/tag` e `/contato`. Eventos são
cadastrados à mão em `data/eventos.ts`.

## Configuração futura do formulário de contato

O formulário prepara o texto para WhatsApp, mas a pessoa deve abrir o aplicativo e confirmar o envio. A gravação na planilha só funciona depois da configuração abaixo; sem ela, o site informa que a planilha ainda não está disponível.

1. Com a conta Google da equipe, crie uma planilha e uma aba `Contatos`. Adicione os cabeçalhos `Data`, `Nome`, `E-mail`, `Telefone` e `Mensagem`.
2. Crie um projeto no Apps Script e copie o conteúdo de `integracoes/contato-apps-script.gs` para ele. Nas propriedades do script, defina `SHEET_ID` com o ID da planilha e, se usar outro nome de aba, `SHEET_TAB` com esse nome.
3. Implante uma versão como aplicativo da Web, executando como a conta que tem acesso à planilha e com acesso adequado para receber requisições do site público. Anote a URL `/exec` da implantação. Antes de colocar dados reais, teste no navegador se a implantação permite a requisição entre origens e retorna `{"ok":true}`; a configuração de acesso e a política da conta Google podem impedir o recebimento ou a leitura da resposta.
4. Defina `NEXT_PUBLIC_CONTATO_SCRIPT_URL` com essa URL no ambiente de build e gere novamente o site com `npm run build:pages`. A URL é pública no navegador: não coloque senhas, tokens ou outros segredos nela.
5. Envie um teste controlado e confirme a linha na aba. Se o navegador não conseguir confirmar a resposta, o site mostrará uma falha e continuará oferecendo o WhatsApp. Antes de tentar de novo, confira a planilha: pode haver uma linha já gravada apesar da falha de rede.

O aplicativo da Web acessível ao público pode receber envios automatizados. Defina controle de abuso, retenção e acesso à planilha antes de ativá-lo; não trate a URL como segredo. O endereço de e-mail da equipe ainda precisa ser informado e configurado na página de contato.
