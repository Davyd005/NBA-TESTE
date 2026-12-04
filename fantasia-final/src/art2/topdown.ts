// Mundo aberto com câmera de cima (3/4 alto). Peças reutilizáveis + duas cenas de exemplo.
import { OL, Pic, mix, sparkle, smooth, Pt } from './kit';

const f = (n: number) => n.toFixed(1);
export function rng(seed: number) { let r = seed; return () => { r = (r * 9301 + 49297) % 233280; return r / 233280; }; }

// ---------------------------------------------------------------- terrain
export function grass(p: Pic, rand: () => number, w = 1600, h = 900, base = ['#8ccf5e', '#6cb84a', '#5aa63e'], k = 1) {
  p.add(`<rect width="${w}" height="${h}" fill="${p.lin(base)}"/>`);
  for (let i = 0; i < 60; i++) p.add(`<ellipse cx="${f(rand() * w)}" cy="${f(rand() * h)}" rx="${f(60 + rand() * 120)}" ry="${f(40 + rand() * 80)}" fill="${rand() > 0.5 ? '#a8e070' : '#3e8a30'}" opacity="${f(0.15 + rand() * 0.15)}" filter="${p.blur(16)}"/>`);
  let d = '';
  for (let i = 0; i < 900 * k; i++) { const x = rand() * w, y = rand() * h, s = (3 + rand() * 4) * k; d += `M${f(x)},${f(y)} l${f(-s * 0.4)},${f(-s)} M${f(x)},${f(y)} l${f(s * 0.1)},${f(-s * 1.2)} M${f(x)},${f(y)} l${f(s * 0.5)},${f(-s * 0.9)} `; }
  p.add(`<path d="${d}" stroke="#3e8a30" stroke-width="${1.4 * k}" stroke-linecap="round" opacity=".55"/>`);
  let d2 = '';
  for (let i = 0; i < 300 * k; i++) { const x = rand() * w, y = rand() * h, s = (3 + rand() * 3) * k; d2 += `M${f(x)},${f(y)} l${f(s * 0.1)},${f(-s * 1.1)} `; }
  p.add(`<path d="${d2}" stroke="#c8f08a" stroke-width="${1.2 * k}" stroke-linecap="round" opacity=".6"/>`);
}

export function path(p: Pic, pts: Pt[], w: number, rand: () => number) {
  const d = smooth(pts);
  p.add(`<path d="${d}" stroke="#6a8a3a" stroke-width="${w + 14}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>`);
  p.add(`<path d="${d}" stroke="#8a6a3e" stroke-width="${w + 5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  p.add(`<path d="${d}" stroke="#d8b47a" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  p.add(`<path d="${d}" stroke="#ecd09a" stroke-width="${w * 0.45}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".6" filter="${p.blur(4)}"/>`);
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 10; k++) {
    const t = rand(), x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t + (rand() - 0.5) * w * 0.7, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t + (rand() - 0.5) * w * 0.7;
    p.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(1.5 + rand() * 3)}" ry="${f(1 + rand() * 2)}" fill="${rand() > 0.5 ? '#9a7a4e' : '#f4e0b4'}"/>`);
  }
}

export function water(p: Pic, d: string, rand: () => number, box: [number, number, number, number], sea = false) {
  p.add(`<path d="${d}" fill="none" stroke="#e8d8a8" stroke-width="16" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${OL}" stroke-width="4"/>`);
  p.add(`<path d="${d}" fill="${p.lin(sea ? ['#5ad0f0', '#2a90d0', '#1a5aa0'] : ['#7ad8ff', '#3aa0e0', '#2a78c0'], 0, 0, 0.3, 1)}"/>`);
  const cl = p.clip(d);
  p.add(`<g clip-path="${cl}"><path d="${d}" fill="none" stroke="#bff0ff" stroke-width="14" opacity=".55" filter="${p.blur(4)}"/>`);
  const [x0, y0, w, h] = box;
  for (let i = 0; i < (sea ? 90 : 40); i++) { const x = x0 + rand() * w, y = y0 + rand() * h, s = 8 + rand() * 14; p.add(`<path d="M${f(x)},${f(y)} q${f(s / 2)},-4 ${f(s)},0 q${f(s / 2)},4 ${f(s)},0" stroke="#fff" stroke-width="1.8" fill="none" opacity="${f(0.35 + rand() * 0.4)}"/>`); }
  for (let i = 0; i < 12; i++) p.add(sparkle(x0 + rand() * w, y0 + rand() * h, 3 + rand() * 4, '#fff'));
  p.add('</g>');
}

/** Árvore vista de cima: sombra, pontinha do tronco e copa em bolhas. */
export function tdTree(p: Pic, x: number, y: number, r: number, rand: () => number, tone = 0) {
  const c = { d: mix('#1e5a24', tone), m: mix('#3a8e34', tone), l: mix('#7ccc58', tone), h: mix('#c4f08a', tone) };
  p.add(`<ellipse cx="${f(x + r * 0.35)}" cy="${f(y + r * 0.55)}" rx="${f(r * 1.05)}" ry="${f(r * 0.55)}" fill="#163a10" opacity=".4" filter="${p.blur(r * 0.12)}"/>`);
  p.add(`<path d="M${f(x - r * 0.16)},${f(y + r * 0.1)} L${f(x - r * 0.18)},${f(y + r * 0.62)} Q${f(x)},${f(y + r * 0.72)} ${f(x + r * 0.18)},${f(y + r * 0.62)} L${f(x + r * 0.16)},${f(y + r * 0.1)}Z" fill="${p.lin(['#a8784a', '#5a3a1e'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2"/>`);
  const bl: number[][] = [[0, -0.35, 0.62]];
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + rand() * 0.5; bl.push([Math.cos(a) * 0.48, -0.35 + Math.sin(a) * 0.36, 0.42 + rand() * 0.14]); }
  bl.sort((a, b) => a[1] - b[1]);
  for (const [dx, dy, rr] of bl) p.add(`<circle cx="${f(x + dx * r)}" cy="${f(y + dy * r)}" r="${f(rr * r + 2.5)}" fill="${OL}"/>`);
  for (const [dx, dy, rr] of bl) {
    const cx = x + dx * r, cy = y + dy * r, R = rr * r;
    p.add(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" fill="${c.m}"/><circle cx="${f(cx + R * 0.25)}" cy="${f(cy + R * 0.3)}" r="${f(R * 0.72)}" fill="${c.d}" opacity=".55"/><circle cx="${f(cx - R * 0.28)}" cy="${f(cy - R * 0.3)}" r="${f(R * 0.42)}" fill="${c.l}" opacity=".75"/>`);
    p.add(`<path d="M${f(cx - R * 0.55)},${f(cy - R * 0.2)} q${f(R * 0.1)},${f(-R * 0.4)} ${f(R * 0.45)},${f(-R * 0.45)}" stroke="${c.h}" stroke-width="${f(Math.max(1.5, R * 0.08))}" fill="none" stroke-linecap="round" opacity=".85"/>`);
  }
}

export function palm(p: Pic, x: number, y: number, r: number) {
  p.add(`<ellipse cx="${f(x + r * 0.5)}" cy="${f(y + r * 0.2)}" rx="${f(r)}" ry="${f(r * 0.4)}" fill="#6a5a30" opacity=".35" filter="${p.blur(3)}"/>`);
  p.add(`<path d="M${f(x - 5)},${f(y)} Q${f(x - r * 0.2)},${f(y - r * 0.6)} ${f(x + r * 0.1)},${f(y - r * 1.1)} L${f(x + r * 0.1 + 8)},${f(y - r * 1.08)} Q${f(x - r * 0.1 + 6)},${f(y - r * 0.6)} ${f(x + 6)},${f(y)}Z" fill="${p.lin(['#c8a06a', '#7a5a30'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2"/>`);
  for (let k = 0; k < 5; k++) p.add(`<path d="M${f(x - 6 + k)},${f(y - k * r * 0.2)} l10,-3" stroke="#5a3a1a" stroke-width="1.2"/>`);
  const cx = x + r * 0.15, cy = y - r * 1.12;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2, ex = cx + Math.cos(a) * r * 0.85, ey = cy + Math.sin(a) * r * 0.6;
    p.add(`<path d="M${f(cx)},${f(cy)} Q${f((cx + ex) / 2 - Math.sin(a) * r * 0.25)},${f((cy + ey) / 2 + Math.cos(a) * r * 0.15 - 8)} ${f(ex)},${f(ey + 6)} Q${f((cx + ex) / 2 + Math.sin(a) * r * 0.1)},${f((cy + ey) / 2 - Math.cos(a) * r * 0.05)} ${f(cx)},${f(cy)}Z" fill="${p.lin(['#9ae070', '#3a9a3a', '#1e5a22'])}" stroke="${OL}" stroke-width="1.8"/>`);
  }
  p.add(`<circle cx="${f(cx - 3)}" cy="${f(cy + 4)}" r="4" fill="#7a5a2a" stroke="${OL}" stroke-width="1"/><circle cx="${f(cx + 5)}" cy="${f(cy + 5)}" r="4" fill="#7a5a2a" stroke="${OL}" stroke-width="1"/>`);
}

export function bush(p: Pic, x: number, y: number, r: number, berries = false) {
  p.add(`<ellipse cx="${f(x + r * 0.3)}" cy="${f(y + r * 0.45)}" rx="${f(r * 1.1)}" ry="${f(r * 0.45)}" fill="#163a10" opacity=".35" filter="${p.blur(2)}"/>`);
  for (const [dx, dy, rr] of [[-0.5, 0, 0.6], [0.5, 0, 0.6], [0, -0.3, 0.7]]) p.add(`<circle cx="${f(x + dx * r)}" cy="${f(y + dy * r)}" r="${f(rr * r + 2)}" fill="${OL}"/>`);
  for (const [dx, dy, rr] of [[-0.5, 0, 0.6], [0.5, 0, 0.6], [0, -0.3, 0.7]]) p.add(`<circle cx="${f(x + dx * r)}" cy="${f(y + dy * r)}" r="${f(rr * r)}" fill="#3a8e34"/><circle cx="${f(x + dx * r - rr * r * 0.3)}" cy="${f(y + dy * r - rr * r * 0.3)}" r="${f(rr * r * 0.45)}" fill="#7ccc58" opacity=".7"/>`);
  if (berries) for (const [dx, dy] of [[-0.4, -0.1], [0.2, -0.4], [0.5, 0.1]]) p.add(`<circle cx="${f(x + dx * r)}" cy="${f(y + dy * r)}" r="${f(r * 0.12)}" fill="#e02a3a" stroke="${OL}" stroke-width=".8"/>`);
}

export function rock(p: Pic, x: number, y: number, r: number) {
  p.add(`<ellipse cx="${f(x + r * 0.3)}" cy="${f(y + r * 0.35)}" rx="${f(r)}" ry="${f(r * 0.4)}" fill="#000" opacity=".25" filter="${p.blur(2)}"/>`);
  p.shape(`M${f(x - r)},${f(y + r * 0.2)} C${f(x - r * 1.1)},${f(y - r * 0.6)} ${f(x - r * 0.2)},${f(y - r * 0.9)} ${f(x + r * 0.3)},${f(y - r * 0.8)} C${f(x + r)},${f(y - r * 0.6)} ${f(x + r * 1.1)},${f(y)} ${f(x + r * 0.9)},${f(y + r * 0.3)} C${f(x + r * 0.3)},${f(y + r * 0.5)} ${f(x - r * 0.5)},${f(y + r * 0.5)} ${f(x - r)},${f(y + r * 0.2)}Z`, p.lin(['#e0dad0', '#a49e94', '#6a645a']), { ol: 2, hiD: `M${f(x - r * 0.8)},${f(y - r * 0.2)} C${f(x - r * 0.6)},${f(y - r * 0.7)} ${f(x)},${f(y - r * 0.8)} ${f(x + r * 0.3)},${f(y - r * 0.7)} L${f(x - r * 0.2)},${f(y - r * 0.4)}Z`, hi: 'rgba(255,255,255,.45)' });
}

export function flowers(p: Pic, x: number, y: number, n: number, rand: () => number, s = 1) {
  const fl = ['#ffffff', '#ffe56a', '#ff8ab0', '#b8a8ff'];
  for (let i = 0; i < n; i++) {
    const fx = x + (rand() - 0.5) * 60 * s, fy = y + (rand() - 0.5) * 34 * s, c = fl[Math.floor(rand() * 4)], rr = 3 * s;
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; p.add(`<circle cx="${f(fx + Math.cos(a) * rr)}" cy="${f(fy + Math.sin(a) * rr)}" r="${f(rr * 0.7)}" fill="${c}" stroke="${OL}" stroke-width=".5"/>`); }
    p.add(`<circle cx="${f(fx)}" cy="${f(fy)}" r="${f(rr * 0.45)}" fill="#ffb02e"/>`);
  }
}

/** Casa vista de cima (3/4): telhado grande inclinado + parede da frente com porta e janelas. */
export function house(p: Pic, x: number, y: number, w: number, o: { roof: string[]; wall: string[]; old?: boolean; chimney?: boolean; sign?: string; k?: number }) {
  const k = o.k ?? 1, wh = 62 * k, rh = w * 0.55, ov = 14 * k;
  p.add(`<ellipse cx="${f(x + w * 0.62)}" cy="${f(y + 8)}" rx="${f(w * 0.62)}" ry="${f(16 * k)}" fill="#163a10" opacity=".4" filter="${p.blur(4)}"/>`);
  // front wall (planks)
  p.shape(`M${x},${y} L${x},${y - wh} L${x + w},${y - wh} L${x + w},${y}Z`, p.lin(o.wall, 0, 0, 1, 0), { ol: 2.6 });
  for (let i = 1; i < 5; i++) p.add(`<path d="M${x + 2},${f(y - wh * i / 5)} h${w - 4}" stroke="${mix(o.wall[2], -0.2)}" stroke-width="1.4" opacity=".7"/>`);
  if (o.old) p.add(`<path d="M${x + w * 0.12},${y - wh * 0.3} l14,2 M${x + w * 0.8},${y - wh * 0.7} l-8,10" stroke="${mix(o.wall[2], -0.3)}" stroke-width="2"/><rect x="${x + w * 0.62}" y="${y - wh * 0.45}" width="${16 * k}" height="${10 * k}" fill="${mix(o.wall[0], 0.1)}" stroke="${OL}" stroke-width="1.2" transform="rotate(-8 ${x + w * 0.62} ${y - wh * 0.45})"/>`);
  // door
  const dx = x + w * 0.42, dw = 26 * k, dh = 44 * k;
  p.shape(`M${dx},${y} L${dx},${y - dh + 8 * k} Q${dx + dw / 2},${y - dh - 4 * k} ${dx + dw},${y - dh + 8 * k} L${dx + dw},${y}Z`, p.lin(['#8a5a30', '#4a2a12'], 0, 0, 1, 0), { ol: 2.2 });
  p.add(`<circle cx="${dx + dw * 0.78}" cy="${y - dh * 0.45}" r="${2.4 * k}" fill="#e8b848" stroke="${OL}" stroke-width=".8"/><rect x="${dx - 6 * k}" y="${y - 2}" width="${dw + 12 * k}" height="${7 * k}" fill="#a49e94" stroke="${OL}" stroke-width="1.6"/>`);
  // windows with warm light
  for (const wx of [x + w * 0.14, x + w * 0.72]) {
    p.add(`<rect x="${wx}" y="${y - wh * 0.78}" width="${24 * k}" height="${22 * k}" rx="2" fill="${p.lin(['#fff2b0', '#ffb84a'])}" stroke="${OL}" stroke-width="2"/><path d="M${wx + 12 * k},${y - wh * 0.78} v${22 * k} M${wx},${y - wh * 0.78 + 11 * k} h${24 * k}" stroke="#5a3a1e" stroke-width="2"/><rect x="${wx - 3}" y="${y - wh * 0.78 + 22 * k}" width="${24 * k + 6}" height="${4 * k}" fill="#7a4e22" stroke="${OL}" stroke-width="1.2"/>`);
    p.add(`<circle cx="${wx + 6 * k}" cy="${y - wh * 0.78 + 26 * k}" r="${3 * k}" fill="#ff7aa8"/><circle cx="${wx + 16 * k}" cy="${y - wh * 0.78 + 26 * k}" r="${3 * k}" fill="#ffe56a"/>`);
  }
  // roof (big plane seen from above)
  const ry0 = y - wh, rx0 = x - ov, rx1 = x + w + ov;
  const roof = `M${rx0},${ry0 + 6 * k} L${rx0 + 10 * k},${ry0 - rh} L${rx1 - 10 * k},${ry0 - rh} L${rx1},${ry0 + 6 * k}Z`;
  p.shape(roof, p.lin(o.roof), { ol: 3 });
  const cl = p.clip(roof);
  p.add(`<g clip-path="${cl}">`);
  const rows = Math.round(rh / (13 * k));
  for (let i = 0; i < rows; i++) {
    const yy = ry0 + 6 * k - (i + 1) * (rh / rows);
    p.add(`<path d="M${rx0},${f(yy)} H${rx1}" stroke="${mix(o.roof[2], -0.25)}" stroke-width="1.6"/>`);
    for (let j = 0; j < w / (18 * k) + 2; j++) { const xx = rx0 + j * 18 * k + (i % 2) * 9 * k; p.add(`<path d="M${f(xx)},${f(yy)} q${f(-1 * k)},${f(rh / rows * 0.6)} 0,${f(rh / rows)}" stroke="${mix(o.roof[2], -0.2)}" stroke-width="1" fill="none" opacity=".7"/>`); }
  }
  if (o.old) { p.add(`<path d="M${rx0 + w * 0.25},${ry0 - rh * 0.5} l${30 * k},0 l0,${18 * k} l-${30 * k},0Z" fill="${mix(o.roof[1], 0.18)}" stroke="${OL}" stroke-width="1.4"/>`); p.add(`<ellipse cx="${rx0 + w * 0.8}" cy="${ry0 - rh * 0.2}" rx="${22 * k}" ry="${8 * k}" fill="#5a9a3a" opacity=".7"/>`); }
  p.add(`<rect x="${rx0}" y="${ry0 - rh}" width="${rx1 - rx0}" height="${rh * 0.25}" fill="#fff" opacity=".12"/>`);
  p.add('</g>');
  p.add(`<path d="M${rx0 + 10 * k},${ry0 - rh} L${rx1 - 10 * k},${ry0 - rh}" stroke="${mix(o.roof[0], 0.2)}" stroke-width="${6 * k}" stroke-linecap="round"/><path d="M${rx0 + 10 * k},${ry0 - rh} L${rx1 - 10 * k},${ry0 - rh}" stroke="${OL}" stroke-width="1.6" transform="translate(0 ${3 * k})"/>`);
  if (o.chimney) {
    const cx = x + w * 0.75, cy = ry0 - rh * 0.65;
    p.shape(`M${cx},${cy} v-${30 * k} h${20 * k} v${30 * k}Z`, p.lin(['#c87a5a', '#8a4a32'], 0, 0, 1, 0), { ol: 2 });
    p.add(`<rect x="${cx - 3 * k}" y="${cy - 34 * k}" width="${26 * k}" height="${7 * k}" fill="#6a3a22" stroke="${OL}" stroke-width="1.6"/>`);
    for (let i = 0; i < 4; i++) p.add(`<circle cx="${cx + 10 * k + i * 9 * k}" cy="${cy - 46 * k - i * 16 * k}" r="${(8 + i * 3) * k}" fill="#f4f4f4" opacity="${0.7 - i * 0.14}"/>`);
  }
  if (o.sign) p.add(`<rect x="${x + w * 0.6}" y="${y - wh - 4}" width="${w * 0.34}" height="${18 * k}" rx="3" fill="#f4e0b4" stroke="${OL}" stroke-width="1.6"/><text x="${x + w * 0.77}" y="${y - wh + 10 * k}" font-family="Lilita" font-size="${13 * k}" text-anchor="middle" fill="#5a2a08">${o.sign}</text>`);
}

export function fence(p: Pic, pts: Pt[], k = 1) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / (24 * k)));
    p.add(`<path d="M${x0},${y0 - 14 * k} L${x1},${y1 - 14 * k} M${x0},${y0 - 6 * k} L${x1},${y1 - 6 * k}" stroke="${OL}" stroke-width="${6 * k}"/><path d="M${x0},${y0 - 14 * k} L${x1},${y1 - 14 * k} M${x0},${y0 - 6 * k} L${x1},${y1 - 6 * k}" stroke="#c8925a" stroke-width="${3 * k}"/>`);
    for (let j = 0; j <= n; j++) { const x = x0 + (x1 - x0) * j / n, y = y0 + (y1 - y0) * j / n; p.add(`<path d="M${f(x - 3 * k)},${f(y + 2)} v${-20 * k} l${3 * k},${-4 * k} l${3 * k},${4 * k} v${20 * k}Z" fill="${p.lin(['#e0b070', '#8a5a2e'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="1.4"/>`); }
  }
}

/** Planalto elevado: topo de grama + face de pedra virada para a câmera. */
export function cliff(p: Pic, top: Pt[], face: number, rand: () => number) {
  const d = smooth(top, true);
  // face: copy of top shifted down, drawn under
  p.add(`<path d="${d}" fill="${p.lin(['#9a8c78', '#6a5c4a', '#3e342a'])}" stroke="${OL}" stroke-width="3" transform="translate(0 ${face})"/>`);
  for (let i = 0; i < 40; i++) { const [x, y] = top[Math.floor(rand() * top.length)]; p.add(`<path d="M${f(x + (rand() - 0.5) * 40)},${f(y + face * 0.3 + rand() * face * 0.5)} l${f(10 + rand() * 20)},${f(rand() * 4)}" stroke="#3e342a" stroke-width="1.6" opacity=".6"/>`); }
  p.add(`<path d="${d}" fill="${p.lin(['#a6e070', '#7cc456', '#5aa63e'])}" stroke="${OL}" stroke-width="3"/>`);
  p.add(`<path d="${d}" fill="none" stroke="#c8f08a" stroke-width="5" opacity=".5" transform="translate(-2 -3)"/>`);
}

export function chestTD(p: Pic, x: number, y: number, k = 1) {
  p.add(`<circle cx="${x}" cy="${y - 10 * k}" r="${36 * k}" fill="${p.rad(['#fff6b0@0.5', '#fff6b0@0'], 0.5, 0.5, 0.5)}"/>`);
  p.add(`<ellipse cx="${x + 4}" cy="${y + 3}" rx="${24 * k}" ry="${6 * k}" fill="#000" opacity=".3" filter="${p.blur(2)}"/>`);
  p.shape(`M${x - 20 * k},${y} v${-16 * k} h${40 * k} v${16 * k}Z`, p.lin(['#b06a30', '#5a2a08']), { ol: 2 });
  p.shape(`M${x - 22 * k},${y - 16 * k} L${x - 18 * k},${y - 32 * k} L${x + 18 * k},${y - 32 * k} L${x + 22 * k},${y - 16 * k}Z`, p.lin(['#d88a4a', '#8a4a1a']), { ol: 2 });
  p.add(`<path d="M${x - 22 * k},${y - 16 * k} h${44 * k}" stroke="#e8b848" stroke-width="${3.5 * k}"/><rect x="${x - 4 * k}" y="${y - 20 * k}" width="${8 * k}" height="${10 * k}" fill="#e8b848" stroke="${OL}" stroke-width="1.2"/>`);
  p.add(sparkle(x + 16 * k, y - 36 * k, 6 * k, '#fff'));
}

export function signTD(p: Pic, x: number, y: number, k = 1) {
  p.add(`<ellipse cx="${x + 3}" cy="${y + 2}" rx="${14 * k}" ry="${4 * k}" fill="#000" opacity=".3"/><rect x="${x - 3 * k}" y="${y - 36 * k}" width="${6 * k}" height="${38 * k}" fill="#8a5a2e" stroke="${OL}" stroke-width="1.6"/>`);
  p.shape(`M${x - 24 * k},${y - 46 * k} h${48 * k} v${18 * k} h-${48 * k}Z`, p.lin(['#e0b070', '#a8743e']), { ol: 2 });
  p.add(`<path d="M${x - 16 * k},${y - 40 * k} h${30 * k} M${x - 16 * k},${y - 34 * k} h${22 * k}" stroke="#5a3a1a" stroke-width="1.6"/>`);
}

export function bridgeTD(p: Pic, x: number, y: number, len: number, wid: number) {
  p.add(`<rect x="${x - 4}" y="${y + wid / 2 + 2}" width="${len + 8}" height="10" fill="#000" opacity=".25" filter="${p.blur(3)}"/>`);
  for (let i = 0; i < len / 14; i++) p.add(`<rect x="${x + i * 14}" y="${y - wid / 2}" width="13" height="${wid}" fill="${['#d8a468', '#c8925a', '#b8824c'][i % 3]}" stroke="#5a3818" stroke-width="1.4"/>`);
  for (const yy of [y - wid / 2 - 4, y + wid / 2 + 2]) { p.add(`<rect x="${x - 4}" y="${yy - 3}" width="${len + 8}" height="8" rx="3" fill="#a8743e" stroke="${OL}" stroke-width="2"/>`); for (let i = 0; i <= 4; i++) p.add(`<rect x="${x - 6 + i * (len + 4) / 4}" y="${yy - 6}" width="10" height="13" rx="2" fill="#7a4e22" stroke="${OL}" stroke-width="1.6"/>`); }
}

export function villager(p: Pic, x: number, y: number, k: number, shirt: string, hat: string, skin = '#e8b48a') {
  p.add(`<ellipse cx="${x}" cy="${y}" rx="${12 * k}" ry="${4 * k}" fill="#000" opacity=".3"/>`);
  p.shape(`M${x - 10 * k},${y - 2} L${x - 8 * k},${y - 24 * k} Q${x},${y - 30 * k} ${x + 8 * k},${y - 24 * k} L${x + 10 * k},${y - 2}Z`, p.lin([mix(shirt, 0.2), shirt, mix(shirt, -0.3)], 0, 0, 1, 0), { ol: 1.8 });
  p.add(`<circle cx="${x}" cy="${y - 34 * k}" r="${10 * k}" fill="${p.rad(['#fff0e0', skin, mix(skin, -0.25)], 0.4, 0.35, 0.8)}" stroke="${OL}" stroke-width="1.8"/>`);
  p.add(`<circle cx="${x - 3.5 * k}" cy="${y - 34 * k}" r="${1.4 * k}" fill="${OL}"/><circle cx="${x + 3.5 * k}" cy="${y - 34 * k}" r="${1.4 * k}" fill="${OL}"/>`);
  p.add(`<path d="M${x - 14 * k},${y - 40 * k} Q${x},${y - 46 * k} ${x + 14 * k},${y - 40 * k} Q${x},${y - 60 * k} ${x - 14 * k},${y - 40 * k}Z" fill="${hat}" stroke="${OL}" stroke-width="1.6"/>`);
}

// =============================================================================
/** MODELO A — câmera de cima próxima: floresta em volta da casa velha. */
export function sceneForestTD(): string {
  const p = new Pic();
  const rand = rng(501);
  grass(p, rand);
  // pond
  water(p, 'M120,720 C80,680 140,620 230,630 C330,640 360,700 330,760 C300,810 180,820 140,790 C110,770 130,750 120,720Z', rand, [80, 600, 300, 240]);
  for (const [x, y] of [[170, 700], [260, 740], [220, 680]]) p.add(`<path d="M${x},${y} m-12,0 a12,8 0 1 0 24,0 a12,8 0 1 0 -24,0 M${x},${y} l10,-6" fill="#5ab040" stroke="${OL}" stroke-width="1.4"/><circle cx="${x + 4}" cy="${y - 2}" r="3" fill="#ff8ab0"/>`);
  // cliff plateau (top-right) with cave
  cliff(p, [[1060, -20], [1620, -20], [1620, 300], [1460, 318], [1300, 300], [1160, 250], [1080, 150]], 70, rand);
  p.add(`<path d="M1330,382 L1330,330 C1330,296 1400,296 1400,330 L1400,382Z" fill="#0a0806" stroke="${OL}" stroke-width="3"/><path d="M1322,334 C1326,288 1404,288 1408,334" stroke="#8a7c68" stroke-width="10" fill="none"/><path d="M1322,334 C1326,288 1404,288 1408,334" stroke="${OL}" stroke-width="2" fill="none"/>`);
  p.add(`<g opacity=".8"><ellipse cx="1365" cy="350" rx="4" ry="2.4" fill="#ffe14a"/><ellipse cx="1377" cy="350" rx="4" ry="2.4" fill="#ffe14a"/></g>`);
  for (const [x, y, r] of [[1200, 60, 52], [1320, 110, 60], [1480, 70, 58], [1560, 200, 50], [1260, 220, 44]]) tdTree(p, x, y, r, rand, 0.04);
  // river + bridge
  const riv = 'M900,-20 C880,120 860,220 930,330 C990,420 1010,470 960,560 C910,650 860,720 890,800 C905,850 920,880 930,920 L1030,920 C1010,860 990,800 1000,740 C1010,680 1080,600 1070,520 C1060,430 1010,360 990,300 C960,220 980,100 1000,-20Z';
  water(p, riv, rand, [840, -20, 260, 940]);
  for (const [x, y] of [[915, 260], [1048, 480], [902, 700], [1000, 880]]) rock(p, x, y, 12);
  // paths
  path(p, [[330, 380], [360, 450], [470, 500], [700, 520], [930, 520], [1120, 520], [1300, 470], [1365, 390]], 52, rand);
  path(p, [[1120, 520], [1360, 600], [1620, 640]], 46, rand);
  bridgeTD(p, 926, 520, 160, 54);
  // house yard + garden + fence
  p.add(`<ellipse cx="300" cy="380" rx="230" ry="70" fill="#b8a870" opacity=".35" filter="${p.blur(10)}"/>`);
  for (let r = 0; r < 4; r++) { p.add(`<path d="M520,${300 + r * 22} h120" stroke="#7a5430" stroke-width="12" stroke-linecap="round"/><path d="M520,${297 + r * 22} h120" stroke="#9a7048" stroke-width="5" stroke-linecap="round"/>`); for (let c = 0; c < 6; c++) p.add(`<path d="M${528 + c * 20},${296 + r * 22} l-4,-8 M${528 + c * 20},${296 + r * 22} l4,-9" stroke="#5ab040" stroke-width="3" stroke-linecap="round"/>`); }
  house(p, 180, 370, 300, { roof: ['#c87a4a', '#8a4a2a', '#5a2a18'], wall: ['#c8925a', '#9a6a3e', '#6a4424'], old: true, chimney: true, sign: 'CASA', k: 1.05 });
  fence(p, [[100, 420], [100, 250], [140, 210]]);
  fence(p, [[490, 420], [660, 420], [660, 280]]);
  p.add(`<rect x="300" y="398" width="8" height="30" fill="#7a4e22" stroke="${OL}" stroke-width="1.4"/><rect x="290" y="390" width="28" height="16" rx="6" fill="#c02a2a" stroke="${OL}" stroke-width="1.6"/>`);
  // trees around (forest border)
  for (const [x, y, r] of [[60, 90, 70], [210, 60, 64], [380, 40, 70], [560, 70, 66], [720, 50, 60], [830, 190, 52], [40, 330, 56], [60, 520, 54], [560, 640, 58], [700, 760, 66], [460, 830, 72], [250, 900, 64], [1180, 760, 58], [1320, 840, 66], [1480, 760, 62], [1560, 470, 56], [800, 330, 46], [1200, 380, 40]]) tdTree(p, x, y, r, rand);
  bush(p, 470, 440, 22, true); bush(p, 760, 440, 20); bush(p, 1240, 640, 22, true); bush(p, 380, 620, 24); bush(p, 1500, 560, 20);
  rock(p, 640, 600, 18); rock(p, 1430, 680, 20); rock(p, 800, 640, 12);
  flowers(p, 420, 560, 9, rand); flowers(p, 1180, 440, 8, rand); flowers(p, 280, 520, 8, rand); flowers(p, 1360, 720, 8, rand); flowers(p, 620, 220, 6, rand);
  chestTD(p, 1430, 610); signTD(p, 640, 470);
  // glowing herb
  p.add(`<circle cx="760" cy="690" r="22" fill="${p.rad(['#c8ffb0@0.6', '#c8ffb0@0'], 0.5, 0.5, 0.5)}"/><path d="M760,700 l-8,-16 M760,700 l0,-18 M760,700 l8,-16" stroke="#3aa040" stroke-width="4" stroke-linecap="round"/><circle cx="760" cy="680" r="4" fill="#ff8ae0" stroke="${OL}"/>`);
  p.add(sparkle(774, 672, 6, '#fff'));
  // dappled light + vignette
  for (let i = 0; i < 10; i++) p.add(`<ellipse cx="${f(rand() * 1600)}" cy="${f(rand() * 900)}" rx="${f(60 + rand() * 80)}" ry="${f(30 + rand() * 40)}" fill="#fff6c0" opacity=".12" filter="${p.blur(10)}"/>`);
  p.add(`<rect width="1600" height="900" fill="${p.rad(['#000@0', '#000@0', '#0a1408@0.4'], 0.5, 0.5, 0.75)}"/>`);
  return p.svg('0 0 1600 900', 'td').replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
}

// =============================================================================
/** MODELO B — câmera de cima mais alta e afastada: vila no litoral. */
export function sceneVillageTD(): string {
  const p = new Pic();
  const rand = rng(909);
  const k = 0.7;
  grass(p, rand, 1600, 900, ['#9cd468', '#7cc456', '#68b44a'], 0.75);
  // sea + beach (bottom-right diagonal)
  const shore = 'M760,920 C860,820 980,760 1100,700 C1240,630 1380,560 1460,440 C1520,350 1560,240 1640,180 L1640,920Z';
  p.add(`<path d="M600,920 C720,800 880,720 1020,650 C1170,575 1310,500 1390,380 C1450,280 1500,180 1640,110 L1640,920Z" fill="${p.lin(['#f4e2b0', '#e8d098'])}" stroke="#c8b078" stroke-width="3"/>`);
  for (let i = 0; i < 60; i++) p.add(`<circle cx="${f(800 + rand() * 800)}" cy="${f(300 + rand() * 600)}" r="${f(1 + rand() * 2)}" fill="#c8a870" opacity=".6"/>`);
  water(p, shore, rand, [760, 160, 880, 760], true);
  p.add(`<path d="M760,920 C860,820 980,760 1100,700 C1240,630 1380,560 1460,440 C1520,350 1560,240 1640,180" stroke="#fff" stroke-width="6" fill="none" opacity=".85" stroke-dasharray="40 12 8 12"/>`);
  // dock + boat
  for (let i = 0; i < 12; i++) p.add(`<rect x="${1150 + i * 14}" y="${600 + i * 12}" width="13" height="40" fill="${['#d8a468', '#c8925a'][i % 2]}" stroke="#5a3818" stroke-width="1.2" transform="rotate(-40 ${1150 + i * 14} ${600 + i * 12})"/>`);
  p.add(`<g transform="translate(1340 760) rotate(-30)"><ellipse cx="4" cy="10" rx="58" ry="14" fill="#000" opacity=".25"/><path d="M-56,0 Q0,30 56,0 L48,-14 L-48,-14Z" fill="${p.lin(['#c8584a', '#7a2a22'])}" stroke="${OL}" stroke-width="2.4"/><rect x="-40" y="-14" width="80" height="6" fill="#f4e0b4" stroke="${OL}" stroke-width="1.4"/><path d="M0,-14 v-70" stroke="${OL}" stroke-width="5"/><path d="M2,-82 L44,-22 L2,-22Z" fill="#fff8e8" stroke="${OL}" stroke-width="2"/></g>`);
  // lighthouse on rocks
  for (const [x, y, r] of [[1480, 300, 26], [1530, 330, 20], [1450, 340, 18]]) rock(p, x, y, r);
  p.add(`<ellipse cx="1500" cy="300" rx="34" ry="10" fill="#000" opacity=".3"/>`);
  p.shape('M1484,300 L1490,190 L1510,190 L1516,300Z', p.lin(['#ffffff', '#e0e0e8', '#a0a0b0'], 0, 0, 1, 0), { ol: 2.4 });
  for (const y of [210, 250]) p.add(`<path d="M${1489 - (y - 190) * 0.05},${y} h${22 + (y - 190) * 0.1} v16 h-${22 + (y - 190) * 0.1}Z" fill="#d83a3a" stroke="${OL}" stroke-width="1.4"/>`);
  p.add(`<rect x="1486" y="170" width="28" height="22" fill="#fff6b0" stroke="${OL}" stroke-width="2"/><path d="M1482,172 L1500,150 L1518,172Z" fill="#d83a3a" stroke="${OL}" stroke-width="2"/><circle cx="1500" cy="181" r="22" fill="#fff6b0" opacity=".35" filter="${p.blur(6)}"/>`);
  // forest to the north-west
  for (let i = 0; i < 26; i++) tdTree(p, rand() * 640 - 20, rand() * 240 - 20, 34 + rand() * 14, rand);
  for (let i = 0; i < 6; i++) tdTree(p, 20 + rand() * 120, 260 + rand() * 600, 32 + rand() * 10, rand);
  // roads
  path(p, [[300, 200], [380, 330], [600, 440], [800, 470], [980, 520], [1150, 600]], 34, rand);
  path(p, [[600, 440], [560, 620], [480, 900]], 30, rand);
  path(p, [[800, 470], [960, 340], [1180, 250], [1400, 260]], 28, rand);
  // plaza with fountain
  p.add(`<ellipse cx="700" cy="470" rx="150" ry="80" fill="#d8c8a8" stroke="#8a7a5a" stroke-width="3"/>`);
  for (let i = 0; i < 40; i++) { const a = rand() * Math.PI * 2, r = Math.sqrt(rand()); p.add(`<path d="M${f(700 + Math.cos(a) * r * 140)},${f(470 + Math.sin(a) * r * 72)} h12" stroke="#b8a888" stroke-width="2"/>`); }
  p.add(`<ellipse cx="700" cy="474" rx="46" ry="22" fill="#a49e94" stroke="${OL}" stroke-width="2.4"/><ellipse cx="700" cy="470" rx="38" ry="16" fill="${p.lin(['#8ad6ff', '#3aa0e0'])}" stroke="${OL}" stroke-width="1.6"/><rect x="694" y="440" width="12" height="30" fill="#c8c2b8" stroke="${OL}" stroke-width="1.6"/><path d="M700,440 q-14,-8 -18,10 M700,440 q14,-8 18,10" stroke="#bff0ff" stroke-width="3" fill="none"/><circle cx="700" cy="438" r="5" fill="#fff"/>`);
  // houses (different roofs)
  const H: [number, number, number, string[], string[], string?][] = [
    [440, 410, 150, ['#5a8ad8', '#2a5aa8', '#122a68'], ['#f4e8d0', '#d8c8a8', '#a8987a']],
    [820, 380, 170, ['#e87a4a', '#b84a2a', '#6a2210'], ['#f4e8d0', '#d8c8a8', '#a8987a'], 'LOJA'],
    [920, 560, 140, ['#7ac860', '#3a8a34', '#1a4a18'], ['#fff0d0', '#e0c8a0', '#a8906a']],
    [380, 640, 150, ['#c860c8', '#8a2a8a', '#4a0a4a'], ['#f4e8d0', '#d8c8a8', '#a8987a'], 'POUSADA'],
    [640, 700, 130, ['#e8c040', '#b88a10', '#6a4a00'], ['#f4e8d0', '#d8c8a8', '#a8987a']],
  ];
  for (const [x, y, w, roof, wall, sign] of H) house(p, x, y, w, { roof, wall, chimney: true, sign, k });
  // market stalls
  for (const [x, y, c] of [[560, 520, '#e83a3a'], [840, 520, '#3a8ae8']] as [number, number, string][]) {
    p.add(`<ellipse cx="${x + 4}" cy="${y + 4}" rx="34" ry="8" fill="#000" opacity=".25"/><rect x="${x - 28}" y="${y - 18}" width="56" height="18" fill="#c8925a" stroke="${OL}" stroke-width="1.6"/>`);
    for (let i = 0; i < 5; i++) p.add(`<circle cx="${x - 20 + i * 10}" cy="${y - 20}" r="4" fill="${['#ff7a3a', '#ffe14a', '#7ad040', '#e83a5a', '#ffb02e'][i]}" stroke="${OL}" stroke-width=".8"/>`);
    p.add(`<path d="M${x - 34},${y - 30} L${x - 28},${y - 52} L${x + 28},${y - 52} L${x + 34},${y - 30}Z" fill="${c}" stroke="${OL}" stroke-width="2"/>` + [0, 1, 2].map((i) => `<path d="M${x - 22 + i * 18},${y - 52} L${x - 24 + i * 20},${y - 30} L${x - 14 + i * 20},${y - 30} L${x - 12 + i * 18},${y - 52}Z" fill="#fff"/>`).join(''));
  }
  // palms, bushes, flowers, fences
  for (const [x, y] of [[1040, 470], [1180, 420], [1300, 380], [1000, 700], [860, 820], [1380, 300]]) palm(p, x, y, 46);
  for (const [x, y] of [[300, 480], [520, 760], [760, 620], [980, 400], [260, 820], [180, 560]]) bush(p, x, y, 16, rand() > 0.5);
  flowers(p, 640, 600, 8, rand, 0.8); flowers(p, 260, 380, 8, rand, 0.8); flowers(p, 1040, 300, 8, rand, 0.8);
  fence(p, [[250, 560], [250, 720], [300, 760]], k);
  // villagers
  villager(p, 640, 520, 0.9, '#3a8ae8', '#e8c040'); villager(p, 870, 545, 0.9, '#e86a3a', '#7a4a20', '#a8704a'); villager(p, 1120, 640, 0.9, '#7ac860', '#f4f4f4');
  p.add(`<rect width="1600" height="900" fill="${p.rad(['#000@0', '#000@0', '#08101a@0.35'], 0.5, 0.5, 0.75)}"/>`);
  return p.svg('0 0 1600 900', 'td').replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
}
