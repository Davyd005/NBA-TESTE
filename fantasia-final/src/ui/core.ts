import { heroSVG, lookFromState } from '../art/hero';
import { mascotSVG } from '../art/scenes';
import { HeroId } from '../data/types';
import { Line, SPEAKER_NAMES } from '../data/story';
import { G } from '../game/state';

export const W = 1600, H = 900;
let stage: HTMLElement;

export function initStage() {
  stage = document.getElementById('stage')!;
  const fit = () => {
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  };
  window.addEventListener('resize', fit);
  fit();
  window.addEventListener('keydown', (e) => {
    const top = keyStack[keyStack.length - 1];
    if (top && top(e) !== false) e.preventDefault();
  });
}

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

// ---------- Keyboard stack ----------
type KeyFn = (e: KeyboardEvent) => boolean | void;
const keyStack: KeyFn[] = [];
export function pushKeys(fn: KeyFn) { keyStack.push(fn); return () => { const i = keyStack.lastIndexOf(fn); if (i >= 0) keyStack.splice(i, 1); }; }

// ---------- Screens ----------
let cleanup: (() => void) | null = null;
export function showScreen(render: (root: HTMLElement) => (() => void) | void) {
  if (cleanup) cleanup();
  cleanup = null;
  stage.querySelectorAll('.screen').forEach((n) => n.remove());
  const root = el('div', 'screen');
  stage.appendChild(root);
  const c = render(root);
  if (c) cleanup = c;
}

export function getStage() { return stage; }

// ---------- Fade / cutscene ----------
export function fade(text = '', ms = 900): Promise<void> {
  return new Promise((res) => {
    const f = el('div', 'fader', text ? `<div class="fader-text">${text}</div>` : '');
    stage.appendChild(f);
    requestAnimationFrame(() => f.classList.add('on'));
    setTimeout(() => {
      res();
      f.classList.remove('on');
      setTimeout(() => f.remove(), 600);
    }, ms);
  });
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ---------- Dialogue ----------
export function portrait(who: string, casual = false): string {
  if (who === 'neymur' || who === 'letron' || who === 'byle') {
    const look = casual || !G.heroes[who as HeroId].classId ? { hero: who as HeroId, classId: 'casual' as const } : lookFromState(who as HeroId);
    return heroSVG({ ...look, crop: 'head' });
  }
  if (who === 'misterio') return `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#1a0f24"/><path d="M20,120 Q20,30 60,24 Q100,30 100,120Z" fill="#2a1838"/><ellipse cx="48" cy="66" rx="6" ry="4" fill="#c77dff"/><ellipse cx="72" cy="66" rx="6" ry="4" fill="#c77dff"/></svg>`;
  if (who === 'carvalho') return `<svg viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="#47301c"/><path d="M30,50 l24,8 v10 l-24,-4z M90,50 l-24,8 v10 l24,-4z" fill="#1a0a14"/><ellipse cx="44" cy="60" rx="6" ry="4" fill="#ff3bd5"/><ellipse cx="76" cy="60" rx="6" ry="4" fill="#ff3bd5"/><path d="M34,84 Q60,74 86,84 Q74,104 60,102 Q46,104 34,84Z" fill="#1a0a14"/></svg>`;
  if (who === 'mercador') return `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#3a6a8a"/><circle cx="60" cy="64" r="34" fill="#e8b48a"/><path d="M24,52 Q60,6 96,52Z" fill="#c0392b"/><ellipse cx="60" cy="52" rx="44" ry="8" fill="#a02a1b"/><circle cx="48" cy="64" r="4"/><circle cx="72" cy="64" r="4"/><path d="M40,80 Q60,96 80,80 Q60,90 40,80Z" fill="#eee"/></svg>`;
  return '';
}

export function say(lines: Line[], opts: { casual?: boolean } = {}): Promise<void> {
  return new Promise((resolve) => {
    const box = el('div', 'dialog');
    stage.appendChild(box);
    let i = 0;
    let typing: number | null = null;
    let full = '';
    const show = () => {
      const l = lines[i];
      const name = SPEAKER_NAMES[l.who];
      full = l.text;
      box.className = 'dialog' + (l.who === 'narrador' ? ' narrador' : '') + (l.who === 'misterio' ? ' misterio' : '');
      box.innerHTML = `${l.who !== 'narrador' ? `<div class="dlg-portrait">${portrait(l.who, opts.casual)}</div>` : ''}
        <div class="dlg-body">${name ? `<div class="dlg-name">${name}</div>` : ''}<div class="dlg-text"></div></div>
        <div class="dlg-next">▼ Espaço / Clique</div>`;
      const t = box.querySelector('.dlg-text') as HTMLElement;
      let n = 0;
      if (typing) clearInterval(typing);
      typing = window.setInterval(() => {
        n += 2;
        t.textContent = full.slice(0, n);
        if (n >= full.length) { clearInterval(typing!); typing = null; }
      }, 18);
    };
    const next = () => {
      if (typing) { clearInterval(typing); typing = null; (box.querySelector('.dlg-text') as HTMLElement).textContent = full; return; }
      i++;
      if (i >= lines.length) { pop(); box.remove(); resolve(); return; }
      show();
    };
    box.addEventListener('click', next);
    const pop = pushKeys((e) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') { next(); return true; }
      return true;
    });
    show();
  });
}

// ---------- Toasts ----------
export function toast(html: string, kind = '') {
  let wrap = stage.querySelector('.toasts') as HTMLElement;
  if (!wrap) { wrap = el('div', 'toasts'); stage.appendChild(wrap); }
  const t = el('div', 'toast ' + kind, html);
  wrap.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2800);
  setTimeout(() => t.remove(), 3400);
}

// ---------- Modal ----------
export function modal(title: string, build: (body: HTMLElement, close: () => void) => void, opts: { wide?: boolean; onClose?: () => void } = {}): () => void {
  const ov = el('div', 'modal-ov');
  const box = el('div', 'modal' + (opts.wide ? ' wide' : ''));
  box.innerHTML = `<div class="modal-head"><div class="modal-title">${title}</div><button class="btn small close-x">✕ Esc</button></div>`;
  const body = el('div', 'modal-body');
  box.appendChild(body);
  ov.appendChild(box);
  stage.appendChild(ov);
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    pop();
    ov.remove();
    opts.onClose?.();
  };
  const pop = pushKeys((e) => { if (e.key === 'Escape') close(); return e.key === 'Escape'; });
  box.querySelector('.close-x')!.addEventListener('click', close);
  ov.addEventListener('mousedown', (e) => { if (e.target === ov) close(); });
  build(body, close);
  return close;
}

export function confirmBox(text: string, yes = 'Sim', no = 'Não'): Promise<boolean> {
  return new Promise((res) => {
    const close = modal('Confirmar', (b, c) => {
      b.innerHTML = `<p class="confirm-text">${text}</p><div class="row center gap"><button class="btn primary y">${yes}</button><button class="btn n">${no}</button></div>`;
      b.querySelector('.y')!.addEventListener('click', () => { res(true); c(); });
      b.querySelector('.n')!.addEventListener('click', () => { res(false); c(); });
    }, { onClose: () => res(false) });
    void close;
  });
}

export function mascotPortrait(id: string) { return mascotSVG(id as never); }
