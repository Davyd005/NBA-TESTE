import { neymur3, letron3, byle3 } from '../src/art2/heroes3';
import { slime3, arbusto3 } from '../src/art2/monsters3';
import { sceneForestTD, sceneVillageTD } from '../src/art2/topdown';

const at = (svg: string, fx: number, fy: number, w: number, h: number, frac: number) => `<div style="position:absolute;left:${fx - w / 2}px;top:${fy - h * frac}px;width:${w}px;height:${h}px">${svg}</div>`;
const hero = (svg: string, fx: number, fy: number, h: number, vbw: number, vbh: number, frac: number) => at(svg, fx, fy, h * vbw / vbh, h, frac);
const N = neymur3(), L = letron3(), B = byle3();
const party = (x: number, y: number, h: number, gap: number) =>
  hero(L, x - gap * 2, y - 4, h * 1.08, 330, 560, 0.968) + hero(B, x - gap, y - 2, h, 290, 570, 0.968) + hero(N, x, y, h * 0.97, 290, 500, 0.964);
const portraits = `<div class="party"><div class="pf">${[N, L, B].map((s, i) => `<div class="pp"><div class="ph">${s.replace(/viewBox="[^"]*"/, `viewBox="${['118 8 140 140', '100 -15 150 150', '106 30 140 140'][i]}"`)}</div><div class="pb"><div style="width:${[75, 99, 80][i]}%"></div></div></div>`).join('')}</div><div class="gold">🪙 1.240 <span>· 🎒 23 itens</span></div></div>`;
const keys = `<div class="keys"><span><i>WASD</i> mover</span><span><i>Shift</i> correr</span><span><i>E</i> interagir</span><span><i>M</i> mapa</span><span><i>I</i> inventário</span><span><i>H</i> voltar p/ casa</span><span><i>Esc</i> menu</span></div>`;
const tag = (label: string) => `<div class="model">${label}</div>`;

const A = `<div id="A" class="sheet">${sceneForestTD()}
${at(arbusto3(0), 480, 604, 125, 110, 0.896)}
${at(slime3(1), 1310, 545, 100, 89, 0.896)}
${party(790, 540, 108, 58)}
<div class="area"><div class="an">Arredores da Casa</div><div class="as">Floresta Sussurrante · Região 1</div></div>
<div class="quests" style="top:20px"><div class="qh">📜 Missões</div><div class="q main">⭐ Encontre as Sementes Sombrias <b>1/3</b></div><div class="q">🌿 Ervas para a Dona Cida <b>2/5</b></div><div class="q">🕳️ Explore a gruta do penhasco <b>!</b></div></div>
<div class="enemy" style="left:1262px;top:440px">Slime Verde <b>Nv 6</b></div>
<div class="enemy" style="left:432px;top:480px">Arbustinho <b>Nv 3</b></div>
<div class="prompt" style="left:590px;top:358px"><span class="key">E</span> Ler placa</div>
${portraits}${keys}${tag('MODELO A · câmera de cima, mais perto')}</div>`;

const Bs = `<div id="B" class="sheet">${sceneVillageTD()}
${party(770, 552, 72, 38)}
<div class="area"><div class="an">Vila Maré</div><div class="as">Litoral Azul · Região 2</div></div>
<div class="quests" style="top:20px;left:auto"><div class="qh">📜 Missões</div><div class="q main">⭐ Fale com o faroleiro <b>!</b></div><div class="q">🐟 Peixes para a pousada <b>0/4</b></div><div class="q">🛒 Loja nova na praça</div></div>
<div class="prompt" style="left:830px;top:452px"><span class="key">E</span> Falar com Seu Zé</div>
${portraits}${keys}${tag('MODELO B · câmera mais alta, mais mundo na tela')}</div>`;
document.body.innerHTML = A + Bs;
