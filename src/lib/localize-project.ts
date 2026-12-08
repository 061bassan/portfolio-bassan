import type { Project } from "@/content/projects";
import type { Locale } from "@/lib/i18n";

/** Projeto já resolvido para um idioma: é o que vai para os componentes cliente. */
export interface LocalizedProject {
  id: string;
  year: string;
  kind: Project["kind"];
  client: string;
  title: string;
  summary: string;
  tags: string[];
  image: string;
  gallery: { src: string; alt: string }[];
  featured: boolean;
  links?: Project["links"];
  facts: string[];
  problem: string;
  solution: string;
  decisions: { title: string; text: string }[];
  result: string;
  diagram?: Project["diagram"];
  code?: Project["code"];
}

export function localizeProject(p: Project, locale: Locale): LocalizedProject {
  return {
    id: p.id,
    year: p.year,
    kind: p.kind,
    client: p.client[locale],
    title: p.title[locale],
    summary: p.summary[locale],
    tags: p.tags,
    image: p.image,
    gallery: (p.gallery ?? []).map((g) => ({ src: g.src, alt: g.alt[locale] })),
    featured: Boolean(p.featured),
    links: p.links,
    facts: p.facts[locale],
    problem: p.caseStudy.problem[locale],
    solution: p.caseStudy.solution[locale],
    decisions: p.caseStudy.decisions.map((d) => ({ title: d.title[locale], text: d.text[locale] })),
    result: p.caseStudy.result[locale],
    diagram: p.diagram,
    code: p.code,
  };
}
