"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function LocaleToggle({ locale }: { locale: Locale }) {
  const router = useRouter();
  const other: Locale = locale === "pt" ? "en" : "pt";

  return (
    <Link
      href={`/${other}`}
      hrefLang={other}
      title={ui.nav.localeSwitch[locale]}
      onClick={(e) => {
        e.preventDefault();
        // Fica no mesmo ponto da página: a rolagem automática do Next jogava para o fim ou para o topo
        router.push(`/${other}${window.location.hash}`, { scroll: false });
      }}
      className="font-mono-label text-muted hover:text-text hover:bg-surface-2 inline-flex h-10 items-center gap-1 rounded-full px-3 transition-colors"
    >
      <span className={locale === "pt" ? "text-text" : ""}>PT</span>
      <span aria-hidden className="text-faint">
        /
      </span>
      <span className={locale === "en" ? "text-text" : ""}>EN</span>
      <span className="sr-only">, {ui.nav.localeSwitch[locale]}</span>
    </Link>
  );
}
