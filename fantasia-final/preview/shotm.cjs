const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1300, height: 900 }, deviceScaleFactor: +process.argv[4] || 1 });
 p.on('pageerror', e => console.log('ERR', e.message));
 await p.goto('file://' + process.argv[2]); await p.waitForTimeout(1000);
 for (const id of ['a','b']) await p.locator('#'+id).screenshot({ path: process.argv[3] + '/m' + id + '.png' });
 await b.close(); })();
