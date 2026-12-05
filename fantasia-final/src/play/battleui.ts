// Tela de batalha com a arte v3: heróis na diagonal à esquerda, monstros à direita,
// painel de comandos embaixo, animações de golpes e tela de recompensas.
import { forestBg3 } from '../art2/bg3';
import { CLASSES, XP_TO_NEXT } from '../data/classes';
import { CONSUMABLES, itemIcon, itemName } from '../data/items';
import { SPECIES, TIER_NAMES } from '../data/monsters';
import { SKILLS, skill } from '../data/skills';
import { phFor } from '../data/evolutions';
import { HeroId, MascotId, STATUS_INFO, Skill } from '../data/types';
import { Battle, Ev, Unit } from '../game/battle';
import { G, achievementName, addItem, affordable, checkAchievements, giveXp } from '../game/state';
import { HERO_BOX, classSVG, mascotArt, monsterBox, monsterLook, monsterSVG, portraitSVG } from './sprites';
import { el, pushKeys, showScreen, sleep, toast } from './ui';
import { Fx, statusFx } from './vfx';
import { Body, HitStyle, cast, healFx, hitFx } from './fxmap';
import { playMusic, sfx } from './sfx';
import { TOUCH } from './touch';

export type BattleResult = 'win' | 'lose' | 'fled';

// ---------- layout ----------
interface Slot { x: number; y: number; d: number }
const HERO_SLOTS: Slot[] = [
  { x: 172, y: 701, d: 1 },    // posição 0 (Neymur): mais perto da câmera
  { x: 605, y: 592, d: 0.82 }, // posição 1 (Letron): mais longe
  { x: 386, y: 645, d: 0.9 },  // posição 2 (Byle): no meio
];
const ENEMY_SLOTS: Slot[] = [{ x: 1060, y: 695, d: 1 }, { x: 1255, y: 575, d: 0.82 }, { x: 1470, y: 702, d: 0.93 }];
const BOSS_SLOTS: Slot[] = [{ x: 950, y: 705, d: 0.78 }, { x: 1335, y: 708, d: 0.93 }, { x: 860, y: 565, d: 0.6 }];

interface View { u: Unit; el: HTMLElement; x: number; y: number; w: number; h: number; feet: number }


export function runBattle(members: { species: string; level: number }[], opts: { boss?: boolean; groupId?: string; teamFull?: boolean } = {}): Promise<BattleResult> {
  return new Promise((resolve) => {
    showScreen((root) => {
      const b = new Battle(members, 'floresta');
      if (opts.teamFull) b.teamBar = 100;
      root.innerHTML = `<div class="bt"><div class="bg">${forestBg3()}</div><div class="units"></div><div class="fxl"></div></div>
        <div class="panel"><div class="cards3"></div><div class="cmd"></div></div>`;
      const unitsL = root.querySelector('.units') as HTMLElement;
      const fxL = root.querySelector('.fxl') as HTMLElement;
      const cardsEl = root.querySelector('.cards3') as HTMLElement;
      const cmdEl = root.querySelector('.cmd') as HTMLElement;
      const views = new Map<number, View>();
      let alive = true;
      let popKeys: (() => void) | null = null;
      const setKeys = (fn: ((e: KeyboardEvent) => boolean | void) | null) => { popKeys?.(); popKeys = fn ? pushKeys(fn) : null; };

      // ---------- sprites ----------
      const heroSprite = (u: Unit) => {
        if (u.kind === 'mascot') return mascotArt(u.id as MascotId, u.hp <= 0);
        return classSVG(u.classId!);
      };
      const makeView = (u: Unit, slot: Slot): View => {
        let w: number, h: number, feet: number, svg: string, extra = '';
        if (u.side === 'hero') {
          if (u.kind === 'mascot') { w = 230 * slot.d; h = 230 * slot.d; feet = 0.93; }
          else { const bx = HERO_BOX[u.id as HeroId]; w = bx.w * 0.98 * slot.d; h = bx.h * 0.98 * slot.d; feet = bx.feet; }
          svg = heroSprite(u);
        } else {
          const box = monsterBox(u.id), look = monsterLook(u.id, u.tier);
          const base = u.boss ? 560 : 340 * SPECIES[u.id].size * look.scale;
          w = base * slot.d; h = w * box.h / box.w; feet = box.feet;
          svg = monsterSVG(u.id, u.tier);
          if (look.aura) extra = ' aura';
        }
        const e = el('div', `unit ${u.side}${extra}`, `<div class="idle">${svg}</div>`);
        Object.assign(e.style, { left: `${slot.x - w / 2}px`, top: `${slot.y - h * feet}px`, width: `${w}px`, height: `${h}px`, zIndex: String(Math.round(slot.y)) });
        (e.querySelector('.idle') as HTMLElement).style.animationDelay = `${-Math.random() * 2}s`;
        e.dataset.uid = String(u.uid);
        unitsL.appendChild(e);
        return { u, el: e, x: slot.x, y: slot.y, w, h, feet };
      };
      const plateFor = (v: View) => {
        let p = unitsL.querySelector(`.plate[data-uid="${v.u.uid}"]`) as HTMLElement | null;
        if (!p) { p = el('div', 'plate'); p.dataset.uid = String(v.u.uid); unitsL.appendChild(p); }
        const u = v.u;
        const top = v.y - v.h * v.feet * (u.boss ? 0.95 : 0.88) - 40;
        Object.assign(p.style, { left: `${v.x}px`, top: `${Math.max(8, top)}px` });
        const pct = Math.max(0, (u.hp / u.stats.hp) * 100);
        p.innerHTML = `<div><span class="lvl">Nv ${u.level}</span> ${u.name}${!u.boss && SPECIES[u.id] ? ` <span class="tier">${TIER_NAMES[u.tier]}</span>` : ''}</div>
          <div class="bar hpbar" style="width:${u.boss ? 260 : 170}px;height:16px;margin:2px auto 0"><div style="width:${pct}%"></div></div>
          <div class="sts">${u.statuses.map((s) => STATUS_INFO[s.id].icon).join('')}</div>`;
        p.style.display = u.hp <= 0 ? 'none' : '';
      };
      const syncUnits = () => {
        const want = new Set<number>();
        b.active.forEach((u, i) => {
          want.add(u.uid);
          const slot = HERO_SLOTS[i];
          const v = views.get(u.uid);
          if (!v || v.x !== slot.x) { v?.el.remove(); views.set(u.uid, makeView(u, slot)); }
        });
        const slots = b.isBoss ? BOSS_SLOTS : ENEMY_SLOTS;
        b.enemies.forEach((u, i) => { want.add(u.uid); if (!views.has(u.uid)) { views.set(u.uid, makeView(u, slots[i] ?? slots[0])); } });
        for (const [uid, v] of views) if (!want.has(uid)) { v.el.remove(); views.delete(uid); }
        for (const v of views.values()) {
          v.el.classList.toggle('ko', v.u.hp <= 0);
          if (v.u.kind === 'mascot') (v.el.querySelector('.idle') as HTMLElement).innerHTML = heroSprite(v.u);
          if (v.u.side === 'enemy') plateFor(v);
        }
      };

      // ---------- cards ----------
      let activeUid = -1;
      const cardPortrait = (u: Unit) => u.kind === 'mascot'
        ? mascotArt(u.id as MascotId, u.hp <= 0).replace(/<svg /, '<svg preserveAspectRatio="xMidYMid slice" ').replace(/viewBox="[^"]*"/, 'viewBox="40 40 120 120"')
        : portraitSVG(u.classId!);
      const drawCards = () => {
        cardsEl.innerHTML = b.active.map((u) => {
          const hp = Math.max(0, u.hp), sub = u.kind === 'mascot' ? 'Mascote' : CLASSES[u.classId!].name;
          return `<div class="hc ${u.uid === activeUid ? 'active' : ''} ${u.hp <= 0 ? 'ko' : ''}" data-uid="${u.uid}">
            <div class="pt">${cardPortrait(u)}</div>
            <div style="flex:1;min-width:0">
              <div class="hn">${u.name} <span>Nv ${u.level}</span></div>
              <div class="hl">${sub}</div>
              <div class="hl">Vida <b>${hp}/${u.stats.hp}</b></div>
              <div class="bar ghp" style="height:13px"><div style="width:${(hp / u.stats.hp) * 100}%"></div></div>
              ${u.stats.mp ? `<div class="hl">Mana <b>${u.mp}/${u.stats.mp}</b></div><div class="bar gmp" style="height:10px"><div style="width:${(u.mp / u.stats.mp) * 100}%"></div></div>` : '<div class="hl">&nbsp;</div>'}
              <div class="sts">${u.statuses.map((s) => STATUS_INFO[s.id].icon).join('')}</div>
            </div></div>`;
        }).join('');
        cardsEl.querySelectorAll('.hc').forEach((c) => c.addEventListener('click', () => cardClick?.(+(c as HTMLElement).dataset.uid!)));
      };
      let cardClick: ((uid: number) => void) | null = null;
      const refresh = () => {
        syncUnits(); drawCards();
        const tb = cmdEl.querySelector('.tb');
        if (tb) tb.outerHTML = teamBarHtml();
      };

      // ---------- fx helpers ----------
      const btEl = root.querySelector('.bt') as HTMLElement;
      const FX = new Fx(fxL, btEl);
      FX.ambient = b.isBoss
        ? () => { if (Math.random() < 0.6) FX.emit(1, () => ({ x: Math.random() * 1600, y: 920, vx: (Math.random() - 0.5) * 30, vy: -40 - Math.random() * 50, c: '#c77dff', s0: 3 + Math.random() * 4, s1: 0, a0: 0.8, max: 8, drag: 0 })); }
        : () => {
          if (Math.random() < 0.35) FX.emit(1, () => ({ x: Math.random() * 1600, y: 260 + Math.random() * 460, vx: (Math.random() - 0.5) * 30, vy: (Math.random() - 0.5) * 20, c: '#e8f07a', s0: 2 + Math.random() * 3, s1: 0, a0: 0.9, max: 4 + Math.random() * 3, drag: 0 }));
          if (Math.random() < 0.12) FX.emit(1, () => ({ x: Math.random() * 1700, y: -10, vx: -20 - Math.random() * 40, vy: 40 + Math.random() * 40, ax: Math.sin(Math.random() * 6) * 20, shape: 'leaf', add: false, c: ['#5a9a3a', '#7ab84a', '#c8a84a'][Math.floor(Math.random() * 3)], s0: 6, s1: 6, a0: 0.9, a1: 0.6, max: 12, vr: 2, drag: 0 }));
        };
      const midOf = (u: Unit) => { const v = views.get(u.uid)!; return { x: v.x, y: v.y - v.h * v.feet * 0.5 }; };
      const fx = (cls: string, html: string, x: number, y: number, ms = 1200, style = '') => {
        const e = el('div', cls, html);
        e.style.cssText = `left:${x}px;top:${y}px;${style}`;
        fxL.appendChild(e);
        setTimeout(() => e.remove(), ms);
        return e;
      };
      const num = (u: Unit, text: string, cls = '') => {
        if (!views.has(u.uid)) return;
        const v = views.get(u.uid)!;
        const y = v.y - v.h * v.feet * (u.side === 'enemy' ? 0.55 : 0.7);
        fx('num ' + cls, text, v.x + (Math.random() * 40 - 20), y + (Math.random() * 30 - 15));
      };
      const label = (u: Unit, text: string) => { if (!views.has(u.uid)) return; const p = midOf(u); fx('lbl', text, p.x + 30, p.y + 20); };
      const banner = (text: string, cls = '') => {
        root.querySelectorAll('.banner:not(.team)').forEach((n) => n.remove());
        return fx('banner ' + cls, text, 0, 0, cls.includes('team') ? 1800 : 1300, 'left:50%');
      };
      const shake = (u: Unit) => { const v = views.get(u.uid); if (!v) return; v.el.classList.remove('hit'); void v.el.offsetWidth; v.el.classList.add('hit'); setTimeout(() => v.el.classList.remove('hit'), 360); };
      const body = (u: Unit): Body => {
        const v = views.get(u.uid)!;
        const hh = v.h * v.feet;
        return { x: v.x, y: v.y - hh * (u.side === 'enemy' ? 0.42 : 0.5), top: v.y - hh, feet: v.y, w: v.w, h: hh, side: u.side, boss: !!u.boss };
      };
      const lungeOf = (a: Unit) => async (t: Body, mode: 'dash' | 'jump' | 'spin' = 'dash') => {
        const va = views.get(a.uid);
        if (!va) return () => {};
        const dir = Math.sign(t.x - va.x) || 1;
        const dx = (t.x - va.x) - dir * (t.w * 0.38 + va.w * 0.22), dy = (t.feet - va.y) * 0.9 + 4;
        sfx.whoosh(0.22, 0.2);
        FX.burst(va.x, va.y - 6, 8, { c: '#c8b898', shape: 'smoke', add: false, speed: [30, 140], size: [12, 22], s1: 1.6, life: [0.4, 0.7], angle: dir > 0 ? Math.PI : 0, spread: 0.6, grav: -30 });
        va.el.style.transition = mode === 'jump' ? 'transform .3s cubic-bezier(.3,-.7,.6,1)' : mode === 'spin' ? 'transform .32s ease-in' : 'transform .2s ease-in';
        va.el.style.zIndex = '900';
        va.el.style.transform = `translate(${dx}px,${dy}px)${mode === 'spin' ? ' rotate(360deg)' : ''}`;
        await sleep(mode === 'dash' ? 200 : 300);
        return () => {
          va.el.style.transition = 'transform .32s ease-out';
          va.el.style.transform = '';
          setTimeout(() => { va.el.style.zIndex = String(Math.round(va.y)); va.el.style.transition = ''; }, 340);
        };
      };
      const fadeOf = (a: Unit) => (alpha: number, ms: number) => { const v = views.get(a.uid); if (!v) return; v.el.style.opacity = String(alpha); setTimeout(() => (v.el.style.opacity = ''), ms); };
      const STATUS_SND: Record<string, () => void> = { veneno: sfx.poison, sono: sfx.sleep, atordoado: sfx.stun, congelado: sfx.ice, queimadura: () => sfx.fire(false), maldicao: sfx.debuff, cego: sfx.debuff, atkDown: sfx.debuff, defDown: sfx.debuff, magDown: sfx.debuff };

      // ---------- event player ----------
      const play = async (evs: Ev[]) => {
        let back: (() => void) | null = null;
        let style: HitStyle = 'element', scale = 1, quiet = false, hitDelay = 330, nHit = 0;
        for (let i = 0; i < evs.length; i++) {
          const ev = evs[i];
          if (!alive) return;
          switch (ev.t) {
            case 'team': banner(`🤝 ${ev.name}!`, 'team'); break;
            case 'act': {
              back?.(); back = null;
              banner(`${ev.icon ?? ''} ${ev.name}`, ev.actor.side === 'hero' ? 'hero' : '');
              const nextAct = evs.findIndex((e, j) => j > i && e.t === 'act');
              const hits = evs.slice(i + 1, nextAct < 0 ? undefined : nextAct).filter((e) => e.t === 'hit' || e.t === 'miss').length;
              const sk = ev.skillId ? SKILLS[ev.skillId] : undefined;
              const ts = ev.targets.filter((t) => views.has(t.uid)).map(body);
              if (!views.has(ev.actor.uid)) break;
              const out = await cast(ev.skillId ?? '', ev.anim, sk?.kind ?? '', {
                fx: FX, a: body(ev.actor), ts, evo: !!sk?.evoOf, el: ev.element, hits, classId: ev.actor.classId,
                lunge: lungeOf(ev.actor), fade: fadeOf(ev.actor),
              });
              back = out.back ?? null; style = out.style ?? 'element'; scale = out.scale ?? 1; quiet = !!out.quiet; nHit = 0;
              hitDelay = Math.max(95, 330 - hits * 28);
              break;
            }
            case 'hit': {
              shake(ev.target);
              if (views.has(ev.target.uid) && (ev.amount > 0 || ev.absorbed)) hitFx(FX, body(ev.target), ev.element, style, ev.crit, scale, quiet && nHit > 0);
              nHit++;
              num(ev.target, String(ev.amount), (ev.crit ? 'crit ' : '') + (ev.eff === 'weak' ? 'weak' : ''));
              if (ev.crit) label(ev.target, 'CRÍTICO!');
              else if (ev.eff === 'weak') label(ev.target, 'FRAQUEZA!');
              else if (ev.eff === 'resist') label(ev.target, 'resiste…');
              if (ev.absorbed) num(ev.target, `🛡️${ev.absorbed}`, 'small');
              refresh();
              await sleep(ev.crit ? hitDelay + 120 : hitDelay);
              break;
            }
            case 'miss': sfx.miss(); num(ev.target, 'Errou!', 'miss'); await sleep(300); break;
            case 'heal': if (views.has(ev.target.uid)) { const tb = body(ev.target); FX.burst(tb.x, tb.y, 8, { c: '#8af07a', shape: 'plus', add: false, speed: [10, 50], size: [5, 9], life: [0.6, 1], grav: -100 }); } num(ev.target, '+' + ev.amount, 'heal'); refresh(); await sleep(280); break;
            case 'mp': if (views.has(ev.target.uid)) { const tb = body(ev.target); FX.burst(tb.x, tb.y, 8, { c: '#7ad0ff', speed: [20, 80], size: [5, 9], life: [0.6, 1], grav: -80 }); } num(ev.target, `+${ev.amount} MP`, 'mp'); refresh(); await sleep(220); break;
            case 'dot': {
              shake(ev.target);
              if (views.has(ev.target.uid)) { const tb = body(ev.target); statusFx(FX, tb.x, tb.y, ev.id); }
              (STATUS_SND[ev.id] ?? sfx.punch)();
              num(ev.target, String(ev.amount), 'dot'); label(ev.target, STATUS_INFO[ev.id].icon + ' ' + STATUS_INFO[ev.id].name); refresh(); await sleep(480);
              break;
            }
            case 'status': {
              const info = STATUS_INFO[ev.id];
              if (ev.on) {
                num(ev.target, `${info.icon} ${info.name}`, 'small');
                if (views.has(ev.target.uid)) { const tb = body(ev.target); statusFx(FX, tb.x, tb.y, ev.id); }
                STATUS_SND[ev.id]?.();
              }
              refresh();
              await sleep(ev.on ? 260 : 60);
              break;
            }
            case 'ko': {
              if (views.has(ev.target.uid)) {
                const tb = body(ev.target);
                if (ev.target.side === 'enemy') {
                  sfx.poof();
                  FX.burst(tb.x, tb.y, 26, { c: ['#4a3a5a', '#6a5a7a', '#2a1a3a'], shape: 'smoke', add: false, speed: [40, 220], size: [24, 46], s1: 2, life: [0.7, 1.3], grav: -60 });
                  FX.burst(tb.x, tb.y, 24, { c: ['#c77dff', '#ffffff', '#ffe14a'], shape: 'star', speed: [100, 380], size: [5, 10], life: [0.5, 1] });
                  FX.light(tb.x, tb.y, 220, '#c77dff', 0.6);
                } else { sfx.ko(); FX.burst(tb.x, tb.feet, 14, { c: '#c8b898', shape: 'smoke', add: false, speed: [40, 160], size: [16, 28], s1: 1.6, life: [0.5, 0.9] }); }
              }
              refresh(); await sleep(500);
              break;
            }
            case 'revive': if (views.has(ev.target.uid)) { const tb = body(ev.target); healFx(FX, tb, '#fff6b0', true); } sfx.heal(); num(ev.target, 'De pé!', 'heal'); refresh(); await sleep(450); break;
            case 'text': if (ev.target && views.has(ev.target.uid)) label(ev.target, ev.text); else toast(ev.text); await sleep(500); break;
            case 'skip': label(ev.target, `${STATUS_INFO[ev.id].icon} ${STATUS_INFO[ev.id].name}!`); if (views.has(ev.target.uid)) { const tb = body(ev.target); statusFx(FX, tb.x, tb.y, ev.id); } STATUS_SND[ev.id]?.(); await sleep(650); break;
            case 'flee': banner('🏃 Fugiram!', 'hero'); await sleep(700); break;
          }
        }
        back?.();
        refresh();
      };

      // Mascote/herói reserva entra no lugar de quem caiu.
      const fillKO = async () => {
        for (const u of [...b.active]) {
          if (u.hp <= 0 && b.reserve && b.reserve.hp > 0) { const evs = b.callReserve(u); refresh(); await play(evs); }
        }
      };

      // ---------- input ----------
      type Act = { k: 'skill'; sk: Skill; t: Unit | null } | { k: 'item'; id: string; t: Unit | null } | { k: 'swap' } | { k: 'team' };

      const pickTarget = (pool: Unit[], prompt: string): Promise<Unit | null> => new Promise((res) => {
        if (!pool.length) { res(null); return; }
        let i = 0;
        const hint = el('div', 'hint', prompt + (TOUCH ? ' · toque no alvo' : ' · ←/→ escolhe · Enter confirma · Esc volta'));
        root.appendChild(hint);
        const back = el('button', 'btn tback', '↩ Voltar');
        root.appendChild(back);
        const arrow = el('div', 'tarrow', '▼');
        fxL.appendChild(arrow);
        const mark = () => {
          for (const v of views.values()) { v.el.classList.remove('target', 'sel'); }
          cardsEl.querySelectorAll('.hc').forEach((c) => c.classList.remove('target'));
          pool.forEach((u, j) => {
            const v = views.get(u.uid);
            if (v) { v.el.classList.add('target'); if (j === i) v.el.classList.add('sel'); }
            cardsEl.querySelector(`.hc[data-uid="${u.uid}"]`)?.classList.add('target');
          });
          const v = views.get(pool[i].uid);
          if (v) Object.assign(arrow.style, { left: `${v.x}px`, top: `${v.y - v.h * v.feet - (v.u.side === 'enemy' ? 70 : 10)}px` });
        };
        const done = (u: Unit | null) => {
          hint.remove(); arrow.remove(); back.remove();
          for (const v of views.values()) { v.el.classList.remove('target', 'sel'); v.el.onclick = null; v.el.onmouseenter = null; }
          cardClick = null;
          setKeys(null);
          res(u);
        };
        pool.forEach((u, j) => {
          const v = views.get(u.uid);
          if (v) { v.el.onclick = () => done(u); v.el.onmouseenter = () => { i = j; mark(); }; }
        });
        cardClick = (uid) => { const u = pool.find((x) => x.uid === uid); if (u) done(u); };
        back.addEventListener('click', () => done(null));
        // ordem visual: da esquerda para a direita
        pool.sort((a, c) => (views.get(a.uid)?.x ?? 0) - (views.get(c.uid)?.x ?? 0));
        setKeys((e) => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'a' || e.key === 'w') { i = (i + pool.length - 1) % pool.length; mark(); }
          else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'd' || e.key === 's') { i = (i + 1) % pool.length; mark(); }
          else if (e.key === 'Enter' || e.key === ' ' || e.key === 'e') done(pool[i]);
          else if (e.key === 'Escape' || e.key === 'Backspace') done(null);
          return true;
        });
        mark();
      });

      const targetFor = async (u: Unit, target: string, name: string): Promise<{ ok: boolean; t: Unit | null }> => {
        if (target === 'enemy') { const t = await pickTarget(b.aliveEnemies(), `${name}: escolha o alvo`); return { ok: !!t, t }; }
        if (target === 'ally') { const t = await pickTarget(b.aliveActive(), `${name}: em quem?`); return { ok: !!t, t }; }
        if (target === 'deadAlly') { const t = await pickTarget(b.active.filter((x) => x.hp <= 0), `${name}: quem levantar?`); return { ok: !!t, t }; }
        return { ok: true, t: null };
      };

      const closeSub = () => root.querySelectorAll('.sub').forEach((n) => n.remove());

      const listMenu = <T,>(rows: { html: string; off: boolean; v: T }[], empty: string): Promise<T | null> => new Promise((res) => {
        closeSub();
        const box = el('div', 'sub', (rows.length ? rows.map((r, i) => `<div class="sk ${r.off ? 'off' : ''}" data-i="${i}">${r.html.replace('{n}', String(i + 1))}</div>`).join('') : `<div class="hl" style="padding:10px">${empty}</div>`) + '<div class="sk back" data-back="1">↩ Voltar</div>');
        root.appendChild(box);
        const done = (v: T | null) => { box.remove(); setKeys(null); res(v); };
        box.querySelectorAll('.sk').forEach((d) => d.addEventListener('click', () => {
          if ((d as HTMLElement).dataset.back) { done(null); return; }
          const r = rows[+(d as HTMLElement).dataset.i!]; if (!r.off) done(r.v);
        }));
        setKeys((e) => {
          const n = parseInt(e.key, 10);
          if (n >= 1 && n <= rows.length && !rows[n - 1].off) done(rows[n - 1].v);
          else if (e.key === 'Escape' || e.key === 'Backspace') done(null);
          return true;
        });
      });

      const chooseAction = (u: Unit): Promise<Act> => new Promise((resolve) => {
        const isHero = u.kind === 'hero';
        const basic = isHero ? skill(CLASSES[u.classId!].basic) : null;
        const own = u.skills.filter((s) => s.id !== basic?.id && s.id !== 'fugir');
        const items = Object.keys(G.items).filter((k) => G.items[k] > 0 && CONSUMABLES[k]);
        const canSwap = !!b.reserve && b.reserve.hp > 0;
        const team = b.teamBar >= 100 && isHero;
        const btns: { label: string; off: boolean; run: () => void }[] = [
          { label: `${basic?.icon ?? '⚔️'} Atacar`, off: !basic, run: () => go(basic!) },
          { label: '✨ Habilidades', off: !own.length, run: () => skillsMenu() },
          { label: '🛡️ Defender', off: false, run: () => go(skill('defender')) },
          { label: '🎒 Itens', off: !items.length, run: () => itemsMenu() },
          { label: `🔄 Trocar`, off: !canSwap, run: () => resolve({ k: 'swap' }) },
          { label: '🏃 Fugir', off: b.isBoss, run: () => go(skill('fugir')) },
        ];
        if (team) btns.push({ label: '🤝 Equipe!', off: false, run: () => resolve({ k: 'team' }) });
        const go = async (sk: Skill) => {
          setKeys(null);
          const r = await targetFor(u, sk.target, sk.name);
          if (!r.ok) { draw(); return; }
          resolve({ k: 'skill', sk, t: r.t });
        };
        const skillsMenu = async () => {
          setKeys(null);
          const rows = own.map((s) => ({
            html: `<span class="i">${s.icon ?? '✨'}</span><div><div class="n">{n}. ${s.name}</div><div class="d">${s.desc}</div></div><span class="c">${s.mp ? s.mp + ' MP' : ''}</span>`,
            off: !b.canUse(u, s), v: s,
          }));
          const s = await listMenu(rows, 'Nenhuma habilidade.');
          if (!s) { draw(); return; }
          go(s);
        };
        const itemsMenu = async () => {
          setKeys(null);
          const rows = items.map((id) => ({
            html: `<span class="i">${itemIcon(id)}</span><div><div class="n">{n}. ${itemName(id)} <span style="color:#ffe08a">×${G.items[id]}</span></div><div class="d">${CONSUMABLES[id].desc}</div></div>`,
            off: CONSUMABLES[id].target === 'deadAlly' && !b.active.some((x) => x.hp <= 0), v: id,
          }));
          const id = await listMenu(rows, 'Mochila vazia.');
          if (!id) { draw(); return; }
          const it = CONSUMABLES[id];
          const r = await targetFor(u, it.target, it.name);
          if (!r.ok) { draw(); return; }
          resolve({ k: 'item', id, t: r.t });
        };
        const draw = () => {
          closeSub();
          const name = u.kind === 'mascot' ? u.name : `${u.name}`;
          cmdEl.innerHTML = `<div class="turn">Vez de <b>${name}</b> — o que fazer?</div>
            <div class="btns" style="grid-template-columns:repeat(${btns.length > 6 ? 4 : 3},1fr)">${btns.map((bt, i) => `<div class="b ${bt.off ? 'off' : ''} ${bt.label.includes('Equipe') ? 'team' : ''}" data-i="${i}"><span style="opacity:.6">${i + 1}</span> ${bt.label}</div>`).join('')}</div>
            ${teamBarHtml()}`;
          cmdEl.querySelectorAll('.b').forEach((d) => d.addEventListener('click', () => { const bt = btns[+(d as HTMLElement).dataset.i!]; if (!bt.off) bt.run(); }));
          setKeys((e) => {
            const n = parseInt(e.key, 10);
            if (n >= 1 && n <= btns.length && !btns[n - 1].off) btns[n - 1].run();
            else if ((e.key === 'Enter' || e.key === ' ') && basic) btns[0].run();
            return true;
          });
        };
        draw();
      });

      const teamBarHtml = () => `<div class="tb">🤝 Ataque em Equipe <div class="bar gteam" style="flex:1;height:16px"><div style="width:${b.teamBar}%"></div></div> ${Math.floor(b.teamBar)}%</div>`;
      const idleCmd = (text: string) => { cmdEl.innerHTML = `<div class="turn">${text}</div>${teamBarHtml()}`; };

      const setTurn = (u: Unit | null) => {
        for (const v of views.values()) v.el.classList.remove('turn');
        activeUid = u ? u.uid : -1;
        if (u && u.side === 'hero') views.get(u.uid)?.el.classList.add('turn');
        drawCards();
      };

      const extraTurn = (u: Unit) => u.hp > 0 && b.has(u, 'spdUp') && Math.random() < 0.3 && !b.outcome();

      // ---------- loop ----------
      const heroTurn = async (u: Unit, extra = false) => {
        setTurn(u);
        if (!extra) {
          const ts = b.turnStart(u);
          await play(ts.evs);
          if (ts.skip || u.hp <= 0) { await fillKO(); return; }
        }
        const a = await chooseAction(u);
        idleCmd('…');
        let evs: Ev[] = [];
        if (a.k === 'skill') evs = b.useSkill(u, a.sk, a.t);
        else if (a.k === 'item') evs = b.useItem(u, a.id, a.t);
        else if (a.k === 'team') evs = b.teamAttack(u);
        else { evs = b.swap(u); refresh(); }
        await play(evs);
        await fillKO();
        if (!extra && extraTurn(u)) { label(u, '👟 Pressa!'); await sleep(500); await heroTurn(u, true); }
      };

      const enemyTurn = async (e: Unit) => {
        setTurn(e);
        const v = views.get(e.uid);
        v?.el.classList.add('sel');
        await sleep(250);
        v?.el.classList.remove('sel');
        const ts = b.turnStart(e);
        await play(ts.evs);
        if (ts.skip || e.hp <= 0) return;
        const c = b.enemyChoose(e);
        await play(b.useSkill(e, c.sk, c.target));
        await fillKO();
        if (extraTurn(e)) { label(e, '👟 Pressa!'); await sleep(400); const c2 = b.enemyChoose(e); await play(b.useSkill(e, c2.sk, c2.target)); await fillKO(); }
      };

      const loop = async () => {
        refresh();
        idleCmd(b.isBoss ? 'O chefe se aproxima!' : 'Monstros apareceram!');
        banner(b.isBoss ? '⚠️ CHEFE: Carvalho Corrompido' : `${b.enemies.length} monstro${b.enemies.length > 1 ? 's' : ''}!`);
        await sleep(900);
        await fillKO();
        let res: BattleResult | null = null;
        while (alive && !res) {
          // fase dos heróis
          for (const u of b.active) u.acted = false;
          for (;;) {
            const next = b.active.find((u) => u.hp > 0 && !u.acted);
            if (!next) break;
            await heroTurn(next);
            next.acted = true;
            if ((res = b.outcome())) break;
          }
          if (res) break;
          // fase dos monstros
          idleCmd('Vez dos monstros…');
          for (const e of [...b.enemies]) {
            if (e.hp <= 0) continue;
            await enemyTurn(e);
            if ((res = b.outcome())) break;
          }
          setTurn(null);
        }
        await finish(res!);
      };

      // ---------- end ----------
      const finish = async (res: BattleResult) => {
        setKeys(null);
        b.commit();
        playMusic(null);
        if (res === 'win') {
          sfx.victory();
          banner('🏆 Vitória!', 'hero');
          await sleep(1300);
          await rewards();
        } else if (res === 'lose') {
          sfx.defeat();
          banner('💤 Derrota…');
          await sleep(1600);
        }
        alive = false;
        resolve(res);
      };

      const rewards = () => new Promise<void>((done) => {
        let xpEach = 0, gold = 0, ph = 0;
        const loot: string[] = [...b.stolenItems];
        for (const e of b.enemies) {
          const sp = SPECIES[e.id];
          xpEach += sp.xp * (1 + 0.12 * (e.level - 1)) * XP_MULT;
          gold += Math.round(sp.gold * (1 + 0.1 * (e.level - 1)));
          ph += phFor(sp.xp, e.level, !!e.boss);
          for (const d of sp.drops) if (Math.random() < d.chance) loot.push(d.item);
        }
        xpEach = Math.round(xpEach);
        G.gold += gold;
        G.stats.wins++;
        for (const it of loot) addItem(it);
        const ups = (['neymur', 'letron', 'byle'] as HeroId[]).map((id) => {
          const h = G.heroes[id];
          if (h.hp <= 0) h.hp = 1; // quem caiu levanta com 1 de vida depois da vitória
          h.ph += ph;
          return { id, ...giveXp(id, xpEach) };
        });
        const ach = checkAchievements();
        const lootTxt = loot.length ? loot.map((i) => `${itemIcon(i)} ${itemName(i)}`).join(' · ') : 'nenhum item';
        const ov = el('div', 'modal-ov');
        ov.style.zIndex = '3000';
        ov.innerHTML = `<div class="modal wide"><div class="modal-body res">
          <h2>Vitória!</h2>
          <div class="loot">⭐ +${xpEach} XP · <span style="color:#c9a6ff">✨ +${ph} PH</span> para cada · 🪙 +${gold} ouro</div>
          <div class="loot" style="font-size:18px;color:#cfd6ff">Itens: ${lootTxt}</div>
          <div class="lv">${ups.map((u) => {
            const h = G.heroes[u.id];
            return `<div class="lvc"><div class="ph" style="width:90px;height:90px">${portraitSVG(h.classId!)}</div>
              <div class="hn" style="font-size:22px">${u.id[0].toUpperCase() + u.id.slice(1)} <span>Nv ${h.level}</span></div>
              <div class="bar gteam" style="height:12px;margin:6px 0"><div style="width:${(h.xp / XP_TO_NEXT(h.level)) * 100}%"></div></div>
              ${u.levels ? `<div class="up">▲ Subiu de nível!</div>` : `<div class="hl">${h.xp}/${XP_TO_NEXT(h.level)} XP</div>`}
              <div class="hl">✨ PH: <b>${h.ph}</b></div>
              ${u.newSkills.map((s) => `<div class="ns">Liberada para aprender: ${s}</div>`).join('')}
              ${affordable(h) ? `<div class="ns" style="color:#c9a6ff">✨ Pode aprender/evoluir ${affordable(h)} habilidade${affordable(h) > 1 ? 's' : ''}!</div>` : ''}</div>`;
          }).join('')}</div>
          ${ups.some((u) => affordable(G.heroes[u.id])) ? '<div class="hl" style="margin-bottom:10px">Abra a Árvore de Habilidades no mapa: ' + (TOUCH ? 'botão <b>✨ Habilidades</b>' : 'tecla <b>K</b> (ou Esc → Habilidades)') + '.</div>' : ''}
          <button class="btn primary">Continuar ▶</button></div></div>`;
        root.appendChild(ov);
        sfx.coin();
        if (ups.some((u) => u.levels)) setTimeout(() => sfx.levelUp(), 350);
        let closed = false;
        const close = () => { if (closed) return; closed = true; pop(); ov.remove(); for (const a of ach) toast(`🏅 Conquista: ${achievementName(a)}`, 'good'); done(); };
        ov.querySelector('button')!.addEventListener('click', close);
        const pop = pushKeys((e) => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape' || e.key === 'e') close(); return true; });
      });

      playMusic(b.isBoss ? 'boss' : 'battle');
      loop();
      return () => { alive = false; setKeys(null); FX.destroy(); };
    });
  });
}

/** Multiplicador de XP do capítulo 1 (ajustado no teste de balanceamento). */
export const XP_MULT = 1.5;
