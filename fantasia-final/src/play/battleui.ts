// Tela de batalha com a arte v3: heróis na diagonal à esquerda, monstros à direita,
// painel de comandos embaixo, animações de golpes e tela de recompensas.
import { forestBg3 } from '../art2/bg3';
import { CLASSES, XP_TO_NEXT } from '../data/classes';
import { CONSUMABLES, itemIcon, itemName } from '../data/items';
import { SPECIES, TIER_NAMES } from '../data/monsters';
import { skill } from '../data/skills';
import { ELEMENT_INFO, Element, HeroId, MascotId, STATUS_INFO, Skill } from '../data/types';
import { Battle, Ev, Unit } from '../game/battle';
import { G, achievementName, addItem, checkAchievements, giveXp } from '../game/state';
import { HERO_BOX, classSVG, mascotArt, monsterBox, monsterLook, monsterSVG, portraitSVG } from './sprites';
import { el, pushKeys, showScreen, sleep, toast } from './ui';

export type BattleResult = 'win' | 'lose' | 'fled';

// ---------- layout ----------
interface Slot { x: number; y: number; d: number }
const HERO_SLOTS: Slot[] = [
  { x: 172, y: 701, d: 1 },    // posição 0 (Neymur): mais perto da câmera
  { x: 605, y: 592, d: 0.82 }, // posição 1 (Letron): mais longe
  { x: 386, y: 645, d: 0.9 },  // posição 2 (Byle): no meio
];
const ENEMY_SLOTS: Slot[] = [{ x: 1070, y: 695, d: 1 }, { x: 1300, y: 585, d: 0.85 }, { x: 1450, y: 705, d: 0.95 }];
const BOSS_SLOTS: Slot[] = [{ x: 950, y: 705, d: 0.78 }, { x: 1335, y: 708, d: 0.93 }, { x: 860, y: 565, d: 0.6 }];

interface View { u: Unit; el: HTMLElement; x: number; y: number; w: number; h: number; feet: number }

const EL_COLOR = (e: Element) => ELEMENT_INFO[e]?.color ?? '#fff';

export function runBattle(members: { species: string; level: number }[], opts: { boss?: boolean; groupId?: string } = {}): Promise<BattleResult> {
  return new Promise((resolve) => {
    showScreen((root) => {
      const b = new Battle(members, 'floresta');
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
      const refresh = () => { syncUnits(); drawCards(); };

      // ---------- fx helpers ----------
      const headOf = (u: Unit) => { const v = views.get(u.uid)!; return { x: v.x, y: v.y - v.h * v.feet * 0.78 }; };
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
        const p = headOf(u);
        fx('num ' + cls, text, p.x + (Math.random() * 40 - 20), p.y + (Math.random() * 30 - 15));
      };
      const label = (u: Unit, text: string) => { if (!views.has(u.uid)) return; const p = headOf(u); fx('lbl', text, p.x + 40, p.y - 50); };
      const banner = (text: string, cls = '') => {
        root.querySelectorAll('.banner:not(.team)').forEach((n) => n.remove());
        return fx('banner ' + cls, text, 0, 0, cls.includes('team') ? 1500 : 1100, 'left:50%');
      };
      const shake = (u: Unit) => { const v = views.get(u.uid); if (!v) return; v.el.classList.remove('hit'); void v.el.offsetWidth; v.el.classList.add('hit'); setTimeout(() => v.el.classList.remove('hit'), 360); };
      const boom = (x: number, y: number, color: string, size = 160) =>
        fx('boom', '', x, y, 600, `width:${size}px;height:${size}px;background:radial-gradient(circle,#fff 0%,${color} 35%,${color}00 70%)`);
      const sparks = (u: Unit, glyph: string) => { const p = midOf(u); for (let i = 0; i < 5; i++) fx('spark', glyph, p.x + (Math.random() * 120 - 60), p.y + (Math.random() * 80 - 20), 950, `animation-delay:${i * 70}ms`); };
      const lunge = async (a: Unit, t: Unit) => {
        const va = views.get(a.uid), vt = views.get(t.uid);
        if (!va || !vt) return;
        const dx = (vt.x - va.x) * 0.55 - Math.sign(vt.x - va.x) * (vt.w * 0.35), dy = (vt.y - va.y) * 0.55;
        va.el.style.transform = `translate(${dx}px,${dy}px)`;
        va.el.style.zIndex = '800';
        await sleep(230);
        setTimeout(() => { va.el.style.transform = ''; setTimeout(() => (va.el.style.zIndex = String(Math.round(va.y))), 250); }, 160);
      };
      const shoot = async (a: Unit, t: Unit, color: string) => {
        const from = midOf(a), to = midOf(t);
        const p = fx('proj', '', from.x, from.y, 600, `background:radial-gradient(circle,#fff,${color} 50%,${color}00 72%);box-shadow:0 0 18px ${color};transition:left .26s linear,top .26s linear`);
        await sleep(20);
        p.style.left = `${to.x}px`; p.style.top = `${to.y}px`;
        await sleep(260);
        p.remove();
      };
      const pulse = (a: Unit) => { const v = views.get(a.uid); if (!v) return; v.el.style.transform = 'translateY(-14px) scale(1.04)'; setTimeout(() => (v.el.style.transform = ''), 260); };

      // ---------- event player ----------
      const play = async (evs: Ev[]) => {
        for (const ev of evs) {
          if (!alive) return;
          switch (ev.t) {
            case 'team': {
              fx('flash', '', 0, 0, 600);
              banner(`🤝 ${ev.name}!`, 'team');
              await sleep(900);
              break;
            }
            case 'act': {
              const heroSide = ev.actor.side === 'hero';
              if (ev.name !== 'Defender' || true) banner(`${ev.icon ?? ''} ${ev.name}`, heroSide ? 'hero' : '');
              const color = EL_COLOR(ev.element);
              const foes = ev.targets.filter((t) => t.side !== ev.actor.side && views.has(t.uid));
              if (ev.anim === 'melee' && foes[0]) await lunge(ev.actor, foes[0]);
              else if (ev.anim === 'projectile' && foes.length) { pulse(ev.actor); await Promise.all(foes.map((t) => shoot(ev.actor, t, color))); }
              else if (ev.anim === 'magic' || ev.anim === 'multi') {
                pulse(ev.actor);
                await sleep(200);
                if (ev.anim === 'multi') fx('flash', '', 0, 0, 600);
                for (const t of foes) { const m = midOf(t); boom(m.x, m.y, color, t.boss ? 300 : 200); }
                await sleep(260);
              } else {
                pulse(ev.actor);
                for (const t of ev.targets) if (views.has(t.uid)) sparks(t, ev.anim === 'heal' ? '✚' : '✦');
                await sleep(380);
              }
              break;
            }
            case 'hit': {
              shake(ev.target);
              const m = midOf(ev.target);
              boom(m.x, m.y, EL_COLOR(ev.element), 110);
              num(ev.target, String(ev.amount), (ev.crit ? 'crit ' : '') + (ev.eff === 'weak' ? 'weak' : ''));
              if (ev.crit) label(ev.target, 'CRÍTICO!');
              else if (ev.eff === 'weak') label(ev.target, 'FRAQUEZA!');
              else if (ev.eff === 'resist') label(ev.target, 'resiste…');
              if (ev.absorbed) num(ev.target, `🛡️${ev.absorbed}`, 'small');
              refresh();
              await sleep(330);
              break;
            }
            case 'miss': num(ev.target, 'Errou!', 'miss'); await sleep(300); break;
            case 'heal': num(ev.target, '+' + ev.amount, 'heal'); refresh(); await sleep(280); break;
            case 'mp': num(ev.target, `+${ev.amount} MP`, 'mp'); refresh(); await sleep(220); break;
            case 'dot': shake(ev.target); num(ev.target, String(ev.amount), 'dot'); label(ev.target, STATUS_INFO[ev.id].icon + ' ' + STATUS_INFO[ev.id].name); refresh(); await sleep(450); break;
            case 'status': {
              const info = STATUS_INFO[ev.id];
              if (ev.on) num(ev.target, `${info.icon} ${info.name}`, 'small');
              refresh();
              await sleep(ev.on ? 260 : 60);
              break;
            }
            case 'ko': refresh(); await sleep(450); break;
            case 'revive': num(ev.target, 'De pé!', 'heal'); refresh(); await sleep(400); break;
            case 'text': if (ev.target && views.has(ev.target.uid)) label(ev.target, ev.text); else toast(ev.text); await sleep(500); break;
            case 'skip': label(ev.target, `${STATUS_INFO[ev.id].icon} ${STATUS_INFO[ev.id].name}!`); await sleep(650); break;
            case 'flee': banner('🏃 Fugiram!', 'hero'); await sleep(700); break;
          }
        }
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
        const hint = el('div', 'hint', prompt + ' · ←/→ escolhe · Enter confirma · Esc volta');
        root.appendChild(hint);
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
          hint.remove(); arrow.remove();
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
        const box = el('div', 'sub', rows.length ? rows.map((r, i) => `<div class="sk ${r.off ? 'off' : ''}" data-i="${i}">${r.html.replace('{n}', String(i + 1))}</div>`).join('') : `<div class="hl" style="padding:10px">${empty}</div>`);
        root.appendChild(box);
        const done = (v: T | null) => { box.remove(); setKeys(null); res(v); };
        box.querySelectorAll('.sk').forEach((d) => d.addEventListener('click', () => { const r = rows[+(d as HTMLElement).dataset.i!]; if (!r.off) done(r.v); }));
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
        if (res === 'win') {
          banner('🏆 Vitória!', 'hero');
          await sleep(1100);
          await rewards();
        } else if (res === 'lose') {
          banner('💤 Derrota…');
          await sleep(1400);
        }
        alive = false;
        resolve(res);
      };

      const rewards = () => new Promise<void>((done) => {
        let xpEach = 0, gold = 0;
        const loot: string[] = [...b.stolenItems];
        for (const e of b.enemies) {
          const sp = SPECIES[e.id];
          xpEach += sp.xp * (1 + 0.12 * (e.level - 1)) * XP_MULT;
          gold += Math.round(sp.gold * (1 + 0.1 * (e.level - 1)));
          for (const d of sp.drops) if (Math.random() < d.chance) loot.push(d.item);
        }
        xpEach = Math.round(xpEach);
        G.gold += gold;
        G.stats.wins++;
        for (const it of loot) addItem(it);
        const ups = (['neymur', 'letron', 'byle'] as HeroId[]).map((id) => {
          const h = G.heroes[id];
          if (h.hp <= 0) h.hp = 1; // quem caiu levanta com 1 de vida depois da vitória
          return { id, ...giveXp(id, xpEach) };
        });
        const ach = checkAchievements();
        const lootTxt = loot.length ? loot.map((i) => `${itemIcon(i)} ${itemName(i)}`).join(' · ') : 'nenhum item';
        const ov = el('div', 'modal-ov');
        ov.style.zIndex = '3000';
        ov.innerHTML = `<div class="modal wide"><div class="modal-body res">
          <h2>Vitória!</h2>
          <div class="loot">⭐ +${xpEach} XP para cada · 🪙 +${gold} ouro</div>
          <div class="loot" style="font-size:18px;color:#cfd6ff">Itens: ${lootTxt}</div>
          <div class="lv">${ups.map((u) => {
            const h = G.heroes[u.id];
            return `<div class="lvc"><div class="ph" style="width:90px;height:90px">${portraitSVG(h.classId!)}</div>
              <div class="hn" style="font-size:22px">${u.id[0].toUpperCase() + u.id.slice(1)} <span>Nv ${h.level}</span></div>
              <div class="bar gteam" style="height:12px;margin:6px 0"><div style="width:${(h.xp / XP_TO_NEXT(h.level)) * 100}%"></div></div>
              ${u.levels ? `<div class="up">▲ Subiu de nível!</div>` : `<div class="hl">${h.xp}/${XP_TO_NEXT(h.level)} XP</div>`}
              ${u.newSkills.map((s) => `<div class="ns">Nova habilidade: ${s}</div>`).join('')}</div>`;
          }).join('')}</div>
          <button class="btn primary">Continuar ▶</button></div></div>`;
        root.appendChild(ov);
        let closed = false;
        const close = () => { if (closed) return; closed = true; pop(); ov.remove(); for (const a of ach) toast(`🏅 Conquista: ${achievementName(a)}`, 'good'); done(); };
        ov.querySelector('button')!.addEventListener('click', close);
        const pop = pushKeys((e) => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape' || e.key === 'e') close(); return true; });
      });

      loop();
      return () => { alive = false; setKeys(null); };
    });
  });
}

/** Multiplicador de XP do capítulo 1 (ajustado no teste de balanceamento). */
export const XP_MULT = 1.5;
