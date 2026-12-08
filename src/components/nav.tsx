"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ui } from "@/content/ui";
import { profile } from "@/content/profile";
import type { Locale } from "@/lib/i18n";
import { LocaleToggle } from "@/components/locale-toggle";

const links = [
  { id: "about", label: ui.nav.about },
  { id: "projects", label: ui.nav.projects },
  { id: "experience", label: ui.nav.experience },
  { id: "skills", label: ui.nav.skills },
  { id: "contact", label: ui.nav.contact },
] as const;

export function Nav({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // Se a tela crescer até o menu completo aparecer, fecha o do celular (senão a rolagem fica travada)
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#content"
        className="bg-accent text-accent-contrast sr-only z-[100] rounded-md px-4 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {ui.nav.skipToContent[locale]}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          scrolled || open
            ? "bg-bg/95 border-border border-b"
            : "border-b border-transparent"
        }`}
      >
        <nav className="container-site flex h-16 items-center justify-between" aria-label="Principal">
          <Link
            href={`/${locale}`}
            className="font-display text-text text-lg font-semibold tracking-tight"
            onClick={() => setOpen(false)}
          >
            {profile.name.toLowerCase().replace(" ", ".")}
            <span className="text-accent">()</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l, i) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="text-muted hover:text-text hover:bg-surface-2 inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-sm transition-colors"
                >
                  <span className="font-mono-label text-faint text-[10px]">0{i + 1}</span>
                  {l.label[locale]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <LocaleToggle locale={locale} />
            <button
              type="button"
              className="text-muted hover:text-text hover:bg-surface-2 inline-flex size-10 items-center justify-center rounded-full transition-colors lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? ui.nav.menuClose[locale] : ui.nav.menuOpen[locale]}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          hidden={!open}
          className="bg-bg border-border border-t lg:hidden"
        >
          <ul className="container-site flex flex-col py-4">
            {links.map((l, i) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="font-display text-text hover:text-accent flex items-center gap-4 py-3 text-2xl font-medium transition-colors"
                >
                  <span className="font-mono-label text-faint">0{i + 1}</span>
                  {l.label[locale]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>
    </>
  );
}
