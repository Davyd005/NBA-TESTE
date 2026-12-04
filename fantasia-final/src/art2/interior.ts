// Interior da casa velha (visão de lado em camadas) em dois níveis de reforma + mapa-mundi ilustrado.
import { OL, Pic, mix, sparkle, star } from './kit';
import { rng } from './topdown';

const f = (n: number) => n.toFixed(1);
const WOOD = ['#c8925a', '#a87444', '#8a5a30'];

function cobweb(p: Pic, x: number, y: number, s: number, flipX: number) {
  let d = '';
  for (let i = 0; i < 5; i++) { const a = (i / 4) * Math.PI / 2; d += `M${x},${y} L${f(x + flipX * Math.cos(a) * 80 * s)},${f(y + Math.sin(a) * 80 * s)} `; }
  for (let r = 1; r <= 4; r++) { const R = r * 18 * s; d += `M${f(x + flipX * R)},${y} `; for (let i = 1; i < 5; i++) { const a = (i / 4) * Math.PI / 2; d += `Q${f(x + flipX * Math.cos(a - 0.2) * R * 0.8)},${f(y + Math.sin(a - 0.2) * R * 0.8)} ${f(x + flipX * Math.cos(a) * R)},${f(y + Math.sin(a) * R)} `; } }
  p.add(`<path d="${d}" stroke="#f4f4f4" stroke-width="1.1" fill="none" opacity=".6"/>`);
}

function cat(p: Pic, x: number, y: number) {
  p.add(`<ellipse cx="${x}" cy="${y + 4}" rx="48" ry="10" fill="#000" opacity=".25"/>`);
  p.shape(`M${x - 40},${y} C${x - 44},${y - 36} ${x + 30},${y - 44} ${x + 40},${y - 8} C${x + 42},${y + 4} ${x - 36},${y + 8} ${x - 40},${y}Z`, p.rad(['#ffd8a0', '#f0a050', '#b8642a'], 0.4, 0.3, 0.9), { ol: 2.4 });
  for (const dx of [-14, 0, 14]) p.add(`<path d="M${x + dx},${y - 34} q4,10 0,20" stroke="#b8642a" stroke-width="3" fill="none"/>`);
  p.add(`<path d="M${x + 36},${y - 4} C${x + 60},${y} ${x + 54},${y - 30} ${x + 30},${y - 24}" stroke="${OL}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${x + 36},${y - 4} C${x + 60},${y} ${x + 54},${y - 30} ${x + 30},${y - 24}" stroke="#f0a050" stroke-width="6" fill="none" stroke-linecap="round"/>`);
  p.shape(`M${x - 50},${y - 6} C${x - 54},${y - 30} ${x - 20},${y - 34} ${x - 16},${y - 12} C${x - 16},${y + 2} ${x - 46},${y + 4} ${x - 50},${y - 6}Z`, p.rad(['#ffe0b0', '#f0a050', '#b8642a'], 0.4, 0.3, 0.9), { ol: 2.2 });
  p.add(`<path d="M${x - 48},${y - 22} l-2,-14 l12,8 M${x - 26},${y - 28} l6,-12 l4,14" fill="#f0a050" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`);
  p.add(`<path d="M${x - 42},${y - 14} q4,3 8,0 M${x - 30},${y - 15} q4,3 8,0" stroke="${OL}" stroke-width="1.8" fill="none"/><path d="M${x - 33},${y - 8} l-2,2 l-2,-2" stroke="${OL}" stroke-width="1.4" fill="none"/>`);
  p.add(`<text x="${x - 14}" y="${y - 52}" font-family="Lilita" font-size="22" fill="#fff" stroke="${OL}" stroke-width="3" paint-order="stroke">z</text><text x="${x}" y="${y - 70}" font-family="Lilita" font-size="16" fill="#fff" stroke="${OL}" stroke-width="3" paint-order="stroke">z</text>`);
}

/** level: 1 = Casa Vazia (velha), 6 = Casa Reformada (tudo desbloqueado). */
export function houseInterior(level: number): string {
  const p = new Pic();
  const rand = rng(300 + level);
  const old = level <= 1;
  const FL = 560; // linha do rodapé

  // ---- back wall (vertical planks)
  p.add(`<rect width="1600" height="${FL}" fill="#5a3a1e"/>`);
  for (let i = 0; i < 26; i++) {
    const x = i * 64 - 10, tone = old ? rand() * 0.25 - 0.18 : rand() * 0.12 - 0.02;
    p.add(`<rect x="${x}" y="0" width="62" height="${FL}" fill="${p.lin([mix(WOOD[0], tone), mix(WOOD[1], tone), mix(WOOD[2], tone)], 0, 0, 1, 0)}" stroke="#3a2210" stroke-width="2"/>`);
    p.add(`<path d="M${x + 14},20 q-4,${FL * 0.4} 2,${FL - 40} M${x + 40},40 q4,${FL * 0.3} -2,${FL - 60}" stroke="#6a4424" stroke-width="1.2" fill="none" opacity=".5"/>`);
    for (const y of [90, FL - 60]) p.add(`<circle cx="${x + 31}" cy="${y}" r="2.6" fill="#3a2410"/>`);
    if (rand() > 0.7) p.add(`<ellipse cx="${x + 20 + rand() * 20}" cy="${f(120 + rand() * 300)}" rx="6" ry="9" fill="#6a4424" stroke="#3a2210" stroke-width="1.2"/>`);
  }
  if (!old) {
    // wainscot + wallpaper band (renovated)
    p.add(`<rect x="0" y="0" width="1600" height="${FL}" fill="${p.lin(['#f0d8b0@0.25', '#f0d8b0@0'])}"/>`);
    p.add(`<rect x="0" y="${FL - 150}" width="1600" height="150" fill="${p.lin(['#6a8a5a', '#4a6a3e'])}" opacity=".92"/><rect x="0" y="${FL - 156}" width="1600" height="10" fill="#e8c890" stroke="${OL}" stroke-width="2"/>`);
    for (let i = 0; i < 20; i++) p.add(`<rect x="${i * 82 + 10}" y="${FL - 136}" width="66" height="116" rx="4" fill="none" stroke="#3a5a2e" stroke-width="2.4"/>`);
  } else {
    // gaps between planks with light leaking + a hole
    for (const x of [246, 886, 1394]) p.add(`<rect x="${x}" y="40" width="5" height="${FL - 60}" fill="#ffe8a0" opacity=".55"/>`);
    p.add(`<path d="M1180,120 l30,-6 l12,24 l-26,18 l-20,-10Z" fill="#1a0e06" stroke="#3a2210" stroke-width="2"/>`);
  }

  // ---- ceiling beams + roof
  p.add(`<rect x="0" y="0" width="1600" height="44" fill="${p.lin(['#4a2c14', '#6a4220'])}" stroke="${OL}" stroke-width="3"/>`);
  for (const x of [200, 620, 1040, 1460]) p.add(`<path d="M${x - 14},44 L${x - 10},0 L${x + 10},0 L${x + 14},44Z" fill="#4a2c14" stroke="${OL}" stroke-width="2"/>`);
  if (old) {
    p.add(`<path d="M640,0 l90,0 l-20,30 l-40,8Z" fill="#bfe8ff" stroke="${OL}" stroke-width="2"/>`);
    p.add(`<path d="M650,0 L740,0 L840,900 L560,900Z" fill="#fff6c0" opacity=".12"/>`);
  }

  // ---- side walls (depth)
  p.add(`<path d="M0,0 L70,44 L70,${FL + 10} L0,${FL + 60}Z" fill="${p.lin(['#4a2c14', '#6a4220'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="3"/>`);
  p.add(`<path d="M1600,0 L1530,44 L1530,${FL + 10} L1600,${FL + 60}Z" fill="${p.lin(['#6a4220', '#4a2c14'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="3"/>`);

  // ---- floor (perspective planks)
  p.add(`<path d="M0,${FL + 60} L70,${FL + 10} L1530,${FL + 10} L1600,${FL + 60} L1600,900 L0,900Z" fill="${p.lin(old ? ['#8a6440', '#6a4628', '#4a2e18'] : ['#b88a58', '#9a6c40', '#7a5028'])}"/>`);
  for (let i = -14; i <= 14; i++) { const xb = 800 + i * 56, xf = 800 + i * 120; p.add(`<path d="M${xb},${FL + 10} L${xf},900" stroke="#3a2210" stroke-width="2" opacity=".55"/>`); }
  for (const y of [640, 740, 860]) p.add(`<path d="M0,${y} H1600" stroke="#3a2210" stroke-width="1.2" opacity=".35"/>`);
  p.add(`<rect x="70" y="${FL}" width="1460" height="14" fill="#4a2c14" stroke="${OL}" stroke-width="2"/>`);
  if (old) for (let i = 0; i < 40; i++) p.add(`<ellipse cx="${f(80 + rand() * 1440)}" cy="${f(600 + rand() * 290)}" rx="${f(20 + rand() * 50)}" ry="${f(4 + rand() * 8)}" fill="#c8b89a" opacity=".12"/>`);

  // ---- window
  const wx = 560, wy = 130, ww = 220, wh = 190;
  p.add(`<rect x="${wx - 14}" y="${wy - 14}" width="${ww + 28}" height="${wh + 28}" fill="#5a3418" stroke="${OL}" stroke-width="3"/>`);
  p.add(`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="${p.lin(['#8ad0ff', '#c8ecff', '#a8e0a0'])}" stroke="${OL}" stroke-width="2"/>`);
  p.add(`<path d="M${wx},${wy + wh - 50} q60,-40 110,-10 q60,-30 110,0 V${wy + wh} H${wx}Z" fill="#5aa040"/><circle cx="${wx + 170}" cy="${wy + 40}" r="20" fill="#fff6b0"/>`);
  p.add(`<path d="M${wx + ww / 2},${wy} v${wh} M${wx},${wy + wh / 2} h${ww}" stroke="#5a3418" stroke-width="8"/>`);
  if (old) {
    p.add(`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#c8b89a" opacity=".35"/><path d="M${wx + 20},${wy + 20} l40,30 l-10,20 l30,16 M${wx + 60},${wy + 50} l20,-14" stroke="#fff" stroke-width="1.6" fill="none"/>`);
    cobweb(p, wx, wy, 0.8, 1);
    p.add(`<path d="M${wx + 4},${wy + wh} L${wx + ww - 4},${wy + wh} L${wx + ww + 160},900 L${wx - 60},900Z" fill="#fff6c0" opacity=".1"/>`);
  } else {
    p.add(`<path d="M${wx - 30},${wy - 24} C${wx},${wy + 40} ${wx - 10},${wy + 140} ${wx + 30},${wy + wh + 30} L${wx - 30},${wy + wh + 30}Z M${wx + ww + 30},${wy - 24} C${wx + ww},${wy + 40} ${wx + ww + 10},${wy + 140} ${wx + ww - 30},${wy + wh + 30} L${wx + ww + 30},${wy + wh + 30}Z" fill="${p.lin(['#e85a5a', '#a82a3a'])}" stroke="${OL}" stroke-width="2.4"/><rect x="${wx - 44}" y="${wy - 30}" width="${ww + 88}" height="10" rx="5" fill="#e8b848" stroke="${OL}" stroke-width="2"/>`);
    p.add(`<rect x="${wx + 20}" y="${wy + wh + 14}" width="${ww - 40}" height="26" fill="#a8743e" stroke="${OL}" stroke-width="2"/>`);
    for (const dx of [40, 110, 170]) p.add(`<path d="M${wx + dx},${wy + wh + 14} c-10,-20 -4,-40 6,-46 c4,14 6,30 -6,46 M${wx + dx},${wy + wh + 14} c10,-18 24,-24 30,-20 c-6,10 -18,18 -30,20" fill="#5ab040" stroke="${OL}" stroke-width="1.4"/>`);
  }

  // ---- ladder to attic (left back)
  p.add(`<rect x="480" y="0" width="90" height="34" fill="#1a0e06" stroke="${OL}" stroke-width="2"/>`);
  for (const x of [488, 552]) p.add(`<rect x="${x}" y="20" width="10" height="${FL - 20}" fill="${p.lin(WOOD, 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2"/>`);
  for (let i = 0; i < 8; i++) p.add(`<rect x="494" y="${60 + i * 64}" width="62" height="8" fill="#a87444" stroke="${OL}" stroke-width="1.6"/>`);
  if (old) {
    p.add(`<path d="M470,150 L580,110 M470,190 L582,230" stroke="${OL}" stroke-width="16"/><path d="M470,150 L580,110 M470,190 L582,230" stroke="#9a7048" stroke-width="11"/>`);
    p.add(`<g transform="rotate(-6 525 290)"><rect x="482" y="270" width="88" height="40" rx="4" fill="#f4e0b4" stroke="${OL}" stroke-width="2"/><text x="526" y="296" font-family="Lilita" font-size="17" text-anchor="middle" fill="#7a2a08">SÓTÃO 🔒</text></g>`);
  }

  // ---- bookshelf (level 3+)
  if (level >= 3) {
    p.shape('M820,150 h180 v410 h-180z', p.lin(['#8a5a30', '#5a3418'], 0, 0, 1, 0), { ol: 3 });
    const cols = ['#d83a3a', '#3a8ae8', '#e8b848', '#5ab040', '#a84ad8', '#e86a2a'];
    for (let s = 0; s < 4; s++) {
      const y = 170 + s * 96;
      p.add(`<rect x="830" y="${y + 82}" width="160" height="8" fill="#a87444" stroke="${OL}" stroke-width="1.6"/>`);
      let x = 834;
      for (let b = 0; b < 9; b++) { const w = 12 + Math.round(rand() * 6), h = 50 + Math.round(rand() * 24); if (x + w > 986) break; p.add(`<rect x="${x}" y="${y + 82 - h}" width="${w}" height="${h}" rx="2" fill="${cols[(b + s) % 6]}" stroke="${OL}" stroke-width="1.4"/><rect x="${x + 2}" y="${y + 90 - h}" width="${w - 4}" height="4" fill="#fff" opacity=".5"/>`); x += w + 2; }
    }
    p.add(`<rect x="848" y="128" width="124" height="28" rx="4" fill="#f4e0b4" stroke="${OL}" stroke-width="2"/><text x="910" y="148" font-family="Lilita" font-size="17" text-anchor="middle" fill="#5a2a08">BESTIÁRIO</text>`);
  }

  // ---- fireplace
  const fx = 1040, fw = 240, ftop = 250;
  p.shape(`M${fx},${FL + 10} V${ftop + 40} H${fx + fw} V${FL + 10}Z`, p.lin(['#b8b2a8', '#8a847a', '#5a544a'], 0, 0, 1, 0), { ol: 3 });
  for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) p.add(`<rect x="${fx + 4 + c * 40 + (r % 2) * 20}" y="${ftop + 44 + r * 38}" width="36" height="34" rx="6" fill="none" stroke="#5a544a" stroke-width="1.6" opacity=".7"/>`);
  p.add(`<rect x="${fx - 20}" y="${ftop + 20}" width="${fw + 40}" height="26" rx="4" fill="${p.lin(['#8a5a30', '#5a3418'])}" stroke="${OL}" stroke-width="3"/>`);
  p.shape(`M${fx + 50},${FL + 10} V${ftop + 170} Q${fx + fw / 2},${ftop + 110} ${fx + fw - 50},${ftop + 170} V${FL + 10}Z`, '#140a06', { ol: 2.6 });
  p.add(`<rect x="${fx + 60}" y="${FL - 6}" width="${fw - 120}" height="14" fill="#3a2a20"/>`);
  for (const dx of [-20, 10, 30]) p.add(`<rect x="${fx + fw / 2 + dx - 26}" y="${FL - 20}" width="52" height="12" rx="6" fill="#6a4424" stroke="${OL}" stroke-width="1.4" transform="rotate(${dx / 2} ${fx + fw / 2} ${FL - 14})"/>`);
  if (old) {
    p.add(`<ellipse cx="${fx + fw / 2}" cy="${FL - 8}" rx="50" ry="8" fill="#8a8a8a" opacity=".6"/>`);
    cobweb(p, fx + fw - 50, ftop + 170, 0.5, -1);
  } else {
    p.add(`<ellipse cx="${fx + fw / 2}" cy="${FL - 30}" rx="90" ry="70" fill="#ff9a2a" opacity=".45" filter="${p.blur(14)}"/>`);
    p.add(`<path d="M${fx + fw / 2 - 40},${FL - 14} C${fx + fw / 2 - 50},${FL - 60} ${fx + fw / 2 - 20},${FL - 70} ${fx + fw / 2 - 14},${FL - 100} C${fx + fw / 2},${FL - 70} ${fx + fw / 2 + 10},${FL - 90} ${fx + fw / 2 + 14},${FL - 120} C${fx + fw / 2 + 30},${FL - 80} ${fx + fw / 2 + 50},${FL - 60} ${fx + fw / 2 + 40},${FL - 14}Z" fill="${p.lin(['#fff6a0', '#ffb02e', '#e8501a'])}" stroke="#a82a08" stroke-width="2" filter="${p.glow(4)}"/>`);
    p.add(`<path d="M${fx + fw / 2 - 16},${FL - 14} C${fx + fw / 2 - 20},${FL - 40} ${fx + fw / 2},${FL - 50} ${fx + fw / 2 + 4},${FL - 70} C${fx + fw / 2 + 16},${FL - 40} ${fx + fw / 2 + 20},${FL - 30} ${fx + fw / 2 + 14},${FL - 14}Z" fill="#fffbe0"/>`);
    // trophies + photo on the mantle
    p.add(`<g transform="translate(${fx + 40} ${ftop + 20})"><path d="M-14,0 h28 l-4,-10 h-20z M-10,-10 c-12,-4 -14,-28 0,-30 h20 c14,2 12,26 0,30" fill="${p.lin(['#fff2b0', '#e8b848', '#8a5e10'])}" stroke="${OL}" stroke-width="2"/></g>`);
    p.add(`<g transform="translate(${fx + fw / 2} ${ftop + 20})"><rect x="-44" y="-62" width="88" height="62" rx="4" fill="#e8b848" stroke="${OL}" stroke-width="2.4"/><rect x="-36" y="-54" width="72" height="46" fill="#8ad0ff"/><circle cx="-20" cy="-34" r="9" fill="#c98d62"/><circle cx="0" cy="-36" r="9" fill="#6a4230"/><circle cx="20" cy="-34" r="9" fill="#f4dccd"/><path d="M-30,-8 v-14 q10,-6 20,0 v14 M-10,-8 v-16 q10,-6 20,0 v16 M10,-8 v-14 q10,-6 20,0 v14" fill="#3a8ae8"/><path d="M-26,-42 q6,-8 12,0" stroke="#3a2414" stroke-width="5"/><path d="M14,-42 q6,-8 12,0" stroke="#1a1a22" stroke-width="5"/></g>`);
    p.add(`<g transform="translate(${fx + fw - 40} ${ftop + 20})"><rect x="-10" y="-34" width="20" height="34" rx="3" fill="#f4f4f4" stroke="${OL}" stroke-width="1.6"/><path d="M0,-34 C-6,-44 6,-48 0,-58 C10,-48 4,-42 0,-34Z" fill="#ffb02e"/></g>`);
  }

  // ---- monster trophies on the wall (level 5+)
  if (level >= 5) {
    for (const [x, y, c] of [[230, 150, '#5fd34e'], [360, 120, '#3c9a48'], [360, 230, '#7a4ac0']] as [number, number, string][]) {
      p.add(`<path d="M${x - 40},${y - 40} h80 l-10,80 h-60z" fill="${p.lin(['#a8743e', '#6a4220'])}" stroke="${OL}" stroke-width="2.4"/><ellipse cx="${x}" cy="${y + 4}" rx="28" ry="24" fill="${p.rad([mix(c, 0.4), c, mix(c, -0.4)], 0.4, 0.3, 0.9)}" stroke="${OL}" stroke-width="2"/><path d="M${x - 14},${y} l8,-4 M${x + 14},${y} l-8,-4" stroke="${OL}" stroke-width="3"/><circle cx="${x - 9}" cy="${y + 2}" r="3" fill="#ffe14a"/><circle cx="${x + 9}" cy="${y + 2}" r="3" fill="#ffe14a"/><ellipse cx="${x - 10}" cy="${y - 10}" rx="6" ry="4" fill="#fff" opacity=".6"/>`);
    }
  }

  // ---- wardrobe (equipment)
  const ax = 1300, aw = 170;
  p.shape(`M${ax},${FL + 10} V180 H${ax + aw} V${FL + 10}Z`, p.lin(old ? ['#8a6440', '#5a3a1e', '#3a2210'] : ['#c8925a', '#8a5a30', '#5a3418'], 0, 0, 1, 0), { ol: 3 });
  p.add(`<rect x="${ax - 10}" y="166" width="${aw + 20}" height="18" rx="3" fill="#4a2c14" stroke="${OL}" stroke-width="2.4"/>`);
  p.add(`<rect x="${ax + 12}" y="198" width="${aw / 2 - 18}" height="330" rx="4" fill="none" stroke="#3a2210" stroke-width="2.4"/>`);
  if (old) {
    p.add(`<path d="M${ax + aw / 2 + 6},198 L${ax + aw + 26},214 L${ax + aw + 26},540 L${ax + aw / 2 + 6},528Z" fill="${p.lin(['#8a6440', '#5a3a1e'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2.4"/><rect x="${ax + aw / 2}" y="198" width="${aw / 2 - 10}" height="330" fill="#1a0e06"/>`);
    p.add(`<path d="M${ax + aw / 2 + 10},230 h70" stroke="#a49e94" stroke-width="3"/><path d="M${ax + aw / 2 + 30},230 l-14,20 h30z" stroke="#a49e94" stroke-width="2" fill="none"/>`);
  } else {
    p.add(`<rect x="${ax + aw / 2 + 6}" y="198" width="${aw / 2 - 18}" height="330" rx="4" fill="none" stroke="#3a2210" stroke-width="2.4"/><circle cx="${ax + aw / 2 - 12}" cy="380" r="5" fill="#e8b848" stroke="${OL}"/><circle cx="${ax + aw / 2 + 12}" cy="380" r="5" fill="#e8b848" stroke="${OL}"/>`);
    p.add(star(ax + aw / 2, 150, 14, '#ffe14a', `stroke="${OL}" stroke-width="1.6"`));
  }

  // ---- door (far right)
  p.shape(`M1540,${FL + 10} V280 Q1560,250 1590,262 V${FL + 50}Z`, p.lin(['#8a5a30', '#5a3418'], 0, 0, 1, 0), { ol: 3 });
  p.add(`<circle cx="1550" cy="430" r="5" fill="#e8b848" stroke="${OL}"/>`);

  // ---- bed (save point)
  const bx = 120, bw = 380, by = 720;
  p.add(`<ellipse cx="${bx + bw / 2 + 20}" cy="${by + 18}" rx="${bw * 0.6}" ry="22" fill="#000" opacity=".3" filter="${p.blur(4)}"/>`);
  p.shape(`M${bx},${by} V${by - 260} Q${bx + 30},${by - 300} ${bx + 60},${by - 260} V${by}Z`, p.lin(old ? ['#8a6440', '#5a3a1e'] : ['#c8925a', '#7a4a22'], 0, 0, 1, 0), { ol: 3 });
  if (!old) p.add(star(bx + 30, by - 230, 12, '#ffe14a', `stroke="${OL}" stroke-width="1.4"`));
  p.shape(`M${bx + 40},${by} V${by - 70} H${bx + bw} V${by}Z`, p.lin(old ? ['#7a5634', '#4a2e18'] : ['#b8824c', '#7a4a22']), { ol: 3 });
  for (const lx of [bx + 44, bx + bw - 18]) p.add(`<rect x="${lx}" y="${by - 4}" width="16" height="26" fill="#4a2c14" stroke="${OL}" stroke-width="2"/>`);
  // mattress + pillow + blanket
  p.shape(`M${bx + 52},${by - 70} C${bx + 50},${by - 104} ${bx + bw},${by - 106} ${bx + bw + 6},${by - 76} L${bx + bw + 6},${by - 64} L${bx + 52},${by - 64}Z`, p.lin(['#f4ecd8', '#c8bca0']), { ol: 2.4 });
  p.shape(`M${bx + 62},${by - 92} C${bx + 60},${by - 126} ${bx + 160},${by - 130} ${bx + 160},${by - 98} C${bx + 160},${by - 84} ${bx + 64},${by - 80} ${bx + 62},${by - 92}Z`, p.lin(['#ffffff', '#d8d0c0']), { ol: 2.2 });
  const blanket = `M${bx + 150},${by - 104} C${bx + 220},${by - 116} ${bx + 330},${by - 112} ${bx + bw + 14},${by - 90} L${bx + bw + 20},${by - 20} C${bx + 300},${by - 10} ${bx + 220},${by - 14} ${bx + 160},${by - 30}Z`;
  if (old) {
    p.shape(blanket, p.lin(['#a8a090', '#7a7264']), { ol: 2.6 });
    p.add(`<rect x="${bx + 250}" y="${by - 80}" width="40" height="30" fill="#b89a6a" stroke="${OL}" stroke-width="1.6" transform="rotate(-6 ${bx + 270} ${by - 65})"/><path d="M${bx + 252},${by - 76} l36,24 M${bx + 288},${by - 76} l-36,24" stroke="#5a4a30" stroke-width="1" stroke-dasharray="3 2"/>`);
  } else {
    p.shape(blanket, p.lin(['#5ab040', '#2f7a3a']), { ol: 2.6 });
    const cl = p.clip(blanket);
    p.add(`<g clip-path="${cl}">`);
    const q = ['#c22a2a', '#2e3a8c', '#e8b848', '#3c9a48'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) p.add(`<rect x="${bx + 150 + c * 30}" y="${by - 120 + r * 28}" width="30" height="28" fill="${q[(r + c) % 4]}" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 2"/>`);
    p.add('</g>');
  }
  p.add(`<circle cx="${bx + 220}" cy="${by - 130}" r="60" fill="${p.rad(['#fff6b0@0.4', '#fff6b0@0'], 0.5, 0.5, 0.5)}"/>` + sparkle(bx + 180, by - 150, 10, '#fff') + sparkle(bx + 300, by - 130, 7, '#fff6b0'));

  // ---- storage chest (level 2+)
  if (level >= 2) {
    const cx = 560, cy = 790;
    p.add(`<ellipse cx="${cx + 8}" cy="${cy + 4}" rx="80" ry="12" fill="#000" opacity=".3" filter="${p.blur(3)}"/>`);
    p.shape(`M${cx - 70},${cy} v-60 h140 v60z`, p.lin(['#b06a30', '#5a2a08']), { ol: 2.6 });
    p.shape(`M${cx - 74},${cy - 60} C${cx - 74},${cy - 100} ${cx + 74},${cy - 100} ${cx + 74},${cy - 60}Z`, p.lin(['#d88a4a', '#8a4a1a']), { ol: 2.6 });
    p.add(`<path d="M${cx - 50},${cy} v-80 M${cx + 50},${cy} v-80" stroke="#e8b848" stroke-width="8"/><rect x="${cx - 9}" y="${cy - 68}" width="18" height="22" rx="3" fill="#e8b848" stroke="${OL}" stroke-width="1.6"/>`);
  }
  // ---- forge corner (level 4+)
  if (level >= 4) {
    const ax2 = 330, ay = 826;
    p.add(`<ellipse cx="${ax2}" cy="${ay + 4}" rx="80" ry="12" fill="#000" opacity=".3"/><path d="M${ax2 - 20},${ay} l6,-40 h28 l6,40z" fill="#6a4220" stroke="${OL}" stroke-width="2"/>`);
    p.shape(`M${ax2 - 70},${ay - 40} h110 c10,0 30,6 40,16 h-40 l-10,14 h-80 l-10,-14 c-6,-6 -10,-16 -10,-16z`, p.lin(['#8a8a96', '#4a4a56', '#2a2a32']), { ol: 2.6 });
    p.add(`<path d="M${ax2 - 60},${ay - 70} l50,-6 M${ax2 - 30},${ay - 80} v20" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M${ax2 - 60},${ay - 70} l50,-6" stroke="#8a5a30" stroke-width="4" stroke-linecap="round"/><rect x="${ax2 - 42}" y="${ay - 90}" width="24" height="16" fill="#6a6a76" stroke="${OL}" stroke-width="1.6"/>`);
  }
  // ---- table with world map
  const tx = 760, ty = 690, tw = 260;
  p.add(`<ellipse cx="${tx + tw / 2 + 10}" cy="${ty + 96}" rx="${tw * 0.6}" ry="14" fill="#000" opacity=".3" filter="${p.blur(3)}"/>`);
  for (const lx of [tx + 16, tx + tw - 30]) p.add(`<rect x="${lx}" y="${ty}" width="16" height="96" fill="${p.lin(WOOD, 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2"/>`);
  p.shape(`M${tx},${ty} L${tx + 20},${ty - 40} L${tx + tw - 20},${ty - 40} L${tx + tw},${ty}Z`, p.lin(['#c8925a', '#8a5a30']), { ol: 2.6 });
  p.add(`<rect x="${tx}" y="${ty}" width="${tw}" height="14" fill="#6a4220" stroke="${OL}" stroke-width="2.4"/>`);
  p.add(`<path d="M${tx + 50},${ty - 6} L${tx + 64},${ty - 34} L${tx + 200},${ty - 36} L${tx + 210},${ty - 8}Z" fill="#f4e0b4" stroke="${OL}" stroke-width="1.8"/><path d="M${tx + 80},${ty - 20} q20,-10 40,0 t40,-4 M${tx + 100},${ty - 28} l6,4 M${tx + 150},${ty - 14} l-4,4 4,4" stroke="#a87444" stroke-width="1.6" fill="none"/><path d="M${tx + 160},${ty - 26} l6,6 m0,-6 l-6,6" stroke="#c22a2a" stroke-width="2"/>`);
  p.add(`<rect x="${tx + 220}" y="${ty - 56}" width="12" height="22" fill="#f4f4f4" stroke="${OL}" stroke-width="1.4"/><path d="M${tx + 226},${ty - 56} c-4,-8 4,-10 0,-18 c8,8 4,12 0,18z" fill="#ffb02e"/><circle cx="${tx + 226}" cy="${ty - 64}" r="18" fill="#ffe08a" opacity=".35" filter="${p.blur(4)}"/>`);
  if (old) p.add(`<path d="M${tx + 18},${ty + 100} l-40,-60 l12,-6 l40,60 M${tx - 30},${ty + 40} l50,-16" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M${tx + 18},${ty + 100} l-40,-60 l12,-6 l40,60 M${tx - 30},${ty + 40} l50,-16" stroke="#8a5a30" stroke-width="5" stroke-linecap="round"/>`);

  // ---- leak bucket (old) / rug + plants + mascot corner (renovated)
  if (old) {
    const kx = 700, ky = 860;
    p.add(`<ellipse cx="${kx}" cy="${ky + 3}" rx="40" ry="8" fill="#000" opacity=".3"/><path d="M${kx - 32},${ky - 50} L${kx - 26},${ky} L${kx + 26},${ky} L${kx + 32},${ky - 50}Z" fill="${p.lin(['#c8c8d0', '#7a7a86'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2.4"/><ellipse cx="${kx}" cy="${ky - 50}" rx="32" ry="8" fill="#5a9ad8" stroke="${OL}" stroke-width="2"/>`);
    for (const y of [120, 300, 520]) p.add(`<path d="M${kx},${y} c-4,8 -4,14 0,16 c4,-2 4,-8 0,-16z" fill="#8ad0ff" stroke="${OL}" stroke-width="1"/>`);
    for (let i = 0; i < 30; i++) p.add(`<circle cx="${f(560 + rand() * 300)}" cy="${f(100 + rand() * 600)}" r="${f(1 + rand() * 2)}" fill="#fff6c0" opacity="${f(0.3 + rand() * 0.4)}"/>`);
    cobweb(p, 70, 44, 1, 1); cobweb(p, 1530, 44, 1.1, -1);
  } else {
    p.add(`<ellipse cx="900" cy="820" rx="360" ry="60" fill="${p.lin(['#c84a4a', '#8a2a3a'])}" stroke="${OL}" stroke-width="3"/><ellipse cx="900" cy="820" rx="320" ry="48" fill="none" stroke="#e8b848" stroke-width="4"/><ellipse cx="900" cy="820" rx="200" ry="28" fill="none" stroke="#e8b848" stroke-width="2" stroke-dasharray="10 6"/>`);
    for (const [x, y] of [[1000, 560], [110, 820]]) p.add(`<path d="M${x - 24},${y} l6,-40 h36 l6,40z" fill="#c8584a" stroke="${OL}" stroke-width="2"/><path d="M${x},${y - 40} c-30,-30 -30,-70 -10,-90 c10,30 14,60 10,90 M${x},${y - 40} c20,-40 50,-50 64,-40 c-20,20 -40,36 -64,40 M${x},${y - 40} c-30,-10 -50,-30 -54,-50 c26,4 44,26 54,50" fill="#4aa040" stroke="${OL}" stroke-width="1.8"/>`);
    // mascot cushion + sleeping cat (Pudim)
    p.add(`<ellipse cx="700" cy="846" rx="90" ry="26" fill="${p.lin(['#a8c8ff', '#5a7ac8'])}" stroke="${OL}" stroke-width="2.6"/>`);
    cat(p, 690, 836);
    // real-life memories: soccer + basketball
    p.add(`<circle cx="1530" cy="800" r="26" fill="${p.rad(['#fff', '#e0e6ec', '#8a96a4'], 0.35, 0.3, 0.9)}" stroke="${OL}" stroke-width="2.4"/><path d="M1530,790 l9,7 -3,11 h-12 l-3,-11z" fill="${OL}"/>`);
    p.add(`<circle cx="1470" cy="836" r="30" fill="${p.rad(['#ffb070', '#e8701a', '#8a3a08'], 0.35, 0.3, 0.9)}" stroke="${OL}" stroke-width="2.4"/><path d="M1440,836 h60 M1470,806 v60 M1448,814 q22,22 0,44 M1492,814 q-22,22 0,44" stroke="${OL}" stroke-width="2" fill="none"/>`);
    // hanging lamp warm light
    p.add(`<path d="M900,0 v70" stroke="${OL}" stroke-width="3"/><path d="M870,70 h60 l-14,30 h-32z" fill="#e8b848" stroke="${OL}" stroke-width="2.4"/><circle cx="900" cy="110" r="160" fill="#ffd88a" opacity=".18" filter="${p.blur(30)}"/>`);
  }
  // overall light
  p.add(`<rect width="1600" height="900" fill="${old ? p.rad(['#000@0', '#000@0.05', '#0a0604@0.55'], 0.45, 0.4, 0.8) : p.rad(['#ffd88a@0.08', '#000@0', '#1a0a04@0.35'], 0.55, 0.45, 0.8)}"/>`);
  return p.svg('0 0 1600 900', 'interior');
}

// =============================================================================
/** Mapa-mundi ilustrado em pergaminho, com regiões, caminhos e névoa no desconhecido. */
export function worldMap(): string {
  const p = new Pic();
  const rand = rng(1234);
  // parchment
  p.add(`<rect width="1600" height="900" fill="#3a2414"/>`);
  p.add(`<rect x="30" y="24" width="1540" height="852" rx="18" fill="${p.rad(['#fbf0d0', '#efdcae', '#d8bc84'], 0.5, 0.5, 0.75)}" stroke="#6a4220" stroke-width="6"/>`);
  for (let i = 0; i < 20; i++) p.add(`<circle cx="${f(60 + rand() * 1480)}" cy="${f(60 + rand() * 780)}" r="${f(20 + rand() * 60)}" fill="#c8a468" opacity=".12" filter="${p.blur(10)}"/>`);
  // sea
  const land = 'M140,180 C260,90 480,110 640,140 C780,110 980,70 1160,110 C1320,90 1460,140 1500,260 C1540,380 1500,520 1520,640 C1530,760 1400,830 1240,810 C1100,800 980,840 840,820 C700,800 560,850 420,810 C280,780 150,720 120,600 C90,480 60,300 140,180Z';
  for (let i = 0; i < 70; i++) { const x = 50 + rand() * 1500, y = 40 + rand() * 820; p.add(`<path d="M${f(x)},${f(y)} q8,-6 16,0 q8,6 16,0" stroke="#7aa8c8" stroke-width="2" fill="none" opacity=".6"/>`); }
  p.add(`<path d="${land}" fill="none" stroke="#7aa8c8" stroke-width="30" opacity=".35"/><path d="${land}" fill="none" stroke="#7aa8c8" stroke-width="14" opacity=".4"/>`);
  p.add(`<path d="${land}" fill="${p.lin(['#e8dcb0', '#dccc98'])}" stroke="#6a4220" stroke-width="3.5"/>`);
  const cl = p.clip(land);
  p.add(`<g clip-path="${cl}">`);
  // biomes (soft painted areas)
  const blob = (x: number, y: number, rx: number, ry: number, c: string, o = 0.55) => p.add(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}" filter="${p.blur(22)}"/>`);
  blob(420, 560, 330, 230, '#7cc456'); blob(800, 520, 200, 160, '#3e8a3a'); blob(1000, 400, 120, 100, '#2e5a2a');
  blob(1140, 690, 150, 100, '#6a7a4a'); blob(1300, 240, 200, 120, '#e8f4ff', 0.8); blob(1380, 560, 160, 130, '#f0c870');
  blob(1500, 380, 100, 90, '#c85a3a'); blob(1180, 170, 140, 80, '#a8a090'); blob(1440, 760, 130, 80, '#8a8494'); blob(760, 800, 220, 60, '#f4e2b0', 0.8);
  // little trees (forest)
  for (let i = 0; i < 120; i++) {
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand()), x = 520 + Math.cos(a) * r * 420, y = 520 + Math.sin(a) * r * 240;
    if (x > 1080) continue;
    const dark = x > 700;
    p.add(`<path d="M${f(x)},${f(y)} l-8,0 l8,-20 l8,20z" fill="${dark ? '#2e6a30' : '#4a9a3a'}" stroke="#2a3a1a" stroke-width="1"/><path d="M${f(x)},${f(y)} v4" stroke="#5a3a1a" stroke-width="2"/>`);
  }
  // mountains (snow)
  for (let i = 0; i < 14; i++) { const x = 1160 + rand() * 300, y = 170 + rand() * 140, s = 20 + rand() * 20; p.add(`<path d="M${f(x - s)},${f(y)} L${f(x)},${f(y - s * 1.3)} L${f(x + s)},${f(y)}Z" fill="#b8c0d0" stroke="#4a4a5a" stroke-width="1.6"/><path d="M${f(x - s * 0.4)},${f(y - s * 0.75)} L${f(x)},${f(y - s * 1.3)} L${f(x + s * 0.4)},${f(y - s * 0.75)} l-8,6 l-6,-4 l-8,6z" fill="#fff"/>`); }
  // volcano
  p.add(`<path d="M1450,420 L1490,340 L1520,340 L1560,420Z" fill="#7a3a2a" stroke="#3a1a0a" stroke-width="2"/><path d="M1490,340 q15,10 30,0" stroke="#ff7a2a" stroke-width="5"/><path d="M1505,336 c-10,-20 10,-30 0,-50 c20,10 14,30 6,50" fill="#8a8a8a" opacity=".6"/>`);
  // desert dunes, swamp puddles, ruins, city
  for (let i = 0; i < 8; i++) p.add(`<path d="M${f(1300 + rand() * 160)},${f(510 + rand() * 100)} q20,-14 40,0" stroke="#c8963a" stroke-width="2.4" fill="none"/>`);
  for (let i = 0; i < 6; i++) p.add(`<ellipse cx="${f(1080 + rand() * 120)}" cy="${f(660 + rand() * 60)}" rx="14" ry="6" fill="#5a7a6a" stroke="#2a3a2a"/>`);
  for (let i = 0; i < 5; i++) p.add(`<rect x="${f(1130 + i * 22)}" y="${f(150 + (i % 2) * 10)}" width="10" height="${f(20 + rand() * 12)}" fill="#a49e94" stroke="#4a4a4a" stroke-width="1.2"/>`);
  for (let i = 0; i < 6; i++) p.add(`<rect x="${f(1400 + i * 18)}" y="${f(740 - rand() * 30)}" width="14" height="${f(30 + rand() * 30)}" fill="#6a6474" stroke="#2a2a32" stroke-width="1.2"/>`);
  // river
  p.add(`<path d="M980,110 C940,240 980,330 900,420 C830,500 700,560 640,700 C610,760 640,800 620,840" stroke="#5a9ad8" stroke-width="8" fill="none" opacity=".85"/>`);
  p.add('</g>');
  // cloud island + nightmare realm (off the coast)
  p.add(`<g><ellipse cx="880" cy="110" rx="90" ry="26" fill="#fff" stroke="#6a8aa8" stroke-width="2"/><ellipse cx="850" cy="96" rx="40" ry="20" fill="#fff"/><ellipse cx="910" cy="92" rx="46" ry="24" fill="#fff"/><path d="M850,90 l10,-24 l10,24 M900,86 l10,-30 l10,30" fill="#f4e0b4" stroke="#6a4220" stroke-width="1.6"/></g>`);
  p.add(`<circle cx="1490" cy="110" r="80" fill="#3a0a4a" opacity=".55" filter="${p.blur(16)}"/><path d="M1460,140 l20,-60 l20,40 l20,-50 l16,70Z" fill="#2a0a3a" stroke="#c060ff" stroke-width="2"/>`);
  // fog over unexplored east
  p.add(`<path d="M1060,40 C1100,200 1040,400 1100,560 C1140,700 1060,800 1080,880 L1570,880 L1570,40Z" fill="${p.lin(['#f4ead0@0.0', '#f4ead0@0.75', '#f4ead0@0.85'], 0, 0, 1, 0)}"/>`);
  for (let i = 0; i < 16; i++) p.add(`<ellipse cx="${f(1100 + rand() * 460)}" cy="${f(60 + rand() * 800)}" rx="${f(60 + rand() * 60)}" ry="${f(22 + rand() * 16)}" fill="#fff" opacity=".45" filter="${p.blur(6)}"/>`);
  // dotted travel paths
  const nodes: Record<string, [number, number]> = { casa: [190, 650], clareira: [340, 540], trilha: [530, 420], gruta: [520, 680], bosque: [780, 540], covil: [990, 400], vila: [760, 790], pantano: [1130, 690], ruinas: [1180, 170], montanhas: [1300, 240], deserto: [1360, 560], vulcao: [1500, 380], cidade: [1440, 760], ceu: [880, 110], pesadelo: [1490, 110] };
  const link = (a: string, b: string, on: boolean) => { const [x0, y0] = nodes[a], [x1, y1] = nodes[b]; p.add(`<path d="M${x0},${y0} Q${(x0 + x1) / 2 + 30},${(y0 + y1) / 2 - 30} ${x1},${y1}" stroke="${on ? '#8a2a1a' : '#a8987a'}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" fill="none"/>`); };
  for (const [a, b] of [['casa', 'clareira'], ['clareira', 'trilha'], ['clareira', 'gruta'], ['trilha', 'bosque'], ['gruta', 'bosque'], ['bosque', 'covil']]) link(a, b, true);
  for (const [a, b] of [['gruta', 'vila'], ['bosque', 'pantano'], ['covil', 'ruinas'], ['covil', 'montanhas'], ['pantano', 'deserto'], ['deserto', 'vulcao'], ['deserto', 'cidade'], ['montanhas', 'pesadelo'], ['covil', 'ceu']]) link(a, b, false);
  // region nodes
  const node = (id: string, label: string, kind: 'done' | 'open' | 'boss' | 'locked' | 'home' | 'town', icon: string) => {
    const [x, y] = nodes[id];
    const col = { done: '#5ab040', open: '#e8b848', boss: '#c22a2a', locked: '#a49e94', home: '#3a8ae8', town: '#3ac0c8' }[kind];
    p.add(`<ellipse cx="${x + 3}" cy="${y + 26}" rx="26" ry="7" fill="#000" opacity=".25"/><circle cx="${x}" cy="${y}" r="26" fill="${p.rad([mix(col, 0.5), col, mix(col, -0.4)], 0.35, 0.3, 0.9)}" stroke="#3a2008" stroke-width="3.5"/><text x="${x}" y="${y + 9}" font-size="24" text-anchor="middle">${icon}</text>`);
    if (kind === 'done') p.add(`<circle cx="${x + 20}" cy="${y - 20}" r="10" fill="#fff" stroke="#3a2008" stroke-width="2"/><path d="M${x + 15},${y - 20} l4,4 l7,-8" stroke="#2a8a2a" stroke-width="3" fill="none"/>`);
    p.add(`<text x="${x}" y="${y + 50}" font-family="Lilita" font-size="${kind === 'locked' ? 18 : 21}" text-anchor="middle" fill="${kind === 'locked' ? '#8a7a5a' : '#3a2008'}" stroke="#fbf0d0" stroke-width="5" paint-order="stroke">${label}</text>`);
  };
  node('casa', 'Casa Velha', 'home', '🏠'); node('clareira', 'Clareira do Despertar', 'done', '🌱'); node('trilha', 'Trilha dos Esquilos', 'done', '🐿️');
  node('gruta', 'Gruta Úmida', 'open', '🕳️'); node('bosque', 'Bosque Profundo', 'open', '🌲'); node('covil', 'Covil do Carvalho', 'boss', '💀');
  node('vila', 'Vila Maré', 'town', '⛵');
  for (const [id, l] of [['pantano', 'Pântano'], ['ruinas', 'Ruínas'], ['montanhas', 'Montanhas Geladas'], ['deserto', 'Deserto'], ['vulcao', 'Vulcão'], ['cidade', 'Cidade Abandonada'], ['ceu', 'Céu de Nuvens'], ['pesadelo', 'Reino do Pesadelo']]) node(id, l, 'locked', '🔒');
  // party marker
  const [px, py] = nodes.trilha;
  p.add(`<g transform="translate(${px + 34} ${py - 62})"><path d="M0,44 L-14,18 A22,22 0 1 1 14,18Z" fill="#c22a2a" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="6" r="13" fill="#fff6b0" stroke="${OL}" stroke-width="2"/><text x="0" y="12" font-size="16" text-anchor="middle">⭐</text></g>`);
  // compass
  p.add(`<g transform="translate(150 790)"><circle r="54" fill="#fbf0d0" stroke="#6a4220" stroke-width="3"/><circle r="44" fill="none" stroke="#6a4220" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M0,-50 L10,0 L0,50 L-10,0Z" fill="#c22a2a" stroke="#3a2008" stroke-width="1.6"/><path d="M-50,0 L0,10 L50,0 L0,-10Z" fill="#3a2008"/><path d="M0,-50 L10,0 L0,0Z" fill="#fff" opacity=".4"/><text y="-60" font-family="Lilita" font-size="20" text-anchor="middle" fill="#3a2008">N</text></g>`);
  // title cartouche
  p.add(`<g transform="translate(800 64)"><path d="M-250,-30 h500 l-20,30 l20,30 h-500 l20,-30z" fill="${p.lin(['#c83a2a', '#8a1a10'])}" stroke="${OL}" stroke-width="3"/><text y="12" font-family="Lilita" font-size="38" text-anchor="middle" fill="#ffe08a" stroke="${OL}" stroke-width="4" paint-order="stroke">Mundo dos Sonhos</text></g>`);
  // edge burn
  p.add(`<rect x="30" y="24" width="1540" height="852" rx="18" fill="none" stroke="#8a5a2a" stroke-width="22" opacity=".35" filter="${p.blur(8)}"/>`);
  return p.svg('0 0 1600 900', 'map');
}
