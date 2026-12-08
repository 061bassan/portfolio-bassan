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
      pt: "Construí as plataformas internas da operação de crédito rural: calendário de vencimentos, mapa comercial com dados públicos, checklist por cliente e área administrativa, com RLS em todas as tabelas. Também automatizei a atualização do CRM a partir de WhatsApp, e-mail e ligações.",
      en: "Built the rural credit operation's internal platforms: a due-date calendar, a sales map with public data, per-client checklists and an admin area, with RLS on every table. I also automated the CRM updates from WhatsApp, e-mail and calls.",
    },
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Python", "MCP", "Claude"],
  },
  {
    start: { pt: "Fim de 2025", en: "Late 2025" },
    end: { pt: "jul 2026", en: "Jul 2026" },
    role: { pt: "Desenvolvedor Júnior (PJ)", en: "Junior Developer (contractor)" },
    org: { pt: "Holding In.Pacto", en: "Holding In.Pacto" },
    text: {
      pt: "Desenvolvi do zero um sistema de reserva de salas, da regra de disponibilidade no banco à interface. Também mantive os sistemas em uso, com correções, funcionalidades novas e ajustes de desempenho, e automatizei rotinas internas.",
      en: "Built a meeting-room booking system from scratch, from the availability rules in the database to the interface. I also maintained the systems in use, with fixes, new features and performance tweaks, and automated internal routines.",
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
      pt: "Landing pages de tráfego pago para um escritório de arquitetura, um site para advocacia criminal, um painel financeiro com 202 testes e uma página de links para loja. Para o Sesc, cuidei de totens em que o público tirava fotos ao lado de artistas gerados por IA.",
      en: "Paid-traffic landing pages for an architecture studio, a website for a criminal law practice, a finance dashboard with 202 tests and a link page for a retailer. For Sesc, a Brazilian cultural institution, I ran photo kiosks where visitors posed alongside AI-generated artists.",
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
      pt: "Curso em paralelo ao trabalho. Interfaces e UX/UI viram a tela; Banco de Dados e Engenharia de Requisitos viram o esquema e as regras no Postgres.",
      en: "Studied alongside work. Interfaces and UX/UI become the screen; Databases and Requirements Engineering become the schema and the rules in Postgres.",
    },
  },
  {
    period: { pt: "3 semestres cursados, em paralelo com tecnologia", en: "3 semesters completed, alongside tech" },
    title: { pt: "Ciências Contábeis", en: "Accounting" },
    org: { pt: "UnB, Universidade de Brasília", en: "UnB, University of Brasília" },
    text: {
      pt: "Cursei três semestres enquanto já trabalhava com tecnologia. Daí vem a base para conversar com o financeiro sobre DRE, fluxo de caixa e regime de competência, que usei para desenhar o painel de 18 indicadores.",
      en: "I completed three semesters while already working in tech. That's where my grounding in P&L, cash flow and accrual accounting comes from, which I used to design the 18-indicator dashboard.",
    },
  },
];
