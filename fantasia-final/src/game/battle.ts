import { CLASSES } from '../data/classes';
import { CONSUMABLES } from '../data/items';
import { SPECIES, monsterStats, tierOf } from '../data/monsters';
import { skill } from '../data/skills';
import { ClassId, Element, HeroId, MascotId, Skill, Stats, StatusApply, StatusId, STATUS_INFO } from '../data/types';
import { MASCOTS } from '../data/world';
import {
  G, HERO_ORDER, avgLevel, heroImmune, heroLifesteal, heroResist, heroSkills, heroStats, heroWeaponElement, mascotMaxHp,
} from './state';

export interface StatusInst { id: StatusId; turns: number; power: number; at: number }

export interface Unit {
  uid: number;
  side: 'hero' | 'enemy';
  kind: 'hero' | 'mascot' | 'monster';
  id: string;
  name: string;
  level: number;
  tier: number;
  stats: Stats;
  hp: number;
  mp: number;
  statuses: StatusInst[];
  resist: Partial<Record<Element, number>>;
  immune: StatusId[];
  skills: Skill[];
  lifesteal: number;
  weaponElement?: Element;
  classId?: ClassId;
  boss?: boolean;
  analyzed?: boolean;
  stolen?: boolean;
  acted?: boolean;
  wasKO?: boolean;
}

export type Ev =
  | { t: 'act'; actor: Unit; name: string; anim: string; element: Element; targets: Unit[]; icon?: string; skillId?: string }
  | { t: 'hit'; target: Unit; amount: number; crit: boolean; eff: 'weak' | 'resist' | 'normal'; element: Element; hpAfter: number; absorbed: number }
  | { t: 'miss'; target: Unit }
  | { t: 'heal'; target: Unit; amount: number; hpAfter: number }
  | { t: 'mp'; target: Unit; amount: number; mpAfter: number }
  | { t: 'status'; target: Unit; id: StatusId; on: boolean }
  | { t: 'ko'; target: Unit }
  | { t: 'revive'; target: Unit; hpAfter: number }
  | { t: 'text'; text: string; target?: Unit }
  | { t: 'dot'; target: Unit; amount: number; id: StatusId; hpAfter: number }
  | { t: 'skip'; target: Unit; id: StatusId }
  | { t: 'flee' }
  | { t: 'team'; name: string };

let UID = 1;
const rnd = Math.random;
const pick = <T,>(a: T[]): T => a[Math.floor(rnd() * a.length)];

export function makeHeroUnit(id: HeroId): Unit {
  const h = G.heroes[id];
  const s = heroStats(h);
  return {
    uid: UID++, side: 'hero', kind: 'hero', id, name: id === 'neymur' ? 'Neymur' : id === 'letron' ? 'Letron' : 'Byle',
    level: h.level, tier: 0, stats: s, hp: Math.max(0, Math.min(h.hp, s.hp)), mp: Math.min(h.mp, s.mp), statuses: [],
    resist: heroResist(h), immune: heroImmune(h), skills: heroSkills(h), lifesteal: heroLifesteal(h),
    weaponElement: heroWeaponElement(h), classId: h.classId!,
  };
}

export function makeMascotUnit(id: MascotId): Unit {
  const m = MASCOTS[id];
  const lv = avgLevel();
  const g = 1 + 0.15 * (lv - 1);
  const hp = mascotMaxHp();
  return {
    uid: UID++, side: 'hero', kind: 'mascot', id, name: m.name, level: lv, tier: 0,
    stats: { hp, mp: 0, atk: 0, def: Math.round(m.base.def * g), mag: Math.round(m.base.mag * g), res: Math.round(m.base.res * g), spd: Math.round(m.base.spd * g), sor: 8 },
    hp: Math.max(0, Math.min(G.mascots.hp, hp)), mp: 0, statuses: [], resist: {}, immune: [], skills: m.skills.map(skill), lifesteal: 0,
  };
}

export function makeMonster(speciesId: string, level: number): Unit {
  const sp = SPECIES[speciesId];
  const tier = sp.boss ? 2 : tierOf(level);
  const stats = monsterStats(sp, level);
  return {
    uid: UID++, side: 'enemy', kind: 'monster', id: speciesId, name: sp.name, level, tier, stats, hp: stats.hp, mp: 0,
    statuses: [], resist: { ...sp.resist }, immune: [], skills: sp.skills[tier].map(skill), lifesteal: 0, boss: sp.boss,
  };
}

export const LETRON_NOUN: Record<string, string> = { espartano: 'Falange', viking: 'Tempestade', lutador: 'Nocaute' };
export const BYLE_ADJ: Record<string, string> = { enfermeira: 'Sagrada', maga: 'Arcana', bruxa: 'Sombria' };
export const NEYMUR_TAIL: Record<string, string> = { arqueiro: 'das Mil Flechas', sniper: 'Certeira', estilinguero: 'Atordoante' };

export class Battle {
  active: Unit[];
  reserve: Unit | null;
  enemies: Unit[];
  teamBar = 0;
  actionNo = 0;
  fled = false;
  areaId: string;
  isBoss: boolean;
  heroKO = false;

  constructor(enemies: { species: string; level: number }[], areaId: string) {
    this.active = HERO_ORDER.map(makeHeroUnit);
    this.reserve = makeMascotUnit(G.mascots.active);
    this.enemies = enemies.map((e) => makeMonster(e.species, e.level));
    this.areaId = areaId;
    this.isBoss = this.enemies.some((e) => e.boss);
    // Heroes with 0 hp enter KO; mascot auto-replaces the first KO hero
    for (const u of this.active) if (u.hp <= 0) { u.hp = 0; }
    for (const e of this.enemies) {
      const b = (G.bestiary[e.id] ??= { seen: 0, defeated: 0 });
      b.seen++;
    }
  }

  allHeroSide(): Unit[] { return this.reserve ? [...this.active, this.reserve] : [...this.active]; }
  aliveEnemies() { return this.enemies.filter((e) => e.hp > 0); }
  aliveActive() { return this.active.filter((u) => u.hp > 0); }

  has(u: Unit, id: StatusId) { return u.statuses.some((s) => s.id === id); }
  st(u: Unit, id: StatusId) { return u.statuses.find((s) => s.id === id); }

  eff(u: Unit, k: keyof Stats): number {
    let v = u.stats[k];
    const m = (id: StatusId, f: number) => { if (this.has(u, id)) v *= f; };
    if (k === 'atk') { m('atkUp', 1.3); m('atkDown', 0.7); m('queimadura', 0.85); }
    if (k === 'def') { m('defUp', 1.4); m('defDown', 0.65); }
    if (k === 'mag') { m('magUp', 1.3); m('magDown', 0.7); }
    if (k === 'res') { m('resUp', 1.4); }
    return v;
  }

  opponents(u: Unit): Unit[] { return u.side === 'hero' ? this.aliveEnemies() : this.aliveActive(); }
  friends(u: Unit): Unit[] { return u.side === 'hero' ? this.aliveActive() : this.aliveEnemies(); }

  validTargets(u: Unit, sk: Skill): Unit[] {
    switch (sk.target) {
      case 'enemy': case 'allEnemies': case 'randomEnemies': return this.opponents(u);
      case 'ally': case 'allAllies': return this.friends(u);
      case 'self': return [u];
      case 'deadAlly': return u.side === 'hero' ? this.active.filter((x) => x.hp <= 0) : [];
    }
  }

  canUse(u: Unit, sk: Skill): boolean {
    if (u.mp < sk.mp) return false;
    if (sk.flee && this.isBoss) return false;
    if (sk.target === 'deadAlly' && this.validTargets(u, sk).length === 0) return false;
    return true;
  }

  // ---------- Status ----------
  applyStatus(src: Unit, t: Unit, a: StatusApply, evs: Ev[]) {
    if (t.hp <= 0) return;
    let chance = a.chance ?? 1;
    const disable = ['congelado', 'atordoado', 'sono'].includes(a.id);
    if (t.boss && disable) chance *= 0.35;
    if (t.immune.includes(a.id)) chance = 0;
    if (STATUS_INFO[a.id].bad && t.side !== src.side) chance *= 1 - Math.min(0.3, t.stats.sor * 0.004);
    if (rnd() > chance) return;
    let power = a.power ?? 0;
    if (a.id === 'escudo') power = Math.round(t.stats.hp * (a.power ?? 0.25));
    const ex = this.st(t, a.id);
    if (ex) { ex.turns = Math.max(ex.turns, a.turns); ex.power = Math.max(ex.power, power); ex.at = this.actionNo; }
    else {
      t.statuses.push({ id: a.id, turns: a.turns, power, at: this.actionNo });
      if (a.id === 'atkUp') this.removeStatus(t, 'atkDown', evs);
      if (a.id === 'atkDown') this.removeStatus(t, 'atkUp', evs);
      if (a.id === 'defUp') this.removeStatus(t, 'defDown', evs);
      if (a.id === 'defDown') this.removeStatus(t, 'defUp', evs);
    }
    evs.push({ t: 'status', target: t, id: a.id, on: true });
  }

  removeStatus(t: Unit, id: StatusId, evs: Ev[]) {
    if (!this.has(t, id)) return;
    t.statuses = t.statuses.filter((s) => s.id !== id);
    evs.push({ t: 'status', target: t, id, on: false });
  }

  cleanse(t: Unit, evs: Ev[]) {
    for (const s of [...t.statuses]) if (STATUS_INFO[s.id].bad) this.removeStatus(t, s.id, evs);
  }

  /** Start of a unit's turn: DoTs, regen, and whether it must skip. */
  turnStart(u: Unit): { evs: Ev[]; skip: boolean } {
    const evs: Ev[] = [];
    this.actionNo++;
    const dot = (id: StatusId, pct: number) => {
      if (!this.has(u, id) || u.hp <= 0) return;
      const raw = u.stats.hp * (u.boss ? pct * 0.4 : pct);
      const amount = Math.max(1, Math.round(raw));
      u.hp = Math.max(0, u.hp - amount);
      evs.push({ t: 'dot', target: u, amount, id, hpAfter: u.hp });
      if (u.hp <= 0) this.onKO(u, evs);
    };
    dot('veneno', 0.08);
    dot('queimadura', 0.06);
    if (this.has(u, 'regen') && u.hp > 0) {
      const amount = Math.max(1, Math.round(u.stats.hp * 0.07));
      u.hp = Math.min(u.stats.hp, u.hp + amount);
      evs.push({ t: 'heal', target: u, amount, hpAfter: u.hp });
    }
    if (u.hp <= 0) return { evs, skip: true };
    for (const id of ['congelado', 'atordoado', 'sono'] as StatusId[]) {
      if (this.has(u, id)) {
        evs.push({ t: 'skip', target: u, id });
        this.turnEnd(u, evs);
        return { evs, skip: true };
      }
    }
    return { evs, skip: false };
  }

  turnEnd(u: Unit, evs: Ev[]) {
    for (const s of [...u.statuses]) {
      if (s.at === this.actionNo) continue;
      if (s.id === 'escudo' && s.power <= 0) { this.removeStatus(u, s.id, evs); continue; }
      s.turns--;
      if (s.turns <= 0) this.removeStatus(u, s.id, evs);
    }
    u.acted = true;
  }

  onKO(u: Unit, evs: Ev[]) {
    u.hp = 0;
    u.statuses = [];
    evs.push({ t: 'ko', target: u });
    if (u.side === 'hero' && u.kind === 'hero') this.heroKO = true;
    if (u.side === 'enemy') {
      G.stats.kills++;
      if (SPECIES[u.id].family === 'slime') G.stats.slimes++;
      if (u.level >= 10) G.flags.killedCorrupted = true;
      G.bestiary[u.id].defeated++;
    }
  }

  // ---------- Damage ----------
  damage(a: Unit, d: Unit, sk: Skill, element: Element, power: number, evs: Ev[], opts: { noCrit?: boolean; forceCrit?: boolean; counter?: boolean } = {}): number {
    if (d.hp <= 0) return 0;
    const phys = sk.kind === 'phys';
    // Evasion / blindness
    if (phys) {
      let miss = 0.03 + Math.max(0, d.stats.spd - a.stats.spd) * 0.004;
      if (this.has(d, 'evaUp')) miss += 0.25;
      if (this.has(a, 'cego')) miss += 0.5;
      if (this.has(a, 'mira')) miss = 0;
      if (rnd() < Math.min(0.75, miss)) { evs.push({ t: 'miss', target: d }); return 0; }
    }
    const A = phys ? this.eff(a, 'atk') : this.eff(a, 'mag');
    let D = phys ? this.eff(d, 'def') : this.eff(d, 'res');
    if (sk.ignoreDef) D *= 0.2;
    let dmg = A * 2.2 * power * (50 / (50 + D)) * (0.9 + rnd() * 0.2);
    let crit = false;
    if (!opts.noCrit) {
      let cc = 0.05 + a.stats.sor * 0.005 + (sk.critBonus ?? 0);
      if (this.has(a, 'critUp')) cc += 0.25;
      if (opts.forceCrit || this.has(a, 'mira') || rnd() < cc) crit = true;
    }
    if (crit) dmg *= 1.5;
    if (this.has(a, 'mira')) dmg *= 2;
    const mult = d.resist[element] ?? 1;
    dmg *= mult;
    if (this.has(d, 'maldicao')) dmg *= 1.3;
    if (a.classId === 'viking') dmg *= 1 + 0.6 * (1 - a.hp / a.stats.hp);
    if (sk.bonusPerStatus) dmg *= 1 + sk.bonusPerStatus * d.statuses.filter((s) => STATUS_INFO[s.id].bad).length;
    let amount = Math.max(1, Math.round(dmg));
    // Shield absorbs
    let absorbed = 0;
    const sh = this.st(d, 'escudo');
    if (sh && sh.power > 0) {
      absorbed = Math.min(sh.power, amount);
      sh.power -= absorbed;
      amount -= absorbed;
      if (sh.power <= 0) this.removeStatus(d, 'escudo', evs);
    }
    d.hp = Math.max(0, d.hp - amount);
    if (a.side === 'hero') G.stats.maxHit = Math.max(G.stats.maxHit, amount);
    evs.push({ t: 'hit', target: d, amount, crit, eff: mult > 1.01 ? 'weak' : mult < 0.99 ? 'resist' : 'normal', element, hpAfter: d.hp, absorbed });
    if (a.side === 'hero') this.teamBar = Math.min(100, this.teamBar + 5);
    else this.teamBar = Math.min(100, this.teamBar + 4);
    if (this.has(d, 'sono') && amount > 0) this.removeStatus(d, 'sono', evs);
    // Lifesteal
    const ls = (sk.lifesteal ?? 0) + a.lifesteal;
    if (ls > 0 && amount > 0 && a.hp > 0) {
      const heal = Math.max(1, Math.round(amount * ls));
      a.hp = Math.min(a.stats.hp, a.hp + heal);
      evs.push({ t: 'heal', target: a, amount: heal, hpAfter: a.hp });
    }
    if (d.hp <= 0) this.onKO(d, evs);
    // Counter attack
    else if (!opts.counter && this.has(d, 'contra') && phys && a.hp > 0 && d.kind !== 'mascot') {
      evs.push({ t: 'text', text: 'Contra-ataque!', target: d });
      this.damage(d, a, skill('soco'), 'fisico', 0.8, evs, { counter: true });
    }
    return amount;
  }

  heal(src: Unit, t: Unit, amount: number, evs: Ev[]) {
    if (t.hp <= 0) return;
    amount = Math.max(1, Math.round(amount));
    t.hp = Math.min(t.stats.hp, t.hp + amount);
    evs.push({ t: 'heal', target: t, amount, hpAfter: t.hp });
  }

  // ---------- Actions ----------
  useSkill(a: Unit, sk: Skill, chosen: Unit | null): Ev[] {
    const evs: Ev[] = [];
    a.mp -= sk.mp;
    if (sk.hpCost) { a.hp = Math.max(1, Math.round(a.hp - a.stats.hp * sk.hpCost)); }
    let targets: Unit[];
    const pool = this.validTargets(a, sk);
    switch (sk.target) {
      case 'allEnemies': case 'allAllies': targets = pool; break;
      case 'self': targets = [a]; break;
      case 'randomEnemies': targets = []; for (let i = 0; i < (sk.hits ?? 1); i++) targets.push(pick(pool)); break;
      default: targets = chosen && pool.includes(chosen) ? [chosen] : pool.length ? [pick(pool)] : [];
    }
    const baseEl: Element = sk.element ?? (sk.kind === 'phys' && a.weaponElement && isBasic(a, sk) ? a.weaponElement : 'fisico');
    evs.push({ t: 'act', actor: a, name: sk.name, anim: sk.anim ?? 'melee', element: baseEl, targets: [...new Set(targets)], icon: sk.icon, skillId: sk.id });

    if (sk.id === 'defender') {
      const mp = Math.round(a.stats.mp * 0.05);
      if (mp > 0) { a.mp = Math.min(a.stats.mp, a.mp + mp); evs.push({ t: 'mp', target: a, amount: mp, mpAfter: a.mp }); }
    }

    if (sk.flee) {
      if (this.isBoss) evs.push({ t: 'text', text: 'Não dá pra fugir de um chefe!' });
      else { this.fled = true; evs.push({ t: 'flee' }); }
      this.finishAction(a, sk, evs);
      return evs;
    }

    const hitsPerTarget = sk.target === 'randomEnemies' ? 1 : sk.hits ?? 1;
    for (const t of targets) {
      if (sk.kind === 'phys' || sk.kind === 'mag') {
        for (let h = 0; h < hitsPerTarget; h++) {
          if (t.hp <= 0) break;
          const el = sk.randomElements ? pick(sk.randomElements) : baseEl;
          const dealt = this.damage(a, t, sk, el, sk.power ?? 1, evs);
          if (dealt > 0 || sk.kind === 'mag') for (const s of sk.statuses ?? []) this.applyStatus(a, t, s, evs);
        }
        // respingo das habilidades evoluídas: parte do golpe atinge os outros inimigos
        if (sk.splash && targets.length === 1) {
          for (const o of this.opponents(a)) if (o !== t && o.hp > 0) this.damage(a, o, sk, baseEl, (sk.power ?? 1) * sk.splash, evs, { noCrit: true });
        }
      } else if (sk.kind === 'heal') {
        if (sk.revive) {
          if (t.hp <= 0) { t.hp = Math.round(t.stats.hp * sk.revive); evs.push({ t: 'revive', target: t, hpAfter: t.hp }); }
          continue;
        }
        if (sk.healPct) this.heal(a, t, t.stats.hp * sk.healPct, evs);
        if (sk.power) this.heal(a, t, this.eff(a, 'mag') * sk.power * 2.6 * (0.95 + rnd() * 0.1), evs);
        if (sk.cleanse) this.cleanse(t, evs);
        for (const s of sk.statuses ?? []) this.applyStatus(a, t, s, evs);
      } else {
        if (sk.mpRestore) {
          const amt = Math.round(t.stats.mp * sk.mpRestore);
          t.mp = Math.min(t.stats.mp, t.mp + amt);
          evs.push({ t: 'mp', target: t, amount: amt, mpAfter: t.mp });
        }
        if (sk.analyze) {
          t.analyzed = true;
          const weak = Object.entries(t.resist).filter(([, v]) => (v as number) > 1).map(([k]) => k);
          evs.push({ t: 'text', text: weak.length ? `Fraco contra: ${weak.join(', ')}` : 'Sem fraquezas!', target: t });
        }
        if (sk.steal) this.steal(t, evs);
        for (const s of sk.statuses ?? []) this.applyStatus(a, t, s, evs);
      }
    }
    for (const s of sk.selfStatuses ?? []) this.applyStatus(a, a, s, evs);
    this.finishAction(a, sk, evs);
    return evs;
  }

  finishAction(a: Unit, sk: Skill, evs: Ev[]) {
    if ((sk.kind === 'phys' || sk.kind === 'mag') && this.has(a, 'mira')) this.removeStatus(a, 'mira', evs);
    // Pressa: chance of extra action is handled by UI via this flag
    this.turnEnd(a, evs);
  }

  steal(t: Unit, evs: Ev[]) {
    if (t.side !== 'enemy') return;
    if (t.stolen) { evs.push({ t: 'text', text: 'Nada para roubar!', target: t }); return; }
    if (rnd() < 0.6) {
      t.stolen = true;
      const drops = SPECIES[t.id].drops;
      const d = drops.find((x) => rnd() < x.chance * 3) ?? drops[0];
      this.stolenItems.push(d.item);
      evs.push({ t: 'text', text: `Roubou: ${d.item === 'fragmento' ? 'Fragmento de Sonho' : itemLabel(d.item)}!`, target: t });
    } else evs.push({ t: 'text', text: 'Falhou!', target: t });
  }
  stolenItems: string[] = [];

  useItem(a: Unit, itemId: string, target: Unit | null): Ev[] {
    const it = CONSUMABLES[itemId];
    const evs: Ev[] = [];
    G.items[itemId]--;
    if (G.items[itemId] <= 0) delete G.items[itemId];
    let targets: Unit[] = [];
    if (it.target === 'allAllies') targets = this.aliveActive();
    else if (it.target === 'allEnemies') targets = this.aliveEnemies();
    else if (target) targets = [target];
    evs.push({ t: 'act', actor: a, name: it.name, anim: it.damage ? 'projectile' : 'heal', element: it.element ?? 'luz', targets, icon: it.icon, skillId: 'item:' + itemId });
    for (const t of targets) {
      if (it.revive) { if (t.hp <= 0) { t.hp = Math.round(t.stats.hp * it.revive); evs.push({ t: 'revive', target: t, hpAfter: t.hp }); } continue; }
      if (it.damage) {
        let amount = Math.round(it.damage * (t.resist[it.element!] ?? 1) * (0.9 + rnd() * 0.2));
        t.hp = Math.max(0, t.hp - amount);
        evs.push({ t: 'hit', target: t, amount, crit: false, eff: 'normal', element: it.element!, hpAfter: t.hp, absorbed: 0 });
        if (t.hp <= 0) this.onKO(t, evs);
        continue;
      }
      if (it.heal) this.heal(a, t, it.heal, evs);
      if (it.healPct) this.heal(a, t, t.stats.hp * it.healPct, evs);
      if (it.mp) { t.mp = Math.min(t.stats.mp, t.mp + it.mp); evs.push({ t: 'mp', target: t, amount: it.mp, mpAfter: t.mp }); }
      if (it.cleanse) this.cleanse(t, evs);
      if (it.status) this.applyStatus(a, t, { id: it.status, turns: 3 }, evs);
    }
    this.turnEnd(a, evs);
    return evs;
  }

  swap(a: Unit): Ev[] {
    const evs: Ev[] = [];
    const i = this.active.indexOf(a);
    if (i < 0 || !this.reserve) return evs;
    const incoming = this.reserve;
    this.turnEnd(a, evs);
    this.reserve = a;
    this.active[i] = incoming;
    incoming.acted = true;
    evs.push({ t: 'text', text: `${incoming.name} entrou na batalha!` });
    return evs;
  }

  /** Free swap: reserve replaces a KO unit; incoming may still act this phase. */
  callReserve(koUnit: Unit): Ev[] {
    const i = this.active.indexOf(koUnit);
    if (i < 0 || !this.reserve || this.reserve.hp <= 0 || koUnit.hp > 0) return [];
    const incoming = this.reserve;
    this.reserve = koUnit;
    this.active[i] = incoming;
    incoming.acted = false;
    return [{ t: 'text', text: `${incoming.name} entrou no lugar de ${koUnit.name}!` }];
  }

  teamAttackInfo() {
    const n = G.heroes.neymur.classId!, l = G.heroes.letron.classId!, b = G.heroes.byle.classId!;
    return { name: `${LETRON_NOUN[l]} ${BYLE_ADJ[b]} ${NEYMUR_TAIL[n]}`, n, l, b };
  }

  teamAttack(a: Unit): Ev[] {
    const evs: Ev[] = [];
    const info = this.teamAttackInfo();
    this.teamBar = 0;
    G.flags.usedTeam = true;
    const heroes = this.aliveActive().filter((u) => u.kind === 'hero');
    const element: Element = info.b === 'enfermeira' ? 'luz' : info.b === 'bruxa' ? 'sombra' : pick(['fogo', 'gelo', 'raio'] as Element[]);
    evs.push({ t: 'team', name: info.name });
    evs.push({ t: 'act', actor: a, name: info.name, anim: 'multi', element, targets: this.aliveEnemies(), icon: '🤝', skillId: 'team' });
    const pseudo: Skill = { id: 'team', name: info.name, desc: '', mp: 0, target: 'allEnemies', kind: 'phys', power: 1 };
    let power = 1.25 * (info.l === 'viking' ? 1.25 : 1);
    for (const t of this.aliveEnemies()) {
      for (const h of heroes) {
        if (t.hp <= 0) break;
        const kind = h.stats.mag > h.stats.atk ? 'mag' : 'phys';
        this.damage(h, t, { ...pseudo, kind }, element, power, evs, { forceCrit: info.n === 'sniper' });
      }
      if (info.n === 'arqueiro' && t.hp > 0) this.damage(a, t, pseudo, element, 0.6, evs);
      if (info.n === 'estilinguero') this.applyStatus(a, t, { id: 'atordoado', chance: 0.5, turns: 1 }, evs);
      if (info.b === 'bruxa') this.applyStatus(a, t, { id: 'maldicao', turns: 3 }, evs);
    }
    for (const h of this.aliveActive()) {
      if (info.l === 'espartano') this.applyStatus(a, h, { id: 'defUp', turns: 2 }, evs);
      if (info.l === 'lutador') this.applyStatus(a, h, { id: 'spdUp', turns: 2 }, evs);
      if (info.b === 'enfermeira') this.heal(a, h, h.stats.hp * 0.25, evs);
    }
    this.teamBar = 0;
    this.turnEnd(a, evs);
    return evs;
  }

  // ---------- Enemy AI ----------
  enemyChoose(e: Unit): { sk: Skill; target: Unit | null } {
    const usable = e.skills.filter((s) => this.canUse(e, s));
    const heals = usable.filter((s) => s.kind === 'heal');
    let sk: Skill;
    if (heals.length && e.hp < e.stats.hp * 0.45 && rnd() < 0.55) sk = pick(heals);
    else {
      const opts = usable.filter((s) => s.kind !== 'heal' && !(s.target === 'self' && (s.selfStatuses ?? []).every((x) => this.has(e, x.id))));
      sk = pick(opts.length ? opts : usable);
    }
    let target: Unit | null = null;
    if (sk.target === 'enemy') {
      const foes = this.aliveActive();
      const taunt = foes.find((f) => this.has(f, 'provocar'));
      if (taunt && rnd() < 0.85) target = taunt;
      else if (rnd() < 0.3) target = foes.reduce((m, f) => (f.hp / f.stats.hp < m.hp / m.stats.hp ? f : m), foes[0]);
      else target = pick(foes);
    }
    return { sk, target };
  }

  outcome(): 'win' | 'lose' | 'fled' | null {
    if (this.fled) return 'fled';
    if (this.aliveEnemies().length === 0) return 'win';
    if (this.aliveActive().length === 0) {
      if (this.reserve && this.reserve.hp > 0) return null;
      return 'lose';
    }
    if (!this.aliveActive().some((u) => u.kind === 'hero') && !(this.reserve && this.reserve.kind === 'hero' && this.reserve.hp > 0)) return 'lose';
    return null;
  }

  /** Persist hero hp/mp back into game state. */
  commit() {
    for (const u of this.allHeroSide()) {
      if (u.kind === 'hero') { G.heroes[u.id as HeroId].hp = u.hp; G.heroes[u.id as HeroId].mp = u.mp; }
      else G.mascots.hp = u.hp;
    }
  }
}

function isBasic(a: Unit, sk: Skill) {
  return a.classId ? CLASSES[a.classId].basic === sk.id : false;
}

function itemLabel(id: string) {
  return CONSUMABLES[id]?.name ?? id;
}
