// Tela de título, abertura (mundo real → sonho), escolha de classes e entrada na exploração.
import { forestBg3 } from '../art2/bg3';
import { houseInterior } from '../art2/interior';
import { CLASSES, HEROES } from '../data/classes';
import { INTRO_DREAM, INTRO_REAL, Line } from '../data/story';
import { ClassId, HeroId } from '../data/types';
import { HERO_ORDER, chooseClass, finishClassSetup, hasSave, loadGame, newGame, saveGame, setGame } from '../game/state';
import { showField } from './field';
import { DEFAULT_CLASS, HERO_BOX, classSVG, placeAt } from './sprites';
import { choose, fade, pushKeys, say, showScreen } from './ui';
import { playMusic } from './sfx';
import { TOUCH } from './touch';

const AFTER_CLASSES_PLAY: Line[] = [
  { who: 'neymur', text: 'Ficou bom demais! Olha esse visual!' },
  { who: 'letron', text: 'Lá fora tem uma clareira. E aquilo… é um slime?!' },
  { who: 'byle', text: 'O mundo parece tranquilo, mas tem umas sementes roxas brotando no chão. Não gostei disso.' },
  { who: 'neymur', text: 'Bora explorar! Quem chegar por último é NPC!' },
  { who: 'narrador', text: 'Dica: ande com WASD/setas (no celular, arraste o dedo no lado esquerdo da tela). Encoste num monstro para lutar. Perto de baús, placas e da porta de casa, aperte E ou o botão ✋. Esc ou o botão 📜 abre o menu.' },
  { who: 'narrador', text: 'Cada herói começou com ✨ 60 PH (Pontos de Habilidade). Aperte K (ou o botão ✨ Habilidades) para aprender o primeiro golpe especial! Vencer batalhas dá mais PH — monstros fortes dão muito mais.' },
];

export function showTitle() {
  playMusic('field');
  showScreen((root) => {
    const heroes = HERO_ORDER.map((id, i) => {
      const b = HERO_BOX[id], k = 0.7;
      const x = [560, 1040, 800][i], y = [700, 700, 725][i];
      return placeAt(classSVG(DEFAULT_CLASS[id]), x, y, b.w * k, b.h * k, b.feet, '', `z-index:${y}`);
    }).join('');
    const save = hasSave();
    root.innerHTML = `<div class="title-bg">${forestBg3()}</div>
      <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(10,6,20,0) 30%,rgba(10,6,20,.7))"></div>
      <div class="title-heroes" style="top:0;height:900px">${heroes}</div>
      <div class="title-logo">Fantasia Final</div>
      <div class="title-sub">Capítulo 1 — A Floresta dos Sonhos</div>
      <div class="title-menu">
        ${save ? '<button class="btn primary" data-a="cont">▶ Continuar</button>' : ''}
        <button class="btn ${save ? '' : 'primary'}" data-a="new">✨ Novo jogo</button>
      </div>
      <div class="title-foot">${TOUCH ? 'Arraste o dedo no lado esquerdo para andar · Toque nos botões para agir · Ligue o som do celular 🔊' : 'WASD/setas: andar · E/Espaço: interagir · Esc: menu · K: habilidades · M: som · Na batalha: teclas 1–7 e Enter'}</div>`;
    const go = async (a: string) => {
      pop();
      if (a === 'cont' && loadGame()) { await fade('', 600); showField({ graceMs: 1500 }); return; }
      if (save) {
        const r = await choose('Novo jogo', 'Começar do zero? O jogo salvo será substituído quando você salvar de novo.', ['Começar', 'Voltar']);
        if (r !== 0) { showTitle(); return; }
      }
      setGame(newGame());
      intro();
    };
    root.querySelectorAll('button[data-a]').forEach((b) => b.addEventListener('click', () => go((b as HTMLElement).dataset.a!)));
    const pop = pushKeys((e) => { if (e.key === 'Enter' || e.key === ' ') go(save ? 'cont' : 'new'); return true; });
    return pop;
  });
}

async function intro() {
  await fade('', 700);
  showScreen((root) => {
    root.innerHTML = `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#1e2448,#05040a)"></div>
      <div style="position:absolute;left:0;right:0;top:250px;text-align:center;font-size:120px;filter:drop-shadow(0 0 30px #4a6aff)">🛋️🎮</div>`;
  });
  await say(INTRO_REAL);
  await fade('✦ ✦ ✦', 1400);
  showScreen((root) => {
    root.innerHTML = `<div style="position:absolute;inset:0">${houseInterior(0)}</div>`;
  });
  await say(INTRO_DREAM);
  await fade('', 600);
  classSelect();
}

function classSelect() {
  const pick: Record<HeroId, ClassId> = { ...DEFAULT_CLASS };
  showScreen((root) => {
    const draw = () => {
      root.innerHTML = `<div class="cs">
        <div class="cs-title">Escolham suas classes</div>
        <div class="cs-sub">Cada amigo escolhe um caminho. Clique nas abas (ou use as teclas 1–9).</div>
        <div class="cs-cols">${HERO_ORDER.map((h, hi) => {
          const hero = HEROES[h], c = CLASSES[pick[h]], b = HERO_BOX[h], k = 400 / (b.h * b.feet);
          return `<div class="cs-col" style="border-color:${c.colors.main}">
            <div class="cs-name" style="color:#ffe08a">${hero.name}</div>
            <div class="cs-art">${placeAt(classSVG(pick[h]), 226, 404, b.w * k, b.h * k, b.feet)}</div>
            <div class="cs-tabs">${hero.classes.map((cid, ci) => `<div class="cs-tab ${cid === pick[h] ? 'on' : ''}" data-h="${h}" data-c="${cid}">${hi * 3 + ci + 1}. ${CLASSES[cid].name}</div>`).join('')}</div>
            <div class="cs-role">${c.role}</div>
            <div class="cs-desc">${c.desc}</div>
            <div class="cs-sw"><span class="g">▲ ${c.strong}</span><br><span class="r">▼ ${c.weak}</span></div>
          </div>`;
        }).join('')}</div>
        <div class="cs-go"><button class="btn primary">Confirmar ▶ (Enter)</button></div></div>`;
      root.querySelectorAll('.cs-tab').forEach((t) => t.addEventListener('click', () => {
        const d = (t as HTMLElement).dataset;
        pick[d.h as HeroId] = d.c as ClassId;
        draw();
      }));
      root.querySelector('.cs-go button')!.addEventListener('click', confirm);
    };
    let done = false;
    const confirm = async () => {
      if (done) return;
      done = true;
      pop();
      for (const h of HERO_ORDER) chooseClass(h, pick[h]);
      finishClassSetup();
      await fade('', 700);
      showField({ graceMs: 2500, intro: AFTER_CLASSES_PLAY, onIntroDone: () => saveGame() });
    };
    const pop = pushKeys((e) => {
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= 9) { const h = HERO_ORDER[Math.floor((n - 1) / 3)]; pick[h] = HEROES[h].classes[(n - 1) % 3]; draw(); }
      else if (e.key === 'Enter') confirm();
      return true;
    });
    draw();
    return pop;
  });
}
