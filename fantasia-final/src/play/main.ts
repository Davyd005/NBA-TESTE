// Ponto de entrada da versão jogável: palco, estilos, ligação exploração ↔ batalha.
import { BOSS_OUTRO, DEFEAT_LINES } from '../data/story';
import { G, restoreAll, saveGame } from '../game/state';
import { runBattle } from './battleui';
import { fieldSave, setBattleStarter, showField } from './field';
import { START } from './fieldmap';
import { showTitle } from './screens';
import { CSS } from './styles';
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
// Atalho de teste: abrir o arquivo com #teste pula direto para uma batalha.
if (location.hash.startsWith('#teste')) {
  import('../game/state').then((st) => {
    st.setGame(st.newGame());
    st.chooseClass('neymur', 'arqueiro'); st.chooseClass('letron', 'espartano'); st.chooseClass('byle', 'maga');
    st.finishClassSetup();
    const boss = location.hash === '#teste-chefe';
    if (boss) for (const h of st.HERO_ORDER) { st.giveXp(h, 2500); st.fullRestore(h); }
    runBattle(boss ? [{ species: 'arbustinho', level: 7 }, { species: 'carvalho', level: 9 }, { species: 'arbustinho', level: 7 }] : [{ species: 'slime_verde', level: 2 }, { species: 'lobo_sombrio', level: 3 }, { species: 'vespa', level: 2 }], { boss }).then((r) => { document.title = 'fim:' + r; });
  });
} else showTitle();
