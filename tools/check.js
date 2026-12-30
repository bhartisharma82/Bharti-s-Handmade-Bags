// QA: every page at phone, tablet and desktop width. Needs Playwright.  Run: node tools/check.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
(async () => {
  const browser = await chromium.launch(); let bad = 0;
  for (const width of [390, 820, 1366]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    let errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (r) => errors.push('failed ' + r.url()));
    for (const f of fs.readdirSync(root).filter((f) => f.endsWith('.html'))) {
      errors = [];
      await page.goto('file://' + path.join(root, f) + (f === 'product.html' ? '?slug=berry-gingham-makeup-kit' : ''));
      for (let i = 0; i < 20; i++) { await page.mouse.wheel(0, 700); await page.waitForTimeout(60); }
      await page.waitForTimeout(400);
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      const ok = sw <= width && !errors.length; if (!ok) bad++;
      console.log(ok ? 'ok  ' : 'FAIL', width, f, ok ? '' : `scrollWidth=${sw} ${errors.join('; ')}`);
    }
    await page.close();
  }
  await browser.close(); console.log(bad ? bad + ' problem(s)' : 'all pages ok'); process.exit(bad ? 1 : 0);
})();
