// Pontos de Habilidade (PH): custo para aprender e para evoluir cada habilidade, e as versões evoluídas.
import { SKILLS } from './skills';
import { Skill } from './types';

/** Posição na lista da classe → nível mínimo, custo para aprender e custo para evoluir. */
export const TIER_LEVEL = [1, 1, 2, 4, 6, 8, 11];
export const LEARN_COST = [0, 50, 80, 150, 250, 400, 600];
export const EVOLVE_COST = [0, 500, 600, 800, 1000, 1300, 1600];

/** PH que cada herói ganha por monstro derrotado: monstros mais fortes dão mais. */
export function phFor(speciesXp: number, level: number, boss = false): number {
  return Math.round(speciesXp * (1 + 0.25 * (level - 1)) * 1.4 * (boss ? 1.5 : 1));
}

type Patch = Partial<Skill> & { name: string; icon: string; desc: string };
const EVO: Record<string, Patch> = {
  // ---------- Arqueiro ----------
  flecha_fogo: { name: 'Flecha de Erupção', icon: '🌋', desc: 'A flecha explode como um vulcão: lava respinga nos outros inimigos. 70% de chance de queimar.', mp: 9, power: 1.9, splash: 0.4, statuses: [{ id: 'queimadura', chance: 0.7, turns: 3 }] },
  chuva_flechas: { name: 'Tempestade de Flechas', icon: '⛈️', desc: 'Duas ondas de flechas caem sobre todos os inimigos.', mp: 12, power: 0.8, hits: 2 },
  olho_aguia: { name: 'Olho do Falcão Real', icon: '👁️', desc: 'Crítico+, Esquiva+ e Mira (próximo golpe dobrado) por 3 turnos.', mp: 7, selfStatuses: [{ id: 'critUp', turns: 3 }, { id: 'evaUp', turns: 3 }, { id: 'mira', turns: 3 }] },
  flecha_gelo: { name: 'Flecha Glacial', icon: '🧊', desc: 'Um pico de gelo brota do chão. 50% de congelar e estilhaços atingem os outros.', mp: 10, power: 1.9, splash: 0.35, statuses: [{ id: 'congelado', chance: 0.5, turns: 1 }] },
  grito_torcida: { name: 'Hino da Torcida', icon: '🎺', desc: 'Ataque+, Magia+ e Crítico+ em todo o time por 3 turnos.', mp: 13, statuses: [{ id: 'atkUp', turns: 3 }, { id: 'magUp', turns: 3 }, { id: 'critUp', turns: 3 }] },
  flecha_tripla: { name: 'Flecha Prismática', icon: '💎', desc: '5 flechas de fogo, gelo, raio e luz em inimigos aleatórios.', mp: 18, power: 0.95, hits: 5, randomElements: ['fogo', 'gelo', 'raio', 'luz'] },
  // ---------- Sniper ----------
  mirar: { name: 'Mira Telescópica', icon: '🎯', desc: 'Mira e Crítico+ por 3 turnos: o próximo tiro é devastador.', mp: 4, selfStatuses: [{ id: 'mira', turns: 3 }, { id: 'critUp', turns: 3 }] },
  tiro_cabeca: { name: 'Tiro Fatal', icon: '💀', desc: 'Dano altíssimo, +50% de chance de crítico.', mp: 9, power: 2.5, critBonus: 0.5 },
  camuflagem: { name: 'Fantasma da Mata', icon: '👻', desc: 'Esquiva+ e Regeneração por 3 turnos.', mp: 6, selfStatuses: [{ id: 'evaUp', turns: 3 }, { id: 'regen', turns: 3 }] },
  tiro_perfurante: { name: 'Tiro Atravessador', icon: '🔩', desc: 'A bala atravessa todos os inimigos, ignorando a defesa.', mp: 13, power: 1.3, target: 'allEnemies', ignoreDef: true },
  foco_equipe: { name: 'Mente de Atirador', icon: '🎖️', desc: 'Crítico+ e Ataque+ em todo o time por 3 turnos.', mp: 12, statuses: [{ id: 'critUp', turns: 3 }, { id: 'atkUp', turns: 3 }] },
  disparo_final: { name: 'Disparo Supernova', icon: '🌠', desc: 'Um feixe de energia pura. Dano colossal e a explosão atinge os outros.', mp: 26, power: 4.2, critBonus: 0.25, splash: 0.5, element: 'luz' },
  // ---------- Estilinguero ----------
  pedra_venenosa: { name: 'Pedra da Peçonha', icon: '🐍', desc: 'Envenena com certeza por 4 turnos e pode causar Ataque−.', mp: 6, power: 1.1, statuses: [{ id: 'veneno', chance: 1, turns: 4 }, { id: 'atkDown', chance: 0.4, turns: 3 }] },
  ricochete: { name: 'Ricochete Maluco', icon: '🎱', desc: '6 acertos em inimigos aleatórios, 25% de chance de atordoar cada.', mp: 9, power: 0.65, hits: 6, statuses: [{ id: 'atordoado', chance: 0.25, turns: 1 }] },
  bomba_areia: { name: 'Tempestade de Areia', icon: '🌪️', desc: 'Cega todos (90%) e pode causar Defesa−.', mp: 10, power: 0.7, statuses: [{ id: 'cego', chance: 0.9, turns: 3 }, { id: 'defDown', chance: 0.5, turns: 3 }] },
  bolinha_gude: { name: 'Bolinha de Aço', icon: '⚙️', desc: 'Pesada e certeira: 80% de chance de atordoar.', mp: 8, power: 1.5, statuses: [{ id: 'atordoado', chance: 0.8, turns: 1 }] },
  torcida_organizada: { name: 'Charanga do Sertão', icon: '🪗', desc: 'Pressa, Ataque+ e Regeneração em todo o time.', mp: 15, statuses: [{ id: 'spdUp', turns: 3 }, { id: 'atkUp', turns: 3 }, { id: 'regen', turns: 3 }] },
  chuva_pedras: { name: 'Avalanche', icon: '🏔️', desc: '3 acertos em todos os inimigos, com status aleatórios.', mp: 20, power: 0.7, hits: 3 },
  // ---------- Espartano ----------
  provocar: { name: 'Desafio do Hoplita', icon: '🦁', desc: 'Atrai os inimigos, ganha Defesa+ e revida os ataques por 3 turnos.', mp: 6, selfStatuses: [{ id: 'provocar', turns: 3 }, { id: 'defUp', turns: 3 }, { id: 'contra', turns: 3 }] },
  muralha: { name: 'Muralha de Bronze', icon: '🏛️', desc: 'Defesa+, Resistência+ e um escudo em todo o time.', mp: 12, statuses: [{ id: 'defUp', turns: 3 }, { id: 'resUp', turns: 3 }, { id: 'escudo', turns: 3, power: 0.2 }] },
  investida_escudo: { name: 'Aríete de Bronze', icon: '🐏', desc: 'Investida brutal: 60% de chance de atordoar.', mp: 9, power: 1.8, statuses: [{ id: 'atordoado', chance: 0.6, turns: 1 }] },
  folego_ferro: { name: 'Coração de Aço', icon: '🫀', desc: 'Recupera 55% da vida, ganha Regeneração e Defesa+.', mp: 11, healPct: 0.55, selfStatuses: [{ id: 'regen', turns: 3 }, { id: 'defUp', turns: 3 }] },
  falange: { name: 'Falange Imortal', icon: '🏺', desc: 'Avança contra todos com força total e ganha Defesa+.', mp: 16, power: 1.4, selfStatuses: [{ id: 'defUp', turns: 2 }] },
  lanca_lendaria: { name: 'Lança de Esparta', icon: '☀️', desc: 'A lança desce do céu como um raio de sol. Ignora defesa e atinge os outros.', mp: 24, power: 3.3, element: 'luz', splash: 0.5 },
  // ---------- Viking ----------
  furia: { name: 'Fúria Berserker', icon: '👹', desc: 'Ataque+ e Pressa por 3 turnos, Defesa− por 1 turno.', mp: 6, selfStatuses: [{ id: 'atkUp', turns: 3 }, { id: 'spdUp', turns: 3 }, { id: 'defDown', turns: 1 }] },
  golpe_giratorio: { name: 'Ciclone de Aço', icon: '🌀', desc: 'Um furacão de machadadas em todos os inimigos.', mp: 10, power: 1.35 },
  sede_sangue: { name: 'Sede Insaciável', icon: '🩸', desc: 'Golpe enorme que recupera 80% do dano como vida.', mp: 10, power: 1.9, lifesteal: 0.8 },
  grito_guerra: { name: 'Trombeta de Valhalla', icon: '📯', desc: 'Ataque+ e Defesa+ em todo o time por 3 turnos.', mp: 12, statuses: [{ id: 'atkUp', turns: 3 }, { id: 'defUp', turns: 3 }] },
  ira_trovao: { name: 'Martelo dos Trovões', icon: '🔨', desc: 'Raios gigantes em todos. 30% de chance de atordoar.', mp: 17, power: 1.7, statuses: [{ id: 'atordoado', chance: 0.3, turns: 1 }] },
  ragnarok: { name: 'Ragnarök', icon: '🌋', desc: 'O mundo pega fogo: dano colossal em todos. Custa 10% da vida.', mp: 24, power: 2.6, hpCost: 0.1, element: 'fogo' },
  // ---------- Lutador ----------
  combo: { name: 'Combo Infinito', icon: '🥊', desc: '7 golpes seguidos.', mp: 8, hits: 7 },
  postura_contra: { name: 'Postura do Tigre', icon: '🐯', desc: 'Revida tudo, Defesa+ e Ataque+ por 3 turnos.', mp: 7, selfStatuses: [{ id: 'contra', turns: 3 }, { id: 'defUp', turns: 3 }, { id: 'atkUp', turns: 3 }] },
  gancho: { name: 'Gancho Meteoro', icon: '☄️', desc: 'Manda o alvo pro alto: 60% de chance de atordoar.', mp: 9, power: 2.0, statuses: [{ id: 'atordoado', chance: 0.6, turns: 1 }] },
  chave_braco: { name: 'Finalização', icon: '🤼', desc: 'Ataque− e Defesa− por 4 turnos e 30% de atordoar.', mp: 10, power: 1.5, statuses: [{ id: 'atkDown', turns: 4 }, { id: 'defDown', turns: 4 }, { id: 'atordoado', chance: 0.3, turns: 1 }] },
  cotoveladas: { name: 'Tempestade de Cotoveladas', icon: '💥', desc: '10 golpes seguidos.', mp: 16, hits: 10 },
  nocaute: { name: 'Nocaute Técnico', icon: '👑', desc: 'O golpe do campeão: dano enorme e 85% de atordoar.', mp: 24, power: 3.6, statuses: [{ id: 'atordoado', chance: 0.85, turns: 1 }] },
  // ---------- Enfermeira ----------
  curativo: { name: 'Curativo Avançado', icon: '💖', desc: 'Cura muito um aliado e remove status negativos.', mp: 6, power: 2.2, cleanse: true },
  primeiros_socorros: { name: 'Equipe de Resgate', icon: '🚑', desc: 'Cura bem todo o time e dá Regeneração.', mp: 11, power: 1.2, statuses: [{ id: 'regen', turns: 3 }] },
  injecao_animo: { name: 'Injeção de Adrenalina', icon: '⚡', desc: 'Remove status, cura e dá Pressa e Ataque+.', mp: 7, power: 1.0, statuses: [{ id: 'spdUp', turns: 3 }, { id: 'atkUp', turns: 3 }] },
  desfibrilador: { name: 'Ressuscitação', icon: '💓', desc: 'Revive um aliado com a vida cheia.', mp: 16, revive: 1.0 },
  vacina: { name: 'Imunidade Total', icon: '🧬', desc: 'Resistência+, Defesa+ e Regeneração em todos por 4 turnos.', mp: 14, statuses: [{ id: 'resUp', turns: 4 }, { id: 'defUp', turns: 4 }, { id: 'regen', turns: 4 }] },
  plantao_milagroso: { name: 'Milagre do Plantão', icon: '👼', desc: 'Cura enorme em todos, remove status e dá Regeneração.', mp: 26, power: 2.4, statuses: [{ id: 'regen', turns: 3 }] },
  // ---------- Maga ----------
  bola_fogo: { name: 'Sopro do Dragão', icon: '🐉', desc: 'Um jato de fogo de dragão. 60% de queimar e as chamas atingem os outros.', mp: 8, power: 2.0, splash: 0.4, statuses: [{ id: 'queimadura', chance: 0.6, turns: 3 }] },
  nevasca: { name: 'Era do Gelo', icon: '🏔️', desc: 'Cristais gigantes em todos. 40% de congelar.', mp: 13, power: 1.35, statuses: [{ id: 'congelado', chance: 0.4, turns: 1 }] },
  brilho_curativo: { name: 'Luz Restauradora', icon: '🌟', desc: 'Cura bem um aliado e dá Regeneração.', mp: 7, power: 1.5, statuses: [{ id: 'regen', turns: 3 }] },
  relampago: { name: 'Julgamento do Céu', icon: '⛈️', desc: 'Vários raios no alvo, que se espalham. 35% de atordoar.', mp: 12, power: 2.5, splash: 0.35, statuses: [{ id: 'atordoado', chance: 0.35, turns: 1 }] },
  meteoro: { name: 'Chuva de Meteoros', icon: '🌠', desc: 'Dois impactos de meteoro em todos. 40% de queimar.', mp: 21, power: 1.4, hits: 2, statuses: [{ id: 'queimadura', chance: 0.4, turns: 3 }] },
  tempestade_elemental: { name: 'Cataclismo', icon: '🌌', desc: '6 explosões de todos os elementos.', mp: 30, power: 1.05, hits: 6, randomElements: ['fogo', 'gelo', 'raio', 'luz', 'sombra', 'natureza'] },
  // ---------- Bruxa ----------
  maldicao: { name: 'Maldição Eterna', icon: '💀', desc: 'O alvo recebe +30% de dano por 6 turnos e fica com Defesa−.', mp: 6, power: 0.8, statuses: [{ id: 'maldicao', chance: 1, turns: 6 }, { id: 'defDown', turns: 4 }] },
  drenar_vida: { name: 'Banquete Vampírico', icon: '🧛', desc: 'Rouba 120% do dano como vida.', mp: 9, power: 1.7, lifesteal: 1.2 },
  praga: { name: 'Peste Negra', icon: '☠️', desc: 'Sombra em todos: 95% de veneno e 40% de maldição.', mp: 13, power: 0.9, statuses: [{ id: 'veneno', chance: 0.95, turns: 4 }, { id: 'maldicao', chance: 0.4, turns: 3 }] },
  feitico_sono: { name: 'Sono Eterno', icon: '🌙', desc: 'Faz todos os inimigos dormirem (70%).', mp: 12, target: 'allEnemies', power: 0.35, statuses: [{ id: 'sono', chance: 0.7, turns: 3 }] },
  caldeirao: { name: 'Caldeirão Ancestral', icon: '⚗️', desc: 'Cura, Regeneração e Magia+ em todo o time.', mp: 15, power: 1.0, statuses: [{ id: 'regen', turns: 3 }, { id: 'magUp', turns: 3 }] },
  ruina: { name: 'Apocalipse Sombrio', icon: '🕳️', desc: 'Um buraco negro: +45% de dano por status no alvo.', mp: 25, power: 2.6, bonusPerStatus: 0.45 },
};

export const evoId = (id: string) => id + '_evo';
export function hasEvolution(id: string) { return !!EVO[id]; }

// registra as versões evoluídas na tabela de habilidades
for (const [base, patch] of Object.entries(EVO)) {
  const b = SKILLS[base];
  if (!b) throw new Error('Evolução sem base: ' + base);
  SKILLS[evoId(base)] = { ...b, ...patch, id: evoId(base), evoOf: base };
}
