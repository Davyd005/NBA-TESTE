// Animação de cada habilidade (e da versão evoluída): projéteis, golpes, magias, curas e buffs,
// com partículas, luzes, tremor de câmera e som sincronizados.
import { EL_COL, Fx, Pt, ease, impact } from './vfx';
import { elementSound, sfx } from './sfx';

export interface Body { x: number; y: number; top: number; feet: number; w: number; h: number; side: 'hero' | 'enemy'; boss?: boolean }
export type HitStyle = 'element' | 'pierce' | 'slash' | 'punch' | 'blunt' | 'bite' | 'none';
export interface CastCtx {
  fx: Fx; a: Body; ts: Body[]; evo: boolean; el: string; hits: number; classId?: string;
  lunge: (t: Body, mode?: 'dash' | 'jump' | 'spin') => Promise<() => void>;
  fade: (alpha: number, ms: number) => void;
}
export interface CastOut { back?: () => void; style?: HitStyle; scale?: number; quiet?: boolean }

const R = (a: number, b: number) => a + Math.random() * (b - a);
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const EL_LIST = ['fogo', 'gelo', 'raio', 'luz', 'sombra', 'natureza'];

/** Ponto de saída da arma (mão da frente). */
function muzzle(b: Body): Pt { return b.side === 'hero' ? { x: b.x + b.w * 0.28, y: b.y - b.h * 0.1 } : { x: b.x - b.w * 0.3, y: b.y }; }

// ---------- desenhos de projéteis ----------
function drawArrow(g: CanvasRenderingContext2D, x: number, y: number, ang: number, fletch: string, glow?: string, len = 58) {
  g.translate(x, y); g.rotate(ang);
  if (glow) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.8; g.fillStyle = glow; g.beginPath(); g.ellipse(-6, 0, len * 0.7, 9, 0, 0, Math.PI * 2); g.fill(); }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  g.strokeStyle = '#6b4520'; g.lineWidth = 4; g.beginPath(); g.moveTo(-len, 0); g.lineTo(0, 0); g.stroke();
  g.fillStyle = '#d8dde6'; g.strokeStyle = '#1c1424'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(14, 0); g.lineTo(-2, -7); g.lineTo(-2, 7); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = fletch; g.beginPath(); g.moveTo(-len, 0); g.lineTo(-len - 10, -9); g.lineTo(-len + 12, 0); g.lineTo(-len - 10, 9); g.closePath(); g.fill(); g.stroke();
}
function drawStone(g: CanvasRenderingContext2D, x: number, y: number, k: number, col = '#8a8a96', r = 9) {
  g.translate(x, y); g.rotate(k * 20);
  g.fillStyle = col; g.strokeStyle = '#1c1424'; g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(-r, -2); g.lineTo(-3, -r); g.lineTo(r, -4); g.lineTo(r * 0.8, r * 0.7); g.lineTo(-4, r); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(-2, -3, r * 0.35, 0, 7); g.fill();
}
function drawOrb(g: CanvasRenderingContext2D, fx: Fx, x: number, y: number, col: string, r: number) {
  fx.light(x, y, r * 3, col, 0.06, 0.6);
  g.globalCompositeOperation = 'lighter';
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, col); gr.addColorStop(1, col + '00');
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}

// ---------- blocos reutilizáveis ----------
async function arrow(c: CastCtx, t: Body, el = 'fisico', o: { glow?: string; dur?: number } = {}) {
  const fx = c.fx, from = muzzle(c.a), to = { x: t.x, y: t.y };
  const col = EL_COL[el] ?? EL_COL.fisico;
  sfx.bow();
  fx.burst(from.x, from.y, 6, { c: '#ffffff', shape: 'spark', speed: [100, 260], size: [2, 4], life: [0.1, 0.25], angle: 0, spread: 0.5 });
  await fx.travel(from, to, o.dur ?? 0.24, (g, x, y, ang) => drawArrow(g, x, y, ang, el === 'fisico' ? '#c83a2a' : col[1], el === 'fisico' ? undefined : col[1]), {
    arc: 20,
    trail: (x, y) => {
      if (el === 'fisico') fx.emit(1, () => ({ x, y, shape: 'glow', c: '#ffffff', s0: 5, s1: 0, max: 0.18, a0: 0.5 }));
      else fx.burst(x, y, 3, { c: col, speed: [10, 60], size: el === 'fogo' ? [10, 18] : [6, 12], life: [0.2, 0.45], grav: el === 'fogo' ? -200 : 40, shape: el === 'gelo' ? 'star' : 'glow' });
    },
  });
}
async function bullet(c: CastCtx, t: Body, o: { col?: string; w?: number; pierce?: Body[] } = {}) {
  const fx = c.fx, m = muzzle(c.a);
  const col = o.col ?? '#ffe9a0';
  sfx.gun();
  fx.light(m.x + 20, m.y, 120, '#ffcf4a', 0.15);
  fx.burst(m.x + 20, m.y, 10, { c: ['#fff6b0', '#ffb84a'], speed: [200, 500], size: [6, 14], life: [0.06, 0.16], angle: 0, spread: 0.35 });
  fx.burst(m.x + 10, m.y, 5, { c: '#8a8a8a', shape: 'smoke', add: false, speed: [20, 80], size: [10, 18], s1: 2, life: [0.5, 0.9], grav: -60 });
  c.a && fx.shake(4, 0.12);
  const endX = o.pierce ? 1640 : t.x;
  fx.beam(m.x + 20, m.y, endX, t.y, col, o.w ?? 5, 0.14);
  await wait(70);
}
async function stone(c: CastCtx, t: Body, col = '#8a8a96', trail?: string, r = 9) {
  const fx = c.fx, from = muzzle(c.a);
  sfx.sling();
  await fx.travel(from, { x: t.x, y: t.y }, 0.28, (g, x, y, _a, k) => drawStone(g, x, y, k, col, r), {
    arc: 70,
    trail: (x, y) => trail ? fx.burst(x, y, 2, { c: trail, speed: [5, 40], size: [6, 10], life: [0.2, 0.4], shape: 'bubble', add: false, grav: -40 }) : fx.emit(1, () => ({ x, y, c: '#ffffff', s0: 3, max: 0.15, a0: 0.4 })),
  });
}
async function orb(c: CastCtx, t: Body, el: string, r = 22, dur = 0.38) {
  const fx = c.fx, from = muzzle(c.a), col = EL_COL[el] ?? EL_COL.fisico;
  await fx.travel(from, { x: t.x, y: t.y }, dur, (g, x, y) => drawOrb(g, fx, x, y, col[1], r), {
    arc: 30,
    trail: (x, y) => fx.burst(x, y, 3, { c: col, speed: [10, 80], size: [r * 0.4, r * 0.9], life: [0.2, 0.5], grav: el === 'fogo' ? -150 : 0, shape: el === 'gelo' ? 'star' : 'glow' }),
  });
}
function charge(c: CastCtx, col: string, big = false) {
  const m = muzzle(c.a);
  const fx = c.fx;
  sfx.charge();
  for (let i = 0; i < (big ? 40 : 22); i++) {
    const an = R(0, 6.28), d = R(80, big ? 220 : 150);
    fx.emit(1, () => ({ x: m.x + Math.cos(an) * d, y: m.y + Math.sin(an) * d, vx: -Math.cos(an) * d * 1.6, vy: -Math.sin(an) * d * 1.6, drag: 0, c: col, s0: 4, s1: 9, max: 0.6, delay: R(0, 0.35) }));
  }
  fx.light(m.x, m.y, big ? 220 : 130, col, 0.9, 0.9);
}
function aura(c: CastCtx, b: Body, col: string, big = false) {
  const fx = c.fx;
  fx.ring(b.x, b.feet, 20, b.w * 0.7, col, 0.6, 10);
  fx.ring(b.x, b.feet, 10, b.w * 0.5, col, 0.8, 6);
  fx.light(b.x, b.y, b.h * 0.6, col, 0.7, 0.8);
  fx.burst(b.x, b.feet, big ? 30 : 18, { c: [col, '#ffffff'], shape: 'spark', speed: [100, 260], size: [3, 6], life: [0.6, 1.1], angle: -Math.PI / 2, spread: 0.35, drag: 1 });
  for (let i = 0; i < (big ? 24 : 12); i++) fx.emit(1, () => ({ x: b.x + R(-b.w * 0.4, b.w * 0.4), y: b.feet - R(0, 20), vy: -R(60, 160), c: col, s0: R(5, 10), max: R(0.6, 1.2), delay: R(0, 0.4), drag: 0.5 }));
}
export function healFx(fx: Fx, b: Body, col = '#8af07a', big = false) {
  fx.light(b.x, b.y, b.h * 0.6, col, 0.8, 0.7);
  fx.burst(b.x, b.feet - 10, big ? 20 : 12, { c: [col, '#ffffff'], shape: 'plus', add: false, speed: [10, 50], size: [6, 12], life: [0.8, 1.4], grav: -110, drag: 0.8 });
  for (let i = 0; i < (big ? 26 : 14); i++) fx.emit(1, () => ({ x: b.x + R(-b.w * 0.4, b.w * 0.4), y: b.feet - R(0, b.h * 0.3), vy: -R(40, 120), c: col, s0: R(4, 9), max: R(0.6, 1.3), delay: R(0, 0.5) }));
  fx.ring(b.x, b.feet, 20, b.w * 0.6, col, 0.7, 6);
}
function slashArc(fx: Fx, x: number, y: number, col: string, size: number, rot = -0.6, w = 14) {
  fx.add(0.22, (g, k) => {
    g.globalCompositeOperation = 'lighter';
    const e = ease.out(k);
    g.translate(x, y); g.rotate(rot);
    for (const [lw, cc, al] of [[w * 2.2, col, 0.3], [w, col, 0.9], [w * 0.3, '#ffffff', 1]] as [number, string, number][]) {
      g.globalAlpha = al * (1 - k); g.strokeStyle = cc; g.lineWidth = lw * (1 - k * 0.6); g.lineCap = 'round';
      g.beginPath(); g.arc(0, 0, size, -1.4 + e * 0.4, -1.4 + e * 2.8); g.stroke();
    }
  });
}
function pillar(fx: Fx, x: number, groundY: number, col: string, w = 120, dur = 0.8) {
  fx.add(dur, (g, k) => {
    g.globalCompositeOperation = 'lighter';
    const a = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
    const ww = w * (0.6 + 0.4 * Math.sin(k * 3.14));
    const gr = g.createLinearGradient(x - ww, 0, x + ww, 0);
    gr.addColorStop(0, col + '00'); gr.addColorStop(0.4, col); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(0.6, col); gr.addColorStop(1, col + '00');
    g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - ww, -20, ww * 2, groundY + 20);
  });
  fx.ring(x, groundY, 20, w * 1.6, col, dur * 0.8, 10);
}
async function fallOn(fx: Fx, t: Body, draw: (g: CanvasRenderingContext2D, x: number, y: number, ang: number, k: number) => void, dur = 0.4, trail?: (x: number, y: number) => void, dx = 260) {
  await fx.travel({ x: t.x + dx, y: -120 }, { x: t.x + R(-20, 20), y: t.y + 10 }, dur, draw, { trail: (x, y) => trail?.(x, y) });
}
function meteorDraw(fx: Fx, s: number) {
  return (g: CanvasRenderingContext2D, x: number, y: number) => { drawOrb(g, fx, x, y, '#ff8a1a', 34 * s); g.globalCompositeOperation = 'source-over'; drawStone(g, x, y, 0, '#5a3a2a', 18 * s); };
}
function meteorTrail(fx: Fx, s: number) {
  return (x: number, y: number) => {
    fx.burst(x, y, 4, { c: EL_COL.fogo, speed: [10, 80], size: [16 * s, 34 * s], life: [0.2, 0.5], s1: 0.2 });
    fx.burst(x, y, 1, { c: '#3a2a2a', shape: 'smoke', add: false, speed: [5, 30], size: [20, 34], s1: 2, life: [0.6, 1], grav: -30 });
  };
}
function eruption(fx: Fx, t: Body, big = 1) {
  const gy = t.feet;
  fx.shake(14 * big, 0.6);
  sfx.explosion(true); sfx.fire(true);
  fx.flash('#ff8a1a', 0.35, 0.3);
  fx.light(t.x, gy - 120, 320 * big, '#ff6a1a', 1.0);
  fx.decal(t.x, gy, 160 * big, 36 * big, '#1a0806', 3.5, 0.7);
  fx.decal(t.x, gy, 90 * big, 22 * big, '#ff5a1a', 1.6, 0.6);
  for (let i = 0; i < 70 * big; i++) fx.emit(1, () => ({ x: t.x + R(-40, 40) * big, y: gy, vx: R(-120, 120) * big, vy: -R(500, 1100) * big, ay: 1300, drag: 0.3, c: pick(EL_COL.fogo), s0: R(14, 30) * big, s1: 4, max: R(0.6, 1.2), delay: R(0, 0.35) }));
  fx.burst(t.x, gy - 20, 16 * big, { c: ['#5a2a1a', '#ff6a1a', '#3a1a10'], c2: '#1c1424', shape: 'rock', add: false, speed: [300, 700], size: [6, 14], life: [0.8, 1.4], grav: 1400, angle: -Math.PI / 2, spread: 0.8 });
  fx.burst(t.x, gy - 60, 18 * big, { c: ['#2a1a1a', '#4a2a20'], shape: 'smoke', add: false, speed: [40, 160], size: [40, 70], s1: 2.4, life: [1.4, 2.2], grav: -140, angle: -Math.PI / 2, spread: 0.7 });
}
function iceSpike(fx: Fx, t: Body, big = 1) {
  const gy = t.feet;
  sfx.ice(); sfx.shatter();
  fx.shake(10 * big, 0.4);
  fx.add(0.9, (g, k) => {
    const grow = Math.min(1, k * 5), fade = k > 0.6 ? 1 - (k - 0.6) / 0.4 : 1;
    g.globalAlpha = fade;
    for (const [dx, h, w] of [[0, 260, 60], [-60, 160, 38], [64, 180, 40], [-110, 90, 26], [112, 100, 28]] as number[][]) {
      const hh = h * grow * big, x = t.x + dx * big;
      const gr = g.createLinearGradient(x, gy - hh, x, gy);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, '#9ee8ff'); gr.addColorStop(1, '#3a8ad0');
      g.fillStyle = gr; g.strokeStyle = '#1c3a5a'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(x - w * big / 2, gy); g.lineTo(x, gy - hh); g.lineTo(x + w * big / 2, gy); g.closePath(); g.fill(); g.stroke();
      g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffffff'; g.globalAlpha = fade * 0.6; g.beginPath(); g.moveTo(x - 4, gy - 10); g.lineTo(x, gy - hh + 8); g.stroke();
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = fade;
    }
  });
  fx.light(t.x, gy - 100, 260 * big, '#9ee8ff', 0.9);
  fx.decal(t.x, gy, 170 * big, 38 * big, '#e8fbff', 3, 0.6);
  fx.burst(t.x, gy - 60, 30 * big, { c: ['#dff8ff', '#9ee8ff'], c2: '#ffffff', shape: 'shard', add: false, speed: [200, 600], size: [8, 18], life: [0.6, 1.1], grav: 900, angle: -Math.PI / 2, spread: 1.2 });
}
function blizzard(fx: Fx, ts: Body[], big = 1) {
  const minX = Math.min(...ts.map((t) => t.x)) - 220, maxX = Math.max(...ts.map((t) => t.x)) + 200;
  sfx.ice(); sfx.whoosh(1.2, 0.35);
  for (let i = 0; i < 160 * big; i++) fx.emit(1, () => ({ x: R(minX - 300, maxX), y: R(-40, 500), vx: R(500, 900), vy: R(150, 320), c: pick(['#ffffff', '#dff8ff', '#9ee8ff']), s0: R(3, 8), max: R(0.6, 1.2), delay: R(0, 0.9), shape: i % 4 ? 'glow' : 'star', drag: 0 }));
  for (const t of ts) fx.burst(t.x, t.y, 10, { c: '#bff2ff', shape: 'smoke', speed: [40, 120], size: [30, 60], s1: 1.5, life: [0.8, 1.4] });
}
function vortex(fx: Fx, x: number, y: number, col: string, r = 160, dur = 1.0) {
  for (let i = 0; i < 60; i++) {
    const an = R(0, 6.28), d = R(r * 0.5, r);
    fx.emit(1, () => ({ x: x + Math.cos(an) * d, y: y + Math.sin(an) * d * 0.6, vx: -Math.sin(an) * 260 - Math.cos(an) * d * 1.2, vy: (Math.cos(an) * 260 - Math.sin(an) * d * 1.2) * 0.6, drag: 0.5, c: col, s0: R(5, 12), s1: 1, max: dur * R(0.6, 1), delay: R(0, dur * 0.4) }));
  }
  fx.add(dur, (g, k) => {
    g.globalCompositeOperation = 'source-over';
    const rr = r * 0.55 * Math.sin(Math.PI * k);
    const gr = g.createRadialGradient(x, y, 0, x, y, rr + 1);
    gr.addColorStop(0, '#000000'); gr.addColorStop(0.6, '#14041f'); gr.addColorStop(1, '#14041f00');
    g.globalAlpha = 0.9; g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rr + 1, (rr + 1) * 0.8, 0, 0, 6.29); g.fill();
  });
}
function notes(fx: Fx, b: Body, col: string) {
  for (let i = 0; i < 8; i++) fx.emit(1, () => ({ x: b.x + R(-50, 50), y: b.y - b.h * 0.3, vx: R(-80, 80), vy: -R(60, 160), shape: 'note', c: col, s0: 12, s1: 16, add: false, max: 1.1, delay: i * 0.06, a1: 0 }));
}
function shout(fx: Fx, b: Body, col: string, big = false) {
  sfx.shout();
  for (let i = 0; i < (big ? 4 : 3); i++) setTimeout(() => fx.ring(b.x, b.y - b.h * 0.25, 30, big ? 420 : 300, col, 0.55, 8, 0.8), i * 120);
  fx.shake(big ? 6 : 4, 0.3);
}
function sigil(fx: Fx, t: Body, col: string, dur = 1.0) {
  fx.add(dur, (g, k) => {
    g.globalCompositeOperation = 'lighter';
    const a = Math.sin(Math.PI * k), r = t.w * 0.55;
    g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 4;
    g.translate(t.x, t.feet); g.scale(1, 0.32); g.rotate(k * 3);
    g.beginPath(); g.arc(0, 0, r, 0, 6.29); g.stroke(); g.beginPath(); g.arc(0, 0, r * 0.78, 0, 6.29); g.stroke();
    g.beginPath(); for (let i = 0; i <= 5; i++) { const an = (i * 2 * 2 * Math.PI) / 5; g.lineTo(Math.cos(an) * r * 0.78, Math.sin(an) * r * 0.78); } g.stroke();
  }, true);
}
const allPts = (ts: Body[]) => ts;

// ---------- receitas ----------
type Recipe = (c: CastCtx) => Promise<CastOut | void>;
const shield = (c: CastCtx, b: Body, col = '#9fd0ff') => {
  c.fx.add(0.9, (g, k) => {
    g.globalCompositeOperation = 'lighter';
    const a = Math.sin(Math.PI * k) * 0.8, r = b.h * 0.42;
    g.globalAlpha = a * 0.35; g.fillStyle = col; g.beginPath(); g.ellipse(b.x, b.y, r * 0.7, r, 0, 0, 6.29); g.fill();
    g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 4; g.stroke();
    for (let i = 0; i < 6; i++) { const an = i * 1.047 + k; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + Math.cos(an) * r * 0.7, b.y + Math.sin(an) * r); g.globalAlpha = a * 0.3; g.stroke(); }
  });
};

const RX: Record<string, Recipe> = {
  // ===== Arqueiro =====
  flecha: async (c) => { await arrow(c, c.ts[0]); return { style: 'pierce' }; },
  flecha_fogo: async (c) => {
    if (c.evo) { await arrow(c, c.ts[0], 'fogo', { dur: 0.22 }); eruption(c.fx, c.ts[0], 1); await c.fx.travel({ x: 0, y: 0 }, { x: 0, y: 0 }, 0.25, () => {}); return { style: 'element', scale: 1.4, quiet: true }; }
    await arrow(c, c.ts[0], 'fogo'); return { style: 'element' };
  },
  chuva_flechas: async (c) => {
    const fx = c.fx, m = muzzle(c.a);
    for (let i = 0; i < 6; i++) { sfx.bow(); fx.travel(m, { x: m.x + 80 + i * 20, y: -80 }, 0.25, (g, x, y, ang) => drawArrow(g, x, y, ang, '#c83a2a')); await wait(50); }
    await wait(250);
    const waves = c.evo ? 2 : 1;
    for (let w = 0; w < waves; w++) {
      const ps: Promise<void>[] = [];
      for (const t of c.ts) for (let i = 0; i < (c.evo ? 9 : 6); i++) ps.push(wait(R(0, 260)).then(() => fx.travel({ x: t.x - 160 + R(-60, 60), y: -60 }, { x: t.x + R(-t.w * 0.35, t.w * 0.35), y: t.feet - R(0, t.h * 0.5) }, 0.32, (g, x, y, ang) => drawArrow(g, x, y, ang, c.evo ? '#ffe14a' : '#c83a2a', c.evo ? '#9fe0ff' : undefined, 46))).then(() => { sfx.arrowHit(); }));
      await Promise.all(ps);
    }
    return { style: 'pierce' };
  },
  olho_aguia: async (c) => { aura(c, c.a, '#ffe14a', c.evo); c.fx.burst(c.a.x + 20, c.a.top + 60, 12, { c: '#ffffff', shape: 'star', speed: [20, 100], size: [8, 16], life: [0.4, 0.8] }); sfx.buff(); await wait(500); },
  flecha_gelo: async (c) => {
    await arrow(c, c.ts[0], 'gelo');
    if (c.evo) { iceSpike(c.fx, c.ts[0], 1); await wait(250); return { style: 'element', scale: 1.3, quiet: true }; }
    return { style: 'element' };
  },
  grito_torcida: async (c) => { shout(c.fx, c.a, '#ffe14a', c.evo); notes(c.fx, c.a, '#ffe14a'); if (c.evo) for (let i = 0; i < 40; i++) c.fx.emit(1, () => ({ x: R(0, 800), y: -20, vx: R(-40, 40), vy: R(80, 200), ay: 60, shape: 'leaf', add: false, c: pick(['#ff5a5a', '#ffe14a', '#5ad04a', '#5ab8f0']), s0: 7, s1: 7, max: 2, delay: R(0, 0.6), vr: 10 })); sfx.buff(); await wait(500); },
  flecha_tripla: async (c) => {
    const els = c.evo ? ['fogo', 'gelo', 'raio', 'luz', 'fogo'] : ['fogo', 'gelo', 'raio'];
    await Promise.all(els.map((el, i) => wait(i * 110).then(() => arrow(c, c.ts[i % c.ts.length], el, { dur: 0.26 }))));
    return { style: 'element' };
  },
  // ===== Sniper =====
  tiro: async (c) => { await bullet(c, c.ts[0]); return { style: 'pierce' }; },
  mirar: async (c) => {
    const fx = c.fx, b = c.a;
    sfx.charge();
    fx.add(0.8, (g, k) => { g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.sin(Math.PI * k); g.strokeStyle = '#ff4a4a'; g.lineWidth = 3; const x = 1150, y = 450, r = 70 - k * 30; g.beginPath(); g.arc(x, y, r, 0, 6.29); g.moveTo(x - r - 20, y); g.lineTo(x + r + 20, y); g.moveTo(x, y - r - 20); g.lineTo(x, y + r + 20); g.stroke(); });
    aura(c, b, '#ff6a4a', c.evo); await wait(600);
  },
  tiro_cabeca: async (c) => {
    const t = c.ts[0];
    if (c.evo) charge(c, '#ff4a4a'), await wait(450);
    await bullet(c, { ...t, y: t.top + t.h * 0.2 }, { col: c.evo ? '#ff6a6a' : '#fff0b0', w: c.evo ? 8 : 5 });
    if (c.evo) { c.fx.flash('#ff2a2a', 0.25, 0.25); c.fx.emit(1, () => ({ x: t.x, y: t.top, shape: 'skull', c: '#ff6a6a', s0: 20, s1: 40, add: false, vy: -40, max: 0.9, a1: 0 })); }
    return { style: 'pierce', scale: 1.2 };
  },
  camuflagem: async (c) => { c.fx.burst(c.a.x, c.a.y, c.evo ? 40 : 24, { c: ['#5ad04a', '#2e9a3a', '#8fe05a'], shape: 'leaf', add: false, speed: [60, 220], size: [8, 14], life: [0.8, 1.4], drag: 1.5 }); sfx.nature(); c.fade(0.35, 900); if (c.evo) healFx(c.fx, c.a, '#8af07a'); await wait(600); },
  tiro_perfurante: async (c) => {
    const t = c.ts[0];
    charge(c, '#9fe0ff'); await wait(400);
    sfx.gun(); sfx.beam();
    const m = muzzle(c.a);
    c.fx.beam(m.x, m.y, 1640, c.evo ? m.y + 40 : t.y, '#9fe0ff', c.evo ? 18 : 10, 0.45);
    c.fx.shake(6, 0.3);
    await wait(120);
    return { style: 'pierce', scale: 1.1 };
  },
  foco_equipe: async (c) => { for (const b of [c.a, ...c.ts]) aura(c, b, '#ff9a4a', c.evo); sfx.buff(); await wait(600); },
  disparo_final: async (c) => {
    const t = c.ts[0], fx = c.fx, m = muzzle(c.a);
    const col = c.evo ? '#fff6b0' : '#ffb84a';
    fx.darken(0.5, 1.8);
    charge(c, col, true); await wait(c.evo ? 900 : 650);
    sfx.gun(); sfx.beam(); if (c.evo) sfx.explosion(true);
    fx.beam(m.x, m.y, c.evo ? 1640 : t.x, t.y, col, c.evo ? 60 : 28, 0.7);
    fx.flash('#ffffff', c.evo ? 0.8 : 0.5, 0.35); fx.shake(c.evo ? 18 : 10, 0.6);
    await wait(200);
    if (c.evo) { fx.ring(t.x, t.feet, 30, 600, '#fff6b0', 0.8, 16); fx.burst(t.x, t.y, 80, { c: ['#ffffff', '#fff6b0', '#ffe14a'], shape: 'spark', speed: [300, 1200], size: [3, 7], life: [0.4, 0.9], drag: 2 }); }
    return { style: 'element', scale: c.evo ? 1.8 : 1.4 };
  },
  // ===== Estilinguero =====
  pedrada: async (c) => { await stone(c, c.ts[0]); return { style: 'blunt' }; },
  pedra_venenosa: async (c) => { await stone(c, c.ts[0], c.evo ? '#6a2a8a' : '#4a8a3a', c.evo ? '#c86aff' : '#9af04a'); if (c.evo) c.fx.burst(c.ts[0].x, c.ts[0].y, 20, { c: ['#9af04a', '#c86aff'], shape: 'smoke', speed: [30, 140], size: [24, 44], s1: 1.6, life: [0.8, 1.4] }); sfx.poison(); return { style: 'element' }; },
  ricochete: async (c) => {
    let from = muzzle(c.a);
    const n = c.evo ? 6 : 3;
    sfx.sling();
    for (let i = 0; i < n; i++) {
      const t = c.ts[i % c.ts.length];
      const to = { x: t.x + R(-20, 20), y: t.y + R(-20, 20) };
      await c.fx.travel(from, to, 0.16, (g, x, y, _a, k) => drawStone(g, x, y, k, c.evo ? '#c8c8d8' : '#8a8a96'), { arc: 30, trail: (x, y) => c.fx.emit(1, () => ({ x, y, c: '#ffffff', s0: 4, max: 0.2, a0: 0.5 })) });
      sfx.rockHit(); c.fx.burst(to.x, to.y, 6, { c: '#ffffff', shape: 'spark', speed: [100, 300], size: [2, 4], life: [0.1, 0.25] });
      from = to;
    }
    return { style: 'blunt', quiet: true };
  },
  bomba_areia: async (c) => {
    const fx = c.fx, cx = c.ts.reduce((a, t) => a + t.x, 0) / c.ts.length;
    await fx.travel(muzzle(c.a), { x: cx, y: 420 }, 0.4, (g, x, y, _a, k) => drawStone(g, x, y, k, '#c8a86a', 12), { arc: 120 });
    sfx.explosion(false); sfx.whoosh(1.0, 0.4);
    for (const t of c.ts) fx.burst(t.x, t.y, c.evo ? 40 : 24, { c: ['#e8d8a8', '#c8a86a', '#a8885a'], shape: 'smoke', add: false, speed: [60, 260], size: [30, 60], s1: 1.8, life: [0.9, 1.6], drag: 1.2 });
    if (c.evo) for (let i = 0; i < 120; i++) fx.emit(1, () => ({ x: R(700, 1700), y: R(200, 720), vx: -R(500, 900), vy: R(-40, 40), c: '#d8c08a', s0: R(2, 4), max: R(0.6, 1.2), delay: R(0, 0.8), shape: 'dot', add: false, drag: 0 }));
    await wait(250);
    return { style: 'none' };
  },
  bolinha_gude: async (c) => {
    const col = c.evo ? '#c8ccd8' : '#4a8ad0';
    await c.fx.travel(muzzle(c.a), { x: c.ts[0].x, y: c.ts[0].y }, 0.24, (g, x, y) => {
      const gr = g.createRadialGradient(x - 3, y - 3, 1, x, y, 11); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, col); gr.addColorStop(1, '#1c2a4a');
      g.fillStyle = gr; g.strokeStyle = '#1c1424'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 11, 0, 6.29); g.fill(); g.stroke();
    }, { arc: 50 });
    sfx.metal();
    return { style: 'blunt', scale: c.evo ? 1.3 : 1 };
  },
  torcida_organizada: async (c) => { shout(c.fx, c.a, '#ff9a4a', c.evo); notes(c.fx, c.a, '#ffe14a'); for (let i = 0; i < 4; i++) setTimeout(() => { sfx.punch(); c.fx.shake(3, 0.1); }, i * 150); sfx.buff(); await wait(650); },
  chuva_pedras: async (c) => {
    const fx = c.fx, waves = c.evo ? 3 : 2, s = c.evo ? 1.8 : 1;
    for (let w = 0; w < waves; w++) {
      await Promise.all(c.ts.flatMap((t) => [0, 1, 2].map((i) => wait(R(0, 200)).then(() => fallOn(fx, t, (g, x, y, _a, k) => drawStone(g, x, y, k, c.evo ? '#7a6a5a' : '#8a8a96', 12 * s), 0.38, undefined, 120 + i * 30)).then(() => { sfx.rockHit(); fx.burst(t.x, t.feet - 10, 6, { c: '#a89878', shape: 'smoke', add: false, speed: [30, 120], size: [14, 24], s1: 1.6, life: [0.5, 0.9] }); }))));
    }
    if (c.evo) fx.shake(10, 0.5);
    return { style: 'blunt', quiet: true };
  },
  // ===== Espartano =====
  lanca: async (c) => { const back = await c.lunge(c.ts[0]); slashArc(c.fx, c.ts[0].x - 40, c.ts[0].y, '#ffffff', 60, 0.1, 8); sfx.slash(); return { back, style: 'pierce' }; },
  provocar: async (c) => { shout(c.fx, c.a, '#ff4a4a', c.evo); aura(c, c.a, '#ff4a4a', c.evo); await wait(500); },
  muralha: async (c) => { sfx.metal(); for (const b of [c.a, ...c.ts]) { shield(c, b, c.evo ? '#ffcf6a' : '#9fd0ff'); aura(c, b, c.evo ? '#ffcf6a' : '#9fd0ff'); } sfx.buff(); await wait(650); },
  investida_escudo: async (c) => { const back = await c.lunge(c.ts[0], 'dash'); c.fx.ring(c.ts[0].x, c.ts[0].y, 20, c.evo ? 260 : 170, '#ffe9b0', 0.35, 10, 1); sfx.heavy(); sfx.metal(); c.fx.shake(c.evo ? 12 : 7, 0.3); return { back, style: 'blunt', scale: c.evo ? 1.4 : 1 }; },
  folego_ferro: async (c) => { aura(c, c.a, c.evo ? '#ff4a6a' : '#ff8a6a', c.evo); healFx(c.fx, c.a, '#8af07a', c.evo); sfx.heartbeat(); sfx.heal(); await wait(600); },
  falange: async (c) => {
    const fx = c.fx;
    const back = await c.lunge(c.ts[0], 'dash');
    for (const t of c.ts) { slashArc(fx, t.x, t.y, c.evo ? '#ffcf6a' : '#ffffff', 70, 0.2, 10); sfx.slash(); await wait(90); }
    if (c.evo) { fx.ring(c.ts[0].x, c.ts[0].feet, 20, 600, '#ffcf6a', 0.5, 12); sfx.metal(); }
    return { back, style: 'pierce' };
  },
  lanca_lendaria: async (c) => {
    const t = c.ts[0], fx = c.fx;
    if (c.evo) {
      fx.darken(0.45, 1.6); sfx.charge(); await wait(400);
      await fx.travel({ x: t.x + 40, y: -200 }, { x: t.x, y: t.y }, 0.35, (g, x, y) => { g.translate(x, y); g.rotate(Math.PI / 2 + 0.1); drawOrb(g, fx, 0, 0, '#ffe14a', 30); g.strokeStyle = '#ffe9a0'; g.lineWidth = 8; g.beginPath(); g.moveTo(-160, 0); g.lineTo(0, 0); g.stroke(); });
      pillar(fx, t.x, t.feet, '#ffe14a', 120, 1.0); fx.flash('#fff6b0', 0.6, 0.35); fx.shake(16, 0.6); sfx.explosion(true); sfx.light();
      return { style: 'element', scale: 1.7, quiet: true };
    }
    aura(c, c.a, '#ffe14a'); await wait(300);
    const back = await c.lunge(t, 'dash'); fx.flash('#fff6b0', 0.35, 0.25); slashArc(fx, t.x - 40, t.y, '#ffe14a', 80, 0.1, 14); sfx.slash(); sfx.metal(); fx.shake(10, 0.4);
    return { back, style: 'pierce', scale: 1.4 };
  },
  // ===== Viking =====
  machadada: async (c) => { const back = await c.lunge(c.ts[0], 'jump'); slashArc(c.fx, c.ts[0].x, c.ts[0].y - 20, '#ffffff', 80, -0.2, 14); sfx.slash(); c.fx.shake(6, 0.25); return { back, style: 'slash' }; },
  furia: async (c) => { const fx = c.fx, b = c.a; sfx.shout(); sfx.fire(c.evo); for (let i = 0; i < (c.evo ? 60 : 35); i++) fx.emit(1, () => ({ x: b.x + R(-b.w * 0.35, b.w * 0.35), y: b.feet - R(0, b.h * 0.7), vy: -R(80, 220), c: pick(c.evo ? ['#ff2a2a', '#ff6a1a', '#ffcf4a'] : ['#ff4a2a', '#ff8a4a']), s0: R(12, 24), s1: 2, max: R(0.4, 0.9), delay: R(0, 0.6), drag: 0.5 })); fx.light(b.x, b.y, 260, '#ff3a1a', 0.9); await wait(650); },
  golpe_giratorio: async (c) => {
    const fx = c.fx, cx = c.ts.reduce((a, t) => a + t.x, 0) / c.ts.length, cy = c.ts.reduce((a, t) => a + t.y, 0) / c.ts.length;
    const back = await c.lunge({ ...c.ts[0], x: cx - 60, y: cy, feet: cy + 120 }, 'spin');
    for (let i = 0; i < (c.evo ? 5 : 3); i++) { slashArc(fx, cx, cy, c.evo ? '#cfeeff' : '#ffffff', 170 + i * 20, i * 2.1, 14); sfx.slash(); await wait(80); }
    if (c.evo) for (let i = 0; i < 60; i++) { const an = R(0, 6.28); fx.emit(1, () => ({ x: cx + Math.cos(an) * 200, y: cy + Math.sin(an) * 120, vx: -Math.sin(an) * 600, vy: Math.cos(an) * 360, c: '#cfeeff', shape: 'spark', s0: 4, max: 0.5, drag: 1 })); }
    return { back, style: 'slash' };
  },
  sede_sangue: async (c) => {
    const back = await c.lunge(c.ts[0], 'jump'); const t = c.ts[0], fx = c.fx;
    slashArc(fx, t.x, t.y - 20, '#ff3a4a', c.evo ? 110 : 85, -0.2, 16); sfx.slash(); fx.shake(8, 0.3);
    setTimeout(() => { for (let i = 0; i < (c.evo ? 20 : 12); i++) fx.emit(1, () => ({ x: t.x + R(-30, 30), y: t.y + R(-30, 30), vx: -R(300, 600), vy: R(-200, 50), drag: 2.5, c: '#ff3a4a', s0: 9, s1: 3, max: 0.8, delay: R(0, 0.3) })); }, 200);
    return { back, style: 'slash', scale: c.evo ? 1.3 : 1 };
  },
  grito_guerra: async (c) => { shout(c.fx, c.a, '#ff6a2a', c.evo); for (const b of [c.a, ...c.ts]) aura(c, b, '#ff6a2a'); if (c.evo) { sfx.metal(); for (const b of c.ts) shield(c, b, '#ffcf6a'); } await wait(600); },
  ira_trovao: async (c) => {
    const fx = c.fx; fx.darken(0.5, 1.4); await wait(250);
    if (c.evo) { await fx.travel({ x: 1000, y: -100 }, { x: 1000, y: -100 }, 0.1, () => {}); fx.flash('#cfeeff', 0.6, 0.2); }
    for (const t of c.ts) { fx.bolt(t.x + R(-40, 40), -20, t.x, t.y, '#bfe6ff', 0.45, c.evo ? 12 : 7, c.evo ? 5 : 3); if (c.evo) fx.bolt(t.x + R(-80, 80), -20, t.x + R(-30, 30), t.feet, '#ffffff', 0.35, 6, 2); fx.light(t.x, t.y, 260, '#9fe0ff', 0.4); await wait(70); }
    sfx.thunder(c.evo); fx.flash('#ffffff', 0.45, 0.2); fx.shake(c.evo ? 14 : 9, 0.5);
    return { style: 'element', scale: c.evo ? 1.4 : 1.1, quiet: true };
  },
  ragnarok: async (c) => {
    const fx = c.fx; fx.darken(0.6, 2.2); sfx.shout(); await wait(400);
    if (c.evo) { for (const t of c.ts) { eruption(fx, t, 1.1); await wait(160); } }
    else await Promise.all(c.ts.map((t, i) => wait(i * 150).then(() => fallOn(fx, t, meteorDraw(fx, 1), 0.45, meteorTrail(fx, 1))).then(() => { sfx.explosion(true); fx.shake(14, 0.4); fx.light(t.x, t.y, 300, '#ff6a1a', 0.5); })));
    return { style: 'element', scale: 1.5, quiet: true };
  },
  // ===== Lutador =====
  soco: async (c) => { const back = await c.lunge(c.ts[0]); return { back, style: 'punch' }; },
  combo: async (c) => { const back = await c.lunge(c.ts[0]); return { back, style: 'punch' }; },
  postura_contra: async (c) => { aura(c, c.a, '#ffe14a', c.evo); if (c.evo) aura(c, c.a, '#ff9a2a', true); sfx.buff(); sfx.shout(); await wait(550); },
  gancho: async (c) => { const back = await c.lunge(c.ts[0], 'dash'); const t = c.ts[0]; c.fx.burst(t.x, t.y + 30, c.evo ? 30 : 16, { c: c.evo ? EL_COL.fogo : ['#ffffff', '#ffe9b0'], shape: 'spark', speed: [300, 800], size: [3, 6], life: [0.2, 0.5], angle: -Math.PI / 2, spread: 0.5 }); if (c.evo) c.fx.flash('#ffb84a', 0.3, 0.2); return { back, style: 'punch', scale: c.evo ? 1.5 : 1.15 }; },
  chave_braco: async (c) => { const back = await c.lunge(c.ts[0], 'dash'); sfx.punch(); c.fx.shake(5, 0.4); await wait(200); sfx.debuff(); return { back, style: 'punch' }; },
  cotoveladas: async (c) => { const back = await c.lunge(c.ts[0], 'dash'); return { back, style: 'punch' }; },
  nocaute: async (c) => {
    const fx = c.fx; aura(c, c.a, c.evo ? '#ffe14a' : '#ff6a2a', true); charge(c, c.evo ? '#ffe14a' : '#ff6a2a', c.evo); await wait(600);
    const back = await c.lunge(c.ts[0], 'dash'); const t = c.ts[0];
    fx.flash('#ffffff', 0.6, 0.25); fx.shake(c.evo ? 20 : 13, 0.6); sfx.heavy(); sfx.explosion(c.evo);
    fx.ring(t.x, t.y, 20, c.evo ? 520 : 320, c.evo ? '#ffe14a' : '#ffffff', 0.5, 14, 1);
    if (c.evo) fx.burst(t.x, t.y, 60, { c: ['#ffe14a', '#ffffff'], shape: 'star', speed: [200, 700], size: [8, 16], life: [0.5, 1] });
    return { back, style: 'punch', scale: c.evo ? 1.9 : 1.5 };
  },
  // ===== Enfermeira =====
  prancheta: async (c) => { const back = await c.lunge(c.ts[0]); return { back, style: 'blunt' }; },
  curativo: async (c) => { sfx.heal(); for (const b of c.ts) healFx(c.fx, b, c.evo ? '#ff8ac8' : '#8af07a', c.evo); await wait(400); },
  primeiros_socorros: async (c) => { sfx.heal(); for (const b of c.ts) { healFx(c.fx, b, '#8af07a', c.evo); if (c.evo) c.fx.ring(b.x, b.feet, 20, 160, '#ff6a6a', 0.6, 6); } await wait(450); },
  injecao_animo: async (c) => { sfx.zap(); sfx.heal(); for (const b of c.ts) { healFx(c.fx, b, '#7ad0ff'); if (c.evo) c.fx.bolt(b.x - 40, b.top + 40, b.x + 30, b.feet - 40, '#9fe0ff', 0.25, 4, 1); } await wait(400); },
  desfibrilador: async (c) => { for (const b of c.ts) { c.fx.bolt(b.x - 60, b.y - 40, b.x + 60, b.y + 20, '#9fe0ff', 0.3, 6, 2); c.fx.flash('#cfeeff', 0.3, 0.15); sfx.zap(); sfx.heartbeat(); await wait(300); if (c.evo) pillar(c.fx, b.x, b.feet, '#fff6b0', 80, 0.9); healFx(c.fx, b, '#fff6b0', true); } sfx.heal(); await wait(400); },
  vacina: async (c) => { sfx.buff(); for (const b of c.ts) { aura(c, b, c.evo ? '#7af0e0' : '#7ab8ff'); c.fx.burst(b.x, b.y, 10, { c: '#9af0c8', shape: 'bubble', add: false, speed: [20, 80], size: [5, 10], life: [0.6, 1.1], grav: -100 }); } await wait(550); },
  plantao_milagroso: async (c) => { c.fx.darken(0.3, 1.4); sfx.light(); for (const b of c.ts) { pillar(c.fx, b.x, b.feet, c.evo ? '#fff6b0' : '#c8ffc8', 90, 1.0); healFx(c.fx, b, '#c8ffc8', true); } if (c.evo) for (let i = 0; i < 40; i++) c.fx.emit(1, () => ({ x: R(0, 900), y: -20, vy: R(60, 140), vx: R(-20, 20), shape: 'leaf', add: false, c: '#ffffff', s0: 8, s1: 6, max: 2.2, delay: R(0, 0.8), vr: 4 })); sfx.heal(); await wait(800); },
  // ===== Maga =====
  cajado: async (c) => { const back = await c.lunge(c.ts[0]); c.fx.burst(c.ts[0].x, c.ts[0].y, 12, { c: ['#9fd0ff', '#c77dff'], shape: 'star', speed: [60, 220], size: [6, 12], life: [0.3, 0.7] }); return { back, style: 'blunt' }; },
  bola_fogo: async (c) => {
    const t = c.ts[0], fx = c.fx;
    if (c.evo) {
      // sopro do dragão: jato contínuo de fogo do cajado até o alvo
      const m = muzzle(c.a); sfx.fire(true);
      fx.light(m.x, m.y, 160, '#ff8a1a', 1.2);
      for (let i = 0; i < 150; i++) fx.emit(1, () => { const k = R(0, 1); return { x: m.x, y: m.y, vx: (t.x - m.x) * R(1.4, 1.9), vy: (t.y - m.y) * R(1.4, 1.9) + R(-120, 120), drag: 1.2, c: pick(EL_COL.fogo), s0: R(10, 18), s1: R(36, 60) * (1 - k * 0.5), a1: 0, max: R(0.45, 0.7), delay: R(0, 0.75) }; });
      await wait(650);
      fx.shake(8, 0.6);
      return { style: 'element', scale: 1.5 };
    }
    sfx.fire(false); await orb(c, t, 'fogo', 26); return { style: 'element' };
  },
  nevasca: async (c) => {
    blizzard(c.fx, c.ts, c.evo ? 1.6 : 1); await wait(650);
    if (c.evo) { for (const t of c.ts) { iceSpike(c.fx, t, 0.8); await wait(80); } return { style: 'element', scale: 1.2, quiet: true }; }
    return { style: 'element' };
  },
  brilho_curativo: async (c) => { sfx.light(); for (const b of c.ts) { healFx(c.fx, b, '#fff6b0', c.evo); c.fx.burst(b.x, b.y, 12, { c: '#ffffff', shape: 'star', speed: [40, 160], size: [6, 12], life: [0.5, 1] }); } await wait(400); },
  relampago: async (c) => {
    const t = c.ts[0], fx = c.fx; fx.darken(0.35, 1.0); await wait(180);
    const n = c.evo ? 4 : 1;
    for (let i = 0; i < n; i++) { fx.bolt(t.x + R(-60, 60), -20, t.x + R(-15, 15), t.y, '#bfe6ff', 0.4, c.evo ? 10 : 8, 3); fx.light(t.x, t.y, 280, '#9fe0ff', 0.35); fx.flash('#ffffff', 0.35, 0.12); sfx.thunder(c.evo); await wait(110); }
    fx.shake(c.evo ? 12 : 8, 0.4);
    return { style: 'element', scale: c.evo ? 1.4 : 1.1, quiet: true };
  },
  meteoro: async (c) => {
    const fx = c.fx; fx.darken(0.45, 1.8); sfx.charge(); await wait(300);
    const waves = c.evo ? 2 : 1;
    for (let w = 0; w < waves; w++) {
      await Promise.all(c.ts.map((t, i) => wait(i * 140 + R(0, 80)).then(() => fallOn(fx, t, meteorDraw(fx, c.evo ? 1.3 : 1), 0.5, meteorTrail(fx, c.evo ? 1.3 : 1))).then(() => { sfx.explosion(true); fx.shake(12, 0.4); fx.decal(t.x, t.feet, 140, 32, '#1a0806', 3, 0.6); fx.light(t.x, t.y, 320, '#ff6a1a', 0.5); })));
    }
    return { style: 'element', scale: 1.5, quiet: true };
  },
  tempestade_elemental: async (c) => {
    const fx = c.fx; fx.darken(0.45, 1.6); vortex(fx, c.a.x + 60, c.a.top + 60, '#c77dff', 120, 0.8); sfx.charge(); await wait(500);
    return { style: 'element', scale: c.evo ? 1.3 : 1.1 };
  },
  // ===== Bruxa =====
  vassourada: async (c) => { const back = await c.lunge(c.ts[0]); c.fx.burst(c.ts[0].x, c.ts[0].y, 12, { c: ['#c77dff', '#8a3adf'], speed: [60, 220], size: [6, 12], life: [0.3, 0.7] }); return { back, style: 'blunt' }; },
  maldicao: async (c) => { for (const t of c.ts) { sigil(c.fx, t, c.evo ? '#ff3a8a' : '#c77dff', 1.1); c.fx.emit(1, () => ({ x: t.x, y: t.top + 20, shape: 'skull', c: c.evo ? '#ff6aa8' : '#c77dff', s0: 16, s1: c.evo ? 40 : 26, add: false, vy: -30, max: 1.1, a1: 0 })); } sfx.shadow(); await wait(600); return { style: 'element' }; },
  drenar_vida: async (c) => {
    const t = c.ts[0], fx = c.fx, m = muzzle(c.a);
    sfx.shadow(); fx.beam(m.x, m.y, t.x, t.y, c.evo ? '#ff3a6a' : '#8a3adf', c.evo ? 14 : 9, 0.7); await wait(250);
    for (let i = 0; i < (c.evo ? 30 : 18); i++) fx.emit(1, () => ({ x: t.x + R(-30, 30), y: t.y + R(-30, 30), vx: (m.x - t.x) * 1.6, vy: (m.y - t.y) * 1.6 + R(-80, 80), drag: 1.2, c: '#ff3a4a', s0: 8, s1: 3, max: 0.7, delay: R(0, 0.4) }));
    if (c.evo) for (let i = 0; i < 12; i++) fx.emit(1, () => ({ x: t.x, y: t.y - 40, vx: R(-300, -100), vy: R(-200, 50), c: '#2a0a3a', shape: 'leaf', add: false, s0: 10, s1: 6, max: 0.8, vr: 20, delay: R(0, 0.3) }));
    return { style: 'element' };
  },
  praga: async (c) => {
    const fx = c.fx; sfx.shadow(); sfx.poison();
    for (const t of c.ts) { fx.burst(t.x, t.feet - 20, c.evo ? 30 : 18, { c: c.evo ? ['#1a0a1a', '#3a1a2a'] : ['#4a6a2a', '#5a2a6a'], shape: 'smoke', add: false, speed: [30, 120], size: [36, 64], s1: 1.8, life: [1, 1.6], grav: -50 }); fx.burst(t.x, t.y, 14, { c: ['#9af04a', '#c86aff'], shape: 'bubble', add: false, speed: [20, 90], size: [4, 10], life: [0.7, 1.2], grav: -90 }); if (c.evo) fx.emit(1, () => ({ x: t.x, y: t.top + 30, shape: 'skull', c: '#9af04a', s0: 18, s1: 30, add: false, vy: -30, max: 1, a1: 0 })); }
    await wait(500);
    return { style: 'element' };
  },
  feitico_sono: async (c) => {
    const fx = c.fx; sfx.sleep();
    for (const t of c.ts) { for (let i = 0; i < 18; i++) fx.emit(1, () => ({ x: t.x + R(-80, 80), y: t.top - R(0, 60), vy: R(30, 80), c: pick(['#c8b0ff', '#9fd0ff']), s0: R(4, 8), max: 1.2, delay: R(0, 0.5), drag: 0.5 })); if (c.evo) fx.light(t.x, t.y, 200, '#8a7aff', 1.0); }
    if (c.evo) fx.darken(0.4, 1.2);
    await wait(600);
    return { style: 'none' };
  },
  caldeirao: async (c) => { const fx = c.fx; sfx.poison(); sfx.heal(); for (const b of c.ts) { fx.burst(b.x, b.feet, c.evo ? 26 : 16, { c: c.evo ? ['#c77dff', '#7af0e0'] : ['#9af04a', '#7af0e0'], shape: 'bubble', add: false, speed: [20, 80], size: [6, 14], life: [0.8, 1.4], grav: -160 }); healFx(fx, b, '#9af04a'); } await wait(550); },
  ruina: async (c) => {
    const t = c.ts[0], fx = c.fx; fx.darken(0.6, 2.0); sfx.shadow();
    vortex(fx, t.x, t.y, c.evo ? '#ff5ae0' : '#c77dff', c.evo ? 260 : 170, c.evo ? 1.3 : 0.9); await wait(c.evo ? 1100 : 750);
    fx.flash('#2a0a3a', 0.5, 0.25); fx.ring(t.x, t.y, 20, c.evo ? 500 : 300, '#c77dff', 0.5, 14, 1); sfx.explosion(c.evo); fx.shake(c.evo ? 16 : 10, 0.5);
    return { style: 'element', scale: c.evo ? 1.7 : 1.3 };
  },
  // ===== Comuns / mascotes =====
  defender: async (c) => { shield(c, c.a); sfx.metal(); await wait(400); },
  fugir: async (c) => { sfx.whoosh(0.5, 0.3); c.fx.burst(c.a.x, c.a.feet, 20, { c: '#d8c8a8', shape: 'smoke', add: false, speed: [40, 200], size: [20, 40], s1: 1.6, life: [0.6, 1] }); await wait(300); },
  ronronar: async (c) => { sfx.heal(); for (const b of c.ts) healFx(c.fx, b, '#ffc8e0'); await wait(450); },
  escudo_fofo: async (c) => { for (const b of c.ts) shield(c, b, '#ffd8a8'); sfx.buff(); await wait(450); },
  farejar: async (c) => { for (const t of c.ts) sigil(c.fx, t, '#ffe14a', 0.8); sfx.buff(); await wait(450); },
  luz_magica: async (c) => { sfx.light(); for (const b of c.ts) healFx(c.fx, b, '#7ad0ff'); await wait(400); },
  brilho_cegante: async (c) => { c.fx.flash('#ffffff', 0.7, 0.4); sfx.light(); await wait(350); },
  bencao: async (c) => { sfx.light(); for (const b of c.ts) aura(c, b, '#c77dff'); await wait(450); },
  noz_energetica: async (c) => { sfx.heal(); for (const b of c.ts) { healFx(c.fx, b); aura(c, b, '#ff6a4a'); } await wait(450); },
  roubar: async (c) => { const back = await c.lunge(c.ts[0], 'dash'); sfx.whoosh(0.2, 0.3); return { back, style: 'none' }; },
  distrair: async (c) => { notes(c.fx, c.a, '#ffe14a'); sfx.stun(); await wait(400); },
};

// ---------- monstros ----------
const MON: Record<string, Recipe> = {
  m_pulo: async (c) => { const back = await c.lunge(c.ts[0], 'jump'); return { back, style: 'blunt' }; },
  m_gosma: async (c) => { sfx.poison(); await orb(c, c.ts[0], 'natureza', 18); return { style: 'element' }; },
  m_gosma_gelo: async (c) => { await orb(c, c.ts[0], 'gelo', 18); return { style: 'element' }; },
  m_espinhos: async (c) => { await Promise.all(c.ts.map((t) => Promise.all([0, 1, 2].map((i) => wait(i * 90).then(() => c.fx.travel({ x: t.x + 300, y: -40 }, { x: t.x + R(-30, 30), y: t.y }, 0.35, (g, x, y, ang) => { g.translate(x, y); g.rotate(ang); g.fillStyle = '#3a6a2a'; g.strokeStyle = '#1c1424'; g.lineWidth = 2; g.beginPath(); g.moveTo(16, 0); g.lineTo(-12, -5); g.lineTo(-12, 5); g.closePath(); g.fill(); g.stroke(); })))))); sfx.nature(); return { style: 'element' }; },
  m_esporos: async (c) => { for (const t of c.ts) c.fx.burst(t.x, t.y, 16, { c: ['#e8c8ff', '#c8b0ff'], shape: 'smoke', add: false, speed: [20, 90], size: [24, 40], s1: 1.6, life: [0.8, 1.3] }); sfx.sleep(); await wait(400); return { style: 'element' }; },
  m_esporos_toxicos: async (c) => { for (const t of c.ts) c.fx.burst(t.x, t.y, 16, { c: ['#9af04a', '#c86aff'], shape: 'smoke', add: false, speed: [20, 90], size: [24, 40], s1: 1.6, life: [0.8, 1.3] }); sfx.poison(); await wait(400); return { style: 'element' }; },
  m_uivo: async (c) => { shout(c.fx, c.a, '#8a3adf'); aura(c, c.a, '#ff4a4a'); await wait(450); },
  m_grito_sonico: async (c) => { shout(c.fx, c.a, '#c8b0ff', true); await wait(250); return { style: 'element' }; },
  m_enxame: async (c) => { const fx = c.fx; for (const t of c.ts) for (let i = 0; i < 20; i++) fx.emit(1, () => ({ x: c.a.x, y: c.a.y, vx: (t.x - c.a.x) * R(1.6, 2.2), vy: (t.y - c.a.y) * R(1.6, 2.2) + R(-100, 100), drag: 1.5, c: '#2a2a1a', shape: 'dot', add: false, s0: 3, s1: 3, max: 0.7, delay: R(0, 0.3) })); sfx.whoosh(0.6, 0.2); await wait(500); return { style: 'bite' }; },
  m_polen: async (c) => { for (const t of c.ts) c.fx.burst(t.x, t.y, 20, { c: ['#ffe14a', '#fff6b0'], speed: [20, 120], size: [4, 8], life: [0.8, 1.3], grav: 30 }); sfx.nature(); await wait(400); return { style: 'element' }; },
  m_pedregulho: async (c) => { await stone(c, c.ts[0], '#7a7a86', undefined, 20); return { style: 'blunt', scale: 1.2 }; },
  m_endurecer: async (c) => { shield(c, c.a, '#c8b8a8'); sfx.metal(); await wait(400); },
  m_terremoto: async (c) => { c.fx.shake(14, 0.8); sfx.heavy(); sfx.explosion(); for (const t of c.ts) c.fx.burst(t.x, t.feet, 14, { c: ['#8a7a6a', '#6a5a4a'], c2: '#1c1424', shape: 'rock', add: false, speed: [200, 500], size: [5, 10], life: [0.6, 1], grav: 1200, angle: -Math.PI / 2, spread: 0.8 }); await wait(350); return { style: 'blunt', quiet: true }; },
  m_raizes: async (c) => { sfx.shadow(); for (const t of c.ts) { sigil(c.fx, t, '#8a3adf', 0.8); c.fx.burst(t.x, t.feet, 14, { c: '#3a1a4a', shape: 'leaf', add: false, speed: [100, 300], size: [6, 12], life: [0.5, 0.9], angle: -Math.PI / 2, spread: 0.5, grav: 400 }); } await wait(400); return { style: 'element' }; },
  m_semente: async (c) => { sfx.shadow(); await orb(c, c.ts[0], 'sombra', 22); return { style: 'element' }; },
  m_galhada: async (c) => { const back = await c.lunge(c.ts[0], 'dash'); slashArc(c.fx, c.ts[0].x, c.ts[0].y, '#c77dff', 120, 2.6, 18); sfx.heavy(); c.fx.shake(12, 0.4); return { back, style: 'blunt', scale: 1.4 }; },
};

/** Executa a animação da ação; devolve como os acertos seguintes devem aparecer. */
export async function cast(id: string, anim: string, kind: string, c: CastCtx): Promise<CastOut> {
  const base = id.endsWith('_evo') ? id.slice(0, -4) : id;
  const r = RX[base] ?? MON[base];
  if (r) return (await r(c)) ?? {};
  if (id === 'team') return teamCast(c);
  if (id.startsWith('item:')) {
    if (anim === 'projectile') { await orb(c, c.ts[0] ?? c.a, c.el, 22); return { style: 'element' }; }
    sfx.heal(); for (const b of c.ts) healFx(c.fx, b, '#8af07a'); await wait(350); return {};
  }
  // genéricos (monstros e o resto)
  if (anim === 'melee' && c.ts[0]) {
    const back = await c.lunge(c.ts[0], c.a.side === 'enemy' && Math.random() < 0.4 ? 'jump' : 'dash');
    if (c.a.side === 'enemy') { for (let i = 0; i < 3; i++) slashArc(c.fx, c.ts[0].x + (i - 1) * 18, c.ts[0].y, '#ffffff', 50, 2.5 + i * 0.1, 5); sfx.bite(); }
    return { back, style: c.a.side === 'enemy' ? 'bite' : 'slash' };
  }
  if (anim === 'projectile' && c.ts[0]) { await orb(c, c.ts[0], c.el, 18); return { style: 'element' }; }
  if (anim === 'multi' || anim === 'magic') { charge(c, (EL_COL[c.el] ?? EL_COL.fisico)[1]); await wait(400); return { style: 'element' }; }
  if (kind === 'heal' || anim === 'heal') { sfx.heal(); for (const b of c.ts) healFx(c.fx, b); await wait(400); return {}; }
  sfx.buff(); for (const b of c.ts.length ? c.ts : [c.a]) aura(c, b, '#ffe14a'); await wait(400);
  return {};
}

async function teamCast(c: CastCtx): Promise<CastOut> {
  const fx = c.fx;
  fx.darken(0.55, 2.6);
  sfx.charge();
  fx.flash('#ffe14a', 0.4, 0.3);
  await wait(350);
  for (const t of allPts(c.ts)) { fx.bolt(t.x, -20, t.x, t.y, '#ffe9a0', 0.5, 10, 4); fx.light(t.x, t.y, 300, '#ffcf4a', 0.6); }
  sfx.thunder(true);
  await wait(250);
  for (const t of c.ts) { pillar(fx, t.x, t.feet, '#ffcf6a', 110, 1.0); }
  sfx.explosion(true); fx.shake(18, 0.8); fx.flash('#ffffff', 0.7, 0.35);
  await wait(300);
  return { style: 'element', scale: 1.6 };
}

/** Efeito de cada acerto conforme o estilo da habilidade. */
export function hitFx(fx: Fx, t: Body, el: string, style: HitStyle, crit: boolean, scale: number, quiet = false) {
  const s = scale * (crit ? 1.35 : 1) * (t.boss ? 1.3 : 1);
  const x = t.x + R(-t.w * 0.12, t.w * 0.12), y = t.y + R(-t.h * 0.1, t.h * 0.1);
  if (style === 'none') return;
  if (el !== 'fisico' || style === 'element') impact(fx, x, y, el, s, t.feet);
  else {
    impact(fx, x, y, 'fisico', s * 0.9);
    if (style === 'slash') slashArc(fx, x, y, '#ffffff', 60 * s, R(-1, 1), 8);
    if (style === 'punch') { fx.burst(x, y, 10, { c: '#ffe9b0', shape: 'star', speed: [100, 260], size: [6, 12], life: [0.2, 0.45] }); fx.ring(x, y, 10, 80 * s, '#ffe9b0', 0.2, 8, 1); }
    if (style === 'bite') for (let i = 0; i < 3; i++) slashArc(fx, x + (i - 1) * 16, y, '#ffffff', 40, 2.6, 4);
  }
  if (crit) { fx.flash('#ffffff', 0.3, 0.12); fx.ring(x, y, 20, 200, '#ffe14a', 0.3, 10, 1); }
  fx.shake(Math.min(16, (crit ? 9 : 4) * s), crit ? 0.35 : 0.2);
  if (quiet) return;
  if (el !== 'fisico') elementSound(el, crit || s > 1.3);
  else if (style === 'pierce') sfx.arrowHit();
  else if (style === 'slash') { sfx.slash(); sfx.heavy(); }
  else if (style === 'blunt') sfx.rockHit();
  else if (style === 'bite') sfx.bite();
  else sfx.hit(crit);
  if (crit) sfx.metal();
}

export { EL_LIST };
