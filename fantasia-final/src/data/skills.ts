import { Skill } from './types';

const S: Skill[] = [
  // ---------- Comuns ----------
  { id: 'defender', name: 'Defender', desc: 'Defende-se: Defesa+ e Resistência+ por 1 turno e recupera 5% de mana.', mp: 0, target: 'self', kind: 'support', selfStatuses: [{ id: 'defUp', turns: 1 }, { id: 'resUp', turns: 1 }], anim: 'buff', icon: '🛡️' },

  // ---------- NEYMUR: Arqueiro ----------
  { id: 'flecha', name: 'Flecha', desc: 'Dispara uma flecha.', mp: 0, target: 'enemy', kind: 'phys', power: 1.0, anim: 'projectile', icon: '🏹' },
  { id: 'flecha_fogo', name: 'Flecha Flamejante', desc: 'Flecha de fogo. 35% de chance de queimar.', mp: 5, target: 'enemy', kind: 'phys', power: 1.25, element: 'fogo', statuses: [{ id: 'queimadura', chance: 0.35, turns: 3 }], anim: 'projectile', icon: '🔥' },
  { id: 'chuva_flechas', name: 'Chuva de Flechas', desc: 'Atinge todos os inimigos.', mp: 8, target: 'allEnemies', kind: 'phys', power: 0.75, anim: 'multi', icon: '🌧️' },
  { id: 'olho_aguia', name: 'Olho de Águia', desc: 'Crítico+ e Esquiva+ em si mesmo por 3 turnos.', mp: 5, target: 'self', kind: 'support', selfStatuses: [{ id: 'critUp', turns: 3 }, { id: 'evaUp', turns: 3 }], anim: 'buff', icon: '🦅' },
  { id: 'flecha_gelo', name: 'Flecha Congelante', desc: 'Flecha de gelo. 25% de chance de congelar.', mp: 7, target: 'enemy', kind: 'phys', power: 1.3, element: 'gelo', statuses: [{ id: 'congelado', chance: 0.25, turns: 1 }], anim: 'projectile', icon: '❄️' },
  { id: 'grito_torcida', name: 'Grito de Torcida', desc: 'Anima o time: Ataque+ e Magia+ em todos por 3 turnos.', mp: 10, target: 'allAllies', kind: 'support', statuses: [{ id: 'atkUp', turns: 3 }, { id: 'magUp', turns: 3 }], anim: 'buff', icon: '📣' },
  { id: 'flecha_tripla', name: 'Flecha Tripla Elemental', desc: '3 flechas de fogo, gelo e raio em inimigos aleatórios.', mp: 14, target: 'randomEnemies', kind: 'phys', power: 0.85, hits: 3, randomElements: ['fogo', 'gelo', 'raio'], anim: 'projectile', icon: '🌈' },

  // ---------- NEYMUR: Sniper ----------
  { id: 'tiro', name: 'Tiro', desc: 'Um disparo preciso.', mp: 0, target: 'enemy', kind: 'phys', power: 1.1, critBonus: 0.1, anim: 'projectile', icon: '🎯' },
  { id: 'mirar', name: 'Mirar', desc: 'Concentra-se: o próximo ataque causa dano dobrado e é crítico.', mp: 3, target: 'self', kind: 'support', selfStatuses: [{ id: 'mira', turns: 3 }], anim: 'buff', icon: '🔭' },
  { id: 'tiro_cabeca', name: 'Tiro na Cabeça', desc: 'Dano alto, +30% de chance de crítico.', mp: 6, target: 'enemy', kind: 'phys', power: 1.7, critBonus: 0.3, anim: 'projectile', icon: '💥' },
  { id: 'camuflagem', name: 'Camuflagem', desc: 'Esquiva+ por 3 turnos.', mp: 5, target: 'self', kind: 'support', selfStatuses: [{ id: 'evaUp', turns: 3 }], anim: 'buff', icon: '🌿' },
  { id: 'tiro_perfurante', name: 'Tiro Perfurante', desc: 'Ignora a defesa do alvo.', mp: 9, target: 'enemy', kind: 'phys', power: 1.5, ignoreDef: true, anim: 'projectile', icon: '📌' },
  { id: 'foco_equipe', name: 'Foco da Equipe', desc: 'Crítico+ em todos por 3 turnos.', mp: 10, target: 'allAllies', kind: 'support', statuses: [{ id: 'critUp', turns: 3 }], anim: 'buff', icon: '🧠' },
  { id: 'disparo_final', name: 'Disparo Final', desc: 'Dano devastador em um alvo.', mp: 20, target: 'enemy', kind: 'phys', power: 3.0, critBonus: 0.15, anim: 'projectile', icon: '☄️' },

  // ---------- NEYMUR: Estilinguero ----------
  { id: 'pedrada', name: 'Pedrada', desc: 'Pedrinha rápida. 10% de chance de atordoar.', mp: 0, target: 'enemy', kind: 'phys', power: 0.85, statuses: [{ id: 'atordoado', chance: 0.1, turns: 1 }], anim: 'projectile', icon: '🪨' },
  { id: 'pedra_venenosa', name: 'Pedra Venenosa', desc: '75% de chance de envenenar.', mp: 4, target: 'enemy', kind: 'phys', power: 0.75, element: 'natureza', statuses: [{ id: 'veneno', chance: 0.75, turns: 3 }], anim: 'projectile', icon: '🟢' },
  { id: 'ricochete', name: 'Ricochete', desc: '3 acertos em inimigos aleatórios, 20% de chance de atordoar cada.', mp: 6, target: 'randomEnemies', kind: 'phys', power: 0.6, hits: 3, statuses: [{ id: 'atordoado', chance: 0.2, turns: 1 }], anim: 'projectile', icon: '↩️' },
  { id: 'bomba_areia', name: 'Bomba de Areia', desc: 'Cega todos os inimigos (60%).', mp: 7, target: 'allEnemies', kind: 'phys', power: 0.4, element: 'natureza', statuses: [{ id: 'cego', chance: 0.6, turns: 3 }], anim: 'multi', icon: '🏜️' },
  { id: 'bolinha_gude', name: 'Bolinha de Gude', desc: '55% de chance de atordoar.', mp: 6, target: 'enemy', kind: 'phys', power: 0.9, statuses: [{ id: 'atordoado', chance: 0.55, turns: 1 }], anim: 'projectile', icon: '🔵' },
  { id: 'torcida_organizada', name: 'Torcida Organizada', desc: 'Pressa e Ataque+ em todos por 3 turnos.', mp: 12, target: 'allAllies', kind: 'support', statuses: [{ id: 'spdUp', turns: 3 }, { id: 'atkUp', turns: 3 }], anim: 'buff', icon: '🥁' },
  { id: 'chuva_pedras', name: 'Chuva de Pedras', desc: '2 acertos em todos os inimigos, com status aleatórios.', mp: 15, target: 'allEnemies', kind: 'phys', power: 0.6, hits: 2, statuses: [{ id: 'atordoado', chance: 0.15, turns: 1 }, { id: 'veneno', chance: 0.25, turns: 3 }, { id: 'cego', chance: 0.25, turns: 2 }], anim: 'multi', icon: '🌋' },

  // ---------- LETRON: Espartano ----------
  { id: 'lanca', name: 'Lança', desc: 'Estocada de lança.', mp: 0, target: 'enemy', kind: 'phys', power: 1.0, anim: 'melee', icon: '🔱' },
  { id: 'provocar', name: 'Provocar', desc: 'Atrai os inimigos por 3 turnos e ganha Defesa+.', mp: 4, target: 'self', kind: 'support', selfStatuses: [{ id: 'provocar', turns: 3 }, { id: 'defUp', turns: 3 }], anim: 'buff', icon: '😤' },
  { id: 'muralha', name: 'Muralha de Escudos', desc: 'Defesa+ e Resistência+ em todos por 3 turnos.', mp: 8, target: 'allAllies', kind: 'support', statuses: [{ id: 'defUp', turns: 3 }, { id: 'resUp', turns: 3 }], anim: 'buff', icon: '🧱' },
  { id: 'investida_escudo', name: 'Investida de Escudo', desc: '35% de chance de atordoar.', mp: 6, target: 'enemy', kind: 'phys', power: 1.15, statuses: [{ id: 'atordoado', chance: 0.35, turns: 1 }], anim: 'melee', icon: '🛡️' },
  { id: 'folego_ferro', name: 'Fôlego de Ferro', desc: 'Recupera 30% da vida e ganha Regeneração.', mp: 8, target: 'self', kind: 'heal', healPct: 0.3, selfStatuses: [{ id: 'regen', turns: 3 }], anim: 'heal', icon: '❤️‍🔥' },
  { id: 'falange', name: 'Falange', desc: 'Avança contra todos os inimigos.', mp: 12, target: 'allEnemies', kind: 'phys', power: 0.95, anim: 'multi', icon: '⚔️' },
  { id: 'lanca_lendaria', name: 'Lança Lendária', desc: 'Golpe heroico que ignora defesa.', mp: 18, target: 'enemy', kind: 'phys', power: 2.3, ignoreDef: true, anim: 'melee', icon: '🌟' },

  // ---------- LETRON: Viking ----------
  { id: 'machadada', name: 'Machadada', desc: 'Golpe pesado de machado.', mp: 0, target: 'enemy', kind: 'phys', power: 1.15, anim: 'melee', icon: '🪓' },
  { id: 'furia', name: 'Fúria', desc: 'Ataque+ por 3 turnos, mas Defesa− por 2 turnos.', mp: 4, target: 'self', kind: 'support', selfStatuses: [{ id: 'atkUp', turns: 3 }, { id: 'defDown', turns: 2 }], anim: 'buff', icon: '😡' },
  { id: 'golpe_giratorio', name: 'Golpe Giratório', desc: 'Atinge todos os inimigos.', mp: 7, target: 'allEnemies', kind: 'phys', power: 0.9, anim: 'multi', icon: '🌀' },
  { id: 'sede_sangue', name: 'Sede de Batalha', desc: 'Recupera 50% do dano causado.', mp: 7, target: 'enemy', kind: 'phys', power: 1.3, lifesteal: 0.5, anim: 'melee', icon: '🩸' },
  { id: 'grito_guerra', name: 'Grito de Guerra', desc: 'Ataque+ em todos por 3 turnos.', mp: 9, target: 'allAllies', kind: 'support', statuses: [{ id: 'atkUp', turns: 3 }], anim: 'buff', icon: '📯' },
  { id: 'ira_trovao', name: 'Ira do Trovão', desc: 'Raios em todos os inimigos.', mp: 13, target: 'allEnemies', kind: 'phys', power: 1.2, element: 'raio', anim: 'multi', icon: '⚡' },
  { id: 'ragnarok', name: 'Fim dos Tempos', desc: 'Dano enorme em todos. Custa 15% da própria vida.', mp: 18, target: 'allEnemies', kind: 'phys', power: 1.8, hpCost: 0.15, anim: 'multi', icon: '☄️' },

  // ---------- LETRON: Lutador ----------
  { id: 'soco', name: 'Soco Duplo', desc: '2 socos rápidos.', mp: 0, target: 'enemy', kind: 'phys', power: 0.55, hits: 2, anim: 'melee', icon: '👊' },
  { id: 'combo', name: 'Combo', desc: '4 golpes seguidos.', mp: 5, target: 'enemy', kind: 'phys', power: 0.42, hits: 4, anim: 'melee', icon: '🥊' },
  { id: 'postura_contra', name: 'Postura de Contra', desc: 'Revida todo ataque recebido por 3 turnos.', mp: 5, target: 'self', kind: 'support', selfStatuses: [{ id: 'contra', turns: 3 }, { id: 'defUp', turns: 1 }], anim: 'buff', icon: '🧘' },
  { id: 'gancho', name: 'Gancho', desc: '35% de chance de atordoar.', mp: 6, target: 'enemy', kind: 'phys', power: 1.3, statuses: [{ id: 'atordoado', chance: 0.35, turns: 1 }], anim: 'melee', icon: '🤜' },
  { id: 'chave_braco', name: 'Chave de Braço', desc: 'Causa Ataque− e Defesa− no alvo.', mp: 7, target: 'enemy', kind: 'phys', power: 1.0, statuses: [{ id: 'atkDown', turns: 3 }, { id: 'defDown', turns: 3 }], anim: 'melee', icon: '🤼' },
  { id: 'cotoveladas', name: 'Chuva de Cotoveladas', desc: '6 golpes seguidos.', mp: 12, target: 'enemy', kind: 'phys', power: 0.42, hits: 6, anim: 'melee', icon: '💢' },
  { id: 'nocaute', name: 'Nocaute', desc: 'Golpe final. 50% de chance de atordoar.', mp: 18, target: 'enemy', kind: 'phys', power: 2.5, statuses: [{ id: 'atordoado', chance: 0.5, turns: 1 }], anim: 'melee', icon: '🏆' },

  // ---------- BYLE: Enfermeira ----------
  { id: 'prancheta', name: 'Pranchetada', desc: 'Uma pancada com a prancheta.', mp: 0, target: 'enemy', kind: 'phys', power: 0.85, anim: 'melee', icon: '📋' },
  { id: 'curativo', name: 'Curativo', desc: 'Cura bem um aliado.', mp: 4, target: 'ally', kind: 'heal', power: 1.3, anim: 'heal', icon: '🩹' },
  { id: 'primeiros_socorros', name: 'Primeiros Socorros', desc: 'Cura todo o time.', mp: 8, target: 'allAllies', kind: 'heal', power: 0.75, anim: 'heal', icon: '🧰' },
  { id: 'injecao_animo', name: 'Injeção de Ânimo', desc: 'Remove status negativos e cura um pouco.', mp: 5, target: 'ally', kind: 'heal', power: 0.6, cleanse: true, anim: 'heal', icon: '💉' },
  { id: 'desfibrilador', name: 'Desfibrilador', desc: 'Revive um aliado com 50% da vida.', mp: 12, target: 'deadAlly', kind: 'heal', revive: 0.5, anim: 'heal', icon: '⚡' },
  { id: 'vacina', name: 'Vacina', desc: 'Resistência+ e Regeneração em todos.', mp: 11, target: 'allAllies', kind: 'support', statuses: [{ id: 'resUp', turns: 3 }, { id: 'regen', turns: 3 }], anim: 'buff', icon: '🧪' },
  { id: 'plantao_milagroso', name: 'Plantão Milagroso', desc: 'Cura muito todo o time e remove status.', mp: 20, target: 'allAllies', kind: 'heal', power: 1.6, cleanse: true, anim: 'heal', icon: '🏥' },

  // ---------- BYLE: Maga ----------
  { id: 'cajado', name: 'Cajadada', desc: 'Pancada com o cajado.', mp: 0, target: 'enemy', kind: 'phys', power: 0.85, anim: 'melee', icon: '🪄' },
  { id: 'bola_fogo', name: 'Bola de Fogo', desc: 'Magia de fogo. 30% de chance de queimar.', mp: 5, target: 'enemy', kind: 'mag', power: 1.4, element: 'fogo', statuses: [{ id: 'queimadura', chance: 0.3, turns: 3 }], anim: 'magic', icon: '🔥' },
  { id: 'nevasca', name: 'Nevasca', desc: 'Gelo em todos. 20% de chance de congelar.', mp: 9, target: 'allEnemies', kind: 'mag', power: 0.95, element: 'gelo', statuses: [{ id: 'congelado', chance: 0.2, turns: 1 }], anim: 'magic', icon: '❄️' },
  { id: 'brilho_curativo', name: 'Brilho Curativo', desc: 'Cura leve em um aliado.', mp: 5, target: 'ally', kind: 'heal', power: 0.8, anim: 'heal', icon: '✨' },
  { id: 'relampago', name: 'Relâmpago', desc: 'Raio poderoso em um alvo.', mp: 8, target: 'enemy', kind: 'mag', power: 1.75, element: 'raio', anim: 'magic', icon: '⚡' },
  { id: 'meteoro', name: 'Meteoro', desc: 'Fogo massivo em todos.', mp: 15, target: 'allEnemies', kind: 'mag', power: 1.5, element: 'fogo', anim: 'magic', icon: '☄️' },
  { id: 'tempestade_elemental', name: 'Tempestade Elemental', desc: '4 explosões de elementos aleatórios.', mp: 22, target: 'randomEnemies', kind: 'mag', power: 1.0, hits: 4, randomElements: ['fogo', 'gelo', 'raio', 'luz'], anim: 'magic', icon: '🌪️' },

  // ---------- BYLE: Bruxa ----------
  { id: 'vassourada', name: 'Vassourada', desc: 'Pancada com a vassoura.', mp: 0, target: 'enemy', kind: 'phys', power: 0.85, anim: 'melee', icon: '🧹' },
  { id: 'maldicao', name: 'Maldição', desc: 'O alvo recebe +30% de dano por 4 turnos.', mp: 4, target: 'enemy', kind: 'mag', power: 0.5, element: 'sombra', statuses: [{ id: 'maldicao', chance: 0.9, turns: 4 }], anim: 'magic', icon: '🕯️' },
  { id: 'drenar_vida', name: 'Drenar Vida', desc: 'Rouba 100% do dano como vida.', mp: 6, target: 'enemy', kind: 'mag', power: 1.15, element: 'sombra', lifesteal: 1.0, anim: 'magic', icon: '🦇' },
  { id: 'praga', name: 'Praga', desc: 'Sombra em todos, 70% de chance de envenenar.', mp: 9, target: 'allEnemies', kind: 'mag', power: 0.6, element: 'sombra', statuses: [{ id: 'veneno', chance: 0.7, turns: 3 }], anim: 'magic', icon: '🦠' },
  { id: 'feitico_sono', name: 'Feitiço do Sono', desc: '65% de chance de fazer o alvo dormir.', mp: 7, target: 'enemy', kind: 'mag', power: 0.3, statuses: [{ id: 'sono', chance: 0.65, turns: 3 }], anim: 'magic', icon: '💤' },
  { id: 'caldeirao', name: 'Caldeirão Borbulhante', desc: 'Cura leve e Regeneração em todos.', mp: 11, target: 'allAllies', kind: 'heal', power: 0.5, statuses: [{ id: 'regen', turns: 3 }], anim: 'heal', icon: '🫕' },
  { id: 'ruina', name: 'Ruína', desc: 'Sombra devastadora, +35% de dano por status no alvo.', mp: 18, target: 'enemy', kind: 'mag', power: 1.9, element: 'sombra', bonusPerStatus: 0.35, anim: 'magic', icon: '🌑' },

  // ---------- Mascotes ----------
  { id: 'ronronar', name: 'Ronronar', desc: 'Cura 15% da vida de todo o time.', mp: 0, target: 'allAllies', kind: 'heal', healPct: 0.15, anim: 'heal', icon: '😺' },
  { id: 'escudo_fofo', name: 'Escudo Fofo', desc: 'Dá um escudo de pelos a um aliado.', mp: 0, target: 'ally', kind: 'support', statuses: [{ id: 'escudo', turns: 3, power: 0.25 }], anim: 'buff', icon: '🧶' },
  { id: 'farejar', name: 'Farejar', desc: 'Revela as fraquezas do alvo e causa Defesa−.', mp: 0, target: 'enemy', kind: 'support', analyze: true, statuses: [{ id: 'defDown', turns: 3 }], anim: 'buff', icon: '👃' },
  { id: 'fugir', name: 'Fugir', desc: 'Foge da batalha (não funciona contra chefes).', mp: 0, target: 'self', kind: 'support', flee: true, anim: 'buff', icon: '🏃' },
  { id: 'luz_magica', name: 'Luz Mágica', desc: 'Recupera 30% da mana de um aliado.', mp: 0, target: 'ally', kind: 'support', mpRestore: 0.3, anim: 'heal', icon: '💡' },
  { id: 'brilho_cegante', name: 'Brilho Cegante', desc: 'Cega todos os inimigos (45%).', mp: 0, target: 'allEnemies', kind: 'support', statuses: [{ id: 'cego', chance: 0.45, turns: 2 }], anim: 'buff', icon: '🌟' },
  { id: 'bencao', name: 'Bênção do Vagalume', desc: 'Magia+ em todos por 3 turnos.', mp: 0, target: 'allAllies', kind: 'support', statuses: [{ id: 'magUp', turns: 3 }], anim: 'buff', icon: '🕯️' },
  { id: 'noz_energetica', name: 'Noz Energética', desc: 'Cura 25% e dá Ataque+ a um aliado.', mp: 0, target: 'ally', kind: 'heal', healPct: 0.25, statuses: [{ id: 'atkUp', turns: 3 }], anim: 'heal', icon: '🌰' },
  { id: 'roubar', name: 'Roubar', desc: 'Tenta roubar um item do inimigo.', mp: 0, target: 'enemy', kind: 'support', steal: true, anim: 'buff', icon: '🫳' },
  { id: 'distrair', name: 'Distrair', desc: 'Causa Ataque− em todos os inimigos.', mp: 0, target: 'allEnemies', kind: 'support', statuses: [{ id: 'atkDown', chance: 0.8, turns: 2 }], anim: 'buff', icon: '🤪' },

  // ---------- Monstros ----------
  { id: 'm_pancada', name: 'Pancada', desc: '', mp: 0, target: 'enemy', kind: 'phys', power: 1.0, anim: 'melee' },
  { id: 'm_pulo', name: 'Pulo Gosmento', desc: '', mp: 0, target: 'enemy', kind: 'phys', power: 1.1, anim: 'melee' },
  { id: 'm_gosma', name: 'Gosma Ácida', desc: '', mp: 0, target: 'enemy', kind: 'mag', power: 0.9, element: 'natureza', statuses: [{ id: 'veneno', chance: 0.35, turns: 3 }], anim: 'projectile' },
  { id: 'm_gosma_gelo', name: 'Gosma Gelada', desc: '', mp: 0, target: 'enemy', kind: 'mag', power: 1.0, element: 'gelo', statuses: [{ id: 'congelado', chance: 0.15, turns: 1 }], anim: 'projectile' },
  { id: 'm_espinhos', name: 'Chuva de Espinhos', desc: '', mp: 0, target: 'allEnemies', kind: 'phys', power: 0.6, element: 'natureza', anim: 'multi' },
  { id: 'm_chicote', name: 'Chicote de Galho', desc: '', mp: 0, target: 'enemy', kind: 'phys', power: 1.25, anim: 'melee' },
  { id: 'm_folhas', name: 'Folhas Curativas', desc: '', mp: 0, target: 'self', kind: 'heal', healPct: 0.2, anim: 'heal' },
  { id: 'm_esporos', name: 'Esporos do Sono', desc: '', mp: 0, target: 'allEnemies', kind: 'mag', power: 0.3, element: 'natureza', statuses: [{ id: 'sono', chance: 0.3, turns: 2 }], anim: 'multi' },
  { id: 'm_esporos_toxicos', name: 'Esporos Tóxicos', desc: '', mp: 0, target: 'allEnemies', kind: 'mag', power: 0.45, element: 'natureza', statuses: [{ id: 'veneno', chance: 0.45, turns: 3 }], anim: 'multi' },
  { id: 'm_mordida', name: 'Mordida', desc: '', mp: 0, target: 'enemy', kind: 'phys', power: 1.2, anim: 'melee' },
  { id: 'm_uivo', name: 'Uivo', desc: '', mp: 0, target: 'self', kind: 'support', selfStatuses: [{ id: 'atkUp', turns: 3 }], anim: 'buff' },
  { id: 'm_mordida_sombria', name: 'Mordida Sombria', desc: '', mp: 0, target: 'enemy', kind: 'phys', power: 1.35, element: 'sombra', lifesteal: 0.4, anim: 'melee' },
  { id: 'm_rasante', name: 'Rasante', desc: '', mp: 0, target: 'enemy', kind: 'phys', power: 0.95, anim: 'melee' },
  { id: 'm_grito_sonico', name: 'Grito Sônico', desc: '', mp: 0, target: 'allEnemies', kind: 'mag', power: 0.5, statuses: [{ id: 'atordoado', chance: 0.12, turns: 1 }], anim: 'multi' },
  { id: 'm_ferroada', name: 'Ferroada', desc: '', mp: 0, target: 'enemy', kind: 'phys', power: 1.0, statuses: [{ id: 'veneno', chance: 0.4, turns: 3 }], anim: 'melee' },
  { id: 'm_enxame', name: 'Enxame', desc: '', mp: 0, target: 'allEnemies', kind: 'phys', power: 0.55, anim: 'multi' },
  { id: 'm_engolir', name: 'Abocanhar', desc: '', mp: 0, target: 'enemy', kind: 'phys', power: 1.4, anim: 'melee' },
  { id: 'm_polen', name: 'Pólen Confuso', desc: '', mp: 0, target: 'allEnemies', kind: 'mag', power: 0.35, element: 'natureza', statuses: [{ id: 'cego', chance: 0.4, turns: 2 }], anim: 'multi' },
  { id: 'm_pedregulho', name: 'Pedregulho', desc: '', mp: 0, target: 'enemy', kind: 'phys', power: 1.3, element: 'fisico', anim: 'projectile' },
  { id: 'm_endurecer', name: 'Endurecer', desc: '', mp: 0, target: 'self', kind: 'support', selfStatuses: [{ id: 'defUp', turns: 3 }], anim: 'buff' },
  { id: 'm_terremoto', name: 'Tremor', desc: '', mp: 0, target: 'allEnemies', kind: 'phys', power: 0.75, statuses: [{ id: 'atordoado', chance: 0.15, turns: 1 }], anim: 'multi' },
  { id: 'm_raizes', name: 'Raízes Sombrias', desc: '', mp: 0, target: 'allEnemies', kind: 'mag', power: 0.8, element: 'sombra', statuses: [{ id: 'atkDown', chance: 0.4, turns: 2 }], anim: 'multi' },
  { id: 'm_semente', name: 'Semente Sombria', desc: '', mp: 0, target: 'enemy', kind: 'mag', power: 1.2, element: 'sombra', statuses: [{ id: 'maldicao', chance: 0.6, turns: 3 }, { id: 'veneno', chance: 0.5, turns: 3 }], anim: 'projectile' },
  { id: 'm_galhada', name: 'Galhada Colossal', desc: '', mp: 0, target: 'enemy', kind: 'phys', power: 1.7, anim: 'melee' },
  { id: 'm_seiva', name: 'Seiva Corrompida', desc: '', mp: 0, target: 'self', kind: 'heal', healPct: 0.12, selfStatuses: [{ id: 'regen', turns: 2 }], anim: 'heal' },
];

export const SKILLS: Record<string, Skill> = Object.fromEntries(S.map((s) => [s.id, s]));
export function skill(id: string): Skill {
  const s = SKILLS[id];
  if (!s) throw new Error('Skill desconhecida: ' + id);
  return s;
}
