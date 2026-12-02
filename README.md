# Portfólio de Caio Cabral — projeto para VS Code

Esta é uma cópia editável do portfólio preto e azul, feita com **HTML, CSS e JavaScript**. Os arquivos do site ficam na pasta principal para você encontrá-los facilmente. Não há etapa de build nem dependências JavaScript externas.

## 1. Abrir e editar

1. Extraia o ZIP inteiro.
2. No VS Code, escolha **Arquivo → Abrir Pasta** e selecione a pasta `portfolio-caio-cabral-vscode` que foi extraída.
3. Como alternativa, abra o arquivo `portfolio-caio-cabral.code-workspace` no VS Code. Ele aponta para a pasta do projeto usando um caminho relativo.
4. Na lateral do editor, abra `index.html` para começar a alterar o conteúdo.

O ZIP é a embalagem para download. Depois de extrair, você trabalha normalmente na pasta e nos arquivos.

## 2. Visualizar enquanto edita

É necessário ter **Node.js instalado** para usar o servidor incluído. Use uma versão LTS atual, disponível em https://nodejs.org/.

No terminal do VS Code, aberto na pasta do projeto, execute:

```bash
npm run dev
```

Abra **http://127.0.0.1:5173** no navegador. Salve suas alterações no editor e atualize a página para vê-las. O servidor lê os arquivos atuais a cada requisição; não há atualização automática da aba.

Não é necessário executar `npm install`. O comando usa apenas módulos nativos do Node.js. Para parar o servidor, pressione **Ctrl+C** no terminal.

### Iniciar pelo menu do VS Code

Também há uma tarefa pronta: **Terminal → Executar Tarefa → Iniciar portfólio**. Ela executa o mesmo servidor e mostra o endereço no terminal. A tarefa começa somente quando você a solicita.

### Se a porta estiver ocupada

```bash
npm run dev -- 5174
```

Use o endereço que aparecer no terminal.

### Alternativa com Python 3

Se já usa Python 3, pode servir esta mesma pasta com:

```bash
python3 -m http.server 5173 --bind 127.0.0.1
```

No Windows, com o lançador Python instalado:

```powershell
py -3 -m http.server 5173 --bind 127.0.0.1
```

Use um servidor local para a visualização. A política de conteúdo e o tratamento da origem `file://` pelo navegador podem afetar fontes e estilos ao abrir o HTML diretamente com dois cliques.

## 3. Onde alterar cada parte

| Quero mudar… | Arquivo / localização |
| --- | --- |
| Nome, frase de abertura, apresentação, textos dos cartões e seção sobre | `index.html` |
| Cores gerais, tipografia, espaçamentos e layout responsivo | `styles.css`; as variáveis principais ficam em `:root` |
| Navegação, barra de leitura e integração dos controles | `ux.css` e `app.js` |
| Textos completos que aparecem ao abrir um projeto | Objeto `projects` em `app.js` |
| Links dos cartões, perfil e rodapé | `index.html`; os detalhes dos projetos também possuem links em `app.js` |
| Busca por projetos e seções | `command-palette.js` e `command-palette.css` |
| Demonstração do deploy | `deploy-lab.js` e `deploy-lab.css` |
| Tecnologias e projetos relacionados | `skill-map.js` e `skill-map.css` |
| Escultura animada da abertura | `hero-art.js` |
| Ícone da aba do navegador | `assets/favicon.svg` |
| Fontes | `assets/fonts/`; mantenha o arquivo de licença ao redistribuí-las |

### Exemplo: alterar o azul principal

No começo de `styles.css`, procure `:root`. A variável `--accent` define o azul principal:

```css
--accent: #6bb7ff;
```

Os componentes de busca, laboratório e conhecimentos também têm cores em seus próprios arquivos CSS. Para uma troca completa de paleta, revise esses arquivos e a paleta do canvas em `hero-art.js`.

### Exemplo: editar um projeto

O cartão resumido está em `index.html`. O conteúdo do painel de detalhes está no objeto `projects` de `app.js`. Se alterar o nome, as tecnologias ou adicionar um novo projeto, atualize também o catálogo da busca e as referências do mapa de conhecimentos para manter as informações consistentes.

## 4. Publicar suas alterações

As edições no seu computador ficam nesta cópia local. Para atualizar um site online, será necessário publicar os arquivos na hospedagem escolhida.

Para uma hospedagem estática, os arquivos utilizados pelo navegador são `index.html`, os arquivos `.css` e `.js` da pasta principal e a pasta `assets/`. Os arquivos do editor, este guia e `dev-server.mjs` servem ao desenvolvimento local. Não é preciso publicar o servidor local.

Se mudar o endereço do site, atualize `canonical` e `og:url` em `index.html`. O controle de acesso e os cabeçalhos da publicação são configurados na hospedagem; não são fornecidos pela cópia estática.

## 5. Documentação e cuidados ao editar

O registro da revisão anterior está em `docs/REVISAO-DE-SEGURANCA.md`. Ele descreve o estado e a hospedagem revisados naquele momento; as referências antigas a `dist/` correspondem, neste pacote, aos arquivos da pasta principal. Mudanças de código ou de publicação exigem nova avaliação conforme o que for alterado.

Os controles de acessibilidade, a preferência por redução de movimento e a política de conteúdo fazem parte do código. Ao alterar componentes, confira os estados de teclado, as larguras menores e as mensagens de erro do navegador.

## Referências

- Abrir pastas e workspaces no VS Code: https://code.visualstudio.com/docs/editing/workspaces/workspaces
- Tarefas do VS Code: https://code.visualstudio.com/docs/debugtest/tasks
- Node.js: https://nodejs.org/
# portifolio
