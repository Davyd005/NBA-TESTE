import { ClassId, Element, Stats, StatusId } from './types';

export type Rarity = 'comum' | 'raro' | 'epico' | 'lendario';
export const RARITY: Record<Rarity, { name: string; color: string; mult: number }> = {
  comum: { name: 'Comum', color: '#cfd6e0', mult: 1 },
  raro: { name: 'Raro', color: '#4fa3ff', mult: 1.6 },
  epico: { name: 'Épico', color: '#c07bff', mult: 2.4 },
  lendario: { name: 'Lendário', color: '#ffb02e', mult: 3.5 },
};

export type Slot = 'hat' | 'armor' | 'weapon' | 'acc' | 'brooch';
export const SLOT_NAMES: Record<Slot, string> = { hat: 'Chapéu', armor: 'Roupa', weapon: 'Arma', acc: 'Acessório', brooch: 'Broche' };
export const SLOT_ICONS: Record<Slot, string> = { hat: '🎩', armor: '👕', weapon: '⚔️', acc: '💍', brooch: '📌' };

export interface GearDef {
  id: string;
  name: string;
  slot: Slot;
  rarity: Rarity;
  classes?: ClassId[];
  stats: Partial<Stats>;
  pct?: Partial<Stats>;
  resist?: Partial<Record<Element, number>>;
  immune?: StatusId[];
  element?: Element;
  lifesteal?: number;
  price: number;
  desc?: string;
  hatStyle?: string;
  colors?: { main: string; accent: string };
  armorStyle?: 'couro' | 'tunica' | 'placas' | 'manto' | 'moletom';
}

export interface ConsumableDef {
  id: string;
  name: string;
  kind: 'consumable';
  icon: string;
  desc: string;
  price: number;
  target: 'ally' | 'allAllies' | 'deadAlly' | 'allEnemies';
  heal?: number;
  healPct?: number;
  mp?: number;
  cleanse?: boolean;
  revive?: number;
  status?: StatusId;
  damage?: number;
  element?: Element;
}

export interface MaterialDef { id: string; name: string; kind: 'material'; icon: string; desc: string; price: number }

export const CONSUMABLES: Record<string, ConsumableDef> = {
  pao_queijo: { id: 'pao_queijo', name: 'Pão de Queijo', kind: 'consumable', icon: '🧀', desc: 'Cura 60 de vida e dá Regeneração.', price: 20, target: 'ally', heal: 60, status: 'regen' },
  coxinha: { id: 'coxinha', name: 'Coxinha', kind: 'consumable', icon: '🍗', desc: 'Cura 160 de vida.', price: 50, target: 'ally', heal: 160 },
  brigadeiro: { id: 'brigadeiro', name: 'Brigadeiro', kind: 'consumable', icon: '🍫', desc: 'Recupera 25 de mana.', price: 40, target: 'ally', mp: 25 },
  guarana: { id: 'guarana', name: 'Guaraná', kind: 'consumable', icon: '🥤', desc: 'Recupera 15 de mana e dá Pressa.', price: 60, target: 'ally', mp: 15, status: 'spdUp' },
  acai: { id: 'acai', name: 'Tigela de Açaí', kind: 'consumable', icon: '🫐', desc: 'Cura 40% da vida de todo o time.', price: 120, target: 'allAllies', healPct: 0.4 },
  cha_camomila: { id: 'cha_camomila', name: 'Chá de Camomila', kind: 'consumable', icon: '🍵', desc: 'Remove todos os status negativos.', price: 30, target: 'ally', cleanse: true },
  travesseiro: { id: 'travesseiro', name: 'Travesseiro de Pena', kind: 'consumable', icon: '🪶', desc: 'Revive um aliado com 40% da vida.', price: 150, target: 'deadAlly', revive: 0.4 },
  bombinha: { id: 'bombinha', name: 'Bombinha de Festa Junina', kind: 'consumable', icon: '🧨', desc: 'Causa 70 de dano de fogo em todos os inimigos.', price: 45, target: 'allEnemies', damage: 70, element: 'fogo' },
};

export const MATERIALS: Record<string, MaterialDef> = {
  fragmento: { id: 'fragmento', name: 'Fragmento de Sonho', kind: 'material', icon: '💠', desc: 'Usado na Bancada de Forja para melhorar itens.', price: 15 },
  gosma: { id: 'gosma', name: 'Gosma Verde', kind: 'material', icon: '🟢', desc: 'Pegajosa. Vende bem.', price: 6 },
  gosma_gelada: { id: 'gosma_gelada', name: 'Gosma Gelada', kind: 'material', icon: '🔵', desc: 'Fria ao toque.', price: 8 },
  galho: { id: 'galho', name: 'Galho Torto', kind: 'material', icon: '🪵', desc: 'De um arbusto corrompido.', price: 6 },
  esporo: { id: 'esporo', name: 'Esporo', kind: 'material', icon: '🍄', desc: 'Dá sono só de olhar.', price: 7 },
  pelo_sombrio: { id: 'pelo_sombrio', name: 'Pelo Sombrio', kind: 'material', icon: '🐺', desc: 'Macio e escuro.', price: 10 },
  asa_morcego: { id: 'asa_morcego', name: 'Asa de Morcego', kind: 'material', icon: '🦇', desc: 'Fininha como papel.', price: 8 },
  ferrao: { id: 'ferrao', name: 'Ferrão', kind: 'material', icon: '🐝', desc: 'Cuidado com a ponta.', price: 9 },
  petala: { id: 'petala', name: 'Pétala Mordida', kind: 'material', icon: '🌸', desc: 'Ainda cheirosa.', price: 11 },
  pedrisco: { id: 'pedrisco', name: 'Pedrisco', kind: 'material', icon: '🪨', desc: 'Um pedacinho de golem.', price: 12 },
  semente_sombria: { id: 'semente_sombria', name: 'Semente Sombria', kind: 'material', icon: '🟣', desc: 'Pulsa com uma energia estranha… e familiar.', price: 0 },
};

const W = (id: string, name: string, cls: ClassId, rarity: Rarity, stats: Partial<Stats>, price: number, extra: Partial<GearDef> = {}): GearDef =>
  ({ id, name, slot: 'weapon', rarity, classes: [cls], stats, price, ...extra });

export const GEAR: Record<string, GearDef> = Object.fromEntries(([
  // ----- Armas -----
  W('arco_simples', 'Arco Simples', 'arqueiro', 'comum', { atk: 3 }, 0),
  W('arco_teixo', 'Arco de Teixo', 'arqueiro', 'comum', { atk: 8, spd: 2 }, 160),
  W('arco_fenix', 'Arco da Fênix', 'arqueiro', 'epico', { atk: 14, spd: 3 }, 0, { element: 'fogo', desc: 'Ataque básico vira fogo.' }),
  W('rifle_madeira', 'Rifle de Madeira', 'sniper', 'comum', { atk: 4 }, 0),
  W('rifle_precisao', 'Rifle de Precisão', 'sniper', 'comum', { atk: 10, sor: 4 }, 180),
  W('rifle_trovao', 'Rifle do Trovão', 'sniper', 'epico', { atk: 17, sor: 5 }, 0, { element: 'raio', desc: 'Ataque básico vira raio.' }),
  W('estilingue_galho', 'Estilingue de Galho', 'estilinguero', 'comum', { atk: 3, spd: 1 }, 0),
  W('estilingue_borracha', 'Estilingue Turbo', 'estilinguero', 'comum', { atk: 7, spd: 4 }, 150),
  W('estilingue_dourado', 'Estilingue Dourado', 'estilinguero', 'epico', { atk: 11, sor: 9, spd: 4 }, 0),
  W('lanca_bronze', 'Lança de Bronze', 'espartano', 'comum', { atk: 3, def: 2 }, 0),
  W('lanca_hoplita', 'Lança Hoplita', 'espartano', 'comum', { atk: 8, def: 4 }, 170),
  W('lanca_sol', 'Lança do Sol', 'espartano', 'epico', { atk: 13, def: 6 }, 0, { element: 'luz', desc: 'Ataque básico vira luz.' }),
  W('machado_lenhador', 'Machado de Lenhador', 'viking', 'comum', { atk: 4 }, 0),
  W('machado_duplo', 'Machado Duplo', 'viking', 'comum', { atk: 10 }, 170),
  W('machado_gelo', 'Machado Glacial', 'viking', 'epico', { atk: 17 }, 0, { element: 'gelo', desc: 'Ataque básico vira gelo.' }),
  W('luvas_boxe', 'Luvas de Boxe', 'lutador', 'comum', { atk: 3, spd: 1 }, 0),
  W('soco_ingles', 'Soco Inglês', 'lutador', 'comum', { atk: 9, sor: 3 }, 170),
  W('luvas_campeao', 'Luvas do Campeão', 'lutador', 'epico', { atk: 14, spd: 5 }, 0),
  W('prancheta_simples', 'Prancheta', 'enfermeira', 'comum', { mag: 3 }, 0),
  W('seringa_gigante', 'Seringa Gigante', 'enfermeira', 'comum', { mag: 8, res: 3 }, 160),
  W('estetoscopio_ouro', 'Estetoscópio de Ouro', 'enfermeira', 'epico', { mag: 13, hp: 25 }, 0),
  W('cajado_aprendiz', 'Cajado de Aprendiz', 'maga', 'comum', { mag: 4 }, 0),
  W('cajado_cristal', 'Cajado de Cristal', 'maga', 'comum', { mag: 10, mp: 10 }, 180),
  W('cajado_estelar', 'Cajado Estelar', 'maga', 'epico', { mag: 17, mp: 15 }, 0, { element: 'raio', desc: 'Ataque básico vira raio.' }),
  W('vassoura_velha', 'Vassoura Velha', 'bruxa', 'comum', { mag: 4 }, 0),
  W('vassoura_turbo', 'Vassoura Turbo', 'bruxa', 'comum', { mag: 9, spd: 4 }, 170),
  W('vassoura_sombria', 'Vassoura Sombria', 'bruxa', 'epico', { mag: 15, spd: 4 }, 0, { element: 'sombra', desc: 'Ataque básico vira sombra.' }),

  // ----- Chapéus -----
  { id: 'bone_aba_reta', name: 'Boné Aba Reta', slot: 'hat', rarity: 'comum', stats: { def: 2, spd: 2 }, price: 60, hatStyle: 'bone', colors: { main: '#e23b3b', accent: '#ffffff' } },
  { id: 'gorro_la', name: 'Gorro de Lã', slot: 'hat', rarity: 'comum', stats: { res: 3, hp: 10 }, resist: { gelo: 0.2 }, price: 70, hatStyle: 'gorro', colors: { main: '#5a7bd8', accent: '#ffffff' } },
  { id: 'chapeu_palha', name: 'Chapéu de Palha', slot: 'hat', rarity: 'comum', stats: { sor: 4, hp: 8 }, price: 55, hatStyle: 'palha', colors: { main: '#e8c46a', accent: '#c0392b' } },
  { id: 'tiara_flores', name: 'Tiara de Flores', slot: 'hat', rarity: 'raro', stats: { mag: 4, res: 3 }, resist: { natureza: 0.25 }, price: 0, hatStyle: 'tiara', colors: { main: '#ff8fc0', accent: '#fff07a' } },
  { id: 'capacete_ferro', name: 'Capacete de Ferro', slot: 'hat', rarity: 'raro', stats: { def: 7, spd: -2 }, price: 220, hatStyle: 'capacete', colors: { main: '#a7b0ba', accent: '#6c7680' } },
  { id: 'cartola_magica', name: 'Cartola Mágica', slot: 'hat', rarity: 'epico', stats: { mag: 8, mp: 15 }, price: 0, hatStyle: 'cartola', colors: { main: '#23202b', accent: '#c0392b' } },
  { id: 'coroa_glutao', name: 'Coroa do Glutão', slot: 'hat', rarity: 'epico', stats: {}, pct: { atk: 0.6, def: -0.5 }, price: 0, hatStyle: 'coroa', colors: { main: '#ffcf3f', accent: '#e2453f' }, desc: 'Quase quebrada: +60% de ataque, mas −50% de defesa.' },

  // ----- Roupas -----
  { id: 'jaqueta_couro', name: 'Jaqueta de Couro', slot: 'armor', rarity: 'comum', stats: { def: 4, hp: 12 }, price: 90, colors: { main: '#6e4126', accent: '#2e1c12' }, armorStyle: 'couro' },
  { id: 'tunica_folhas', name: 'Túnica de Folhas', slot: 'armor', rarity: 'comum', stats: { res: 3, def: 2 }, resist: { natureza: 0.2 }, price: 80, colors: { main: '#4caf50', accent: '#2e7d32' }, armorStyle: 'tunica' },
  { id: 'cota_malha', name: 'Cota de Malha', slot: 'armor', rarity: 'raro', stats: { def: 9, spd: -2 }, price: 260, colors: { main: '#9aa4ad', accent: '#5f6870' }, armorStyle: 'placas' },
  { id: 'manto_estrelas', name: 'Manto Estrelado', slot: 'armor', rarity: 'raro', stats: { mag: 6, res: 5, mp: 10 }, price: 280, colors: { main: '#1f2a5c', accent: '#f2c94c' }, armorStyle: 'manto' },
  { id: 'armadura_bronze', name: 'Armadura de Bronze', slot: 'armor', rarity: 'epico', stats: { def: 14, res: 6, spd: -3 }, price: 0, colors: { main: '#c98b3c', accent: '#7a4f1f' }, armorStyle: 'placas' },
  { id: 'moletom_sonho', name: 'Moletom dos Sonhos', slot: 'armor', rarity: 'epico', stats: { hp: 25, mp: 10, atk: 3, def: 3, mag: 3, res: 3, spd: 3, sor: 3 }, price: 0, colors: { main: '#8e5bd6', accent: '#f6c1ff' }, armorStyle: 'moletom', desc: 'Confortável demais. Parece de verdade.' },

  // ----- Acessórios -----
  { id: 'pulseira_amizade', name: 'Pulseira da Amizade', slot: 'acc', rarity: 'comum', stats: { hp: 15, res: 2 }, price: 50, desc: 'Os três fizeram juntos na escola.' },
  { id: 'relogio_digital', name: 'Relógio Digital', slot: 'acc', rarity: 'comum', stats: { spd: 5 }, price: 120 },
  { id: 'fone_ouvido', name: 'Fone de Ouvido', slot: 'acc', rarity: 'raro', stats: { res: 5 }, immune: ['sono'], price: 200, desc: 'Imune a Sono.' },
  { id: 'oculos_escuros', name: 'Óculos Escuros', slot: 'acc', rarity: 'raro', stats: { sor: 5 }, immune: ['cego'], price: 0, desc: 'Imune a Cegueira.' },
  { id: 'colar_dente', name: 'Colar de Dente de Lobo', slot: 'acc', rarity: 'raro', stats: { atk: 6, spd: 2 }, price: 0 },

  // ----- Broches -----
  { id: 'broche_forca', name: 'Broche da Força', slot: 'brooch', rarity: 'comum', stats: { atk: 4 }, price: 90 },
  { id: 'broche_escudo', name: 'Broche do Escudo', slot: 'brooch', rarity: 'comum', stats: { def: 4 }, price: 90 },
  { id: 'broche_sabedoria', name: 'Broche da Sabedoria', slot: 'brooch', rarity: 'comum', stats: { mag: 4 }, price: 90 },
  { id: 'broche_vida', name: 'Broche da Vida', slot: 'brooch', rarity: 'comum', stats: { hp: 22 }, price: 90 },
  { id: 'broche_mana', name: 'Broche da Mana', slot: 'brooch', rarity: 'comum', stats: { mp: 12 }, price: 90 },
  { id: 'broche_veloz', name: 'Broche Veloz', slot: 'brooch', rarity: 'comum', stats: { spd: 4 }, price: 90 },
  { id: 'broche_sorte', name: 'Broche do Trevo', slot: 'brooch', rarity: 'comum', stats: { sor: 5 }, price: 90 },
  { id: 'broche_fogo', name: 'Broche Antichamas', slot: 'brooch', rarity: 'raro', stats: {}, resist: { fogo: 0.35 }, price: 150, desc: '−35% de dano de fogo.' },
  { id: 'broche_gelo', name: 'Broche Térmico', slot: 'brooch', rarity: 'raro', stats: {}, resist: { gelo: 0.35 }, price: 150, desc: '−35% de dano de gelo.' },
  { id: 'broche_pedra', name: 'Broche de Pedra', slot: 'brooch', rarity: 'raro', stats: { def: 9, spd: -3 }, price: 0 },
  { id: 'broche_vampiro', name: 'Broche Vampiro', slot: 'brooch', rarity: 'epico', stats: {}, lifesteal: 0.08, price: 0, desc: 'Recupera 8% do dano causado.' },
  { id: 'broche_furia', name: 'Broche da Fúria', slot: 'brooch', rarity: 'epico', stats: {}, pct: { atk: 0.35, res: -0.4 }, price: 0, desc: 'Quase quebrado: +35% de ataque, −40% de resistência.' },
] as GearDef[]).map((g) => [g.id, g]));

export const STARTER_WEAPON: Record<ClassId, string> = {
  arqueiro: 'arco_simples', sniper: 'rifle_madeira', estilinguero: 'estilingue_galho',
  espartano: 'lanca_bronze', viking: 'machado_lenhador', lutador: 'luvas_boxe',
  enfermeira: 'prancheta_simples', maga: 'cajado_aprendiz', bruxa: 'vassoura_velha',
};

export const SHOP_STOCK = [
  'pao_queijo', 'coxinha', 'brigadeiro', 'guarana', 'cha_camomila', 'acai', 'travesseiro', 'bombinha',
  'bone_aba_reta', 'gorro_la', 'chapeu_palha', 'capacete_ferro', 'jaqueta_couro', 'tunica_folhas', 'cota_malha', 'manto_estrelas',
  'pulseira_amizade', 'relogio_digital', 'fone_ouvido',
  'broche_forca', 'broche_escudo', 'broche_sabedoria', 'broche_vida', 'broche_mana', 'broche_veloz', 'broche_sorte', 'broche_fogo', 'broche_gelo',
  'arco_teixo', 'rifle_precisao', 'estilingue_borracha', 'lanca_hoplita', 'machado_duplo', 'soco_ingles', 'seringa_gigante', 'cajado_cristal', 'vassoura_turbo',
];

export function itemName(id: string): string {
  return CONSUMABLES[id]?.name ?? MATERIALS[id]?.name ?? GEAR[id]?.name ?? id;
}
export function itemIcon(id: string): string {
  return CONSUMABLES[id]?.icon ?? MATERIALS[id]?.icon ?? (GEAR[id] ? SLOT_ICONS[GEAR[id].slot] : '❔');
}
export function upgradeCost(g: GearDef, plus: number) {
  return { gold: Math.round(40 * (plus + 1) * RARITY[g.rarity].mult), frags: plus + 1 };
}
