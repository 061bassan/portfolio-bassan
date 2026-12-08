import { chromium } from "playwright-core";
const exe = process.env.CHROME_PATH || undefined;
const [,, url, out, w = "1440", h = "900", full = "0", wait = "1500"] = process.argv;
const b = await chromium.launch({ executablePath: exe });
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +w < 600 ? 3 : 2 });
await p.goto(url, { waitUntil: "networkidle", timeout: 60000 });
// força reveals
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });
await p.waitForTimeout(+wait);
await p.screenshot({ path: out, fullPage: full === "1" });
await b.close();
