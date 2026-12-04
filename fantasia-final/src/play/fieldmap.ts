// Floresta Inicial explorável (Modelo A): chão em um SVG grande, objetos separados para ordenar por profundidade,
// colisões simples (círculos, retângulos e o rio) e a lista de encontros, baús e placas.
import { OL, Pic, Pt, sparkle } from '../art2/kit';
import { bridgeTD, bush, chestTD, fence, flowers, grass, house, path, rng, rock, signTD, tdTree, water } from '../art2/topdown';

export const MW = 3200, MH = 2000;
const f = (n: number) => n.toFixed(1);

export interface Circle { x: number; y: number; r: number }
export interface Rect { x: number; y: number; w: number; h: number }
export interface MapObj { id: string; svg: string; x: number; y: number; w: number; h: number; z: number; cls?: string }
export interface Group { id: string; x: number; y: number; members: { species: string; level: number }[]; radius: number }
export interface Chest { id: string; x: number; y: number; loot: { item: string; n: number }[] }
export interface Sign { id: string; x: number; y: number; text: { who: 'narrador' | 'neymur' | 'letron' | 'byle'; text: string }[] }

export const MAIN_PATH: Pt[] = [[470, 1660], [700, 1700], [1000, 1640], [1250, 1480], [1450, 1250], [1600, 1090], [1700, 1050], [1900, 1050], [2150, 1010], [2350, 880], [2420, 700], [2450, 520], [2560, 360]];
const EAST: Pt[] = [[2150, 1010], [2450, 1130], [2750, 1210], [3010, 1250]];
const SOUTH: Pt[] = [[1000, 1640], [1220, 1800], [1500, 1880]];
const WEST: Pt[] = [[700, 1700], [580, 1420], [440, 1190]];
const RIVER: Pt[] = [[1690, -60], [1650, 300], [1740, 620], [1800, 900], [1780, 1050], [1730, 1300], [1790, 1600], [1850, 2060]];
export const RIVER_HALF = 64;
export const BRIDGE: Rect = { x: 1680, y: 1008, w: 200, h: 84 };
export const HOUSE = { x: 300, y: 1610, w: 300 };
export const DOOR = { x: HOUSE.x + HOUSE.w * 0.42 + 14, y: HOUSE.y + 16 };
export const START = { x: DOOR.x + 10, y: DOOR.y + 60 };
export const BARRIER: Rect = { x: 2300, y: 668, w: 250, h: 56 };
export const BOSS_POS = { x: 2600, y: 330 };
export const KILLS_TO_OPEN = 6;

export const GROUPS: Group[] = [
  { id: 'g1', x: 980, y: 1520, radius: 110, members: [{ species: 'slime_verde', level: 1 }, { species: 'slime_verde', level: 1 }] },
  { id: 'g2', x: 1260, y: 1700, radius: 110, members: [{ species: 'arbustinho', level: 2 }, { species: 'slime_verde', level: 1 }] },
  { id: 'g3', x: 780, y: 1250, radius: 120, members: [{ species: 'cogumelo', level: 2 }, { species: 'slime_verde', level: 2 }] },
  { id: 'g4', x: 1330, y: 1200, radius: 120, members: [{ species: 'slime_verde', level: 3 }, { species: 'arbustinho', level: 3 }, { species: 'cogumelo', level: 3 }] },
  { id: 'g5', x: 2060, y: 1260, radius: 120, members: [{ species: 'vespa', level: 4 }, { species: 'slime_verde', level: 4 }] },
  { id: 'g6', x: 2520, y: 1000, radius: 130, members: [{ species: 'lobo_sombrio', level: 5 }, { species: 'vespa', level: 4 }] },
  { id: 'g7', x: 2120, y: 860, radius: 110, members: [{ species: 'morcego', level: 5 }, { species: 'morcego', level: 5 }, { species: 'lobo_sombrio', level: 5 }] },
  { id: 'g8', x: 2850, y: 980, radius: 120, members: [{ species: 'golem_pedra', level: 6 }, { species: 'cogumelo', level: 6 }] },
  { id: 'g9', x: 2700, y: 1560, radius: 140, members: [{ species: 'flor_carnivora', level: 7 }, { species: 'arbustinho', level: 6 }] },
  { id: 'g10', x: 2200, y: 1700, radius: 130, members: [{ species: 'slime_gelo', level: 6 }, { species: 'slime_gelo', level: 6 }, { species: 'vespa', level: 6 }] },
  { id: 'g11', x: 1000, y: 700, radius: 130, members: [{ species: 'lobo_sombrio', level: 7 }, { species: 'golem_pedra', level: 7 }] },
];
export const BOSS_GROUP = [{ species: 'arbustinho', level: 7 }, { species: 'carvalho', level: 9 }, { species: 'arbustinho', level: 7 }];

export const CHESTS: Chest[] = [
  { id: 'c1', x: 420, y: 1150, loot: [{ item: 'pao_queijo', n: 3 }] },
  { id: 'c2', x: 1540, y: 1880, loot: [{ item: 'coxinha', n: 2 }, { item: 'brigadeiro', n: 1 }] },
  { id: 'c3', x: 3020, y: 1290, loot: [{ item: 'broche_vida', n: 1 }, { item: 'guarana', n: 1 }] },
  { id: 'c4', x: 2420, y: 1530, loot: [{ item: 'acai', n: 1 }, { item: 'cha_camomila', n: 2 }] },
  { id: 'c5', x: 760, y: 560, loot: [{ item: 'broche_forca', n: 1 }, { item: 'brigadeiro', n: 2 }] },
];

export const SIGNS: Sign[] = [
  { id: 's1', x: 760, y: 1640, text: [{ who: 'narrador', text: '← Casa velha     Ponte do Riacho →' }, { who: 'narrador', text: 'Encoste num monstro para lutar. Na porta da casa vocês podem descansar e salvar.' }] },
  { id: 's2', x: 2280, y: 800, text: [{ who: 'narrador', text: 'Espinhos sombrios bloqueiam a trilha do Carvalho Ancião.' }, { who: 'byle', text: 'Os espinhos estão ligados às sementes dos monstros. Se a gente derrotar os grupos corrompidos, eles devem murchar.' }] },
];

// ---------------------------------------------------------------- geometry helpers
function distSeg(px: number, py: number, a: Pt, b: Pt) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (a[0] + dx * t), py - (a[1] + dy * t));
}
function distLine(px: number, py: number, pts: Pt[]) { let m = 1e9; for (let i = 0; i < pts.length - 1; i++) m = Math.min(m, distSeg(px, py, pts[i], pts[i + 1])); return m; }
export function inRiver(x: number, y: number) {
  if (x > BRIDGE.x && x < BRIDGE.x + BRIDGE.w && y > BRIDGE.y && y < BRIDGE.y + BRIDGE.h) return false;
  return distLine(x, y, RIVER) < RIVER_HALF;
}
const nearPaths = (x: number, y: number) => Math.min(distLine(x, y, MAIN_PATH), distLine(x, y, EAST), distLine(x, y, SOUTH), distLine(x, y, WEST));

// ---------------------------------------------------------------- build
export interface FieldMap { ground: string; objs: MapObj[]; circles: Circle[]; rects: Rect[] }

export function buildMap(): FieldMap {
  const rand = rng(777);
  const objs: MapObj[] = [];
  const circles: Circle[] = [];
  const rects: Rect[] = [];

  // ---- ground
  const g = new Pic();
  grass(g, rand, MW, MH);
  grass2(g, rand);
  // boss clearing (dark, corrupted)
  g.add(`<ellipse cx="${BOSS_POS.x}" cy="${BOSS_POS.y + 40}" rx="300" ry="190" fill="${g.rad(['#5a3a6a@0.75', '#3a2a4a@0.5', '#3a2a4a@0'], 0.5, 0.5, 0.5)}"/>`);
  for (let i = 0; i < 26; i++) { const a = rand() * Math.PI * 2, r = 60 + rand() * 220; g.add(`<path d="M${f(BOSS_POS.x + Math.cos(a) * r)},${f(BOSS_POS.y + 40 + Math.sin(a) * r * 0.6)} l${f((rand() - 0.5) * 30)},${f(-6 - rand() * 10)}" stroke="#ff6ae8" stroke-width="2" opacity=".5"/>`); }
  // house yard
  g.add(`<ellipse cx="${HOUSE.x + 150}" cy="${HOUSE.y + 30}" rx="260" ry="90" fill="#b8a870" opacity=".35" filter="${g.blur(10)}"/>`);
  // pond
  const pond = 'M120,960 C80,900 160,840 260,850 C370,860 400,930 370,990 C330,1050 200,1060 150,1030 C120,1010 130,990 120,960Z';
  water(g, pond, rand, [80, 830, 340, 240]);
  for (const [x, y] of [[180, 940], [280, 980], [240, 900]]) g.add(`<path d="M${x},${y} m-12,0 a12,8 0 1 0 24,0 a12,8 0 1 0 -24,0 M${x},${y} l10,-6" fill="#5ab040" stroke="${OL}" stroke-width="1.4"/><circle cx="${x + 4}" cy="${y - 2}" r="3" fill="#ff8ab0"/>`);
  circles.push({ x: 245, y: 955, r: 130 });
  // paths
  path(g, WEST, 48, rand);
  path(g, SOUTH, 48, rand);
  path(g, EAST, 50, rand);
  path(g, MAIN_PATH, 56, rand);
  // river + bridge
  const L: Pt[] = RIVER.map(([x, y]) => [x - RIVER_HALF, y]);
  const R: Pt[] = RIVER.map(([x, y]) => [x + RIVER_HALF, y]).reverse() as Pt[];
  const riv = 'M' + [...L, ...R].map(([x, y]) => `${x},${y}`).join(' L') + 'Z';
  water(g, smoothRiver(), rand, [1560, -40, 360, 2080]);
  void riv;
  for (const [x, y] of [[1700, 400], [1820, 760], [1700, 1400], [1840, 1800]]) rock(g, x, y, 12);
  bridgeTD(g, BRIDGE.x + 4, BRIDGE.y + BRIDGE.h / 2, BRIDGE.w - 8, 62);
  // flowers & small decor
  for (let i = 0; i < 70; i++) {
    const x = 60 + rand() * (MW - 120), y = 60 + rand() * (MH - 120);
    if (inRiver(x, y) || distLine(x, y, RIVER) < 90) continue;
    flowers(g, x, y, 5 + Math.floor(rand() * 5), rand);
  }
  // corrupted seeds sprouting near the barrier
  for (const [x, y] of [[2280, 740], [2560, 760], [2400, 610]]) g.add(`<path d="M${x},${y} q-6,-14 0,-24 q6,10 0,24Z" fill="#7a2ac0" stroke="${OL}" stroke-width="1.4"/><circle cx="${x}" cy="${y - 26}" r="5" fill="#ff6ae8" filter="${g.glow(2)}"/>`);
  g.add(`<rect width="${MW}" height="${MH}" fill="${g.rad(['#000@0', '#000@0', '#0a1408@0.35'], 0.5, 0.5, 0.75)}"/>`);
  const ground = g.svg(`0 0 ${MW} ${MH}`, 'gr');

  // ---- house
  {
    const p = new Pic();
    house(p, HOUSE.x, HOUSE.y, HOUSE.w, { roof: ['#c87a4a', '#8a4a2a', '#5a2a18'], wall: ['#c8925a', '#9a6a3e', '#6a4424'], old: true, chimney: true, sign: 'CASA', k: 1.05 });
    fence(p, [[HOUSE.x - 70, HOUSE.y + 40], [HOUSE.x - 70, HOUSE.y - 160], [HOUSE.x - 30, HOUSE.y - 200]]);
    p.add(`<rect x="${HOUSE.x + HOUSE.w + 20}" y="${HOUSE.y - 10}" width="8" height="30" fill="#7a4e22" stroke="${OL}" stroke-width="1.4"/><rect x="${HOUSE.x + HOUSE.w + 10}" y="${HOUSE.y - 18}" width="28" height="16" rx="6" fill="#c02a2a" stroke="${OL}" stroke-width="1.6"/>`);
    const bx = HOUSE.x - 90, by = HOUSE.y - 320, bw = HOUSE.w + 180, bh = 380;
    objs.push({ id: 'house', svg: p.svg(`${bx} ${by} ${bw} ${bh}`), x: bx, y: by, w: bw, h: bh, z: HOUSE.y });
    rects.push({ x: HOUSE.x - 14, y: HOUSE.y - 240, w: HOUSE.w + 28, h: 236 });
    rects.push({ x: HOUSE.x - 76, y: HOUSE.y - 200, w: 14, h: 244 });
  }

  // ---- trees
  const tree = (x: number, y: number, r: number, tone = 0, collide = true) => {
    const p = new Pic();
    tdTree(p, x, y, r, rand, tone);
    const bx = x - r * 1.25, by = y - r * 1.15, bw = r * 2.7, bh = r * 2.05;
    objs.push({ id: 't', svg: p.svg(`${f(bx)} ${f(by)} ${f(bw)} ${f(bh)}`), x: bx, y: by, w: bw, h: bh, z: y + r * 0.6 });
    if (collide) circles.push({ x, y: y + r * 0.45, r: r * 0.34 });
  };
  const blocked = (x: number, y: number, r: number) =>
    nearPaths(x, y) < 70 + r * 0.6 || distLine(x, y, RIVER) < RIVER_HALF + 30 + r * 0.4 ||
    (x > HOUSE.x - 120 && x < HOUSE.x + HOUSE.w + 120 && y > HOUSE.y - 300 && y < HOUSE.y + 140) ||
    Math.hypot(x - 245, y - 955) < 180 + r * 0.5 ||
    Math.hypot((x - BOSS_POS.x) / 1.4, y - BOSS_POS.y - 30) < 220 ||
    GROUPS.some((gr) => Math.hypot(x - gr.x, y - gr.y) < gr.radius + 40) ||
    CHESTS.some((c) => Math.hypot(x - c.x, y - c.y) < 90) || SIGNS.some((s) => Math.hypot(x - s.x, y - s.y) < 80);
  // border
  for (let x = 30; x < MW; x += 85) { tree(x + rand() * 20, 40 + rand() * 30, 62 + rand() * 14); if (!(x > 1560 && x < 1960)) tree(x + rand() * 20, MH - 40 - rand() * 20, 62 + rand() * 14); }
  for (let y = 120; y < MH - 80; y += 85) { tree(40 + rand() * 20, y + rand() * 20, 60 + rand() * 14); tree(MW - 40 - rand() * 20, y + rand() * 20, 60 + rand() * 14); }
  // wall that guards the boss area (only the barrier gap stays open)
  for (let x = 1880; x < MW - 40; x += 56) {
    if (x > BARRIER.x - 30 && x < BARRIER.x + BARRIER.w + 10) continue;
    tree(x, 650 + Math.sin(x / 90) * 18, 58 + rand() * 10, x > 2000 && x < 2900 ? -0.12 : 0);
  }
  // interior scatter
  for (let i = 0; i < 420; i++) {
    const x = 120 + rand() * (MW - 240), y = 140 + rand() * (MH - 280), r = 46 + rand() * 26;
    if (blocked(x, y, r)) continue;
    if (y < 700 && x > 1860) { if (rand() < 0.5) continue; tree(x, y, r, -0.14); continue; }
    if (circles.some((c) => Math.hypot(c.x - x, c.y - y - r * 0.45) < r * 1.15)) continue;
    tree(x, y, r);
  }

  // ---- rocks & bushes (solid)
  for (let i = 0; i < 60; i++) {
    const x = 120 + rand() * (MW - 240), y = 140 + rand() * (MH - 280);
    if (blocked(x, y, 20) || circles.some((c) => Math.hypot(c.x - x, c.y - y) < c.r + 40)) continue;
    const p = new Pic();
    const isRock = rand() < 0.45, r = isRock ? 14 + rand() * 12 : 18 + rand() * 10;
    if (isRock) rock(p, x, y, r); else bush(p, x, y, r, rand() < 0.4);
    objs.push({ id: 'd', svg: p.svg(`${f(x - r * 1.6)} ${f(y - r * 1.4)} ${f(r * 3.4)} ${f(r * 2.4)}`), x: x - r * 1.6, y: y - r * 1.4, w: r * 3.4, h: r * 2.4, z: y + r * 0.3 });
    circles.push({ x, y, r: r * 0.85 });
  }

  // ---- chests, signs
  for (const c of CHESTS) {
    for (const open of [false, true]) {
      const p = new Pic();
      if (!open) chestTD(p, c.x, c.y, 1.2);
      else openChest(p, c.x, c.y);
      objs.push({ id: (open ? 'co:' : 'c:') + c.id, svg: p.svg(`${c.x - 50} ${c.y - 70} 100 84`), x: c.x - 50, y: c.y - 70, w: 100, h: 84, z: c.y, cls: open ? 'hidden' : '' });
    }
    circles.push({ x: c.x, y: c.y - 10, r: 24 });
  }
  for (const s of SIGNS) {
    const p = new Pic();
    signTD(p, s.x, s.y, 1.2);
    objs.push({ id: 'sg', svg: p.svg(`${s.x - 40} ${s.y - 70} 80 80`), x: s.x - 40, y: s.y - 70, w: 80, h: 80, z: s.y });
    circles.push({ x: s.x, y: s.y - 6, r: 12 });
  }
  // ---- thorn barrier
  {
    const p = new Pic();
    const { x, y, w, h } = BARRIER;
    for (let k = 0; k < 4; k++) {
      let d = `M${x},${y + h * (0.2 + k * 0.2)}`;
      for (let i = 1; i <= 10; i++) d += ` Q${x + (i - 0.5) * w / 10},${y + h * (k % 2 ? 0 : 1) * 0.9 + (k * 6)} ${x + i * w / 10},${y + h * (0.2 + k * 0.2)}`;
      p.add(`<path d="${d}" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#5e1e6a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#ff6ae8" stroke-width="1.6" fill="none" stroke-dasharray="3 10"/>`);
    }
    for (let i = 0; i < 26; i++) { const tx = x + rand() * w, ty = y + rand() * h; p.add(`<path d="M${f(tx - 3)},${f(ty)} L${f(tx)},${f(ty - 14)} L${f(tx + 3)},${f(ty)}Z" fill="#1a0a20" stroke="#ff6ae8" stroke-width=".8"/>`); }
    p.add(`<circle cx="${x + w / 2}" cy="${y + h / 2}" r="16" fill="${p.rad(['#ffd0ff', '#b030e0', '#2a0838'])}" stroke="${OL}" stroke-width="2" filter="${p.glow(3)}"/>`);
    p.add(sparkle(x + w / 2 + 18, y, 8, '#ff9af0'));
    objs.push({ id: 'barrier', svg: p.svg(`${x - 10} ${y - 30} ${w + 20} ${h + 50}`), x: x - 10, y: y - 30, w: w + 20, h: h + 50, z: y + h });
  }
  return { ground, objs, circles, rects };
}

function grass2(p: Pic, rand: () => number) {
  let d = '';
  for (let i = 0; i < 2600; i++) { const x = rand() * MW, y = rand() * MH, s = 3 + rand() * 4; d += `M${f(x)},${f(y)} l${f(-s * 0.4)},${f(-s)} M${f(x)},${f(y)} l${f(s * 0.5)},${f(-s * 0.9)} `; }
  p.add(`<path d="${d}" stroke="#3e8a30" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>`);
}

function smoothRiver(): string {
  // closed outline from the centre line offset to both sides, smoothed with quadratic joins
  const left: Pt[] = [], right: Pt[] = [];
  for (let i = 0; i < RIVER.length; i++) {
    const [x, y] = RIVER[i];
    const [ax, ay] = RIVER[Math.max(0, i - 1)], [bx, by] = RIVER[Math.min(RIVER.length - 1, i + 1)];
    const tx = bx - ax, ty = by - ay, l = Math.hypot(tx, ty) || 1, nx = -ty / l, ny = tx / l;
    left.push([x + nx * RIVER_HALF, y + ny * RIVER_HALF]);
    right.push([x - nx * RIVER_HALF, y - ny * RIVER_HALF]);
  }
  const sm = (pts: Pt[]) => {
    let d = `${f(pts[0][0])},${f(pts[0][1])}`;
    for (let i = 1; i < pts.length - 1; i++) d += ` Q${f(pts[i][0])},${f(pts[i][1])} ${f((pts[i][0] + pts[i + 1][0]) / 2)},${f((pts[i][1] + pts[i + 1][1]) / 2)}`;
    d += ` L${f(pts[pts.length - 1][0])},${f(pts[pts.length - 1][1])}`;
    return d;
  };
  return `M${sm(left)} L${sm(right.reverse()).replace(/^/, '')}Z`;
}

function openChest(p: Pic, x: number, y: number) {
  const k = 1.2;
  p.add(`<ellipse cx="${x + 4}" cy="${y + 3}" rx="${24 * k}" ry="${6 * k}" fill="#000" opacity=".3"/>`);
  p.shape(`M${x - 20 * k},${y} v${-16 * k} h${40 * k} v${16 * k}Z`, p.lin(['#b06a30', '#5a2a08']), { ol: 2 });
  p.add(`<path d="M${x - 18 * k},${y - 16 * k} h${36 * k} v${-4 * k} h${-36 * k}Z" fill="#1a0a04"/>`);
  p.shape(`M${x - 22 * k},${y - 18 * k} L${x - 20 * k},${y - 42 * k} L${x + 20 * k},${y - 42 * k} L${x + 22 * k},${y - 18 * k}Z`, p.lin(['#8a4a1a', '#d88a4a']), { ol: 2 });
  p.add(`<path d="M${x - 21 * k},${y - 30 * k} h${42 * k}" stroke="#e8b848" stroke-width="${3 * k}"/>`);
}
