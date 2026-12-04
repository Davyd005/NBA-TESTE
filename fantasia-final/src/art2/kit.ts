// Ferramentas de desenho vetorial "estilo cartoon de jogo": contorno grosso, sombra em camadas e brilho.
export const OL = '#1c1424';

let seq = 0;
export class Pic {
  defs: string[] = [];
  out: string[] = [];
  id = `p${++seq}_`;
  n = 0;
  uid(p = 'g') { return `${this.id}${p}${this.n++}`; }
  add(s: string) { this.out.push(s); return this; }

  /** Linear gradient (top→bottom by default) */
  lin(stops: [number, string][] | string[], x1 = 0, y1 = 0, x2 = 0, y2 = 1): string {
    const id = this.uid('l');
    const st = normStops(stops);
    this.defs.push(`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st}</linearGradient>`);
    return `url(#${id})`;
  }
  rad(stops: [number, string][] | string[], cx = 0.35, cy = 0.3, r = 0.8): string {
    const id = this.uid('r');
    this.defs.push(`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${normStops(stops)}</radialGradient>`);
    return `url(#${id})`;
  }
  clip(d: string): string {
    const id = this.uid('c');
    this.defs.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`);
    return `url(#${id})`;
  }
  glow(std = 4): string {
    const id = this.uid('f');
    this.defs.push(`<filter id="${id}" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="${std}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`);
    return `url(#${id})`;
  }
  blur(std = 3): string {
    const id = this.uid('b');
    this.defs.push(`<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${std}"/></filter>`);
    return `url(#${id})`;
  }

  /** Filled shape with outline, plus optional shadow/highlight shapes clipped inside it. */
  shape(d: string, fill: string, o: { ol?: number; shade?: string; shadeD?: string; hi?: string; hiD?: string; olColor?: string } = {}) {
    const w = o.ol ?? 3.2;
    let s = `<path d="${d}" fill="${fill}" stroke="${o.olColor ?? OL}" stroke-width="${w}" stroke-linejoin="round"/>`;
    if (o.shadeD || o.hiD) {
      const c = this.clip(d);
      s += `<g clip-path="${c}">`;
      if (o.shadeD) s += `<path d="${o.shadeD}" fill="${o.shade ?? 'rgba(40,10,40,.28)'}"/>`;
      if (o.hiD) s += `<path d="${o.hiD}" fill="${o.hi ?? 'rgba(255,255,255,.35)'}"/>`;
      s += `</g>`;
      // redraw outline on top so inner shapes don't cover it
      s += `<path d="${d}" fill="none" stroke="${o.olColor ?? OL}" stroke-width="${w}" stroke-linejoin="round"/>`;
    }
    return this.add(s);
  }

  /** Tubular limb along a polyline/curve: outline, base, shadow side and highlight side. */
  limb(d: string, w: number, color: string, shade: string, light: string) {
    return this.add(
      `<path d="${d}" stroke="${OL}" stroke-width="${w + 6.5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${d}" stroke="${shade}" stroke-width="${w * 0.34}" fill="none" stroke-linecap="round" transform="translate(${(w * 0.24).toFixed(1)} 0)" opacity=".85"/>` +
      `<path d="${d}" stroke="${light}" stroke-width="${w * 0.2}" fill="none" stroke-linecap="round" transform="translate(${(-w * 0.22).toFixed(1)} ${(-w * 0.05).toFixed(1)})" opacity=".55"/>`,
    );
  }

  line(d: string, color: string, w = 2.5, extra = '') {
    return this.add(`<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`);
  }

  svg(viewBox: string, cls = '') {
    return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" class="${cls}" overflow="visible"><defs>${this.defs.join('')}</defs>${this.out.join('')}</svg>`;
  }
}

function normStops(stops: [number, string][] | string[]): string {
  const arr: [number, string][] = typeof stops[0] === 'string'
    ? (stops as string[]).map((c, i, a) => [a.length === 1 ? 0 : i / (a.length - 1), c])
    : (stops as [number, string][]);
  return arr.map(([o, c]) => {
    const m = c.match(/^(.*)@([\d.]+)$/);
    return m ? `<stop offset="${o}" stop-color="${m[1]}" stop-opacity="${m[2]}"/>` : `<stop offset="${o}" stop-color="${c}"/>`;
  }).join('');
}

export function mix(hex: string, amt: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  r = f(r); g = f(g); b = f(b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

/** Big expressive anime-style eye. */
export function eye(p: Pic, cx: number, cy: number, w: number, h: number, iris: string, o: { lash?: number; fem?: boolean; flip?: boolean } = {}) {
  const white = `M${cx - w},${cy} C${cx - w},${cy - h * 1.05} ${cx + w},${cy - h * 1.05} ${cx + w},${cy} C${cx + w},${cy + h * 0.95} ${cx - w},${cy + h * 0.95} ${cx - w},${cy}Z`;
  const c = p.clip(white);
  const ig = p.lin([mix(iris, -0.55), iris, mix(iris, 0.45)]);
  let s = `<path d="${white}" fill="#fbf8ff"/>`;
  s += `<g clip-path="${c}"><path d="M${cx - w},${cy - h} H${cx + w} V${cy - h * 0.55} Q${cx},${cy - h * 0.2} ${cx - w},${cy - h * 0.55}Z" fill="rgba(80,60,120,.18)"/>`;
  s += `<ellipse cx="${cx + w * 0.08}" cy="${cy + h * 0.08}" rx="${w * 0.66}" ry="${h * 0.8}" fill="${ig}" stroke="${mix(iris, -0.6)}" stroke-width="1.5"/>`;
  s += `<ellipse cx="${cx + w * 0.1}" cy="${cy + h * 0.12}" rx="${w * 0.3}" ry="${h * 0.42}" fill="#120a14"/>`;
  s += `<ellipse cx="${cx - w * 0.22}" cy="${cy - h * 0.3}" rx="${w * 0.24}" ry="${h * 0.22}" fill="#fff"/>`;
  s += `<circle cx="${cx + w * 0.34}" cy="${cy + h * 0.42}" r="${w * 0.11}" fill="#fff" opacity=".9"/></g>`;
  // upper lash line
  const lw = o.lash ?? 4.2;
  const tail = o.fem ? (o.flip ? -1 : 1) : 0;
  s += `<path d="M${cx - w * 1.08},${cy - h * 0.1} C${cx - w * 0.9},${cy - h * 1.12} ${cx + w * 0.9},${cy - h * 1.12} ${cx + w * 1.12},${cy - h * 0.25}${tail ? ` L${cx + w * 1.12 + tail * w * 0.45},${cy - h * 0.55}` : ''}" stroke="${OL}" stroke-width="${lw}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<path d="M${cx - w * 0.7},${cy + h * 0.86} Q${cx},${cy + h * 1.02} ${cx + w * 0.75},${cy + h * 0.8}" stroke="${OL}" stroke-width="1.6" fill="none" opacity=".7" stroke-linecap="round"/>`;
  p.add(s);
}

export function star(cx: number, cy: number, r: number, color: string, extra = ''): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${color}" ${extra}/>`;
}

export function sparkle(x: number, y: number, r: number, color: string, extra = ''): string {
  return `<path d="M${x},${y - r} Q${x + r * 0.15},${y - r * 0.15} ${x + r},${y} Q${x + r * 0.15},${y + r * 0.15} ${x},${y + r} Q${x - r * 0.15},${y + r * 0.15} ${x - r},${y} Q${x - r * 0.15},${y - r * 0.15} ${x},${y - r}Z" fill="${color}" ${extra}/>`;
}

// ---------- Curvas suaves e membros com volume ----------
export type Pt = [number, number];
/** Catmull-Rom → Bézier through points. */
export function smooth(pts: Pt[], closed = false): string {
  const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + (closed ? 'Z' : '');
}

/** Outline polygon of a tapered tube along [x,y,width] points. */
export function tubePath(pts: [number, number, number][]): { d: string; left: Pt[]; right: Pt[] } {
  const L: Pt[] = [], R: Pt[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
    const w = pts[i][2] / 2;
    L.push([pts[i][0] - dy * -w, pts[i][1] + dx * -w]);
    R.push([pts[i][0] + dy * -w, pts[i][1] - dx * -w]);
  }
  // round caps
  const s = pts[0], e = pts[pts.length - 1];
  const ring = [...L, [e[0] + (e[0] - pts[pts.length - 2][0]) * 0.12, e[1] + (e[1] - pts[pts.length - 2][1]) * 0.12] as Pt, ...R.reverse(), [s[0] - (pts[1][0] - s[0]) * 0.12, s[1] - (pts[1][1] - s[1]) * 0.12] as Pt];
  return { d: smooth(ring, true), left: L, right: R.reverse() };
}

declare module './kit' { interface Pic { tube(pts: [number, number, number][], c: { light: string; base: string; dark: string }, o?: { ol?: number; hi?: boolean }): Pic } }
Pic.prototype.tube = function (this: Pic, pts, c, o = {}) {
  const { d, left } = tubePath(pts);
  const xs = pts.map((q) => q[0]);
  const ys = pts.map((q) => q[1]);
  const w = Math.max(...pts.map((q) => q[2]));
  const minX = Math.min(...xs) - w / 2, maxX = Math.max(...xs) + w / 2;
  const id = this.uid('t');
  const vertical = Math.max(...ys) - Math.min(...ys) > maxX - minX;
  this.defs.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${vertical ? minX : 0}" y1="${vertical ? 0 : Math.min(...ys) - w / 2}" x2="${vertical ? maxX : 0}" y2="${vertical ? 0 : Math.max(...ys) + w / 2}"><stop offset="0" stop-color="${c.light}"/><stop offset=".42" stop-color="${c.base}"/><stop offset="1" stop-color="${c.dark}"/></linearGradient>`);
  this.add(`<path d="${d}" fill="url(#${id})" stroke="${OL}" stroke-width="${o.ol ?? 2.6}" stroke-linejoin="round"/>`);
  if (o.hi !== false) {
    const inset = left.map((q, i) => [q[0] + (pts[i][0] - q[0]) * 0.3, q[1] + (pts[i][1] - q[1]) * 0.3] as Pt).slice(1, -1);
    if (inset.length >= 2) this.add(`<path d="${smooth(inset)}" stroke="rgba(255,255,255,.38)" stroke-width="${Math.max(1.5, w * 0.12).toFixed(1)}" fill="none" stroke-linecap="round"/>`);
  }
  return this;
};

/** One pointed hair lock from root to tip, with gradient + gloss streak. */
export function lock(p: Pic, root: Pt, tip: Pt, width: number, bend: number, cols: string[], o: { gloss?: boolean; ol?: number } = {}) {
  const [rx, ry] = root, [tx, ty] = tip;
  const dx = tx - rx, dy = ty - ry, len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const mx = rx + dx * 0.5 + nx * bend, my = ry + dy * 0.5 + ny * bend;
  const a: Pt = [rx + nx * width / 2, ry + ny * width / 2], b: Pt = [rx - nx * width / 2, ry - ny * width / 2];
  const d = `M${a[0].toFixed(1)},${a[1].toFixed(1)} Q${(mx + nx * width * 0.45).toFixed(1)},${(my + ny * width * 0.45).toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)} Q${(mx - nx * width * 0.3).toFixed(1)},${(my - ny * width * 0.3).toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}Z`;
  const id = p.uid('h');
  p.defs.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${rx}" y1="${ry}" x2="${tx}" y2="${ty}">${cols.map((c, i) => `<stop offset="${(i / (cols.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`);
  p.add(`<path d="${d}" fill="url(#${id})" stroke="${OL}" stroke-width="${o.ol ?? 2.2}" stroke-linejoin="round"/>`);
  if (o.gloss !== false) {
    p.add(`<path d="M${(rx + dx * 0.25 + nx * width * 0.12).toFixed(1)},${(ry + dy * 0.25 + ny * width * 0.12).toFixed(1)} Q${(mx + nx * width * 0.15).toFixed(1)},${(my + ny * width * 0.15).toFixed(1)} ${(rx + dx * 0.72 + nx * bend * 0.4).toFixed(1)},${(ry + dy * 0.72 + ny * bend * 0.4).toFixed(1)}" stroke="rgba(255,255,255,.45)" stroke-width="${Math.max(1.4, width * 0.13).toFixed(1)}" fill="none" stroke-linecap="round"/>`);
  }
}
