import type { Localized } from "@/lib/i18n";

/** Item de habilidade. `icon` é o id de um <symbol> em public/icons/stack.svg. */
export interface Skill {
  name: string;
  icon: string;
}

export interface SkillGroup {
  title: Localized;
  /** Ícone do grupo (mesmo sprite). */
  icon: string;
  items: Skill[];
}

/** Grupos de habilidades, na ordem em que aparecem. */
export const skills: SkillGroup[] = [
  {
    title: { pt: "Front-end", en: "Front-end" },
    icon: "code",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Vite", icon: "vite" },
      { name: "Radix UI", icon: "radixui" },
      { name: "TanStack Query", icon: "reactquery" },
      { name: "d3-geo", icon: "d3" },
    ],
  },
  {
    title: { pt: "Back-end e dados", en: "Back-end & data" },
    icon: "database",
    items: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "SQL / PL/pgSQL", icon: "database" },
      { name: "Supabase", icon: "supabase" },
      { name: "Row Level Security", icon: "shield" },
      { name: "Edge Functions", icon: "bolt" },
      { name: "Firestore", icon: "firebase" },
      { name: "IndexedDB", icon: "browserdb" },
    ],
  },
  {
    title: { pt: "IA e automação", en: "AI & automation" },
    icon: "layers",
    items: [
      { name: "Python", icon: "python" },
      { name: "Claude", icon: "claude" },
      { name: "MCP", icon: "modelcontextprotocol" },
      { name: "Whisper", icon: "wave" },
      { name: "IMAP", icon: "mail" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Dropbox API", icon: "dropbox" },
      { name: "launchd (macOS)", icon: "apple" },
    ],
  },
  {
    title: { pt: "Conversão e produto", en: "Conversion & product" },
    icon: "target",
    items: [
      { name: "Google Ads", icon: "googleads" },
      { name: "Meta Pixel", icon: "meta" },
      { name: "dataLayer / GA4", icon: "googleanalytics" },
      { name: "SEO", icon: "search" },
      { name: "WCAG (a11y)", icon: "a11y" },
      { name: "Figma", icon: "figma" },
      { name: "UX/UI", icon: "pen" },
    ],
  },
  {
    title: { pt: "Qualidade e entrega", en: "Quality & delivery" },
    icon: "shield",
    items: [
      { name: "Vitest", icon: "vitest" },
      { name: "pytest", icon: "pytest" },
      { name: "Playwright", icon: "code" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
];
