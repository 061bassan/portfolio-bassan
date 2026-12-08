import { ArrowRight, ArrowUpRight, CircleDashed, Lock, ShieldCheck, Target, Undo2 } from "lucide-react";
import { CountUp } from "@/components/count-up";
import { OpenCaseButton } from "@/components/open-case-button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

const principleIcons = { shield: ShieldCheck, dashed: CircleDashed, undo: Undo2, target: Target };

export function About({ locale }: { locale: Locale }) {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28" aria-labelledby="about-title">
      <div className="container-site">
        <SectionHeading number="01" title={ui.sections.about[locale]} id="about-title" />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-5">
            {profile.about[locale].map((paragraph, i) => (
              <p
                key={i}
                className={`leading-relaxed ${i === 0 ? "text-text text-xl sm:text-2xl" : "text-muted text-base sm:text-lg"}`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <h3 className="font-mono-label text-muted mb-4">{ui.about.proofsTitle[locale]}</h3>
            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
              {profile.proofs.map((p) => (
                <li key={p.value + p.label.pt} className="bg-surface relative flex flex-col p-5">
                  <span className="bg-accent absolute top-0 left-5 h-0.5 w-8 rounded-b" aria-hidden />
                  <p className="font-display text-accent mt-1 text-4xl font-semibold sm:text-5xl">
                    <CountUp value={p.value} />
                  </p>
                  <p className="text-text mt-1.5 text-sm font-medium">{p.label[locale]}</p>
                  <p className="text-muted mt-2 flex-1 text-xs leading-relaxed">{p.detail[locale]}</p>
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent mt-1.5 inline-flex items-center gap-1 self-start py-1.5 font-mono text-[11px] underline-offset-4 hover:underline"
                    >
                      {ui.about.verify[locale]}
                      <ArrowUpRight className="size-3" aria-hidden />
                    </a>
                  ) : (
                    <span className="text-faint mt-3 inline-flex items-center gap-1 font-mono text-[11px]">
                      <Lock className="size-3" aria-hidden />
                      {ui.projects.privateBadge[locale]}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="font-mono-label text-muted">{ui.about.principlesTitle[locale]}</h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {profile.principles.map((p, i) => {
              const Icon = principleIcons[p.icon];
              return (
                <li key={p.title.pt} className="min-w-0">
                  <Reveal delay={(i % 2) * 0.06} className="card card-hover flex h-full flex-col p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="border-border bg-surface-2 text-accent grid size-11 place-items-center rounded-xl border">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="font-mono-label text-faint">0{i + 1}</span>
                    </div>
                    <h4 className="font-display mt-6 text-xl leading-snug font-semibold sm:text-2xl">{p.title[locale]}</h4>
                    <p className="text-muted mt-3 text-[15px] leading-relaxed">{p.text[locale]}</p>

                    <div className="border-border mt-auto pt-6">
                      <div className="border-border border-t pt-5">
                        <p className="font-mono-label text-accent">{locale === "pt" ? "Na prática" : "In practice"}</p>
                        <p className="text-text/90 mt-2 text-sm leading-relaxed">{p.example[locale]}</p>
                        <OpenCaseButton
                          id={p.caseId}
                          className="text-muted hover:text-accent mt-2 inline-flex items-center gap-1.5 py-2 text-sm font-medium transition-colors"
                        >
                          {locale === "pt" ? "Ver estudo de caso" : "See case study"}
                          <ArrowRight className="size-4" aria-hidden />
                        </OpenCaseButton>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
