# Checklist de segurança — portfólio de Caio Cabral

**Data:** 2 de dezembro de 2026.  
**Escopo:** código atual deste repositório, arquivos destinados à publicação, interações no navegador e verificações pontuais de leitura na hospedagem.  
**Site:** https://caio-cabral-portfolio.workspace-de-7698.chatgpt.site

## Resultado

Não foi identificada falha crítica no código autoral dentro do escopo revisado. Foi corrigido um problema de validação de IDs que podia causar erro no manipulador de projetos. Também foram acrescentadas uma política de referência `no-referrer` e restrições parciais de conteúdo compatíveis com o modelo de hospedagem.

Isso não equivale a certificação de segurança ou teste de intrusão completo. Há controles de hospedagem não confirmados, descritos abaixo. A revisão não abrange as aplicações externas apresentadas como projetos, suas APIs, bancos, contas ou infraestrutura AWS.

## Checklist

| Estado | Item | Evidência / resultado |
| --- | --- | --- |
| Verificado | Acesso privado | A configuração do Site contém apenas o proprietário, sem grupos ou visitantes externos. Uma leitura HTTPS sem autenticação recebeu `401` e a página de login; a leitura autorizada recebeu `200` com o portfólio. |
| Verificado | HTTPS | A página e o JavaScript publicados responderam por HTTPS, com validação TLS padrão ativa. Isso não confirma HSTS, todas as versões de protocolo ou a configuração completa do provedor. |
| Verificado | Texto digitado na busca | O termo é comparado a um catálogo local e exibido com `textContent`. Um teste com `<img src=x onerror=alert(1)>` permaneceu texto visível, sem criar elemento de imagem. O campo limita a entrada a 100 caracteres. |
| Corrigido | IDs de projetos | `openProject` exige uma string e uma propriedade própria do catálogo antes de ler o projeto. Nove entradas inválidas, incluindo `__proto__`, `constructor` e objetos, retornaram sem erros ou escritas no DOM em regressão local. O projeto válido continuou abrindo. |
| Verificado | Conteúdo dinâmico | Detalhes, tecnologias, explicações e logs usam `createElement`/`textContent`. Os dois usos de `innerHTML` montam estruturas fixas, sem incorporar busca, parâmetros de URL ou dados remotos. |
| Verificado | Execução de código | O código autoral não contém `eval`, `new Function`, temporizadores com código em string ou criação dinâmica de scripts. A simulação do laboratório não executa comandos nem acessa a AWS. |
| Verificado | Links externos | Destinos fixos em HTTPS no GitHub. Todos os links de nova aba incluem `noopener noreferrer`, inclusive os criados por JavaScript. Nenhum termo digitado define um destino. |
| Verificado | Dados e persistência do portfólio | Não foram encontradas operações de envio de dados, cookies, local/session storage, IndexedDB ou service workers no código autoral. Menções a `localStorage` descrevem o projeto externo TechAssist. A hospedagem pode usar cookies e scripts próprios para autenticação e proteção. |
| Verificado | Recursos autorais | Scripts, estilos, fontes e favicon locais; nenhum pacote JavaScript de terceiros, CDN ou analytics incorporado pelo portfólio. Os arquivos de fonte mantêm a licença original. |
| Verificado | Segredos nos arquivos atuais | A varredura do código/configuração atual não encontrou assinaturas de chaves, tokens, chaves privadas, credenciais atribuídas, matrícula, IP da infraestrutura anterior ou e-mail pessoal. Não foi feita perícia completa do histórico Git ou dos binários das fontes. |
| Aplicado | Privacidade de navegação | `<meta name="referrer" content="no-referrer">` no início do documento. |
| Aplicado, parcial | Política de conteúdo | Bloqueia atributos de evento inline, objetos embutidos, envio de formulários e alteração da URL base; restringe estilos e fontes à própria origem. Não é uma CSP estrita para execução de scripts. |
| Fora do aplicativo | Formulários, uploads, banco e API | O portfólio não implementa essas funcionalidades nem uma autenticação própria. A autenticação da publicação pertence à plataforma. |
| Pendente na hospedagem | Cabeçalhos HTTP adicionais | Não foram observados CSP por cabeçalho, HSTS, `X-Content-Type-Options`, `X-Frame-Options` ou `Permissions-Policy` nas respostas autenticadas consultadas durante a revisão. O suporte a configuração desses cabeçalhos no modo estático atual não foi confirmado. |

## Política aplicada e limite de compatibilidade

A CSP no início de `dist/index.html` é:

```text
base-uri 'none'; object-src 'none'; form-action 'none'; script-src-attr 'none'; style-src 'self'; style-src-attr 'none'; font-src 'self'
```

As alturas das barras ilustrativas foram movidas de atributos `style` para regras CSS. As animações usam alterações diretas de propriedades CSS, compatíveis com essa política.

Na resposta publicada foi observado um bootstrap inline adicional, inserido pela hospedagem, com a estrutura de detecção JavaScript da Cloudflare. Uma política estática com `script-src 'self'` bloquearia scripts inline desse tipo. A documentação da Cloudflare orienta usar nonces por cabeçalho HTTP e informa que nonces definidos por `<meta>` não são suportados por JavaScript Detections.

Por isso, a política entregue não restringe elementos `<script>`, frames ou conexões e não deve ser apresentada como bloqueio completo de scripts não autorizados ou de comunicações externas. O código autoral continua sem scripts remotos ou chamadas de rede. O reforço completo depende de uma integração documentada da hospedagem com nonces gerados para cada resposta e cabeçalhos HTTP adequados.

`frame-ancestors` não funciona em uma CSP definida por `<meta>`. A prevenção de incorporação do site em frames de outros sites, assim como HSTS e `nosniff`, continua sendo um ponto de configuração da hospedagem. Não foi criado um arquivo `_headers`, pois seu processamento por este publicador não está documentado no contrato disponível.

## Verificações de funcionamento

Foram conferidos o visual azul no desktop, em largura de 320 px e de 768 px; a abertura da busca no celular fecha o menu e mantém o conteúdo dentro da largura disponível. A busca, a navegação para detalhes, o laboratório com falha e recuperação e o mapa de conhecimentos continuaram funcionando após o reforço. Não foram observados erros do código autoral nem violações de CSP nos testes locais efetuados.

Também foram verificados a sintaxe JavaScript, os arquivos locais referenciados, os links de nova aba, as alturas das oito barras e a ausência de estilos/eventos inline no HTML autoral. Os testes de layout temporários não fazem parte da publicação.

## Limites e próximos cuidados

- Esta revisão é pontual, sobre os arquivos atuais. Não garante ausência de vulnerabilidades desconhecidas.
- O resultado não certifica os projetos TramaSul, TechAssist ou TratamentoDados, nem os serviços para os quais os links apontam.
- Não foram auditados o controle interno de contas, WAF, configuração dos cookies de autenticação, disponibilidade, DNS, histórico completo de segredos, protocolos TLS ou infraestrutura do provedor.
- Se forem adicionados formulário, upload, API, login próprio ou banco, será necessária uma revisão específica de validação, autorização, abuso e proteção de dados.
- Antes de tornar a publicação pública, a permissão deve ser alterada explicitamente pelo proprietário e os controles de hospedagem devem ser reavaliados. O acesso atual permanece privado.

## Referências técnicas

- MDN — CSP e limites do elemento meta: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
- MDN — `frame-ancestors`: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
- MDN — `style-src-attr` e alterações diretas de propriedades CSS: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/style-src-attr
- OWASP — HTTP Security Response Headers: https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html
- Cloudflare — JavaScript Detections e CSP: https://developers.cloudflare.com/cloudflare-challenges/challenge-types/javascript-detections/
