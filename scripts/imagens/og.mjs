import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import fs from "node:fs";
const exe = process.env.CHROME_PATH || undefined;
const P = fileURLToPath(new URL("../../", import.meta.url));
const cov = (id) => "data:image/webp;base64," + fs.readFileSync(P + "public/projects/" + id + "/cover.webp").toString("base64");
const html = `<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=block" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;background:#0b0f14;color:#e8ecf1;font-family:Inter;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(700px 500px at 90% -10%,#1b5e5799,transparent 70%),radial-gradient(500px 400px at 0 110%,#d6b55f2a,transparent 70%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(#e8ecf10a 1px,transparent 1px),linear-gradient(90deg,#e8ecf10a 1px,transparent 1px);background-size:40px 40px}
.l{position:absolute;left:72px;top:80px;width:560px}
.m{font-family:'JetBrains Mono';font-size:16px;letter-spacing:.14em;text-transform:uppercase;color:#d6b55f}
h1{font-size:78px;line-height:1;letter-spacing:-.035em;font-weight:700;margin-top:26px}
h1 span{color:#d6b55f}
p{font-size:23px;color:#9aa5b5;margin-top:26px;line-height:1.4}
.n{position:absolute;left:72px;bottom:64px;font-size:26px;font-weight:600}.n small{display:block;font-family:'JetBrains Mono';font-size:15px;color:#7b8696;font-weight:400;margin-top:6px}
.c{position:absolute;width:520px;border-radius:14px;border:1px solid #2e3a49;box-shadow:0 30px 80px -10px #000;overflow:hidden}
.c img{display:block;width:100%}
</style></head><body><div class="bg"></div><div class="grid"></div>
<div class="l"><div class="m">Rafael Bassan · Desenvolvedor de software</div><h1>Rotina manual <span>vira software.</span></h1><p>Plataformas web, automações com IA e páginas que convertem.</p></div>
<div class="n">rafael.bassan()<small>Brasília, DF · github.com/061bassan</small></div>
<div class="c" style="left:700px;top:40px;transform:rotate(-3deg)"><img src="${cov("mapa-inadimplencia-rural")}"></div>
<div class="c" style="left:660px;top:215px;transform:rotate(2deg)"><img src="${cov("landing-pages-arquitetura")}"></div>
<div class="c" style="left:740px;top:390px;transform:rotate(-1.5deg)"><img src="${cov("automacao-ia-operacao")}"></div>
</body></html>`;
const b = await chromium.launch({ executablePath: exe, args: ["--disable-gpu"] });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
const buf = await p.screenshot({ timeout: 120000 });
await sharp(buf).jpeg({ quality: 84, mozjpeg: true }).toFile(P + "src/app/[locale]/opengraph-image.jpg");
fs.writeFileSync(P + "src/app/[locale]/opengraph-image.alt.txt", "Rafael Bassan, desenvolvedor de software: rotina manual vira software.");
await b.close();
console.log("ok", fs.statSync(P + "src/app/[locale]/opengraph-image.jpg").size);
