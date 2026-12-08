import type { Localized } from "@/lib/i18n";

/**
 * Textos de interface (menu, botões, rótulos).
 * Os textos de conteúdo (apresentação, projetos, experiência) ficam nos outros arquivos desta pasta.
 */
export const ui = {
  nav: {
    about: { pt: "Sobre", en: "About" },
    projects: { pt: "Projetos", en: "Work" },
    experience: { pt: "Experiência", en: "Experience" },
    skills: { pt: "Habilidades", en: "Skills" },
    contact: { pt: "Contato", en: "Contact" },
    menuOpen: { pt: "Abrir menu", en: "Open menu" },
    menuClose: { pt: "Fechar menu", en: "Close menu" },
    skipToContent: { pt: "Pular para o conteúdo", en: "Skip to content" },
    localeSwitch: { pt: "Switch to English", en: "Mudar para português" },
  },
  hero: {
    cta: { pt: "Ver projetos", en: "See work" },
    ctaSecondary: { pt: "Falar comigo", en: "Get in touch" },
  },
  sections: {
    about: { pt: "Sobre", en: "About" },
    projects: { pt: "Projetos", en: "Selected work" },
    experience: { pt: "Experiência", en: "Experience" },
    skills: { pt: "Habilidades", en: "Skills & stack" },
    contact: { pt: "Contato", en: "Contact" },
  },
  about: {
    proofsTitle: { pt: "Fatos que dá para conferir", en: "Facts you can verify" },
    verify: { pt: "Conferir no GitHub", en: "Verify on GitHub" },
    principlesTitle: { pt: "Como eu trabalho", en: "How I work" },
  },
  projects: {
    privateBadge: { pt: "Código privado", en: "Private code" },
    publicBadge: { pt: "Código aberto", en: "Open source" },
    client: { pt: "Para", en: "For" },
    openCase: { pt: "Ler estudo de caso", en: "Read case study" },
    repo: { pt: "Repositório", en: "Repository" },
    demo: { pt: "Abrir demo", en: "Open demo" },
    landing: { pt: "Landing page", en: "Landing page" },
    site: { pt: "Ver no ar", en: "View live" },
    site2: { pt: "Segunda página", en: "Second page" },
    liveBadge: { pt: "No ar", en: "Live" },
    gallery: { pt: "Telas", en: "Screens" },
    liveNote: {
      pt: "Código privado do cliente. As telas são do site publicado; nenhum dado interno aparece aqui.",
      en: "Client's private code. Screens are from the published site; no internal data is shown here.",
    },
    illustrationNote: {
      pt: "As imagens deste projeto são ilustrações com dados fictícios.",
      en: "Images for this project are illustrations with sample data.",
    },
    close: { pt: "Fechar", en: "Close" },
    problem: { pt: "O problema", en: "The problem" },
    solution: { pt: "O que construí", en: "What I built" },
    decisions: { pt: "Decisões", en: "Decisions" },
    result: { pt: "Resultado", en: "Outcome" },
    facts: { pt: "Em números", en: "By the numbers" },
    stack: { pt: "Tecnologias", en: "Technologies" },
    architecture: { pt: "Arquitetura", en: "Architecture" },
    code: { pt: "Trecho real do código", en: "Real code excerpt" },
    viewFile: { pt: "Ver arquivo no GitHub", en: "View file on GitHub" },
    ndaNote: {
      pt: "Projeto interno sob confidencialidade. Nomes, dados e telas reais não aparecem aqui; as imagens são ilustrações com dados fictícios.",
      en: "Confidential internal project. Real names, data and screens are not shown here; images are illustrations with sample data.",
    },
    placeholderAlt: {
      pt: "Ilustração abstrata do projeto",
      en: "Abstract illustration of the project",
    },
  },
  experience: {
    since: { pt: "Desde", en: "Since" },
    to: { pt: "a", en: "to" },
    education: { pt: "Formação", en: "Education" },
  },
  contact: {
    copy: { pt: "Clique para copiar", en: "Click to copy" },
    copied: { pt: "Copiado!", en: "Copied!" },
  },
  footer: {
    madeIn: { pt: "Feito em Brasília", en: "Made in Brasília" },
    backToTop: { pt: "Voltar ao topo", en: "Back to top" },
  },
} satisfies Record<string, Record<string, Localized>>;
