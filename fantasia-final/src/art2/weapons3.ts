// Armas detalhadas e únicas de cada herói (v3). Cada função desenha direto no Pic do herói.
import { OL, Pic, Pt, mix, smooth, sparkle, star, tubePath } from './kit';

type C3 = { light: string; base: string; dark: string };
const C = (light: string, base: string, dark: string): C3 => ({ light, base, dark });
const GOLD = C('#fff4b8', '#e8b848', '#7a5010');
const f = (n: number) => n.toFixed(1);

function hgrad(p: Pic, c: C3) { return p.lin([c.light, c.base, c.dark], 0, 0, 1, 0); }
function dgrad(p: Pic, c: C3) { return p.lin([c.light, c.base, c.dark], 0, 0, 1, 1); }
function rivet(p: Pic, x: number, y: number, r = 2.4) {
  p.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${p.rad(['#fffbe0', '#e8b848', '#6a4408'], 0.35, 0.3, 0.8)}" stroke="${OL}" stroke-width="1"/>`);
}
function gem(p: Pic, x: number, y: number, r: number, c: C3) {
  p.add(`<path d="M${x},${y - r} L${x + r * 0.85},${y} L${x},${y + r} L${x - r * 0.85},${y}Z" fill="${p.rad([c.light, c.base, c.dark], 0.35, 0.3, 0.9)}" stroke="${OL}" stroke-width="1.6"/>`);
  p.add(`<path d="M${x},${y - r} L${x},${y + r} M${x - r * 0.85},${y} L${x + r * 0.85},${y}" stroke="rgba(255,255,255,.25)" stroke-width=".8"/>`);
  p.add(`<path d="M${x - r * 0.15},${y - r * 0.7} L${x - r * 0.55},${y - r * 0.05} L${x - r * 0.2},${y - r * 0.1}Z" fill="#fff" opacity=".85"/>`);
}
/** Faixa (anel) perpendicular a uma direção. */
function band(p: Pic, x: number, y: number, ang: number, w: number, h: number, c: C3) {
  p.add(`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h * 0.3}" fill="${hgrad(p, c)}" stroke="${OL}" stroke-width="1.6"/><path d="M${-w / 2 + 1.5},${-h / 2 + 1.2} h${w - 3}" stroke="rgba(255,255,255,.6)" stroke-width="1"/></g>`);
}

// =============================================================================
// NEYMUR — Arco recurvo composto "Canarinho": lâminas de madeira laqueada verde,
// incrustações de ouro, empunhadura trançada, esmeralda, ponteiras-folha e flecha encaixada.
export function neymurBow(p: Pic) {
  const cx = 262, cy = 250;
  const upper: [number, number, number][] = [
    [266, 230, 17], [274, 204, 15.5], [283, 176, 14], [289, 146, 12.5], [288, 120, 11], [281, 100, 9.5], [271, 86, 8], [266, 74, 7], [272, 62, 6],
  ];
  const lower = upper.map(([x, y, w]) => [x, 2 * cy - y, w] as [number, number, number]);
  const wood = C('#c27a44', '#7a3a18', '#2e1006');
  const lacq = C('#9cf08a', '#2f9a44', '#0f4a1c');

  // string (behind the limbs, slightly drawn) + serving + silencers
  const sTop: Pt = [270, 66], sBot: Pt = [270, 434];
  p.add(`<path d="M${sTop[0]},${sTop[1]} L252,250 L${sBot[0]},${sBot[1]}" stroke="${OL}" stroke-width="3.6" fill="none"/><path d="M${sTop[0]},${sTop[1]} L252,250 L${sBot[0]},${sBot[1]}" stroke="#f6eedc" stroke-width="1.8" fill="none"/>`);
  p.add(`<path d="M255.5,212 L252,250 L255.5,288" stroke="#2a2a2a" stroke-width="3.4" fill="none"/><path d="M255.5,212 L252,250 L255.5,288" stroke="#3c9a48" stroke-width="2.2" fill="none" stroke-dasharray="2 1.4"/>`);
  for (const [x, y, s] of [[262, 140, 1], [262, 360, -1]] as [number, number, number][]) {
    for (let k = -2; k <= 2; k++) p.add(`<path d="M${x},${y + k * 2} q${-7 + k},${s * 4} ${-10 + k * 1.5},${s * 10}" stroke="${k % 2 ? '#ffe36a' : '#3c9a48'}" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  }

  for (const pts of [upper, lower]) {
    const { d } = tubePath(pts);
    p.add(`<path d="${d}" fill="${hgrad(p, wood)}" stroke="${OL}" stroke-width="2.8" stroke-linejoin="round"/>`);
    // green lacquer back (outer side), narrower tube offset outward
    const back = pts.map(([x, y, w]) => [x + w * 0.16, y, w * 0.5] as [number, number, number]).slice(0, -1);
    p.add(`<path d="${tubePath(back).d}" fill="${hgrad(p, lacq)}" stroke="rgba(10,40,16,.8)" stroke-width="1.2"/>`);
    // gold inlay vine along the lacquer
    const mid = back.slice(1, -1).map(([x, y]) => [x, y] as Pt);
    p.add(`<path d="${smooth(mid)}" stroke="${GOLD.base}" stroke-width="1.4" fill="none" stroke-dasharray="7 3 1.5 3"/>`);
    for (let i = 1; i < back.length - 2; i++) {
      const [x, y] = back[i];
      const s = pts === upper ? -1 : 1;
      p.add(`<path d="M${f(x)},${f(y)} q4,${s * 3} 3,${s * 8} q-4,${-s * 2} -3,${-s * 8}Z" fill="${GOLD.light}" stroke="${GOLD.dark}" stroke-width=".6"/>`);
    }
    // gloss line on the wood belly
    const gl = pts.slice(1, -2).map(([x, y, w]) => [x - w * 0.28, y] as Pt);
    p.add(`<path d="${smooth(gl)}" stroke="rgba(255,220,180,.45)" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
    // gold collar bands (limb root and near the recurve)
    const ang = (i: number) => Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]) * 180 / Math.PI + 90;
    band(p, pts[1][0], pts[1][1], ang(1), 18, 6, GOLD);
    band(p, pts[5][0], pts[5][1], ang(5), 12, 5, GOLD);
    // leaf-shaped gold finial on the tip
    const [tx, ty] = pts[pts.length - 1];
    const sgn = pts === upper ? -1 : 1;
    p.add(`<path d="M${tx - 3},${ty - sgn * 2} C${tx - 2},${ty + sgn * 10} ${tx + 10},${ty + sgn * 16} ${tx + 16},${ty + sgn * 12} C${tx + 14},${ty + sgn * 4} ${tx + 8},${ty - sgn * 2} ${tx - 3},${ty - sgn * 2}Z" fill="${dgrad(p, GOLD)}" stroke="${OL}" stroke-width="1.8"/>`);
    p.add(`<path d="M${tx},${ty + sgn * 1} Q${tx + 6},${ty + sgn * 8} ${tx + 13},${ty + sgn * 11}" stroke="${GOLD.dark}" stroke-width="1" fill="none"/>`);
    p.add(`<circle cx="${tx}" cy="${ty}" r="3" fill="${GOLD.light}" stroke="${OL}" stroke-width="1.2"/>`);
  }

  // riser: carved dark wood block with gold wings and emerald
  p.shape(`M258,214 C270,208 278,214 278,224 L276,276 C276,286 268,292 258,286 C254,268 254,232 258,214Z`, hgrad(p, C('#8a5030', '#4a2410', '#1e0a04')), { ol: 2.6 });
  for (const s of [-1, 1]) {
    p.add(`<path d="M276,${250 + s * 30} C290,${250 + s * 34} 298,${250 + s * 46} 296,${250 + s * 58} C290,${250 + s * 48} 284,${250 + s * 42} 276,${250 + s * 42}Z" fill="${dgrad(p, GOLD)}" stroke="${OL}" stroke-width="1.8"/>`);
    p.add(`<path d="M280,${250 + s * 36} Q290,${250 + s * 42} 292,${250 + s * 52}" stroke="${GOLD.dark}" stroke-width="1" fill="none"/>`);
  }
  // emerald in a star setting above the grip
  p.add(star(272, 222, 10, GOLD.base, `stroke="${OL}" stroke-width="1.4"`));
  gem(p, 272, 222, 6.5, C('#c8ffd0', '#2fc060', '#0a5a24'));
  // wrapped grip (leather, criss-cross) under the hand
  p.shape('M256,234 h20 v40 h-20z', hgrad(p, C('#a06a3a', '#5e3418', '#2a1408')), { ol: 2 });
  for (let k = 0; k < 6; k++) p.add(`<path d="M256,${236 + k * 6.5} L276,${240 + k * 6.5}" stroke="#2a1408" stroke-width="1.6"/><path d="M256,${237 + k * 6.5} L276,${241 + k * 6.5}" stroke="rgba(255,200,140,.35)" stroke-width=".8"/>`);
  p.add(`<path d="M256,234 h20 M256,274 h20" stroke="${GOLD.base}" stroke-width="2.4"/>`);

  // nocked arrow resting on the shelf
  const ay = 246;
  p.add(`<path d="M252,${ay + 4} L346,${ay}" stroke="${OL}" stroke-width="5.2" stroke-linecap="round"/><path d="M252,${ay + 4} L346,${ay}" stroke="${p.lin(['#f0d4a0', '#b08050', '#6a4626'])}" stroke-width="2.8"/>`);
  // fletching (green + gold)
  for (const [dy, c] of [[-1, '#3fb04e'], [1, '#ffd84a']] as [number, string][]) {
    p.add(`<path d="M254,${ay + 4} C258,${ay + 4 + dy * 12} 270,${ay + 3 + dy * 13} 280,${ay + 3 + dy * 3} L282,${ay + 3} Z" fill="${c}" stroke="${OL}" stroke-width="1.5"/>`);
    p.add(`<path d="M258,${ay + 4 + dy * 3} L276,${ay + 3 + dy * 4} M262,${ay + 4 + dy * 6} L272,${ay + 3 + dy * 5}" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>`);
  }
  p.add(`<rect x="250" y="${ay}" width="5" height="8" rx="1.5" fill="#ffd84a" stroke="${OL}" stroke-width="1.2"/>`);
  // broadhead
  p.add(`<path d="M342,${ay} L346,${ay - 9} L366,${ay - 0.5} L346,${ay + 9}Z" fill="${p.lin(['#ffffff', '#c8d2dc', '#6a7682'])}" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>`);
  p.add(`<path d="M346,${ay - 0.5} L366,${ay - 0.5}" stroke="#55606a" stroke-width="1"/><path d="M347,${ay - 6} L362,${ay - 1.4}" stroke="#fff" stroke-width="1.2"/>`);
  p.add(`<rect x="338" y="${ay - 2.6}" width="6" height="5.4" fill="${GOLD.base}" stroke="${OL}" stroke-width="1"/>`);
  p.add(sparkle(366, ay - 1, 6, '#fff'));

  // tiny dangling ball charm (his signature) from the lower wing
  p.add(`<path d="M294,306 C296,318 292,326 294,334" stroke="${GOLD.dark}" stroke-width="1.4" fill="none" stroke-dasharray="2 1.2"/>`);
  p.add(`<circle cx="294" cy="341" r="7" fill="${p.rad(['#ffffff', '#e8eef4', '#8a96a4'], 0.35, 0.3, 0.9)}" stroke="${OL}" stroke-width="1.6"/>`);
  p.add(`<path d="M294,337 l3.2,2.3 -1.2,3.8 h-4 l-1.2,-3.8z" fill="#1c1424"/><path d="M294,337 v-3 M297.2,339.3 l3,-1.2 M296,343.1 l2,3 M292,343.1 l-2,3 M290.8,339.3 l-3,-1.2" stroke="#1c1424" stroke-width=".8"/>`);
  void cx;
}

// =============================================================================
// LETRON — Lança "Rei da Arena": lâmina-folha gravada, alvado de bronze com anéis,
// penacho vermelho de crina, haste com veios, empunhadura de couro e sauroter.
export function letronSpear(p: Pic, bronze: C3, red: C3) {
  const ang = Math.atan2(34, 428) * 180 / Math.PI; // tilt of the shaft
  p.add(`<g transform="translate(272 28) rotate(${f(ang)})">`);
  const wood = C('#c48a52', '#7a4a1e', '#3a1e08');
  // shaft
  p.add(`<rect x="-6" y="-6" width="12" height="440" rx="6" fill="${OL}"/><rect x="-4" y="-4" width="8" height="436" rx="4" fill="${hgrad(p, wood)}"/>`);
  for (let i = 0; i < 9; i++) { const y = 20 + i * 46; p.add(`<path d="M-1.6,${y} q1.4,10 -.4,22 M1.6,${y + 14} q-1,9 .5,18" stroke="rgba(40,16,4,.55)" stroke-width=".9" fill="none"/>`); }
  // leather grip around the hand (local y≈230)
  p.add(`<rect x="-7" y="196" width="14" height="70" rx="3" fill="${hgrad(p, C('#9a5a2e', '#5a2a10', '#240c02'))}" stroke="${OL}" stroke-width="1.8"/>`);
  for (let k = 0; k < 9; k++) p.add(`<path d="M-7,${200 + k * 7.5} L7,${205 + k * 7.5}" stroke="#1e0a02" stroke-width="1.6"/><path d="M-7,${201.2 + k * 7.5} L7,${206.2 + k * 7.5}" stroke="rgba(255,190,130,.3)" stroke-width=".8"/>`);
  for (const y of [194, 268]) band(p, 0, y, 0, 18, 6, bronze);
  for (const y of [120, 330]) { band(p, 0, y, 0, 15, 5, bronze); p.add(`<path d="M-7,${y + 4} l7,5 7,-5" stroke="${bronze.dark}" stroke-width="1.2" fill="none"/>`); }
  // butt spike (sauroter): collar + square spike
  band(p, 0, 420, 0, 16, 7, bronze);
  p.add(`<path d="M-7,424 L-5,446 L0,470 L5,446 L7,424Z" fill="${hgrad(p, bronze)}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/><path d="M0,426 L0,468" stroke="${bronze.dark}" stroke-width="1.2"/><path d="M-3,430 L-2,448" stroke="rgba(255,255,255,.6)" stroke-width="1.2"/>`);
  // red horsehair tassel tied below the socket
  for (let i = 0; i < 14; i++) {
    const a = (i / 13 - 0.5) * 14, len = 46 + (i % 4) * 7;
    p.add(`<path d="M${f(a * 0.35)},18 C${f(a * 0.6 - 6)},${30} ${f(a - 14)},${18 + len * 0.6} ${f(a - 18 + (i % 3) * 3)},${18 + len}" stroke="${i % 3 === 0 ? red.light : i % 3 === 1 ? red.base : red.dark}" stroke-width="${3.4 - (i % 2)}" fill="none" stroke-linecap="round"/>`);
  }
  p.add(`<path d="M-6,14 C-14,22 -16,34 -14,44" stroke="${OL}" stroke-width="1" fill="none" opacity=".5"/>`);
  band(p, 0, 17, 0, 16, 6, GOLD);
  // socket (alvado): tapering bronze with rings
  p.add(`<path d="M-8,10 L-6,-34 L6,-34 L8,10Z" fill="${hgrad(p, bronze)}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>`);
  for (const y of [2, -12, -26]) p.add(`<path d="M-8,${y} h16" stroke="${OL}" stroke-width="1.4"/><path d="M-7,${y - 1.6} h14" stroke="${bronze.light}" stroke-width="1.2"/>`);
  rivet(p, 0, -5, 2.2); rivet(p, 0, -19, 2);
  // leaf blade with mid-rib (two-tone halves), bevelled edges and etching
  const blade = 'M0,-118 C12,-100 18,-80 15,-62 C13,-48 7,-40 6,-34 L-6,-34 C-7,-40 -13,-48 -15,-62 C-18,-80 -12,-100 0,-118Z';
  p.add(`<path d="${blade}" fill="${OL}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`);
  const c = p.clip(blade);
  p.add(`<g clip-path="${c}"><rect x="-20" y="-140" width="20" height="110" fill="${p.lin(['#ffffff', '#dfe6ec', '#9aa6b2'], 0, 0, 1, 0)}"/><rect x="0" y="-140" width="20" height="110" fill="${p.lin(['#8a96a2', '#5a6672', '#3a444e'], 0, 0, 1, 0)}"/>`);
  p.add(`<path d="M0,-118 C9,-100 13,-82 11,-62 C10,-50 5,-42 4,-34 M0,-118 C-9,-100 -13,-82 -11,-62 C-10,-50 -5,-42 -4,-34" stroke="rgba(255,255,255,.75)" stroke-width="1.4" fill="none"/>`);
  // etched gold meander/flame pattern on the blade base
  p.add(`<path d="M-7,-46 C-9,-56 -4,-60 -3,-66 C-2,-60 2,-58 0,-50 M7,-46 C9,-56 4,-60 3,-66 C2,-60 -2,-58 0,-50" stroke="${GOLD.base}" stroke-width="1.5" fill="none"/>`);
  p.add(`<circle cx="0" cy="-74" r="3.2" fill="none" stroke="${GOLD.base}" stroke-width="1.3"/><path d="M0,-80 L0,-106" stroke="${GOLD.dark}" stroke-width="1"/></g>`);
  p.add(`<path d="M0,-114 L0,-38" stroke="${OL}" stroke-width="1.4" opacity=".6"/>`);
  p.add(`<path d="${blade}" fill="none" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`);
  p.add(sparkle(-6, -98, 9, '#fff') + sparkle(10, -66, 4, '#fff'));
  p.add('</g>');
}

/** Aspis (escudo hoplita): borda com rebites, faixa de grega, campo vermelho martelado,
 *  lambda em relevo, coroa de louros e marcas de batalha. */
export function letronShield(p: Pic, bronze: C3, red: C3) {
  const cx = 118, cy = 262;
  p.add(`<ellipse cx="${cx + 6}" cy="${cy + 8}" rx="78" ry="78" fill="rgba(0,0,0,.22)"/>`);
  p.add(`<circle cx="${cx}" cy="${cy}" r="78" fill="${OL}"/>`);
  p.add(`<circle cx="${cx}" cy="${cy}" r="75" fill="${p.rad([bronze.light, bronze.base, bronze.dark], 0.32, 0.28, 0.9)}"/>`);
  p.add(`<circle cx="${cx}" cy="${cy}" r="73" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/>`);
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; rivet(p, cx + Math.cos(a) * 70, cy + Math.sin(a) * 70, 2.3); }
  // meander band
  const r0 = 53, r1 = 65;
  p.add(`<circle cx="${cx}" cy="${cy}" r="${r1 + 1.5}" fill="${OL}"/><circle cx="${cx}" cy="${cy}" r="${r1}" fill="${p.rad(['#3a0a0a', '#1e0606'], 0.5, 0.5, 0.6)}"/>`);
  const N = 22, unit: Pt[] = [[0, 0.12], [0, 0.88], [0.78, 0.88], [0.78, 0.3], [0.32, 0.3], [0.32, 0.62], [0.55, 0.62]];
  let key = '';
  for (let k = 0; k < N; k++) {
    const pts = unit.map(([u, v]) => { const a = ((k + u) / N) * Math.PI * 2 - Math.PI / 2, r = r0 + v * (r1 - r0); return `${f(cx + Math.cos(a) * r)},${f(cy + Math.sin(a) * r)}`; });
    key += `M${pts.join(' L')} `;
  }
  p.add(`<path d="${key}" stroke="${bronze.base}" stroke-width="2.2" fill="none" stroke-linejoin="miter"/>`);
  p.add(`<circle cx="${cx}" cy="${cy}" r="${r0 + 0.6}" fill="none" stroke="${bronze.base}" stroke-width="1.6"/><circle cx="${cx}" cy="${cy}" r="${r1 - 0.6}" fill="none" stroke="${bronze.base}" stroke-width="1.6"/>`);
  // red field, hammered
  p.add(`<circle cx="${cx}" cy="${cy}" r="${r0 - 1}" fill="${p.rad([mix(red.base, 0.25), red.base, red.dark], 0.38, 0.32, 0.85)}" stroke="${OL}" stroke-width="2.2"/>`);
  let seed = 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let i = 0; i < 40; i++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 46; p.add(`<circle cx="${f(cx + Math.cos(a) * r)}" cy="${f(cy + Math.sin(a) * r)}" r="${f(1.2 + rnd() * 1.6)}" fill="${rnd() > 0.5 ? 'rgba(255,170,150,.18)' : 'rgba(60,0,0,.22)'}"/>`); }
  // laurel wreath
  for (const s of [-1, 1]) {
    let st = '';
    for (let i = 0; i < 7; i++) {
      const a = Math.PI / 2 + s * (0.35 + i * 0.27), r = 41;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      const ta = a + s * Math.PI / 2;
      for (const side of [-1, 1]) {
        const la = ta + side * 0.75 + Math.PI;
        const lx = x + Math.cos(la) * 9, ly = y + Math.sin(la) * 9;
        st += `<path d="M${f(x)},${f(y)} Q${f((x + lx) / 2 + Math.cos(la + 1.4) * 3)},${f((y + ly) / 2 + Math.sin(la + 1.4) * 3)} ${f(lx)},${f(ly)} Q${f((x + lx) / 2 + Math.cos(la - 1.4) * 3)},${f((y + ly) / 2 + Math.sin(la - 1.4) * 3)} ${f(x)},${f(y)}Z" fill="${hgrad(p, GOLD)}" stroke="${OL}" stroke-width=".9"/>`;
      }
    }
    const a0 = Math.PI / 2 + s * 0.3, a1 = Math.PI / 2 + s * 2.1;
    p.add(`<path d="M${f(cx + Math.cos(a0) * 41)},${f(cy + Math.sin(a0) * 41)} A41,41 0 0 ${s > 0 ? 1 : 0} ${f(cx + Math.cos(a1) * 41)},${f(cy + Math.sin(a1) * 41)}" stroke="${GOLD.dark}" stroke-width="1.6" fill="none"/>` + st);
  }
  // lambda in relief
  const lam = `M${cx - 21},${cy + 25} L${cx},${cy - 30} L${cx + 21},${cy + 25}`;
  p.add(`<path d="${lam}" stroke="${OL}" stroke-width="15" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${lam}" stroke="${p.lin([bronze.light, bronze.base, bronze.dark], 0, 0, 1, 1)}" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M${cx - 19},${cy + 21} L${cx - 1},${cy - 26}" stroke="rgba(255,255,255,.7)" stroke-width="2" stroke-linecap="round"/>`);
  // battle scratches + dent
  p.add(`<path d="M${cx + 14},${cy - 36} l18,10 M${cx + 18},${cy - 30} l12,6 M${cx - 34},${cy + 4} l10,-14 M${cx + 26},${cy + 22} l-6,14" stroke="rgba(255,220,200,.55)" stroke-width="1.2" stroke-linecap="round"/>`);
  p.add(`<path d="M${cx + 52},${cy - 44} q6,-4 10,2" stroke="${bronze.dark}" stroke-width="2" fill="none"/><path d="M${cx - 60},${cy + 34} l6,4" stroke="rgba(255,255,255,.5)" stroke-width="1.4"/>`);
  // sheen
  p.add(`<path d="M${cx - 56},${cy - 30} C${cx - 44},${cy - 58} ${cx - 16},${cy - 72} ${cx + 12},${cy - 70}" stroke="#fff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>`);
}

// =============================================================================
// BYLE — Cajado "Lua Sussurrante": duas madeiras torcidas com trepadeira e folhas,
// lua crescente de filigrana dourada, cristal flutuante com anéis orbitais, runas,
// e amuletos pendurados (lua, estrela e fita).
export function byleStaff(p: Pic) {
  const ang = Math.atan2(30, 386) * 180 / Math.PI;
  p.add(`<g transform="translate(266 70) rotate(${f(ang)})">`);
  const wood = C('#a07ac0', '#4a2a5e', '#1a0a24');
  // twisted shaft: two strands spiralling
  const strand = (ph: number) => { const pts: [number, number, number][] = []; for (let y = -6; y <= 388; y += 14) pts.push([Math.sin(y / 22 + ph) * 3.6, y, 7.5 - (y > 360 ? (y - 360) / 8 : 0)]); return pts; };
  for (const ph of [Math.PI, 0]) {
    const pts = strand(ph);
    p.add(`<path d="${tubePath(pts).d}" fill="${hgrad(p, wood)}" stroke="${OL}" stroke-width="2"/>`);
  }
  // front highlight bits where strand 0 crosses over
  for (let y = 0; y < 380; y += 69) p.add(`<path d="M-2,${y + 6} q3,10 2,22" stroke="rgba(230,200,255,.45)" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
  // green vine with leaves winding down
  let vine = 'M0,-4';
  for (let y = 0; y <= 200; y += 10) vine += ` L${f(Math.sin(y / 16) * 9)},${y}`;
  p.add(`<path d="${vine}" stroke="${OL}" stroke-width="4" fill="none"/><path d="${vine}" stroke="#4ac060" stroke-width="2.2" fill="none"/>`);
  for (let y = 12; y <= 196; y += 26) {
    const x = Math.sin(y / 16) * 9, s = Math.sin(y / 16) > 0 ? 1 : -1;
    p.add(`<path d="M${f(x)},${y} C${f(x + s * 6)},${y - 8} ${f(x + s * 16)},${y - 6} ${f(x + s * 18)},${y + 2} C${f(x + s * 12)},${y + 8} ${f(x + s * 4)},${y + 6} ${f(x)},${y}Z" fill="${p.lin(['#b6ff9a', '#3fb04e', '#145a24'], 0, 0, 1, 1)}" stroke="${OL}" stroke-width="1.3"/><path d="M${f(x)},${y} L${f(x + s * 14)},${y + 1}" stroke="#145a24" stroke-width=".8"/>`);
  }
  // gold bands with runes
  for (const y of [222, 300]) {
    p.add(`<rect x="-10" y="${y}" width="20" height="13" rx="3" fill="${hgrad(p, GOLD)}" stroke="${OL}" stroke-width="1.6"/>`);
    p.add(`<path d="M-6,${y + 3} l2,7 2,-7 M1,${y + 3} v7 l4,-3.5 -4,-3.5" stroke="#5a3a08" stroke-width="1" fill="none"/>`);
  }
  // pointed gold foot cap
  p.add(`<path d="M-7,378 L7,378 L3,398 L0,404 L-3,398Z" fill="${hgrad(p, GOLD)}" stroke="${OL}" stroke-width="1.8"/>`);
  // head: strands split and curl into a cradle
  p.add(`<path d="M-3,0 C-24,-18 -30,-46 -18,-70 C-10,-84 4,-86 8,-78" stroke="${OL}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-3,0 C-24,-18 -30,-46 -18,-70 C-10,-84 4,-86 8,-78" stroke="${wood.base}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-6,-4 C-24,-22 -27,-46 -17,-66" stroke="${wood.light}" stroke-width="1.6" fill="none" opacity=".6"/>`);
  p.add(`<path d="M3,0 C22,-14 26,-36 18,-52" stroke="${OL}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M3,0 C22,-14 26,-36 18,-52" stroke="${wood.base}" stroke-width="6" fill="none" stroke-linecap="round"/>`);
  // gold filigree crescent moon behind crystal
  const moon = 'M-2,-128 C-40,-122 -56,-80 -40,-46 C-30,-26 -8,-16 12,-20 C-12,-28 -28,-52 -26,-78 C-24,-104 -12,-120 -2,-128Z';
  p.shape(moon, p.lin([GOLD.light, GOLD.base, GOLD.dark], 0, 0, 1, 1), { ol: 2.4, hiD: 'M-6,-124 C-30,-112 -40,-88 -36,-62 L-30,-64 C-32,-88 -22,-110 -6,-124Z', hi: 'rgba(255,255,255,.55)' });
  p.add(`<path d="M-14,-112 C-32,-96 -36,-70 -28,-50 C-24,-40 -16,-32 -6,-28" stroke="${GOLD.dark}" stroke-width="1.1" fill="none"/>`);
  for (const [x, y] of [[-30, -98], [-36, -72], [-30, -48], [-14, -32]] as Pt[]) p.add(`<circle cx="${x}" cy="${y}" r="2.6" fill="none" stroke="${GOLD.dark}" stroke-width="1"/>`);
  // floating crystal + glow + orbit rings
  const cy0 = -66;
  p.add(`<circle cx="4" cy="${cy0}" r="34" fill="${p.rad(['#eafcff@0.9', '#8ae6ff@0.4', '#b08aff@0'], 0.5, 0.5, 0.5)}"/>`);
  p.add(`<ellipse cx="4" cy="${cy0}" rx="30" ry="8" fill="none" stroke="#c8f6ff" stroke-width="1.6" opacity=".9" transform="rotate(-18 4 ${cy0})" stroke-dasharray="40 6 4 6"/>`);
  const crystal = `M4,${cy0 - 30} L18,${cy0 - 6} L12,${cy0 + 22} L4,${cy0 + 30} L-4,${cy0 + 22} L-10,${cy0 - 6}Z`;
  p.add(`<g filter="${p.glow(5)}"><path d="${crystal}" fill="${p.lin(['#e8fdff', '#7ee6ff', '#6a3ac0'], 0, 0, 1, 1)}" stroke="#1a3a6a" stroke-width="2.2" stroke-linejoin="round"/></g>`);
  p.add(`<path d="M4,${cy0 - 30} L4,${cy0 + 30} M-10,${cy0 - 6} L4,${cy0 + 2} L18,${cy0 - 6} M4,${cy0 + 2} L12,${cy0 + 22} M4,${cy0 + 2} L-4,${cy0 + 22}" stroke="rgba(255,255,255,.55)" stroke-width="1" fill="none"/>`);
  p.add(`<path d="M4,${cy0 - 26} L-6,${cy0 - 6} L1,${cy0 - 2}Z" fill="#fff" opacity=".85"/>`);
  // front half of the orbit ring (over the crystal)
  p.add(`<path d="M-24,${cy0 + 8} A30,8 0 0 0 32,${cy0 - 10}" fill="none" stroke="#fff" stroke-width="2" transform="rotate(-18 4 ${cy0})" opacity=".95"/>`);
  p.add(`<circle cx="30" cy="${cy0 - 18}" r="3" fill="#fff" filter="${p.glow(2)}"/><circle cx="-22" cy="${cy0 + 12}" r="2.2" fill="#d8c8ff" filter="${p.glow(2)}"/>`);
  // runes floating around
  p.add(`<g fill="none" stroke="#bff4ff" stroke-width="1.4" opacity=".85" filter="${p.glow(1.5)}"><path d="M36,-110 l4,8 4,-8 M40,-102 v6"/><path d="M-50,-20 h8 l-4,-7z"/><path d="M38,-34 a4,4 0 1 1 0.1,0 M38,-38 v8"/></g>`);
  // hanging charms: chain with moon + star + ribbon
  p.add(`<path d="M-30,-42 C-34,-26 -36,-12 -34,4" stroke="${GOLD.dark}" stroke-width="1.5" fill="none" stroke-dasharray="2.5 1.5"/>`);
  p.add(star(-34, 12, 7, GOLD.light, `stroke="${OL}" stroke-width="1.2"`));
  p.add(`<path d="M-22,-30 C-20,-16 -22,-4 -20,6" stroke="${GOLD.dark}" stroke-width="1.5" fill="none" stroke-dasharray="2.5 1.5"/><path d="M-22,8 a6,6 0 1 0 6,8 a4.5,4.5 0 1 1 -6,-8z" fill="#cfe8ff" stroke="${OL}" stroke-width="1.2"/>`);
  p.add(`<path d="M-8,4 C-20,14 -26,34 -40,46 C-30,46 -22,40 -18,32 C-16,44 -20,56 -30,66 C-14,60 -8,40 -6,10Z" fill="${p.lin(['#b08aff', '#6a3ac0', '#2e1460'])}" stroke="${OL}" stroke-width="1.6"/>`);
  p.add(`<path d="M-12,8 C-6,4 2,4 8,8 C4,12 -6,12 -12,8Z" fill="#6a3ac0" stroke="${OL}" stroke-width="1.4"/>`);
  p.add(sparkle(40, -86, 7, '#e6fbff') + sparkle(-46, -110, 5, '#fff') + sparkle(28, -126, 4, '#fff'));
  p.add('</g>');
}
