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
    id: "automacao-ia-operacao",
    year: "2026",
    kind: "private",
    featured: true,
    client: { pt: "operadora de crédito rural", en: "rural credit operator" },
    title: {
      pt: "Assistente de IA que mantém o CRM em dia sozinho",
      en: "AI assistant that keeps the CRM up to date on its own",
    },
    summary: {
      pt: "Um servidor MCP em Python que lê WhatsApp, e-mail e ligações gravadas, lança interações e tarefas no CRM e arquiva cada documento na pasta do cliente. Roda três vezes por dia sem ninguém digitar, e qualquer ação pode ser desfeita.",
      en: "A Python MCP server that reads WhatsApp, e-mail and recorded calls, logs interactions and tasks in the CRM and files every document in the client's folder. It runs three times a day with nobody typing, and any action can be undone.",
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
        pt: "A equipe negocia dívidas rurais com bancos e cooperativas, e o que acontece em cada caso chega por WhatsApp, e-mail e telefone. Tudo isso precisava virar registro no CRM e documento na pasta do cliente. Feito à mão, ficava para depois: o CRM não refletia o dia real e a reunião semanal começava com \"alguém atualizou isso?\".",
        en: "The team negotiates rural debt with banks and credit unions, and what happens in each case arrives by WhatsApp, e-mail and phone. All of it had to become a CRM record and a document in the client's folder. Done by hand, it got postponed: the CRM didn't reflect the real day and the weekly meeting started with \"did anyone update this?\".",
      },
      solution: {
        pt: "Um servidor MCP local que dá ao Claude ferramentas para ler as fontes (o banco do WhatsApp Desktop, a caixa de e-mail por IMAP e os áudios das ligações, transcritos no próprio Mac) e para escrever no CRM e no Dropbox. Rodadas agendadas às 7h, 12h e 18h30. Às 7h sai um PDF \"A fazer\" com as tarefas de cada pessoa agrupadas por cliente, pendências numeradas com sugestão de resposta e a conferência do que a equipe pediu no grupo interno. Na segunda à noite sai a pauta da reunião, com as negociações paradas por responsável. Um segundo Mac usa o mesmo código em modo consulta, sem lançar nada, e um vigia no launchd avisa por notificação se uma rodada não fechou ou se o WhatsApp parou de receber.",
        en: "A local MCP server that gives Claude tools to read the sources (the WhatsApp Desktop database, the IMAP inbox and call recordings, transcribed on the Mac itself) and to write to the CRM and Dropbox. Scheduled runs at 7am, noon and 6:30pm. At 7am a \"To do\" PDF comes out with each person's tasks grouped by client, numbered pending items with a suggested reply and a check of what the team asked for in the internal group. On Monday night it produces the meeting agenda, with stalled negotiations per owner. A second Mac runs the same code in read-only mode, and a launchd watchdog sends a notification if a run didn't close or WhatsApp stopped receiving.",
      },
      decisions: [
        {
          title: { pt: "Tudo pode ser desfeito", en: "Everything can be undone" },
          text: {
            pt: "Cada ação vai para um log diário. Desfazer manda a interação para a lixeira do próprio CRM e devolve uma tarefa ao valor anterior só nos campos que ninguém mexeu depois. Documento é copiado, nunca sobrescrito. Automação que escreve no sistema da empresa precisa ser fácil de reverter, senão ninguém confia nela.",
            en: "Every action goes to a daily log. Undo sends the interaction to the CRM's own trash and restores a task only in the fields nobody touched afterwards. Documents are copied, never overwritten. Automation that writes to the company's system has to be easy to revert, or nobody trusts it.",
          },
        },
        {
          title: { pt: "Id estável: nada se repete", en: "Stable ids: nothing repeats" },
          text: {
            pt: "Interação, tarefa e documento têm id derivado da origem, então uma nova tentativa não duplica. Quando o WhatsApp Desktop recriou o banco e renumerou as chaves internas, 774 mensagens foram puladas. Troquei a chave pelo id da própria mensagem, com migração automática e cópia dos ids antigos.",
            en: "Interactions, tasks and documents get an id derived from their source, so a retry never duplicates. When WhatsApp Desktop rebuilt its database and renumbered internal keys, 774 messages were skipped. I switched the key to the message's own id, with an automatic migration and a backup of the old ids.",
          },
        },
        {
          title: { pt: "Fonte em modo leitura, senha no Keychain", en: "Read-only sources, secrets in the Keychain" },
          text: {
            pt: "As fontes abrem em modo somente leitura (o e-mail nem fica marcado como lido). Senhas ficam no Keychain do macOS, nunca em arquivo. O estado tem cópia diária por 30 dias, e um arquivo corrompido trava a rodada com aviso em vez de recomeçar do zero e relançar tudo.",
            en: "Sources open read-only (e-mail isn't even marked as read). Passwords live in the macOS Keychain, never in a file. State has a daily backup for 30 days, and a corrupted file halts the run with a warning instead of starting over and re-logging everything.",
          },
        },
        {
          title: { pt: "Regras em texto, não em código", en: "Rules in text, not code" },
          text: {
            pt: "O que vira tarefa, quem é o responsável e como reconhecer o cliente de uma conversa ficam em arquivos Markdown que o assistente lê no começo de cada rodada. Mudar uma regra da operação é editar um texto, sem deploy.",
            en: "What becomes a task, who owns it and how to recognise the client behind a conversation live in Markdown files the assistant reads at the start of every run. Changing an operating rule means editing text, no deploy.",
          },
        },
      ],
      result: {
        pt: "O CRM passou a ser atualizado três vezes por dia sem digitação, os documentos chegam à pasta certa e cada pessoa começa o dia com um PDF do que fazer. 75 testes cobrindo estado, ids, etapas, leads e o vigia.",
        en: "The CRM is now updated three times a day with no typing, documents land in the right folder and each person starts the day with a PDF of what to do. 75 tests covering state, ids, stages, leads and the watchdog.",
      },
    },
    diagram: "automation",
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
      pt: "Duas páginas de conversão para um escritório de arquitetura entrar nos nichos de escolas e igrejas, feitas junto com a consultoria de marketing e o gestor de tráfego. Quiz que leva as respostas para o WhatsApp, conversão medida no Google Ads e na Meta e publicação no domínio do próprio escritório.",
      en: "Two conversion pages for an architecture studio entering the school and church niches, built alongside the marketing consultancy and the traffic manager. A quiz that carries the answers into WhatsApp, conversions tracked in Google Ads and Meta, published on the studio's own domain.",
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
        pt: "O escritório queria anunciar para dois nichos que decidem de jeitos diferentes: direção de escola e liderança de igreja. A consultoria de marketing definia a mensagem, e o gestor de tráfego precisava saber exatamente qual botão gerava lead. Quase todo mundo chega pelo celular, vindo de um anúncio pago.",
        en: "The studio wanted to advertise to two niches that decide differently: school boards and church leadership. The marketing consultancy set the message, and the traffic manager needed to know exactly which button produced a lead. Almost everyone arrives on mobile, from a paid ad.",
      },
      solution: {
        pt: "Next.js com o texto inteiro num arquivo de conteúdo, para as rodadas de revisão do cliente (que vinham em PDF anotado) não tocarem no layout. Na página de escolas, um quiz curto (o que precisa, quando quer começar, nome) cujas respostas valem para a página toda: todo botão de WhatsApp leva a mensagem já preenchida. Mapa mundi com dados geográficos reais (d3-geo e topojson) mostra onde o escritório já entregou. A página de igrejas reaproveita a espinha, mas tem visual próprio seguindo o brandbook: serifada, fotos em arco de nave, dourado e uma seção clara.",
        en: "Next.js with all copy in a content file, so the client's review rounds (which came as annotated PDFs) never touched layout. On the school page, a short quiz (what you need, when you want to start, your name) whose answers apply to the whole page: every WhatsApp button carries a pre-filled message. A world map built from real geographic data (d3-geo and topojson) shows where the studio has delivered. The church page reuses the backbone but has its own look following the brand book: serif type, nave-arched photos, gold and one light section.",
      },
      decisions: [
        {
          title: { pt: "Clique não é lead", en: "A click is not a lead" },
          text: {
            pt: "O clique registra um evento comum com a origem do botão. A conversão só dispara numa página /obrigado, uma vez por carregamento, no Google Ads, na Meta e no dataLayer. O gestor de tráfego usa essa URL como destino e otimiza a campanha em cima de dado limpo.",
            en: "The click logs a regular event with the button's origin. The conversion only fires on a /thank-you page, once per load, in Google Ads, Meta and the dataLayer. The traffic manager uses that URL as the goal and optimises the campaign on clean data.",
          },
        },
        {
          title: { pt: "Erro no navegador vira log, não tela branca", en: "Browser errors become logs, not blank pages" },
          text: {
            pt: "Se algo quebra no celular do visitante, a página tenta renderizar de novo. Se não der, mostra o WhatsApp a um toque em vez da tela de erro do Next, e o erro vai para o log da Vercel com página e navegador. Em página paga por clique, tela branca é verba jogada fora.",
            en: "If something breaks on the visitor's phone, the page retries rendering. If that fails, it shows WhatsApp one tap away instead of Next's error screen, and the error goes to the Vercel log with page and browser. On a pay-per-click page, a blank screen is wasted budget.",
          },
        },
        {
          title: { pt: "Subdiretório no domínio do cliente", en: "A subdirectory on the client's domain" },
          text: {
            pt: "A página de escolas roda em /arquitetura-para-escolas dentro do site do escritório, com basePath por variável de ambiente. Canonical, sitemap e prévia de link passam a usar o domínio novo sozinhos, e a troca de DNS mexe só nos registros do site, sem tocar no e-mail.",
            en: "The school page runs at /arquitetura-para-escolas inside the studio's site, with basePath from an environment variable. Canonical, sitemap and link preview switch to the new domain on their own, and the DNS change only touches the site records, leaving e-mail alone.",
          },
        },
        {
          title: { pt: "Dado a confirmar fica visível", en: "Unconfirmed data stays visible" },
          text: {
            pt: "Área, ano de entrega, cidade: o que o cliente ainda não tinha confirmado aparecia na tela como [CONFIRMAR]. Prefiro um marcador feio a um número inventado chegando à produção.",
            en: "Floor area, delivery year, city: whatever the client hadn't confirmed yet showed on screen as [CONFIRM]. I'd rather an ugly marker than an invented number reaching production.",
          },
        },
      ],
      result: {
        pt: "As duas páginas estão no ar. A de escolas roda no domínio do escritório com Google Ads e Meta Pixel medindo lead por bloco, passou por várias rodadas de ajuste com o cliente e a consultoria e por uma auditoria de responsividade, contraste e SEO antes de ir para o domínio definitivo.",
        en: "Both pages are live. The school page runs on the studio's domain with Google Ads and Meta Pixel tracking leads per block, went through several adjustment rounds with the client and the consultancy, and through a responsiveness, contrast and SEO audit before moving to the final domain.",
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
      pt: "Caixa, vendas, marketing e visão de diretoria num lugar só. Registrar uma venda muda receita, MRR, CAC e forecast na hora, porque nenhum indicador fica salvo.",
      en: "Cash, sales, marketing and a board view in one place. Recording a sale changes revenue, MRR, CAC and forecast instantly, because no indicator is stored.",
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
        pt: "Um painel com 18 indicadores, funil comercial, fluxo de caixa previsto e realizado, metas, kanban de contas a pagar e relatórios em CSV e PDF. O núcleo de cálculo é puro: recebe lançamentos, devolve números. Controle de acesso por cargo, liberado por um sócio.",
        en: "A dashboard with 18 indicators, sales funnel, forecast and actual cash flow, goals, an accounts-payable kanban and CSV/PDF reports. The calculation core is pure: entries in, numbers out. Role-based access, unlocked by a partner.",
      },
      decisions: [
        {
          title: { pt: "Nenhum indicador é armazenado", en: "No indicator is stored" },
          text: {
            pt: "Se eu salvasse o CAC calculado, cada venda nova exigiria um job para recalcular, e cedo ou tarde o número salvo ficaria diferente do real. Então tudo deriva dos lançamentos, sempre. O custo é calcular a cada leitura; para o volume de uma agência isso é instantâneo.",
            en: "If I saved the computed CAC, every new sale would need a job to recompute it, and sooner or later the saved number would drift from the real one. So everything derives from the entries, always. The cost is computing on every read; at an agency's volume that is instant.",
          },
        },
        {
          title: { pt: "Fronteira de dados com duas implementações", en: "A data boundary with two implementations" },
          text: {
            pt: "As telas só conhecem interfaces como Repository e AuthGateway. Existe um provider em IndexedDB (a demo pública, sem backend) e um em Supabase (produção). Trocar um pelo outro não muda nenhum componente. Isso também deixou o domínio testável sem banco.",
            en: "Screens only know interfaces like Repository and AuthGateway. There's an IndexedDB provider (the public demo, no backend) and a Supabase one (production). Swapping them changes no component. It also made the domain testable without a database.",
          },
        },
        {
          title: { pt: "Primeiro cadastro vira dono", en: "First sign-up becomes the owner" },
          text: {
            pt: "Novos usuários pedem um cargo e esperam aprovação de um sócio. Mas o primeiro cadastro de um espaço vazio entra aprovado, senão não existiria ninguém para aprovar o primeiro pedido. Parece detalhe; sem isso a instalação nova travava.",
            en: "New users request a role and wait for a partner's approval. But the first sign-up in an empty workspace is auto-approved, otherwise nobody would exist to approve the first request. Sounds minor; without it a fresh install was stuck.",
          },
        },
      ],
      result: {
        pt: "Uma demo pública em que qualquer pessoa entra como CEO, troca de cargo, lança vendas e vê os indicadores mudarem. Bundle inicial de ~197 kB gzip, telas carregadas sob demanda, 202 testes passando no repositório.",
        en: "A public demo where anyone enters as CEO, switches roles, records sales and watches the indicators change. ~197 kB gzip initial bundle, screens loaded on demand, 202 tests passing in the repository.",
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
    id: "plataforma-credito-rural",
    year: "2026",
    kind: "private",
    client: { pt: "operadora de crédito rural", en: "rural credit operator" },
    title: {
      pt: "Plataforma interna de operação",
      en: "Internal operations platform",
    },
    summary: {
      pt: "Um login para tudo que o time usa no dia: calendário de vencimentos, mapa comercial, leitura de inadimplência rural, checklist por cliente e administração.",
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
        pt: "A operação vivia em planilhas e ferramentas soltas. Saber o que vence hoje, onde está a base ou o que falta de um cliente exigia abrir arquivos diferentes, sem controle de acesso e sem registro de quem mudou o quê.",
        en: "Operations lived in scattered spreadsheets and tools. Knowing what's due today, where the base is or what's missing for a client meant opening different files, with no access control and no record of who changed what.",
      },
      solution: {
        pt: "Uma plataforma em React com módulos independentes: calendário (só leitura, alimentado por integração), mapa comercial embutido, inadimplência rural com dados públicos, checklist por cliente, caixa de sugestões e área administrativa com importação revisável e trilha de auditoria. Acesso só para e-mails do domínio da empresa, conferido no banco.",
        en: "A React platform with independent modules: calendar (read-only, fed by an integration), embedded sales map, rural default analysis from public data, per-client checklist, suggestion box and an admin area with reviewable imports and an audit trail. Access only for company-domain e-mails, checked in the database.",
      },
      decisions: [
        {
          title: { pt: "Permissão no banco, não na tela", en: "Permissions in the database, not the screen" },
          text: {
            pt: "Toda tabela nasce com Row Level Security e com a política que barra acesso fora da sessão. A interface só esconde o que a pessoa não pode usar. Se alguém chamar a API direto, o Postgres recusa do mesmo jeito.",
            en: "Every table starts with Row Level Security and the policy that blocks access outside a session. The UI only hides what the user can't use. If someone calls the API directly, Postgres refuses just the same.",
          },
        },
        {
          title: { pt: "Toda migration com o passo de volta", en: "Every migration with its undo step" },
          text: {
            pt: "São 77 mudanças de esquema, e 72 delas têm o script de reversão escrito na mesma hora. Quando uma importação de dados deu errado em produção, voltei a versão anterior em minutos, sem improvisar SQL de madrugada.",
            en: "There are 77 schema changes, and 72 of them ship with the reversal script written at the same time. When a data import went wrong in production, I rolled back in minutes, with no late-night improvised SQL.",
          },
        },
        {
          title: { pt: "Dado de cliente fora do repositório", en: "Client data out of the repository" },
          text: {
            pt: "Planilhas, extrações e qualquer arquivo com nome de gente ficam numa pasta ignorada pelo Git. O código pode ser revisado por qualquer pessoa sem expor ninguém.",
            en: "Spreadsheets, extracts and any file with people's names live in a Git-ignored folder. The code can be reviewed by anyone without exposing anybody.",
          },
        },
      ],
      result: {
        pt: "O time passou a ter uma fonte única para o dia a dia, com permissão no banco e histórico de alterações. 184 commits até aqui, 32 arquivos de teste que rodam sem rede e uma auditoria visual automática (desktop e celular) depois de cada mudança de CSS.",
        en: "The team now has a single source for daily work, with database-level permissions and a change history. 184 commits so far, 32 test files that run offline and an automatic visual audit (desktop and mobile) after every CSS change.",
      },
    },
    diagram: "platform",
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
      pt: "Mapa do Brasil por estado e município. Cruza a base de leads, clientes e parceiros com dados públicos do Banco Central e do IBGE para mostrar onde vale concentrar esforço comercial.",
      en: "Map of Brazil by state and municipality. Crosses the leads, clients and partners base with public Central Bank and IBGE data to show where sales effort pays off.",
    },
    tags: ["JavaScript", "SVG", "Supabase", "PostgreSQL", "Node.js", "Dados públicos"],
    image: "/projects/mapa-inadimplencia-rural/cover.webp",
    facts: {
      pt: ["Sicor (Banco Central) + IBGE PAM, PPM e LSPA", "11 scripts de importação", "5.570 municípios", "Sem framework, sem build"],
      en: ["Sicor (Central Bank) + IBGE PAM, PPM and LSPA", "11 import scripts", "5,570 municipalities", "No framework, no build step"],
    },
    caseStudy: {
      problem: {
        pt: "\"Onde está a nossa base?\" não tinha resposta rápida. As informações estavam em planilhas e infográficos. E a pergunta seguinte, \"onde estão as oportunidades?\", não tinha nem dado para ser respondida.",
        en: "\"Where is our base?\" had no quick answer. The information sat in spreadsheets and infographics. And the next question, \"where are the opportunities?\", had no data behind it at all.",
      },
      solution: {
        pt: "Mapa em SVG gerado no navegador, com zoom por estado e município e quatro visões: todos, leads, clientes e parceiros. Uma aba de inadimplência rural cruza saldo inadimplente mês a mês (microdados do Sicor), crédito contratado, produção agrícola e pecuária (IBGE) e a presença da empresa em cada município. Sai um ranking de oportunidades por percentil.",
        en: "A browser-rendered SVG map with zoom by state and municipality and four views: all, leads, clients and partners. A rural default tab crosses monthly outstanding default (Sicor microdata), contracted credit, crop and livestock output (IBGE) and the company's presence in each municipality. Out comes a percentile-based opportunity ranking.",
      },
      decisions: [
        {
          title: { pt: "Fluxo não substitui estoque", en: "Flow doesn't replace stock" },
          text: {
            pt: "Crédito contratado no ano é fluxo; saldo inadimplente é estoque. Dividir um pelo outro dá uma taxa que parece certa e está errada. Mantive os dois separados na tela e no ranking, e a interface avisa quando o Sicor não informa o município.",
            en: "Credit contracted in a year is a flow; outstanding default is a stock. Dividing one by the other gives a rate that looks right and is wrong. I kept them separate on screen and in the ranking, and the UI warns when Sicor doesn't report the municipality.",
          },
        },
        {
          title: { pt: "Município só com código IBGE", en: "Municipalities by IBGE code only" },
          text: {
            pt: "Nome de cidade duplica e muda de grafia. Cada registro entra conferido contra a lista oficial do IBGE e guarda de onde veio e com que confiança. Valor ausente aparece como ausente, nunca como zero.",
            en: "City names repeat and change spelling. Every record is checked against the official IBGE list and keeps its source and confidence. A missing value shows as missing, never as zero.",
          },
        },
        {
          title: { pt: "Sem framework", en: "No framework" },
          text: {
            pt: "HTML, CSS e JavaScript puros, sem etapa de build. O mapa precisava abrir rápido em rede ruim e ser embutido na plataforma por iframe. O zoom usa transform CSS para rodar na GPU. Uma biblioteca aqui seria peso sem retorno.",
            en: "Plain HTML, CSS and JavaScript, no build step. The map had to open fast on a poor connection and be embedded in the platform via iframe. Zoom uses CSS transforms to run on the GPU. A library here would be weight without payoff.",
          },
        },
      ],
      result: {
        pt: "A base inteira numa tela, com busca, status de parceiro editável por quem tem permissão e histórico de auditoria. Um retrato de oportunidades que não existia antes, com a cobertura dos dados visível na interface. CSP sem script inline e sem recurso de terceiros.",
        en: "The whole base on one screen, with search, partner status editable by authorised users and an audit history. A picture of opportunities that didn't exist before, with data coverage visible in the UI. CSP with no inline scripts and no third-party resources.",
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
      pt: "Página única para uma advogada criminalista em Brasília: áreas de atuação, como funciona o atendimento, dúvidas e plantão 24 horas pelo WhatsApp. Texto escrito dentro das regras de publicidade da OAB.",
      en: "A one-page site for a criminal lawyer in Brasília: practice areas, how the first contact works, FAQ and a 24-hour WhatsApp line. Copy written within the Brazilian Bar's advertising rules.",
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
        pt: "Advocacia não pode anunciar como qualquer negócio: o Código de Ética e o Provimento 205/2021 da OAB proíbem promessa de resultado e captação de clientela. Ao mesmo tempo, quem procura uma criminalista quase sempre está numa urgência e precisa achar o contato em segundos.",
        en: "Law firms can't advertise like any other business: the Bar's Code of Ethics and Provision 205/2021 forbid promising results or soliciting clients. Meanwhile, someone looking for a criminal lawyer is almost always in an emergency and needs the contact in seconds.",
      },
      solution: {
        pt: "Uma página em Next.js 16 com tema grafite e teal, títulos condensados e a figura da Justiça no topo. Áreas agrupadas por penal e cível, com bloco próprio para prisão em flagrante e plantão, passo a passo do atendimento, dúvidas frequentes e botão de WhatsApp flutuante. Todo o texto num arquivo de dados. Para busca local: dados estruturados, endereço idêntico ao Perfil da Empresa no Google, sitemap e robots.",
        en: "A Next.js 16 page with a graphite and teal theme, condensed headings and the figure of Justice up top. Areas grouped into criminal and civil, with a dedicated block for arrests in progress and the 24-hour line, a step-by-step of the service, FAQ and a floating WhatsApp button. All copy in one data file. For local search: structured data, an address identical to the Google Business Profile, sitemap and robots.",
      },
      decisions: [
        {
          title: { pt: "Conformidade antes de copy", en: "Compliance before copy" },
          text: {
            pt: "Nenhuma frase promete resultado. A seção de depoimentos existe no código, mas fica oculta até haver relatos reais e autorizados. Um site bonito que rende processo ético no conselho não serve para nada.",
            en: "No sentence promises an outcome. The testimonials section exists in code but stays hidden until there are real, authorised accounts. A pretty site that triggers a Bar ethics case is worthless.",
          },
        },
        {
          title: { pt: "Urgência primeiro", en: "Urgency first" },
          text: {
            pt: "O caminho para o WhatsApp aparece no topo, no botão flutuante, no FAQ e no fim. Prisão em flagrante tem bloco próprio, porque é a busca de quem não pode esperar.",
            en: "The path to WhatsApp shows up at the top, in the floating button, in the FAQ and at the end. Arrests in progress get their own block, because that's the search of someone who can't wait.",
          },
        },
      ],
      result: {
        pt: "No ar no domínio próprio do escritório, com endereço alinhado ao Google para aparecer na busca local. No último ajuste, troquei a revelação das seções por CSS puro e reduzi o desfoque para carregar mais rápido no celular.",
        en: "Live on the practice's own domain, with the address aligned to Google to show up in local search. In the last pass I moved section reveals to pure CSS and cut back on blur to load faster on mobile.",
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
      pt: "Calendário de consulta alimentado por um serviço externo via Edge Function. Migração de SQLite para Postgres sem perda e endpoints para agentes de IA.",
      en: "Read-only calendar fed by an external service through an Edge Function. Lossless SQLite-to-Postgres migration and endpoints for AI agents.",
    },
    tags: ["TypeScript", "Supabase Edge Functions", "PostgreSQL", "Python", "MCP"],
    image: "/projects/calendario-integrado/cover.webp",
    facts: {
      pt: ["1 escritor remoto", "Migração sem perda de IDs e histórico", "Cadastro validado no servidor", "Integração via MCP"],
      en: ["1 remote writer", "Migration with IDs and history intact", "Server-side sign-up validation", "MCP integration"],
    },
    caseStudy: {
      problem: {
        pt: "Os vencimentos eram confirmados por um serviço externo e precisavam chegar ao time de forma confiável. O calendário não podia virar mais um sistema financeiro, e uma data estimada não podia ser tratada como confirmada.",
        en: "Due dates were confirmed by an external service and had to reach the team reliably. The calendar couldn't become yet another finance system, and an estimated date couldn't be treated as confirmed.",
      },
      solution: {
        pt: "Uma Edge Function recebe o feed com um segredo próprio, valida o contrato e grava por uma função SQL transacional, com upsert por ID estável e versionamento das datas. Parcelas sem data confirmada ficam numa área separada e nunca viram evento. O cadastro valida o domínio da empresa no servidor. Documentei a integração com agentes via MCP e API.",
        en: "An Edge Function receives the feed with its own secret, validates the contract and writes through a transactional SQL function, with upsert by stable ID and date versioning. Instalments without a confirmed date sit in a separate area and never become events. Sign-up validates the company domain server-side. I documented the agent integration via MCP and API.",
      },
      decisions: [
        {
          title: { pt: "Um escritor só", en: "A single writer" },
          text: {
            pt: "O navegador só lê. Quem escreve é a Edge Function, e só ela tem a chave administrativa. Assim não existe caminho para um usuário alterar um vencimento por engano.",
            en: "The browser only reads. The Edge Function is the only writer, and only it holds the admin key. So there's no path for a user to change a due date by mistake.",
          },
        },
        {
          title: { pt: "Data estimada não é evento", en: "An estimated date is not an event" },
          text: {
            pt: "Parcela sem data confirmada aparece em \"informações a confirmar\", fora do calendário e dos avisos. Mostrar uma data provável no calendário faria o time agir em cima de um chute.",
            en: "An instalment without a confirmed date shows under \"to confirm\", outside the calendar and the alerts. Showing a likely date on the calendar would make the team act on a guess.",
          },
        },
        {
          title: { pt: "Migração com cópia e conferência", en: "Migration with backup and checks" },
          text: {
            pt: "O script de migração faz uma cópia do SQLite, confere integridade, aplica as migrations, importa sem duplicar IDs e compara contagens antes de liberar. Datas civis viram DATE, instantes viram TIMESTAMPTZ, valores viram NUMERIC sem arredondar.",
            en: "The migration script backs up the SQLite file, checks integrity, applies the migrations, imports without duplicating IDs and compares counts before going live. Civil dates become DATE, instants become TIMESTAMPTZ, amounts become NUMERIC with no rounding.",
          },
        },
      ],
      result: {
        pt: "Leitura só para membros autenticados, nenhuma data inventada na tela e nenhum segredo gravado em arquivo. O time consulta; o serviço externo escreve.",
        en: "Reads only for authenticated members, no invented dates on screen and no secret written to disk. The team reads; the external service writes.",
      },
    },
  },
];

