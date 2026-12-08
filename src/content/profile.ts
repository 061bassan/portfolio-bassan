import type { Localized } from "@/lib/i18n";

/**
 * Dados pessoais e textos de apresentação.
 * Edite aqui nome, headline, contatos e os parágrafos do "Sobre".
 */
export const profile = {
  name: "Rafael Bassan",
  location: { pt: "Brasília, DF", en: "Brasília, Brazil" },
  availability: {
    pt: "Disponível para projetos",
    en: "Available for projects",
  },
  /** URL pública do site. Troque quando tiver domínio próprio. */
  siteUrl: "https://bassan.site",

  role: { pt: "Desenvolvedor de software", en: "Software developer" },

  /** Título do hero. Quebra de linha com "\n". */
  headline: {
    pt: "Rotina manual\nvira software.",
    en: "Manual work\nbecomes software.",
  },
  /** Trecho da primeira linha do título que aparece em letra de mão. */
  headlineHand: { pt: "manual", en: "Manual work" },
  subheadline: {
    pt: "Desenvolvo soluções em software sob medida, de ponta a ponta: plataformas internas, sites que convertem e automações, do banco de dados à tela que o time usa todo dia.",
    en: "I build custom software solutions end to end: internal platforms, sites that convert and automations, from the database to the screen the team uses every day.",
  },

  about: {
    pt: [
      "Sou desenvolvedor de software em Brasília e, desde 2024, construo sistemas para empresas. Cuido do sistema inteiro: o esquema no Postgres, as regras no servidor e a tela no navegador.",
      "Em 2026, a maior parte do meu tempo foi para uma operadora de crédito rural. Construí a plataforma interna da equipe, com calendário, mapa comercial e checklist por cliente, e a permissão de cada pessoa conferida no próprio banco. Depois, automatizei a atualização do CRM a partir de WhatsApp, e-mail e ligações.",
      "Também fiz landing pages de tráfego pago com uma consultoria de marketing e um painel financeiro de código aberto com 202 testes.",
      "Boa parte desse trabalho é confidencial, então cada projeto aqui vira um estudo de caso, sem nome de cliente e com dados fictícios nas ilustrações.",
    ],
    en: [
      "I'm a software developer in Brasília, Brazil, and since 2024 I've been building systems for companies. I handle the whole system: the schema in Postgres, the rules on the server and the screen in the browser.",
      "In 2026, most of my time went to a rural credit operator. I built the team's internal platform, with a calendar, a sales map and per-client checklists, and every person's access checked inside the database itself. Then I automated the CRM updates from WhatsApp, e-mail and calls.",
      "I also built paid-traffic landing pages with a marketing consultancy and an open-source finance dashboard with 202 tests.",
      "Much of this work is confidential, so every project here becomes a case study, with no client names and sample data in the illustrations.",
    ],
  },

  /**
   * Os 4 fatos mais fortes. Aparecem no "Sobre".
   * Cada um tem o termo para leigo e o detalhe técnico logo abaixo.
   */
  proofs: [
    {
      value: "77",
      label: { pt: "Migrations, 72 com rollback", en: "Migrations, 72 with rollback" },
      detail: {
        pt: "RLS em todas as tabelas: quem barra o acesso é o Postgres, não a tela. Código privado.",
        en: "RLS on every table: Postgres blocks access, not the screen. Private code.",
      },
    },
    {
      value: "202",
      href: "https://github.com/061bassan/enjoy-ai-finance/tree/main/src/domain",
      label: { pt: "Testes automatizados", en: "Automated tests" },
      detail: {
        pt: "Vitest, cobrindo cálculos, dados e validações. Código público.",
        en: "Vitest, covering calculations, data and validations. Public code.",
      },
    },
    {
      value: "18",
      href: "https://github.com/061bassan/enjoy-ai-finance#readme",
      label: { pt: "Indicadores em tempo real", en: "Real-time indicators" },
      detail: {
        pt: "Nenhum fica salvo: receita, MRR, CAC, LTV e runway saem dos lançamentos.",
        en: "None is stored: revenue, MRR, CAC, LTV and runway derive from the entries.",
      },
    },
    {
      value: "28",
      label: { pt: "Ferramentas no assistente do CRM", en: "Tools in the CRM assistant" },
      detail: {
        pt: "Servidor em Python que lê WhatsApp, e-mail e ligações e escreve no CRM. 75 testes.",
        en: "A Python server that reads WhatsApp, e-mail and calls and writes to the CRM. 75 tests.",
      },
    },
  ],

  /** "Como eu trabalho": posição, argumento e uma prova que abre o estudo de caso. */
  principles: [
    {
      icon: "shield",
      title: { pt: "A regra mora no banco, não na tela", en: "Rules live in the database, not the screen" },
      text: {
        pt: "Esconder um botão não protege nada: qualquer pessoa chama a API direto. Por isso a permissão fica no Postgres, como política de RLS, e a tela só esconde o que a pessoa já não poderia usar.",
        en: "Hiding a button protects nothing: anyone can call the API directly. So permissions live in Postgres, as RLS policies, and the screen only hides what the person couldn't use anyway.",
      },
      example: {
        pt: "Na plataforma interna, toda tabela nasce com RLS e só entra quem tem e-mail da empresa, conferido no banco.",
        en: "In the internal platform, every table is born with RLS and only company e-mails get in, checked in the database.",
      },
      caseId: "plataforma-credito-rural",
    },
    {
      icon: "dashed",
      title: { pt: "Ausência também é informação", en: "Missing data is information too" },
      text: {
        pt: "Zero e \"não sei\" são respostas diferentes. Valor ausente aparece como ausente, data estimada não vira compromisso e cada número diz de onde veio.",
        en: "Zero and \"don't know\" are different answers. Missing values show as missing, estimated dates don't become commitments and every number says where it came from.",
      },
      example: {
        pt: "No mapa comercial, cada registro é conferido contra a lista oficial do IBGE, e a cobertura dos dados fica visível na tela.",
        en: "In the sales map, every record is checked against the official IBGE list, and data coverage is visible on screen.",
      },
      caseId: "mapa-inadimplencia-rural",
    },
    {
      icon: "undo",
      title: { pt: "Toda automação tem caminho de volta", en: "Every automation has a way back" },
      text: {
        pt: "Antes de deixar um sistema escrever no lugar de alguém, decido como desfazer o que ele fizer. É isso que faz a equipe confiar e manter a automação ligada depois do primeiro erro.",
        en: "Before letting a system write on someone's behalf, I decide how to undo what it does. That's what makes a team trust it and keep it switched on after the first mistake.",
      },
      example: {
        pt: "No assistente do CRM, cada ação fica registrada e pode ser desfeita sem atropelar o que uma pessoa mudou depois.",
        en: "In the CRM assistant, every action is logged and can be undone without overriding what a person changed afterwards.",
      },
      caseId: "automacao-ia-operacao",
    },
    {
      icon: "target",
      title: { pt: "Resultado se mede onde o negócio sente", en: "Results are measured where the business feels them" },
      text: {
        pt: "Página de anúncio se mede em lead, não em visita; painel financeiro, em número certo. Começo pela métrica que o negócio usa para decidir e construo em volta dela.",
        en: "An ad page is measured in leads, not visits; a finance dashboard, in correct numbers. I start from the metric the business uses to decide and build around it.",
      },
      example: {
        pt: "Nas landing pages, a conversão dispara uma única vez, na página de obrigado, e é nela que o gestor de tráfego otimiza a campanha.",
        en: "On the landing pages, the conversion fires once, on the thank-you page, and that's what the traffic manager optimises on.",
      },
      caseId: "landing-pages-arquitetura",
    },
  ],

  contact: {
    email: "devbassanlopes@gmail.com",
    github: "https://github.com/061bassan",
    linkedin: "https://www.linkedin.com/in/rafael-lopes-bassan-b5a1a53a9/",
    title: {
      pt: "Qual rotina da sua\nequipe devia ser software?",
      en: "Which of your team's routines\nshould be software?",
    },
    text: {
      pt: "Toda empresa tem um processo que só funciona porque alguém lembra de fazer. Começo por ele: entendo como roda hoje e construo em cima das ferramentas que a equipe já usa.",
      en: "Every company has a process that only works because someone remembers to do it. That's where I start: I learn how it runs today and build on the tools the team already uses.",
    },
  },

  seo: {
    title: {
      pt: "Rafael Bassan · Desenvolvedor de software",
      en: "Rafael Bassan · Software developer",
    },
    description: {
      pt: "Desenvolvedor de software full stack em Brasília: plataformas internas, landing pages e automações com React, Next.js, TypeScript, Python e Supabase.",
      en: "Full stack software developer in Brasília, Brazil: internal platforms, landing pages and automations with React, Next.js, TypeScript, Python and Supabase.",
    },
  },
} satisfies {
  name: string;
  location: Localized;
  availability: Localized;
  siteUrl: string;
  role: Localized;
  headline: Localized;
  headlineHand: Localized;
  subheadline: Localized;
  about: Localized<string[]>;
  proofs: { value: string; href?: string; label: Localized; detail: Localized }[];
  principles: {
    icon: "shield" | "dashed" | "undo" | "target";
    title: Localized;
    text: Localized;
    example: Localized;
    caseId: string;
  }[];
  contact: {
    email: string;
    github: string;
    linkedin: string;
    title: Localized;
    text: Localized;
  };
  seo: { title: Localized; description: Localized };
};
