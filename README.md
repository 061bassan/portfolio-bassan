# Portfólio Bassan

Meu site de portfólio. Sou Rafael Bassan, desenvolvedor de software full stack em Brasília, e aqui mostro as plataformas internas, automações com IA e landing pages que construí, cada uma com estudo de caso, diagrama de arquitetura e as decisões técnicas que tomei.

Feito com **Next.js 16 (App Router)**, **React 19**, **TypeScript** e **Tailwind CSS v4**. Não usa biblioteca de animação nem de componentes: tudo o que se move é CSS, e o JavaScript no navegador fica restrito ao que realmente precisa de interação (menu, janelas de estudo de caso, copiar e-mail).

## Sumário

1. [Destaques](#destaques)
2. [Stack](#stack)
3. [Como rodar](#como-rodar)
4. [Estrutura de pastas](#estrutura-de-pastas)
5. [Conteúdo: onde mexer em cada coisa](#conteúdo-onde-mexer-em-cada-coisa)
6. [Idiomas](#idiomas)
7. [Visual e animações](#visual-e-animações)
8. [Desempenho](#desempenho)
9. [Acessibilidade](#acessibilidade)
10. [Segurança](#segurança)
11. [SEO](#seo)
12. [Testes](#testes)
13. [Imagens dos projetos](#imagens-dos-projetos)
14. [Publicar](#publicar)
15. [Regras de escrita do conteúdo](#regras-de-escrita-do-conteúdo)

## Destaques

* **100% estático.** As duas versões da página (`/pt` e `/en`) são geradas no build. Não há servidor rodando código a cada visita, nem banco, nem variável de ambiente.
* **Estudos de caso em janela nativa.** Cada projeto abre num `<dialog>` do próprio navegador, com foco preso dentro dele, fechamento por Esc ou clique fora e devolução do foco ao botão de origem. O código da janela só é baixado quando o navegador fica ocioso, então a página inicial carrega mais leve.
* **Diagramas de arquitetura em SVG**, desenhados em código, com pontos de fluxo animados que mostram o caminho dos dados.
* **Fundo animado discreto:** uma grade que sobe devagar e duas manchas de luz, só com `transform` (barato para a placa de vídeo). No desktop, um brilho dourado acompanha o cursor e some quando ele passa por cima de texto, para não atrapalhar a leitura.
* **Toque manual na medida certa:** a palavra "manual" do título tem um sublinhado de caneta que se desenha sozinho, e uma nota à margem aponta o primeiro projeto.
* **Sem dados de cliente.** Nenhum nome de cliente aparece no texto. Telas de sistemas internos são ilustrações com dados fictícios, sempre com a etiqueta "dados fictícios".
* **Bateria de testes própria** que abre o site num navegador real em 10 tamanhos de tela e confere layout, interação, acessibilidade, SEO e cabeçalhos de segurança.

## Stack

* **Framework:** Next.js 16.4 com App Router, `cacheComponents` e prefetch parcial ligados.
* **Interface:** React 19.3, TypeScript 5, Tailwind CSS v4 (via `@tailwindcss/turbopack`).
* **Ícones:** `lucide-react` para ícones de interface e um sprite SVG próprio (`public/icons/stack.svg`) para as marcas das tecnologias.
* **Fontes:** Inter (texto), JetBrains Mono (rótulos e números) e Shantell Sans (só na palavra manuscrita), todas servidas pelo próprio site via `next/font`, sem chamar o Google Fonts no navegador.
* **Testes:** `playwright-core` (navegador real) e `axe-core` (acessibilidade).

## Como rodar

Requisitos: Node.js 20 ou mais novo e npm.

```bash
npm install
npm run dev        # servidor de desenvolvimento em http://localhost:3000 (abre em /pt)
npm run build      # build de produção; também confere os tipos do TypeScript
npm run start      # serve o build de produção
npm run test:site  # bateria de testes (veja a seção Testes)
```

A raiz `/` redireciona para `/pt`. A versão em inglês fica em `/en`.

## Estrutura de pastas

```
src/
  app/
    [locale]/
      layout.tsx           fontes, metadados, fundo animado e scripts inline (revelar ao rolar, brilho do cursor)
      page.tsx             monta a página: menu, topo, sobre, projetos, experiência, habilidades, contato, rodapé
      not-found.tsx        página 404
      opengraph-image.jpg  imagem de prévia de link (1200x630)
    globals.css            cores, tipografia, fundo animado, animações e regras de movimento reduzido
    icon.svg               favicon
    robots.ts, sitemap.ts  arquivos de SEO gerados no build
  components/              um arquivo por seção ou peça de interface
  content/                 todo o texto do site, em português e inglês
  lib/
    i18n.ts                idiomas suportados e tipos de texto traduzido
    localize-project.ts    resolve um projeto para o idioma atual
public/
  projects/<id>/           capas e telas de cada projeto (WebP)
  icons/stack.svg          sprite com os ícones das tecnologias
scripts/
  testes/site.mjs          bateria de testes no navegador
  imagens/                 scripts que geraram capas, galerias e a imagem de prévia
next.config.ts             cabeçalhos de segurança, cache dos arquivos estáticos e redirecionamento da raiz
```

Componentes principais:

* `nav.tsx`: menu fixo no topo. Menu completo a partir de 1024 px; abaixo disso, botão que abre o menu de celular (fecha com Esc, ao escolher um item ou se a tela crescer).
* `hero.tsx` e `recent-work.tsx`: título com a palavra manuscrita, chamadas para projetos e contato, e o painel de trabalhos recentes.
* `about.tsx`: texto do Sobre, quatro fatos com números e os quatro princípios de trabalho, cada um com um exemplo real e link para o estudo de caso.
* `projects.tsx` e `project-card.tsx`: grade de projetos. É um componente de servidor; só o botão de abrir estudo de caso é interativo.
* `case-study-host.tsx` e `case-study-dialog.tsx`: carregamento sob demanda e a janela do estudo de caso.
* `diagrams.tsx`: os diagramas de arquitetura.
* `experience.tsx`, `skills.tsx`, `contact.tsx`, `footer.tsx`: demais seções.

## Conteúdo: onde mexer em cada coisa

Todo o texto fica em `src/content/`. Para trocar um texto, não é preciso abrir nenhum componente.

* **`profile.ts`:** nome, frase de disponibilidade, título, subtítulo, parágrafos do Sobre, os quatro fatos (`proofs`), os princípios, e-mail e redes, textos de SEO e a URL do site (`siteUrl`).
* **`projects.ts`:** os projetos. Cada um tem `facts` (etiquetas com números), `caseStudy` (problema, o que foi construído, decisões e resultado), `diagram` (qual diagrama usar), `gallery` (telas) e, nos projetos públicos, `code` (um trecho real do repositório).
* **`experience.ts`:** linha do tempo profissional e formação. Um marcador `[CONFIRMAR ...]` no texto aparece destacado na tela até ser removido, para não esquecer nada pendente.
* **`skills.ts`:** grupos de habilidades e o id do ícone de cada uma no sprite.
* **`ui.ts`:** rótulos de interface (menu, botões, títulos de seção, rodapé).

Regras dos projetos:

* Projeto privado usa `kind: "private"` e ganha o selo "Código privado" com a nota de confidencialidade. Se o site do cliente estiver no ar, `links: { site, site2 }` adiciona o selo "No ar" e troca a nota para "telas do site publicado".
* Projeto público usa `kind: "public"` com `links: { repo, demo, landing }`. Apague um campo para esconder o botão correspondente.
* `featured: true` deixa o card largo no topo da grade.

## Idiomas

Cada texto é um objeto `{ pt: "...", en: "..." }`, tipado como `Localized` em `src/lib/i18n.ts`. Se faltar a tradução de um texto, o TypeScript acusa no build. O botão PT/EN no menu leva para a mesma página no outro idioma, e o `<html lang>` muda junto (`pt-BR` ou `en`).

## Visual e animações

* **Tema escuro único.** As cores e a tipografia ficam no topo de `src/app/globals.css`, em `:root`. O dourado é a cor de destaque.
* **Fundo animado** (`.ambient` no fim do `globals.css`): grade subindo, duas manchas de luz e o brilho que segue o cursor. Tudo anda por `transform`, que não força o navegador a redesenhar a página. Enquanto uma janela de estudo de caso está aberta, o fundo pausa.
* **Revelar ao rolar:** elementos com a classe `.reveal` surgem com um fade curto (250 ms) quando entram na tela. Quem ativa é um IntersectionObserver inline no `layout.tsx`, que roda antes do React carregar; por isso não há "pulo" depois da hidratação. O topo da página aparece na hora, sem animação.
* **Movimento reduzido:** se o sistema pede menos movimento (`prefers-reduced-motion`), o fundo fica parado, o brilho do cursor não aparece e os elementos surgem sem animação.
* **Sem JavaScript:** o conteúdo inteiro continua visível e legível.

## Desempenho

Medido com Lighthouse no build de produção:

* **Desktop:** desempenho 99; acessibilidade, boas práticas e SEO 100.
* **Celular:** desempenho entre 88 e 90; acessibilidade, boas práticas e SEO 100.

O que mais pesou para chegar nisso:

* Só a fonte principal (Inter) é pré-carregada. As outras duas carregam depois, sem disputar banda com o conteúdo do topo.
* A janela de estudo de caso é carregada com `next/dynamic` e pré-buscada quando o navegador fica ocioso, usando a mesma função de import, para o arquivo não ser baixado duas vezes.
* Nenhum `backdrop-filter` (desfoque) sobre o fundo animado: ele obrigaria o navegador a redesenhar a área a cada quadro.
* A pausa do fundo durante a janela aberta marca só o próprio elemento `.ambient`, e não a `<html>`, para não recalcular o estilo da página inteira.
* Imagens em WebP com `width` e `height` declarados (sem pulo de layout), `loading="lazy"` abaixo da dobra e cache de um dia para `/projects` e `/icons`.
* Grade de projetos como componente de servidor: o conteúdo dos estudos de caso só vai para o navegador junto com o código da janela.

## Acessibilidade

* Link "Pular para o conteúdo" logo no início.
* Foco visível em todos os elementos interativos ao navegar com Tab.
* Janela de estudo de caso com foco preso, Esc para fechar, foco devolvido ao botão de origem e área de rolagem acessível pelo teclado.
* Alvos de toque com pelo menos 24 px de altura no celular.
* Contraste conferido pelo axe; zero violações na página e na janela aberta.
* Ícones decorativos com `aria-hidden`; seções com `aria-labelledby` apontando para os títulos.

## Segurança

O site não tem formulário, login, banco nem API: não há dado de visitante para vazar. Mesmo assim, `next.config.ts` envia estes cabeçalhos em todas as respostas:

* **Content-Security-Policy:** só carrega script, estilo, imagem e fonte do próprio domínio; bloqueia `object`, `<base>` de fora e envio de formulário para outro site; proíbe que o site seja aberto dentro de um quadro (`frame-ancestors 'none'`); em produção, força HTTPS (`upgrade-insecure-requests`). Os scripts inline são permitidos porque o site é estático e um nonce exigiria renderizar cada visita no servidor.
* **Strict-Transport-Security:** dois anos, com subdomínios e `preload`.
* **X-Content-Type-Options:** `nosniff`.
* **X-Frame-Options:** `DENY`.
* **Referrer-Policy:** `strict-origin-when-cross-origin`.
* **Permissions-Policy:** câmera, microfone, localização e `browsing-topics` desligados.
* O cabeçalho `X-Powered-By` foi removido.

Além disso: todos os links externos abrem com `rel="noreferrer"`, não há chave nem segredo no código, e `npm audit` não aponta vulnerabilidades.

## SEO

* Título, descrição, canonical e versões alternativas por idioma (`hreflang`) em cada página.
* OpenGraph e Twitter Card com a imagem `opengraph-image.jpg`.
* `robots.txt` e `sitemap.xml` gerados a partir de `siteUrl` em `src/content/profile.ts`.
* HTML semântico: um único `h1`, seções com títulos em ordem.

## Testes

A bateria fica em `scripts/testes/site.mjs`. Ela abre o site num Chromium de verdade e faz mais de 300 verificações:

* **Responsividade:** 10 larguras de tela (320, 375, 390, 414, 768, 820, 1024 deitado, 1280, 1440 e 1920 px), em português e inglês. Em cada uma procura rolagem lateral, elementos saindo da tela, texto cortado e alvos de toque pequenos, e tira uma captura da página inteira.
* **Funcionamento:** links do menu (inclusive o de celular), as sete janelas de estudo de caso (abrir, foco, Esc, clique fora, devolução do foco), botões dos princípios e dos trabalhos recentes, copiar e-mail e troca de idioma.
* **Teclado:** foco visível em tudo o que recebe Tab.
* **Acessibilidade:** axe na página e com a janela aberta.
* **Preferências:** movimento reduzido e navegação sem JavaScript.
* **Rotas e SEO:** redirecionamento da raiz, página 404, `robots.txt`, `sitemap.xml`, metadados e cabeçalhos de segurança.
* **Links externos:** confere se cada um responde.

Como rodar:

```bash
npm run build
npm run start              # deixe rodando num terminal
npm run test:site          # em outro terminal; testa http://localhost:3000
```

Para testar outro endereço, passe a URL direto para o script:

```bash
node scripts/testes/site.mjs http://localhost:3200
```

O script precisa de um Chromium. Rode `npx playwright-core install chromium` uma vez ou defina a variável `CHROME_PATH` com o caminho de um Chrome já instalado. As capturas ficam em `test-results/`, pasta ignorada pelo git. O comando termina com código de erro se alguma verificação falhar, então serve também para CI.

## Imagens dos projetos

Ficam em `public/projects/<id>/`: `cover.webp` (capa, 1600x1000), `thumb.webp` (miniatura) e as telas da galeria, listadas no campo `gallery` de `projects.ts`.

* **Sites no ar** (landing pages, site de advocacia, painel financeiro): capturas reais, montadas em molduras de navegador e celular.
* **Sistemas internos** (assistente com IA, plataforma de crédito rural, mapa de inadimplência, calendário): ilustrações feitas em HTML com dados fictícios. O mapa usa a malha oficial de municípios do IBGE.

Os scripts que geraram essas imagens estão em `scripts/imagens/`:

* `shot.mjs` e `sections.mjs`: capturas de páginas publicadas.
* `gen.mjs`: monta capas e galerias (molduras, ilustrações, mapa).
* `og.mjs`: gera a imagem de prévia de link.

Eles rodam fora das dependências do projeto, numa pasta com `playwright-core`, `sharp` e `d3-geo` instalados, e leem as capturas brutas de uma pasta `../live`. O navegador vem de `CHROME_PATH`.

Os ícones das tecnologias estão em `public/icons/stack.svg`, um sprite com os ícones de marca (simple-icons) e alguns próprios. A seção de habilidades usa `<use href="/icons/stack.svg#id">`, assim o HTML não repete o desenho de cada ícone.

## Publicar

O projeto está pronto para a Vercel e não precisa de configuração:

1. Em [vercel.com/new](https://vercel.com/new), importe este repositório.
2. Depois do primeiro deploy, confira se `siteUrl` em `src/content/profile.ts` é a URL final, para canonical, OpenGraph e sitemap apontarem certo.

Qualquer hospedagem que rode `next start` também serve.

## Regras de escrita do conteúdo

* Nenhum nome de cliente, URL interna, chave ou dado real no texto do site.
* Só fatos e números que dá para comprovar.
* Frases curtas, fatos antes de adjetivos, sem travessão.
* Todo rótulo começa com letra maiúscula.

## Licença

O código está aberto para consulta e estudo. Os textos, as imagens e a identidade visual são meus; não reutilize sem autorização.
