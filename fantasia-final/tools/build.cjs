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
const html = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fantasia Final</title>
<style>
@font-face{font-family:Lilita;src:url(data:font/woff2;base64,${font('LilitaOne.woff2')}) format('woff2')}
@font-face{font-family:Nunito;src:url(data:font/woff2;base64,${font('Nunito.woff2')}) format('woff2');font-weight:200 1000}
</style></head>
<body><div id="stage"></div><script>${js}</script></body></html>`;
fs.mkdirSync(path.join(root, 'jogo'), { recursive: true });
const dest = path.join(root, 'jogo/Fantasia-Final.html');
fs.writeFileSync(dest, html);
console.log('ok', dest, (html.length / 1024).toFixed(0) + ' KB');
