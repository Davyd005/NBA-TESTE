// Ponto de entrada da versão jogável: palco, estilos, ligação exploração ↔ batalha.
import { BOSS_OUTRO, DEFEAT_LINES } from '../data/story';
import { G, restoreAll, saveGame } from '../game/state';
import { runBattle } from './battleui';
import { fieldSave, setBattleStarter, showField } from './field';
import { START } from './fieldmap';
import { showTitle } from './screens';
import { CSS } from './styles';
import { initTouch } from './touch';
import { initAudio, isMuted, toggleMute } from './sfx';
import { fade, initStage, say, toast } from './ui';

const style = document.createElement('style');
style.textContent = CSS;
document.head.appendChild(style);
if (!document.getElementById('stage')) {
  const s = document.createElement('div');
  s.id = 'stage';
  document.body.appendChild(s);
}
initStage();
initTouch();
initAudio();
window.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'm' && !e.repeat) { toggleMute(); toast(isMuted() ? '🔇 Som desligado (M)' : '🔊 Som ligado (M)'); }
});

setBattleStarter(async (members, opts) => {
  G.stats.battles++;
  const res = await runBattle(members, opts);
  const fs = fieldSave();
  if (res === 'win') {
    if (opts.groupId && !fs.beaten.includes(opts.groupId)) fs.beaten.push(opts.groupId);
    if (opts.boss) {
      fs.bossDone = true;
      await fade('', 600);
      showField({ graceMs: 3000, intro: BOSS_OUTRO, onIntroDone: () => { saveGame(); toast('💾 Jogo salvo', 'good'); } });
      return;
    }
    fs.wins++;
    await fade('', 450);
    showField({ graceMs: 1500 });
  } else if (res === 'fled') {
    await fade('', 450);
    showField({ graceMs: 3000 });
  } else {
    const lost = Math.floor(G.gold * 0.1);
    G.gold -= lost;
    restoreAll();
    fs.x = START.x; fs.y = START.y;
    fs.beaten = [];
    await fade('', 1100);
    showField({ graceMs: 3000, intro: [...DEFEAT_LINES, { who: 'narrador', text: `Vocês perderam ${lost} de ouro. Vida e mana foram restauradas.` }] });
  }
});

void say;
// Atalhos de teste: #teste (batalha), #teste-evo (habilidades evoluídas), #teste-chefe, #teste-equipe, #teste-arvore (menu de habilidades).
if (location.hash.startsWith('#teste')) {
  import('../game/state').then((st) => {
    const hash = location.hash;
    st.setGame(st.newGame());
    st.chooseClass('neymur', 'arqueiro'); st.chooseClass('letron', 'espartano'); st.chooseClass('byle', 'maga');
    st.finishClassSetup();
    const boss = hash === '#teste-chefe', evo = hash === '#teste-evo', tree = hash === '#teste-arvore';
    // aprende (e opcionalmente evolui) tudo o que o nível permite, pagando com PH de presente
    const learnAll = (upTo: number, evolve: boolean) => {
      for (const id of st.HERO_ORDER) {
        const h = st.G.heroes[id];
        for (const e of st.skillTree(h).slice(1, upTo + 1)) {
          if (h.level < e.reqLv) continue;
          h.ph += e.learnCost; st.learnSkill(id, e.id);
          if (evolve && e.canEvolve) { h.ph += e.evoCost; st.evolveSkill(id, e.id); }
        }
      }
    };
    if (boss || evo) for (const h of st.HERO_ORDER) { st.giveXp(h, boss ? 2500 : 5000); st.fullRestore(h); }
    if (boss) learnAll(6, false);
    else if (evo) learnAll(6, true);
    else if (tree) {
      for (const h of st.HERO_ORDER) st.giveXp(h, 1400);
      learnAll(2, false);
      const n = st.G.heroes.neymur, t1 = st.skillTree(n)[1];
      n.ph += t1.evoCost; st.evolveSkill('neymur', t1.id);
      n.ph += 540; st.G.heroes.letron.ph = 160; st.G.heroes.byle.ph = 710;
      showField({});
      import('./menu').then((m) => m.openMenu(() => {}, 'hab'));
      return;
    } else learnAll(2, false);
    const troop = boss ? [{ species: 'arbustinho', level: 7 }, { species: 'carvalho', level: 9 }, { species: 'arbustinho', level: 7 }]
      : evo ? [{ species: 'arbustinho', level: 14 }, { species: 'carvalho', level: 16 }, { species: 'arbustinho', level: 14 }]
      : [{ species: 'slime_verde', level: 2 }, { species: 'lobo_sombrio', level: 3 }, { species: 'vespa', level: 2 }];
    runBattle(troop, { boss: boss || evo, teamFull: hash === '#teste-equipe' || evo }).then((r) => { document.title = 'fim:' + r; });
  });
} else showTitle();
