import type { Localized } from "@/lib/i18n";

export type ProjectKind = "private" | "public";

export interface Decision {
  title: Localized;
  text: Localized;
}

export interface Project {
  /** Identificador único; também nomeia a pasta public/projects/<id>/ */
  id: string;
  year: string;
  kind: ProjectKind;
  /** Cliente descrito de forma genérica (sem nome). */
  client: Localized;
  title: Localized;
  summary: Localized;
  tags: string[];
  /** Capa do card (1600x1000, webp). */
  image: string;
  /** Telas extras mostradas no estudo de caso. */
  gallery?: { src: string; alt: Localized }[];
  /** Destaque: card largo no topo da lista. */
  featured?: boolean;
  /** Remova um campo para esconder o botão. `site` = página do cliente no ar. */
  links?: { repo?: string; demo?: string; landing?: string; site?: string; site2?: string };
  /** Fatos curtos e verificáveis, mostrados como etiquetas no card e no estudo de caso. */
  facts: Localized<string[]>;
  caseStudy: {
    problem: Localized;
    solution: Localized;
    decisions: Decision[];
    result: Localized;
  };
  /** Diagrama de arquitetura (ver src/components/diagrams.tsx). */
  diagram?: "layers" | "platform" | "pipeline" | "automation" | "funnel";
  /** Trecho real de código, só para projeto público. */
  code?: { file: string; url: string; lines: string };
}

/**
 * Lista de projetos, na ordem em que aparecem no site.
 * Regra da casa: nenhum nome de cliente, URL interna, chave ou dado real.
 */
export const projects: Project[] = [
  {
    id: "plataforma-credito-rural",
    year: "2026",
    kind: "private",
    featured: true,
    client: { pt: "operadora de crédito rural", en: "rural credit operator" },
    title: {
      pt: "Plataforma interna de operação",
      en: "Internal operations platform",
    },
    summary: {
      pt: "Um login para tudo que o time usa no dia: calendário de vencimentos, mapa comercial, inadimplência rural, checklist por cliente e administração.",
      en: "One login for everything the team uses daily: due-date calendar, sales map, rural default analysis, per-client checklist and admin.",
    },
    tags: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL", "RLS", "Edge Functions", "Playwright"],
    image: "/projects/plataforma-credito-rural/cover.webp",
    facts: {
      pt: ["184 commits", "77 migrations, 72 com rollback", "RLS em 100% das tabelas", "10 Edge Functions"],
      en: ["184 commits", "77 migrations, 72 with rollback", "RLS on 100% of tables", "10 Edge Functions"],
    },
    caseStudy: {
      problem: {
        pt: "A operação vivia em planilhas soltas. Saber o que vence hoje ou o que falta de um cliente exigia abrir vários arquivos, sem controle de acesso nem registro de quem mudou o quê.",
        en: "Operations lived in scattered spreadsheets. Knowing what's due today or what a client is missing meant opening several files, with no access control and no record of who changed what.",
      },
      solution: {
        pt: "Uma plataforma em React com módulos independentes: calendário alimentado por integração, mapa comercial, inadimplência rural com dados públicos, checklist por cliente e área administrativa com importação revisável e trilha de auditoria. Só entra quem tem e-mail da empresa, conferido no banco.",
        en: "A React platform with independent modules: an integration-fed calendar, sales map, rural default analysis from public data, per-client checklist and an admin area with reviewable imports and an audit trail. Only company e-mails get in, checked in the database.",
      },
      decisions: [
        {
          title: { pt: "Permissão no banco, não na tela", en: "Permissions in the database, not the screen" },
          text: {
            pt: "Toda tabela nasce com Row Level Security. A tela só esconde o que a pessoa não pode usar; se alguém chamar a API direto, o Postgres recusa do mesmo jeito.",
            en: "Every table starts with Row Level Security. The screen only hides what the user can't use; if someone calls the API directly, Postgres refuses just the same.",
          },
        },
        {
          title: { pt: "Toda migration com o passo de volta", en: "Every migration with its undo step" },
          text: {
            pt: "72 das 77 mudanças de esquema têm o script de reversão escrito junto. Quando uma importação deu errado em produção, voltei a versão anterior em minutos.",
            en: "72 of the 77 schema changes ship with their reversal script. When a data import went wrong in production, I rolled back in minutes.",
          },
        },
        {
          title: { pt: "Dado de cliente fora do repositório", en: "Client data out of the repository" },
          text: {
            pt: "Planilhas e qualquer arquivo com nome de gente ficam numa pasta ignorada pelo Git. O código pode ser revisado sem expor ninguém.",
            en: "Spreadsheets and any file with people's names live in a Git-ignored folder. The code can be reviewed without exposing anybody.",
          },
        },
      ],
      result: {
        pt: "Uma fonte única para o dia a dia, com permissão no banco e histórico de alterações. 184 commits, 32 arquivos de teste que rodam sem rede e auditoria visual automática no desktop e no celular.",
        en: "A single source for daily work, with database-level permissions and a change history. 184 commits, 32 test files that run offline and an automatic visual audit on desktop and mobile.",
      },
    },
    diagram: "platform",
  },
  {
    id: "landing-pages-arquitetura",
    year: "2026",
    kind: "private",
    featured: true,
    client: { pt: "escritório de arquitetura, com consultoria de marketing", en: "architecture studio, with a marketing consultancy" },
    title: {
      pt: "Landing pages de captação para tráfego pago",
      en: "Lead-capture landing pages for paid traffic",
    },
    summary: {
      pt: "Duas páginas para um escritório de arquitetura anunciar para escolas e igrejas, feitas com a consultoria de marketing e o gestor de tráfego. Quiz que leva as respostas para o WhatsApp e conversão medida no Google Ads e na Meta.",
      en: "Two pages for an architecture studio to advertise to schools and churches, built with the marketing consultancy and the traffic manager. A quiz that carries the answers into WhatsApp, with conversions tracked in Google Ads and Meta.",
    },
    tags: ["Next.js", "TypeScript", "Tailwind v4", "Google Ads", "Meta Pixel", "d3-geo", "Vercel", "SEO"],
    image: "/projects/landing-pages-arquitetura/cover.webp",
    gallery: [
      { src: "/projects/landing-pages-arquitetura/quiz.webp", alt: { pt: "Quiz de três perguntas cujas respostas seguem para todos os botões de WhatsApp", en: "Three-question quiz whose answers flow into every WhatsApp button" } },
      { src: "/projects/landing-pages-arquitetura/escolas-projetos.webp", alt: { pt: "Grade de escolas entregues e em andamento, com fotos reais", en: "Grid of delivered and in-progress schools, with real photos" } },
      { src: "/projects/landing-pages-arquitetura/igrejas-momentos.webp", alt: { pt: "Página de igrejas: identidade própria, serifada e fotos em arco", en: "Church page: its own identity, serif type and arched photos" } },
      { src: "/projects/landing-pages-arquitetura/igrejas-projetos.webp", alt: { pt: "Igrejas entregues, com templo em destaque e galeria", en: "Delivered churches, with a featured temple and gallery" } },
      { src: "/projects/landing-pages-arquitetura/celular.webp", alt: { pt: "As duas páginas no celular, de onde vem quase todo o tráfego", en: "Both pages on mobile, where almost all traffic comes from" } },
    ],
    links: {
      site: "https://venezianoarquitetura.com.br/arquitetura-para-escolas",
      site2: "https://veneziano-igrejas-lp.vercel.app",
    },
    facts: {
      pt: ["Google Ads + Meta Pixel", "2 públicos, 2 identidades visuais", "Domínio próprio em subdiretório", "40 commits de agosto a dezembro", "Zero biblioteca de animação"],
      en: ["Google Ads + Meta Pixel", "2 audiences, 2 visual identities", "Own domain, subdirectory", "40 commits, August to December", "Zero animation libraries"],
    },
    caseStudy: {
      problem: {
        pt: "O escritório queria anunciar para dois públicos que decidem de jeitos diferentes: direção de escola e liderança de igreja. O gestor de tráfego precisava saber qual botão gerava lead, e quase todo mundo chega pelo celular, vindo de anúncio.",
        en: "The studio wanted to advertise to two audiences that decide differently: school boards and church leadership. The traffic manager needed to know which button produced a lead, and almost everyone arrives on mobile, from an ad.",
      },
      solution: {
        pt: "Next.js com todo o texto num arquivo de conteúdo, para as revisões do cliente não mexerem no layout. Na página de escolas, um quiz curto preenche a mensagem de todos os botões de WhatsApp, e um mapa com dados geográficos reais mostra onde o escritório já entregou. A página de igrejas usa a mesma base, com identidade própria seguindo o brandbook.",
        en: "Next.js with all copy in a content file, so the client's review rounds never touched layout. On the school page, a short quiz pre-fills the message of every WhatsApp button, and a map built from real geographic data shows where the studio has delivered. The church page shares the same base, with its own look following the brand book.",
      },
      decisions: [
        {
          title: { pt: "Clique não é lead", en: "A click is not a lead" },
          text: {
            pt: "O clique registra um evento comum. A conversão só dispara na página de obrigado, uma vez, no Google Ads, na Meta e no dataLayer, e o gestor otimiza a campanha em cima de dado limpo.",
            en: "A click logs a regular event. The conversion only fires on the thank-you page, once, in Google Ads, Meta and the dataLayer, so the traffic manager optimises on clean data.",
          },
        },
        {
          title: { pt: "Erro no navegador vira log, não tela branca", en: "Browser errors become logs, not blank pages" },
          text: {
            pt: "Se algo quebra no celular do visitante, a página tenta de novo e, se não der, mostra o WhatsApp em vez de uma tela de erro. Em página paga por clique, tela branca é verba perdida.",
            en: "If something breaks on the visitor's phone, the page retries and, failing that, shows WhatsApp instead of an error screen. On a pay-per-click page, a blank screen is wasted budget.",
          },
        },
        {
          title: { pt: "Subdiretório no domínio do cliente", en: "A subdirectory on the client's domain" },
          text: {
            pt: "A página de escolas roda em /arquitetura-para-escolas, dentro do site do escritório. Canonical, sitemap e prévia de link se ajustam sozinhos, e a troca de DNS não mexe no e-mail.",
            en: "The school page runs at /arquitetura-para-escolas, inside the studio's site. Canonical, sitemap and link preview adjust on their own, and the DNS change leaves e-mail alone.",
          },
        },
        {
          title: { pt: "Dado a confirmar fica visível", en: "Unconfirmed data stays visible" },
          text: {
            pt: "O que o cliente ainda não tinha confirmado aparecia na tela como [CONFIRMAR]. Prefiro um marcador feio a um número inventado em produção.",
            en: "Whatever the client hadn't confirmed yet showed on screen as [CONFIRM]. I'd rather an ugly marker than an invented number in production.",
          },
        },
      ],
      result: {
        pt: "As duas páginas estão no ar. A de escolas roda no domínio do escritório, com Google Ads e Meta Pixel medindo lead por bloco, e passou por rodadas de ajuste e por uma auditoria de responsividade, contraste e SEO.",
        en: "Both pages are live. The school page runs on the studio's domain, with Google Ads and Meta Pixel tracking leads per block, after several adjustment rounds and a responsiveness, contrast and SEO audit.",
      },
    },
    diagram: "funnel",
  },
  {
    id: "gestao-financeira-comercial",
    year: "2026",
    kind: "public",
    client: { pt: "agência de marketing", en: "marketing agency" },
    title: {
      pt: "Painel financeiro e comercial em tempo real",
      en: "Real-time finance and sales dashboard",
    },
    summary: {
      pt: "Caixa, vendas, marketing e visão de diretoria num lugar só. Uma venda nova muda receita, MRR, CAC e forecast na hora, porque nenhum indicador fica salvo.",
      en: "Cash, sales, marketing and a board view in one place. A new sale changes revenue, MRR, CAC and forecast instantly, because no indicator is stored.",
    },
    tags: ["React", "TypeScript", "Vite", "Tailwind", "Radix UI", "TanStack Query", "IndexedDB", "Vitest"],
    image: "/projects/gestao-financeira-comercial/cover.webp",
    gallery: [
      { src: "/projects/gestao-financeira-comercial/socios.webp", alt: { pt: "Visão dos sócios: margem, LTV/CAC, burn rate e runway calculados dos lançamentos", en: "Partners view: margin, LTV/CAC, burn rate and runway computed from entries" } },
      { src: "/projects/gestao-financeira-comercial/funil.webp", alt: { pt: "Funil de vendas com custo por etapa e evolução do esforço comercial", en: "Sales funnel with cost per stage and sales effort over time" } },
      { src: "/projects/gestao-financeira-comercial/caixa.webp", alt: { pt: "Fluxo de caixa realizado e previsto, com saldo projetado", en: "Actual and forecast cash flow with projected balance" } },
    ],
    links: {
      repo: "https://github.com/061bassan/enjoy-ai-finance",
      demo: "https://enjoy-finance-mvp.vercel.app",
      landing: "https://enjoy-ai-finance-landing.vercel.app",
    },
    facts: {
      pt: ["202 testes automatizados", "18 indicadores", "~197 kB no primeiro carregamento", "17 módulos de tela"],
      en: ["202 automated tests", "18 indicators", "~197 kB initial load", "17 screen modules"],
    },
    caseStudy: {
      problem: {
        pt: "Caixa, vendas, verba de marketing e métricas de diretoria viviam em planilhas separadas. CAC, LTV e runway eram calculados à mão e já estavam velhos no dia seguinte.",
        en: "Cash, sales, marketing budget and board metrics lived in separate spreadsheets. CAC, LTV and runway were worked out by hand and were stale by the next day.",
      },
      solution: {
        pt: "Um painel com 18 indicadores, funil comercial, fluxo de caixa, metas, contas a pagar e relatórios em CSV e PDF. O núcleo de cálculo é puro: recebe lançamentos e devolve números. Acesso por cargo, liberado por um sócio.",
        en: "A dashboard with 18 indicators, sales funnel, cash flow, goals, accounts payable and CSV/PDF reports. The calculation core is pure: entries in, numbers out. Role-based access, unlocked by a partner.",
      },
      decisions: [
        {
          title: { pt: "Nenhum indicador é armazenado", en: "No indicator is stored" },
          text: {
            pt: "Salvar o CAC exigiria recalcular a cada venda, e cedo ou tarde o número salvo divergiria do real. Então tudo sai dos lançamentos, sempre; no volume de uma agência, o cálculo é instantâneo.",
            en: "Saving the CAC would mean recomputing it on every sale, and sooner or later the saved number would drift from the real one. So everything derives from the entries, always; at an agency's volume, that's instant.",
          },
        },
        {
          title: { pt: "Fronteira de dados com duas implementações", en: "A data boundary with two implementations" },
          text: {
            pt: "As telas só conhecem interfaces como Repository e AuthGateway. Há uma versão em IndexedDB (a demo pública) e outra em Supabase (produção), e trocar uma pela outra não muda nenhum componente.",
            en: "Screens only know interfaces like Repository and AuthGateway. There's an IndexedDB version (the public demo) and a Supabase one (production), and swapping them changes no component.",
          },
        },
        {
          title: { pt: "Primeiro cadastro vira dono", en: "First sign-up becomes the owner" },
          text: {
            pt: "Novos usuários esperam a aprovação de um sócio, mas o primeiro cadastro de um espaço vazio entra aprovado. Sem isso, não haveria ninguém para aprovar o primeiro pedido.",
            en: "New users wait for a partner's approval, but the first sign-up in an empty workspace is auto-approved. Otherwise nobody would exist to approve the first request.",
          },
        },
      ],
      result: {
        pt: "Uma demo pública em que qualquer pessoa entra como CEO, lança vendas e vê os indicadores mudarem. ~197 kB no primeiro carregamento, telas sob demanda e 202 testes passando.",
        en: "A public demo where anyone enters as CEO, records sales and watches the indicators change. ~197 kB initial load, screens on demand and 202 tests passing.",
      },
    },
    diagram: "layers",
    code: {
      file: "src/data/contracts.ts",
      url: "https://github.com/061bassan/enjoy-ai-finance/blob/main/src/data/contracts.ts",
      lines: `/**
 * CRUD de uma coleção dentro de um workspace.
 * \`workspaceId\` nunca é opcional: não existe leitura fora de escopo.
 */
export interface Repository<T> {
  list(workspaceId: Id, query?: ListQuery): Promise<T[]>
  get(id: Id): Promise<T | null>
  create(data: NewEntity<T>): Promise<T>
  update(id: Id, patch: PatchEntity<T>): Promise<T>
  remove(id: Id): Promise<void>
  bulkCreate(items: NewEntity<T>[]): Promise<T[]>
  findBy(workspaceId: Id, where: Partial<Record<keyof T, unknown>>): Promise<T[]>
}`,
    },
  },
  {
    id: "automacao-ia-operacao",
    year: "2026",
    kind: "private",
    client: { pt: "operadora de crédito rural", en: "rural credit operator" },
    title: {
      pt: "Assistente que mantém o CRM em dia",
      en: "Assistant that keeps the CRM up to date",
    },
    summary: {
      pt: "Um servidor em Python que lê WhatsApp, e-mail e ligações, lança interações e tarefas no CRM e arquiva documentos na pasta do cliente. Roda três vezes por dia, e qualquer ação pode ser desfeita.",
      en: "A Python server that reads WhatsApp, e-mail and calls, logs interactions and tasks in the CRM and files documents in the client's folder. It runs three times a day, and any action can be undone.",
    },
    tags: ["Python", "MCP", "Claude", "Whisper (MLX)", "Firestore", "IMAP", "SQLite", "Dropbox", "launchd", "pytest"],
    image: "/projects/automacao-ia-operacao/cover.webp",
    gallery: [
      { src: "/projects/automacao-ia-operacao/a-fazer.webp", alt: { pt: "PDF \"A fazer\" gerado às 7h: resumo do dia, tarefas por cliente e pendências com sugestão de resposta (dados fictícios)", en: "\"To do\" PDF generated at 7am: day summary, tasks per client and pending items with a suggested reply (sample data)" } },
      { src: "/projects/automacao-ia-operacao/terminal.webp", alt: { pt: "Linha de comando do assistente: saúde das rodadas, novidades do dia e desfazer (dados fictícios)", en: "The assistant's command line: run health, today's news and undo (sample data)" } },
    ],
    facts: {
      pt: ["28 ferramentas MCP", "75 testes", "3 rodadas por dia", "Transcrição local com Whisper", "6.470 linhas de Python"],
      en: ["28 MCP tools", "75 tests", "3 runs a day", "Local Whisper transcription", "6,470 lines of Python"],
    },
    caseStudy: {
      problem: {
        pt: "A equipe negocia dívidas rurais, e o que acontece em cada caso chega por WhatsApp, e-mail e telefone. Passar tudo para o CRM à mão ficava para depois, e a reunião semanal começava com \"alguém atualizou isso?\".",
        en: "The team negotiates rural debt, and what happens in each case arrives by WhatsApp, e-mail and phone. Logging it all in the CRM by hand kept getting postponed, and the weekly meeting started with \"did anyone update this?\".",
      },
      solution: {
        pt: "Um servidor MCP local dá ao Claude ferramentas para ler as fontes (WhatsApp Desktop, e-mail por IMAP e ligações transcritas no próprio Mac) e escrever no CRM e no Dropbox. Roda às 7h, 12h e 18h30. Às 7h sai um PDF com as tarefas de cada pessoa por cliente; na segunda à noite, a pauta da reunião. Um vigia avisa se uma rodada falhar.",
        en: "A local MCP server gives Claude tools to read the sources (WhatsApp Desktop, IMAP e-mail and calls transcribed on the Mac itself) and write to the CRM and Dropbox. It runs at 7am, noon and 6:30pm. At 7am a PDF lists each person's tasks by client; on Monday night, the meeting agenda. A watchdog warns if a run fails.",
      },
      decisions: [
        {
          title: { pt: "Tudo pode ser desfeito", en: "Everything can be undone" },
          text: {
            pt: "Cada ação vai para um log diário. Desfazer manda a interação para a lixeira do CRM e restaura só os campos que ninguém mexeu depois. Documento é copiado, nunca sobrescrito.",
            en: "Every action goes to a daily log. Undo sends the interaction to the CRM's trash and restores only the fields nobody touched afterwards. Documents are copied, never overwritten.",
          },
        },
        {
          title: { pt: "Id estável: nada se repete", en: "Stable ids: nothing repeats" },
          text: {
            pt: "Cada registro tem id derivado da origem, então tentar de novo não duplica. Quando o WhatsApp Desktop renumerou o banco e 774 mensagens foram puladas, troquei a chave pelo id da própria mensagem, com migração automática.",
            en: "Every record gets an id derived from its source, so a retry never duplicates. When WhatsApp Desktop renumbered its database and 774 messages were skipped, I switched the key to the message's own id, with an automatic migration.",
          },
        },
        {
          title: { pt: "Fonte em modo leitura, senha no Keychain", en: "Read-only sources, secrets in the Keychain" },
          text: {
            pt: "As fontes abrem só para leitura (o e-mail nem fica marcado como lido), as senhas ficam no Keychain do macOS e o estado tem cópia diária por 30 dias.",
            en: "Sources open read-only (e-mail isn't even marked as read), passwords live in the macOS Keychain and state has a daily backup for 30 days.",
          },
        },
        {
          title: { pt: "Regras em texto, não em código", en: "Rules in text, not code" },
          text: {
            pt: "O que vira tarefa e quem é o responsável ficam em arquivos Markdown lidos a cada rodada. Mudar uma regra é editar um texto, sem deploy.",
            en: "What becomes a task and who owns it live in Markdown files read on every run. Changing a rule means editing text, no deploy.",
          },
        },
      ],
      result: {
        pt: "O CRM é atualizado três vezes por dia sem digitação, os documentos chegam à pasta certa e cada pessoa começa o dia com a lista do que fazer. 75 testes cobrem estado, ids, etapas e o vigia.",
        en: "The CRM is updated three times a day with no typing, documents land in the right folder and each person starts the day with a list of what to do. 75 tests cover state, ids, stages and the watchdog.",
      },
    },
    diagram: "automation",
  },
  {
    id: "mapa-inadimplencia-rural",
    year: "2026",
    kind: "private",
    client: { pt: "operadora de crédito rural", en: "rural credit operator" },
    title: {
      pt: "Mapa comercial e inadimplência rural",
      en: "Sales map and rural default analysis",
    },
    summary: {
      pt: "Mapa do Brasil por estado e município que cruza a base de leads, clientes e parceiros com dados públicos do Banco Central e do IBGE, para mostrar onde vale concentrar o esforço comercial.",
      en: "A map of Brazil by state and municipality that crosses the leads, clients and partners base with public Central Bank and IBGE data, to show where sales effort pays off.",
    },
    tags: ["JavaScript", "SVG", "Supabase", "PostgreSQL", "Node.js", "Dados públicos"],
    image: "/projects/mapa-inadimplencia-rural/cover.webp",
    facts: {
      pt: ["Sicor (Banco Central) + IBGE PAM, PPM e LSPA", "11 scripts de importação", "5.570 municípios", "Sem framework, sem build"],
      en: ["Sicor (Central Bank) + IBGE PAM, PPM and LSPA", "11 import scripts", "5,570 municipalities", "No framework, no build step"],
    },
    caseStudy: {
      problem: {
        pt: "\"Onde está a nossa base?\" não tinha resposta rápida, e \"onde estão as oportunidades?\" nem tinha dado para ser respondida.",
        en: "\"Where is our base?\" had no quick answer, and \"where are the opportunities?\" had no data behind it at all.",
      },
      solution: {
        pt: "Mapa em SVG com zoom por estado e município e visões de leads, clientes e parceiros. Uma aba cruza inadimplência rural (Sicor), crédito contratado e produção agropecuária (IBGE) com a presença da empresa e gera um ranking de oportunidades.",
        en: "An SVG map with zoom by state and municipality and views of leads, clients and partners. One tab crosses rural default (Sicor), contracted credit and farm output (IBGE) with the company's presence and builds an opportunity ranking.",
      },
      decisions: [
        {
          title: { pt: "Fluxo não substitui estoque", en: "Flow doesn't replace stock" },
          text: {
            pt: "Crédito contratado no ano é fluxo; saldo inadimplente é estoque. Dividir um pelo outro dá uma taxa que parece certa e está errada, então os dois ficam separados na tela e no ranking.",
            en: "Credit contracted in a year is a flow; outstanding default is a stock. Dividing one by the other gives a rate that looks right and is wrong, so they stay separate on screen and in the ranking.",
          },
        },
        {
          title: { pt: "Município só com código IBGE", en: "Municipalities by IBGE code only" },
          text: {
            pt: "Nome de cidade se repete e muda de grafia. Cada registro é conferido contra a lista oficial do IBGE e guarda a origem. Valor ausente aparece como ausente, nunca como zero.",
            en: "City names repeat and change spelling. Every record is checked against the official IBGE list and keeps its source. A missing value shows as missing, never as zero.",
          },
        },
        {
          title: { pt: "Sem framework", en: "No framework" },
          text: {
            pt: "HTML, CSS e JavaScript puros, sem build. O mapa precisava abrir rápido em rede ruim e entrar na plataforma por iframe; uma biblioteca seria peso sem retorno.",
            en: "Plain HTML, CSS and JavaScript, no build step. The map had to open fast on a poor connection and fit into the platform via iframe; a library would be weight without payoff.",
          },
        },
      ],
      result: {
        pt: "A base inteira numa tela, com busca, edição para quem tem permissão e histórico de auditoria. E um retrato de oportunidades que não existia, com a cobertura dos dados visível.",
        en: "The whole base on one screen, with search, editing for authorised users and an audit history. And a picture of opportunities that didn't exist before, with data coverage visible.",
      },
    },
    diagram: "pipeline",
  },
  {
    id: "site-advocacia",
    year: "2026",
    kind: "private",
    client: { pt: "escritório de advocacia criminal", en: "criminal law practice" },
    title: {
      pt: "Site institucional de advocacia criminal",
      en: "Website for a criminal law practice",
    },
    summary: {
      pt: "Página única para uma advogada criminalista em Brasília: áreas de atuação, atendimento, dúvidas e plantão 24 horas pelo WhatsApp, dentro das regras de publicidade da OAB.",
      en: "A one-page site for a criminal lawyer in Brasília: practice areas, how contact works, FAQ and a 24-hour WhatsApp line, within the Brazilian Bar's advertising rules.",
    },
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "SEO local", "Dados estruturados"],
    image: "/projects/site-advocacia/cover.webp",
    gallery: [
      { src: "/projects/site-advocacia/areas.webp", alt: { pt: "Áreas de atuação agrupadas por penal e cível, com prisão em flagrante em destaque", en: "Practice areas grouped into criminal and civil, with arrests in progress highlighted" } },
      { src: "/projects/site-advocacia/processo.webp", alt: { pt: "Passo a passo do atendimento, do primeiro contato ao acompanhamento", en: "Step-by-step of the service, from first contact to follow-up" } },
      { src: "/projects/site-advocacia/faq.webp", alt: { pt: "Dúvidas frequentes em acordeão, com atalho para o WhatsApp", en: "FAQ accordion with a shortcut to WhatsApp" } },
    ],
    links: { site: "https://priscilabassanadvogada.com.br" },
    facts: {
      pt: ["Provimento 205/2021 da OAB", "Plantão 24 h a um toque", "Domínio próprio", "Conteúdo em 1 arquivo"],
      en: ["Bar advertising rules (Prov. 205/2021)", "24-hour line one tap away", "Own domain", "Content in 1 file"],
    },
    caseStudy: {
      problem: {
        pt: "A OAB proíbe promessa de resultado e captação de clientela. Ao mesmo tempo, quem procura uma criminalista quase sempre está com pressa e precisa achar o contato em segundos.",
        en: "The Bar forbids promising results or soliciting clients. Meanwhile, someone looking for a criminal lawyer is almost always in a hurry and needs the contact in seconds.",
      },
      solution: {
        pt: "Uma página em Next.js 16 com áreas agrupadas por penal e cível, bloco próprio para prisão em flagrante, passo a passo do atendimento, dúvidas frequentes e WhatsApp sempre à mão. Para a busca local: dados estruturados e endereço idêntico ao do Google.",
        en: "A Next.js 16 page with areas grouped into criminal and civil, a dedicated block for arrests in progress, a step-by-step of the service, FAQ and WhatsApp always at hand. For local search: structured data and an address identical to Google's.",
      },
      decisions: [
        {
          title: { pt: "Conformidade antes de copy", en: "Compliance before copy" },
          text: {
            pt: "Nenhuma frase promete resultado. A seção de depoimentos existe no código, mas fica oculta até haver relatos reais e autorizados.",
            en: "No sentence promises an outcome. The testimonials section exists in code but stays hidden until there are real, authorised accounts.",
          },
        },
        {
          title: { pt: "Urgência primeiro", en: "Urgency first" },
          text: {
            pt: "O WhatsApp aparece no topo, no botão flutuante, nas dúvidas e no fim. Prisão em flagrante tem bloco próprio, porque é a busca de quem não pode esperar.",
            en: "WhatsApp shows up at the top, in the floating button, in the FAQ and at the end. Arrests in progress get their own block, because that's the search of someone who can't wait.",
          },
        },
      ],
      result: {
        pt: "No ar no domínio do escritório, com endereço alinhado ao Google para a busca local e animações em CSS puro para carregar rápido no celular.",
        en: "Live on the practice's own domain, with the address aligned to Google for local search and pure CSS animations to load fast on mobile.",
      },
    },
  },
  {
    id: "calendario-integrado",
    year: "2026",
    kind: "private",
    client: { pt: "operadora de crédito rural", en: "rural credit operator" },
    title: {
      pt: "Calendário de vencimentos com integração",
      en: "Integration-fed due-date calendar",
    },
    summary: {
      pt: "Calendário de consulta alimentado por um serviço externo, com migração de SQLite para Postgres sem perda de dados.",
      en: "A read-only calendar fed by an external service, with a lossless SQLite-to-Postgres migration.",
    },
    tags: ["TypeScript", "Supabase Edge Functions", "PostgreSQL", "Python", "MCP"],
    image: "/projects/calendario-integrado/cover.webp",
    facts: {
      pt: ["1 escritor remoto", "Migração sem perda de IDs e histórico", "Cadastro validado no servidor", "Integração via MCP"],
      en: ["1 remote writer", "Migration with IDs and history intact", "Server-side sign-up validation", "MCP integration"],
    },
    caseStudy: {
      problem: {
        pt: "Os vencimentos vinham de um serviço externo e precisavam chegar ao time de forma confiável, sem que uma data estimada passasse por confirmada.",
        en: "Due dates came from an external service and had to reach the team reliably, without an estimated date passing as confirmed.",
      },
      solution: {
        pt: "Uma Edge Function recebe o feed, valida e grava numa transação, sem duplicar registros e com histórico das datas. Parcelas sem data confirmada ficam numa área separada. Também documentei o acesso por API e MCP.",
        en: "An Edge Function receives the feed, validates it and writes in a transaction, with no duplicates and a history of dates. Instalments without a confirmed date sit in a separate area. I also documented access via API and MCP.",
      },
      decisions: [
        {
          title: { pt: "Um escritor só", en: "A single writer" },
          text: {
            pt: "O navegador só lê. Só a Edge Function escreve e tem a chave administrativa, então nenhum usuário altera um vencimento por engano.",
            en: "The browser only reads. Only the Edge Function writes and holds the admin key, so no user can change a due date by mistake.",
          },
        },
        {
          title: { pt: "Data estimada não é evento", en: "An estimated date is not an event" },
          text: {
            pt: "Parcela sem data confirmada fica em \"informações a confirmar\", fora do calendário e dos avisos, para o time não agir em cima de um chute.",
            en: "An instalment without a confirmed date sits under \"to confirm\", outside the calendar and the alerts, so the team never acts on a guess.",
          },
        },
        {
          title: { pt: "Migração com cópia e conferência", en: "Migration with backup and checks" },
          text: {
            pt: "A migração copia o SQLite, confere a integridade, importa sem duplicar IDs e compara as contagens antes de liberar. Valores viram NUMERIC, sem arredondamento.",
            en: "The migration backs up the SQLite file, checks integrity, imports without duplicating IDs and compares counts before going live. Amounts become NUMERIC, with no rounding.",
          },
        },
      ],
      result: {
        pt: "Só membros autenticados leem, nenhuma data inventada aparece na tela e nenhum segredo fica gravado em arquivo.",
        en: "Only authenticated members can read, no invented date appears on screen and no secret is written to disk.",
      },
    },
  },
];
