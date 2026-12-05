export type Element = 'fisico' | 'fogo' | 'gelo' | 'raio' | 'natureza' | 'sombra' | 'luz';
export type StatKey = 'hp' | 'mp' | 'atk' | 'def' | 'mag' | 'res' | 'spd' | 'sor';
export type Stats = Record<StatKey, number>;
export type HeroId = 'neymur' | 'letron' | 'byle';
export type ClassId =
  | 'arqueiro' | 'sniper' | 'estilinguero'
  | 'espartano' | 'viking' | 'lutador'
  | 'enfermeira' | 'maga' | 'bruxa';
export type MascotId = 'pudim' | 'faisca' | 'bolota';

export type StatusId =
  | 'veneno' | 'queimadura' | 'congelado' | 'atordoado' | 'sono' | 'cego' | 'maldicao'
  | 'atkUp' | 'defUp' | 'magUp' | 'resUp' | 'spdUp' | 'evaUp' | 'critUp'
  | 'atkDown' | 'defDown' | 'magDown'
  | 'regen' | 'escudo' | 'provocar' | 'mira' | 'contra';

export type TargetType = 'enemy' | 'allEnemies' | 'randomEnemies' | 'ally' | 'allAllies' | 'self' | 'deadAlly';

export interface StatusApply { id: StatusId; chance?: number; turns: number; power?: number }

export type AnimKind = 'melee' | 'projectile' | 'magic' | 'buff' | 'heal' | 'multi';

export interface Skill {
  id: string;
  name: string;
  desc: string;
  mp: number;
  target: TargetType;
  kind: 'phys' | 'mag' | 'heal' | 'support';
  power?: number;
  element?: Element;
  hits?: number;
  statuses?: StatusApply[];
  selfStatuses?: StatusApply[];
  lifesteal?: number;
  ignoreDef?: boolean;
  critBonus?: number;
  cleanse?: boolean;
  revive?: number;
  hpCost?: number;
  randomElements?: Element[];
  bonusPerStatus?: number;
  flee?: boolean;
  analyze?: boolean;
  steal?: boolean;
  mpRestore?: number;
  healPct?: number;
  anim?: AnimKind;
  /** Fração do dano que respinga nos outros inimigos. */
  splash?: number;
  /** Versão evoluída: id da habilidade original. */
  evoOf?: string;
  icon?: string;
}

export const ELEMENT_INFO: Record<Element, { name: string; color: string; icon: string }> = {
  fisico: { name: 'Físico', color: '#d8d8d8', icon: '⚔️' },
  fogo: { name: 'Fogo', color: '#ff6a2b', icon: '🔥' },
  gelo: { name: 'Gelo', color: '#7fdcff', icon: '❄️' },
  raio: { name: 'Raio', color: '#ffe14a', icon: '⚡' },
  natureza: { name: 'Natureza', color: '#6ee06a', icon: '🌿' },
  sombra: { name: 'Sombra', color: '#b36bff', icon: '🌑' },
  luz: { name: 'Luz', color: '#fff6b0', icon: '✨' },
};

export const STAT_NAMES: Record<StatKey, string> = {
  hp: 'Vida', mp: 'Mana', atk: 'Ataque', def: 'Defesa', mag: 'Magia', res: 'Resistência', spd: 'Velocidade', sor: 'Sorte',
};

export const STATUS_INFO: Record<StatusId, { name: string; icon: string; bad: boolean; desc: string }> = {
  veneno: { name: 'Veneno', icon: '☠️', bad: true, desc: 'Perde 8% da vida por turno' },
  queimadura: { name: 'Queimadura', icon: '🔥', bad: true, desc: 'Perde 6% da vida por turno e −15% de ataque' },
  congelado: { name: 'Congelado', icon: '🧊', bad: true, desc: 'Não age' },
  atordoado: { name: 'Atordoado', icon: '💫', bad: true, desc: 'Não age' },
  sono: { name: 'Sono', icon: '💤', bad: true, desc: 'Não age; acorda ao levar dano' },
  cego: { name: 'Cego', icon: '🙈', bad: true, desc: '50% de chance de errar ataques físicos' },
  maldicao: { name: 'Maldição', icon: '🕯️', bad: true, desc: 'Recebe +30% de dano' },
  atkUp: { name: 'Ataque+', icon: '💪', bad: false, desc: '+30% de ataque' },
  defUp: { name: 'Defesa+', icon: '🛡️', bad: false, desc: '+40% de defesa' },
  magUp: { name: 'Magia+', icon: '🔮', bad: false, desc: '+30% de magia' },
  resUp: { name: 'Resistência+', icon: '🔰', bad: false, desc: '+40% de resistência' },
  spdUp: { name: 'Pressa', icon: '👟', bad: false, desc: '30% de chance de agir duas vezes' },
  evaUp: { name: 'Esquiva+', icon: '💨', bad: false, desc: '+25% de esquiva' },
  critUp: { name: 'Crítico+', icon: '🎯', bad: false, desc: '+25% de chance de crítico' },
  atkDown: { name: 'Ataque−', icon: '🥀', bad: true, desc: '−30% de ataque' },
  defDown: { name: 'Defesa−', icon: '💔', bad: true, desc: '−35% de defesa' },
  magDown: { name: 'Magia−', icon: '🫧', bad: true, desc: '−30% de magia' },
  regen: { name: 'Regeneração', icon: '💚', bad: false, desc: 'Recupera 7% da vida por turno' },
  escudo: { name: 'Escudo', icon: '🔷', bad: false, desc: 'Absorve dano' },
  provocar: { name: 'Provocando', icon: '😤', bad: false, desc: 'Inimigos miram nele' },
  mira: { name: 'Mirando', icon: '🎯', bad: false, desc: 'Próximo ataque causa dano dobrado e é crítico' },
  contra: { name: 'Contra-ataque', icon: '🥊', bad: false, desc: 'Revida quando é atacado' },
};
