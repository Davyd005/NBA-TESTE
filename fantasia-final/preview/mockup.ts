import { neymurArqueiro, letronEspartano, byleMaga } from '../src/art2/heroes2';
import { neymur3, letron3, byle3 } from '../src/art2/heroes3';
import { slime2, arbusto2 } from '../src/art2/monsters2';
import { forestBg } from '../src/art2/bg2';
import { sparkle } from '../src/art2/kit';

const crop = (svg: string, vb: string) => svg.replace(/viewBox="[^"]*"/, `viewBox="${vb}"`);
const N2 = neymurArqueiro(), L2 = letronEspartano(), B2 = byleMaga();
const N = neymur3(), L = letron3(), B = byle3();
const pos = (svg: string, l: number, t: number, w: number, h: number, extra = '') => `<div style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px;${extra}">${svg}</div>`;

// ---------- Sheet 1: heroes ----------
const card = (svg: string, name: string, cls: string, color: string, role: string) => `<div class="card"><div class="art">${svg}</div><div class="nm" style="color:${color}">${name}</div><div class="cl">${cls}</div><div class="rl">${role}</div></div>`;
const cmp = (a: string, b: string, c: string, label: string) => `<div class="cmpc"><div class="cmpi">${a}</div><div class="cmpi">${b}</div><div class="cmpi big">${c}</div></div>`;
const sheet1 = `<div id="s1" class="sheet" style="height:900px;background:radial-gradient(circle at 50% 40%,#3a4a8a,#141a33)">
<div class="title">FANTASIA FINAL <span>· heróis (versão 3)</span></div>
<div class="cards">${card(N, 'Neymur', 'Arqueiro', '#7ee07a', 'Longa distância e buffs')}${card(L, 'Letron', 'Espartano', '#ff8a6a', 'Corpo a corpo bruto')}${card(B, 'Byle', 'Maga', '#8fd3ff', 'Suporte e magia')}</div></div>`;

// ---------- Sheet 2: monster evolution ----------
const mon = (svg: string, lv: string, t: string) => `<div class="mon"><div class="mart">${svg}</div><div class="lv">${lv}</div><div class="tn">${t}</div></div>`;
const sheet2 = `<div id="s2" class="sheet" style="height:820px;background:linear-gradient(#20304a,#101826)">
<div class="title">O nível muda a aparência do monstro</div>
<div class="row">${mon(slime2(0), 'Nv 1–4', 'Filhote')}<div class="arrow">➜</div>${mon(slime2(1), 'Nv 5–9', 'Crescido')}<div class="arrow">➜</div>${mon(slime2(2), 'Nv 10+', 'Corrompido')}</div>
<div class="row">${mon(arbusto2(0), 'Nv 1–4', 'Filhote')}<div class="arrow">➜</div>${mon(arbusto2(1), 'Nv 5–9', 'Crescido')}<div class="arrow">➜</div>${mon(arbusto2(2), 'Nv 10+', 'Corrompido')}</div></div>`;

// ---------- Sheet 3: battle ----------
const bar = (pct: number, c1: string, c2: string, w = 200, h = 16) => `<div class="bar" style="width:${w}px;height:${h}px"><div style="width:${pct}%;background:linear-gradient(${c1},${c2})"></div></div>`;
const plate = (l: number, t: number, name: string, lv: string, tier: string, pct: number) => `<div class="plate" style="left:${l}px;top:${t}px"><div><b>${name}</b> <span class="lvl">Nv ${lv}</span> <span class="tier">${tier}</span></div>${bar(pct, '#ff7a6a', '#c8243a', 190, 12)}</div>`;
let trail = '';
for (let i = 0; i < 16; i++) { const t = i / 16; const x = 1100 - t * 740, y = 560 - t * 280 + Math.sin(t * 6) * 14; trail += `<circle cx="${x}" cy="${y}" r="${18 - i}" fill="${i < 5 ? '#fff3a0' : i < 10 ? '#ffae3a' : '#ff5a2a'}" opacity="${0.9 - t * 0.8}"/>`; }
const fx = `<svg viewBox="0 0 1600 900" style="position:absolute;inset:0;width:1600px;height:900px;pointer-events:none" overflow="visible">
<defs><filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="boom"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffd24a"/><stop offset=".7" stop-color="#ff6a2a" stop-opacity=".8"/><stop offset="1" stop-color="#ff3a1a" stop-opacity="0"/></radialGradient></defs>
<g filter="url(#gl)">${trail}</g>
<circle cx="1110" cy="570" r="80" fill="url(#boom)"/>
<path d="M1110,500 L1120,548 L1166,530 L1130,568 L1176,592 L1126,588 L1134,632 L1110,594 L1080,630 L1092,588 L1046,594 L1090,566 L1056,532 L1100,550Z" fill="#fff3a0" opacity=".85" filter="url(#gl)"/>
${sparkle(1050, 500, 12, '#fff') + sparkle(1170, 630, 10, '#fff3a0')}
${[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*Math.PI*2;return `<circle cx="${1110+Math.cos(a)*100}" cy="${570+Math.sin(a)*80}" r="${6+i%3*3}" fill="#ffb02e" opacity=".8"/>`}).join('')}
${''}
</svg>`;
const heroCard = (svg: string, vb: string, name: string, lv: number, hp: number, hpM: number, mp: number, mpM: number, active = false) =>
  `<div class="hc ${active ? 'active' : ''}"><div class="pt">${crop(svg, vb)}</div><div class="hi"><div class="hn">${name} <span>Nv ${lv}</span></div>
   <div class="lbl">HP <b>${hp}/${hpM}</b></div>${bar(hp / hpM * 100, '#7af07a', '#2ea84a', 170, 14)}<div class="lbl">MP <b>${mp}/${mpM}</b></div>${bar(mp / mpM * 100, '#7ad0ff', '#2a7ad0', 170, 10)}</div></div>`;
const sheet3 = `<div id="s3" class="sheet" style="height:900px;position:relative;overflow:hidden">
${forestBg()}
${pos(N, 40, 196, 267, 460)}
${pos(B, 250, 156, 260, 510)}
${pos(L, 440, 136, 314, 532)}
${pos(arbusto2(1), 1300, 236, 260, 248)}
${pos(slime2(2), 1030, 392, 300, 286)}
${pos(slime2(0), 1370, 500, 200, 191)}
${plate(1330, 214, 'Arbustinho', '7', 'Crescido', 72)}
${plate(1076, 356, 'Slime Verde', '12', 'Corrompido', 38)}
${plate(1380, 478, 'Slime Verde', '2', 'Filhote', 100)}
${fx}
<div class="dmg" style="left:880px;top:190px">248</div><div class="weak" style="left:830px;top:290px">FRACO! 🔥</div>
<div class="banner">🔥 Bola de Fogo</div>
<div class="panel">
  <div class="cards3">${heroCard(N, '118 8 140 140', 'Neymur', 8, 142, 190, 30, 52)}${heroCard(L, '100 -15 150 150', 'Letron', 8, 260, 262, 18, 44)}${heroCard(B, '106 30 140 140', 'Byle', 8, 128, 160, 41, 86, true)}</div>
  <div class="cmd"><div class="turn">Vez de <b>Byle</b></div>
    <div class="btns"><div class="b">1 ⚔️ Atacar</div><div class="b sel">2 ✨ Habilidades</div><div class="b">3 🛡️ Defender</div><div class="b">4 🎒 Itens</div><div class="b">5 🔄 Trocar</div><div class="b team">6 🤝 Equipe</div></div>
    <div class="tb">Ataque em Equipe ${bar(70, '#ffe36a', '#ff9a2a', 300, 12)}</div></div>
</div></div>`;

import { heroSVG } from '../src/art/hero';
const v1 = (h: any, c: any) => heroSVG({ hero: h, classId: c });
const sheet0 = `<div id="s0" class="sheet" style="height:620px;background:radial-gradient(circle at 50% 40%,#3a4a8a,#141a33)"><div class="title">Evolução da arte <span>· v1 → v2 → v3</span></div>
<div class="cmprow">${cmp(v1('neymur','arqueiro'), N2, N, '')}${cmp(v1('letron','espartano'), L2, L, '')}${cmp(v1('byle','maga'), B2, B, '')}</div></div>`;
document.body.innerHTML = sheet0 + sheet1 + sheet2 + sheet3;
