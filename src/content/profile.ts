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
  siteUrl: "https://rafaelbassan.vercel.app",

  role: { pt: "Desenvolvedor de software", en: "Software developer" },

  /** Título do hero. Quebra de linha com "\n". */
  headline: {
    pt: "Rotina manual\nvira software.",
    en: "Manual work\nbecomes software.",
  },
  /** Trecho da primeira linha do título que aparece em letra de mão. */
  headlineHand: { pt: "manual", en: "Manual work" },
  subheadline: {
    pt: "Construo plataformas internas, automações com IA e páginas que convertem, do banco de dados à interface que o time usa todo dia.",
    en: "I build internal platforms, AI automations and pages that convert, from the database to the interface the team uses every day.",
  },

  about: {
    pt: [
      "Sou desenvolvedor de software em Brasília. Desde 2024 construo sistemas para empresas, como freelancer e em equipe. Faço o sistema inteiro: o esquema no Postgres, as regras no servidor e a tela no navegador.",
      "Em 2026, boa parte do meu tempo foi para uma operadora de crédito rural. Construí a plataforma interna onde a equipe consulta calendário, mapa comercial e checklist de cada cliente, com a permissão de cada pessoa conferida no próprio banco. Para a mesma equipe, fiz um assistente de IA que lê WhatsApp, e-mail e ligações e deixa o CRM em dia três vezes por dia, sem ninguém digitar.",
      "Fora dali, entrei em projetos que pedem outro tipo de cuidado: landing pages de tráfego pago desenhadas junto com uma consultoria de marketing, onde cada clique tem custo, e um painel financeiro de código aberto em que 202 testes garantem que os 18 indicadores batem.",
      "Muito do que construo roda dentro de empresas e não pode ser aberto. Por isso cada projeto aqui vira um estudo de caso: o problema, o que eu fiz, as decisões no caminho e o resultado. Sem nome de cliente, e as ilustrações de sistemas internos usam dados fictícios.",
    ],
    en: [
      "I'm a software developer in Brasília, Brazil. Since 2024 I've been building systems for companies, freelance and in-house. I build the whole system: the schema in Postgres, the rules on the server and the screen in the browser.",
      "In 2026, much of my time went to a rural credit operator. I built the internal platform where the team checks the calendar, the sales map and each client's checklist, with every person's access checked inside the database itself. For the same team, I built an AI assistant that reads WhatsApp, e-mail and calls and keeps the CRM up to date three times a day, with nobody typing.",
      "Beyond that, I took on projects that need a different kind of care: paid-traffic landing pages designed alongside a marketing consultancy, where every click has a cost, and an open-source finance dashboard where 202 tests make sure the 18 indicators add up.",
      "Much of what I build runs inside companies and can't be opened up. So every project here becomes a case study: the problem, what I did, the decisions along the way and the outcome. No client names, and illustrations of internal systems use sample data.",
    ],
  },

  /**
   * Os 4 fatos mais fortes. Aparecem no "Sobre".
   * Cada um tem o termo para leigo e o detalhe técnico logo abaixo.
   */
  proofs: [
    {
      value: "202",
      href: "https://github.com/061bassan/enjoy-ai-finance/tree/main/src/domain",
      label: { pt: "Testes automatizados", en: "Automated tests" },
      detail: {
        pt: "Vitest. Cobrem o cálculo dos indicadores, o provider de dados e as validações. Código público.",
        en: "Vitest. Cover indicator maths, the data provider and validations. Public code.",
      },
    },
    {
      value: "18",
      href: "https://github.com/061bassan/enjoy-ai-finance#readme",
      label: { pt: "Indicadores em tempo real", en: "Real-time indicators" },
      detail: {
        pt: "Nenhum fica salvo. Receita, MRR, CAC, LTV, runway e os outros derivam dos lançamentos.",
        en: "None is stored. Revenue, MRR, CAC, LTV, runway and the rest derive from the entries.",
      },
    },
    {
      value: "28",
      label: { pt: "Ferramentas de IA em produção", en: "AI tools in production" },
      detail: {
        pt: "Servidor MCP em Python que o Claude usa para ler WhatsApp, e-mail e ligações e escrever no CRM. 75 testes.",
        en: "A Python MCP server Claude uses to read WhatsApp, e-mail and calls and write to the CRM. 75 tests.",
      },
    },
    {
      value: "77",
      label: { pt: "Migrations, 72 com rollback", en: "Migrations, 72 with rollback" },
      detail: {
        pt: "RLS em todas as tabelas: a interface só esconde, quem barra é o Postgres. Plataforma interna, código privado.",
        en: "RLS on every table: the UI only hides, Postgres is what blocks. Internal platform, private code.",
      },
    },
  ],

  /** "Como eu trabalho": posição, argumento e uma prova que abre o estudo de caso. */
  principles: [
    {
      icon: "shield",
      title: { pt: "A regra mora no banco, não na tela", en: "Rules live in the database, not the screen" },
      text: {
        pt: "Esconder um botão não protege nada: qualquer pessoa abre o DevTools e chama a API direto. Por isso a permissão é escrita no Postgres, como política de RLS, e a interface só esconde o que a pessoa já não poderia usar. Se a tela tiver um erro, o banco continua dizendo não.",
        en: "Hiding a button protects nothing: anyone can open DevTools and call the API directly. So permissions are written in Postgres, as RLS policies, and the UI only hides what the person couldn't use anyway. If the screen has a bug, the database still says no.",
      },
      example: {
        pt: "Na plataforma interna, toda tabela nasce com RLS e o acesso é restrito ao domínio da empresa, conferido dentro do próprio banco.",
        en: "In the internal platform, every table is born with RLS and access is restricted to the company domain, checked inside the database itself.",
      },
      caseId: "plataforma-credito-rural",
    },
    {
      icon: "dashed",
      title: { pt: "Ausência também é informação", en: "Missing data is information too" },
      text: {
        pt: "Zero e \"não sei\" são respostas diferentes, e quem decide em cima de um número precisa saber qual das duas está vendo. Valor ausente aparece como ausente, data estimada não vira compromisso e cada número diz de onde veio. Um chute bem formatado é pior que um espaço vazio.",
        en: "Zero and \"don't know\" are different answers, and whoever decides based on a number needs to know which one they're looking at. Missing values show as missing, estimated dates don't become commitments and every number says where it came from. A well-formatted guess is worse than an empty space.",
      },
      example: {
        pt: "No mapa comercial, cada registro é conferido contra a lista oficial do IBGE e guarda de onde veio e com que confiança. Valor ausente aparece como ausente, e a cobertura dos dados fica visível na tela.",
        en: "In the sales map, every record is checked against the official IBGE list and keeps its source and confidence. Missing values show as missing, and data coverage is visible on screen.",
      },
      caseId: "mapa-inadimplencia-rural",
    },
    {
      icon: "undo",
      title: { pt: "Toda automação tem caminho de volta", en: "Every automation has a way back" },
      text: {
        pt: "Antes de deixar um sistema escrever no lugar de alguém, eu decido como desfazer o que ele fizer. Reverter com facilidade é o que faz a equipe confiar, e confiança é o que mantém a automação ligada depois da primeira semana, quando aparece o primeiro erro inevitável.",
        en: "Before letting a system write on someone's behalf, I decide how to undo what it does. Easy reversal is what makes a team trust it, and trust is what keeps an automation switched on after the first week, when the first inevitable mistake shows up.",
      },
      example: {
        pt: "O assistente de IA registra cada ação e desfaz só o que ele mesmo fez, sem atropelar o que uma pessoa mudou depois. Na plataforma, 72 das 77 migrations nasceram com rollback.",
        en: "The AI assistant logs every action and undoes only what it did itself, without overriding what a person changed afterwards. In the platform, 72 of 77 migrations shipped with a rollback.",
      },
      caseId: "automacao-ia-operacao",
    },
    {
      icon: "target",
      title: { pt: "Resultado se mede onde o negócio sente", en: "Results are measured where the business feels them" },
      text: {
        pt: "Página de anúncio se mede em lead, não em visita. Painel financeiro se mede em número certo, não em gráfico bonito. Começo perguntando qual métrica o negócio usa para decidir e construo em volta dela, com um teste ou um evento que prove que funcionou.",
        en: "An ad page is measured in leads, not visits. A finance dashboard is measured in correct numbers, not pretty charts. I start by asking which metric the business uses to decide, and build around it, with a test or an event that proves it worked.",
      },
      example: {
        pt: "Nas landing pages, o clique é só um evento comum. A conversão dispara uma única vez, na página de obrigado, e é em cima dela que o gestor de tráfego otimiza a campanha.",
        en: "On the landing pages, a click is just a regular event. The conversion fires once, on the thank-you page, and that is what the traffic manager optimises the campaign on.",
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
      pt: "Toda empresa tem um processo que só funciona porque alguém lembra de fazer. É por ele que eu começo: entendo como roda hoje, construo em cima das ferramentas que a equipe já usa e deixo cada passo automático fácil de desfazer.",
      en: "Every company has a process that only works because someone remembers to do it. That's where I start: I learn how it runs today, build on the tools the team already uses and keep every automated step easy to undo.",
    },
  },

  seo: {
    title: {
      pt: "Rafael Bassan · Desenvolvedor de software",
      en: "Rafael Bassan · Software developer",
    },
    description: {
      pt: "Desenvolvedor de software (full stack) em Brasília: plataformas internas, automações com IA e landing pages com React, Next.js, TypeScript, Python e Supabase.",
      en: "Software developer (full stack) in Brasília, Brazil: internal platforms, AI automations and landing pages with React, Next.js, TypeScript, Python and Supabase.",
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
