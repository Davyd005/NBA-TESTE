import { CLASSES, HEROES, MAX_LEVEL, XP_TO_NEXT } from '../data/classes';
import { GEAR, GearDef, STARTER_WEAPON, Slot } from '../data/items';
import { ACHIEVEMENTS, AREAS, MASCOTS } from '../data/world';
import { ClassId, Element, HeroId, MascotId, StatKey, Stats, StatusId } from '../data/types';
import { skill } from '../data/skills';
import { SPECIES } from '../data/monsters';
import { EVOLVE_COST, LEARN_COST, TIER_LEVEL, evoId, hasEvolution } from '../data/evolutions';

export interface GearInstance { uid: number; id: string; plus: number }
export interface Equip { hat: number | null; armor: number | null; weapon: number | null; acc: number | null; brooches: (number | null)[] }
export interface HeroState {
  id: HeroId; classId: ClassId | null; level: number; xp: number; hp: number; mp: number; equip: Equip;
  /** Pontos de Habilidade disponíveis, habilidades aprendidas e evoluídas (ids da classe). */
  ph: number; learned: string[]; evolved: string[];
}

export interface GameState {
  version: number;
  heroes: Record<HeroId, HeroState>;
  mascots: { owned: MascotId[]; active: MascotId; hp: number };
  gold: number;
  items: Record<string, number>;
  gear: GearInstance[];
  nextUid: number;
  bestiary: Record<string, { seen: number; defeated: number }>;
  achievements: string[];
  areaWins: Record<string, number>;
  cleared: string[];
  flags: Record<string, boolean | number>;
  stats: { battles: number; wins: number; kills: number; slimes: number; maxHit: number };
  houseLevel: number;
  playTime: number;
  savedAt?: number;
}

export const HERO_ORDER: HeroId[] = ['neymur', 'letron', 'byle'];
const SAVE_KEY = 'fantasia_final_save_v1';

export let G: GameState = newGame();

export function newGame(): GameState {
  const mk = (id: HeroId): HeroState => ({ id, classId: null, level: 1, xp: 0, hp: 1, mp: 1, equip: { hat: null, armor: null, weapon: null, acc: null, brooches: [null, null] }, ph: 0, learned: [], evolved: [] });
  return {
    version: 1,
    heroes: { neymur: mk('neymur'), letron: mk('letron'), byle: mk('byle') },
    mascots: { owned: ['pudim'], active: 'pudim', hp: 1 },
    gold: 80,
    items: { pao_queijo: 4, coxinha: 1, cha_camomila: 1, brigadeiro: 1 },
    gear: [],
    nextUid: 1,
    bestiary: {},
    achievements: [],
    areaWins: {},
    cleared: [],
    flags: {},
    stats: { battles: 0, wins: 0, kills: 0, slimes: 0, maxHit: 0 },
    houseLevel: 0,
    playTime: 0,
  };
}

export function setGame(g: GameState) { G = g; }

export function addGear(id: string, plus = 0): GearInstance {
  const inst = { uid: G.nextUid++, id, plus };
  G.gear.push(inst);
  return inst;
}
export function gearByUid(uid: number | null): GearInstance | undefined {
  return uid == null ? undefined : G.gear.find((g) => g.uid === uid);
}
export function gearDef(inst: GearInstance): GearDef { return GEAR[inst.id]; }

export function chooseClass(hero: HeroId, cls: ClassId) {
  const h = G.heroes[hero];
  h.classId = cls;
  const w = addGear(STARTER_WEAPON[cls]);
  h.equip.weapon = w.uid;
}

/** PH de presente no começo: dá para aprender a 1ª habilidade logo de cara. */
export const START_PH = 60;
export function finishClassSetup() {
  const p = addGear('pulseira_amizade');
  G.heroes.neymur.equip.acc = p.uid;
  for (const id of HERO_ORDER) { fullRestore(id); G.heroes[id].ph = START_PH; }
  G.mascots.hp = mascotMaxHp();
}

export function equippedGear(h: HeroState): { inst: GearInstance; def: GearDef }[] {
  const uids = [h.equip.hat, h.equip.armor, h.equip.weapon, h.equip.acc, ...h.equip.brooches];
  const out: { inst: GearInstance; def: GearDef }[] = [];
  for (const u of uids) {
    const inst = gearByUid(u);
    if (inst) out.push({ inst, def: GEAR[inst.id] });
  }
  return out;
}

export function isEquipped(uid: number): HeroId | null {
  for (const id of HERO_ORDER) {
    const e = G.heroes[id].equip;
    if ([e.hat, e.armor, e.weapon, e.acc, ...e.brooches].includes(uid)) return id;
  }
  return null;
}

export function baseStats(h: HeroState): Stats {
  const c = CLASSES[h.classId!];
  const out = {} as Stats;
  for (const k of Object.keys(c.base) as StatKey[]) out[k] = Math.round(c.base[k] + c.growth[k] * (h.level - 1));
  return out;
}

export function gearStatValue(def: GearDef, plus: number, k: StatKey): number {
  const v = def.stats[k] ?? 0;
  return v > 0 ? Math.round(v * (1 + 0.2 * plus)) : v;
}

export function heroStats(h: HeroState): Stats {
  const s = baseStats(h);
  const pct: Partial<Stats> = {};
  for (const { inst, def } of equippedGear(h)) {
    for (const k of Object.keys(def.stats) as StatKey[]) s[k] += gearStatValue(def, inst.plus, k);
    if (def.pct) for (const k of Object.keys(def.pct) as StatKey[]) pct[k] = (pct[k] ?? 0) + def.pct[k]!;
  }
  const m = MASCOTS[G.mascots.active];
  if (m.passiveStat) pct[m.passiveStat.stat] = (pct[m.passiveStat.stat] ?? 0) + m.passiveStat.pct;
  for (const k of Object.keys(pct) as StatKey[]) s[k] = Math.round(s[k] * (1 + pct[k]!));
  for (const k of Object.keys(s) as StatKey[]) s[k] = Math.max(k === 'hp' ? 1 : 0, s[k]);
  return s;
}

export function heroResist(h: HeroState): Partial<Record<Element, number>> {
  const r: Partial<Record<Element, number>> = {};
  for (const { def } of equippedGear(h)) {
    if (def.resist) for (const [e, v] of Object.entries(def.resist) as [Element, number][]) r[e] = (r[e] ?? 1) * (1 - v);
  }
  return r;
}

export function heroImmune(h: HeroState): StatusId[] {
  return equippedGear(h).flatMap((g) => g.def.immune ?? []);
}

export function heroLifesteal(h: HeroState): number {
  return equippedGear(h).reduce((a, g) => a + (g.def.lifesteal ?? 0), 0);
}

export function heroWeaponElement(h: HeroState): Element | undefined {
  const w = gearByUid(h.equip.weapon);
  return w ? GEAR[w.id].element : undefined;
}

/** Habilidades usáveis em batalha: o ataque básico mais as aprendidas (na forma evoluída, se for o caso). */
export function heroSkills(h: HeroState) {
  const c = CLASSES[h.classId!];
  return c.skills.filter((s, i) => i === 0 || h.learned.includes(s.id)).map((s) => skill(h.evolved.includes(s.id) ? evoId(s.id) : s.id));
}

export interface TreeEntry { idx: number; id: string; reqLv: number; learnCost: number; evoCost: number; learned: boolean; evolved: boolean; canEvolve: boolean }
export function skillTree(h: HeroState): TreeEntry[] {
  return CLASSES[h.classId!].skills.map((s, i) => ({
    idx: i, id: s.id, reqLv: TIER_LEVEL[i], learnCost: LEARN_COST[i], evoCost: EVOLVE_COST[i],
    learned: i === 0 || h.learned.includes(s.id), evolved: h.evolved.includes(s.id), canEvolve: i > 0 && hasEvolution(s.id),
  }));
}

export function learnSkill(id: HeroId, skillId: string): string | null {
  const h = G.heroes[id];
  const e = skillTree(h).find((x) => x.id === skillId);
  if (!e || e.learned) return 'Já aprendida.';
  if (h.level < e.reqLv) return `Requer nível ${e.reqLv}.`;
  if (h.ph < e.learnCost) return `Faltam ${e.learnCost - h.ph} PH.`;
  h.ph -= e.learnCost;
  h.learned.push(skillId);
  return null;
}

export function evolveSkill(id: HeroId, skillId: string): string | null {
  const h = G.heroes[id];
  const e = skillTree(h).find((x) => x.id === skillId);
  if (!e || !e.learned || !e.canEvolve) return 'Não pode evoluir.';
  if (e.evolved) return 'Já evoluída.';
  if (h.ph < e.evoCost) return `Faltam ${e.evoCost - h.ph} PH.`;
  h.ph -= e.evoCost;
  h.evolved.push(skillId);
  return null;
}

/** Quantas habilidades o herói já pode aprender ou evoluir com os PH atuais. */
export function affordable(h: HeroState): number {
  if (!h.classId) return 0;
  return skillTree(h).filter((e) => (!e.learned && h.level >= e.reqLv && h.ph >= e.learnCost) || (e.learned && e.canEvolve && !e.evolved && h.ph >= e.evoCost)).length;
}

/** Saves antigos (habilidades por nível) viram o novo sistema sem perder nada. */
export function migrateHeroes() {
  for (const id of HERO_ORDER) {
    const h = G.heroes[id];
    h.ph ??= 0;
    h.evolved ??= [];
    if (!h.learned) h.learned = h.classId ? CLASSES[h.classId].skills.filter((s, i) => i > 0 && s.lv <= h.level).map((s) => s.id) : [];
  }
}

export function fullRestore(id: HeroId) {
  const h = G.heroes[id];
  const s = heroStats(h);
  h.hp = s.hp;
  h.mp = s.mp;
}

export function restoreAll() {
  for (const id of HERO_ORDER) fullRestore(id);
  G.mascots.hp = mascotMaxHp();
}

export function clampHeroes() {
  for (const id of HERO_ORDER) {
    const h = G.heroes[id];
    const s = heroStats(h);
    h.hp = Math.min(h.hp, s.hp);
    h.mp = Math.min(h.mp, s.mp);
  }
}

export function avgLevel() {
  return Math.round(HERO_ORDER.reduce((a, id) => a + G.heroes[id].level, 0) / 3);
}

export function mascotMaxHp(): number {
  const m = MASCOTS[G.mascots.active];
  return Math.round(m.base.hp * (1 + 0.2 * (avgLevel() - 1)));
}

/** Adds XP, returns list of level-up messages. */
export function giveXp(id: HeroId, xp: number): { levels: number; newSkills: string[] } {
  const h = G.heroes[id];
  let levels = 0;
  const newSkills: string[] = [];
  h.xp += xp;
  while (h.level < MAX_LEVEL && h.xp >= XP_TO_NEXT(h.level)) {
    h.xp -= XP_TO_NEXT(h.level);
    const before = heroStats(h);
    h.level++;
    levels++;
    const after = heroStats(h);
    h.hp += after.hp - before.hp;
    h.mp += after.mp - before.mp;
    // habilidades que passam a poder ser compradas com PH neste nível
    CLASSES[h.classId!].skills.forEach((s, i) => { if (i > 0 && TIER_LEVEL[i] === h.level && !h.learned.includes(s.id)) newSkills.push(skill(s.id).name); });
  }
  return { levels, newSkills };
}

export function addItem(id: string, n = 1) {
  if (GEAR[id]) { for (let i = 0; i < n; i++) addGear(id); return; }
  G.items[id] = (G.items[id] ?? 0) + n;
  if (G.items[id] <= 0) delete G.items[id];
}

export function computeHouseLevel(): number {
  let lv = 0;
  if (G.stats.wins >= 1) lv = 1;
  if (G.cleared.includes('clareira')) lv = 2;
  if (G.cleared.includes('trilha') || G.cleared.includes('gruta')) lv = 3;
  if (G.cleared.includes('bosque')) lv = 4;
  if (G.cleared.includes('covil')) lv = 5;
  return lv;
}

export function areaUnlocked(id: string) {
  const a = AREAS.find((x) => x.id === id)!;
  return a.requires.every((r) => G.cleared.includes(r));
}

/** Check achievements, returns newly unlocked ids. */
export function checkAchievements(): string[] {
  const got: string[] = [];
  const give = (id: string, cond: boolean) => {
    if (cond && !G.achievements.includes(id)) { G.achievements.push(id); got.push(id); }
  };
  const maxLv = Math.max(...HERO_ORDER.map((id) => G.heroes[id].level));
  const species = Object.keys(G.bestiary).length;
  give('primeira_vitoria', G.stats.wins >= 1);
  give('cacador10', G.stats.kills >= 10);
  give('cacador50', G.stats.kills >= 50);
  give('slimes25', G.stats.slimes >= 25);
  give('nivel5', maxLv >= 5);
  give('nivel10', maxLv >= 10);
  give('bestiario5', species >= 5);
  give('bestiario_tudo', species >= Object.keys(SPECIES).length);
  give('forja1', G.gear.some((g) => g.plus >= 1));
  give('forja5', G.gear.some((g) => g.plus >= 5));
  give('rico', G.gold >= 1000);
  give('equipe', !!G.flags.usedTeam);
  give('golpe300', G.stats.maxHit >= 300);
  give('corrompido', !!G.flags.killedCorrupted);
  give('chefe1', G.cleared.includes('covil'));
  give('sem_quedas', !!G.flags.bossNoKO);
  give('mascotes3', G.mascots.owned.length >= 3);
  give('soneca', !!G.flags.saved);
  give('casa_reformada', G.houseLevel >= 5);
  return got;
}

export function achievementName(id: string) { return ACHIEVEMENTS.find((a) => a.id === id)?.name ?? id; }

// ---------- Save / Load ----------
export function saveGame(): boolean {
  try {
    G.savedAt = Date.now();
    localStorage.setItem(SAVE_KEY, JSON.stringify(G));
    return true;
  } catch { return false; }
}
export function hasSave(): boolean {
  try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; }
}
export function loadGame(): boolean {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const g = JSON.parse(raw) as GameState;
    const base = newGame();
    G = { ...base, ...g, stats: { ...base.stats, ...g.stats }, flags: { ...g.flags } };
    migrateHeroes();
    return true;
  } catch { return false; }
}
export function exportSave(): string { return btoa(unescape(encodeURIComponent(JSON.stringify(G)))); }
export function importSave(code: string): boolean {
  try {
    const g = JSON.parse(decodeURIComponent(escape(atob(code.trim())))) as GameState;
    if (!g.heroes) return false;
    G = { ...newGame(), ...g };
    saveGame();
    return true;
  } catch { return false; }
}

export function unequipSlot(hero: HeroId, slot: Slot, broochIdx = 0) {
  const e = G.heroes[hero].equip;
  if (slot === 'brooch') e.brooches[broochIdx] = null;
  else e[slot] = null;
  clampHeroes();
}

export function equipItem(hero: HeroId, uid: number, broochIdx?: number): string | null {
  const inst = gearByUid(uid)!;
  const def = GEAR[inst.id];
  const h = G.heroes[hero];
  if (def.classes && !def.classes.includes(h.classId!)) return `Só a classe ${def.classes.map((c) => CLASSES[c].name).join('/')} pode usar.`;
  const owner = isEquipped(uid);
  if (owner) {
    const oe = G.heroes[owner].equip;
    for (const s of ['hat', 'armor', 'weapon', 'acc'] as const) if (oe[s] === uid) oe[s] = null;
    oe.brooches = oe.brooches.map((b) => (b === uid ? null : b));
  }
  if (def.slot === 'brooch') {
    let idx = broochIdx ?? h.equip.brooches.findIndex((b) => b == null);
    if (idx < 0) idx = 0;
    h.equip.brooches[idx] = uid;
  } else {
    h.equip[def.slot] = uid;
  }
  clampHeroes();
  return null;
}

export function heroName(id: HeroId) { return HEROES[id].name; }
