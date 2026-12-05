// Exploração com câmera de cima (Modelo A): grupo andando em fila, monstros que patrulham e perseguem,
// baús, placas, porta da casa (descansar/salvar) e a barreira de espinhos do chefe.
import { CLASSES } from '../data/classes';
import { itemIcon, itemName } from '../data/items';
import { SPECIES, tierOf } from '../data/monsters';
import { BOSS_INTRO, Line } from '../data/story';
import { HeroId } from '../data/types';
import { G, HERO_ORDER, addItem, heroStats, restoreAll, saveGame } from '../game/state';
import {
  BARRIER, BOSS_GROUP, BOSS_POS, CHESTS, DOOR, FieldMap, GROUPS, Group, KILLS_TO_OPEN, MH, MW, SIGNS, START, buildMap, inRiver,
} from './fieldmap';
import { MenuTab, openMenu } from './menu';
import { playMusic, sfx } from './sfx';
import { TOUCH, mountJoystick, touchButton } from './touch';
import { affordable } from '../game/state';
import { HERO_BOX, classSVG, monsterLook, monsterSVG, portraitSVG } from './sprites';
import { H, W, choose, el, encounterFlash, fade, pushKeys, say, showScreen, toast } from './ui';

export interface FieldSave { x: number; y: number; beaten: string[]; wins: number; chests: string[]; barrierOpen: boolean; bossDone: boolean }
export function fieldSave(): FieldSave {
  const g = G as unknown as { field?: FieldSave };
  g.field ??= { x: START.x, y: START.y, beaten: [], wins: 0, chests: [], barrierOpen: false, bossDone: false };
  g.field.wins ??= 0;
  return g.field;
}

let MAP: FieldMap | null = null;
export function getMap() { return (MAP ??= buildMap()); }

export type BattleStarter = (members: { species: string; level: number }[], opts: { boss?: boolean; groupId?: string }) => void;
let startBattle: BattleStarter = () => {};
export function setBattleStarter(fn: BattleStarter) { startBattle = fn; }

const HK = 0.205; // escala dos heróis no mapa
interface Walker { id: HeroId; el: HTMLElement; x: number; y: number; flip: boolean }
interface Roamer { g: Group; el: HTMLElement; x: number; y: number; tx: number; ty: number; wait: number; alert: boolean; grace: number }

export function showField(opts: { graceMs?: number; intro?: Line[]; onIntroDone?: () => void } = {}) {
  showScreen((root) => {
    const fs = fieldSave();
    const map = getMap();
    root.innerHTML = `<div class="world"><div class="ground" style="width:${MW}px;height:${MH}px">${map.ground}</div></div><div class="hud"></div>`;
    const world = root.querySelector('.world') as HTMLElement;
    const hud = root.querySelector('.hud') as HTMLElement;
    const objEls = new Map<string, HTMLElement>();
    for (const o of map.objs) {
      const d = el('div', 'obj', o.svg);
      Object.assign(d.style, { left: o.x + 'px', top: o.y + 'px', width: o.w + 'px', height: o.h + 'px', zIndex: String(Math.round(o.z)) });
      if (o.id.startsWith('c:') || o.id.startsWith('co:') || o.id === 'barrier') objEls.set(o.id, d);
      world.appendChild(d);
    }
    const chestOpen = (id: string) => fs.chests.includes(id);
    const refreshChests = () => {
      for (const c of CHESTS) {
        objEls.get('c:' + c.id)!.style.display = chestOpen(c.id) ? 'none' : '';
        objEls.get('co:' + c.id)!.style.display = chestOpen(c.id) ? '' : 'none';
      }
      objEls.get('barrier')!.style.display = fs.barrierOpen ? 'none' : '';
    };
    refreshChests();

    // ---- boss marker
    let bossEl: HTMLElement | null = null;
    if (!fs.bossDone) {
      bossEl = el('div', 'mon boss');
      const w = 260, h = w * 380 / 420;
      Object.assign(bossEl.style, { left: BOSS_POS.x - w / 2 + 'px', top: BOSS_POS.y - h * 0.92 + 'px', width: w + 'px', height: h + 'px', zIndex: String(BOSS_POS.y) });
      bossEl.innerHTML = `<div class="bob">${monsterSVG('carvalho', 2)}</div><div class="tag" style="top:-24px">Carvalho Ancião <b>Nv 9</b></div>`;
      world.appendChild(bossEl);
    }

    // ---- party walkers (líder = primeiro da fila)
    const order: HeroId[] = ['neymur', 'byle', 'letron'];
    const walkers: Walker[] = order.map((id) => {
      const box = HERO_BOX[id];
      const w = box.w * HK, h = box.h * HK;
      const e = el('div', 'walker');
      Object.assign(e.style, { width: w + 'px', height: h + 'px' });
      e.innerHTML = `<div class="shadow" style="left:${w * 0.2}px;top:${h * box.feet - 6}px;width:${w * 0.6}px;height:12px"></div><div class="inner"><div class="bob">${classSVG(G.heroes[id].classId!)}</div></div>`;
      world.appendChild(e);
      return { id, el: e, x: fs.x, y: fs.y, flip: false };
    });
    const trail: { x: number; y: number }[] = [];
    for (let i = 0; i < 80; i++) trail.push({ x: fs.x - i * 0.01, y: fs.y });
    const placeWalker = (wk: Walker) => {
      const box = HERO_BOX[wk.id];
      const w = box.w * HK, h = box.h * HK;
      wk.el.style.left = wk.x - w / 2 + 'px';
      wk.el.style.top = wk.y - h * box.feet + 'px';
      wk.el.style.zIndex = String(Math.round(wk.y));
      wk.el.classList.toggle('flip', wk.flip);
    };

    // ---- roaming monster groups
    const roamers: Roamer[] = [];
    for (const g of GROUPS) {
      if (fs.beaten.includes(g.id)) continue;
      const lead = g.members[0];
      const tier = tierOf(lead.level);
      const look = monsterLook(lead.species, tier);
      const w = 130 * look.scale * SPECIES[lead.species].size, h = w * 230 / 260;
      const e = el('div', 'mon');
      Object.assign(e.style, { width: w + 'px', height: h + 'px' });
      const names = g.members.length > 1 ? `${SPECIES[lead.species].name} +${g.members.length - 1}` : SPECIES[lead.species].name;
      e.innerHTML = `<div class="flipw" style="position:absolute;inset:0"><div class="bob" style="${look.aura ? 'filter:drop-shadow(0 0 8px #c050ff)' : ''}">${monsterSVG(lead.species, tier)}</div></div><div class="tag" style="top:-16px">${names} <b>Nv ${lead.level}</b></div>`;
      world.appendChild(e);
      roamers.push({ g, el: e, x: g.x, y: g.y, tx: g.x, ty: g.y, wait: Math.random() * 2, alert: false, grace: (opts.graceMs ?? 0) / 1000 });
    }
    const placeRoamer = (r: Roamer) => {
      const w = parseFloat(r.el.style.width), h = parseFloat(r.el.style.height);
      r.el.style.left = r.x - w / 2 + 'px';
      r.el.style.top = r.y - h * 0.896 + 'px';
      r.el.style.zIndex = String(Math.round(r.y));
    };

    // ---- HUD
    const prompt = el('div', 'prompt');
    prompt.style.display = 'none';
    world.appendChild(prompt);
    const drawHud = () => {
      const left = Math.min(fs.wins, KILLS_TO_OPEN);
      const pend = HERO_ORDER.reduce((a, id) => a + affordable(G.heroes[id]), 0);
      hud.innerHTML = `<div class="area"><div class="an">Floresta Inicial</div><div class="as">Floresta Sussurrante · Região 1</div></div>
        <div class="quests"><div class="qh">📜 Missões</div>
          <div class="q ${fs.barrierOpen ? 'done' : 'main'}">⭐ Derrote grupos corrompidos <b>${left}/${KILLS_TO_OPEN}</b></div>
          <div class="q ${fs.bossDone ? 'done' : fs.barrierOpen ? 'main' : ''}">🌳 Liberte o Carvalho Ancião ${fs.barrierOpen && !fs.bossDone ? '<b>!</b>' : ''}</div>
          <div class="q">🎁 Baús encontrados <b>${fs.chests.length}/${CHESTS.length}</b></div></div>
        <div class="party"><div class="pf">${HERO_ORDER.map((id) => {
          const h = G.heroes[id], s = heroStats(h);
          return `<div class="pp"><div class="ph">${portraitSVG(h.classId!)}</div><div class="pl">Nv ${h.level}</div><div class="pb"><div style="width:${Math.max(0, h.hp / s.hp * 100)}%"></div></div><div class="pb mp"><div style="width:${Math.max(0, h.mp / s.mp * 100)}%"></div></div></div>`;
        }).join('')}</div><div class="gold">🪙 ${G.gold} <span>· 🎒 ${Object.values(G.items).reduce((a, b) => a + b, 0)} itens</span></div></div>
        <div class="keys"><span><i>WASD</i> mover</span><span><i>Shift</i> correr</span><span><i>E</i> interagir</span><span><i>Esc</i> menu</span><span><i>K</i> habilidades</span><span><i>M</i> som</span><span><i>H</i> voltar p/ casa</span></div>
        <div class="hudbtns"><button class="btn hb ${pend ? 'glow' : ''}" data-hb="hab">✨ Habilidades <i>K</i>${pend ? `<span class="badge">${pend}</span>` : ''}</button><button class="btn hb" data-hb="menu">📜 Menu <i>Esc</i></button></div>
        ${pend ? `<div class="phnote" data-hb="hab">✨ Você pode aprender <b>${pend}</b> habilidade${pend > 1 ? 's' : ''}! ${TOUCH ? 'Toque aqui' : 'Aperte <i>K</i>'}</div>` : ''}`;
      hud.querySelectorAll('[data-hb]').forEach((b) => b.addEventListener('click', () => openTab((b as HTMLElement).dataset.hb === 'hab' ? 'hab' : 'status')));
    };
    drawHud();
    playMusic('field');

    // ---- input
    const keys = new Set<string>();
    let busy = false;
    const kd = (e: KeyboardEvent) => { keys.add(e.key.toLowerCase()); };
    const ku = (e: KeyboardEvent) => { keys.delete(e.key.toLowerCase()); };
    window.addEventListener('keydown', kd);
    window.addEventListener('keyup', ku);
    const blur = () => keys.clear();
    window.addEventListener('blur', blur);

    // controles de toque (celular): joystick à esquerda, botão de ação à direita
    const joy = { x: 0, y: 0 };
    let actBtn: HTMLElement | null = null;
    let unJoy = () => {};
    if (TOUCH) {
      unJoy = mountJoystick(root, joy, () => busy);
      actBtn = touchButton(root, 'act', '<b>✋</b><span>Interagir</span>', 'e');
    }

    type Inter = { label: string; x: number; y: number; act: () => Promise<void> };
    const interactables = (): Inter[] => {
      const list: Inter[] = [{ label: 'Descansar e salvar', x: DOOR.x, y: DOOR.y, act: restAtHouse }];
      for (const c of CHESTS) if (!chestOpen(c.id)) list.push({ label: 'Abrir baú', x: c.x, y: c.y, act: () => openChest(c.id) });
      for (const s of SIGNS) list.push({ label: 'Ler placa', x: s.x, y: s.y, act: () => say(s.text) });
      if (!fs.bossDone && fs.barrierOpen) list.push({ label: 'Enfrentar o Carvalho', x: BOSS_POS.x, y: BOSS_POS.y + 30, act: fightBoss });
      if (!fs.barrierOpen) list.push({ label: 'Espinhos sombrios', x: BARRIER.x + BARRIER.w / 2, y: BARRIER.y + BARRIER.h + 20, act: () => say(SIGNS[1].text.slice(1)) });
      return list;
    };
    let near: Inter | null = null;

    const openChest = async (id: string) => {
      const c = CHESTS.find((x) => x.id === id)!;
      fs.chests.push(id);
      refreshChests();
      sfx.chest();
      for (const l of c.loot) { addItem(l.item, l.n); toast(`${itemIcon(l.item)} ${itemName(l.item)} ×${l.n}`, 'good'); }
      drawHud();
    };
    const restAtHouse = async () => {
      const i = await choose('Casa velha', 'Descansar na cama? Recupera toda a vida e mana, salva o jogo e os monstros voltam.', ['Descansar e salvar', 'Agora não']);
      if (i !== 0) return;
      await fade('Zzz…', 1100);
      restoreAll();
      fs.beaten = []; // os grupos voltam; o progresso da barreira fica guardado em fs.wins
      fs.x = START.x; fs.y = START.y;
      G.flags.saved = true;
      saveGame();
      toast('💾 Jogo salvo!', 'good');
      stop();
      showField();
    };
    const fightBoss = async () => {
      await say(BOSS_INTRO);
      stop();
      fs.x = BOSS_POS.x; fs.y = BOSS_POS.y + 90;
      sfx.encounter();
      await encounterFlash();
      startBattle(BOSS_GROUP, { boss: true });
    };

    // Menu e Árvore de Habilidades: só abrem fora da batalha, quando nada mais está acontecendo
    function openTab(tab: MenuTab) {
      if (busy) return;
      busy = true; keys.clear(); sfx.select();
      openMenu(() => { busy = false; drawHud(); }, tab);
    }

    const pop = pushKeys((e) => {
      if (busy) return true;
      const k = e.key.toLowerCase();
      if ((k === 'e' || k === ' ' || k === 'enter') && near) { const n = near; busy = true; keys.clear(); n.act().finally(() => { busy = false; drawHud(); }); }
      else if (k === 'escape' || k === 'i') openTab('status');
      else if (k === 'k') openTab('hab');
      else if (k === 'h') {
        busy = true; keys.clear();
        fade('', 700).then(() => { fs.x = START.x; fs.y = START.y; for (const w of walkers) { w.x = fs.x; w.y = fs.y; } for (const t of trail) { t.x = fs.x; t.y = fs.y; } busy = false; });
      }
      return false;
    });

    // ---- collisions
    const solid = (x: number, y: number) => {
      if (x < 20 || y < 30 || x > MW - 20 || y > MH - 20) return true;
      if (inRiver(x, y)) return true;
      for (const c of map.circles) if (Math.hypot(c.x - x, c.y - y) < c.r + 14) return true;
      for (const r of map.rects) if (x > r.x - 12 && x < r.x + r.w + 12 && y > r.y - 8 && y < r.y + r.h + 8) return true;
      if (!fs.barrierOpen && x > BARRIER.x && x < BARRIER.x + BARRIER.w && y > BARRIER.y - 10 && y < BARRIER.y + BARRIER.h + 6) return true;
      if (!fs.bossDone && Math.hypot((x - BOSS_POS.x) / 1.6, y - BOSS_POS.y) < 50) return true;
      return false;
    };

    // ---- loop
    let raf = 0, last = performance.now(), alive = true, camX = 0, camY = 0;
    const lead = walkers[0];
    const stop = () => { alive = false; cancelAnimationFrame(raf); };
    const tick = (now: number) => {
      if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let mx = 0, my = 0;
      if (!busy && (joy.x || joy.y)) { mx = joy.x; my = joy.y; }
      if (!busy) {
        if (keys.has('arrowleft') || keys.has('a')) mx -= 1;
        if (keys.has('arrowright') || keys.has('d')) mx += 1;
        if (keys.has('arrowup') || keys.has('w')) my -= 1;
        if (keys.has('arrowdown') || keys.has('s')) my += 1;
      }
      const moving = mx !== 0 || my !== 0;
      if (moving) {
        // joystick: puxar só um pouco = andar devagar; até a borda = correr
        const l = Math.hypot(mx, my), push = Math.min(1, l);
        const sp = (keys.has('shift') || (joy.x || joy.y ? push > 0.92 : false) ? 420 : 270) * dt * (joy.x || joy.y ? Math.max(0.45, push) : 1);
        const nx = lead.x + (mx / l) * sp, ny = lead.y + (my / l) * sp;
        if (!solid(nx, ny)) { lead.x = nx; lead.y = ny; }
        else if (!solid(nx, lead.y)) lead.x = nx;
        else if (!solid(lead.x, ny)) lead.y = ny;
        if (mx) lead.flip = mx < 0;
        const t0 = trail[0];
        if (Math.hypot(t0.x - lead.x, t0.y - lead.y) > 4) { trail.unshift({ x: lead.x, y: lead.y }); trail.length = 80; }
      }
      // followers along the trail
      for (let i = 1; i < walkers.length; i++) {
        const wk = walkers[i];
        const t = trail[Math.min(trail.length - 1, i * 12)];
        if (Math.abs(t.x - wk.x) > 0.5) wk.flip = t.x < wk.x;
        wk.x += (t.x - wk.x) * Math.min(1, dt * 14);
        wk.y += (t.y - wk.y) * Math.min(1, dt * 14);
      }
      for (const wk of walkers) { wk.el.classList.toggle('moving', moving); placeWalker(wk); }
      fs.x = lead.x; fs.y = lead.y;

      // monsters
      for (const r of roamers) {
        r.grace = Math.max(0, r.grace - dt);
        const d = Math.hypot(lead.x - r.x, lead.y - r.y);
        const wasAlert = r.alert;
        r.alert = !busy && r.grace <= 0 && d < 260;
        if (r.alert && !wasAlert) { const ex = el('div', 'excl', '!'); r.el.appendChild(ex); setTimeout(() => ex.remove(), 700); }
        let tx = r.tx, ty = r.ty, speed = 45;
        if (r.alert) { tx = lead.x; ty = lead.y; speed = 115; }
        else {
          r.wait -= dt;
          if (r.wait <= 0 && Math.hypot(r.tx - r.x, r.ty - r.y) < 6) { const a = Math.random() * Math.PI * 2, rr = Math.random() * r.g.radius; r.tx = r.g.x + Math.cos(a) * rr; r.ty = r.g.y + Math.sin(a) * rr * 0.7; r.wait = 1 + Math.random() * 2.5; }
        }
        const dx = tx - r.x, dy = ty - r.y, l = Math.hypot(dx, dy);
        if (l > 2 && !busy) {
          const st = Math.min(l, speed * dt);
          const nx = r.x + (dx / l) * st, ny = r.y + (dy / l) * st;
          if (!inRiver(nx, ny) && Math.hypot(nx - r.g.x, ny - r.g.y) < r.g.radius + 260) { r.x = nx; r.y = ny; }
          if (Math.abs(dx) > 3) (r.el.firstElementChild as HTMLElement).style.transform = dx > 0 ? 'scaleX(-1)' : '';
        }
        placeRoamer(r);
        if (!busy && r.grace <= 0 && d < 46) {
          busy = true;
          stop();
          sfx.encounter();
          encounterFlash().then(() => startBattle(r.g.members, { groupId: r.g.id }));
          return;
        }
      }

      // interaction prompt
      near = null;
      if (!busy) {
        let best = 90;
        for (const it of interactables()) { const dd = Math.hypot(it.x - lead.x, it.y - lead.y); if (dd < best) { best = dd; near = it; } }
      }
      if (near) {
        prompt.style.display = '';
        prompt.innerHTML = `<span class="key">E</span>${near.label}`;
        prompt.style.left = near.x + 'px';
        prompt.style.top = near.y - 150 + 'px';
      } else prompt.style.display = 'none';
      if (actBtn && actBtn.classList.contains('on') !== !!near) actBtn.classList.toggle('on', !!near);

      // camera
      camX = Math.max(0, Math.min(MW - W, lead.x - W / 2));
      camY = Math.max(0, Math.min(MH - H, lead.y - H / 2 - 40));
      world.style.transform = `translate(${-camX}px, ${-camY}px)`;
      raf = requestAnimationFrame(tick);
    };
    // initial placement before first frame
    for (const wk of walkers) placeWalker(wk);
    for (const r of roamers) placeRoamer(r);
    raf = requestAnimationFrame(tick);

    if (opts.intro) {
      busy = true;
      setTimeout(async () => { await say(opts.intro!); busy = false; keys.clear(); drawHud(); opts.onIntroDone?.(); }, 350);
    }
    // barrier opening check (after battles)
    else if (!fs.barrierOpen && fs.wins >= KILLS_TO_OPEN) {
      fs.barrierOpen = true;
      busy = true;
      setTimeout(async () => {
        refreshChests();
        await say([{ who: 'narrador', text: 'Um estalo ecoa pela floresta… Os espinhos sombrios murcharam!' }, { who: 'letron', text: 'O caminho do Carvalho tá livre. Bora acabar com essa semente.' }]);
        busy = false; drawHud();
      }, 400);
    }

    return () => {
      stop();
      pop();
      window.removeEventListener('keydown', kd);
      window.removeEventListener('keyup', ku);
      window.removeEventListener('blur', blur);
      unJoy();
    };
  });
}

void CLASSES;
