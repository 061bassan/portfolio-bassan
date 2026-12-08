import { ArrowUpRight, Images, Lock, Unlock } from "lucide-react";
import { CaseStudyTrigger } from "@/components/case-study-trigger";
import { ui } from "@/content/ui";
import type { LocalizedProject } from "@/lib/localize-project";
import type { Locale } from "@/lib/i18n";

interface ProjectCardProps {
  project: LocalizedProject;
  locale: Locale;
  /** Card largo (imagem ao lado do texto no desktop). */
  wide?: boolean;
}

export function ProjectCard({ project, locale, wide = false }: ProjectCardProps) {
  const isPrivate = project.kind === "private";
  const isLive = Boolean(project.links?.site);
  const t = ui.projects;

  return (
    <article className={`card card-hover group flex h-full flex-col overflow-hidden ${wide ? "md:flex-row" : ""}`}>
      <div className={`bg-surface-2 relative overflow-hidden ${wide ? "md:flex md:w-[58%] md:shrink-0 md:items-center" : ""}`}>
        <img
          src={project.image}
          alt={project.title}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.035]"
        />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span
            className={`font-mono-label inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] ${
              isPrivate ? "border-gold/40 bg-bg text-gold" : "border-cyan/40 bg-bg text-cyan"
            }`}
          >
            {isPrivate ? <Lock className="size-3" aria-hidden /> : <Unlock className="size-3" aria-hidden />}
            {isPrivate ? t.privateBadge[locale] : t.publicBadge[locale]}
          </span>
          {isLive && (
            <span className="font-mono-label border-cyan/40 bg-bg text-cyan inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px]">
              <span className="live-dot" aria-hidden />
              {t.liveBadge[locale]}
            </span>
          )}
        </div>
        {project.gallery.length > 0 && (
          <span className="font-mono-label bg-bg/90 text-muted absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px]">
            <Images className="size-3" aria-hidden />
            {project.gallery.length + 1} {t.gallery[locale].toLowerCase()}
          </span>
        )}
      </div>

      <div className={`flex min-w-0 flex-1 flex-col p-6 ${wide ? "md:p-8 lg:p-10" : ""}`}>
        <div className="font-mono-label text-faint flex items-start justify-between gap-4">
          <span>{project.year}</span>
          <span className="text-right leading-snug normal-case tracking-normal">
            {t.client[locale]} {project.client}
          </span>
        </div>

        <h3 className={`font-display mt-3 leading-tight font-semibold ${wide ? "text-2xl lg:text-[1.9rem]" : "text-2xl"}`}>
          {project.title}
        </h3>
        <p className="text-muted mt-3 text-sm leading-relaxed sm:text-base">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t.facts[locale]}>
          {project.facts.slice(0, wide ? 4 : 3).map((fact) => (
            <li key={fact} className="border-accent/40 text-accent rounded-full border px-2.5 py-1 font-mono text-[11px]">
              {fact}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 pt-4">
          <CaseStudyTrigger id={project.id} label={t.openCase[locale]} />
          {project.links?.site && <ExternalLink href={project.links.site}>{t.site[locale]}</ExternalLink>}
          {project.links?.demo && <ExternalLink href={project.links.demo}>{t.demo[locale]}</ExternalLink>}
          {project.links?.repo && <ExternalLink href={project.links.repo}>{t.repo[locale]}</ExternalLink>}
        </div>
      </div>
    </article>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-muted hover:text-text inline-flex items-center gap-1 py-2 text-sm transition-colors"
    >
      {children}
      <ArrowUpRight className="size-3.5" aria-hidden />
    </a>
  );
}
