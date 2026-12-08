"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function Contact({ locale }: { locale: Locale }) {
  const [copied, setCopied] = useState(false);
  const title = profile.contact.title[locale].split("\n");

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="container-site">
        <SectionHeading number="05" title={ui.sections.contact[locale]} id="contact-title" />

        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div
            className="pointer-events-none absolute -right-20 -bottom-32 size-[560px] rounded-full opacity-80"
            style={{ background: "radial-gradient(circle, var(--glow), transparent 60%)" }}
            aria-hidden
          />
          <Reveal>
            <h3 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[1] font-semibold">
              {title.map((line, i) => (
                <span key={i} className={`block text-balance ${i === title.length - 1 ? "text-accent" : ""}`}>
                  {line}
                </span>
              ))}
            </h3>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-muted mt-6 max-w-xl text-lg leading-relaxed">{profile.contact.text[locale]}</p>
          </Reveal>

          <Reveal delay={0.16} className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={copyEmail}
              className="border-border hover:border-accent group inline-flex items-center justify-between gap-4 rounded-full border px-5 py-3 text-left transition-colors sm:min-w-[340px]"
            >
              <span className="flex flex-col">
                <span className="font-mono-label text-faint text-[10px]" aria-live="polite">
                  {copied ? ui.contact.copied[locale] : ui.contact.copy[locale]}
                </span>
                <span className="text-text font-mono text-sm sm:text-base">{profile.contact.email}</span>
              </span>
              {copied ? (
                <Check className="text-accent size-5" aria-hidden />
              ) : (
                <Copy className="text-muted group-hover:text-accent size-5 transition-colors" aria-hidden />
              )}
            </button>

            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="bg-accent text-accent-contrast inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-0.5"
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
              className="border-border hover:border-border-strong text-text inline-flex h-12 items-center justify-center gap-2 rounded-full border px-6 text-sm font-medium transition-colors"
            >
              <GithubIcon className="size-4" />
              GitHub
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
