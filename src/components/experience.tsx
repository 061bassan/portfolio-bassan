import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ConfirmText } from "@/components/confirm-text";
import { experience, education } from "@/content/experience";
import { ui } from "@/content/ui";
import type { Locale, Localized } from "@/lib/i18n";

export function Experience({ locale }: { locale: Locale }) {
  const period = (start: Localized, end: Localized | null) =>
    end ? `${start[locale]} ${ui.experience.to[locale]} ${end[locale]}` : `${ui.experience.since[locale]} ${start[locale]}`;

  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28" aria-labelledby="experience-title">
      <div className="container-site">
        <SectionHeading number="03" title={ui.sections.experience[locale]} id="experience-title" />

        <ol className="border-border relative ml-2 border-l sm:ml-0">
          {experience.map((item, i) => (
            <li key={item.role.pt + item.org.pt} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
              <span className="bg-accent ring-bg absolute top-1.5 -left-[5px] size-[9px] rounded-full ring-4" aria-hidden />
              <Reveal delay={i * 0.05}>
                <p className="font-mono-label text-faint">
                  <ConfirmText text={period(item.start, item.end)} />
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold">{item.role[locale]}</h3>
                <p className="text-accent mt-1 text-sm font-medium">
                  <ConfirmText text={item.org[locale]} />
                </p>
                <p className="text-muted mt-3 max-w-2xl leading-relaxed">
                  <ConfirmText text={item.text[locale]} />
                </p>
                {item.tags && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li key={tag} className="bg-surface-2 text-muted rounded-md px-2 py-1 font-mono text-[11px]">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-16">
          <h3 className="font-mono-label text-muted flex items-center gap-2">
            <GraduationCap className="size-4" aria-hidden />
            {ui.experience.education[locale]}
          </h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {education.map((item) => (
              <li key={item.title.pt} className="flex">
                <Reveal className="card w-full p-6">
                  <p className="font-mono-label text-faint">
                    {item.period[locale]}
                  </p>
                  <h4 className="font-display mt-2 text-xl font-semibold">
                    <ConfirmText text={item.title[locale]} />
                  </h4>
                  <p className="text-accent mt-1 text-sm font-medium">{item.org[locale]}</p>
                  {item.text && (
                    <p className="text-muted mt-3 text-sm leading-relaxed">
                      <ConfirmText text={item.text[locale]} />
                    </p>
                  )}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
