import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { RecentWork } from "@/components/recent-work";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function Hero({ locale }: { locale: Locale }) {
  const headline = profile.headline[locale].split("\n");

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24" aria-labelledby="hero-title">
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] -z-10 size-[720px] rounded-full opacity-80"
        style={{ background: "radial-gradient(circle, var(--glow), transparent 60%)" }}
        aria-hidden
      />

      <div className="container-site grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
          <p className="font-mono-label text-accent flex items-center gap-3">
            <span className="bg-accent inline-block size-1.5 rounded-full" aria-hidden />
            {profile.availability[locale]}
          </p>

          <h1
            id="hero-title"
            className="font-display mt-6 text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.02] tracking-[-0.03em] font-semibold"
          >
            {headline.map((line, i) => {
              const hand = profile.headlineHand[locale];
              const at = i === 0 ? line.indexOf(hand) : -1;
              return (
                <span key={i} className={`block ${i === headline.length - 1 ? "text-accent" : ""}`}>
                  {at < 0 ? (
                    line
                  ) : (
                    <>
                      {line.slice(0, at)}
                      <HandWord>{hand}</HandWord>
                      {line.slice(at + hand.length)}
                    </>
                  )}
                </span>
              );
            })}
          </h1>

          <p className="text-muted mt-7 max-w-xl text-lg leading-relaxed sm:text-xl">
            <span className="text-text font-medium">{profile.name}</span>, {profile.role[locale].toLowerCase()}.{" "}
            {profile.subheadline[locale]}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="bg-accent text-accent-contrast inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium transition-transform duration-300 ease-[var(--ease-expo)] hover:-translate-y-0.5"
            >
              {ui.hero.cta[locale]}
              <ArrowDown className="size-4" />
            </a>
            <a
              href="#contact"
              className="border-border hover:border-border-strong text-text inline-flex h-12 items-center gap-2 rounded-full border px-6 text-sm font-medium transition-colors"
            >
              {ui.hero.ctaSecondary[locale]}
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div className="text-muted mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4" aria-hidden />
              {profile.location[locale]}
            </span>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-text -my-2.5 inline-flex items-center gap-2 py-2.5 transition-colors"
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-text -my-2.5 inline-flex items-center gap-2 py-2.5 transition-colors"
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="w-full min-w-0 max-w-md justify-self-start sm:max-w-none lg:justify-self-end">
          <RecentWork locale={locale} />
        </div>
      </div>
    </section>
  );
}

/** A parte da rotina que ainda é feita à mão: letra cursiva e um sublinhado de caneta que se desenha. */
function HandWord({ children }: { children: string }) {
  return (
    <span className="hand-word">
      {children}
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden className="hand-stroke">
        <path d="M3 13 C 40 6, 80 16, 120 9 S 180 7, 197 11" pathLength={1} />
      </svg>
    </span>
  );
}
