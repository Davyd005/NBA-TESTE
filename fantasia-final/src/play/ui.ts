// Palco 1600x900 escalado para a janela, teclado em pilha, diálogos, avisos, modais e transições.
import { Line, SPEAKER_NAMES } from '../data/story';
import { HeroId } from '../data/types';
import { G } from '../game/state';
import { TOUCH } from './touch';
import { DEFAULT_CLASS, OTHER_PORTRAITS, bossPortrait, portraitSVG } from './sprites';

export const W = 1600, H = 900;
let stage: HTMLElement;

export function initStage() {
  stage = document.getElementById('stage')!;
  const fit = () => {
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  };
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', () => setTimeout(fit, 250));
  window.visualViewport?.addEventListener('resize', fit);
  fit();
  window.addEventListener('keydown', (e) => {
    const top = keyStack[keyStack.length - 1];
    if (top && top(e) !== false) e.preventDefault();
  });
}
export function getStage() { return stage; }

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

type KeyFn = (e: KeyboardEvent) => boolean | void;
const keyStack: KeyFn[] = [];
export function pushKeys(fn: KeyFn) { keyStack.push(fn); return () => { const i = keyStack.lastIndexOf(fn); if (i >= 0) keyStack.splice(i, 1); }; }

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

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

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

/** Transição de encontro: estilhaços giratórios cobrindo a tela. */
export function encounterFlash(): Promise<void> {
  return new Promise((res) => {
    const f = el('div', 'enc');
    let html = '';
    for (let i = 0; i < 12; i++) html += `<div class="shard" style="--a:${i * 30}deg;--d:${i * 25}ms"></div>`;
    f.innerHTML = html;
    stage.appendChild(f);
    setTimeout(() => { res(); setTimeout(() => f.remove(), 450); f.classList.add('out'); }, 700);
  });
}

export function portrait(who: string): string {
  if (who === 'neymur' || who === 'letron' || who === 'byle') return portraitSVG(G.heroes[who as HeroId].classId ?? DEFAULT_CLASS[who as HeroId]);
  if (who === 'carvalho') return bossPortrait();
  return OTHER_PORTRAITS[who] ?? OTHER_PORTRAITS.misterio;
}

export function say(lines: Line[]): Promise<void> {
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
      box.className = 'dialog' + (l.who === 'narrador' ? ' narrador' : '') + (l.who === 'misterio' ? ' misterio' : '') + (l.who === 'carvalho' ? ' boss' : '');
      box.innerHTML = `${l.who !== 'narrador' ? `<div class="dlg-portrait">${portrait(l.who)}</div>` : ''}
        <div class="dlg-body">${name ? `<div class="dlg-name">${name}</div>` : ''}<div class="dlg-text"></div></div>
        <div class="dlg-next">▼ ${TOUCH ? 'Toque' : 'Espaço / Clique'}</div>`;
      const t = box.querySelector('.dlg-text') as HTMLElement;
      let n = 0;
      if (typing) clearInterval(typing);
      typing = window.setInterval(() => {
        n += 2;
        t.textContent = full.slice(0, n);
        if (n >= full.length) { clearInterval(typing!); typing = null; }
      }, 16);
    };
    const next = () => {
      if (typing) { clearInterval(typing); typing = null; (box.querySelector('.dlg-text') as HTMLElement).textContent = full; return; }
      i++;
      if (i >= lines.length) { pop(); box.remove(); resolve(); return; }
      show();
    };
    box.addEventListener('click', next);
    const pop = pushKeys((e) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape' || e.key === 'e' || e.key === 'E') next();
      return true;
    });
    show();
  });
}

export function toast(html: string, kind = '') {
  let wrap = stage.querySelector('.toasts') as HTMLElement;
  if (!wrap) { wrap = el('div', 'toasts'); stage.appendChild(wrap); }
  const t = el('div', 'toast ' + kind, html);
  wrap.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2800);
  setTimeout(() => t.remove(), 3400);
}

export function modal(title: string, build: (body: HTMLElement, close: () => void) => void, opts: { wide?: boolean; onClose?: () => void; noClose?: boolean } = {}): () => void {
  const ov = el('div', 'modal-ov');
  const box = el('div', 'modal' + (opts.wide ? ' wide' : ''));
  box.innerHTML = `<div class="modal-head"><div class="modal-title">${title}</div>${opts.noClose ? '' : '<button class="btn small close-x">✕ Esc</button>'}</div>`;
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
  const pop = pushKeys((e) => { if (e.key === 'Escape' && !opts.noClose) close(); return true; });
  box.querySelector('.close-x')?.addEventListener('click', close);
  build(body, close);
  return close;
}

export function choose(title: string, text: string, options: string[]): Promise<number> {
  return new Promise((res) => {
    let done = false;
    let popInner = () => {};
    modal(title, (b, c) => {
      b.innerHTML = `<p class="confirm-text">${text}</p><div class="row center gap">${options.map((o, i) => `<button class="btn ${i === 0 ? 'primary' : ''}" data-i="${i}">${i + 1}. ${o}</button>`).join('')}</div>`;
      const pick = (i: number) => { if (done) return; done = true; res(i); c(); };
      b.querySelectorAll('button[data-i]').forEach((btn) => btn.addEventListener('click', () => pick(+(btn as HTMLElement).dataset.i!)));
      popInner = pushKeys((e) => {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= options.length) pick(n - 1);
        else if (e.key === 'Escape') c();
        return true;
      });
    }, { onClose: () => { popInner(); if (!done) { done = true; res(options.length - 1); } } });
  });
}
