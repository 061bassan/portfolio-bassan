import { ArrowDown, ArrowUpRight } from "lucide-react";
import { OpenCaseButton } from "@/components/open-case-button";
import { projects } from "@/content/projects";
import type { Locale, Localized } from "@/lib/i18n";

type Status = "inUse" | "live" | "open";

/** Os trabalhos que aparecem no topo, com o fato mais forte de cada um. */
const items: { id: string; title: Localized; fact: Localized; status: Status }[] = [
  {
    id: "automacao-ia-operacao",
    title: { pt: "Assistente de IA para o CRM", en: "AI assistant for the CRM" },
    fact: { pt: "3 rodadas por dia · 28 ferramentas MCP", en: "3 runs a day · 28 MCP tools" },
    status: "inUse",
  },
  {
    id: "landing-pages-arquitetura",
    title: { pt: "Landing pages para tráfego pago", en: "Paid-traffic landing pages" },
    fact: { pt: "Google Ads + Meta · domínio do cliente", en: "Google Ads + Meta · client's domain" },
    status: "live",
  },
  {
    id: "gestao-financeira-comercial",
    title: { pt: "Painel financeiro e comercial", en: "Finance and sales dashboard" },
    fact: { pt: "18 indicadores · 202 testes", en: "18 indicators · 202 tests" },
    status: "open",
  },
  {
    id: "plataforma-credito-rural",
    title: { pt: "Plataforma interna de operação", en: "Internal operations platform" },
    fact: { pt: "77 migrations · RLS em todas as tabelas", en: "77 migrations · RLS on every table" },
    status: "inUse",
  },
];

const statusLabel: Record<Status, Localized> = {
  inUse: { pt: "Em uso", en: "In use" },
  live: { pt: "No ar", en: "Live" },
  open: { pt: "Código aberto", en: "Open source" },
};

export function RecentWork({ locale }: { locale: Locale }) {
  return (
    <div className="card relative overflow-hidden p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <p className="font-mono-label text-muted">{locale === "pt" ? "Trabalhos recentes" : "Recent work"}</p>
        <p className="font-mono-label text-faint">2026</p>
      </div>

      <ul>
        {items.map((item) => {
          const project = projects.find((p) => p.id === item.id);
          if (!project) return null;
          return (
            <li key={item.id}>
              <OpenCaseButton
                id={item.id}
                className="group/row hover:bg-surface-2 flex w-full items-center gap-4 rounded-[var(--radius-md)] p-3 text-left transition-colors"
              >
                <img
                  src={`/projects/${item.id}/thumb.webp`}
                  alt=""
                  width={320}
                  height={200}
                  decoding="async"
                  className="border-border aspect-[16/10] w-20 shrink-0 rounded-lg border object-cover sm:w-28"
                />
                <span className="min-w-0 flex-1">
                  <StatusBadge status={item.status} locale={locale} />
                  <span className="text-text mt-1.5 block text-[15px] leading-snug font-medium">{item.title[locale]}</span>
                  <span className="text-muted mt-0.5 block font-mono text-[11.5px] leading-relaxed">{item.fact[locale]}</span>
                </span>
                <ArrowUpRight
                  className="text-faint group-hover/row:text-accent size-4 shrink-0 self-start transition-colors"
                  aria-hidden
                />
              </OpenCaseButton>
            </li>
          );
        })}
      </ul>

      <a
        href="#projects"
        className="border-border text-muted hover:text-text mt-1 flex items-center justify-between border-t px-4 pt-3 pb-2 text-sm transition-colors"
      >
        {locale === "pt" ? `Ver os ${projects.length} estudos de caso` : `See all ${projects.length} case studies`}
        <ArrowDown className="size-4" aria-hidden />
      </a>
    </div>
  );
}

function StatusBadge({ status, locale }: { status: Status; locale: Locale }) {
  const tone =
    status === "open" ? "border-cyan/40 text-cyan" : status === "live" ? "border-cyan/40 text-cyan" : "border-gold/40 text-gold";
  return (
    <span className={`font-mono-label inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[9px] leading-none ${tone}`}>
      {status !== "open" && <span className="live-dot" aria-hidden />}
      {statusLabel[status][locale]}
    </span>
  );
}
