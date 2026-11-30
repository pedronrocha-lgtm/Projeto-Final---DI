# EcoVida – Projeto Final de Desenvolvimento de Interfaces

Site de dicas simples para economizar água e energia e reduzir o lixo. Feito só com HTML, CSS e JavaScript puros, sem frameworks e sem instalar nada.

## Visão geral
O EcoVida é um site de página única que reúne dicas curtas de sustentabilidade em três categorias: **água**, **energia** e **lixo**. A ideia é mostrar que pequenas atitudes do dia a dia, como fechar a torneira ao escovar os dentes ou tirar aparelhos da tomada, somam um grande impacto.

O visitante pode pesquisar dicas, filtrar por categoria, favoritar as que mais gostou, trocar o tema (claro, escuro ou alto contraste), ajustar o tamanho da letra, entrar com uma conta de demonstração e enviar uma mensagem pelo formulário de contato.

O site foi criado como projeto final da disciplina de Desenvolvimento de Interfaces. Por isso, o foco foi aplicar na prática a acessibilidade (WCAG), a usabilidade (heurísticas de Nielsen) e o uso consciente das cores.

## Tecnologias usadas
O projeto usa só as três tecnologias básicas da web, sem frameworks e sem instalar nada. Cada uma tem um papel:
- **HTML** é o esqueleto. Define o que existe na página: títulos, textos, botões, formulários e imagens.
- **CSS** é a aparência. Define cores, tamanhos, espaçamentos, o layout em grade dos cartões e os temas.
- **JavaScript** é o comportamento. Faz a página reagir ao usuário: trocar o tema, passar os slides, filtrar as dicas, validar formulários e guardar as escolhas.
- **localStorage** é um espaço do próprio navegador onde o site guarda o tema, o tamanho da fonte, os favoritos e o login de demonstração. Os dados ficam só no computador do visitante.

Escolhi não usar frameworks (como Bootstrap ou React) para o projeto ficar leve (cerca de 14 KB de código, sem contar as fotos), fácil de entender linha por linha e simples de publicar no GitHub Pages.

## Arquivos do projeto
- `index.html`: estrutura e conteúdo da página
- `style.css`: cores (paleta), layout e temas claro, escuro e alto contraste
- `script.js`: acessibilidade, carrossel, abas de pesquisa, login e formulário
- `energia.jpg`, `agua.jpg`, `lixo.jpg`: as fotos do carrossel
- `README.md`: este documento

## Como abrir no computador
1. Coloque todos os arquivos (4 de texto e 3 fotos) na mesma pasta.
2. Dê dois cliques em `index.html`. Ele abre no navegador.

## Como publicar no GitHub (sem comandos)
1. Entre em github.com e faça login (ou crie uma conta gratuita).
2. Clique em **New repository**. Em *Repository name* escreva `ecovida`, marque **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file**.
4. Arraste todos os arquivos (4 de texto e 3 fotos) para a janela e clique em **Commit changes**.
5. Vá em **Settings > Pages**. Em *Branch*, escolha `main` e a pasta `/ (root)` e clique em **Save**.
6. Espere cerca de 1 a 2 minutos. O link do site aparece no topo da página Pages: `https://SEU-USUARIO.github.io/ecovida/`.
7. Para mostrar as versões do projeto, faça mudanças pelo botão do lápis (Edit) em cada arquivo e clique em **Commit changes** a cada etapa. Cada commit vira uma versão no histórico (**History**).

## Construção passo a passo
1. **Planejamento:** defini o tema (sustentabilidade no dia a dia), o público (qualquer pessoa) e os requisitos: cartões, abas de pesquisa, contato com formulário, carrossel, imagens, cartões explicativos, modo claro e escuro, rodapé, login e acessibilidade.
2. **Paleta de cores:** escolhi verde (natureza), azul-petróleo (confiança) e laranja queimado (destaque). Declarei tudo como variáveis CSS no topo de `style.css` e conferi o contraste de cada par de cores pelo cálculo do WCAG.
3. **HTML semântico:** usei `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`, `dialog` e `label` em todos os campos. Isso ajuda leitores de tela e SEO.
4. **CSS:** usei CSS Grid (`auto-fit`) para os cartões ficarem responsivos sem media queries, botões com no mínimo 44 px de altura e foco visível em tudo.
5. **Temas:** as cores ficam em variáveis. O JavaScript troca o atributo `data-theme` ou `data-contrast` no `<html>` e as variáveis mudam sozinhas. A escolha fica salva no `localStorage`.
6. **Carrossel:** três slides com fotos (`<img>` com texto alternativo e `object-fit: cover` para terem a mesma altura), botões Anterior e Próximo, contador, navegação pelas setas do teclado e `aria-live`. Não avança sozinho, evitando problemas de acessibilidade com movimento automático.
7. **Dicas:** as dicas ficam em uma lista no JavaScript. As abas filtram por categoria, a caixa de pesquisa filtra por texto e o botão Favoritar guarda os favoritos no navegador.
8. **Login e contato:** os dois validam os campos no navegador. São simulados: nenhuma informação é enviada a um servidor.
9. **Testes:** testei só com teclado (Tab, Enter, setas), com zoom de 200%, no celular e nos três temas, e conferi os contrastes.

## Como personalizar
- **Cores:** edite as 3 primeiras linhas de `style.css`.
- **Dicas:** edite a lista `T` em `script.js`.
- **Textos e slides:** edite `index.html`.
- **Fotos do carrossel:** troque os arquivos `energia.jpg`, `agua.jpg` e `lixo.jpg` por outros com o mesmo nome (ou mude o `src` e o `alt` no `index.html`).
- **Formulário de verdade:** crie um formulário grátis em formspree.io e use o endereço dele no atributo `action` do `<form>`.

## Limitações
O login e o formulário de contato são demonstrações sem servidor. Para uso real, seria preciso um back-end.

## Atualizações
- **Cadastro de conta:** a janela Entrar tem o link "Não tem uma conta? Cadastre-se", que abre uma janela de cadastro com nome, e-mail, senha e confirmação de senha. A conta é simulada: guardamos só o nome e o e-mail no navegador, e a senha não é salva.
- **Página inicial maior:** a abertura ganhou um texto mais completo e novas seções, "Sobre o projeto" e "Quem somos?", que apresentam o EcoVida como um projeto ecológico digital.
- **Janelas e botões maiores:** as janelas de entrar e cadastrar ficaram mais altas e largas, com campos e botões maiores, e o cabeçalho ganhou o botão "Cadastrar".
- **Efeito ao passar o mouse:** os cartões acendem a borda, ganham brilho e sobem um pouco ao passar o mouse ou receber foco do teclado. O efeito é desligado para quem prefere menos movimento.
