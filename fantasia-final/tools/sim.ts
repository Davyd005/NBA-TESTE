// Simulação sem tela: percorre os grupos do capítulo 1 e testa o chefe, para balancear XP e dificuldade.
import { CLASSES } from '../src/data/classes';
import { SPECIES } from '../src/data/monsters';
import { skill } from '../src/data/skills';
import { phFor } from '../src/data/evolutions';
import { Battle, Unit } from '../src/game/battle';
import * as st from '../src/game/state';
import { BOSS_GROUP, GROUPS } from '../src/play/fieldmap';
(globalThis as any).localStorage = { getItem: () => null, setItem: () => {} };
const XP_MULT = Number(process.env.XPM ?? 1.5);

function heroAct(b: Battle, u: Unit) {
  if (b.teamBar >= 100 && u.kind === 'hero') return b.teamAttack(u);
  const allies = b.aliveActive();
  const low = allies.filter((a) => a.hp < a.stats.hp * 0.4).sort((a, c) => a.hp / a.stats.hp - c.hp / c.stats.hp);
  const usable = u.skills.filter((s) => b.canUse(u, s));
  const heal = usable.find((s) => s.kind === 'heal' && !s.revive);
  if (low.length && heal) return b.useSkill(u, heal, low[0]);
  if (low.length && (st.G.items.pao_queijo ?? 0) > 0 && low[0].hp < low[0].stats.hp * 0.25) return b.useItem(u, 'pao_queijo', low[0]);
  const foes = b.aliveEnemies().sort((a, c) => a.hp - c.hp);
  const off = usable.filter((s) => (s.kind === 'phys' || s.kind === 'mag') && s.mp > 0);
  const aoe = off.find((s) => s.target === 'allEnemies' || s.target === 'randomEnemies');
  if (foes.length > 1 && aoe && u.mp > u.stats.mp * 0.3) return b.useSkill(u, aoe, null);
  const single = off.filter((s) => s.target === 'enemy').sort((a, c) => (c.power ?? 1) * (c.hits ?? 1) - (a.power ?? 1) * (a.hits ?? 1))[0];
  if (single && u.mp > u.stats.mp * 0.35) return b.useSkill(u, single, foes[0]);
  const basic = u.kind === 'hero' ? skill(CLASSES[u.classId!].basic) : u.skills[0];
  return b.useSkill(u, basic, foes[0]);
}

function fight(members: { species: string; level: number }[]): { res: string; turns: number } {
  const b = new Battle(members, 'floresta');
  let turns = 0;
  const fill = () => { for (const u of [...b.active]) if (u.hp <= 0) b.callReserve(u); };
  fill();
  while (turns < 60) {
    turns++;
    for (const u of b.active) u.acted = false;
    for (;;) {
      const u = b.active.find((x) => x.hp > 0 && !x.acted);
      if (!u) break;
      const ts = b.turnStart(u);
      if (!ts.skip && u.hp > 0) heroAct(b, u);
      u.acted = true;
      fill();
      if (b.outcome()) break;
    }
    if (b.outcome()) break;
    for (const e of b.enemies) {
      if (e.hp <= 0) continue;
      const ts = b.turnStart(e);
      if (ts.skip || e.hp <= 0) continue;
      const c = b.enemyChoose(e);
      b.useSkill(e, c.sk, c.target);
      fill();
      if (b.outcome()) break;
    }
    if (b.outcome()) break;
  }
  const res = b.outcome() ?? 'timeout';
  b.commit();
  if (res === 'win') {
    let xp = 0;
    for (const e of b.enemies) xp += SPECIES[e.id].xp * (1 + 0.12 * (e.level - 1)) * XP_MULT;
    let ph = 0;
    for (const e of b.enemies) ph += phFor(SPECIES[e.id].xp, e.level, !!SPECIES[e.id].boss);
    for (const h of st.HERO_ORDER) { if (st.G.heroes[h].hp <= 0) st.G.heroes[h].hp = 1; st.giveXp(h, Math.round(xp)); st.G.heroes[h].ph += ph; spend(h); }
  }
  return { res, turns };
}

// jogador "guloso": aprende a habilidade nova mais barata; sem novas, evolui a mais barata
function spend(id: any) {
  const h = st.G.heroes[id];
  for (let k = 0; k < 10; k++) {
    const t = st.skillTree(h);
    const nw = t.filter((e) => !e.learned && h.level >= e.reqLv && h.ph >= e.learnCost)[0];
    if (nw) { st.learnSkill(id, nw.id); continue; }
    if (t.some((e) => !e.learned && h.level >= e.reqLv)) return; // guarda PH para a próxima
    const ev = t.filter((e) => e.learned && e.canEvolve && !e.evolved && h.ph >= e.evoCost)[0];
    if (ev) { st.evolveSkill(id, ev.id); continue; }
    return;
  }
}
let learnedLog: string[] = [];
const combos: [string, string, string][] = [['arqueiro', 'espartano', 'maga'], ['sniper', 'viking', 'enfermeira'], ['estilinguero', 'lutador', 'bruxa']];
for (const [n, l, by] of combos) {
  let bossWins = 0, losses = 0, lvSum = 0, bossTurns = 0;
  const RUNS = 40;
  for (let r = 0; r < RUNS; r++) {
    st.setGame(st.newGame());
    st.chooseClass('neymur', n as any); st.chooseClass('letron', l as any); st.chooseClass('byle', by as any);
    st.finishClassSetup();
    for (const h of st.HERO_ORDER) spend(h);
    let since = 0;
    for (const g of GROUPS) {
      const o = fight(g.members);
      if (o.res !== 'win') { losses++; st.restoreAll(); }
      since++;
      if (since >= 4) { st.restoreAll(); since = 0; }
    }
    st.restoreAll();
    lvSum += st.G.heroes.neymur.level;
    if (r === 0) learnedLog.push(st.HERO_ORDER.map((h) => { const x = st.G.heroes[h]; return `${h} nv${x.level} ${x.learned.length} aprendidas/${x.evolved.length} evoluídas, sobra ${x.ph} PH`; }).join(' | '));
    const o = fight(BOSS_GROUP);
    if (o.res === 'win') { bossWins++; bossTurns += o.turns; }
  }
  console.log(learnedLog.pop());
  console.log(`${n}/${l}/${by}: nível médio antes do chefe ${(lvSum / RUNS).toFixed(1)} · derrotas no caminho ${losses}/${RUNS * GROUPS.length} · chefe vencido ${bossWins}/${RUNS} (${(bossTurns / Math.max(1, bossWins)).toFixed(1)} turnos)`);
}
