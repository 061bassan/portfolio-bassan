import { chromium } from "playwright-core";
const exe = process.env.CHROME_PATH || undefined;
const b = await chromium.launch({ executablePath: exe });
const jobs = {
  escolas: ["https://veneziano-lp-escolas.vercel.app", [1000, 1650, 2650, 3750, 4800, 5600]],
  igrejas: ["https://veneziano-igrejas-lp.vercel.app", [1100, 1380, 2500, 4300, 5200, 6300]],
  adv: ["https://priscila-bassan-adv.vercel.app", [850, 1700, 2600, 3400, 4300]],
};
for (const [name, [url, ys]] of Object.entries(jobs)) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await p.goto(url, { waitUntil: "networkidle" });
  for (const y of ys) {
    await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(1600);
    await p.screenshot({ path: `../live/${name}-s${y}.png` });
  }
  await p.close();
}
await b.close();
