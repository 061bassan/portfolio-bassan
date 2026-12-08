"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Globe, Lock, X } from "lucide-react";
import { Diagram } from "@/components/diagrams";
import { ui } from "@/content/ui";
import { projects } from "@/content/projects";
import { localizeProject } from "@/lib/localize-project";
import type { Locale } from "@/lib/i18n";

interface CaseStudyDialogProps {
  projectId: string | null;
  locale: Locale;
  onClose: () => void;
}

/** Usa <dialog> nativo: foco preso, Esc fecha, foco volta ao card ao fechar. */
export default function CaseStudyDialog({ projectId, locale, onClose }: CaseStudyDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const source = projectId ? projects.find((p) => p.id === projectId) : undefined;
  const project = source ? localizeProject(source, locale) : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
      document.querySelector(".ambient")?.classList.add("is-paused");
    } else if (!project && dialog.open) {
      dialog.close();
    }
    return () => {
      document.body.style.overflow = "";
      document.querySelector(".ambient")?.classList.remove("is-paused");
    };
  }, [project]);

  const t = ui.projects;
  let n = 0;
  const num = () => `0${++n}`;

  return (
    <dialog
      ref={ref}
      className="case-study"
      aria-labelledby="case-title"
      onClose={onClose}
      onClick={(e) => {
        // Clique fora do painel fecha: no próprio <dialog> ou na camada que centraliza o painel
        const t = e.target as HTMLElement;
        if (t === ref.current || t.dataset.backdrop !== undefined) onClose();
      }}
    >
      {project && (
        <div data-backdrop className="flex h-full items-end justify-center sm:items-center sm:p-6">
          <div className="case-panel bg-bg-elevated border-border relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[var(--radius-lg)] border sm:max-h-[88vh] sm:rounded-[var(--radius-lg)]">
            <div className="border-border flex items-center justify-between border-b px-5 py-3 sm:px-8">
              <span className="font-mono-label text-faint">
                {project.year} · {t.client[locale]}{" "}
                <span className="text-muted normal-case tracking-normal">{project.client}</span>
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close[locale]}
                className="text-muted hover:text-text hover:bg-surface-2 inline-flex size-9 items-center justify-center rounded-full transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* tabIndex: quem usa teclado consegue rolar o conteúdo com as setas */}
            <div tabIndex={0} className="overflow-y-auto px-5 pt-6 pb-8 focus-visible:outline-offset-[-2px] sm:px-8">
              <img
                src={project.image}
                alt={project.title}
                width={1600}
                height={1000}
                decoding="async"
                fetchPriority="high"
                className="border-border mb-6 aspect-[16/10] w-full rounded-[var(--radius-md)] border object-cover"
              />
              <h2 id="case-title" className="font-display text-3xl leading-tight font-semibold sm:text-4xl">
                {project.title}
              </h2>
              <p className="text-muted mt-3 text-base leading-relaxed">{project.summary}</p>

              <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.facts[locale]}>
                {project.facts.map((f) => (
                  <li key={f} className="border-accent/40 text-accent rounded-full border px-3 py-1 font-mono text-xs">
                    {f}
                  </li>
                ))}
              </ul>

              {project.kind === "private" && (
                <p className="text-faint mt-4 flex items-start gap-2 text-xs leading-relaxed">
                  {project.links?.site ? (
                    <Globe className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                  ) : (
                    <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                  )}
                  {project.links?.site ? t.liveNote[locale] : t.ndaNote[locale]}
                </p>
              )}

              {project.links && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.links.site && (
                    <LinkButton href={project.links.site} primary>
                      {t.site[locale]}
                    </LinkButton>
                  )}
                  {project.links.site2 && <LinkButton href={project.links.site2}>{t.site2[locale]}</LinkButton>}
                  {project.links.demo && (
                    <LinkButton href={project.links.demo} primary>
                      {t.demo[locale]}
                    </LinkButton>
                  )}
                  {project.links.repo && <LinkButton href={project.links.repo}>{t.repo[locale]}</LinkButton>}
                  {project.links.landing && <LinkButton href={project.links.landing}>{t.landing[locale]}</LinkButton>}
                </div>
              )}

              <dl className="mt-8 space-y-8">
                <Row label={t.problem[locale]} n={num()}>
                  <p>{project.problem}</p>
                </Row>
                <Row label={t.solution[locale]} n={num()}>
                  <p>{project.solution}</p>
                </Row>

                {project.gallery.length > 0 && (
                  <Row label={t.gallery[locale]} n={num()}>
                    <ul className="grid gap-4">
                      {project.gallery.map((g) => (
                        <li key={g.src}>
                          <figure>
                            <img
                              src={g.src}
                              alt={g.alt}
                              width={1600}
                              height={1000}
                              loading="lazy"
                              decoding="async"
                              className="border-border aspect-[16/10] w-full rounded-[var(--radius-md)] border object-cover"
                            />
                            <figcaption className="text-muted mt-2 text-xs leading-relaxed">{g.alt}</figcaption>
                          </figure>
                        </li>
                      ))}
                    </ul>
                  </Row>
                )}

                {project.diagram && (
                  <Row label={t.architecture[locale]} n={num()}>
                    <div className="bg-surface rounded-[var(--radius-md)] border border-[var(--border)] p-3">
                      <Diagram id={project.diagram} locale={locale} />
                    </div>
                  </Row>
                )}

                <Row label={t.decisions[locale]} n={num()}>
                  <ul className="space-y-4">
                    {project.decisions.map((d) => (
                      <li key={d.title} className="border-border border-l-2 pl-4">
                        <p className="text-text font-medium">{d.title}</p>
                        <p className="text-muted mt-1 text-sm leading-relaxed">{d.text}</p>
                      </li>
                    ))}
                  </ul>
                </Row>

                {project.code && (
                  <Row label={t.code[locale]} n={num()}>
                    <figure className="bg-surface overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)]">
                      <figcaption className="border-border flex items-center justify-between gap-3 border-b px-3 py-2 font-mono text-[11px]">
                        <span className="text-muted truncate">{project.code.file}</span>
                        <a href={project.code.url} target="_blank" rel="noreferrer" className="text-accent shrink-0 hover:underline">
                          {t.viewFile[locale]} ↗
                        </a>
                      </figcaption>
                      <pre className="text-text overflow-x-auto p-3 font-mono text-[12px] leading-relaxed">
                        <code>{project.code.lines}</code>
                      </pre>
                    </figure>
                  </Row>
                )}

                <Row label={t.result[locale]} n={num()}>
                  <p>{project.result}</p>
                </Row>

                <Row label={t.stack[locale]} n={num()}>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="bg-surface-2 text-muted rounded-md px-2 py-1 font-mono text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Row>
              </dl>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Row({ label, n, children }: { label: string; n: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[140px_1fr] sm:gap-6">
      <dt className="font-mono-label text-accent">
        <span className="text-faint mr-2">{n}</span>
        {label}
      </dt>
      <dd className="text-text text-[15px] leading-relaxed">{children}</dd>
    </div>
  );
}

function LinkButton({ href, primary, children }: { href: string; primary?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors ${
        primary ? "bg-accent text-accent-contrast" : "border-border hover:border-border-strong text-text border"
      }`}
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden />
    </a>
  );
}
