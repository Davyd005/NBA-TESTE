// Ícone do app (512x512): os três heróis sob o título, num céu noturno.
import { portraitSVG } from '../src/play/sprites';
document.body.style.margin = '0';
document.body.innerHTML = `<div id="ic" style="width:512px;height:512px;position:relative;overflow:hidden;background:radial-gradient(circle at 50% 30%,#5a3aa8,#24164a 55%,#0c0818);font-family:Lilita">
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 108%,#2f8a3a 0 36%,transparent 37%)"></div>
  ${[[106, 230, 'arqueiro'], [256, 205, 'espartano'], [406, 230, 'maga']].map(([x, y, c]) => `<div style="position:absolute;left:${+x - 92}px;top:${y}px;width:184px;height:184px;border-radius:50%;overflow:hidden;border:7px solid #ffd86a;box-shadow:0 8px 0 #1c1424;background:#3a2e60">${portraitSVG(c as any)}</div>`).join('')}
  <div style="position:absolute;left:0;right:0;top:40px;text-align:center;font-size:86px;line-height:.92;color:#ffe08a;-webkit-text-stroke:6px #1c1424;paint-order:stroke;text-shadow:0 7px 0 #1c1424">Fantasia<br>Final</div>
  <div style="position:absolute;left:0;right:0;bottom:22px;text-align:center;font-size:40px;color:#fff;-webkit-text-stroke:5px #1c1424;paint-order:stroke">⚔️ ✨ 🏹</div>
</div>`;
