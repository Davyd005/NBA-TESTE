// Menu fora da batalha: status do time e uso de itens.
import { CLASSES, XP_TO_NEXT } from '../data/classes';
import { CONSUMABLES, GEAR, MATERIALS, itemIcon, itemName } from '../data/items';
import { STAT_NAMES, StatKey } from '../data/types';
import { G, HERO_ORDER, heroSkills, heroStats } from '../game/state';
import { portraitSVG } from './sprites';
import { modal, toast } from './ui';

export function openMenu(onClose: () => void) {
  let tab: 'status' | 'itens' = 'status';
  modal('Menu', (body) => {
    const draw = () => {
      body.innerHTML = `<div class="tabs"><div class="tab ${tab === 'status' ? 'on' : ''}" data-t="status">👥 Time</div><div class="tab ${tab === 'itens' ? 'on' : ''}" data-t="itens">🎒 Itens</div></div><div class="content"></div>`;
      body.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => { tab = (t as HTMLElement).dataset.t as never; draw(); }));
      const c = body.querySelector('.content') as HTMLElement;
      if (tab === 'status') c.innerHTML = HERO_ORDER.map((id) => {
        const h = G.heroes[id], s = heroStats(h), cl = CLASSES[h.classId!];
        const keysS: StatKey[] = ['atk', 'def', 'mag', 'res', 'spd', 'sor'];
        return `<div class="st-row"><div class="ph">${portraitSVG(h.classId!)}</div><div style="flex:1">
          <div class="hn">${id[0].toUpperCase() + id.slice(1)} <span>${cl.name} · Nv ${h.level}</span></div>
          <div class="hl">Vida <b>${h.hp}/${s.hp}</b> · Mana <b>${h.mp}/${s.mp}</b> · XP <b>${h.xp}/${XP_TO_NEXT(h.level)}</b></div>
          <div class="st-grid">${keysS.map((k) => `<span>${STAT_NAMES[k]} <b>${s[k]}</b></span>`).join('')}</div>
          <div class="hl" style="margin-top:4px">Habilidades: ${heroSkills(h).map((k) => `${k.icon ?? ''} ${k.name}`).join(' · ')}</div></div></div>`;
      }).join('') + `<div class="hl">🪙 Ouro: <b>${G.gold}</b> · Vitórias: <b>${G.stats.wins}</b> · Monstros derrotados: <b>${G.stats.kills}</b></div>`;
      else {
        const ids = Object.keys(G.items).filter((k) => G.items[k] > 0);
        const gear = G.gear.filter((g) => !GEAR[g.id].slot || true);
        c.innerHTML = (ids.length ? ids.map((id) => {
          const cons = CONSUMABLES[id];
          const desc = cons?.desc ?? MATERIALS[id]?.desc ?? '';
          const usable = cons && !cons.damage && cons.target !== 'allEnemies';
          return `<div class="it"><span class="ic">${itemIcon(id)}</span><div><div class="nm">${itemName(id)}</div><div class="ds">${desc}</div></div><span class="qt">×${G.items[id]}</span>${usable ? `<button class="btn small use" data-i="${id}">Usar</button>` : ''}</div>`;
        }).join('') : '<div class="hl">Mochila vazia.</div>') +
          `<div class="hl" style="margin-top:10px">Equipamentos: ${gear.map((g) => `${itemIcon(g.id)} ${GEAR[g.id].name}${g.plus ? ' +' + g.plus : ''}`).join(' · ') || '—'}</div>`;
        c.querySelectorAll('.use').forEach((b) => b.addEventListener('click', () => useOutside((b as HTMLElement).dataset.i!, draw)));
      }
    };
    draw();
  }, { wide: true, onClose });
}

function useOutside(id: string, redraw: () => void) {
  const it = CONSUMABLES[id];
  const targets = it.target === 'allAllies' ? HERO_ORDER : it.target === 'deadAlly' ? HERO_ORDER.filter((h) => G.heroes[h].hp <= 0) : HERO_ORDER;
  const apply = (hid: typeof HERO_ORDER[number]) => {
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
    // escolhe automaticamente quem mais precisa
    const need = (hid: typeof HERO_ORDER[number]) => { const h = G.heroes[hid], s = heroStats(h); return it.mp ? h.mp / s.mp : h.hp / s.hp; };
    const pool = targets.filter((h) => (it.revive ? G.heroes[h].hp <= 0 : G.heroes[h].hp > 0));
    if (!pool.length) { toast('Ninguém precisa disso agora.'); return; }
    const best = pool.reduce((a, b) => (need(a) <= need(b) ? a : b));
    if (!apply(best)) return;
    toast(`${it.icon} ${it.name} em ${best[0].toUpperCase() + best.slice(1)}`, 'good');
  }
  G.items[id]--;
  if (G.items[id] <= 0) delete G.items[id];
  redraw();
}
