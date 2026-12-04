import { ClassId, HeroId, Stats } from './types';

export interface ClassDef {
  id: ClassId;
  hero: HeroId;
  name: string;
  role: string;
  desc: string;
  strong: string;
  weak: string;
  base: Stats;
  growth: Stats;
  weaponType: string;
  basic: string;
  skills: { id: string; lv: number }[];
  colors: { main: string; accent: string; detail: string };
}

export interface HeroDef {
  id: HeroId;
  name: string;
  role: string;
  personality: string;
  classes: ClassId[];
  skin: string;
  skinShade: string;
  hair: string;
  hairAccent: string;
  scale: number;
}

export const HEROES: Record<HeroId, HeroDef> = {
  neymur: {
    id: 'neymur', name: 'Neymur', role: 'Longa distância e buffs',
    personality: 'Brincalhão, confiante e adora comemorar cada acerto.',
    classes: ['arqueiro', 'sniper', 'estilinguero'],
    skin: '#c98d62', skinShade: '#a8704a', hair: '#2a1d14', hairAccent: '#f2cf5b', scale: 1,
  },
  letron: {
    id: 'letron', name: 'Letron', role: 'Corpo a corpo bruto',
    personality: 'Líder nato, protetor e competitivo até no par ou ímpar.',
    classes: ['espartano', 'viking', 'lutador'],
    skin: '#6b4430', skinShade: '#52321f', hair: '#1a1210', hairAccent: '#1a1210', scale: 1.12,
  },
  byle: {
    id: 'byle', name: 'Byle', role: 'Suporte com poder escondido',
    personality: 'Calma, sarcástica e criativa. Sempre tem um plano.',
    classes: ['enfermeira', 'maga', 'bruxa'],
    skin: '#f3d9c8', skinShade: '#ddb9a3', hair: '#1c1b22', hairAccent: '#7ee07a', scale: 0.95,
  },
};

const st = (hp: number, mp: number, atk: number, def: number, mag: number, res: number, spd: number, sor: number): Stats =>
  ({ hp, mp, atk, def, mag, res, spd, sor });

const LV = [1, 1, 2, 4, 6, 8, 11];
const sk = (ids: string[]) => ids.map((id, i) => ({ id, lv: LV[i] }));

export const CLASSES: Record<ClassId, ClassDef> = {
  arqueiro: {
    id: 'arqueiro', hero: 'neymur', name: 'Arqueiro', role: 'Equilibrado e elemental',
    desc: 'Flechas de vários elementos e ataques em área. Bom em tudo, sem ser o melhor em nada.',
    strong: 'Flechas elementais, chuva de flechas, buff de ataque do time', weak: 'Não se especializa',
    base: st(95, 35, 13, 8, 8, 8, 13, 8), growth: st(13, 3.5, 2.4, 1.4, 1.2, 1.4, 1.6, 1.0),
    weaponType: 'arco', basic: 'flecha',
    skills: sk(['flecha', 'flecha_fogo', 'chuva_flechas', 'olho_aguia', 'flecha_gelo', 'grito_torcida', 'flecha_tripla']),
    colors: { main: '#3f8a4a', accent: '#8b5a2b', detail: '#e8d27a' },
  },
  sniper: {
    id: 'sniper', hero: 'neymur', name: 'Sniper', role: 'Dano máximo em um alvo',
    desc: 'Mira, espera e acerta um tiro devastador. Críticos frequentes.',
    strong: 'Dano enorme em um alvo, críticos', weak: 'Fraco contra grupos, pouca vida',
    base: st(85, 32, 16, 6, 6, 7, 9, 12), growth: st(11, 3, 3.0, 1.1, 0.9, 1.2, 1.1, 1.5),
    weaponType: 'rifle', basic: 'tiro',
    skills: sk(['tiro', 'mirar', 'tiro_cabeca', 'camuflagem', 'tiro_perfurante', 'foco_equipe', 'disparo_final']),
    colors: { main: '#4b5a3a', accent: '#2c3326', detail: '#c9b98a' },
  },
  estilinguero: {
    id: 'estilinguero', hero: 'neymur', name: 'Estilinguero', role: 'Status e velocidade',
    desc: 'Pedrinhas que atordoam, envenenam e cegam. Deixa o time mais rápido.',
    strong: 'Muitos status, ricochete, Pressa no time', weak: 'Dano baixo',
    base: st(95, 38, 11, 8, 9, 9, 16, 10), growth: st(13, 3.8, 2.0, 1.4, 1.3, 1.5, 2.0, 1.2),
    weaponType: 'estilingue', basic: 'pedrada',
    skills: sk(['pedrada', 'pedra_venenosa', 'ricochete', 'bomba_areia', 'bolinha_gude', 'torcida_organizada', 'chuva_pedras']),
    colors: { main: '#f2d230', accent: '#2a9d4b', detail: '#2a5fb0' },
  },
  espartano: {
    id: 'espartano', hero: 'letron', name: 'Espartano', role: 'Tanque protetor',
    desc: 'Escudo e lança. Provoca os inimigos e protege o time inteiro.',
    strong: 'Defesa altíssima, provocar, buff de defesa do time', weak: 'Dano médio',
    base: st(125, 28, 12, 15, 5, 11, 8, 6), growth: st(17, 2.8, 2.1, 2.4, 0.7, 1.8, 1.0, 0.8),
    weaponType: 'lanca', basic: 'lanca',
    skills: sk(['lanca', 'provocar', 'muralha', 'investida_escudo', 'folego_ferro', 'falange', 'lanca_lendaria']),
    colors: { main: '#b3262b', accent: '#c99a3b', detail: '#7a4a1e' },
  },
  viking: {
    id: 'viking', hero: 'letron', name: 'Viking', role: 'Fúria em área',
    desc: 'Machado pesado e ataques em todos. Quanto menos vida, mais forte bate.',
    strong: 'Dano em área, fúria, roubo de vida', weak: 'Defesa baixa',
    base: st(120, 26, 16, 8, 5, 7, 10, 8), growth: st(16, 2.6, 2.9, 1.3, 0.7, 1.2, 1.3, 1.0),
    weaponType: 'machado', basic: 'machadada',
    skills: sk(['machadada', 'furia', 'golpe_giratorio', 'sede_sangue', 'grito_guerra', 'ira_trovao', 'ragnarok']),
    colors: { main: '#6a4a33', accent: '#9aa4ad', detail: '#d9c7a3' },
  },
  lutador: {
    id: 'lutador', hero: 'letron', name: 'Lutador', role: 'Combos e contra-ataque',
    desc: 'Estilo MMA com luvas e soco inglês. Muitos golpes seguidos e revida ataques.',
    strong: 'Combos de muitos acertos, contra-ataque, enfraquecer', weak: 'Depende de buffs',
    base: st(110, 30, 14, 10, 5, 8, 14, 9), growth: st(15, 3, 2.6, 1.6, 0.7, 1.3, 1.8, 1.1),
    weaponType: 'luvas', basic: 'soco',
    skills: sk(['soco', 'combo', 'postura_contra', 'gancho', 'chave_braco', 'cotoveladas', 'nocaute']),
    colors: { main: '#c4232e', accent: '#1d1d24', detail: '#f0f0f0' },
  },
  enfermeira: {
    id: 'enfermeira', hero: 'byle', name: 'Enfermeira', role: 'A melhor cura',
    desc: 'Cura, revive e remove status. Ninguém cai com ela no time.',
    strong: 'Curas fortes, reviver, limpar status', weak: 'Pouco dano',
    base: st(95, 45, 7, 9, 13, 13, 11, 9), growth: st(13, 4.5, 1.0, 1.4, 2.3, 2.0, 1.4, 1.1),
    weaponType: 'prancheta', basic: 'prancheta',
    skills: sk(['prancheta', 'curativo', 'primeiros_socorros', 'injecao_animo', 'desfibrilador', 'vacina', 'plantao_milagroso']),
    colors: { main: '#f4f6fb', accent: '#4fa3d9', detail: '#e2453f' },
  },
  maga: {
    id: 'maga', hero: 'byle', name: 'Maga', role: 'Magia destrutiva',
    desc: 'Fogo, gelo e raio. O maior dano mágico do jogo, mas é frágil.',
    strong: 'Dano mágico em área, elementos', weak: 'Pouca vida, gasta muita mana',
    base: st(80, 50, 6, 6, 17, 12, 11, 8), growth: st(10.5, 5, 0.8, 1.0, 3.0, 1.8, 1.4, 1.0),
    weaponType: 'cajado', basic: 'cajado',
    skills: sk(['cajado', 'bola_fogo', 'nevasca', 'brilho_curativo', 'relampago', 'meteoro', 'tempestade_elemental']),
    colors: { main: '#3b3f9e', accent: '#f2c94c', detail: '#9fd8ff' },
  },
  bruxa: {
    id: 'bruxa', hero: 'byle', name: 'Bruxa', role: 'Maldições e dreno',
    desc: 'Enfraquece, envenena e drena vida. Fica mais forte quanto mais status o inimigo tiver.',
    strong: 'Maldições, drenar vida, sono, veneno em área', weak: 'Cura pouco',
    base: st(88, 46, 7, 8, 15, 12, 10, 10), growth: st(12, 4.6, 0.9, 1.2, 2.7, 1.8, 1.3, 1.2),
    weaponType: 'vassoura', basic: 'vassourada',
    skills: sk(['vassourada', 'maldicao', 'drenar_vida', 'praga', 'feitico_sono', 'caldeirao', 'ruina']),
    colors: { main: '#2b2236', accent: '#7ee07a', detail: '#a06bd6' },
  },
};

export const XP_TO_NEXT = (lv: number) => Math.floor(18 * Math.pow(lv, 1.55) + 12);
export const MAX_LEVEL = 30;
