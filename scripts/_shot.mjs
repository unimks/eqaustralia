import { chromium } from 'playwright';
const out = process.argv[2]; const pages = process.argv[3].split(','); const widths = process.argv[4].split(',').map(Number);
const b = await chromium.launch({ channel: 'chrome' });
for (const w of widths) {
  const p = await b.newPage({ viewport: { width: w, height: w > 800 ? 900 : 844 }, deviceScaleFactor: 1 });
  for (const pg of pages) {
    await p.goto(`http://localhost:4317/${pg}`); await p.waitForTimeout(400); await p.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'));
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 160)); } scrollTo(0, 0); document.querySelectorAll('.rv').forEach(e => e.classList.add('in')); });
    await p.waitForLoadState('networkidle'); await p.waitForTimeout(600);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await p.screenshot({ path: `${out}/${(pg || "home").replace("/", "_")}-${w}.png`, fullPage: true });
    console.log(pg || 'home', w, 'overflowX', ov);
  }
  await p.close();
}
await b.close();
