// Controles de toque para celular/tablet: joystick virtual, botão de ação, aviso de girar a tela.
import { H, W, getStage } from './ui';

/** Aparelho com tela de toque como entrada principal (celular, tablet). */
export const TOUCH = typeof window !== 'undefined' &&
  (window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window || navigator.maxTouchPoints > 1);

/** Simula um toque de tecla: o jogo inteiro já sabe responder ao teclado. */
export function tapKey(key: string) {
  window.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  setTimeout(() => window.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true })), 60);
}

/** Converte a posição do dedo (pixels da tela) para coordenadas do palco 1600x900. */
export function toStage(clientX: number, clientY: number) {
  const r = getStage().getBoundingClientRect();
  return { x: ((clientX - r.left) / r.width) * W, y: ((clientY - r.top) / r.height) * H };
}

export function initTouch() {
  if (!TOUCH) return;
  document.documentElement.classList.add('touch');
  // sem zoom por gesto/duplo toque e sem menu de "copiar" ao segurar o dedo
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => e.preventDefault());
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  const rot = document.createElement('div');
  rot.id = 'rotate';
  rot.innerHTML = '<div class="rot-ph">📱</div><div class="rot-t">Gire o celular na horizontal</div><div class="rot-s">Fantasia Final é jogado deitado, como um videogame portátil.</div>';
  document.body.appendChild(rot);
}

/**
 * Joystick flutuante: encoste o dedo em qualquer lugar da metade esquerda e arraste.
 * Escreve a direção (−1…1) em `joy`; puxar até a borda = correr.
 */
export function mountJoystick(root: HTMLElement, joy: { x: number; y: number }, blocked: () => boolean): () => void {
  const zone = document.createElement('div');
  zone.className = 'joy-zone';
  zone.innerHTML = '<div class="joy-base"><div class="joy-knob"></div></div>';
  root.appendChild(zone);
  const base = zone.firstElementChild as HTMLElement, knob = base.firstElementChild as HTMLElement;
  const R = 95, HOME = { x: 210, y: 640 };
  let id: number | null = null, ox = HOME.x, oy = HOME.y;
  const place = (x: number, y: number) => { base.style.left = x + 'px'; base.style.top = y + 'px'; };
  const reset = () => {
    id = null; joy.x = 0; joy.y = 0;
    knob.style.transform = ''; base.classList.remove('on'); place(HOME.x, HOME.y);
  };
  reset();
  zone.addEventListener('pointerdown', (e) => {
    if (id !== null || blocked()) return;
    id = e.pointerId;
    zone.setPointerCapture(e.pointerId);
    const p = toStage(e.clientX, e.clientY);
    ox = p.x; oy = p.y;
    place(ox, oy); base.classList.add('on');
    e.preventDefault();
  });
  zone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    const p = toStage(e.clientX, e.clientY);
    let dx = p.x - ox, dy = p.y - oy;
    const l = Math.hypot(dx, dy);
    if (l > R) { dx = (dx / l) * R; dy = (dy / l) * R; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const m = Math.min(1, l / R);
    joy.x = l > 8 ? (dx / Math.max(l, 1)) * m : 0;
    joy.y = l > 8 ? (dy / Math.max(l, 1)) * m : 0;
  });
  const end = (e: PointerEvent) => { if (e.pointerId === id) reset(); };
  zone.addEventListener('pointerup', end);
  zone.addEventListener('pointercancel', end);
  return () => { zone.remove(); joy.x = joy.y = 0; };
}

/** Botão redondo grande que "aperta" uma tecla. */
export function touchButton(root: HTMLElement, cls: string, html: string, key: string): HTMLElement {
  const b = document.createElement('div');
  b.className = 'tbtn ' + cls;
  b.innerHTML = html;
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.classList.add('down'); tapKey(key); });
  const up = () => b.classList.remove('down');
  b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
  root.appendChild(b);
  return b;
}
