import type { Locale } from "@/lib/i18n";

type DiagramId = "layers" | "platform" | "pipeline" | "automation" | "funnel";

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
}
interface Arrow {
  from: [number, number];
  to: [number, number];
}

/** Primeira letra maiúscula, exceto quando começa por caminho de arquivo ou rota (/obrigado). */
const cap = (s: string) => (s.startsWith("/") ? s : s.charAt(0).toUpperCase() + s.slice(1));

/** Diagramas simples de arquitetura, um por projeto. Texto em mono, cores do tema. */
export function Diagram({ id, locale }: { id: DiagramId; locale: Locale }) {
  const { boxes, arrows, width, height } = diagrams[id](locale);
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label={boxes.map((b) => b.label).join(" → ")}
      fontFamily="var(--font-mono)"
    >
      <defs>
        <marker id={`arrow-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--text-faint)" />
        </marker>
      </defs>
      {arrows.map((a, i) => (
        <line
          key={i}
          x1={a.from[0]}
          y1={a.from[1]}
          x2={a.to[0]}
          y2={a.to[1]}
          stroke="var(--text-faint)"
          strokeWidth="1.5"
          markerEnd={`url(#arrow-${id})`}
        />
      ))}
      {/* O sistema rodando: um pulso de dado percorre cada seta, em sequência */}
      {arrows.map((a, i) => {
        const dur = 2.6;
        const begin = `${((i * 0.45) % dur).toFixed(2)}s`;
        return (
          <circle key={`flow-${i}`} r="2.6" fill="var(--accent)" className="flow-dot" opacity="0">
            <animateMotion
              path={`M${a.from[0]} ${a.from[1]} L${a.to[0]} ${a.to[1]}`}
              dur={`${dur}s`}
              begin={begin}
              repeatCount="indefinite"
              keyTimes="0;0.55;1"
              keyPoints="0;1;1"
              calcMode="linear"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0;0"
              keyTimes="0;0.08;0.47;0.55;1"
              dur={`${dur}s`}
              begin={begin}
              repeatCount="indefinite"
            />
          </circle>
        );
      })}
      {boxes.map((b) => (
        <g key={b.label}>
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx="10"
            fill={b.accent ? "var(--accent-soft)" : "var(--surface-2)"}
            stroke={b.accent ? "var(--accent)" : "var(--border-strong)"}
          />
          <text x={b.x + b.w / 2} y={b.y + (b.sub ? b.h / 2 - 4 : b.h / 2 + 4)} textAnchor="middle" fontSize="12" fill="var(--text)">
            {cap(b.label)}
          </text>
          {b.sub && (
            <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 13} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              {cap(b.sub)}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

const diagrams: Record<DiagramId, (l: Locale) => { boxes: Box[]; arrows: Arrow[]; width: number; height: number }> = {
  // Painel financeiro: camadas com dependência numa direção só
  layers: (l) => ({
    width: 640,
    height: 212,
    boxes: [
      { x: 20, y: 20, w: 600, h: 44, label: l === "pt" ? "Telas (src/features)" : "Screens (src/features)", sub: "React, Radix UI" },
      { x: 20, y: 84, w: 600, h: 44, label: l === "pt" ? "Hooks de dados" : "Data hooks", sub: "TanStack Query" },
      { x: 20, y: 148, w: 600, h: 44, label: l === "pt" ? "Contratos (src/data/contracts.ts)" : "Contracts (src/data/contracts.ts)", sub: "Repository, AuthGateway, Operations", accent: true },
      { x: 20, y: 212, w: 290, h: 0, label: "" },
    ].filter((b) => b.h > 0),
    arrows: [
      { from: [320, 64], to: [320, 84] },
      { from: [320, 128], to: [320, 148] },
    ],
  }),
  // Plataforma interna: navegador → Supabase (Auth + Postgres com RLS) ← Edge Functions
  platform: (l) => ({
    width: 640,
    height: 250,
    boxes: [
      { x: 20, y: 20, w: 280, h: 56, label: l === "pt" ? "Navegador" : "Browser", sub: l === "pt" ? "React + Vite, só chave pública" : "React + Vite, public key only" },
      { x: 340, y: 20, w: 280, h: 56, label: l === "pt" ? "Integração externa" : "External integration", sub: l === "pt" ? "feed de vencimentos" : "due-date feed" },
      { x: 20, y: 110, w: 280, h: 56, label: "Supabase Auth", sub: l === "pt" ? "domínio da empresa, conferido no banco" : "company domain, checked in the DB" },
      { x: 340, y: 110, w: 280, h: 56, label: "Edge Functions (10)", sub: l === "pt" ? "único escritor com chave admin" : "sole writer with admin key" },
      { x: 20, y: 200, w: 600, h: 44, label: l === "pt" ? "Postgres com RLS em todas as tabelas" : "Postgres with RLS on every table", sub: l === "pt" ? "77 migrations (72 com rollback), auditoria" : "77 migrations (72 with rollback), audit trail", accent: true },
    ],
    arrows: [
      { from: [160, 76], to: [160, 110] },
      { from: [480, 76], to: [480, 110] },
      { from: [160, 166], to: [160, 200] },
      { from: [480, 166], to: [480, 200] },
    ],
  }),
  // Mapa: dados públicos → scripts → Postgres → SVG
  pipeline: (l) => ({
    width: 640,
    height: 200,
    boxes: [
      { x: 20, y: 20, w: 180, h: 56, label: l === "pt" ? "Dados públicos" : "Public data", sub: "Sicor (BCB) e IBGE" },
      { x: 230, y: 20, w: 180, h: 56, label: l === "pt" ? "11 scripts Node.js" : "11 Node.js scripts", sub: l === "pt" ? "idempotentes, código IBGE" : "idempotent, IBGE codes" },
      { x: 440, y: 20, w: 180, h: 56, label: "Postgres + RLS", sub: l === "pt" ? "views security_invoker" : "security_invoker views" },
      { x: 20, y: 124, w: 600, h: 56, label: l === "pt" ? "Mapa SVG gerado no navegador" : "SVG map rendered in the browser", sub: l === "pt" ? "HTML, CSS e JS puros; zoom por transform (GPU); CSP sem inline" : "plain HTML, CSS and JS; transform zoom (GPU); CSP without inline", accent: true },
    ],
    arrows: [
      { from: [200, 48], to: [230, 48] },
      { from: [410, 48], to: [440, 48] },
      { from: [530, 76], to: [530, 124] },
    ],
  }),
  // Assistente: fontes locais → Claude + servidor MCP → CRM, pastas e relatórios
  automation: (l) => ({
    width: 640,
    height: 300,
    boxes: [
      { x: 20, y: 20, w: 180, h: 50, label: "WhatsApp Desktop", sub: l === "pt" ? "SQLite, só leitura" : "SQLite, read-only" },
      { x: 20, y: 90, w: 180, h: 50, label: "E-mail", sub: l === "pt" ? "IMAP, não marca lido" : "IMAP, never marks read" },
      { x: 20, y: 160, w: 180, h: 50, label: l === "pt" ? "Ligações" : "Calls", sub: l === "pt" ? "Whisper local" : "local Whisper" },
      { x: 230, y: 55, w: 180, h: 120, label: "Claude + MCP", sub: l === "pt" ? "28 ferramentas" : "28 tools", accent: true },
      { x: 440, y: 20, w: 180, h: 50, label: "CRM", sub: l === "pt" ? "interações e tarefas" : "interactions, tasks" },
      { x: 440, y: 90, w: 180, h: 50, label: l === "pt" ? "Pasta do cliente" : "Client folder", sub: l === "pt" ? "copia, não sobrescreve" : "copy, never overwrite" },
      { x: 440, y: 160, w: 180, h: 50, label: l === "pt" ? "PDFs do dia" : "Daily PDFs", sub: l === "pt" ? "A fazer, pauta" : "to-do, agenda" },
      { x: 20, y: 236, w: 600, h: 50, label: l === "pt" ? "Estado local: checkpoints, ids tratados, log de ações" : "Local state: checkpoints, handled ids, action log", sub: l === "pt" ? "desfazer, backup diário, trava de rodada, vigia no launchd" : "undo, daily backup, run lock, launchd watchdog" },
    ],
    arrows: [
      { from: [200, 45], to: [230, 85] },
      { from: [200, 115], to: [230, 115] },
      { from: [200, 185], to: [230, 145] },
      { from: [410, 85], to: [440, 45] },
      { from: [410, 115], to: [440, 115] },
      { from: [410, 145], to: [440, 185] },
      { from: [320, 175], to: [320, 236] },
    ],
  }),
  // Landing pages: anúncio → página → WhatsApp + /obrigado → conversão
  funnel: (l) => ({
    width: 640,
    height: 200,
    boxes: [
      { x: 20, y: 20, w: 130, h: 56, label: l === "pt" ? "Anúncio" : "Ad", sub: "Google e Meta" },
      { x: 175, y: 20, w: 140, h: 56, label: "Landing", sub: l === "pt" ? "quiz curto" : "short quiz" },
      { x: 340, y: 20, w: 130, h: 56, label: "WhatsApp", sub: l === "pt" ? "mensagem pronta" : "prefilled text" },
      { x: 495, y: 20, w: 125, h: 56, label: "/obrigado", sub: l === "pt" ? "1 vez por carga" : "once per load" },
      { x: 20, y: 124, w: 600, h: 56, label: l === "pt" ? "Conversão: Lead na Meta, conversão do Google Ads, dataLayer" : "Conversion: Meta Lead, Google Ads conversion, dataLayer", sub: l === "pt" ? "clique só registra a origem do botão; erro no navegador vai para o log da Vercel" : "a click only logs the button origin; browser errors go to the Vercel log", accent: true },
    ],
    arrows: [
      { from: [150, 48], to: [175, 48] },
      { from: [315, 48], to: [340, 48] },
      { from: [470, 48], to: [495, 48] },
      { from: [557, 76], to: [557, 124] },
    ],
  }),
};
