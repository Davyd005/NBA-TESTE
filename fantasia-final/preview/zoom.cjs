const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1500, height: 860 }, deviceScaleFactor: 2 });
 await p.goto('file://' + process.argv[2]); await p.waitForTimeout(500);
 const [x,y,w,h]=process.argv[4].split(',').map(Number);
 await p.screenshot({ path: process.argv[3], clip:{x,y,width:w,height:h} }); await b.close(); })();
