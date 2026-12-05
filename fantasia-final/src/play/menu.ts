// Menu fora da batalha: status do time, árvore de habilidades (PH) e uso de itens.
import { CLASSES, XP_TO_NEXT } from '../data/classes';
import { evoId } from '../data/evolutions';
import { CONSUMABLES, GEAR, MATERIALS, itemIcon, itemName } from '../data/items';
import { skill } from '../data/skills';
import { HeroId, STAT_NAMES, Skill, StatKey, TargetType } from '../data/types';
import { G, HERO_ORDER, affordable, evolveSkill, heroSkills, heroStats, learnSkill, skillTree } from '../game/state';
import { sfx } from './sfx';
import { TOUCH } from './touch';
import { portraitSVG } from './sprites';
import { el, getStage, modal, pushKeys, toast } from './ui';
import { EL_COL, Fx } from './vfx';

export type MenuTab = 'status' | 'hab' | 'itens';
const TARGET_TXT: Record<TargetType, string> = {
  enemy: 'Um inimigo', allEnemies: 'Todos os inimigos', randomEnemies: 'Inimigos aleatórios', ally: 'Um aliado', allAllies: 'Todo o time', self: 'Em si mesmo', deadAlly: 'Aliado caído',
};
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

function statLine(s: Skill) {
  const parts: string[] = [];
  if (s.mp) parts.push(`<b class="mpc">${s.mp} MP</b>`);
  if (s.power && (s.kind === 'phys' || s.kind === 'mag')) parts.push(`Poder ${Math.round(s.power * 100)}%${s.hits && s.hits > 1 ? ` ×${s.hits}` : ''}`);
  if (s.power && s.kind === 'heal') parts.push(`Cura ${Math.round(s.power * 100)}%`);
  if (s.healPct) parts.push(`Cura ${Math.round(s.healPct * 100)}% da vida`);
  if (s.splash) parts.push(`Respingo ${Math.round(s.splash * 100)}%`);
  parts.push(TARGET_TXT[s.target]);
  return parts.join(' · ');
}

export function openMenu(onClose: () => void, start: MenuTab = 'status') {
  let tab: MenuTab = start;
  let hero: HeroId = 'neymur';
  modal('Menu', (body) => {
    const draw = () => {
      const pend = HERO_ORDER.reduce((a, id) => a + affordable(G.heroes[id]), 0);
      body.innerHTML = `<div class="tabs"><div class="tab ${tab === 'status' ? 'on' : ''}" data-t="status">👥 Time</div><div class="tab ${tab === 'hab' ? 'on' : ''}" data-t="hab">✨ Habilidades${pend ? ` <span class="badge">${pend}</span>` : ''}</div><div class="tab ${tab === 'itens' ? 'on' : ''}" data-t="itens">🎒 Itens</div></div><div class="content"></div>`;
      body.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => { tab = (t as HTMLElement).dataset.t as MenuTab; sfx.click(); draw(); }));
      const c = body.querySelector('.content') as HTMLElement;
      if (tab === 'status') drawStatus(c);
      else if (tab === 'hab') drawTree(c, hero, (h) => { hero = h; draw(); }, draw);
      else drawItems(c, draw);
    };
    draw();
  }, { wide: true, onClose });
}

function drawStatus(c: HTMLElement) {
  c.innerHTML = HERO_ORDER.map((id) => {
    const h = G.heroes[id], s = heroStats(h), cl = CLASSES[h.classId!];
    const keysS: StatKey[] = ['atk', 'def', 'mag', 'res', 'spd', 'sor'];
    return `<div class="st-row"><div class="ph">${portraitSVG(h.classId!)}</div><div style="flex:1">
      <div class="hn">${cap(id)} <span>${cl.name} · Nv ${h.level}</span></div>
      <div class="hl">Vida <b>${h.hp}/${s.hp}</b> · Mana <b>${h.mp}/${s.mp}</b> · XP <b>${h.xp}/${XP_TO_NEXT(h.level)}</b> · ✨ PH <b>${h.ph}</b></div>
      <div class="st-grid">${keysS.map((k) => `<span>${STAT_NAMES[k]} <b>${s[k]}</b></span>`).join('')}</div>
      <div class="hl" style="margin-top:4px">Habilidades: ${heroSkills(h).map((k) => `${k.icon ?? ''} ${k.name}`).join(' · ')}</div></div></div>`;
  }).join('') + `<div class="hl">🪙 Ouro: <b>${G.gold}</b> · Vitórias: <b>${G.stats.wins}</b> · Monstros derrotados: <b>${G.stats.kills}</b></div>`;
}

function drawTree(c: HTMLElement, hero: HeroId, setHero: (h: HeroId) => void, redraw: () => void) {
  const h = G.heroes[hero];
  const tree = skillTree(h);
  const basic = skill(tree[0].id);
  c.innerHTML = `<div class="tr-heroes">${HERO_ORDER.map((id) => {
    const x = G.heroes[id], n = affordable(x);
    return `<div class="tr-h ${id === hero ? 'on' : ''}" data-h="${id}"><div class="ph">${portraitSVG(x.classId!)}</div><div><div class="hn">${cap(id)} <span>Nv ${x.level}</span></div><div class="tr-ph">✨ ${x.ph} PH</div></div>${n ? `<span class="badge">${n}</span>` : ''}</div>`;
  }).join('')}</div>
  <div class="tr-info">Ganhe <b>PH</b> vencendo batalhas: monstros mais fortes dão mais. Ataque básico: <b>${basic.icon} ${basic.name}</b> (sempre disponível).</div>
  <div class="tr-grid">${tree.slice(1).map((e) => {
    const base = skill(e.id), evo = e.canEvolve ? skill(evoId(e.id)) : null;
    const cur = e.evolved && evo ? evo : base;
    const locked = !e.learned && h.level < e.reqLv;
    let foot = '';
    if (!e.learned) foot = locked ? `<button class="btn small off">🔒 Requer Nv ${e.reqLv}</button><span class="cost">${e.learnCost} PH</span>`
      : `<button class="btn small ${h.ph >= e.learnCost ? 'primary' : 'off'}" data-learn="${e.id}">Aprender · ${e.learnCost} PH</button>${h.ph < e.learnCost ? `<span class="cost miss">faltam ${e.learnCost - h.ph}</span>` : ''}`;
    else if (evo && !e.evolved) foot = `<span class="ok">✔ Aprendida</span>`;
    else if (e.evolved) foot = `<span class="ok gold">★ Evoluída</span>`;
    const evoBox = evo && !e.evolved ? `<div class="tr-evo ${e.learned ? '' : 'dim'}">
        <div class="tr-evo-h">⬇ Evolução: <b>${evo.icon} ${evo.name}</b></div>
        <div class="tr-d">${evo.desc}</div>
        <div class="tr-s">${statLine(evo)}</div>
        ${e.learned ? `<button class="btn small ${h.ph >= e.evoCost ? 'evo' : 'off'}" data-evo="${e.id}">🌟 Evoluir · ${e.evoCost} PH</button>${h.ph < e.evoCost ? `<span class="cost miss">faltam ${e.evoCost - h.ph}</span>` : ''}` : `<span class="cost">${e.evoCost} PH depois de aprender</span>`}
      </div>` : e.evolved ? `<div class="tr-evo was">Antes: ${base.icon} ${base.name}</div>` : '';
    return `<div class="tr-card ${e.learned ? 'learned' : ''} ${e.evolved ? 'evolved' : ''} ${locked ? 'locked' : ''}" data-id="${e.id}">
      <div class="tr-top"><span class="tr-i">${cur.icon}</span><div style="flex:1"><div class="tr-n">${cur.name}</div><div class="tr-s">${statLine(cur)}</div></div><span class="tr-lv">Nv ${e.reqLv}</span></div>
      <div class="tr-d">${cur.desc}</div>
      <div class="tr-f">${foot}</div>${evoBox}</div>`;
  }).join('')}</div>`;
  c.querySelectorAll('.tr-h').forEach((d) => d.addEventListener('click', () => { sfx.click(); setHero((d as HTMLElement).dataset.h as HeroId); }));
  c.querySelectorAll('[data-learn]').forEach((b) => b.addEventListener('click', () => {
    const id = (b as HTMLElement).dataset.learn!;
    const err = learnSkill(hero, id);
    if (err) { sfx.error(); toast(err); return; }
    sfx.learn();
    toast(`✨ ${cap(hero)} aprendeu <b>${skill(id).name}</b>!`, 'good');
    redraw();
    const card = document.querySelector(`.tr-card[data-id="${id}"]`);
    card?.classList.add('pop');
  }));
  c.querySelectorAll('[data-evo]').forEach((b) => b.addEventListener('click', () => {
    const id = (b as HTMLElement).dataset.evo!;
    const err = evolveSkill(hero, id);
    if (err) { sfx.error(); toast(err); return; }
    evolveScene(skill(id), skill(evoId(id)), () => { redraw(); document.querySelector(`.tr-card[data-id="${id}"]`)?.classList.add('pop'); });
  }));
}

/** Cena de evolução: a habilidade antiga brilha, explode em luz e vira a nova. */
function evolveScene(from: Skill, to: Skill, done: () => void) {
  const stage = getStage();
  const ov = el('div', 'evo-ov');
  ov.innerHTML = `<div class="evo-old">${from.icon}</div><div class="evo-new">${to.icon}</div>
    <div class="evo-txt"><div class="evo-a">${from.name}</div><div class="evo-b">evoluiu para</div><div class="evo-c">${to.name}</div><div class="evo-d">${to.desc}</div></div>
    <div class="evo-hint">${TOUCH ? 'Toque' : 'Espaço / clique'} para continuar</div>`;
  stage.appendChild(ov);
  const fx = new Fx(ov, ov);
  const col = (EL_COL[to.element ?? 'luz'] ?? EL_COL.luz)[1];
  sfx.evolve();
  // energia sendo puxada para o centro
  for (let i = 0; i < 120; i++) {
    const an = Math.random() * 6.28, d = 250 + Math.random() * 350;
    fx.emit(1, () => ({ x: 800 + Math.cos(an) * d, y: 380 + Math.sin(an) * d, vx: -Math.cos(an) * d * 1.1, vy: -Math.sin(an) * d * 1.1, drag: 0, c: i % 3 ? col : '#ffffff', s0: 5, s1: 10, max: 0.9, delay: Math.random() * 0.9 }));
  }
  fx.light(800, 380, 260, col, 1.6, 0.8);
  setTimeout(() => {
    ov.classList.add('burst');
    fx.flash('#ffffff', 0.9, 0.5);
    fx.ring(800, 380, 30, 900, col, 0.8, 18, 1);
    fx.ring(800, 380, 30, 600, '#ffffff', 0.6, 10, 1);
    fx.burst(800, 380, 90, { c: [col, '#ffffff', '#ffe14a'], shape: 'spark', speed: [300, 1100], size: [3, 7], life: [0.6, 1.3], drag: 1.6 });
    fx.burst(800, 380, 40, { c: [col, '#ffffff'], shape: 'star', speed: [100, 500], size: [8, 16], life: [0.8, 1.6], drag: 1.2 });
    fx.shake(10, 0.5);
  }, 1050);
  let closed = false;
  const close = () => { if (closed) return; closed = true; pop(); fx.destroy(); ov.remove(); toast(`🌟 <b>${to.name}</b> desbloqueada!`, 'good'); done(); };
  const pop = pushKeys((e) => { if (ov.classList.contains('burst') && (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape')) close(); return true; });
  ov.addEventListener('click', () => { if (ov.classList.contains('burst')) close(); });
}

function drawItems(c: HTMLElement, redraw: () => void) {
  const ids = Object.keys(G.items).filter((k) => G.items[k] > 0);
  const gear = G.gear;
  c.innerHTML = (ids.length ? ids.map((id) => {
    const cons = CONSUMABLES[id];
    const desc = cons?.desc ?? MATERIALS[id]?.desc ?? '';
    const usable = cons && !cons.damage && cons.target !== 'allEnemies';
    return `<div class="it"><span class="ic">${itemIcon(id)}</span><div><div class="nm">${itemName(id)}</div><div class="ds">${desc}</div></div><span class="qt">×${G.items[id]}</span>${usable ? `<button class="btn small use" data-i="${id}">Usar</button>` : ''}</div>`;
  }).join('') : '<div class="hl">Mochila vazia.</div>') +
    `<div class="hl" style="margin-top:10px">Equipamentos: ${gear.map((g) => `${itemIcon(g.id)} ${GEAR[g.id].name}${g.plus ? ' +' + g.plus : ''}`).join(' · ') || '—'}</div>`;
  c.querySelectorAll('.use').forEach((b) => b.addEventListener('click', () => useOutside((b as HTMLElement).dataset.i!, redraw)));
}

function useOutside(id: string, redraw: () => void) {
  const it = CONSUMABLES[id];
  const apply = (hid: HeroId) => {
    const h = G.heroes[hid], s = heroStats(h);
    if (it.revive) { if (h.hp > 0) return false; h.hp = Math.round(s.hp * it.revive); return true; }
    if (h.hp <= 0) return false;
    if (it.heal) h.hp = Math.min(s.hp, h.hp + it.heal);
    if (it.healPct) h.hp = Math.min(s.hp, h.hp + Math.round(s.hp * it.healPct));
    if (it.mp) h.mp = Math.min(s.mp, h.mp + it.mp);
    return true;
  };
  if (it.target === 'allAllies') { HERO_ORDER.forEach(apply); }
  else {
    const need = (hid: HeroId) => { const h = G.heroes[hid], s = heroStats(h); return it.mp ? h.mp / s.mp : h.hp / s.hp; };
    const pool = HERO_ORDER.filter((h) => (it.revive ? G.heroes[h].hp <= 0 : G.heroes[h].hp > 0));
    if (!pool.length) { toast('Ninguém precisa disso agora.'); return; }
    const best = pool.reduce((a, b) => (need(a) <= need(b) ? a : b));
    if (!apply(best)) return;
    toast(`${it.icon} ${it.name} em ${cap(best)}`, 'good');
  }
  sfx.heal();
  G.items[id]--;
  if (G.items[id] <= 0) delete G.items[id];
  redraw();
}
