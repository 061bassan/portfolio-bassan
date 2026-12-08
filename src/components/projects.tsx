import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";
import { CaseStudyHost } from "@/components/case-study-host";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { localizeProject } from "@/lib/localize-project";
import type { Locale } from "@/lib/i18n";

export function Projects({ locale }: { locale: Locale }) {
  const lead =
    locale === "pt"
      ? "Automação com IA, plataformas internas, painéis e páginas de conversão. Cada um vira um estudo de caso: problema, o que construí, decisões e resultado."
      : "AI automation, internal platforms, dashboards and conversion pages. Each one becomes a case study: problem, what I built, decisions and outcome.";

  // Destaques ocupam a linha toda; o último também, se sobrar sozinho na grade de 2
  const regular = projects.filter((p) => !p.featured).length;
  const lastRegularId = [...projects].reverse().find((p) => !p.featured)?.id;

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-28" aria-labelledby="projects-title">
      <div className="container-site">
        <div className="relative">
          <SectionHeading number="02" title={ui.sections.projects[locale]} lead={lead} id="projects-title" />
          <MarginNote text={locale === "pt" ? "Comece por este" : "Start with this one"} />
        </div>

        <ul className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => {
            const wide = Boolean(project.featured) || (regular % 2 === 1 && project.id === lastRegularId);
            return (
              <li key={project.id} className={`min-w-0 ${wide ? "md:col-span-2" : ""}`}>
                <Reveal delay={(i % 2) * 0.05} className="h-full">
                  <ProjectCard project={localizeProject(project, locale)} locale={locale} wide={wide} />
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>

      <CaseStudyHost locale={locale} />
    </section>
  );
}


/** Anotação de margem, à mão: aponta o primeiro estudo de caso. Só em tela larga. */
function MarginNote({ text }: { text: string }) {
  return (
    <div className="reveal hand-note pointer-events-none absolute right-0 -bottom-6 hidden select-none xl:block" aria-hidden>
      <span className="hand-note-text">{text}</span>
      <svg viewBox="0 0 120 70" className="hand-note-arrow">
        <path d="M108 6 C 96 34, 70 52, 22 58" pathLength={1} />
        <path d="M34 48 L 20 58 L 36 66" pathLength={1} />
      </svg>
    </div>
  );
}
