import { chromium } from "playwright-core";
const exe = process.env.CHROME_PATH || undefined;
const b = await chromium.launch({ executablePath: exe });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
p.on("dialog", d => d.accept());
await p.goto("https://enjoy-finance-mvp.vercel.app", { waitUntil: "networkidle" });
await p.getByText("Entrar na demonstração").first().click();
await p.waitForTimeout(1500);
await p.getByText("Carregar exemplo").first().click();
await p.waitForTimeout(1500);
for (const t of ["Confirmar","Carregar","Sim"]) { const btn = p.getByRole("button", { name: new RegExp("^"+t) }); if (await btn.count() > 1 || (await btn.count()===1 && t!=="Carregar")) { await btn.last().click().catch(()=>{}); break; } }
await p.waitForTimeout(2500);
await p.screenshot({ path: "../live/enjoy-painel.png" });
for (const [name, file] of [["Visão dos sócios","socios"],["Funil de vendas","funil"],["Fluxo de caixa","caixa"]]) {
  await p.getByText(name, { exact: true }).first().click(); await p.waitForTimeout(2000);
  await p.screenshot({ path: `../live/enjoy-${file}.png` });
}
await b.close();
