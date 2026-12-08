import type { Localized } from "@/lib/i18n";

export interface ExperienceItem {
  /** Texto do início, por idioma (ex.: "set 2026"). */
  start: Localized;
  /** Texto do fim, por idioma. null = atual. */
  end: Localized | null;
  role: Localized;
  org: Localized;
  text: Localized;
  tags?: string[];
}

export interface EducationItem {
  /** Texto livre do período (ex.: "3º semestre, em andamento"). */
  period: Localized;
  title: Localized;
  org: Localized;
  text?: Localized;
}

/** Linha do tempo, do mais recente para o mais antigo. */
export const experience: ExperienceItem[] = [
  {
    start: { pt: "set 2026", en: "Sep 2026" },
    end: null,
    role: { pt: "Estagiário de TI", en: "IT Intern" },
    org: { pt: "AgroEasy", en: "AgroEasy" },
    text: {
      pt: "Construí as plataformas internas da operação de crédito rural: calendário de vencimentos alimentado por integração, mapa comercial com dados públicos do Banco Central e do IBGE, checklist por cliente e área administrativa, com RLS em todas as tabelas e 77 migrations. Também criei o assistente de IA da operação: um servidor MCP em Python que lê WhatsApp, e-mail e ligações, lança interações e tarefas no CRM, arquiva documentos e gera o \"A fazer\" de cada pessoa às 7h.",
      en: "Built the rural credit operation's internal platforms: an integration-fed due-date calendar, a sales map with public Central Bank and IBGE data, a per-client checklist and an admin area, with RLS on every table and 77 migrations. I also created the operation's AI assistant: a Python MCP server that reads WhatsApp, e-mail and calls, logs interactions and tasks in the CRM, files documents and produces each person's 7am to-do list.",
    },
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Python", "MCP", "Claude"],
  },
  {
    start: { pt: "Fim de 2025", en: "Late 2025" },
    end: { pt: "jul 2026", en: "Jul 2026" },
    role: { pt: "Desenvolvedor Júnior (PJ)", en: "Junior Developer (contractor)" },
    org: { pt: "Holding In.Pacto", en: "Holding In.Pacto" },
    text: {
      pt: "Desenvolvi do zero um sistema de reserva de salas inteligentes, da regra de disponibilidade no banco até a interface que as equipes usam para reservar. Criei agentes de IA para automatizar rotinas internas da operação. Em paralelo, cuidei dos sistemas que já estavam em uso: correção de erros, funcionalidades novas e ajustes de desempenho.",
      en: "Built a smart meeting-room booking system from scratch, from the availability rules in the database to the interface teams use to book. Created AI agents to automate internal routines. Alongside that, I looked after the systems already in use: bug fixes, new features and performance tweaks.",
    },
    tags: ["Python", "TypeScript", "Supabase", "PostgreSQL", "Agentes de IA"],
  },
  {
    start: { pt: "2024", en: "2024" },
    end: null,
    role: { pt: "Desenvolvedor freelance", en: "Freelance developer" },
    org: {
      pt: "Clientes de cultura, marketing, arquitetura e varejo",
      en: "Clients in culture, marketing, architecture and retail",
    },
    text: {
      pt: "Para o Sesc, fiquei responsável por totens com IA em que o público tirava fotos ao lado de artistas gerados por IA. Depois vieram duas landing pages de tráfego pago para um escritório de arquitetura, feitas junto com a consultoria de marketing e o gestor de tráfego, um site institucional para advocacia criminal, um painel financeiro e comercial com 18 indicadores e 202 testes e uma página de direcionamento para loja.",
      en: "For Sesc, a Brazilian cultural institution, I was responsible for AI photo kiosks where visitors took pictures alongside AI-generated artists. Then came two paid-traffic landing pages for an architecture studio, built alongside its marketing consultancy and traffic manager, a website for a criminal law practice, a finance and sales dashboard with 18 indicators and 202 tests, and a link-in-bio page for a retailer.",
    },
    tags: ["Next.js", "React", "Tailwind", "Google Ads", "Meta Pixel", "IA generativa"],
  },
];

export const education: EducationItem[] = [
  {
    period: { pt: "3º semestre, em andamento", en: "3rd semester, in progress" },
    title: {
      pt: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      en: "Associate degree in Systems Analysis and Development",
    },
    org: { pt: "CEUB, Centro Universitário de Brasília", en: "CEUB, University Center of Brasília" },
    text: {
      pt: "Curso em paralelo ao trabalho. As disciplinas são as mesmas frentes dos meus projetos: Desenvolvimento de Interfaces (HTML, CSS, JavaScript) e UX/UI (pesquisa, wireframe e protótipo) viram a tela; Banco de Dados e Engenharia de Requisitos viram o esquema e as regras que moram no Postgres.",
      en: "Studied alongside work. The coursework maps onto my projects: Interface Development (HTML, CSS, JavaScript) and UX/UI (research, wireframing and prototyping) become the screen; Databases and Requirements Engineering become the schema and the rules that live in Postgres.",
    },
  },
  {
    period: { pt: "3 semestres cursados, em paralelo com tecnologia", en: "3 semesters completed, alongside tech" },
    title: { pt: "Ciências Contábeis", en: "Accounting" },
    org: { pt: "UnB, Universidade de Brasília", en: "UnB, University of Brasília" },
    text: {
      pt: "Aprovado no vestibular da UnB, cursei três semestres de contabilidade ao mesmo tempo em que já trabalhava com tecnologia. É de lá que vem a base para conversar com o financeiro sobre DRE, fluxo de caixa, contas a pagar e receber e regime de competência. Foi o que usei para desenhar o painel com 18 indicadores: eu entendia o que cada número significava antes de escrever a primeira linha.",
      en: "Admitted to UnB, I completed three semesters of accounting while already working in tech. That's where the grounding to talk with finance teams about P&L, cash flow, payables, receivables and accrual accounting comes from. It's what I used to design the 18-indicator dashboard: I understood what each number meant before writing the first line.",
    },
  },
];
