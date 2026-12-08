// Bateria geral do portfólio: responsividade (10 telas), funcionalidade, teclado,
// acessibilidade (axe), movimento reduzido, sem JS, rotas/SEO/cabeçalhos e links externos.
//
// Uso:  npm run build && npm start      (deixe rodando em outro terminal)
//       npm run test:site               (ou: node scripts/testes/site.mjs http://localhost:3000)
//
// Navegador: usa o Chromium do Playwright. Se não achar, rode
// "npx playwright-core install chromium" ou defina CHROME_PATH com o caminho de um Chrome.
import { chromium } from "playwright-core";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const BASE = process.argv[2] ?? "http://localhost:3000";
const OUT = fileURLToPath(new URL("../../test-results/", import.meta.url));
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ["--disable-gpu"] });

const results = { pass: 0, fail: 0, warn: 0, lines: [] };
const ok = (cond, msg, level = "fail") => {
  if (cond) results.pass++;
  else { results[level]++; results.lines.push(`${level === "fail" ? "FALHA" : "AVISO"}: ${msg}`); }
};

const VIEWPORTS = [
  ["celular-320", 320, 640, true],
  ["celular-375", 375, 667, true],
  ["celular-390", 390, 844, true],
  ["celular-414", 414, 896, true],
  ["tablet-768", 768, 1024, true],
  ["tablet-820", 820, 1180, true],
  ["tablet-1024-paisagem", 1024, 768, false],
  ["notebook-1280", 1280, 800, false],
  ["desktop-1440", 1440, 900, false],
  ["desktop-1920", 1920, 1080, false],
];

async function newPage(w, h, touch, extra = {}) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch && w < 600, ...extra });
  const p = await ctx.newPage();
  p.__errors = [];
  p.on("console", (m) => m.type() === "error" && p.__errors.push(m.text().slice(0, 200)));
  p.on("pageerror", (e) => p.__errors.push(String(e).slice(0, 200)));
  p.on("requestfailed", (r) => p.__errors.push(`request falhou: ${r.url().slice(0, 120)} ${r.failure()?.errorText}`));
  p.on("response", (r) => r.status() >= 400 && p.__errors.push(`HTTP ${r.status()}: ${r.url().slice(0, 120)}`));
  return p;
}

// Força todos os reveals e imagens lazy, rolando a página inteira
async function settle(p) {
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += Math.round(innerHeight * 0.7)) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    scrollTo(0, 0);
  });
  await p.waitForTimeout(500);
}

// ---------- 1. Responsividade ----------
for (const [name, w, h, touch] of VIEWPORTS) {
  for (const loc of ["pt", "en"]) {
    const p = await newPage(w, h, touch);
    await p.goto(`${BASE}/${loc}`, { waitUntil: "networkidle" });
    await settle(p);
    const tag = `${name}/${loc}`;
    const r = await p.evaluate(({ touch }) => {
      const vw = document.documentElement.clientWidth;
      const out = { overflowX: document.documentElement.scrollWidth - vw, wide: [], clipped: [], small: [], broken: [] };
      const visible = (el) => {
        const s = getComputedStyle(el);
        if (s.display === "none" || s.visibility === "hidden" || +s.opacity === 0) return false;
        const rc = el.getBoundingClientRect();
        if (s.position === "absolute" && rc.width <= 1 && rc.height <= 1) return false;
        if (el.closest(".sr-only")) return false;
        return rc.width > 1 && rc.height > 1;
      };
      const label = (el) => `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} "${(el.textContent || el.getAttribute("aria-label") || el.getAttribute("alt") || "").trim().replace(/\s+/g, " ").slice(0, 50)}"`;
      // elementos que passam da borda direita (fora de áreas com rolagem própria e da camada decorativa)
      for (const el of document.querySelectorAll("body *")) {
        if (el.closest(".ambient, [aria-hidden=true], dialog, .overflow-x-auto, .overflow-hidden")) continue;
        if (!visible(el)) continue;
        const rc = el.getBoundingClientRect();
        if (rc.right > vw + 1 && rc.width < vw * 3) out.wide.push(`${label(el)} vai até ${Math.round(rc.right)}px`);
      }
      // texto cortado: conteúdo maior que a caixa sem ser reticências intencionais
      for (const el of document.querySelectorAll("h1,h2,h3,h4,p,a,button,span,li,dd,dt")) {
        if (!visible(el) || el.closest(".ambient, dialog")) continue;
        const s = getComputedStyle(el);
        if (s.textOverflow === "ellipsis") continue;
        if ((s.overflow === "hidden" || s.overflowX === "hidden") && el.scrollWidth > el.clientWidth + 2) out.clipped.push(label(el));
      }
      // alvos de toque pequenos (WCAG 2.5.8 pede 24px; recomendação de 40px para dedo)
      if (touch) {
        for (const el of document.querySelectorAll("a[href], button")) {
          if (!visible(el) || el.closest("dialog")) continue;
          const rc = el.getBoundingClientRect();
          const inline = getComputedStyle(el).display === "inline" && el.closest("p");
          if (!inline && (rc.height < 24 || rc.width < 24)) out.small.push(`${label(el)} ${Math.round(rc.width)}x${Math.round(rc.height)}`);
        }
      }
      for (const img of document.images) if (img.complete && img.naturalWidth === 0) out.broken.push(img.currentSrc || img.src);
      return out;
    }, { touch });
    ok(r.overflowX <= 0, `${tag}: rolagem lateral de ${r.overflowX}px`);
    ok(r.wide.length === 0, `${tag}: ${r.wide.length} elemento(s) passam da tela: ${r.wide.slice(0, 3).join("; ")}`);
    ok(r.clipped.length === 0, `${tag}: texto cortado em ${r.clipped.slice(0, 4).join("; ")}`, "warn");
    ok(r.small.length === 0, `${tag}: alvos de toque < 24px: ${r.small.slice(0, 4).join("; ")}`);
    ok(r.broken.length === 0, `${tag}: imagens quebradas: ${r.broken.join(", ")}`);
    ok(p.__errors.length === 0, `${tag}: erros no console/rede: ${p.__errors.slice(0, 3).join(" | ")}`);
    if (loc === "pt") await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
    await p.context().close();
  }
}

// ---------- 2. Funcionalidade (desktop e celular) ----------
for (const [name, w, h, touch] of [["desktop", 1440, 900, false], ["celular", 390, 844, true]]) {
  const p = await newPage(w, h, touch, { permissions: ["clipboard-read", "clipboard-write"] });
  await p.goto(`${BASE}/pt`, { waitUntil: "networkidle" });
  await settle(p);

  // Menu e âncoras
  const ids = ["about", "projects", "experience", "skills", "contact"];
  for (const id of ids) {
    if (touch) {
      await p.locator('button[aria-controls="mobile-menu"]').click();
      ok(await p.locator("#mobile-menu").isVisible(), `${name}: menu do celular não abriu`);
      await p.locator(`#mobile-menu a[href="#${id}"]`).click();
      await p.waitForTimeout(900);
      ok(!(await p.locator("#mobile-menu").isVisible()), `${name}: menu do celular não fechou após clicar em #${id}`);
    } else {
      await p.locator(`header a[href="#${id}"]`).first().click();
      await p.waitForTimeout(900);
    }
    let top = 0, prev = NaN;
    for (let k = 0; k < 15; k++) { top = await p.evaluate((id) => document.getElementById(id).getBoundingClientRect().top, id); if (Math.abs(top - prev) < 1) break; prev = top; await p.waitForTimeout(200); }
    ok(top > -5 && top < 140, `${name}: âncora #${id} parou em ${Math.round(top)}px do topo (escondida pelo menu?)`);
  }

  // Estudos de caso: todos abrem, Esc fecha, foco volta
  const buttons = p.locator("#projects article button");
  const n = await buttons.count();
  ok(n === 7, `${name}: esperava 7 botões de estudo de caso, achei ${n}`);
  for (let i = 0; i < n; i++) {
    const btn = buttons.nth(i);
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await p.waitForSelector("dialog[open] #case-title", { timeout: 5000 }).catch(() => {});
    const title = await p.locator("dialog[open] #case-title").textContent().catch(() => null);
    ok(Boolean(title), `${name}: estudo de caso ${i + 1} não abriu`);
    await p.waitForTimeout(450);
    const dlg = await p.evaluate(() => {
      const d = document.querySelector("dialog[open]");
      const panel = d?.querySelector(".case-panel");
      const r = panel?.getBoundingClientRect();
      const imgs = [...(d?.querySelectorAll("img") ?? [])];
      return {
        fits: r ? r.left >= -1 && r.right <= innerWidth + 1 && r.top >= -1 && r.bottom <= innerHeight + 1 : false,
        focusInside: d?.contains(document.activeElement),
        scrollLocked: getComputedStyle(document.body).overflow === "hidden",
        imgs: imgs.length,
      };
    });
    ok(dlg.fits, `${name}: estudo de caso ${i + 1} ("${title}") não cabe na tela`);
    ok(dlg.focusInside, `${name}: foco não entrou no estudo de caso ${i + 1}`);
    ok(dlg.scrollLocked, `${name}: página atrás do estudo de caso ${i + 1} continua rolando`, "warn");
    // rola o conteúdo até o fim para carregar galeria e diagrama
    await p.evaluate(async () => {
      const sc = document.querySelector("dialog[open] .overflow-y-auto");
      for (let y = 0; y < sc.scrollHeight; y += 500) { sc.scrollTop = y; await new Promise((r) => setTimeout(r, 60)); }
    });
    await p.waitForTimeout(400);
    const broken = await p.evaluate(() => [...document.querySelectorAll("dialog[open] img")].filter((im) => im.complete && im.naturalWidth === 0).map((im) => im.src));
    ok(broken.length === 0, `${name}: imagem quebrada no estudo ${i + 1}: ${broken.join(", ")}`);
    if (i === 0 && name === "celular") await p.screenshot({ path: `${OUT}/dialog-celular.png` });
    await p.keyboard.press("Escape");
    await p.waitForTimeout(350);
    ok(!(await p.locator("dialog[open]").count()), `${name}: Esc não fechou o estudo ${i + 1}`);
    const back = await p.evaluate(() => document.activeElement?.closest("#projects article") !== null);
    ok(back, `${name}: foco não voltou ao card depois de fechar o estudo ${i + 1}`);
  }

  // Clique fora fecha
  await buttons.first().click();
  await p.waitForSelector("dialog[open]");
  await p.mouse.click(5, 5);
  await p.waitForTimeout(350);
  ok(!(await p.locator("dialog[open]").count()), `${name}: clique fora não fechou o estudo de caso`, "warn");
  if (await p.locator("dialog[open]").count()) await p.keyboard.press("Escape");

  // Botões do painel "Trabalhos recentes" e de "Como eu trabalho"
  for (const sel of ["#hero-title ~ * button, section:first-of-type button", "#about ul button"]) {
    const c = await p.locator(sel).count();
    for (let i = 0; i < c; i++) {
      const btn = p.locator(sel).nth(i);
      if (!(await btn.isVisible())) continue;
      await btn.scrollIntoViewIfNeeded();
      await btn.click();
      const opened = await p.waitForSelector("dialog[open] #case-title", { timeout: 4000 }).then(() => true).catch(() => false);
      ok(opened, `${name}: botão ${i + 1} de "${sel}" não abriu estudo de caso`);
      await p.keyboard.press("Escape");
      await p.waitForTimeout(300);
    }
  }

  // Copiar e-mail
  const copy = p.locator("#contact button").first();
  await copy.scrollIntoViewIfNeeded();
  await copy.click();
  await p.waitForTimeout(300);
  const clip = await p.evaluate(() => navigator.clipboard.readText().catch(() => ""));
  ok(clip === "devbassanlopes@gmail.com", `${name}: copiar e-mail colocou "${clip}" na área de transferência`);

  // Troca de idioma preserva a página
  await p.evaluate(() => scrollTo(0, 0));
  const toggle = p.locator('a[hreflang="en"], a[href="/en"]').first();
  if (await toggle.count()) {
    await toggle.click();
    await p.waitForURL(/\/en/, { timeout: 8000 }).catch(() => {});
    ok(p.url().includes("/en"), `${name}: troca de idioma não foi para /en (${p.url()})`);
    ok((await p.locator("html").getAttribute("lang"))?.startsWith("en"), `${name}: lang não mudou para inglês`);
  } else ok(false, `${name}: não achei o link de troca de idioma`);

  ok(p.__errors.length === 0, `${name}: erros durante os testes funcionais: ${p.__errors.slice(0, 3).join(" | ")}`);
  await p.context().close();
}

// ---------- 3. Teclado ----------
{
  const p = await newPage(1440, 900, false);
  await p.goto(`${BASE}/pt`, { waitUntil: "networkidle" });
  await p.keyboard.press("Tab");
  const first = await p.evaluate(() => ({ text: document.activeElement?.textContent?.trim(), href: document.activeElement?.getAttribute("href") }));
  ok(/pular|conteúdo/i.test(first.text ?? ""), `teclado: primeiro Tab não foi o "Pular para o conteúdo" (foi "${first.text}")`, "warn");
  let invisible = 0;
  for (let i = 0; i < 40; i++) {
    await p.keyboard.press("Tab");
    const v = await p.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return true;
      const s = getComputedStyle(el);
      return s.outlineStyle !== "none" || s.boxShadow !== "none";
    });
    if (!v) invisible++;
  }
  ok(invisible === 0, `teclado: ${invisible} elemento(s) sem indicador de foco visível`);
  await p.context().close();
}

// ---------- 4. Acessibilidade (axe) ----------
for (const [name, w, h, touch] of [["desktop", 1440, 900, false], ["celular", 390, 844, true]]) {
  for (const loc of ["pt", "en"]) {
    const p = await newPage(w, h, touch);
    await p.goto(`${BASE}/${loc}`, { waitUntil: "networkidle" });
    await settle(p);
    await p.addScriptTag({ content: axeSource });
    const res = await p.evaluate(async () => {
      const r = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"] });
      return r.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help, ex: v.nodes.slice(0, 2).map((x) => x.target.join(" ")) }));
    });
    for (const v of res) ok(false, `axe ${name}/${loc}: [${v.impact}] ${v.id} (${v.n}x) ${v.help} -> ${v.ex.join(" | ")}`, v.impact === "critical" || v.impact === "serious" ? "fail" : "warn");
    if (!res.length) results.pass++;
    // e com o estudo de caso aberto
    if (loc === "pt") {
      await p.locator("#projects article button").first().click();
      await p.waitForSelector("dialog[open] #case-title");
      const res2 = await p.evaluate(async () => {
        const r = await window.axe.run(document.querySelector("dialog[open]"), { runOnly: ["wcag2a", "wcag2aa", "wcag21aa"] });
        return r.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help, ex: v.nodes.slice(0, 2).map((x) => x.target.join(" ")) }));
      });
      for (const v of res2) ok(false, `axe ${name}/dialog: [${v.impact}] ${v.id} (${v.n}x) ${v.help} -> ${v.ex.join(" | ")}`, v.impact === "critical" || v.impact === "serious" ? "fail" : "warn");
    }
    await p.context().close();
  }
}

// ---------- 5. Movimento reduzido ----------
{
  const p = await newPage(1440, 900, false, { reducedMotion: "reduce" });
  await p.goto(`${BASE}/pt`, { waitUntil: "networkidle" });
  const anim = await p.evaluate(() => ["ambient-grid", "ambient-blob-a"].map((c) => getComputedStyle(document.querySelector("." + c)).animationName));
  ok(anim.every((a) => a === "none"), `movimento reduzido: fundo ainda anima (${anim})`);
  const hidden = await p.evaluate(() => [...document.querySelectorAll(".reveal")].filter((e) => getComputedStyle(e).opacity === "0").length);
  ok(hidden === 0, `movimento reduzido: ${hidden} bloco(s) invisíveis esperando animação`);
  await p.context().close();
}

// ---------- 6. Sem JavaScript ----------
{
  const p = await newPage(1440, 900, false, { javaScriptEnabled: false });
  await p.goto(`${BASE}/pt`, { waitUntil: "networkidle" });
  const hidden = await p.evaluate(() => [...document.querySelectorAll(".reveal")].filter((e) => getComputedStyle(e).opacity === "0").length);
  ok(hidden === 0, `sem JS: ${hidden} bloco(s) ficaram invisíveis`);
  const text = await p.evaluate(() => document.body.innerText.length);
  ok(text > 3000, `sem JS: pouco texto renderizado (${text} caracteres)`);
  await p.context().close();
}

// ---------- 7. Rotas, SEO e cabeçalhos ----------
{
  const p = await newPage(1280, 800, false);
  for (const [path, expect] of [["/", 200], ["/pt", 200], ["/en", 200], ["/robots.txt", 200], ["/sitemap.xml", 200], ["/icon.svg", 200], ["/-/opengraph-image.jpg", 200], ["/pt/nao-existe", 404], ["/xx", 404]]) {
    const r = await p.request.get(BASE + path, { maxRedirects: 5 });
    ok(r.status() === expect, `rota ${path}: HTTP ${r.status()} (esperado ${expect})`);
  }
  const r = await p.request.get(BASE + "/pt");
  const hd = r.headers();
  for (const k of ["content-security-policy", "strict-transport-security", "x-content-type-options", "x-frame-options", "referrer-policy", "permissions-policy"]) ok(Boolean(hd[k]), `cabeçalho ausente: ${k}`);
  ok(!hd["x-powered-by"], "cabeçalho x-powered-by expõe o framework");
  for (const loc of ["pt", "en"]) {
    await p.goto(`${BASE}/${loc}`, { waitUntil: "domcontentloaded" });
    const seo = await p.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      alt: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.hreflang),
      og: document.querySelector('meta[property="og:image"]')?.content,
      h1: document.querySelectorAll("h1").length,
      lang: document.documentElement.lang,
      imgsNoAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
    }));
    ok(seo.title && seo.title.length <= 65, `SEO ${loc}: título "${seo.title}"`);
    ok(seo.desc && seo.desc.length >= 70 && seo.desc.length <= 170, `SEO ${loc}: descrição com ${seo.desc?.length} caracteres`, "warn");
    ok(Boolean(seo.canonical), `SEO ${loc}: sem canonical`);
    ok(seo.alt.length >= 2, `SEO ${loc}: hreflang alternates ${seo.alt}`);
    ok(Boolean(seo.og), `SEO ${loc}: sem og:image`);
    ok(seo.h1 === 1, `SEO ${loc}: ${seo.h1} h1 na página`);
    ok(seo.imgsNoAlt === 0, `SEO ${loc}: ${seo.imgsNoAlt} imagens sem alt`);
  }
  await p.context().close();
}

// ---------- 8. Links externos ----------
{
  const p = await newPage(1280, 800, false);
  await p.goto(`${BASE}/pt`, { waitUntil: "networkidle" });
  const links = await p.evaluate(() => [...new Set([...document.querySelectorAll("a[href^='http']")].map((a) => a.href))]);
  // links dentro dos estudos de caso
  const n = await p.locator("#projects article button").count();
  for (let i = 0; i < n; i++) {
    await p.locator("#projects article button").nth(i).click();
    await p.waitForSelector("dialog[open] #case-title");
    links.push(...(await p.evaluate(() => [...document.querySelectorAll("dialog[open] a[href^='http']")].map((a) => a.href))));
    await p.keyboard.press("Escape");
    await p.waitForTimeout(250);
  }
  const uniq = [...new Set(links)];
  for (const url of uniq) {
    let status = 0;
    try {
      const r = await p.request.get(url, { timeout: 20000, maxRedirects: 5, headers: { "user-agent": "Mozilla/5.0 (link-check)" } });
      status = r.status();
    } catch (e) { status = -1; }
    // LinkedIn responde 999 para robôs; não é link quebrado
    const fine = (status >= 200 && status < 400) || (url.includes("linkedin.com") && status === 999);
    ok(fine, `link externo ${url} -> ${status}`, url.includes("linkedin.com") ? "warn" : "fail");
  }
  results.lines.push(`INFO: ${uniq.length} links externos verificados`);
  await p.context().close();
}

await b.close();
console.log(results.lines.join("\n"));
console.log(`\nResumo: ${results.pass} verificações ok, ${results.fail} falhas, ${results.warn} avisos`);
console.log(`Capturas de página inteira em ${OUT}`);
process.exit(results.fail ? 1 : 0);
