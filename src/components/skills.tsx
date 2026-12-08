import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skills } from "@/content/skills";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

/** Ícone do sprite estático (um arquivo em cache, nada de SVG repetido no HTML). */
function StackIcon({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden focusable="false">
      <use href={`/icons/stack.svg#${id}`} />
    </svg>
  );
}

export function Skills({ locale }: { locale: Locale }) {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28" aria-labelledby="skills-title">
      <div className="container-site">
        <SectionHeading number="04" title={ui.sections.skills[locale]} id="skills-title" />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skills.map((group, i) => (
            <Reveal
              key={group.title.pt}
              delay={(i % 3) * 0.06}
              className={`card p-6 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
            >
              <h3 className="font-display flex items-center gap-3 text-lg font-semibold">
                <span className="border-border text-accent bg-surface-2 inline-flex size-9 items-center justify-center rounded-xl border">
                  <StackIcon id={group.icon} className="size-[18px]" />
                </span>
                {group.title[locale]}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="border-border hover:border-accent text-text group/skill inline-flex items-center gap-2 rounded-full border py-1.5 pr-3 pl-2.5 text-sm transition-colors"
                  >
                    <StackIcon
                      id={item.icon}
                      className="text-muted group-hover/skill:text-accent size-4 shrink-0 transition-colors"
                    />
                    {item.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
