// Monstros v3 — acabamento "profissional": gel translúcido com subsuperfície, luz de borda,
// reflexos especulares, objetos dentro do corpo, poça no chão; arbusto com folhas individuais,
// cavidade sombreada, galhos com casca, raízes e corrupção por nível.
import { OL, Pic, Pt, mix, smooth, sparkle, tubePath } from './kit';

export const MON_VB = '0 0 260 230';
const CX = 130, G = 206; // centro e linha do chão
const f = (n: number) => n.toFixed(1);
function rng(seed: number) { let r = seed; return () => { r = (r * 9301 + 49297) % 233280; return r / 233280; }; }
function lerpHex(a: string, b: string, t: number) {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const c = (s: number) => Math.round(((A >> s) & 255) + (((B >> s) & 255) - ((A >> s) & 255)) * t);
  return `#${((1 << 24) + (c(16) << 16) + (c(8) << 8) + c(0)).toString(16).slice(1)}`;
}
function ramp(cols: string[], t: number) {
  t = Math.max(0, Math.min(0.999, t)); const i = Math.floor(t * (cols.length - 1));
  return lerpHex(cols[i], cols[i + 1], t * (cols.length - 1) - i);
}

/** Olho maligno amendoado (bravo), com cavidade, íris brilhante e pupila em fenda. */
function evilEye(p: Pic, x: number, y: number, w: number, h: number, flip: boolean, c: { iris: string; glow: string; socket: string }, glow = false) {
  const s = flip ? -1 : 1;
  const d = `M${-w},${-h * 0.35} Q0,${-h * 0.8} ${w},${h * 0.28} Q${w * 0.1},${h * 1.25} ${-w},${-h * 0.35}Z`;
  p.add(`<g transform="translate(${f(x)} ${f(y)}) scale(${s} 1)">`);
  p.add(`<ellipse cx="0" cy="${h * 0.15}" rx="${w * 1.45}" ry="${h * 1.35}" fill="${c.socket}" filter="${p.blur(3)}" opacity=".75"/>`);
  if (glow) p.add(`<ellipse cx="0" cy="${h * 0.1}" rx="${w * 1.3}" ry="${h}" fill="${c.glow}" opacity=".45" filter="${p.blur(5)}"/>`);
  p.add(`<path d="${d}" fill="${p.rad(['#fffef0', c.glow, c.iris], 0.45, 0.4, 0.75)}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>`);
  const cl = p.clip(d);
  p.add(`<g clip-path="${cl}"><ellipse cx="${w * 0.12}" cy="${h * 0.2}" rx="${w * 0.17}" ry="${h * 0.75}" fill="#14080a"/><path d="M${-w},${-h * 0.35} Q0,${-h * 0.8} ${w},${h * 0.28} L${w},${-h} L${-w},${-h}Z" fill="rgba(0,0,0,.35)" transform="translate(0 ${h * 0.22})"/></g>`);
  p.add(`<path d="M${-w - 1},${-h * 0.4} Q0,${-h * 0.88} ${w + 2},${h * 0.24}" stroke="${OL}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`);
  p.add(`<circle cx="${-w * 0.25}" cy="${-h * 0.12}" r="${Math.max(1.4, w * 0.13)}" fill="#fff"/>`);
  p.add('</g>');
}

/** Boca com interior escuro, dentes e fios de gosma. */
function slimeMouth(p: Pic, x: number, y: number, w: number, h: number, teeth: number, pal: SlimePal, strands = true) {
  const d = `M${x - w},${y - h * 0.15} C${x - w * 0.5},${y + h * 0.15} ${x + w * 0.5},${y + h * 0.1} ${x + w},${y - h * 0.3} C${x + w * 0.7},${y + h * 1.1} ${x - w * 0.6},${y + h * 1.2} ${x - w},${y - h * 0.15}Z`;
  p.add(`<path d="${d}" fill="${p.lin([pal.deep, '#0a0308'])}" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`);
  const cl = p.clip(d);
  p.add(`<g clip-path="${cl}"><ellipse cx="${x}" cy="${y + h * 0.9}" rx="${w * 0.5}" ry="${h * 0.35}" fill="${mix(pal.dark, 0.1)}" opacity=".7"/>`);
  for (let i = 0; i < teeth; i++) {
    const t = (i + 0.5) / teeth, tx = x - w + t * 2 * w, ty = y - h * 0.15 + (Math.sin(t * Math.PI) * h * 0.13) - (t * h * 0.15);
    const tw = w / teeth * 0.85, th = h * (0.32 + ((i * 7) % 3) * 0.08);
    p.add(`<path d="M${f(tx - tw)},${f(ty - 2)} L${f(tx)},${f(ty + th)} L${f(tx + tw)},${f(ty - 2)}Z" fill="${p.lin(['#fffbe8', '#d8cfa8'])}" stroke="${OL}" stroke-width="1.2"/>`);
  }
  if (strands) for (const t of [0.3, 0.62, 0.8]) { const sx = x - w + t * 2 * w; p.add(`<path d="M${f(sx)},${f(y - h * 0.05)} Q${f(sx + 3)},${f(y + h * 0.5)} ${f(sx - 1)},${f(y + h * 0.95)}" stroke="${pal.light}" stroke-width="1.6" fill="none" opacity=".75"/>`); }
  p.add('</g>');
}

export type SlimePal = { body: string; light: string; dark: string; deep: string; rim: string };
export const SLIME_GREEN: SlimePal = { body: '#4cc23e', light: '#d4ffaa', dark: '#1c6a26', deep: '#08260e', rim: '#eaffb0' };
const SLIME_CORRUPT: SlimePal = { body: '#3f9a4a', light: '#c8ff9a', dark: '#163e28', deep: '#0a1410', rim: '#e0a0ff' };

export function slime3(tier: number, palIn: SlimePal = SLIME_GREEN): string {
  const p = new Pic();
  const pal = tier === 2 && palIn === SLIME_GREEN ? SLIME_CORRUPT : palIn;
  const W = [74, 92, 108][tier], H = [78, 112, 150][tier];
  const r = rng(13 + tier);
  // body silhouette
  const pts: Pt[] = tier === 0
    ? [[CX - W, G], [CX - W * 0.9, G - H * 0.3], [CX - W * 0.66, G - H * 0.72], [CX - W * 0.2, G - H], [CX + W * 0.28, G - H * 0.96], [CX + W * 0.7, G - H * 0.64], [CX + W * 0.92, G - H * 0.26], [CX + W, G], [CX, G + 4]]
    : tier === 1
      ? [[CX - W, G], [CX - W * 0.9, G - H * 0.24], [CX - W * 0.7, G - H * 0.6], [CX - W * 0.36, G - H * 0.86], [CX - W * 0.06, G - H * 0.98], [CX + W * 0.06, G - H * 1.12], [CX + W * 0.2, G - H * 0.95], [CX + W * 0.6, G - H * 0.72], [CX + W * 0.88, G - H * 0.34], [CX + W, G], [CX, G + 4]]
      : [[CX - W, G], [CX - W * 0.94, G - H * 0.2], [CX - W * 0.76, G - H * 0.52], [CX - W * 0.52, G - H * 0.8], [CX - W * 0.2, G - H * 0.97], [CX + W * 0.1, G - H], [CX + W * 0.44, G - H * 0.86], [CX + W * 0.74, G - H * 0.58], [CX + W * 0.92, G - H * 0.26], [CX + W * 1.02, G], [CX, G + 5]];
  const body = smooth(pts, true);

  // aura (corrupted)
  if (tier === 2) {
    p.add(`<ellipse cx="${CX}" cy="${G - H * 0.45}" rx="${W * 1.35}" ry="${H * 0.75}" fill="${p.rad(['#b03aff@0.35', '#6a1aa0@0.15', '#000@0'], 0.5, 0.5, 0.5)}"/>`);
    for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 8); p.add(`<circle cx="${f(CX + Math.cos(a) * W * 1.15)}" cy="${f(G - H * 0.4 + Math.sin(a) * H * 0.8)}" r="${f(3 + r() * 6)}" fill="#6a1a9a" opacity="${f(0.18 + r() * 0.2)}" filter="${p.blur(4)}"/>`); }
  }
  // ground: contact shadow + gel puddle
  p.add(`<ellipse cx="${CX + 6}" cy="${G + 3}" rx="${W * 1.25}" ry="${10 + tier * 2}" fill="rgba(10,20,8,.45)" filter="${p.blur(3)}"/>`);
  const pud = `M${CX - W * 1.22},${G + 1} C${CX - W * 1.2},${G - 6} ${CX + W * 1.15},${G - 7} ${CX + W * 1.24},${G} C${CX + W * 1.3},${G + 7} ${CX + W * 0.6},${G + 10} ${CX + W * 0.3},${G + 8} C${CX},${G + 13} ${CX - W * 0.5},${G + 11} ${CX - W * 0.8},${G + 8} C${CX - W * 1.1},${G + 9} ${CX - W * 1.28},${G + 6} ${CX - W * 1.22},${G + 1}Z`;
  p.add(`<path d="${pud}" fill="${p.lin([pal.body + '', pal.dark])}" opacity=".85" stroke="${mix(pal.deep, -0.2)}" stroke-width="1.8"/>`);
  p.add(`<path d="M${CX - W * 0.95},${G + 3} Q${CX - W * 0.6},${G + 6} ${CX - W * 0.3},${G + 6}" stroke="${pal.light}" stroke-width="1.6" fill="none" opacity=".7"/>`);
  // stray droplets on the ground
  for (const [dx, s] of [[-1.38, 1], [1.4, 0.8], [1.6, 0.5]] as [number, number][]) p.add(`<ellipse cx="${f(CX + W * dx)}" cy="${G + 4}" rx="${f(5 * s + tier)}" ry="${f(2.4 * s + 0.5)}" fill="${pal.body}" stroke="${pal.deep}" stroke-width="1.2"/><ellipse cx="${f(CX + W * dx - 1.5)}" cy="${G + 3}" rx="${f(1.6 * s)}" ry="${f(0.8 * s)}" fill="#fff" opacity=".8"/>`);

  // corrupted crystal shards (behind body)
  if (tier === 2) for (const [x, y, h, a] of [[CX - 30, G - H * 0.88, 44, -22], [CX + 8, G - H * 0.98, 58, 4], [CX + 46, G - H * 0.8, 40, 28]] as number[][]) {
    p.add(`<g transform="translate(${f(x)} ${f(y)}) rotate(${a})"><path d="M-9,8 L-6,${-h * 0.6} L0,${-h} L7,${-h * 0.55} L9,8Z" fill="${p.lin(['#e6b0ff', '#7a2ac0', '#2a0848'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/><path d="M0,${-h} L0,6" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="M-5,${-h * 0.5} L-2,${-h * 0.85}" stroke="#fff" stroke-width="1.6" opacity=".8"/></g>`);
  }

  // ---- gel body
  p.add(`<path d="${body}" fill="${p.rad([pal.light, pal.body, pal.dark, pal.deep], 0.38, 0.3, 0.95)}" opacity=".96"/>`);
  const cl = p.clip(body);
  p.add(`<g clip-path="${cl}">`);
  // subsurface: dense core + lighter inner volume
  p.add(`<ellipse cx="${CX + W * 0.15}" cy="${G - H * 0.25}" rx="${W * 0.8}" ry="${H * 0.42}" fill="${pal.deep}" opacity=".45" filter="${p.blur(12)}"/>`);
  p.add(`<ellipse cx="${CX - W * 0.2}" cy="${G - H * 0.55}" rx="${W * 0.45}" ry="${H * 0.3}" fill="${pal.light}" opacity=".35" filter="${p.blur(10)}"/>`);
  // things floating inside
  if (tier === 0) {
    // swallowed acorn
    p.add(`<g opacity=".6" transform="translate(${CX + W * 0.35} ${G - H * 0.28}) rotate(-25)"><ellipse cx="0" cy="4" rx="7" ry="9" fill="#8a5a2a"/><path d="M-9,0 Q0,-10 9,0Z" fill="#4a2e12"/></g>`);
  } else if (tier === 1) {
    p.add(`<g opacity=".55" transform="translate(${CX + W * 0.32} ${G - H * 0.3}) rotate(30)"><path d="M-14,-2 h28 M-14,-2 m-3,-3 a3,3 0 1 0 0,6 M14,-2 m3,-3 a3,3 0 1 1 0,6" stroke="#f4ecd8" stroke-width="5" stroke-linecap="round" fill="none"/></g>`);
    p.add(`<g opacity=".6"><ellipse cx="${CX - W * 0.45}" cy="${G - H * 0.22}" rx="8" ry="6" fill="#e8b848" transform="rotate(-20 ${CX - W * 0.45} ${G - H * 0.22})"/><ellipse cx="${CX - W * 0.47}" cy="${G - H * 0.24}" rx="3" ry="2" fill="#fff6c0"/></g>`);
  } else {
    // glowing dark seed core with veins
    const sx = CX + W * 0.05, sy = G - H * 0.34;
    p.add(`<circle cx="${sx}" cy="${sy}" r="34" fill="#ff3bd5" opacity=".35" filter="${p.blur(10)}"/>`);
    let veins = '';
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + r() * 0.4; let x = sx, y = sy; veins += `M${f(x)},${f(y)}`;
      for (let k = 0; k < 5; k++) { x += Math.cos(a + (r() - 0.5) * 1.2) * 16; y += Math.sin(a + (r() - 0.5) * 1.2) * 14; veins += ` L${f(x)},${f(y)}`; }
    }
    p.add(`<path d="${veins}" stroke="#ff5ae0" stroke-width="2.6" fill="none" opacity=".55" filter="${p.glow(2)}"/><path d="${veins}" stroke="#ffd0f8" stroke-width=".9" fill="none" opacity=".8"/>`);
    p.add(`<path d="M${sx},${sy - 15} C${sx + 12},${sy - 8} ${sx + 12},${sy + 10} ${sx},${sy + 15} C${sx - 12},${sy + 10} ${sx - 12},${sy - 8} ${sx},${sy - 15}Z" fill="${p.rad(['#7a2a6a', '#2a0a24', '#0a0008'], 0.4, 0.35, 0.8)}" stroke="#ff5ae0" stroke-width="1.6"/><path d="M${sx},${sy - 12} Q${sx + 4},${sy} ${sx},${sy + 12}" stroke="#ff9af0" stroke-width="1.2" fill="none"/>`);
  }
  // bubbles
  for (let i = 0; i < 6 + tier * 4; i++) {
    const bx = CX - W * 0.7 + r() * W * 1.4, by = G - H * 0.1 - r() * H * 0.7, br = 1.6 + r() * (3 + tier * 1.5);
    p.add(`<circle cx="${f(bx)}" cy="${f(by)}" r="${f(br)}" fill="${pal.light}" fill-opacity=".12" stroke="${pal.light}" stroke-opacity=".6" stroke-width="1"/><circle cx="${f(bx - br * 0.35)}" cy="${f(by - br * 0.35)}" r="${f(br * 0.28)}" fill="#fff" opacity=".8"/>`);
  }
  // terminator shadow (light from top-left)
  p.add(`<path d="${body}" fill="none" stroke="${pal.deep}" stroke-width="${18 + tier * 4}" opacity=".5" transform="translate(${-8 - tier * 2} ${-6 - tier * 2})" filter="${p.blur(7)}"/>`);
  p.add(`<path d="${body}" fill="${pal.deep}" opacity=".0"/>`);
  // rim light (back-right) + bounce light from the ground
  p.add(`<path d="${body}" fill="none" stroke="${pal.rim}" stroke-width="7" opacity=".7" transform="translate(-3 1)" filter="${p.blur(2.5)}"/>`);
  p.add(`<ellipse cx="${CX}" cy="${G + 2}" rx="${W * 0.95}" ry="${12 + tier * 3}" fill="${pal.light}" opacity=".45" filter="${p.blur(5)}"/>`);
  p.add('</g>');
  // outline (dark, tinted)
  p.add(`<path d="${body}" fill="none" stroke="${mix(pal.deep, -0.35)}" stroke-width="3.2" stroke-linejoin="round"/>`);
  // drips running down the sides (thin neck, heavy bulb)
  for (const [t, len] of [[0.16, 16 + tier * 6], [0.78, 12 + tier * 8], [0.9, 8 + tier * 4]] as [number, number][]) {
    const x = CX - W + t * 2 * W, y = G - H * (0.5 - Math.abs(t - 0.5)) * 0.9 - 6, b = 3.6 + tier * 0.6;
    const d = `M${f(x - 6)},${f(y - 4)} C${f(x - 2)},${f(y + 2)} ${f(x - 2)},${f(y + len * 0.6)} ${f(x - b)},${f(y + len)} C${f(x - b - 1)},${f(y + len + b * 1.6)} ${f(x + b + 1)},${f(y + len + b * 1.6)} ${f(x + b)},${f(y + len)} C${f(x + 2)},${f(y + len * 0.6)} ${f(x + 2)},${f(y + 2)} ${f(x + 6)},${f(y - 4)}`;
    p.add(`<path d="${d}" fill="${p.lin([pal.body, pal.dark])}" stroke="${mix(pal.deep, -0.35)}" stroke-width="1.5" opacity=".95"/><ellipse cx="${f(x - b * 0.35)}" cy="${f(y + len + b * 0.2)}" rx="${f(b * 0.3)}" ry="${f(b * 0.45)}" fill="#fff" opacity=".85"/>`);
  }
  // specular highlights: soft glow + sharp window + dots
  const hx = CX - W * 0.42, hy = G - H * 0.72;
  p.add(`<ellipse cx="${f(hx)}" cy="${f(hy)}" rx="${f(W * 0.32)}" ry="${f(H * 0.16)}" fill="#fff" opacity=".35" transform="rotate(-35 ${f(hx)} ${f(hy)})" filter="${p.blur(5)}"/>`);
  p.add(`<path d="M${f(hx - W * 0.22)},${f(hy + H * 0.1)} C${f(hx - W * 0.2)},${f(hy - H * 0.1)} ${f(hx)},${f(hy - H * 0.2)} ${f(hx + W * 0.2)},${f(hy - H * 0.18)} C${f(hx + W * 0.02)},${f(hy - H * 0.1)} ${f(hx - W * 0.1)},${f(hy)} ${f(hx - W * 0.22)},${f(hy + H * 0.1)}Z" fill="#fff" opacity=".9"/>`);
  p.add(`<circle cx="${f(hx + W * 0.3)}" cy="${f(hy - H * 0.17)}" r="${2.4 + tier * 0.6}" fill="#fff"/><circle cx="${f(hx - W * 0.28)}" cy="${f(hy + H * 0.26)}" r="${1.8 + tier * 0.4}" fill="#fff" opacity=".85"/>`);
  p.add(`<path d="M${f(CX + W * 0.6)},${f(G - H * 0.55)} Q${f(CX + W * 0.76)},${f(G - H * 0.35)} ${f(CX + W * 0.78)},${f(G - H * 0.16)}" stroke="#fff" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round"/>`);

  // ---- face
  const ey = G - H * (tier === 0 ? 0.56 : 0.6);
  if (tier === 0) {
    const c = { glow: '#fff0a0', iris: '#e0a020', irisD: '#6a3a00' };
    gelEye(p, CX - 18, ey, 11, 1, pal, c, { lid: 0.35 });
    gelEye(p, CX + 20, ey - 3, 7.5, -1, pal, c, { lid: 0.55, look: [-1, 1.5] });
    gelMouth(p, CX + 2, ey + 18, 18, 10, pal, { teeth: 2, lop: 3, tongue: true });
  } else if (tier === 1) {
    const c = { glow: '#fff4a0', iris: '#e88a10', irisD: '#5a2200' };
    gelEye(p, CX - 22, ey, 13, 1, pal, c, { lid: 0.48 });
    gelEye(p, CX + 26, ey - 3, 12, -1, pal, c, { lid: 0.5 });
    gelMouth(p, CX + 4, ey + 24, 32, 17, pal, { teeth: 9, lower: 4, tongue: true, lop: -2 });
  } else {
    const c = { glow: '#ffd0f8', iris: '#e020b0', irisD: '#4a0438' };
    gelEye(p, CX - 26, ey + 2, 15, 1, pal, c, { lid: 0.5, glowy: true });
    gelEye(p, CX + 30, ey - 2, 14, -1, pal, c, { lid: 0.52, glowy: true });
    gelEye(p, CX + 4, ey - 34, 9, 1, pal, c, { lid: 0.3, glowy: true, look: [0, 2] });
    gelEye(p, CX - 50, ey - 22, 5.5, 1, pal, c, { lid: 0.4, glowy: true });
    gelEye(p, CX + 52, ey - 26, 6, -1, pal, c, { lid: 0.4, glowy: true });
    gelMouth(p, CX + 4, ey + 30, 44, 24, pal, { teeth: 12, lower: 6, tongue: false, lop: 3, throat: '#c0108a', seed: 7 });
  }
  if (tier === 2) p.add(sparkle(CX + 8, G - H * 1.0 - 40, 6, '#ffd0ff'));
  return p.svg(MON_VB, 'mon3');
}

// =============================================================================
export function arbusto3(tier: number): string {
  const p = new Pic();
  const r = rng(29 + tier * 7);
  const W = [70, 92, 112][tier], H = [96, 136, 172][tier];
  const cy = G - H * 0.52;
  const bark = { light: '#b08458', base: '#6a4426', dark: '#2e1a0a' };
  const leafRamp = ['#0e2a10', '#1f5222', '#3a8a34', '#6cbc48', '#b8ec7a'];
  const corrRamp = ['#14061a', '#341040', '#5e1e6a', '#9a3aa0', '#e08ae0'];
  if (tier === 2) p.add(`<ellipse cx="${CX}" cy="${cy}" rx="${W * 1.4}" ry="${H * 0.75}" fill="${p.rad(['#b03aff@0.3', '#6a1aa0@0.12', '#000@0'], 0.5, 0.5, 0.5)}"/>`);
  // ground shadow + dirt mound
  p.add(`<ellipse cx="${CX + 8}" cy="${G + 3}" rx="${W * 1.3}" ry="${12 + tier * 2}" fill="rgba(10,20,8,.5)" filter="${p.blur(3)}"/>`);
  p.add(`<path d="M${CX - W * 0.95},${G + 4} C${CX - W * 0.7},${G - 12} ${CX + W * 0.7},${G - 14} ${CX + W * 0.98},${G + 4} C${CX + W * 0.5},${G + 10} ${CX - W * 0.5},${G + 10} ${CX - W * 0.95},${G + 4}Z" fill="${p.lin(['#8a6a44', '#4a3420'])}" stroke="${OL}" stroke-width="2"/>`);
  for (let i = 0; i < 8; i++) p.add(`<circle cx="${f(CX - W * 0.8 + r() * W * 1.6)}" cy="${f(G + r() * 5)}" r="${f(1.5 + r() * 2.5)}" fill="#3a2614" opacity=".8"/>`);
  // roots
  const roots: [number, number][] = [[-0.9, 0.2], [-0.55, 0.05], [0.5, 0.06], [0.92, 0.18]];
  for (const [dx, dy] of roots) {
    const x0 = CX + dx * W * 0.45, x1 = CX + dx * W * 1.2;
    p.tube([[x0, G - 14, 12 + tier * 2], [(x0 + x1) / 2, G - 4 + dy * 10, 8 + tier], [x1, G + 4 + dy * 6, 3]], bark, { ol: 2 });
  }
  // arms (behind leaves)
  const arm = (s: number) => {
    const sx = CX + s * W * 0.7, sy = cy + H * 0.05;
    const tip: Pt = [CX + s * W * (1.25 - tier * 0.06), cy - H * (0.15 + tier * 0.05)];
    const mid: Pt = [CX + s * W * 1.05, cy + H * 0.18];
    p.tube([[sx, sy, 16 + tier * 3], [mid[0], mid[1], 12 + tier * 2], [tip[0], tip[1], 7]], bark, { ol: 2.2 });
    // bark lines
    p.add(`<path d="M${f(sx + s * 6)},${f(sy - 2)} Q${f(mid[0])},${f(mid[1] - 2)} ${f(tip[0] - s * 4)},${f(tip[1] + 6)}" stroke="${bark.dark}" stroke-width="1.2" fill="none" stroke-dasharray="6 4"/>`);
    // claw twigs
    for (const [a, l] of [[-0.9, 18], [-0.3, 22], [0.35, 16]] as [number, number][]) {
      const ang = Math.atan2(tip[1] - mid[1], tip[0] - mid[0]) + a * s;
      const ex = tip[0] + Math.cos(ang) * l, ey = tip[1] + Math.sin(ang) * l;
      p.add(`<path d="M${f(tip[0])},${f(tip[1])} Q${f((tip[0] + ex) / 2 + 3 * s)},${f((tip[1] + ey) / 2 - 3)} ${f(ex)},${f(ey)}" stroke="${OL}" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M${f(tip[0])},${f(tip[1])} Q${f((tip[0] + ex) / 2 + 3 * s)},${f((tip[1] + ey) / 2 - 3)} ${f(ex)},${f(ey)}" stroke="${bark.base}" stroke-width="3" stroke-linecap="round" fill="none"/>`);
    }
    // thorns
    for (let k = 1; k <= 3 + tier; k++) {
      const t = k / (4 + tier), x = sx + (tip[0] - sx) * t, y = sy + (tip[1] - sy) * t + Math.sin(t * Math.PI) * 12;
      p.add(`<path d="M${f(x - 3)},${f(y - 4)} L${f(x + s * 2)},${f(y - 14)} L${f(x + 4)},${f(y - 3)}Z" fill="#e8d8b0" stroke="${OL}" stroke-width="1.2"/>`);
    }
  };
  if (tier > 0) { arm(-1); arm(1); }
  // leaf mass base
  const blob: Pt[] = [];
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; blob.push([CX + Math.cos(a) * W * (0.8 + r() * 0.08), cy + Math.sin(a) * H * (0.46 + r() * 0.05) * (Math.sin(a) > 0 ? 0.92 : 1)]); }
  const mass = smooth(blob, true);
  p.add(`<path d="${mass}" fill="${leafRamp[1]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`);
  p.add(`<path d="${mass}" fill="${leafRamp[0]}" opacity=".6" transform="translate(6 6)"/>`);
  // individual leaves
  type Leaf = { x: number; y: number; a: number; s: number; b: number; c: number };
  const leaves: Leaf[] = [];
  const N = [150, 230, 320][tier];
  for (let i = 0; i < N; i++) {
    const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 1.02;
    const x = CX + Math.cos(a) * rr * W * 0.92, y = cy + Math.sin(a) * rr * H * 0.52;
    const nx = (x - CX) / W, ny = (y - cy) / (H * 0.52);
    const b = 0.6 - nx * 0.24 - ny * 0.42 + (r() - 0.5) * 0.2 - rr * rr * 0.1;
    const corr = tier === 2 ? Math.max(0, 1 - Math.hypot(nx - 0.15, ny - 0.25) * 1.25) + (r() < 0.12 ? 0.6 : 0) : 0;
    leaves.push({ x, y, a: Math.atan2(y - cy, x - CX) + (r() - 0.5) * 1.1, s: (9 + r() * 6) * (1 + tier * 0.12), b, c: corr });
  }
  leaves.sort((A, B) => B.y - A.y + (A.b - B.b) * 10);
  for (const L of leaves) {
    const col = L.c > 0.45 ? ramp(corrRamp, L.b) : ramp(leafRamp, L.b);
    const ca = Math.cos(L.a), sa = Math.sin(L.a), len = L.s * 1.5, wid = L.s * 0.55;
    const tx = L.x + ca * len, ty = L.y + sa * len;
    const mx = (L.x + tx) / 2, my = (L.y + ty) / 2;
    p.add(`<path d="M${f(L.x)},${f(L.y)} Q${f(mx - sa * wid)},${f(my + ca * wid)} ${f(tx)},${f(ty)} Q${f(mx + sa * wid)},${f(my - ca * wid)} ${f(L.x)},${f(L.y)}Z" fill="${col}" stroke="${L.c > 0.45 ? '#0a020e' : '#0a1e0a'}" stroke-width="1.1" stroke-linejoin="round"/>`);
    p.add(`<path d="M${f(L.x)},${f(L.y)} L${f(tx - ca * 2)},${f(ty - sa * 2)}" stroke="${mix(col, -0.35)}" stroke-width=".8"/>`);
    if (L.b > 0.62) p.add(`<path d="M${f(L.x + ca * len * 0.25 - sa * wid * 0.35)},${f(L.y + sa * len * 0.25 + ca * wid * 0.35)} Q${f(mx - sa * wid * 0.55)},${f(my + ca * wid * 0.55)} ${f(tx - ca * len * 0.2)},${f(ty - sa * len * 0.2)}" stroke="rgba(255,255,220,.55)" stroke-width="1.1" fill="none"/>`);
  }
  // berries
  if (tier >= 1) for (let i = 0; i < 6 + tier * 2; i++) {
    const a = r() * Math.PI * 2, rr = 0.4 + r() * 0.5, x = CX + Math.cos(a) * rr * W * 0.85, y = cy + Math.sin(a) * rr * H * 0.45;
    if (Math.abs(x - CX) < W * 0.4 && Math.abs(y - (cy + H * 0.05)) < H * 0.2) continue;
    for (const [dx, dy] of [[0, 0], [5, 3], [-2, 6]]) p.add(`<circle cx="${f(x + dx)}" cy="${f(y + dy)}" r="4" fill="${p.rad(tier === 2 ? ['#ffb0ff', '#c020b0', '#40063a'] : ['#ffb0a0', '#d0202a', '#4a0608'], 0.35, 0.3, 0.8)}" stroke="${OL}" stroke-width="1"/><circle cx="${f(x + dx - 1.3)}" cy="${f(y + dy - 1.4)}" r="1.1" fill="#fff"/>`);
  }
  // corrupted thorny vines
  if (tier === 2) {
    for (const s of [-1, 1]) {
      const d = `M${CX + s * W * 0.9},${cy + H * 0.3} C${CX + s * W * 0.5},${cy - H * 0.1} ${CX - s * W * 0.2},${cy + H * 0.45} ${CX - s * W * 0.6},${cy - H * 0.25}`;
      p.add(`<path d="${d}" stroke="${OL}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#4a1a5a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#ff5ae0" stroke-width="1" fill="none" stroke-dasharray="2 9" opacity=".9"/>`);
    }
    for (let i = 0; i < 10; i++) { const x = CX - W * 0.6 + r() * W * 1.2, y = cy - H * 0.2 + r() * H * 0.5; p.add(`<path d="M${f(x - 2.5)},${f(y)} L${f(x)},${f(y - 9)} L${f(x + 2.5)},${f(y)}Z" fill="#1a0a20" stroke="#ff5ae0" stroke-width=".6"/>`); }
  }
  // face cavity: dark hollow among the leaves
  const fy = cy + H * 0.04, fw = W * 0.56, fh = H * 0.3;
  p.add(`<ellipse cx="${CX + 4}" cy="${fy}" rx="${fw}" ry="${fh}" fill="#050a04" opacity=".85" filter="${p.blur(7)}"/>`);
  p.add(`<ellipse cx="${CX + 4}" cy="${fy}" rx="${fw * 0.7}" ry="${fh * 0.7}" fill="#020402" opacity=".9" filter="${p.blur(4)}"/>`);
  const ec = tier === 2 ? { iris: '#c0108a', glow: '#ff6ae8' } : { iris: '#c86a00', glow: '#ffd84a' };
  const er = [7, 8.5, 10][tier];
  woodEye(p, CX - fw * 0.42 + 4, fy - fh * 0.3, er, 1, ec);
  woodEye(p, CX + fw * 0.42 + 4, fy - fh * 0.36, er * 0.92, -1, ec);
  woodMouth(p, CX + 4, fy + fh * 0.28, fw * 0.66, fh * 0.62, tier, r);
  if (tier === 2) {
    // creepy small eyes peeking from the leaves
    for (const [x, y] of [[CX - W * 0.55, cy - H * 0.22], [CX + W * 0.5, cy - H * 0.3], [CX - W * 0.2, cy - H * 0.38]] as Pt[]) {
      p.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="11" ry="7" fill="#05020a" filter="${p.blur(2)}"/>`);
      for (const dx of [-4, 4]) p.add(`<ellipse cx="${f(x + dx)}" cy="${f(y)}" rx="2.6" ry="1.6" fill="#ff8af0" filter="${p.glow(1.5)}"/>`);
    }
    // vine tongue with thorns
    const vx = CX + 4, vy = fy + fh * 0.6;
    const vd = `M${vx},${vy} C${vx + 10},${vy + 18} ${vx + 30},${vy + 14} ${vx + 36},${vy + 30} C${vx + 40},${vy + 40} ${vx + 30},${vy + 46} ${vx + 26},${vy + 40}`;
    p.add(`<path d="${vd}" stroke="${OL}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="${vd}" stroke="#6a1a7a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${vd}" stroke="#ff8af0" stroke-width="1" fill="none" stroke-dasharray="2 6"/>`);
  }
  // a few leaves in front of the cavity edge (depth)
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (0.15 + (i / 8) * 0.7), x = CX + 4 + Math.cos(a) * fw * 0.95, y = fy + Math.sin(a) * fh * 1.05, col = ramp(tier === 2 && i % 3 === 0 ? corrRamp : leafRamp, 0.42 + r() * 0.2);
    const ang = a + (r() - 0.5) * 0.6, len = 16, wid = 6, tx = x + Math.cos(ang) * len, ty = y + Math.sin(ang) * len;
    p.add(`<path d="M${f(x)},${f(y)} Q${f((x + tx) / 2 - Math.sin(ang) * wid)},${f((y + ty) / 2 + Math.cos(ang) * wid)} ${f(tx)},${f(ty)} Q${f((x + tx) / 2 + Math.sin(ang) * wid)},${f((y + ty) / 2 - Math.cos(ang) * wid)} ${f(x)},${f(y)}Z" fill="${col}" stroke="#0a1e0a" stroke-width="1.1"/>`);
  }
  // falling leaf + dust
  p.add(`<path d="M${CX + W * 1.1},${G - 30} q6,-6 12,0 q-6,6 -12,0Z" fill="${tier === 2 ? '#5e1e6a' : '#6cbc48'}" stroke="${OL}" stroke-width="1" transform="rotate(30 ${CX + W * 1.1} ${G - 30})"/>`);
  void tubePath;
  return p.svg(MON_VB, 'mon3');
}

// =============================================================================
// Rostos v4 — olhos e bocas com mais personalidade.

/** Olho-globo mergulhado no gel: covinha no gel, globo com veias, íris estriada,
 *  pupila em fenda e pálpebra de gosma inclinada (raiva). s=+1 olho esquerdo, -1 direito. */
function gelEye(p: Pic, x: number, y: number, r: number, s: number, pal: SlimePal, c: { glow: string; iris: string; irisD: string }, o: { lid?: number; look?: Pt; glowy?: boolean } = {}) {
  const [lx, ly] = o.look ?? [r * 0.12 * s, r * 0.1];
  const lid = o.lid ?? 0.45;
  p.add(`<ellipse cx="${f(x)}" cy="${f(y + r * 0.1)}" rx="${f(r * 1.55)}" ry="${f(r * 1.45)}" fill="${pal.deep}" opacity=".6" filter="${p.blur(3)}"/>`);
  p.add(`<path d="M${f(x - r * 1.25)},${f(y + r * 0.6)} Q${f(x)},${f(y + r * 1.75)} ${f(x + r * 1.25)},${f(y + r * 0.6)}" stroke="${pal.light}" stroke-width="2" fill="none" opacity=".55" filter="${p.blur(0.8)}"/>`);
  if (o.glowy) p.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 1.4)}" fill="${c.glow}" opacity=".4" filter="${p.blur(4)}"/>`);
  const ball = `M${f(x - r)},${f(y)} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0Z`;
  p.add(`<path d="${ball}" fill="${p.rad(['#ffffff', '#f2eed6', '#a8a47e'], 0.4, 0.35, 0.75)}" stroke="${OL}" stroke-width="2"/>`);
  const cl = p.clip(ball);
  p.add(`<g clip-path="${cl}">`);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.4;
    p.add(`<path d="M${f(x + Math.cos(a) * r)},${f(y + Math.sin(a) * r)} q${f(-Math.cos(a) * r * 0.2 + 2)},${f(-Math.sin(a) * r * 0.2 - 1)} ${f(-Math.cos(a) * r * 0.4)},${f(-Math.sin(a) * r * 0.4)}" stroke="#d0303a" stroke-width=".8" fill="none" opacity=".55"/>`);
  }
  const ix = x + lx, iy = y + ly, ir = r * 0.62;
  p.add(`<circle cx="${f(ix)}" cy="${f(iy)}" r="${f(ir)}" fill="${p.rad([c.glow, c.iris, c.irisD], 0.5, 0.5, 0.55)}"/>`);
  let stri = '';
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; stri += `M${f(ix + Math.cos(a) * ir * 0.3)},${f(iy + Math.sin(a) * ir * 0.3)} L${f(ix + Math.cos(a) * ir * 0.92)},${f(iy + Math.sin(a) * ir * 0.92)} `; }
  p.add(`<path d="${stri}" stroke="${c.irisD}" stroke-width=".8" opacity=".55"/><circle cx="${f(ix)}" cy="${f(iy)}" r="${f(ir)}" fill="none" stroke="${c.irisD}" stroke-width="1.6"/>`);
  p.add(`<ellipse cx="${f(ix)}" cy="${f(iy)}" rx="${f(r * 0.12)}" ry="${f(r * 0.5)}" fill="#0a0406"/>`);
  // gel eyelid (angry slant: lower on the inner side)
  const yl = y - r * (1 - lid * 1.6), d = r * 0.42 * s;
  p.add(`<path d="M${f(x - r * 1.3)},${f(yl - d)} L${f(x + r * 1.3)},${f(yl + d)} L${f(x + r * 1.3)},${f(y - r * 1.4)} L${f(x - r * 1.3)},${f(y - r * 1.4)}Z" fill="${p.lin([pal.light, pal.body, pal.dark])}" opacity=".97"/>`);
  p.add(`<path d="M${f(x - r * 1.3)},${f(yl - d + 2.5)} L${f(x + r * 1.3)},${f(yl + d + 2.5)}" stroke="rgba(0,0,0,.35)" stroke-width="3" filter="${p.blur(1.2)}"/>`);
  p.add(`<circle cx="${f(ix - r * 0.28)}" cy="${f(Math.max(iy - r * 0.15, yl + r * 0.25))}" r="${f(r * 0.2)}" fill="#fff"/><circle cx="${f(ix + r * 0.25)}" cy="${f(iy + r * 0.35)}" r="${f(r * 0.09)}" fill="#fff"/>`);
  p.add('</g>');
  p.add(`<path d="${ball}" fill="none" stroke="${OL}" stroke-width="2"/>`);
  p.add(`<path d="M${f(x - r * 1.35)},${f(yl - d * 1.04)} L${f(x + r * 1.3)},${f(yl + d)}" stroke="${OL}" stroke-width="3.2" stroke-linecap="round"/><path d="M${f(x - r * 1.2)},${f(yl - d - 2.2)} L${f(x + r * 1.1)},${f(yl + d - 2.2)}" stroke="${pal.light}" stroke-width="1.6" opacity=".8" stroke-linecap="round"/>`);
  p.add(`<path d="M${f(x - r * 0.7)},${f(y + r * 0.55)} Q${f(x - r * 0.2)},${f(y + r * 0.9)} ${f(x + r * 0.45)},${f(y + r * 0.7)}" stroke="#fff" stroke-width="1.3" fill="none" opacity=".5"/>`);
}

/** Boca de gosma: lábio torto de gel, gengiva, dentes curvos irregulares, língua, fios e baba. */
function gelMouth(p: Pic, x: number, y: number, w: number, h: number, pal: SlimePal, o: { teeth: number; lower?: number; tongue?: boolean; lop?: number; throat?: string; seed?: number }) {
  const lop = o.lop ?? 0;
  const P0: Pt = [x - w, y - h * 0.05 + lop], P1: Pt = [x, y + h * 0.28], P2: Pt = [x + w, y - h * 0.3 - lop];
  const B = (t: number): Pt => [(1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]];
  const lowY = (t: number) => y + h * 0.1 + Math.sin(t * Math.PI) * h * 0.95 - t * h * 0.15;
  const d = `M${f(P0[0])},${f(P0[1])} Q${f(P1[0])},${f(P1[1])} ${f(P2[0])},${f(P2[1])} C${f(x + w * 0.75)},${f(y + h * 1.15)} ${f(x - w * 0.6)},${f(y + h * 1.25)} ${f(P0[0])},${f(P0[1])}Z`;
  p.add(`<path d="${d}" fill="${p.lin([mix(pal.deep, -0.2), '#140206'])}"/>`);
  const cl = p.clip(d);
  p.add(`<g clip-path="${cl}">`);
  p.add(`<ellipse cx="${f(x)}" cy="${f(y + h * 0.75)}" rx="${f(w * 0.55)}" ry="${f(h * 0.4)}" fill="${o.throat ?? '#6a1428'}" opacity=".8" filter="${p.blur(5)}"/>`);
  p.add(`<path d="M${f(P0[0])},${f(P0[1])} Q${f(P1[0])},${f(P1[1])} ${f(P2[0])},${f(P2[1])}" stroke="#8a2244" stroke-width="${f(h * 0.32)}" fill="none"/>`);
  if (o.seed) p.add(`<circle cx="${f(x)}" cy="${f(y + h * 0.7)}" r="${o.seed * 2}" fill="#ff3bd5" opacity=".6" filter="${p.blur(4)}"/><ellipse cx="${f(x)}" cy="${f(y + h * 0.72)}" rx="${o.seed * 0.7}" ry="${o.seed}" fill="${p.rad(['#7a2a6a', '#1a0418'])}" stroke="#ff5ae0" stroke-width="1.3"/>`);
  if (o.tongue) {
    const tx = x + w * 0.2, ty = y + h * 0.88;
    p.add(`<path d="M${f(tx - w * 0.5)},${f(ty + h * 0.3)} C${f(tx - w * 0.45)},${f(ty - h * 0.35)} ${f(tx + w * 0.4)},${f(ty - h * 0.4)} ${f(tx + w * 0.5)},${f(ty + h * 0.25)}Z" fill="${p.lin(['#ff9ab4', '#c83a66', '#5a0a24'])}" stroke="${OL}" stroke-width="1.4"/><path d="M${f(tx)},${f(ty - h * 0.18)} q-1,${f(h * 0.2)} 1,${f(h * 0.4)}" stroke="#7a1438" stroke-width="1.2" fill="none"/><ellipse cx="${f(tx - w * 0.18)}" cy="${f(ty - h * 0.1)}" rx="${f(w * 0.1)}" ry="${f(h * 0.06)}" fill="#fff" opacity=".6"/>`);
  }
  const tooth = (tx: number, ty: number, tw: number, th: number, dir: number) =>
    p.add(`<path d="M${f(tx - tw)},${f(ty)} Q${f(tx - tw * 0.3)},${f(ty + dir * th * 0.7)} ${f(tx + tw * 0.1)},${f(ty + dir * th)} Q${f(tx + tw * 0.3)},${f(ty + dir * th * 0.4)} ${f(tx + tw)},${f(ty)}Z" fill="${p.lin(dir > 0 ? ['#fffef2', '#e8dcb0', '#a8946a'] : ['#a8946a', '#e8dcb0', '#fffef2'])}" stroke="${OL}" stroke-width="1"/>`);
  const sizes = [1, 0.55, 0.8, 0.45, 1.1, 0.6, 0.9, 0.5, 0.75, 1, 0.6, 0.85];
  for (let i = 0; i < o.teeth; i++) {
    const t = (i + 0.5) / o.teeth, [tx, ty] = B(t);
    tooth(tx, ty - 2, (w / o.teeth) * 0.95, h * 0.42 * sizes[i % sizes.length] + 3, 1);
  }
  for (let i = 0; i < (o.lower ?? 0); i++) {
    const t = 0.15 + (i + 0.5) / (o.lower ?? 1) * 0.7;
    tooth(x - w + t * 2 * w, lowY(t) + 3, (w / (o.lower ?? 1)) * 0.6, h * 0.3 * sizes[(i + 3) % sizes.length] + 2, -1);
  }
  for (const t of [0.28, 0.58, 0.82]) {
    const [sx, sy] = B(t), ey = lowY(t);
    p.add(`<path d="M${f(sx)},${f(sy + 3)} Q${f(sx + 4)},${f((sy + ey) / 2)} ${f(sx - 1)},${f(ey)}" stroke="${pal.light}" stroke-width="1.5" fill="none" opacity=".7"/><circle cx="${f(sx + 1.6)}" cy="${f((sy + ey) / 2 + 2)}" r="2" fill="${pal.light}" opacity=".8"/>`);
  }
  p.add('</g>');
  p.add(`<path d="${d}" fill="none" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`);
  p.add(`<path d="M${f(P0[0] + 2)},${f(P0[1] - 4)} Q${f(P1[0])},${f(P1[1] - 5)} ${f(P2[0] - 2)},${f(P2[1] - 4)}" stroke="${pal.light}" stroke-width="2.2" fill="none" opacity=".75" stroke-linecap="round"/>`);
  p.add(`<path d="M${f(x - w * 0.45)},${f(y + h * 1.2)} Q${f(x)},${f(y + h * 1.38)} ${f(x + w * 0.45)},${f(y + h * 1.1)}" stroke="${pal.light}" stroke-width="1.6" fill="none" opacity=".5" stroke-linecap="round"/>`);
  // drool from the low corner
  const dx = x + w * 0.62, dy = y + h * 0.55;
  p.add(`<path d="M${f(dx - 3)},${f(dy)} C${f(dx - 2)},${f(dy + h * 0.6)} ${f(dx - 5)},${f(dy + h * 0.9)} ${f(dx)},${f(dy + h * 1.05)} C${f(dx + 5)},${f(dy + h * 0.9)} ${f(dx + 2)},${f(dy + h * 0.6)} ${f(dx + 3)},${f(dy)}Z" fill="${pal.light}" opacity=".85" stroke="${mix(pal.deep, -0.2)}" stroke-width="1"/><circle cx="${f(dx - 1)}" cy="${f(dy + h * 0.9)}" r="1.2" fill="#fff"/>`);
}

const BARK = { light: '#a87a4e', base: '#6a4426', dark: '#2e1a0a' };
/** Olho no nó da madeira: anéis de casca, buraco escuro, brasa brilhante com fenda e sobrancelha de galho. */
function woodEye(p: Pic, x: number, y: number, r: number, s: number, c: { glow: string; iris: string }) {
  p.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r * 1.75)}" ry="${f(r * 1.4)}" fill="${p.rad([BARK.light, BARK.base, BARK.dark], 0.4, 0.35, 0.75)}" stroke="${OL}" stroke-width="2"/>`);
  for (const k of [1.42, 1.18]) p.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r * k * 1.25)}" ry="${f(r * k)}" fill="none" stroke="${BARK.dark}" stroke-width="1.1" opacity=".7"/>`);
  p.add(`<path d="M${f(x - r * 1.6)},${f(y - r * 0.3)} l${f(r * 0.3)},2 M${f(x + r * 1.5)},${f(y + r * 0.5)} l${f(-r * 0.3)},-1" stroke="${BARK.dark}" stroke-width="1"/>`);
  p.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r * 1.15)}" ry="${f(r * 0.92)}" fill="#050302" stroke="${OL}" stroke-width="1.2"/>`);
  p.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r * 1.1)}" ry="${f(r * 0.8)}" fill="${c.glow}" opacity=".55" filter="${p.blur(3.5)}"/>`);
  const w = r * 0.95, h = r * 0.62;
  const e = `M${f(x - w)},${f(y - h * 0.3 * s)} Q${f(x)},${f(y - h * 1.1)} ${f(x + w)},${f(y + h * 0.3 * s)} Q${f(x)},${f(y + h * 1.1)} ${f(x - w)},${f(y - h * 0.3 * s)}Z`;
  p.add(`<path d="${e}" fill="${p.rad(['#fffbe0', c.glow, c.iris], 0.5, 0.45, 0.7)}" stroke="${mix(c.iris, -0.4)}" stroke-width="1.2" filter="${p.glow(1.5)}"/>`);
  p.add(`<ellipse cx="${f(x + r * 0.1 * s)}" cy="${f(y + h * 0.05)}" rx="${f(r * 0.13)}" ry="${f(h * 0.8)}" fill="#1a0604"/><circle cx="${f(x - r * 0.3)}" cy="${f(y - h * 0.25)}" r="${f(r * 0.14)}" fill="#fff"/>`);
  // twig brow, low on the inner side
  const bx0 = x - s * r * 1.9, by0 = y - r * 1.75, bx1 = x + s * r * 1.5, by1 = y - r * 0.85;
  p.tube([[bx0, by0, r * 0.45], [(bx0 + bx1) / 2, (by0 + by1) / 2 - r * 0.2, r * 0.6], [bx1, by1, r * 0.4]], BARK, { ol: 1.8 });
  p.add(`<path d="M${f(bx0)},${f(by0)} q${f(-s * 4)},-8 ${f(-s * 2)},-14 q${f(s * 6)},4 ${f(s * 2)},14Z" fill="#5aa040" stroke="${OL}" stroke-width="1"/>`);
}

/** Boca de fenda na madeira: borda de casca com musgo, lascas como dentes, brasa no fundo e seiva escorrendo. */
function woodMouth(p: Pic, x: number, y: number, w: number, h: number, tier: number, rnd: () => number) {
  const top: Pt[] = [], bot: Pt[] = [];
  const n = 9 + tier * 2;
  for (let i = 0; i <= n; i++) { const t = i / n; top.push([x - w + t * 2 * w, y - Math.sin(t * Math.PI) * h * 0.12 + (i % 2 ? 4 : -2) + (t - 0.5) * h * 0.2]); }
  for (let i = n; i >= 0; i--) { const t = i / n; bot.push([x - w + t * 2 * w, y + Math.sin(t * Math.PI) * h + (i % 2 ? -3 : 3)]); }
  const d = 'M' + [...top, ...bot].map(([a, b]) => `${f(a)},${f(b)}`).join(' L') + 'Z';
  p.add(`<path d="${d}" fill="none" stroke="${OL}" stroke-width="13" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${p.lin([BARK.light, BARK.base, BARK.dark])}" stroke-width="8.5" stroke-linejoin="round"/>`);
  p.add(`<path d="${d}" fill="${p.lin(['#1a0604', '#050101'])}"/>`);
  const cl = p.clip(d);
  p.add(`<g clip-path="${cl}"><ellipse cx="${f(x)}" cy="${f(y + h * 0.8)}" rx="${f(w * 0.6)}" ry="${f(h * 0.45)}" fill="${tier === 2 ? '#ff3bd5' : '#ff7a2a'}" opacity="${tier === 2 ? 0.6 : 0.35}" filter="${p.blur(6)}"/>`);
  const splinter = (sx: number, sy: number, len: number, wd: number, dir: number, lean: number) =>
    p.add(`<path d="M${f(sx - wd)},${f(sy)} L${f(sx - wd * 0.3 + lean)},${f(sy + dir * len * 0.6)} L${f(sx + lean * 1.4)},${f(sy + dir * len)} L${f(sx + wd * 0.5 + lean)},${f(sy + dir * len * 0.5)} L${f(sx + wd)},${f(sy)}Z" fill="${p.lin(['#f8e8c0', '#c8a46a', '#7a5a30'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="1"/><path d="M${f(sx)},${f(sy)} L${f(sx + lean)},${f(sy + dir * len * 0.7)}" stroke="#8a6a3a" stroke-width=".7"/>`);
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, sx = x - w + t * 2 * w, sy = y - Math.sin(t * Math.PI) * h * 0.12 + (t - 0.5) * h * 0.2 - 2; splinter(sx, sy, h * (0.3 + rnd() * 0.35), w / n * 0.9, 1, (rnd() - 0.5) * 4); }
  for (let i = 0; i < Math.ceil(n * 0.6); i++) { const t = 0.12 + ((i + 0.5) / Math.ceil(n * 0.6)) * 0.76, sx = x - w + t * 2 * w, sy = y + Math.sin(t * Math.PI) * h + 2; splinter(sx, sy, h * (0.2 + rnd() * 0.25), w / n * 0.8, -1, (rnd() - 0.5) * 4); }
  for (const t of [0.35, 0.7]) { const sx = x - w + t * 2 * w; p.add(`<path d="M${f(sx)},${f(y + 4)} q3,${f(h * 0.4)} -1,${f(h * 0.75)}" stroke="#ffb040" stroke-width="1.4" fill="none" opacity=".7"/>`); }
  p.add('</g>');
  // moss tufts on the rim
  for (let i = 0; i < 3; i++) { const [mx, my] = top[1 + i * 2]; p.add(`<ellipse cx="${f(mx)}" cy="${f(my - 8)}" rx="${f(3 + rnd() * 2)}" ry="2.2" fill="${p.lin(['#a8e070', '#4a8a30'])}" stroke="${OL}" stroke-width=".8"/>`); }
  // amber sap drip
  const [sx, sy] = bot[2];
  p.add(`<path d="M${f(sx - 3)},${f(sy + 3)} C${f(sx - 3)},${f(sy + 12)} ${f(sx - 5)},${f(sy + 16)} ${f(sx)},${f(sy + 20)} C${f(sx + 5)},${f(sy + 16)} ${f(sx + 3)},${f(sy + 12)} ${f(sx + 3)},${f(sy + 3)}Z" fill="${p.lin(['#ffd070', '#e08a10'])}" stroke="${OL}" stroke-width="1.1"/><circle cx="${f(sx - 1)}" cy="${f(sy + 15)}" r="1.3" fill="#fff"/>`);
}
