import { neymur3, letron3, byle3 } from '../src/art2/heroes3';
import { slime3, arbusto3 } from '../src/art2/monsters3';
import { fieldForest, tree, chest, signpost, puzzle, herb, foreground } from '../src/art2/field3';

const layer = (svg: string) => `<div class="L">${svg}</div>`;
// place a sprite by its feet (fx,fy); frac = feet position inside the sprite box (0..1)
const at = (svg: string, fx: number, fy: number, w: number, h: number, frac: number, extra = '') => `<div style="position:absolute;left:${fx - w / 2}px;top:${fy - h * frac}px;width:${w}px;height:${h}px;${extra}">${svg}</div>`;
const hero = (svg: string, fx: number, fy: number, h: number, vbw: number, vbh: number, frac: number) => at(svg, fx, fy, h * vbw / vbh, h, frac);

const S = [
  layer(fieldForest()),
  layer(tree(150, 318, 0.55, { tone: 0.05 })), layer(tree(770, 318, 0.5, { tone: 0.05 })), layer(tree(1460, 318, 0.6, { tone: 0.05 })),
  layer(puzzle(240, 512)),
  at(arbusto3(0), 1430, 476, 130, 115, 0.896),
  layer(chest(1250, 492, 0.8)),
  layer(tree(90, 566, 0.85)),
  layer(signpost(735, 604)),
  hero(letron3(), 470, 672, 196, 330, 560, 0.968),
  hero(byle3(), 565, 666, 182, 290, 570, 0.968),
  hero(neymur3(), 660, 662, 176, 290, 500, 0.964),
  at(slime3(1), 1090, 766, 160, 142, 0.896),
  layer(herb(250, 812)),
  layer(tree(1530, 830, 1.05, { tone: -0.05 })),
  layer(foreground()),
].join('');

const hud = `
<div class="area"><div class="an">Bosque da Clareira</div><div class="as">Floresta Sussurrante · Região 1</div></div>
<div class="mini"><svg viewBox="0 0 220 150"><rect width="220" height="150" rx="14" fill="#1a2a1a"/>
<path d="M10,20 H210 V44 H10Z" fill="#4a6a3a"/><path d="M0,90 C60,84 110,92 130,90 C160,84 190,78 220,76" stroke="#c8a46a" stroke-width="9" fill="none"/>
<path d="M160,44 C150,70 130,90 110,150" stroke="#4aa0e0" stroke-width="8" fill="none"/>
<rect x="104" y="84" width="20" height="12" fill="#a8743e"/>
<circle cx="80" cy="92" r="6" fill="#ffe36a" stroke="#000" stroke-width="2"/>
<rect x="168" y="62" width="10" height="8" fill="#e8b848" stroke="#000"/><circle cx="148" cy="118" r="5" fill="#ff5a5a"/><circle cx="196" cy="56" r="5" fill="#ff5a5a"/>
<text x="64" y="44" font-family="Lilita" font-size="14" fill="#7ae6ff">?</text>
<path d="M14,140 L30,140" stroke="#fff" stroke-width="2"/><text x="34" y="144" font-family="Nunito" font-size="11" fill="#cfe">10 m</text></svg>
<div class="mlabel">M · Mapa</div></div>
<div class="quests"><div class="qh">📜 Missões</div>
 <div class="q main">⭐ Encontre as Sementes Sombrias <b>1/3</b></div>
 <div class="q">🌿 Ervas para a Dona Cida <b>2/5</b></div>
 <div class="q">🗿 O portão de pedra da runa <b>?</b></div></div>
<div class="prompt" style="left:700px;top:448px"><span class="key">E</span> Ler placa</div>
<div class="enemy" style="left:1040px;top:600px">Slime Verde <b>Nv 6</b></div>
<div class="enemy" style="left:1375px;top:486px">Arbustinho <b>Nv 3</b></div>
<div class="party"><div class="pf">${['neymur','letron','byle'].map((h,i)=>`<div class="pp"><div class="ph">${[neymur3(),letron3(),byle3()][i].replace(/viewBox="[^"]*"/, `viewBox="${['118 8 140 140','100 -15 150 150','106 30 140 140'][i]}"`)}</div><div class="pb"><div style="width:${[75,99,80][i]}%"></div></div></div>`).join('')}</div>
 <div class="gold">🪙 1.240 <span>· 🎒 23 itens</span></div></div>
<div class="keys"><span><i>WASD</i> mover</span><span><i>Shift</i> correr</span><span><i>E</i> interagir</span><span><i>M</i> mapa</span><span><i>I</i> inventário</span><span><i>H</i> voltar p/ casa</span><span><i>Esc</i> menu</span></div>`;
document.body.innerHTML = `<div id="w" class="sheet">${S}${hud}</div>`;
