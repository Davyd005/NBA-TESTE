import { MascotId, StatKey } from './types';

export interface MascotDef {
  id: MascotId;
  name: string;
  species: string;
  desc: string;
  passive: string;
  passiveStat?: { stat: StatKey; pct: number };
  goldBonus?: number;
  skills: string[];
  base: { hp: number; mp: number; def: number; res: number; spd: number; mag: number };
}

export const MASCOTS: Record<MascotId, MascotDef> = {
  pudim: {
    id: 'pudim', name: 'Pudim', species: 'Gatinho', desc: 'Um gato gordinho que apareceu dormindo na cama da casa. Ronrona alto.',
    passive: '+5% de vida máxima para o time', passiveStat: { stat: 'hp', pct: 0.05 },
    skills: ['ronronar', 'escudo_fofo', 'farejar', 'fugir'], base: { hp: 36, mp: 0, def: 6, res: 6, spd: 12, mag: 10 },
  },
  faisca: {
    id: 'faisca', name: 'Faísca', species: 'Vagalume', desc: 'Um vagalume que ilumina a gruta. Adora a Byle.',
    passive: '+8% de mana máxima para o time', passiveStat: { stat: 'mp', pct: 0.08 },
    skills: ['luz_magica', 'brilho_cegante', 'bencao', 'fugir'], base: { hp: 30, mp: 0, def: 4, res: 9, spd: 16, mag: 12 },
  },
  bolota: {
    id: 'bolota', name: 'Bolota', species: 'Esquilo', desc: 'Um esquilo ligeiro que vive guardando coisas. Inclusive suas.',
    passive: '+15% de ouro ganho nas batalhas', goldBonus: 0.15,
    skills: ['noz_energetica', 'roubar', 'distrair', 'fugir'], base: { hp: 33, mp: 0, def: 5, res: 5, spd: 18, mag: 9 },
  },
};

export interface AreaDef {
  id: string;
  name: string;
  desc: string;
  levels: [number, number];
  pool: string[];
  group: [number, number];
  winsToClear: number;
  requires: string[];
  bg: string;
  x: number;
  y: number;
  reward?: { mascot?: MascotId; item?: string; gold?: number };
  boss?: { species: string; level: number; minions: { species: string; level: number }[] };
}

export const AREAS: AreaDef[] = [
  { id: 'clareira', name: 'Clareira do Despertar', desc: 'Onde tudo começou. Slimes, arbustinhos e cogumelos fofinhos… por enquanto.', levels: [1, 3], pool: ['slime_verde', 'arbustinho', 'cogumelo'], group: [1, 3], winsToClear: 3, requires: [], bg: 'clareira', x: 300, y: 560, reward: { item: 'broche_vida' } },
  { id: 'trilha', name: 'Trilha dos Esquilos', desc: 'Uma trilha ensolarada. Dizem que um esquilo esperto vive por aqui.', levels: [3, 6], pool: ['slime_verde', 'arbustinho', 'vespa', 'lobo_sombrio'], group: [2, 3], winsToClear: 4, requires: ['clareira'], bg: 'trilha', x: 520, y: 420, reward: { mascot: 'bolota' } },
  { id: 'gruta', name: 'Gruta Úmida', desc: 'Escura e fria. Algo brilha lá no fundo…', levels: [4, 8], pool: ['morcego', 'cogumelo', 'slime_gelo', 'golem_pedra'], group: [2, 3], winsToClear: 4, requires: ['clareira'], bg: 'gruta', x: 520, y: 680, reward: { mascot: 'faisca' } },
  { id: 'bosque', name: 'Bosque Profundo', desc: 'As árvores cochicham. A corrupção roxa é mais forte aqui.', levels: [7, 11], pool: ['lobo_sombrio', 'vespa', 'flor_carnivora', 'arbustinho', 'golem_pedra'], group: [2, 3], winsToClear: 4, requires: ['trilha', 'gruta'], bg: 'bosque', x: 780, y: 540, reward: { item: 'moletom_sonho' } },
  { id: 'covil', name: 'Covil do Carvalho', desc: 'O coração da floresta. Uma Semente Sombria pulsa aqui.', levels: [12, 12], pool: [], group: [1, 1], winsToClear: 1, requires: ['bosque'], bg: 'covil', x: 990, y: 400, boss: { species: 'carvalho', level: 12, minions: [{ species: 'arbustinho', level: 9 }, { species: 'arbustinho', level: 9 }] } },
];

export const FUTURE_REGIONS = [
  { name: 'Pântano', x: 1130, y: 690 },
  { name: 'Montanhas Geladas', x: 1300, y: 230 },
  { name: 'Deserto', x: 1360, y: 560 },
  { name: 'Vulcão', x: 1500, y: 380 },
  { name: 'Ruínas', x: 1180, y: 170 },
  { name: 'Cidade Abandonada', x: 1450, y: 760 },
  { name: 'Céu de Nuvens', x: 900, y: 140 },
  { name: 'Reino do Pesadelo', x: 1500, y: 120 },
];

export interface AchievementDef { id: string; name: string; desc: string; icon: string }
export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'primeira_vitoria', name: 'Primeira Vitória', desc: 'Vença sua primeira batalha.', icon: '🥇' },
  { id: 'cacador10', name: 'Caçador Iniciante', desc: 'Derrote 10 monstros.', icon: '🗡️' },
  { id: 'cacador50', name: 'Caçador de Sonhos', desc: 'Derrote 50 monstros.', icon: '⚔️' },
  { id: 'slimes25', name: 'Mestre das Gosmas', desc: 'Derrote 25 slimes.', icon: '🟢' },
  { id: 'nivel5', name: 'Crescendo', desc: 'Um herói chegou ao nível 5.', icon: '📈' },
  { id: 'nivel10', name: 'Veterano', desc: 'Um herói chegou ao nível 10.', icon: '🎖️' },
  { id: 'bestiario5', name: 'Curioso', desc: 'Registre 5 espécies no Bestiário.', icon: '📖' },
  { id: 'bestiario_tudo', name: 'Enciclopédia Ambulante', desc: 'Registre todas as espécies da Floresta.', icon: '📚' },
  { id: 'forja1', name: 'Ferreiro', desc: 'Melhore um item.', icon: '🔨' },
  { id: 'forja5', name: 'Obra-Prima', desc: 'Melhore um item até +5.', icon: '💎' },
  { id: 'rico', name: 'Cofrinho Cheio', desc: 'Tenha 1000 de ouro.', icon: '💰' },
  { id: 'equipe', name: 'Amizade é Poder', desc: 'Use um Ataque em Equipe.', icon: '🤝' },
  { id: 'golpe300', name: 'Que Pancada!', desc: 'Cause 300 de dano em um único acerto.', icon: '💥' },
  { id: 'corrompido', name: 'Contra a Corrupção', desc: 'Derrote um monstro de nível 10 ou mais.', icon: '🟣' },
  { id: 'chefe1', name: 'Guardião Caído', desc: 'Derrote o Carvalho Corrompido.', icon: '🌳' },
  { id: 'sem_quedas', name: 'Ninguém Fica Para Trás', desc: 'Vença o chefe sem nenhum herói cair.', icon: '🛡️' },
  { id: 'mascotes3', name: 'Zoológico', desc: 'Tenha 3 mascotes.', icon: '🐾' },
  { id: 'soneca', name: 'Soneca Salva', desc: 'Salve o jogo na cama.', icon: '🛏️' },
  { id: 'casa_reformada', name: 'Lar, Doce Lar', desc: 'Reforme a casa por completo nesta região.', icon: '🏡' },
];

export const HOUSE_LEVELS = [
  { name: 'Casa Vazia', desc: 'Só uma cama velha e um teto furado.' },
  { name: 'Casa com Baú', desc: 'Um baú para guardar as coisas.' },
  { name: 'Casa com Estante', desc: 'Uma estante para o Bestiário.' },
  { name: 'Casa com Forja', desc: 'Uma bancada para melhorar equipamentos.' },
  { name: 'Casa com Troféus', desc: 'Parede de troféus e cantinho dos mascotes.' },
  { name: 'Casa Reformada', desc: 'Teto consertado e lembranças da vida real.' },
];
