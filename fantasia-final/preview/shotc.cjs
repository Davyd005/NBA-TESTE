const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: +process.argv[4] || 1 });
 p.on('pageerror', e => console.log('ERR', e.message));
 await p.goto('file://' + process.argv[2]); await p.waitForTimeout(800);
 for (const id of ['r0','r1','r2']) await p.locator('#'+id).screenshot({ path: process.argv[3] + '/' + id + '.png' });
 await b.close(); })();
