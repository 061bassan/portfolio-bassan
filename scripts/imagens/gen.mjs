// Gera capas e galerias do portfólio. Uso: node gen.mjs [filtro]
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { geoMercator, geoPath, geoCentroid } from "d3-geo";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const exe = process.env.CHROME_PATH || undefined;
const LIVE = path.resolve("../live").replace(/\\/g, "/");
const OUT = fileURLToPath(new URL("../../public/projects", import.meta.url));
const TMP = path.resolve("../html");
fs.mkdirSync(TMP, { recursive: true });
const only = process.argv[2];

const img = (f) => `file:///${LIVE}/${f}`;

const base = (body, { w = 1600, h = 1000, extra = "" } = {}) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${w}px;height:${h}px;overflow:hidden}
body{background:#0b0f14;color:#e8ecf1;font-family:Inter,sans-serif;position:relative}
.bg{position:absolute;inset:0;background:
 radial-gradient(900px 600px at 85% -10%, #1b5e5799, transparent 70%),
 radial-gradient(700px 500px at -5% 110%, #d6b55f2e, transparent 70%),
 #0b0f14}
.grid{position:absolute;inset:0;background-image:linear-gradient(#e8ecf10b 1px,transparent 1px),linear-gradient(90deg,#e8ecf10b 1px,transparent 1px);background-size:48px 48px;mask-image:radial-gradient(ellipse at center,#000 30%,transparent 80%)}
.mono{font-family:'JetBrains Mono',monospace}
.browser{position:absolute;border-radius:14px;overflow:hidden;background:#111820;border:1px solid #2e3a49;box-shadow:0 40px 120px -20px #000c,0 0 0 1px #0006}
.browser .bar{height:34px;background:#161e28;border-bottom:1px solid #1f2935;display:flex;align-items:center;gap:7px;padding:0 14px}
.browser .bar i{width:11px;height:11px;border-radius:50%;background:#2e3a49;display:block}
.browser .bar .url{margin-left:14px;height:20px;flex:0 0 38%;border-radius:10px;background:#0f141b;border:1px solid #1f2935}
.browser img{display:block;width:100%}
.phone{position:absolute;border-radius:46px;padding:10px;background:#0a0d11;border:1px solid #3a4656;box-shadow:0 40px 100px -10px #000d}
.phone .scr{border-radius:37px;overflow:hidden;position:relative}
.phone .scr img{display:block;width:100%}
.phone .notch{position:absolute;top:10px;left:50%;transform:translateX(-50%);width:96px;height:26px;background:#0a0d11;border-radius:0 0 16px 16px;z-index:2}
.tag{position:absolute;font-family:'JetBrains Mono',monospace;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#d6b55f;border:1px solid #d6b55f55;background:#0b0f14cc;border-radius:99px;padding:7px 14px}
${extra}
</style></head><body><div class="bg"></div><div class="grid"></div>${body}</body></html>`;

const browser = (src, { x, y, w, crop }) =>
  `<div class="browser" style="left:${x}px;top:${y}px;width:${w}px"><div class="bar"><i></i><i></i><i></i><span class="url"></span></div>
   <div style="height:${crop ?? Math.round(w * 0.625)}px;overflow:hidden"><img src="${src}"></div></div>`;
const phone = (src, { x, y, w }) =>
  `<div class="phone" style="left:${x}px;top:${y}px;width:${w}px"><div class="notch"></div><div class="scr" style="height:${Math.round((w - 20) * 2.05)}px"><img src="${src}"></div></div>`;
const label = (t, x, y) => `<span class="tag" style="left:${x}px;top:${y}px">${t}</span>`;

/* ---------------- ilustrações dos sistemas internos (dados fictícios) ---------------- */

const icon = {
  wa: `<svg viewBox="0 0 24 24" width="22" height="22" fill="#25d366"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.5 14.2c-.2.7-1.4 1.3-2 1.3-.5.1-1.2.1-1.9-.1a17 17 0 0 1-1.7-.6 13.6 13.6 0 0 1-5.2-4.6c-.4-.5-1.2-1.7-1.2-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.3.5-.5.5c-.2.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.3.7-.2l2 1c.3.2.5.2.6.4.1.1.1.8-.1 1.4Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#7fb6ff" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#ff9f7a" stroke-width="1.8"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#5aa9ff"><path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>`,
  file: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#9aa5b5" stroke-width="1.8"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00e5c4" stroke-width="2.4"><path d="m5 12 5 5 9-10"/></svg>`,
};

const wave = Array.from({ length: 34 }, (_, i) => {
  const h = 6 + Math.abs(Math.sin(i * 1.7) * 18 + Math.cos(i * 0.6) * 8);
  return `<i style="height:${h.toFixed(0)}px"></i>`;
}).join("");

const agroassistCover = base(`
<style>
.col{position:absolute;display:flex;flex-direction:column;gap:18px}
.card{background:#111820;border:1px solid #2e3a49;border-radius:16px;padding:18px 20px;box-shadow:0 20px 60px -20px #000a}
.src{width:330px;display:flex;gap:14px;align-items:flex-start}
.src .ic{width:44px;height:44px;border-radius:12px;background:#161e28;display:grid;place-items:center;flex:none;border:1px solid #2e3a49}
.src b{font-size:17px;font-weight:600;display:block}
.src span{font-size:13.5px;color:#9aa5b5;display:block;margin-top:4px;line-height:1.4}
.wave{display:flex;gap:3px;align-items:center;margin-top:10px;height:30px}.wave i{width:4px;border-radius:2px;background:#ff9f7a99;display:block}
.core{position:absolute;left:560px;top:230px;width:480px;border-radius:22px;padding:26px;background:linear-gradient(160deg,#16302d,#111820 60%);border:1px solid #d6b55f77;box-shadow:0 0 0 6px #d6b55f12,0 40px 120px -20px #000}
.core h3{font-size:24px;font-weight:700;letter-spacing:-.01em}
.core .sub{color:#9aa5b5;font-size:14.5px;margin-top:6px}
.tool{font-family:'JetBrains Mono',monospace;font-size:13.5px;color:#cfd6df;background:#0b0f14;border:1px solid #1f2935;border-radius:9px;padding:9px 12px;display:flex;justify-content:space-between;margin-top:8px}
.tool em{font-style:normal;color:#6f7b8b}
.out{width:390px}
.out h4{font-size:12.5px;font-family:'JetBrains Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:#d6b55f;margin-bottom:10px}
.row{display:flex;gap:10px;align-items:center;font-size:14px;color:#cfd6df;padding:6px 0;border-top:1px solid #1f2935}
.row:first-of-type{border-top:0}
.pill{font-family:'JetBrains Mono',monospace;font-size:11px;padding:3px 8px;border-radius:99px;border:1px solid #00e5c455;color:#00e5c4;margin-left:auto}
svg.lines{position:absolute;inset:0}
.sched{position:absolute;left:560px;top:720px;width:480px;display:flex;gap:10px}
.sched div{flex:1;text-align:center;font-family:'JetBrains Mono',monospace;font-size:14px;padding:12px 0;border-radius:12px;border:1px solid #2e3a49;background:#111820}
.sched div small{display:block;color:#7b8696;font-size:11px;margin-top:4px}
body>*:not(.bg):not(.grid):not(.tag){transform:translateY(50px)}
</style>
<svg class="lines" viewBox="0 0 1600 1000"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#2e3a49"/><stop offset="1" stop-color="#d6b55f"/></linearGradient><linearGradient id="g2" x1="0" x2="1"><stop offset="0" stop-color="#d6b55f"/><stop offset="1" stop-color="#00e5c4"/></linearGradient></defs>
<path d="M420 229 C 500 229, 490 330, 560 330" stroke="url(#g)" stroke-width="2" fill="none" stroke-dasharray="6 6"/>
<path d="M420 399 C 500 399, 490 424, 560 424" stroke="url(#g)" stroke-width="2" fill="none" stroke-dasharray="6 6"/>
<path d="M420 578 C 500 578, 490 518, 560 518" stroke="url(#g)" stroke-width="2" fill="none" stroke-dasharray="6 6"/>
<path d="M1040 330 C 1100 330, 1090 235, 1150 235" stroke="url(#g2)" stroke-width="2" fill="none"/>
<path d="M1040 424 C 1100 424, 1090 420, 1150 420" stroke="url(#g2)" stroke-width="2" fill="none"/>
<path d="M1040 518 C 1100 518, 1090 582, 1150 582" stroke="url(#g2)" stroke-width="2" fill="none"/>
</svg>
<div class="col" style="left:90px;top:170px">
 <div class="card src"><div class="ic">${icon.wa}</div><div><b>WhatsApp</b><span>Conversas com clientes, bancos e o grupo interno da equipe. Leitura local, só leitura.</span></div></div>
 <div class="card src" style="margin-top:42px"><div class="ic">${icon.mail}</div><div><b>E-mail</b><span>Caixa via IMAP, sem marcar nada como lido.</span></div></div>
 <div class="card src" style="margin-top:42px"><div class="ic">${icon.mic}</div><div><b>Ligações gravadas</b><span>Transcritas no próprio Mac com Whisper.</span><div class="wave">${wave}</div></div></div>
</div>
<div class="core">
 <div class="mono" style="font-size:12px;letter-spacing:.14em;color:#d6b55f;text-transform:uppercase">Servidor MCP local · Python</div>
 <h3 style="margin-top:10px">Assistente de operação</h3>
 <div class="sub">O Claude lê as novidades, decide o que vira registro e chama as ferramentas.</div>
 <div style="margin-top:16px">
  <div class="tool">novidades()<em>o que chegou desde a última rodada</em></div>
  <div class="tool">lancar_interacao()<em>id fixo, sem duplicar</em></div>
  <div class="tool">atualizar_tarefa()<em>só campos intocados</em></div>
  <div class="tool">documento_salvar()<em>copia, nunca sobrescreve</em></div>
  <div class="tool">desfazer()<em>log de cada ação</em></div>
 </div>
</div>
<div class="sched"><div>07:00<small>A fazer</small></div><div>12:00<small>rodada</small></div><div>18:30<small>rodada</small></div><div style="border-color:#d6b55f66">vigia<small>launchd</small></div></div>
<div class="col" style="left:1150px;top:150px">
 <div class="card out"><h4>CRM</h4>
  <div class="row">${icon.check} Interação: ligação com o gerente<span class="pill">lançado</span></div>
  <div class="row">${icon.check} Tarefa: enviar procuração<span class="pill">atualizado</span></div>
  <div class="row">${icon.check} Tarefa parecida já aberta<span class="pill" style="color:#d6b55f;border-color:#d6b55f55">não duplicou</span></div>
 </div>
 <div class="card out"><h4>Pasta do cliente</h4>
  <div class="row">${icon.folder} CLIENTES / Cliente Exemplo</div>
  <div class="row" style="padding-left:26px">${icon.file} Contrato assinado.pdf<span class="pill">copiado</span></div>
  <div class="row" style="padding-left:26px">${icon.file} Procuração.pdf<span class="pill">copiado</span></div>
 </div>
 <div class="card out"><h4>Relatório das 7h</h4>
  <div class="row">${icon.file} A fazer.pdf · tarefas por cliente</div>
  <div class="row">${icon.file} Pauta do round.pdf · negociações paradas</div>
 </div>
</div>
${label("Ilustração · dados fictícios", 90, 900)}
`);

const terminal = base(`
<style>
.term{position:absolute;left:150px;top:110px;width:1300px;border-radius:16px;background:#0d1218;border:1px solid #2e3a49;box-shadow:0 40px 120px -20px #000;overflow:hidden}
.term .bar{height:38px;background:#161e28;display:flex;align-items:center;gap:8px;padding:0 16px;border-bottom:1px solid #1f2935}
.term .bar i{width:12px;height:12px;border-radius:50%;background:#2e3a49}
.term pre{font-family:'JetBrains Mono',monospace;font-size:19px;line-height:1.62;padding:28px 34px;color:#cfd6df}
.p{color:#d6b55f}.ok{color:#00e5c4}.dim{color:#6f7b8b}.w{color:#ff9f7a}
</style>
<div class="term"><div class="bar"><i></i><i></i><i></i><span class="mono" style="margin-left:14px;color:#7b8696;font-size:13px">assistente: zsh</span></div>
<pre><span class="p">$</span> assistente saude
<span class="ok">ok</span>        rodada 07:00 fechada às 07:12 <span class="dim">(31 itens, 0 pendências)</span>
<span class="ok">ok</span>        rodada 12:00 fechada às 12:09 <span class="dim">(14 itens)</span>
<span class="ok">ok</span>        WhatsApp aberto, última mensagem há 4 min
<span class="dim">--        rodada 18:30 ainda não é cobrada (cobra 40 min depois)</span>

<span class="p">$</span> assistente novidades --dias 1
<span class="dim">whatsapp</span>  42 mensagens · 6 conversas identificadas · 2 áudios a transcrever
<span class="dim">e-mail</span>    9 mensagens · 3 anexos (PDF)
<span class="dim">ligações</span>  2 gravações · transcrição local em cache
<span class="w">aviso</span>     1 contato sem cliente vinculado <span class="dim">→ vincular() ou ignorar</span>

<span class="p">$</span> assistente desfazer --rodada hoje-12h
<span class="ok">ok</span>        3 interações → lixeira do CRM · 1 tarefa voltou ao valor anterior
<span class="dim">          campos alterados por pessoas depois da rodada foram mantidos</span></pre></div>
${label("Ilustração · dados fictícios", 150, 900)}
`);

const afazer = base(`
<style>
.sheet{position:absolute;left:330px;top:60px;width:940px;height:880px;background:#fbfaf6;color:#1a2230;border-radius:6px;box-shadow:0 40px 120px -10px #000;padding:48px 64px;font-size:16px}
.sheet h1{font-size:30px;letter-spacing:-.02em}
.sheet .meta{color:#6b7280;font-size:14px;margin-top:6px}
.sheet h2{font-size:14px;font-family:'JetBrains Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:#15504a;margin:30px 0 10px}
.sheet p{line-height:1.6;color:#374151}
table{width:100%;border-collapse:collapse;font-size:15px}
td,th{text-align:left;padding:9px 8px;border-bottom:1px solid #e5e1d6}
th{font-size:12px;color:#6b7280;font-weight:600;text-transform:uppercase;letter-spacing:.06em}
.late{color:#b4531a;font-weight:600}
.hash{font-family:'JetBrains Mono',monospace;color:#7f6210;font-weight:500}
</style>
<div class="sheet">
 <h1>A fazer · segunda-feira</h1><div class="meta">Gerado às 07:12 a partir do CRM · dados fictícios</div>
 <h2>Resumo do dia</h2>
 <p>Três clientes com proposta aguardando retorno do banco há mais de 7 dias. Duas procurações chegaram assinadas no fim de semana e já estão nas pastas. Uma pendência espera a sua resposta no grupo da equipe.</p>
 <h2>Suas tarefas para hoje</h2>
 <table><tr><th>Cliente</th><th>Tarefa</th><th>Credor</th><th>Prazo</th></tr>
 <tr><td>Cliente A</td><td>Cobrar retorno da proposta</td><td>Banco 1</td><td class="late">atrasada 2 d</td></tr>
 <tr><td>Cliente B</td><td>Enviar procuração à agência</td><td>Cooperativa 2</td><td>hoje</td></tr>
 <tr><td>Cliente C</td><td>Conferir matrícula atualizada</td><td>Banco 1</td><td>hoje</td></tr>
 <tr><td>Cliente D</td><td>Reunião com o gerente, 15h</td><td>Banco 3</td><td>hoje</td></tr></table>
 <h2>Pendências</h2>
 <p><span class="hash">#12</span> Arquivo recebido de contato sem cliente. Sugestão: salvar em DOCUMENTOS PESSOAIS do Cliente B. Responda no grupo com "#12 sim".</p>
 <h2>Conferência do grupo</h2>
 <p>4 instruções lidas · 4 executadas · 0 com erro</p>
</div>
${label("Ilustração · dados fictícios", 90, 900)}
`);

const plataformaCover = base(`
<style>
.app{position:absolute;left:110px;top:90px;width:1380px;height:830px;border-radius:18px;background:#0f141b;border:1px solid #2e3a49;box-shadow:0 40px 120px -20px #000;display:flex;overflow:hidden}
.side{width:250px;background:#111820;border-right:1px solid #1f2935;padding:24px 16px}
.logo{display:flex;gap:10px;align-items:center;font-weight:700;font-size:17px;margin-bottom:26px;padding-left:8px}
.logo i{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#d6b55f,#1b5e57);display:block}
.nav div{display:flex;gap:12px;align-items:center;padding:11px 12px;border-radius:10px;color:#9aa5b5;font-size:15.5px}
.nav div.on{background:#1b5e5755;color:#e8ecf1}
.nav svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8}
.main{flex:1;padding:30px 36px}
.top{display:flex;justify-content:space-between;align-items:center}
.top h2{font-size:26px;letter-spacing:-.02em}
.chip{font-family:'JetBrains Mono',monospace;font-size:12px;color:#d6b55f;border:1px solid #d6b55f55;border-radius:99px;padding:6px 12px}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:24px}
.k{background:#111820;border:1px solid #1f2935;border-radius:14px;padding:16px 18px}
.k small{color:#7b8696;font-size:12.5px;display:block}
.k b{font-family:'JetBrains Mono',monospace;font-size:26px;font-weight:500;display:block;margin-top:8px}
.k em{font-style:normal;font-size:12px;color:#00e5c4}
.two{display:grid;grid-template-columns:1.35fr 1fr;gap:16px;margin-top:18px}
.panel{background:#111820;border:1px solid #1f2935;border-radius:14px;padding:18px}
.panel h3{font-size:14px;font-weight:600;margin-bottom:12px;display:flex;justify-content:space-between}
.panel h3 span{color:#7b8696;font-weight:400;font-size:12.5px}
.tr{display:grid;grid-template-columns:1.4fr 1fr 90px;gap:10px;padding:10px 4px;border-top:1px solid #1f2935;font-size:14px;color:#cfd6df;align-items:center}
.bar{height:7px;border-radius:9px;background:#1f2935;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,#1b5e57,#00e5c4)}
.st{font-family:'JetBrains Mono',monospace;font-size:11px;border-radius:99px;padding:3px 8px;text-align:center}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;font-family:'JetBrains Mono',monospace;font-size:12px;color:#7b8696}
.cal div{height:40px;border-radius:8px;background:#0f141b;border:1px solid #1f2935;padding:5px 6px;position:relative}
.cal div.e::after{content:"";position:absolute;left:6px;right:6px;bottom:6px;height:5px;border-radius:3px;background:#d6b55f}
.cal div.e2::after{content:"";position:absolute;left:6px;right:6px;bottom:6px;height:5px;border-radius:3px;background:#00e5c4}
.cal div.t{border-color:#d6b55f;color:#e8ecf1}
</style>
<div class="app">
 <div class="side"><div class="logo"><i></i>Plataforma</div>
  <div class="nav">
   <div class="on"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>Início</div>
   <div><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>Calendário</div>
   <div><svg viewBox="0 0 24 24"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2Z"/><path d="M9 4v14M15 6v14"/></svg>Mapa</div>
   <div><svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></svg>Inadimplência</div>
   <div><svg viewBox="0 0 24 24"><path d="m9 11 3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>Checklist</div>
   <div><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/></svg>Sugestões</div>
   <div><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 0 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 13.7H3a2 2 0 0 1 0-4h.1A1.7 1.7 0 0 0 4.6 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10.3 3V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>Administração</div>
  </div>
  <div class="mono" style="position:absolute;bottom:120px;left:130px;font-size:11px;color:#5f6978">RLS · sessão ativa</div>
 </div>
 <div class="main">
  <div class="top"><h2>Bom dia, equipe</h2><span class="chip">DADOS FICTÍCIOS</span></div>
  <div class="kpis">
   <div class="k"><small>Vencem esta semana</small><b>12</b><em>3 a confirmar</em></div>
   <div class="k"><small>Clientes ativos</small><b>84</b><em>+4 no mês</em></div>
   <div class="k"><small>Checklists completos</small><b>71%</b><em>+9 p.p.</em></div>
   <div class="k"><small>Sugestões abertas</small><b>5</b><em>2 respondidas</em></div>
  </div>
  <div class="two">
   <div class="panel"><h3>Checklist por cliente <span>documentos recebidos</span></h3>
    <div class="tr"><span>Cliente A</span><div class="bar"><i style="width:92%"></i></div><span class="st" style="color:#00e5c4;border:1px solid #00e5c455">completo</span></div>
    <div class="tr"><span>Cliente B</span><div class="bar"><i style="width:64%"></i></div><span class="st" style="color:#d6b55f;border:1px solid #d6b55f55">faltam 3</span></div>
    <div class="tr"><span>Cliente C</span><div class="bar"><i style="width:78%"></i></div><span class="st" style="color:#d6b55f;border:1px solid #d6b55f55">faltam 2</span></div>
    <div class="tr"><span>Cliente D</span><div class="bar"><i style="width:35%"></i></div><span class="st" style="color:#ff9f7a;border:1px solid #ff9f7a55">faltam 7</span></div>
    <div class="tr"><span>Cliente E</span><div class="bar"><i style="width:100%"></i></div><span class="st" style="color:#00e5c4;border:1px solid #00e5c455">completo</span></div>
    <div class="tr"><span>Cliente F</span><div class="bar"><i style="width:57%"></i></div><span class="st" style="color:#d6b55f;border:1px solid #d6b55f55">faltam 4</span></div>
   </div>
   <div class="panel"><h3>Vencimentos <span>dezembro</span></h3>
    <div class="cal">${Array.from({ length: 35 }, (_, i) => {
      const d = i - 1; const cls = [3, 9, 17, 24].includes(d) ? "e" : [5, 12, 19].includes(d) ? "e2" : "";
      return `<div class="${cls}${d === 7 ? " t" : ""}">${d > 0 && d <= 31 ? d : ""}</div>`;
    }).join("")}</div>
    <div style="display:flex;gap:16px;margin-top:12px;font-size:12px;color:#9aa5b5"><span><b style="display:inline-block;width:10px;height:5px;background:#d6b55f;border-radius:2px;margin-right:6px"></b>confirmado</span><span><b style="display:inline-block;width:10px;height:5px;background:#00e5c4;border-radius:2px;margin-right:6px"></b>renegociado</span></div>
   </div>
  </div>
 </div>
</div>`);

const calendarioCover = base(`
<style>
.wrap{position:absolute;left:120px;top:100px;width:1360px;height:800px;display:grid;grid-template-columns:1fr 400px;gap:22px}
.cal{background:#111820;border:1px solid #2e3a49;border-radius:18px;padding:26px;box-shadow:0 40px 120px -20px #000}
.cal h2{font-size:26px;letter-spacing:-.02em;display:flex;justify-content:space-between;align-items:center}
.wk{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-top:20px;font-family:'JetBrains Mono',monospace;font-size:12px;color:#7b8696;text-transform:uppercase}
.days{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-top:8px}
.d{height:104px;border-radius:10px;background:#0f141b;border:1px solid #1f2935;padding:8px;font-family:'JetBrains Mono',monospace;font-size:13px;color:#7b8696;display:flex;flex-direction:column;gap:5px}
.d.t{border-color:#d6b55f;color:#e8ecf1}
.ev{font-family:Inter;font-size:11.5px;border-radius:6px;padding:4px 6px;color:#0b0f14;font-weight:600;white-space:nowrap;overflow:hidden}
.side{display:flex;flex-direction:column;gap:18px}
.box{background:#111820;border:1px solid #2e3a49;border-radius:18px;padding:22px}
.box h3{font-size:13px;font-family:'JetBrains Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:#d6b55f;margin-bottom:12px}
.li{display:flex;justify-content:space-between;padding:10px 0;border-top:1px solid #1f2935;font-size:14.5px;color:#cfd6df}
.li:first-of-type{border:0}.li span{font-family:'JetBrains Mono',monospace;color:#9aa5b5;font-size:13px}
pre{font-family:'JetBrains Mono',monospace;font-size:12.5px;line-height:1.6;color:#9aa5b5}
pre b{color:#00e5c4;font-weight:400}pre em{color:#d6b55f;font-style:normal}
</style>
<div class="wrap">
 <div class="cal"><h2>Dezembro <span class="tag" style="position:static">DADOS FICTÍCIOS</span></h2>
  <div class="wk">${["seg","ter","qua","qui","sex","sáb","dom"].map((d)=>`<div>${d}</div>`).join("")}</div>
  <div class="days">${Array.from({ length: 35 }, (_, i) => {
    const d = i + 1 - 1; const n = d > 0 && d <= 31 ? d : "";
    const evs = { 2: [["Parcela · Cliente A", "#d6b55f"]], 4: [["Parcela · Cliente C", "#d6b55f"], ["Renegociada", "#00e5c4"]], 9: [["Parcela · Cliente B", "#d6b55f"]], 11: [["Renegociada", "#00e5c4"]], 15: [["Parcela · Cliente D", "#d6b55f"]], 18: [["Parcela · Cliente E", "#d6b55f"], ["Parcela · Cliente F", "#d6b55f"]], 22: [["Renegociada", "#00e5c4"]], 26: [["Parcela · Cliente G", "#d6b55f"]], 30: [["Parcela · Cliente H", "#d6b55f"]] }[d] || [];
    return `<div class="d${d === 7 ? " t" : ""}">${n}${evs.map(([t, c]) => `<span class="ev" style="background:${c}">${t}</span>`).join("")}</div>`;
  }).join("")}</div>
 </div>
 <div class="side">
  <div class="box"><h3>A confirmar</h3>
   <div class="li">Cliente J · 3ª parcela<span>sem data</span></div>
   <div class="li">Cliente K · safra 26/27<span>sem data</span></div>
   <div class="li">Cliente L · aditivo<span>sem data</span></div>
   <p style="font-size:12.5px;color:#7b8696;margin-top:10px;line-height:1.5">Data estimada nunca vira evento nem aviso.</p>
  </div>
  <div class="box" style="flex:1"><h3>Feed · Edge Function</h3>
<pre><em>POST</em> /feed-vencimentos
<b>200</b> 14 upserts · 0 duplicados
     versão da data guardada
<em>POST</em> /feed-vencimentos
<b>401</b> segredo inválido
<em>GET</em>  navegador → <b>só leitura</b></pre></div>
 </div>
</div>`);

// mapa coroplético por município, valores ilustrativos e suaves
function mapaCover() {
  const mun = JSON.parse(fs.readFileSync("br-mun.json", "utf8"));
  const uf = JSON.parse(fs.readFileSync("br-uf.json", "utf8"));
  const proj = geoMercator().fitExtent([[640, 70], [1540, 930]], uf);
  const p = geoPath(proj);
  const hot = [[-55, -13, 1], [-49.5, -16.5, 0.9], [-51.5, -24, 0.8], [-46, -12, 0.75], [-53.5, -29, 0.7], [-55.5, -21, 0.85], [-47.5, -21.5, 0.6]];
  const val = ([lon, lat], code) => {
    let v = 0;
    for (const [x, y, w] of hot) v += w * Math.exp(-((lon - x) ** 2 + (lat - y) ** 2) / 14);
    const noise = (Math.sin(code * 12.9898) * 43758.5453) % 1;
    return Math.min(1, Math.max(0, v * 0.68 + Math.abs(noise) * 0.28 - 0.1));
  };
  const ramp = (t) => {
    const stops = [[0, [22, 30, 40]], [0.35, [27, 94, 87]], [0.65, [0, 180, 150]], [0.85, [214, 181, 95]], [1, [240, 210, 130]]];
    for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) {
      const [a, ca] = stops[i - 1], [b, cb] = stops[i]; const k = (t - a) / (b - a);
      return `rgb(${ca.map((c, j) => Math.round(c + (cb[j] - c) * k)).join(",")})`;
    }
    return "rgb(240,210,130)";
  };
  const paths = mun.features.map((f) => `<path d="${p(f)}" fill="${ramp(val(geoCentroid(f), +f.properties.codarea))}"/>`).join("");
  const ufs = uf.features.map((f) => `<path d="${p(f)}"/>`).join("");
  const dots = [[-47.9, -15.8], [-54.6, -20.4], [-56.1, -15.6], [-49.3, -16.7], [-51.2, -23.3], [-46.6, -23.5], [-52.4, -27.6], [-45.9, -12.1], [-55.5, -11.9], [-48.3, -10.2], [-50.3, -21.2], [-53.1, -24.9]]
    .map(([lo, la]) => { const [x, y] = proj([lo, la]); return `<circle cx="${x}" cy="${y}" r="7" fill="#0b0f14" stroke="#e8ecf1" stroke-width="2.5"/>`; }).join("");
  return base(`
<style>
.panel{position:absolute;left:80px;top:120px;width:470px;background:#111820;border:1px solid #2e3a49;border-radius:18px;padding:26px;box-shadow:0 40px 120px -20px #000}
.panel h2{font-size:24px;letter-spacing:-.02em;line-height:1.2}
.panel p{color:#9aa5b5;font-size:14.5px;margin-top:8px;line-height:1.5}
.r{display:grid;grid-template-columns:28px 1fr 70px;gap:10px;align-items:center;padding:11px 0;border-top:1px solid #1f2935;font-size:14.5px}
.r b{font-family:'JetBrains Mono',monospace;color:#7b8696;font-weight:400;font-size:13px}
.r span.v{font-family:'JetBrains Mono',monospace;text-align:right;color:#d6b55f}
.leg{display:flex;height:10px;border-radius:5px;overflow:hidden;margin-top:18px;background:linear-gradient(90deg,rgb(22,30,40),rgb(27,94,87),rgb(0,180,150),rgb(214,181,95),rgb(240,210,130))}
.legt{display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:11.5px;color:#7b8696;margin-top:6px}
</style>
<svg style="position:absolute;inset:0" viewBox="0 0 1600 1000"><g stroke="#0b0f14" stroke-width=".25">${paths}</g><g fill="none" stroke="#0b0f14" stroke-width="1.6">${ufs}</g>${dots}</svg>
<div class="panel">
 <div class="mono" style="font-size:12px;letter-spacing:.14em;color:#d6b55f;text-transform:uppercase">Ranking de oportunidades</div>
 <h2 style="margin-top:10px">Onde o crédito rural trava e a base ainda não chegou</h2>
 <p>Saldo inadimplente (Sicor) × produção (IBGE) × presença comercial, por município.</p>
 <div style="margin-top:14px">
  <div class="r"><b>01</b><span>Município A · MT</span><span class="v">p99</span></div>
  <div class="r"><b>02</b><span>Município B · GO</span><span class="v">p98</span></div>
  <div class="r"><b>03</b><span>Município C · PR</span><span class="v">p97</span></div>
  <div class="r"><b>04</b><span>Município D · BA</span><span class="v">p95</span></div>
  <div class="r"><b>05</b><span>Município E · MS</span><span class="v">p94</span></div>
 </div>
 <div class="leg"></div><div class="legt"><span>percentil 0</span><span>100</span></div>
 <div style="display:flex;gap:8px;align-items:center;margin-top:14px;font-size:13px;color:#9aa5b5"><svg width="16" height="16"><circle cx="8" cy="8" r="5" fill="#0b0f14" stroke="#e8ecf1" stroke-width="2"/></svg>cliente ou parceiro na região</div>
</div>
${label("5.570 municípios · malha IBGE · valores ilustrativos", 80, 900)}
`);
}

/* ---------------- composições com prints reais ---------------- */

const lpCover = base(`
${browser(img("escolas-d.png"), { x: 70, y: 90, w: 1020, crop: 600 })}
${browser(img("igrejas-d.png"), { x: 480, y: 330, w: 820, crop: 500 })}
${phone(img("escolas-m.png"), { x: 1300, y: 160, w: 240 })}
`);

const enjoyCover = base(`
${browser(img("enjoy-painel.png"), { x: 80, y: 80, w: 1160, crop: 700 })}
${phone(img("enjoyland-m.png"), { x: 1220, y: 250, w: 280 })}
`);

const advCover = base(`
${browser(img("adv-d.png"), { x: 80, y: 90, w: 1140, crop: 680 })}
${phone(img("adv-m.png"), { x: 1230, y: 230, w: 280 })}
`);

const lpPhones = base(`
${phone(img("escolas-m.png"), { x: 140, y: 80, w: 300 })}
${phone(img("igrejas-m.png"), { x: 500, y: 160, w: 300 })}
${phone(img("adv-m.png"), { x: 860, y: 80, w: 300 })}
${phone(img("enjoyland-m.png"), { x: 1220, y: 160, w: 300 })}
`, { h: 1000 });

const lpPhonesArq = base(`
${phone(img("escolas-m.png"), { x: 300, y: 90, w: 320 })}
${phone(img("igrejas-m.png"), { x: 960, y: 90, w: 320 })}
<div style="position:absolute;left:660px;top:330px;width:280px;text-align:center">
 <div class="mono" style="font-size:13px;letter-spacing:.14em;color:#d6b55f;text-transform:uppercase">Mesma espinha</div>
 <div style="font-size:30px;font-weight:700;letter-spacing:-.02em;margin-top:12px;line-height:1.15">Dois públicos, duas linguagens</div>
 <div style="color:#9aa5b5;font-size:15px;margin-top:12px;line-height:1.5">Sem serifa e verde para direção escolar. Serifada, arcos e dourado para liderança de igreja.</div>
</div>
`);

const jobs = {
  "automacao-ia-operacao/cover": agroassistCover,
  "automacao-ia-operacao/terminal": terminal,
  "automacao-ia-operacao/a-fazer": afazer,
  "plataforma-credito-rural/cover": plataformaCover,
  "calendario-integrado/cover": calendarioCover,
  "mapa-inadimplencia-rural/cover": () => mapaCover(),
  "landing-pages-arquitetura/cover": lpCover,
  "landing-pages-arquitetura/celular": lpPhonesArq,
  "gestao-financeira-comercial/cover": enjoyCover,
  "site-advocacia/cover": advCover,
  "_og/phones": lpPhones,
};

const b = await chromium.launch({ executablePath: exe, args: ["--disable-gpu","--font-render-hinting=none"] });
const page = await b.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1.5 });
for (const [name, tpl] of Object.entries(jobs)) {
  if (only && !name.includes(only)) continue;
  const html = typeof tpl === "function" ? tpl() : tpl;
  const file = path.join(TMP, name.replace(/\//g, "__") + ".html");
  fs.writeFileSync(file, html);
  await page.goto("file:///" + file.replace(/\\/g, "/"), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ type: "png", timeout: 120000, caret: "initial" });
  const out = path.join(OUT, name + ".webp");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await sharp(buf).resize(1600, 1000).webp({ quality: 80 }).toFile(out);
  console.log("ok", name, (fs.statSync(out).size / 1024).toFixed(0) + " kB");
}
await b.close();
