// Cenário de exploração (fora da batalha) — Bosque da Clareira. Visão 3/4 de cima, camadas pintadas.
import { OL, Pic, mix, sparkle } from './kit';

const f = (n: number) => n.toFixed(1);

export function fieldForest(): string {
  const p = new Pic();
  let seed = 77;
  const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const sc = (y: number) => 0.45 + 0.55 * Math.max(0, (y - 300) / 600);

  // ---------- sky + distant layers
  p.add(`<rect width="1600" height="900" fill="${p.lin([[0, '#7cc4f4'], [0.18, '#cfeaff'], [0.3, '#e8f6ff'], [0.31, '#8ec26a'], [1, '#4a8a38']])}"/>`);
  for (const [x, y, w] of [[260, 50, 260], [900, 34, 320], [1400, 70, 220]] as number[][]) p.add(`<g opacity=".9"><ellipse cx="${x}" cy="${y}" rx="${w * 0.5}" ry="${w * 0.12}" fill="#fff"/><ellipse cx="${x - w * 0.15}" cy="${y - w * 0.07}" rx="${w * 0.2}" ry="${w * 0.12}" fill="#fff"/><ellipse cx="${x + w * 0.12}" cy="${y - w * 0.1}" rx="${w * 0.22}" ry="${w * 0.14}" fill="#fff"/></g>`);
  p.add(`<path d="M0,190 C150,120 300,150 420,130 C560,100 700,150 860,120 C1020,92 1180,140 1320,112 C1440,92 1540,120 1600,110 L1600,300 L0,300Z" fill="${p.lin(['#9ec8d8', '#b8dcc8'])}"/>`);
  // hazy far tree line
  let far = 'M0,250';
  for (let x = 0; x <= 1600; x += 36) far += ` Q${x + 18},${190 + rand() * 30} ${x + 36},${222 + rand() * 20}`;
  p.add(`<path d="${far} L1600,320 L0,320Z" fill="#76a888"/>`);
  let far2 = 'M0,280';
  for (let x = 0; x <= 1600; x += 44) far2 += ` Q${x + 22},${226 + rand() * 30} ${x + 44},${258 + rand() * 20}`;
  p.add(`<path d="${far2} L1600,340 L0,340Z" fill="#5a9068"/>`);

  // ---------- upper plateau + cliff face
  p.add(`<path d="M0,300 L1600,300 L1600,330 L0,330Z" fill="#6aa848"/>`);
  const cliff = 'M0,318 C200,312 420,326 640,318 C860,310 1060,326 1260,318 C1420,312 1520,320 1600,316 L1600,404 C1400,410 1200,396 1000,406 C800,414 600,398 400,408 C240,414 120,402 0,408Z';
  p.shape(cliff, p.lin(['#a49480', '#7a6a58', '#4e4236']), { ol: 3 });
  // stone blocks on the cliff
  for (let row = 0; row < 3; row++) for (let i = 0; i < 26; i++) {
    const x = i * 64 + (row % 2) * 32 - 20, y = 330 + row * 25;
    p.add(`<path d="M${x + 3},${y + 2} h56 q4,0 4,4 v14 q0,4 -4,4 h-56 q-4,0 -4,-4 v-14 q0,-4 4,-4Z" fill="none" stroke="#3a3028" stroke-width="1.6" opacity=".55"/><path d="M${x + 4},${y + 4} h40" stroke="#c8baa4" stroke-width="1.4" opacity=".5"/>`);
  }
  // grass lip hanging over the cliff
  let lip = 'M0,312';
  for (let x = 0; x <= 1600; x += 20) lip += ` L${x + 10},${326 + rand() * 12} L${x + 20},${314 + rand() * 4}`;
  p.add(`<path d="${lip} L1600,300 L0,300Z" fill="${p.lin(['#8ed060', '#5a9a3a'])}" stroke="${OL}" stroke-width="2"/>`);
  // vines on the cliff
  for (const x of [90, 300, 690, 1010, 1480]) p.add(`<path d="M${x},322 q-8,30 4,60 q6,14 -2,26" stroke="#3a7a2a" stroke-width="3.5" fill="none"/>` + [0, 1, 2, 3].map((k) => `<ellipse cx="${x + (k % 2 ? 5 : -5)}" cy="${336 + k * 18}" rx="6" ry="3.5" fill="#5aa040" stroke="${OL}" stroke-width=".8" transform="rotate(${k % 2 ? 30 : -30} ${x} ${336 + k * 18})"/>`).join(''));

  // ---------- waterfall + stream
  const wfx = 1160;
  p.add(`<path d="M${wfx - 46},300 C${wfx - 40},280 ${wfx + 40},280 ${wfx + 46},300 L${wfx + 50},410 L${wfx - 50},410Z" fill="${p.lin(['#bfeaff', '#6ac0ee', '#4a9ad8'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2.4"/>`);
  for (let i = 0; i < 12; i++) { const x = wfx - 42 + i * 7.6; p.add(`<path d="M${f(x)},${f(300 + rand() * 10)} L${f(x + (rand() - 0.5) * 3)},${f(380 + rand() * 30)}" stroke="#fff" stroke-width="${f(1 + rand() * 2)}" opacity="${f(0.4 + rand() * 0.4)}"/>`); }
  const stream = `M${wfx - 70},404 C${wfx - 60},460 ${wfx - 160},480 1000,520 C900,560 860,600 830,660 C800,730 760,800 700,900 L860,900 C900,820 930,740 960,690 C990,630 1040,590 1120,550 C1200,510 ${wfx + 80},470 ${wfx + 70},404Z`;
  p.shape(stream, p.lin(['#8ad6ff', '#3aa0e0', '#1e6ab0']), { ol: 3, hiD: 'M1100,430 C1050,470 980,500 940,540 L960,548 C1000,512 1070,480 1120,440Z', hi: 'rgba(255,255,255,.45)' });
  // ripples + foam
  for (let i = 0; i < 22; i++) {
    const t = rand(), y = 420 + t * 470, x = 1100 - t * 300 + (rand() - 0.5) * 60, s = sc(y);
    p.add(`<path d="M${f(x)},${f(y)} q${f(10 * s)},-${f(3 * s)} ${f(20 * s)},0" stroke="#fff" stroke-width="${f(1.5 * s + 0.5)}" fill="none" opacity=".7"/>`);
  }
  p.add(`<ellipse cx="${wfx}" cy="412" rx="80" ry="16" fill="#fff" opacity=".8" filter="${p.blur(4)}"/><ellipse cx="${wfx}" cy="410" rx="60" ry="10" fill="#fff"/>`);
  for (let i = 0; i < 10; i++) p.add(`<circle cx="${f(wfx - 70 + rand() * 140)}" cy="${f(392 + rand() * 30)}" r="${f(3 + rand() * 6)}" fill="#fff" opacity=".85"/>`);
  // river stones
  for (const [x, y, s] of [[1032, 470, 1], [890, 600, 1.1], [990, 640, 0.9], [770, 800, 1.3], [880, 840, 1.1]] as number[][]) p.shape(`M${x - 16 * s},${y} C${x - 18 * s},${y - 12 * s} ${x + 14 * s},${y - 14 * s} ${x + 16 * s},${y}Z`, p.lin(['#c8c2b8', '#7a746a']), { ol: 1.8 });

  // ---------- dirt path (left → bridge → right)
  const path = 'M-20,610 C200,580 420,600 640,620 C760,632 820,630 880,622 C1000,606 1120,560 1300,540 C1420,528 1520,520 1620,516 L1620,600 C1520,604 1420,612 1320,622 C1140,642 1000,690 880,700 C800,708 740,712 640,704 C420,688 200,690 -20,716Z';
  p.shape(path, p.lin(['#e2c48e', '#c49a62', '#a07a48']), { ol: 0 });
  p.add(`<path d="${path}" fill="none" stroke="#8a6a3e" stroke-width="3" opacity=".6"/>`);
  for (let i = 0; i < 90; i++) {
    const t = rand(), x = -20 + t * 1640, yMid = x < 880 ? 660 + (x < 640 ? 0 : 0) : 660 - (x - 880) * 0.14, y = yMid + (rand() - 0.5) * 70;
    p.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(2 + rand() * 4)}" ry="${f(1 + rand() * 2)}" fill="${rand() > 0.5 ? '#8a6a44' : '#f0dcb0'}" opacity=".8"/>`);
  }
  // footprints
  for (let i = 0; i < 6; i++) p.add(`<ellipse cx="${300 + i * 46}" cy="${655 + (i % 2) * 14}" rx="7" ry="3.5" fill="#8a6a3e" opacity=".45"/>`);

  // ---------- wooden bridge over the stream
  const bx = 870, by = 640;
  p.add(`<ellipse cx="${bx}" cy="${by + 46}" rx="140" ry="14" fill="rgba(0,20,40,.35)" filter="${p.blur(4)}"/>`);
  const arc = (t: number, dy: number) => [bx - 130 + t * 280, by + dy - Math.sin(t * Math.PI) * 16];
  // back rail (behind deck)
  const rail = (dy: number, h: number) => {
    let d = '';
    for (let i = 0; i <= 20; i++) { const [x, y] = arc(i / 20, dy); d += `${i ? 'L' : 'M'}${f(x)},${f(y - h)} `; }
    for (const t of [0, 0.2, 0.4, 0.6, 0.8, 1]) { const [x, y] = arc(t, dy); p.add(`<rect x="${f(x - 4.5)}" y="${f(y - h - 4)}" width="9" height="${h + 6}" rx="2" fill="${p.lin(['#c8925a', '#6a4220'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2"/>`); }
    p.add(`<path d="${d}" stroke="${OL}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#b07a42" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  };
  rail(-26, 26);
  // deck: planks running across (seen from above)
  for (let i = 0; i < 20; i++) {
    const t0 = i / 20, t1 = (i + 0.92) / 20;
    const [x0, y0] = arc(t0, -26), [x1, y1] = arc(t1, -26), [x2, y2] = arc(t1, 26), [x3, y3] = arc(t0, 26);
    const c = ['#d8a468', '#c8925a', '#b8824c'][i % 3];
    p.add(`<path d="M${f(x0)},${f(y0)} L${f(x1)},${f(y1)} L${f(x2)},${f(y2)} L${f(x3)},${f(y3)}Z" fill="${c}" stroke="#5a3818" stroke-width="1.4"/><path d="M${f(x0 + 2)},${f(y0 + 3)} L${f(x3 + 2)},${f(y3 - 3)}" stroke="#f0c890" stroke-width="1" opacity=".7"/>`);
  }
  // deck side beam (front face)
  let beam = '', beam2 = '';
  for (let i = 0; i <= 20; i++) { const [x, y] = arc(i / 20, 26); beam += `${i ? 'L' : 'M'}${f(x)},${f(y)} `; beam2 = `L${f(x)},${f(y + 12)} ` + beam2; }
  p.add(`<path d="${beam}${beam2}Z" fill="${p.lin(['#8a5a2e', '#4a2c12'])}" stroke="${OL}" stroke-width="2.4"/>`);
  // front rail, low and thin
  {
    let d = '';
    for (let i = 0; i <= 20; i++) { const [x, y] = arc(i / 20, 26); d += `${i ? 'L' : 'M'}${f(x)},${f(y - 20)} `; }
    for (const t of [0, 0.25, 0.5, 0.75, 1]) { const [x, y] = arc(t, 26); p.add(`<rect x="${f(x - 4)}" y="${f(y - 24)}" width="8" height="34" rx="2" fill="${p.lin(['#c8925a', '#6a4220'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2"/>`); }
    p.add(`<path d="${d}" stroke="${OL}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#c08a50" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  }

  // ---------- grass texture (behind objects)
  const tufts: number[][] = [];
  for (let i = 0; i < 360; i++) tufts.push([rand() * 1600, 340 + Math.pow(rand(), 0.9) * 560]);
  tufts.sort((a, b) => a[1] - b[1]);
  for (const [x, y] of tufts) {
    const onPath = y > 560 && y < 730 && Math.abs(y - (x < 880 ? 662 : 662 - (x - 880) * 0.14)) < 48;
    const inWater = Math.abs(x - (1160 - (y - 404) * 0.75)) < 70 && y > 400;
    if (onPath || inWater) continue;
    const s = sc(y), h = 8 + 14 * s, c = mix('#4a8a34', -rand() * 0.2 + (420 - y) / 3000);
    p.add(`<path d="M${f(x)},${f(y)} q-${f(h * 0.2)},-${f(h * 0.6)} -${f(h * 0.5)},-${f(h)} M${f(x)},${f(y)} q${f(h * 0.05)},-${f(h * 0.7)} ${f(h * 0.1)},-${f(h * 1.15)} M${f(x)},${f(y)} q${f(h * 0.2)},-${f(h * 0.6)} ${f(h * 0.5)},-${f(h * 0.9)}" stroke="${c}" stroke-width="${f(1.3 + 1.5 * s)}" fill="none" stroke-linecap="round"/>`);
  }
  // flowers
  const fl = ['#ffffff', '#ffe56a', '#ff8ab0', '#a8c8ff'];
  for (let i = 0; i < 46; i++) {
    const x = rand() * 1600, y = 350 + rand() * 540, s = sc(y);
    if (y > 560 && y < 730 && Math.abs(y - (x < 880 ? 662 : 662 - (x - 880) * 0.14)) < 50) continue;
    if (Math.abs(x - (1160 - (y - 404) * 0.75)) < 80 && y > 400) continue;
    const c = fl[i % 4], rr = 3.5 * s + 1;
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; p.add(`<ellipse cx="${f(x + Math.cos(a) * rr)}" cy="${f(y + Math.sin(a) * rr * 0.7)}" rx="${f(rr * 0.7)}" ry="${f(rr * 0.55)}" fill="${c}" stroke="${OL}" stroke-width=".6"/>`); }
    p.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr * 0.45)}" fill="#ffb02e"/>`);
  }
  // sun dapples
  for (let i = 0; i < 14; i++) { const y = 360 + rand() * 520, s = sc(y); p.add(`<ellipse cx="${f(rand() * 1600)}" cy="${f(y)}" rx="${f(70 * s + 20)}" ry="${f(18 * s + 6)}" fill="#fff6c0" opacity=".18" filter="${p.blur(6)}"/>`); }

  return p.svg('0 0 1600 900', 'field').replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
}

/** Árvore cheia (tronco + copa em camadas + sombra no chão). x,y = base do tronco. */
export function tree(x: number, y: number, s: number, o: { tone?: number } = {}): string {
  const p = new Pic();
  let seed = Math.round(x * 7 + y);
  const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const t = o.tone ?? 0;
  const cols = { dark: mix('#1a4a1e', t), mid: mix('#3a8a34', t), light: mix('#8ad060', t), hi: mix('#c8f08a', t) };
  p.add(`<ellipse cx="${x + 20 * s}" cy="${y + 4}" rx="${120 * s}" ry="${26 * s}" fill="rgba(10,30,10,.4)" filter="${p.blur(5)}"/>`);
  // trunk with roots
  p.shape(`M${x - 18 * s},${y - 150 * s} L${x - 20 * s},${y - 30 * s} C${x - 26 * s},${y - 10 * s} ${x - 46 * s},${y - 2 * s} ${x - 56 * s},${y + 4 * s} L${x + 58 * s},${y + 4 * s} C${x + 46 * s},${y - 2 * s} ${x + 26 * s},${y - 10 * s} ${x + 22 * s},${y - 30 * s} L${x + 20 * s},${y - 150 * s}Z`, p.lin(['#a8784a', '#6a4426', '#3a2210'], 0, 0, 1, 0), { ol: 3, shadeD: `M${x + 4 * s},${y - 160 * s} L${x + 30 * s},${y - 160 * s} L${x + 60 * s},${y + 6 * s} L${x + 10 * s},${y + 6 * s}Z`, shade: 'rgba(20,8,0,.35)' });
  for (let k = 0; k < 4; k++) p.add(`<path d="M${f(x - 12 * s + k * 8 * s)},${f(y - 140 * s)} q${f((rand() - 0.5) * 8)},${f(60 * s)} ${f((rand() - 0.5) * 6)},${f(120 * s)}" stroke="#2a1608" stroke-width="${f(1.6 * s + 0.4)}" fill="none" opacity=".5"/>`);
  p.add(`<path d="M${x - 50 * s},${y - 2} q${30 * s},${-14 * s} ${70 * s},-${4 * s}" stroke="#5aa040" stroke-width="${6 * s}" fill="none" stroke-linecap="round"/>`);
  // canopy clumps
  const cl: number[][] = [];
  for (let i = 0; i < 16; i++) { const a = rand() * Math.PI * 2, r = Math.sqrt(rand()); cl.push([x + Math.cos(a) * r * 95 * s, y - 230 * s + Math.sin(a) * r * 80 * s, (36 + rand() * 26) * s]); }
  cl.sort((a, b) => a[1] - b[1]);
  for (const [cx, cy, r] of cl) p.add(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r + 3)}" fill="${OL}"/>`);
  for (const [cx, cy, r] of cl) {
    p.add(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${cols.mid}"/>`);
    p.add(`<circle cx="${f(cx + r * 0.28)}" cy="${f(cy + r * 0.32)}" r="${f(r * 0.72)}" fill="${cols.dark}" opacity=".55"/>`);
    p.add(`<circle cx="${f(cx - r * 0.3)}" cy="${f(cy - r * 0.34)}" r="${f(r * 0.45)}" fill="${cols.light}" opacity=".7"/>`);
    for (let k = 0; k < 3; k++) { const a = -2.2 + rand() * 1.2; p.add(`<path d="M${f(cx + Math.cos(a) * r * 0.6)},${f(cy + Math.sin(a) * r * 0.6)} q4,-5 9,-2" stroke="${cols.hi}" stroke-width="${f(2 * s + 0.6)}" fill="none" stroke-linecap="round" opacity=".8"/>`); }
  }
  return p.svg('0 0 1600 900', 'tree');
}

export function chest(x: number, y: number, s = 1): string {
  const p = new Pic();
  const gold = ['#fff2b0', '#e8b848', '#8a5e10'];
  p.add(`<g transform="translate(${x} ${y}) scale(${s})">`);
  p.add(`<circle cx="0" cy="-40" r="70" fill="${p.rad(['#fff6b0@0.55', '#fff6b0@0'], 0.5, 0.5, 0.5)}"/>`);
  p.add(`<ellipse cx="4" cy="4" rx="52" ry="11" fill="rgba(0,0,0,.35)" filter="${p.blur(2)}"/>`);
  p.shape('M-44,-34 L44,-34 L44,2 L-44,2Z', p.lin(['#b06a30', '#7a4218', '#4a2408']), { ol: 2.8 });
  p.shape('M-46,-34 C-46,-66 46,-66 46,-34Z', p.lin(['#c87a3a', '#8a4a1a']), { ol: 2.8, hiD: 'M-40,-40 C-36,-58 0,-62 20,-60 C0,-56 -30,-52 -34,-38Z', hi: 'rgba(255,255,255,.3)' });
  for (const xx of [-34, 34]) p.add(`<path d="M${xx - 6},2 L${xx - 6},-34 C${xx - 6},-56 ${xx + 6},-58 ${xx + 6},-58 L${xx + 6},2Z" fill="${p.lin(gold, 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2"/>`);
  p.add(`<rect x="-46" y="-38" width="92" height="8" fill="${p.lin(gold)}" stroke="${OL}" stroke-width="2"/>`);
  p.shape('M-10,-36 h20 v20 q0,6 -10,8 q-10,-2 -10,-8Z', p.lin(gold), { ol: 2 });
  p.add(`<circle cx="0" cy="-26" r="3" fill="${OL}"/><path d="M0,-26 v7" stroke="${OL}" stroke-width="2.4"/>`);
  for (const [xx, yy] of [[-20, -16], [20, -16], [-20, -46], [20, -46]]) p.add(`<circle cx="${xx}" cy="${yy}" r="2.4" fill="${gold[0]}" stroke="${OL}" stroke-width="1"/>`);
  p.add(sparkle(30, -66, 10, '#fff') + sparkle(-40, -58, 6, '#fff6b0') + sparkle(48, -20, 5, '#fff'));
  p.add('</g>');
  return p.svg('0 0 1600 900', 'obj');
}

export function signpost(x: number, y: number): string {
  const p = new Pic();
  p.add(`<ellipse cx="${x + 6}" cy="${y + 3}" rx="30" ry="7" fill="rgba(0,0,0,.35)" filter="${p.blur(2)}"/>`);
  p.add(`<rect x="${x - 7}" y="${y - 120}" width="14" height="122" rx="3" fill="${p.lin(['#c8925a', '#6a4220'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2.4"/>`);
  const board = (dy: number, dir: number, text: string, w: number) => {
    const x0 = dir > 0 ? x - 10 : x + 10, x1 = x0 + dir * w;
    p.shape(`M${x0},${y + dy - 15} L${x1},${y + dy - 15} L${x1 + dir * 16},${y + dy} L${x1},${y + dy + 15} L${x0},${y + dy + 15}Z`, p.lin(['#e0b070', '#a8743e', '#7a4e22']), { ol: 2.4 });
    p.add(`<path d="M${x0},${y + dy - 5} L${x1},${y + dy - 5}" stroke="#7a4e22" stroke-width="1" opacity=".6"/>`);
    p.add(`<text x="${(x0 + x1) / 2}" y="${y + dy + 6}" font-family="Lilita" font-size="17" fill="#3a2008" text-anchor="middle">${text}</text>`);
  };
  board(-92, -1, 'Casa', 76);
  board(-56, 1, 'Trilha', 84);
  p.add(`<circle cx="${x}" cy="${y - 92}" r="3" fill="#3a2410"/><circle cx="${x}" cy="${y - 56}" r="3" fill="#3a2410"/>`);
  return p.svg('0 0 1600 900', 'obj');
}

/** Quebra-cabeça: pedestal com runa + pedra empurrável + portão de pedra fechado. */
export function puzzle(x: number, y: number): string {
  const p = new Pic();
  // rune pedestal
  p.add(`<ellipse cx="${x + 4}" cy="${y + 3}" rx="40" ry="9" fill="rgba(0,0,0,.35)" filter="${p.blur(2)}"/>`);
  p.shape(`M${x - 30},${y} L${x - 24},${y - 50} L${x + 24},${y - 50} L${x + 30},${y}Z`, p.lin(['#c8c2b8', '#8a847a', '#5a544a'], 0, 0, 1, 0), { ol: 2.6 });
  p.shape(`M${x - 34},${y - 50} L${x + 34},${y - 50} L${x + 30},${y - 62} L${x - 30},${y - 62}Z`, p.lin(['#e0dad0', '#9a948a']), { ol: 2.4 });
  p.add(`<g filter="${p.glow(4)}"><path d="M${x - 10},${y - 40} L${x},${y - 14} L${x + 10},${y - 40} M${x - 12},${y - 28} L${x + 12},${y - 28}" stroke="#7ae6ff" stroke-width="3" fill="none"/></g>`);
  p.add(`<ellipse cx="${x}" cy="${y - 56}" rx="18" ry="4" fill="#7ae6ff" opacity=".7" filter="${p.blur(2)}"/>`);
  // pushable boulder with arrow marks
  const bx = x + 110, by = y + 20;
  p.add(`<ellipse cx="${bx + 6}" cy="${by + 3}" rx="46" ry="10" fill="rgba(0,0,0,.35)" filter="${p.blur(2)}"/>`);
  p.shape(`M${bx - 40},${by} C${bx - 46},${by - 40} ${bx - 20},${by - 70} ${bx + 4},${by - 68} C${bx + 34},${by - 66} ${bx + 46},${by - 36} ${bx + 40},${by}Z`, p.lin(['#b8b2a8', '#7a746a', '#4a443c']), { ol: 2.8, hiD: `M${bx - 30},${by - 30} C${bx - 26},${by - 54} ${bx - 6},${by - 62} ${bx + 6},${by - 60} L${bx - 14},${by - 40}Z`, hi: 'rgba(255,255,255,.4)' });
  p.add(`<path d="M${bx - 20},${by - 30} h40 M${bx + 12},${by - 38} l8,8 -8,8 M${bx - 12},${by - 38} l-8,8 8,8" stroke="#ffe36a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>`);
  p.add(`<path d="M${bx - 36},${by - 12} q20,6 40,-2" stroke="#5aa040" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  // stone gate in the cliff (closed)
  const gx = x - 10, gy = y - 108;
  p.shape(`M${gx - 44},${gy} L${gx - 44},${gy - 64} C${gx - 44},${gy - 96} ${gx + 44},${gy - 96} ${gx + 44},${gy - 64} L${gx + 44},${gy}Z`, p.lin(['#8a8478', '#5a544a']), { ol: 3 });
  p.shape(`M${gx - 34},${gy} L${gx - 34},${gy - 60} C${gx - 34},${gy - 84} ${gx + 34},${gy - 84} ${gx + 34},${gy - 60} L${gx + 34},${gy}Z`, p.lin(['#4a4038', '#2a221c']), { ol: 2 });
  for (let i = 0; i < 5; i++) p.add(`<rect x="${gx - 30 + i * 13}" y="${gy - 70}" width="7" height="70" rx="2" fill="${p.lin(['#9a948a', '#5a544a'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="1.6"/>`);
  p.add(`<g filter="${p.glow(3)}"><circle cx="${gx}" cy="${gy - 84}" r="7" fill="none" stroke="#7ae6ff" stroke-width="2.4"/></g>`);
  return p.svg('0 0 1600 900', 'obj');
}

/** Erva coletável brilhando. */
export function herb(x: number, y: number): string {
  const p = new Pic();
  p.add(`<circle cx="${x}" cy="${y - 14}" r="30" fill="${p.rad(['#c8ffb0@0.6', '#c8ffb0@0'], 0.5, 0.5, 0.5)}"/>`);
  for (const a of [-50, -20, 10, 40]) p.add(`<path d="M${x},${y} q${a * 0.3},-14 ${a * 0.5},-26 q${-a * 0.4},6 ${-a * 0.5},26Z" fill="${p.lin(['#c8ff9a', '#3aa040'])}" stroke="${OL}" stroke-width="1.2"/>`);
  p.add(`<circle cx="${x}" cy="${y - 30}" r="5" fill="#ff8ae0" stroke="${OL}" stroke-width="1.2"/>`);
  p.add(sparkle(x + 16, y - 36, 7, '#fff') + sparkle(x - 18, y - 22, 4, '#fff'));
  return p.svg('0 0 1600 900', 'obj');
}

/** Moita de primeiro plano (escura, desfocada). */
export function foreground(): string {
  const p = new Pic();
  const bl = p.blur(3);
  p.add(`<g filter="${bl}">`);
  for (const [x, y, r] of [[30, 880, 90], [140, 910, 70], [1560, 870, 100], [1450, 920, 70], [-20, 60, 110], [80, -10, 90], [1620, 40, 120], [1500, -20, 90]] as number[][]) {
    p.add(`<circle cx="${x}" cy="${y}" r="${r}" fill="#123a16"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.5}" fill="#245a24"/>`);
  }
  p.add('</g>');
  return p.svg('0 0 1600 900', 'fg');
}
