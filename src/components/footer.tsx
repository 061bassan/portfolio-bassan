import { ArrowUp } from "lucide-react";
import { Year } from "@/components/year";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-border border-t py-8">
      <div className="container-site text-muted flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
        <p>
          © <Year fallback={2026} /> {profile.name}
        </p>
        <p className="font-mono-label text-faint">{ui.footer.madeIn[locale]}</p>
        <a href="#" className="hover:text-text inline-flex items-center gap-1.5 py-2 transition-colors">
          {ui.footer.backToTop[locale]}
          <ArrowUp className="size-4" aria-hidden />
        </a>
      </div>
    </footer>
  );
}
