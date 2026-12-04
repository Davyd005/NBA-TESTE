import { neymur3, letron3, byle3 } from '../src/art2/heroes3';
import { slime3, arbusto3 } from '../src/art2/monsters3';
import { forestBg3 } from '../src/art2/bg3';
import { sparkle } from '../src/art2/kit';

const crop = (svg: string, vb: string) => svg.replace(/viewBox="[^"]*"/, `viewBox="${vb}"`);
const N = neymur3(), L = letron3(), B = byle3();
const pos = (svg: string, l: number, t: number, w: number, h: number) => `<div style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px">${svg}</div>`;

const card = (svg: string, name: string, color: string, weapon: string, desc: string) => `<div class="card"><div class="art">${svg}</div><div class="nm" style="color:${color}">${name}</div><div class="cl">${weapon}</div><div class="rl">${desc}</div></div>`;
const sheetA = `<div id="a" class="sheet" style="height:900px;background:radial-gradient(circle at 50% 40%,#3a4a8a,#141a33)">
<div class="title">Armas únicas <span>· cada herói com a sua</span></div>
<div class="cards">${card(N, 'Neymur', '#7ee07a', 'Arco Canarinho', 'recurvo verde e ouro, esmeralda, flecha encaixada e o pingente de bola')}${card(L, 'Letron', '#ff8a6a', 'Lança e Aspis do Rei', 'lâmina gravada, penacho de crina e escudo com grega, louros e marcas de batalha')}${card(B, 'Byle', '#8fd3ff', 'Cajado Lua Sussurrante', 'madeira torcida com trepadeira, lua de ouro, cristal com anel e runas')}</div></div>`;

const mon = (svg: string, lv: string, t: string) => `<div class="mon"><div class="mart">${svg}</div><div class="lv">${lv}</div><div class="tn">${t}</div></div>`;
const sheetB = `<div id="b" class="sheet" style="height:900px;background:radial-gradient(ellipse at 50% 70%,#5a8a44,#20361c)">
<div class="title">Monstros novos <span>· o nível muda a aparência</span></div>
<div class="row">${mon(slime3(0), 'Nv 1–4', 'Slime Filhote')}<div class="arrow">➜</div>${mon(slime3(1), 'Nv 5–9', 'Slime Crescido')}<div class="arrow">➜</div>${mon(slime3(2), 'Nv 10+', 'Slime Corrompido')}</div>
<div class="row">${mon(arbusto3(0), 'Nv 1–4', 'Arbustinho')}<div class="arrow">➜</div>${mon(arbusto3(1), 'Nv 5–9', 'Arbusto Espinhento')}<div class="arrow">➜</div>${mon(arbusto3(2), 'Nv 10+', 'Arbusto Corrompido')}</div></div>`;

const bar = (pct: number, c1: string, c2: string, w = 200, h = 16) => `<div class="bar" style="width:${w}px;height:${h}px"><div style="width:${pct}%;background:linear-gradient(${c1},${c2})"></div></div>`;
const plate = (l: number, t: number, name: string, lv: string, tier: string, pct: number) => `<div class="plate" style="left:${l}px;top:${t}px"><div><b>${name}</b> <span class="lvl">Nv ${lv}</span> <span class="tier">${tier}</span></div>${bar(pct, '#ff7a6a', '#c8243a', 190, 12)}</div>`;
let trail = '';
const X0 = 470, Y0 = 285, X1 = 1110, Y1 = 520;
for (let i = 0; i < 16; i++) { const t = i / 16; const x = X1 - t * (X1 - X0), y = Y1 - t * (Y1 - Y0) + Math.sin(t * 6) * 14; trail += `<circle cx="${x}" cy="${y}" r="${18 - i}" fill="${i < 5 ? '#fff3a0' : i < 10 ? '#ffae3a' : '#ff5a2a'}" opacity="${0.9 - t * 0.8}"/>`; }
const fx = `<svg viewBox="0 0 1600 900" style="position:absolute;inset:0;width:1600px;height:900px;pointer-events:none" overflow="visible">
<defs><filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="boom"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffd24a"/><stop offset=".7" stop-color="#ff6a2a" stop-opacity=".8"/><stop offset="1" stop-color="#ff3a1a" stop-opacity="0"/></radialGradient></defs>
<g filter="url(#gl)">${trail}</g><circle cx="${X1}" cy="${Y1}" r="80" fill="url(#boom)"/>
${sparkle(X1 - 60, Y1 - 70, 12, '#fff') + sparkle(X1 + 60, Y1 + 60, 10, '#fff3a0')}
${[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*Math.PI*2;return `<circle cx="${X1+Math.cos(a)*100}" cy="${Y1+Math.sin(a)*70}" r="${6+i%3*3}" fill="#ffb02e" opacity=".8"/>`}).join('')}
</svg>`;
const heroCard = (svg: string, vb: string, name: string, lv: number, hp: number, hpM: number, mp: number, mpM: number, active = false) =>
  `<div class="hc ${active ? 'active' : ''}"><div class="pt">${crop(svg, vb)}</div><div class="hi"><div class="hn">${name} <span>Nv ${lv}</span></div>
   <div class="lbl">HP <b>${hp}/${hpM}</b></div>${bar(hp / hpM * 100, '#7af07a', '#2ea84a', 170, 14)}<div class="lbl">MP <b>${mp}/${mpM}</b></div>${bar(mp / mpM * 100, '#7ad0ff', '#2a7ad0', 170, 10)}</div></div>`;
const sheetC = `<div id="c" class="sheet" style="height:900px;position:relative;overflow:hidden">
${forestBg3()}
${pos(L, 470, 150, 270, 457)}
${pos(B, 270, 205, 232, 455)}
${pos(N, 30, 228, 285, 491)}
${pos(arbusto3(1), 1235, 323, 300, 265)}
${pos(slime3(2), 950, 378, 330, 292)}
${pos(slime3(0), 1320, 497, 230, 203)}
${plate(1290, 330, 'Arbusto Espinhento', '7', 'Crescido', 72)}
${plate(1010, 330, 'Slime Verde', '12', 'Corrompido', 38)}
${plate(1350, 556, 'Slime Verde', '2', 'Filhote', 100)}
${fx}
<div class="dmg" style="left:830px;top:470px">248</div><div class="weak" style="left:820px;top:575px">FRACO! 🔥</div>
<div class="banner">🔥 Bola de Fogo</div>
<div class="panel">
  <div class="cards3">${heroCard(N, '118 8 140 140', 'Neymur', 8, 142, 190, 30, 52)}${heroCard(L, '100 -15 150 150', 'Letron', 8, 260, 262, 18, 44)}${heroCard(B, '106 30 140 140', 'Byle', 8, 128, 160, 41, 86, true)}</div>
  <div class="cmd"><div class="turn">Vez de <b>Byle</b></div>
    <div class="btns"><div class="b">1 ⚔️ Atacar</div><div class="b sel">2 ✨ Habilidades</div><div class="b">3 🛡️ Defender</div><div class="b">4 🎒 Itens</div><div class="b">5 🔄 Trocar</div><div class="b team">6 🤝 Equipe</div></div>
    <div class="tb">Ataque em Equipe ${bar(70, '#ffe36a', '#ff9a2a', 300, 12)}</div></div>
</div></div>`;
document.body.innerHTML = sheetA + sheetB + sheetC;
