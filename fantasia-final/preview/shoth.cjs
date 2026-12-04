const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
 p.on('pageerror', e => console.log('ERR', e.message));
 await p.goto('file://' + process.argv[2]); await p.waitForTimeout(800);
 for (const id of ['H1','H6','M']) await p.locator('#'+id).screenshot({ path: process.argv[3] + '/' + id + '.png' });
 await b.close(); })();
