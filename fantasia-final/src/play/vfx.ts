// Motor de efeitos visuais da batalha: partículas em canvas (brilho aditivo, fumaça, faíscas, estilhaços,
// folhas, bolhas), raios, feixes, ondas de choque, luzes, marcas no chão, tremor de câmera e flashes.

export interface Pt { x: number; y: number }
type Shape = 'glow' | 'smoke' | 'spark' | 'shard' | 'leaf' | 'ring' | 'plus' | 'star' | 'z' | 'rock' | 'bubble' | 'dot' | 'skull' | 'note';
export interface P {
  x: number; y: number; vx: number; vy: number; ax: number; ay: number; drag: number;
  life: number; max: number; s0: number; s1: number; a0: number; a1: number;
  c: string; c2?: string; add: boolean; shape: Shape; rot: number; vr: number; flat?: number; delay?: number;
}
interface Obj { t: number; dur: number; draw: (g: CanvasRenderingContext2D, k: number, t: number) => void; under?: boolean }

const R = (a: number, b: number) => a + Math.random() * (b - a);
const TAU = Math.PI * 2;
export const ease = { out: (k: number) => 1 - (1 - k) * (1 - k), in: (k: number) => k * k, inOut: (k: number) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2) };

const sprites = new Map<string, HTMLCanvasElement>();
function glowSprite(color: string, soft = false): HTMLCanvasElement {
  const key = color + (soft ? 's' : '');
  let c = sprites.get(key);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  if (soft) { gr.addColorStop(0, color); gr.addColorStop(0.5, color + '88'); gr.addColorStop(1, color + '00'); }
  else { gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.18, color); gr.addColorStop(0.5, color + '55'); gr.addColorStop(1, color + '00'); }
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  sprites.set(key, c);
  return c;
}

export class Fx {
  cv: HTMLCanvasElement;
  g: CanvasRenderingContext2D;
  ps: P[] = [];
  objs: Obj[] = [];
  raf = 0;
  last = performance.now();
  now = 0;
  shakeP = 0; shakeT = 0;
  alive = true;
  ambient: (() => void) | null = null;
  ambT = 0;

  constructor(host: HTMLElement, private shakeEl: HTMLElement) {
    this.cv = document.createElement('canvas');
    this.cv.width = 1600; this.cv.height = 900;
    this.cv.className = 'fxcanvas';
    host.prepend(this.cv);
    this.g = this.cv.getContext('2d')!;
    const loop = (t: number) => {
      if (!this.alive) return;
      const dt = Math.min(0.05, (t - this.last) / 1000);
      this.last = t;
      this.step(dt);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  destroy() { this.alive = false; cancelAnimationFrame(this.raf); this.cv.remove(); }

  // ---------- partículas ----------
  emit(n: number, f: (i: number) => Partial<P>) {
    for (let i = 0; i < n; i++) {
      const o = f(i);
      const life = o.max ?? 1;
      this.ps.push({
        x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0, drag: 0, s0: 8, s1: 0, a0: 1, a1: 0, c: '#fff', add: true, shape: 'glow', rot: 0, vr: 0,
        ...o, life, max: life,
      } as P);
    }
  }
  burst(x: number, y: number, n: number, o: { c: string | string[]; speed?: [number, number]; size?: [number, number]; life?: [number, number]; grav?: number; shape?: Shape; add?: boolean; up?: number; spread?: number; angle?: number; drag?: number; s1?: number; c2?: string; flat?: number }) {
    this.emit(n, () => {
      const a = (o.angle ?? 0) + (o.spread != null ? R(-o.spread, o.spread) : R(0, TAU));
      const sp = R(...(o.speed ?? [80, 300]));
      const s = R(...(o.size ?? [6, 16]));
      return {
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * (o.flat ?? 1) - (o.up ?? 0), ay: o.grav ?? 0, drag: o.drag ?? 1.5,
        s0: s, s1: o.s1 != null ? s * o.s1 : 0, max: R(...(o.life ?? [0.4, 0.9])), c: Array.isArray(o.c) ? o.c[Math.floor(Math.random() * o.c.length)] : o.c,
        c2: o.c2, shape: o.shape ?? 'glow', add: o.add ?? true, rot: R(0, TAU), vr: R(-8, 8),
      };
    });
  }
  add(dur: number, draw: Obj['draw'], under = false) { this.objs.push({ t: 0, dur, draw, under }); }

  // ---------- câmera ----------
  shake(power: number, dur = 0.3) { if (power > this.shakeP * (this.shakeT > 0 ? 1 : 0)) { this.shakeP = power; this.shakeT = dur; } }
  flash(color = '#fff', a = 0.7, dur = 0.25) {
    this.add(dur, (g, k) => { g.globalCompositeOperation = 'source-over'; g.globalAlpha = a * (1 - k); g.fillStyle = color; g.fillRect(0, 0, 1600, 900); });
  }
  darken(a = 0.45, dur = 1.2) {
    this.add(dur, (g, k) => { g.globalCompositeOperation = 'source-over'; g.globalAlpha = a * Math.sin(Math.PI * Math.min(1, k * 1.2)); g.fillStyle = '#0a0414'; g.fillRect(0, 0, 1600, 900); }, true);
  }
  light(x: number, y: number, r: number, color: string, dur = 0.35, a = 1) {
    const sp = glowSprite(color, true);
    this.add(dur, (g, k) => { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * (1 - k) * (1 - k); const rr = r * (0.8 + 0.4 * k); g.drawImage(sp, x - rr, y - rr, rr * 2, rr * 2); });
  }
  decal(x: number, y: number, rx: number, ry: number, color: string, dur = 2.5, a = 0.5) {
    this.add(dur, (g, k) => {
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = a * (k < 0.1 ? k / 0.1 : 1 - (k - 0.1) / 0.9);
      const gr = g.createRadialGradient(x, y, 0, x, y, rx);
      gr.addColorStop(0, color); gr.addColorStop(1, color + '00');
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill();
    }, true);
  }
  ring(x: number, y: number, r0: number, r1: number, color: string, dur = 0.45, w = 8, flat = 0.35) {
    this.add(dur, (g, k) => {
      const e = ease.out(k), r = r0 + (r1 - r0) * e;
      g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - k; g.strokeStyle = color; g.lineWidth = w * (1 - k * 0.7);
      g.beginPath(); g.ellipse(x, y, r, r * flat, 0, 0, TAU); g.stroke();
    });
  }
  /** Raio com galhos que tremem. */
  bolt(x1: number, y1: number, x2: number, y2: number, color = '#bfe6ff', dur = 0.35, w = 6, branches = 3) {
    const seg = (ax: number, ay: number, bx: number, by: number, n: number, jit: number) => {
      const pts: Pt[] = [{ x: ax, y: ay }];
      for (let i = 1; i < n; i++) { const t = i / n; pts.push({ x: ax + (bx - ax) * t + R(-jit, jit), y: ay + (by - ay) * t + R(-jit * 0.4, jit * 0.4) }); }
      pts.push({ x: bx, y: by });
      return pts;
    };
    let paths: Pt[][] = [];
    const regen = () => {
      paths = [seg(x1, y1, x2, y2, 14, 34)];
      for (let b = 0; b < branches; b++) { const p = paths[0][Math.floor(R(3, 11))]; paths.push(seg(p.x, p.y, p.x + R(-120, 120), p.y + R(40, 160), 6, 18)); }
    };
    regen();
    let lastRe = 0;
    this.add(dur, (g, k, t) => {
      if (t - lastRe > 0.05) { regen(); lastRe = t; }
      g.globalCompositeOperation = 'lighter';
      for (const [i, p] of paths.entries()) {
        for (const [lw, col, al] of [[w * 3.2, color, 0.25], [w, color, 0.9], [w * 0.35, '#ffffff', 1]] as [number, string, number][]) {
          g.globalAlpha = al * (1 - k) * (i ? 0.6 : 1);
          g.strokeStyle = col; g.lineWidth = lw * (i ? 0.5 : 1); g.lineJoin = 'round';
          g.beginPath(); g.moveTo(p[0].x, p[0].y); for (const q of p) g.lineTo(q.x, q.y); g.stroke();
        }
      }
    });
  }
  /** Feixe reto e grosso (tiros de energia). */
  beam(x1: number, y1: number, x2: number, y2: number, color: string, w = 26, dur = 0.5) {
    this.add(dur, (g, k) => {
      const grow = Math.min(1, k * 6), fade = k > 0.5 ? 1 - (k - 0.5) / 0.5 : 1;
      g.globalCompositeOperation = 'lighter';
      const ex = x1 + (x2 - x1) * grow, ey = y1 + (y2 - y1) * grow;
      for (const [lw, col, al] of [[w * 2.6, color, 0.25], [w, color, 0.8], [w * 0.4, '#ffffff', 1]] as [number, string, number][]) {
        g.globalAlpha = al * fade; g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = lw * (0.85 + 0.15 * Math.sin(k * 60));
        g.beginPath(); g.moveTo(x1, y1); g.lineTo(ex, ey); g.stroke();
      }
    });
  }
  /** Projétil que viaja (com arco opcional) desenhado por `draw`; resolve ao chegar. */
  travel(from: Pt, to: Pt, dur: number, draw: (g: CanvasRenderingContext2D, x: number, y: number, ang: number, k: number) => void, o: { arc?: number; trail?: (x: number, y: number, ang: number) => void } = {}): Promise<void> {
    return new Promise((res) => {
      let done = false;
      let px = from.x, py = from.y;
      this.add(dur, (g, k) => {
        const e = k;
        const x = from.x + (to.x - from.x) * e;
        const y = from.y + (to.y - from.y) * e - (o.arc ?? 0) * Math.sin(Math.PI * e);
        const ang = Math.atan2(y - py, x - px || 0.001);
        o.trail?.(x, y, ang);
        draw(g, x, y, ang, k);
        px = x; py = y;
        if (k >= 0.999 && !done) { done = true; res(); }
      });
      setTimeout(() => { if (!done) { done = true; res(); } }, dur * 1000 + 60);
    });
  }

  // ---------- laço ----------
  step(dt: number) {
    this.now += dt;
    const g = this.g;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, 1600, 900);
    // tremor
    if (this.shakeT > 0) {
      this.shakeT -= dt;
      const p = this.shakeP * Math.max(0, this.shakeT) * 4;
      this.shakeEl.style.transform = `translate(${R(-p, p).toFixed(1)}px,${R(-p, p).toFixed(1)}px)`;
      if (this.shakeT <= 0) { this.shakeEl.style.transform = ''; this.shakeP = 0; }
    }
    if (this.ambient) { this.ambT -= dt; if (this.ambT <= 0) { this.ambT = 0.12; this.ambient(); } }
    // objetos embaixo
    for (const o of this.objs) if (o.under) this.drawObj(o, dt);
    // partículas
    const ps = this.ps;
    let j = 0;
    for (let i = 0; i < ps.length; i++) {
      const p = ps[i];
      if (p.delay && p.delay > 0) { p.delay -= dt; ps[j++] = p; continue; }
      p.life -= dt;
      if (p.life <= 0) continue;
      const d = Math.exp(-p.drag * dt);
      p.vx = (p.vx + p.ax * dt) * d; p.vy = (p.vy + p.ay * dt) * d;
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      this.drawP(p);
      ps[j++] = p;
    }
    ps.length = j;
    for (const o of this.objs) if (!o.under) this.drawObj(o, dt);
    this.objs = this.objs.filter((o) => o.t < o.dur);
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  private drawObj(o: Obj, dt: number) {
    o.t += dt;
    const k = Math.min(1, o.t / o.dur);
    this.g.save(); o.draw(this.g, k, o.t); this.g.restore();
  }
  private drawP(p: P) {
    const g = this.g;
    const k = 1 - p.life / p.max;
    const s = p.s0 + (p.s1 - p.s0) * k;
    const a = p.a0 + (p.a1 - p.a0) * k;
    if (s <= 0.2 || a <= 0.01) return;
    g.globalAlpha = Math.min(1, a);
    g.globalCompositeOperation = p.add ? 'lighter' : 'source-over';
    switch (p.shape) {
      case 'glow': { const sp = glowSprite(p.c); g.drawImage(sp, p.x - s, p.y - s, s * 2, s * 2); break; }
      case 'smoke': { const sp = glowSprite(p.c, true); g.drawImage(sp, p.x - s, p.y - s, s * 2, s * 2); break; }
      case 'dot': g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, s, 0, TAU); g.fill(); break;
      case 'spark': {
        const sp = Math.hypot(p.vx, p.vy), l = Math.min(60, sp * 0.05 + s);
        g.strokeStyle = p.c; g.lineWidth = Math.max(1, s * 0.35); g.lineCap = 'round';
        g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - (p.vx / (sp || 1)) * l, p.y - (p.vy / (sp || 1)) * l); g.stroke();
        break;
      }
      case 'shard': {
        g.translate(p.x, p.y); g.rotate(p.rot);
        g.fillStyle = p.c; g.strokeStyle = p.c2 ?? '#ffffff'; g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.45, 0); g.lineTo(0, s * 0.8); g.lineTo(-s * 0.4, 0); g.closePath(); g.fill(); g.stroke();
        g.setTransform(1, 0, 0, 1, 0, 0);
        break;
      }
      case 'rock': {
        g.translate(p.x, p.y); g.rotate(p.rot);
        g.fillStyle = p.c; g.strokeStyle = p.c2 ?? '#1c1424'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(-s, -s * 0.3); g.lineTo(-s * 0.3, -s); g.lineTo(s * 0.8, -s * 0.6); g.lineTo(s, s * 0.4); g.lineTo(0, s); g.lineTo(-s * 0.8, s * 0.6); g.closePath(); g.fill(); g.stroke();
        g.setTransform(1, 0, 0, 1, 0, 0);
        break;
      }
      case 'leaf': {
        g.translate(p.x, p.y); g.rotate(p.rot);
        g.fillStyle = p.c; g.beginPath(); g.ellipse(0, 0, s, s * 0.45, 0, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke();
        g.setTransform(1, 0, 0, 1, 0, 0);
        break;
      }
      case 'ring': g.strokeStyle = p.c; g.lineWidth = 3; g.beginPath(); g.ellipse(p.x, p.y, s, s * (p.flat ?? 1), 0, 0, TAU); g.stroke(); break;
      case 'bubble': g.strokeStyle = p.c; g.lineWidth = 2; g.beginPath(); g.arc(p.x, p.y, s, 0, TAU); g.stroke(); g.fillStyle = p.c + '33'; g.fill(); break;
      case 'plus': {
        g.fillStyle = p.c; const w = s * 0.38;
        g.fillRect(p.x - w / 2, p.y - s, w, s * 2); g.fillRect(p.x - s, p.y - w / 2, s * 2, w);
        break;
      }
      case 'star': {
        g.translate(p.x, p.y); g.rotate(p.rot); g.fillStyle = p.c;
        g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.28 : s; const an = (i / 8) * TAU; g.lineTo(Math.cos(an) * r, Math.sin(an) * r); } g.closePath(); g.fill();
        g.setTransform(1, 0, 0, 1, 0, 0);
        break;
      }
      case 'z': case 'skull': case 'note':
        g.font = `900 ${s * 2}px Lilita, sans-serif`; g.fillStyle = p.c; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.strokeStyle = '#1c1424'; g.lineWidth = 3; const ch = p.shape === 'z' ? 'Z' : p.shape === 'skull' ? '☠' : '♪';
        g.strokeText(ch, p.x, p.y); g.fillText(ch, p.x, p.y); break;
    }
  }
}

// ---------- impactos por elemento ----------
export const EL_COL: Record<string, string[]> = {
  fisico: ['#ffffff', '#ffe9b0', '#ffd27a'],
  fogo: ['#ffcf4a', '#ff8a1a', '#ff4a1a', '#ffe08a'],
  gelo: ['#e8fbff', '#9ee8ff', '#5ab8f0'],
  raio: ['#ffffff', '#fff27a', '#9fe0ff'],
  natureza: ['#b6f05a', '#5ad04a', '#2e9a3a'],
  sombra: ['#c77dff', '#8a3adf', '#4a1a7a'],
  luz: ['#ffffff', '#fff6b0', '#ffe14a'],
};

export function impact(fx: Fx, x: number, y: number, el: string, scale = 1, groundY?: number) {
  const c = EL_COL[el] ?? EL_COL.fisico;
  const S = scale;
  fx.light(x, y, 150 * S, c[1], 0.3);
  switch (el) {
    case 'fogo':
      fx.burst(x, y, 22 * S, { c, speed: [100, 420 * S], size: [12, 30 * S], life: [0.3, 0.8], grav: -260, s1: 0.2 });
      fx.burst(x, y, 16 * S, { c: ['#ffd24a', '#ff9a2a'], shape: 'spark', speed: [200, 600], size: [3, 6], life: [0.3, 0.7], grav: 500 });
      fx.burst(x, y - 10, 10 * S, { c: '#3a2a2a', shape: 'smoke', add: false, speed: [20, 90], size: [20, 40 * S], s1: 2.2, life: [0.8, 1.4], grav: -80 });
      if (groundY) fx.decal(x, groundY, 90 * S, 22 * S, '#1a0c06', 2.4, 0.45);
      break;
    case 'gelo':
      fx.burst(x, y, 16 * S, { c: ['#dff8ff', '#9ee8ff', '#6ac8f8'], c2: '#ffffff', shape: 'shard', add: false, speed: [150, 450 * S], size: [8, 18 * S], life: [0.4, 0.8], grav: 600, s1: 0.6 });
      fx.burst(x, y, 14 * S, { c: '#bff2ff', speed: [40, 160], size: [20, 40 * S], life: [0.6, 1.1], s1: 1.6, shape: 'smoke' });
      fx.burst(x, y, 12, { c: '#ffffff', shape: 'star', speed: [30, 140], size: [4, 9], life: [0.5, 1], grav: 60 });
      if (groundY) fx.decal(x, groundY, 100 * S, 24 * S, '#d8f6ff', 2.4, 0.5);
      break;
    case 'raio':
      fx.burst(x, y, 26 * S, { c: ['#ffffff', '#fff27a', '#9fe0ff'], shape: 'spark', speed: [300, 900], size: [3, 7], life: [0.15, 0.4], drag: 3 });
      for (let i = 0; i < 3; i++) fx.bolt(x, y, x + R(-110, 110) * S, y + R(-80, 80) * S, '#cfeeff', 0.2, 3, 0);
      break;
    case 'natureza':
      fx.burst(x, y, 16 * S, { c: ['#5ad04a', '#8fe05a', '#2e9a3a', '#c9e05a'], shape: 'leaf', add: false, speed: [120, 380], size: [7, 13], life: [0.7, 1.3], grav: 180, drag: 2 });
      fx.burst(x, y, 12, { c: '#b6f05a', speed: [40, 200], size: [6, 14], life: [0.4, 0.8] });
      break;
    case 'sombra':
      fx.burst(x, y, 18 * S, { c: ['#2a0a3a', '#4a1a6a'], shape: 'smoke', add: false, speed: [40, 200], size: [24, 44 * S], s1: 1.8, life: [0.6, 1.2], grav: -60, drag: 2 });
      fx.burst(x, y, 18 * S, { c: ['#c77dff', '#ff5ae0'], speed: [80, 300], size: [6, 14], life: [0.4, 0.9], drag: 2.5 });
      break;
    case 'luz':
      fx.burst(x, y, 22 * S, { c: ['#ffffff', '#fff6b0', '#ffe14a'], shape: 'spark', speed: [200, 700], size: [3, 6], life: [0.3, 0.6], drag: 2 });
      fx.burst(x, y, 10, { c: '#fff6b0', shape: 'star', speed: [40, 200], size: [7, 14], life: [0.5, 1] });
      fx.ring(x, y, 20, 160 * S, '#fff6b0', 0.4, 10, 1);
      break;
    default:
      fx.burst(x, y, 14 * S, { c: ['#ffffff', '#ffe9b0'], shape: 'spark', speed: [200, 600], size: [3, 6], life: [0.15, 0.35], drag: 3 });
      fx.burst(x, y, 8 * S, { c: '#d8c8a8', shape: 'smoke', add: false, speed: [30, 120], size: [14, 26], s1: 1.8, life: [0.4, 0.8], grav: -40 });
      fx.ring(x, y, 10, 90 * S, '#ffffff', 0.25, 6, 1);
  }
}

/** Efeito curto quando um status é aplicado. */
export function statusFx(fx: Fx, x: number, y: number, id: string) {
  switch (id) {
    case 'veneno': fx.burst(x, y, 12, { c: ['#9af04a', '#c86aff'], shape: 'bubble', add: false, speed: [20, 80], size: [5, 11], life: [0.6, 1.2], grav: -120, angle: -Math.PI / 2, spread: 1.2 }); break;
    case 'queimadura': fx.burst(x, y + 30, 14, { c: EL_COL.fogo, speed: [20, 80], size: [10, 20], life: [0.5, 0.9], grav: -260, s1: 0.1 }); break;
    case 'congelado': fx.burst(x, y, 14, { c: ['#dff8ff', '#9ee8ff'], c2: '#fff', shape: 'shard', add: false, speed: [10, 60], size: [12, 24], life: [0.8, 1.2], s1: 1 }); fx.light(x, y, 160, '#9ee8ff', 0.6); break;
    case 'atordoado': for (let i = 0; i < 5; i++) fx.emit(1, () => ({ x, y: y - 70, shape: 'star', c: '#ffe14a', s0: 11, s1: 11, add: false, max: 1.1, vx: Math.cos(i * 1.25) * 60, vy: Math.sin(i * 1.25) * 18, ax: -Math.cos(i * 1.25) * 60, ay: -Math.sin(i * 1.25) * 18, vr: 6 })); break;
    case 'sono': for (let i = 0; i < 3; i++) fx.emit(1, () => ({ x: x + 20 + i * 14, y: y - 60, shape: 'z', c: '#cfd6ff', s0: 10 + i * 4, s1: 16 + i * 4, add: false, vx: 30, vy: -50, max: 1.4, delay: i * 0.2, a1: 0 })); break;
    case 'cego': fx.burst(x, y - 40, 10, { c: '#d8c8a8', shape: 'smoke', add: false, speed: [20, 80], size: [20, 34], life: [0.6, 1.1], s1: 1.6 }); break;
    case 'maldicao': fx.emit(1, () => ({ x, y: y - 60, shape: 'skull', c: '#c77dff', s0: 14, s1: 22, add: false, vy: -40, max: 1.1, a1: 0 })); fx.burst(x, y, 12, { c: '#8a3adf', speed: [40, 140], size: [8, 16], life: [0.5, 0.9] }); break;
    case 'regen': fx.burst(x, y + 20, 10, { c: '#8af07a', shape: 'plus', add: false, speed: [10, 40], size: [6, 10], life: [0.8, 1.3], grav: -90 }); break;
    case 'escudo': fx.ring(x, y, 40, 110, '#9fd0ff', 0.6, 10, 1); fx.light(x, y, 140, '#7ab8ff', 0.6); break;
    case 'atkDown': case 'defDown': case 'magDown':
      fx.burst(x, y - 40, 8, { c: '#7a8aa8', shape: 'spark', speed: [60, 120], size: [4, 7], life: [0.5, 0.8], angle: Math.PI / 2, spread: 0.3 }); break;
    default: // buffs
      fx.burst(x, y + 40, 12, { c: id === 'atkUp' ? '#ff7a4a' : id === 'defUp' || id === 'resUp' ? '#7ab8ff' : id === 'magUp' ? '#c77dff' : id === 'spdUp' ? '#7af0e0' : '#ffe14a', shape: 'spark', speed: [120, 260], size: [3, 6], life: [0.5, 0.9], angle: -Math.PI / 2, spread: 0.25, drag: 1 });
  }
}
