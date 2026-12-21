import { chromium } from 'playwright'; import path from 'node:path';
const [,, html, out, w='1280', h='900', full='1'] = process.argv;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto(/^http/.test(html) ? html : 'file://' + path.resolve(html)); await p.waitForTimeout(700); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: out, fullPage: full === '1', type: 'jpeg', quality: 82 }); await b.close();
