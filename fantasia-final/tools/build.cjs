// Gera jogo/Fantasia-Final.html: um único arquivo com o código e as fontes embutidas.
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = esbuild.buildSync({
  entryPoints: [path.join(root, 'src/play/main.ts')], bundle: true, minify: true, write: false,
  format: 'iife', target: 'es2020', logLevel: 'warning',
});
const js = out.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const font = (f) => fs.readFileSync(path.join(root, 'assets/fonts', f)).toString('base64');
const page = (extraHead = '', extraBody = '') => `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>Fantasia Final</title>${extraHead}
<style>
@font-face{font-family:Lilita;src:url(data:font/woff2;base64,${font('LilitaOne.woff2')}) format('woff2')}
@font-face{font-family:Nunito;src:url(data:font/woff2;base64,${font('Nunito.woff2')}) format('woff2');font-weight:200 1000}
</style></head>
<body><div id="stage"></div><script>${js}</script>${extraBody}</body></html>`;
const html = page();
fs.mkdirSync(path.join(root, 'jogo'), { recursive: true });
const dest = path.join(root, 'jogo/Fantasia-Final.html');
fs.writeFileSync(dest, html);
console.log('ok', dest, (html.length / 1024).toFixed(0) + ' KB');

// Versão "aplicativo" (PWA) para celular: no iPhone, Safari → Compartilhar → Adicionar à Tela de Início.
const appDir = path.join(root, 'jogo/app');
fs.mkdirSync(appDir, { recursive: true });
const ver = require('crypto').createHash('sha1').update(html).digest('hex').slice(0, 10);
const head = `
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black"><meta name="apple-mobile-web-app-title" content="Fantasia Final">
<meta name="theme-color" content="#07050c"><link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" type="image/png" href="icon-192.png">`;
const reg = `<script>if('serviceWorker' in navigator&&location.protocol.startsWith('http')){try{navigator.serviceWorker.register('sw.js').catch(function(){})}catch(e){}}</script>`;
fs.writeFileSync(path.join(appDir, 'index.html'), page(head, reg));
fs.writeFileSync(path.join(appDir, 'manifest.webmanifest'), JSON.stringify({
  name: 'Fantasia Final', short_name: 'Fantasia Final', lang: 'pt-BR', start_url: './', scope: './',
  display: 'fullscreen', orientation: 'landscape', background_color: '#07050c', theme_color: '#07050c',
  icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
}, null, 2));
// cache offline: abre mesmo sem internet; quando há internet, busca a versão nova do jogo
fs.writeFileSync(path.join(appDir, 'sw.js'), `const C='ff-${ver}',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
`);
for (const f of ['icon-180.png', 'icon-192.png', 'icon-512.png']) fs.copyFileSync(path.join(root, 'assets/app', f), path.join(appDir, f));
console.log('ok', appDir, 'versão', ver);
