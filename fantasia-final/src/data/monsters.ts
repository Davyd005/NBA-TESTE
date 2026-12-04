import { Element, Stats } from './types';

export type Family = 'slime' | 'arbusto' | 'cogumelo' | 'lobo' | 'morcego' | 'vespa' | 'flor' | 'golem' | 'carvalho';

export interface Drop { item: string; chance: number }

export interface Species {
  id: string;
  name: string;
  family: Family;
  palette: { body: string; dark: string; light: string; extra?: string };
  desc: string;
  base: Stats;
  resist: Partial<Record<Element, number>>;
  skills: [string[], string[], string[]];
  drops: Drop[];
  xp: number;
  gold: number;
  boss?: boolean;
  size: number;
}

const st = (hp: number, mp: number, atk: number, def: number, mag: number, res: number, spd: number, sor: number): Stats =>
  ({ hp, mp, atk, def, mag, res, spd, sor });

export const TIER_NAMES = ['Filhote', 'Crescido', 'Corrompido'];
export const tierOf = (lv: number) => (lv >= 10 ? 2 : lv >= 5 ? 1 : 0);

export const SPECIES: Record<string, Species> = {
  slime_verde: {
    id: 'slime_verde', name: 'Slime Verde', family: 'slime',
    palette: { body: '#6fdc5c', dark: '#3a9a33', light: '#c9ffb8' },
    desc: 'Era só uma gota de orvalho feliz. A Semente Sombria a deixou gosmenta e mal-humorada.',
    base: st(38, 0, 9, 5, 7, 5, 7, 3), resist: { fogo: 1.5, natureza: 0.5 },
    skills: [['m_pulo', 'm_gosma'], ['m_pulo', 'm_gosma', 'm_endurecer'], ['m_pulo', 'm_gosma', 'm_esporos_toxicos']],
    drops: [{ item: 'gosma', chance: 0.6 }, { item: 'fragmento', chance: 0.25 }, { item: 'pao_queijo', chance: 0.12 }],
    xp: 9, gold: 6, size: 1,
  },
  slime_gelo: {
    id: 'slime_gelo', name: 'Slime de Gelo', family: 'slime',
    palette: { body: '#86d8ff', dark: '#3f8fc4', light: '#e6f8ff' },
    desc: 'Mora em grutas frias. Quando fica com raiva, o chão em volta congela.',
    base: st(42, 0, 9, 7, 9, 7, 6, 3), resist: { gelo: 0.3, fogo: 1.6, raio: 1.2 },
    skills: [['m_pulo', 'm_gosma_gelo'], ['m_pulo', 'm_gosma_gelo', 'm_endurecer'], ['m_pulo', 'm_gosma_gelo', 'm_grito_sonico']],
    drops: [{ item: 'gosma_gelada', chance: 0.6 }, { item: 'fragmento', chance: 0.28 }, { item: 'broche_gelo', chance: 0.03 }],
    xp: 11, gold: 8, size: 1,
  },
  arbustinho: {
    id: 'arbustinho', name: 'Arbustinho', family: 'arbusto',
    palette: { body: '#4fb848', dark: '#2c7a2a', light: '#9be07f', extra: '#7a4a24' },
    desc: 'Um arbusto fofinho que cresce galhos e espinhos conforme fica mais forte.',
    base: st(45, 0, 10, 7, 6, 6, 6, 4), resist: { fogo: 1.7, natureza: 0.4, gelo: 1.2 },
    skills: [['m_chicote', 'm_folhas'], ['m_chicote', 'm_folhas', 'm_espinhos'], ['m_chicote', 'm_espinhos', 'm_raizes', 'm_folhas']],
    drops: [{ item: 'galho', chance: 0.6 }, { item: 'fragmento', chance: 0.25 }, { item: 'tiara_flores', chance: 0.03 }],
    xp: 10, gold: 7, size: 1,
  },
  cogumelo: {
    id: 'cogumelo', name: 'Cogumelo Sonolento', family: 'cogumelo',
    palette: { body: '#e8473f', dark: '#a8251f', light: '#fff1e0', extra: '#f2e6cf' },
    desc: 'Solta esporos que dão um sono pesado. Os mais velhos soltam esporos tóxicos.',
    base: st(40, 0, 8, 6, 10, 8, 6, 5), resist: { fogo: 1.4, sombra: 0.7, luz: 1.3 },
    skills: [['m_pancada', 'm_esporos'], ['m_pancada', 'm_esporos', 'm_gosma'], ['m_pancada', 'm_esporos', 'm_esporos_toxicos']],
    drops: [{ item: 'esporo', chance: 0.6 }, { item: 'fragmento', chance: 0.25 }, { item: 'cartola_magica', chance: 0.02 }],
    xp: 10, gold: 8, size: 1,
  },
  lobo_sombrio: {
    id: 'lobo_sombrio', name: 'Lobo Sombrio', family: 'lobo',
    palette: { body: '#6f7ea8', dark: '#3d4766', light: '#c4cde6' },
    desc: 'Antes era um cão da floresta brincalhão. Agora uiva para a lua roxa.',
    base: st(50, 0, 13, 6, 5, 6, 13, 6), resist: { luz: 1.5, sombra: 0.6, fogo: 1.2 },
    skills: [['m_mordida', 'm_uivo'], ['m_mordida', 'm_uivo', 'm_mordida_sombria'], ['m_mordida_sombria', 'm_uivo', 'm_mordida']],
    drops: [{ item: 'pelo_sombrio', chance: 0.6 }, { item: 'fragmento', chance: 0.3 }, { item: 'colar_dente', chance: 0.04 }],
    xp: 14, gold: 10, size: 1.05,
  },
  morcego: {
    id: 'morcego', name: 'Morcego Guinchante', family: 'morcego',
    palette: { body: '#7a5aa8', dark: '#43306a', light: '#c9b3ee' },
    desc: 'Vive de cabeça pra baixo na gruta. O guincho dele deixa qualquer um tonto.',
    base: st(34, 0, 10, 5, 8, 6, 15, 8), resist: { raio: 1.5, luz: 1.4, sombra: 0.7 },
    skills: [['m_rasante', 'm_grito_sonico'], ['m_rasante', 'm_grito_sonico', 'm_mordida'], ['m_rasante', 'm_grito_sonico', 'm_mordida_sombria']],
    drops: [{ item: 'asa_morcego', chance: 0.6 }, { item: 'fragmento', chance: 0.25 }, { item: 'oculos_escuros', chance: 0.03 }],
    xp: 11, gold: 9, size: 0.95,
  },
  vespa: {
    id: 'vespa', name: 'Vespa Zangada', family: 'vespa',
    palette: { body: '#ffcc33', dark: '#1f1a14', light: '#fff2b3' },
    desc: 'Uma abelha que perdeu o mel e ganhou um ferrão enorme.',
    base: st(36, 0, 11, 6, 6, 5, 14, 6), resist: { fogo: 1.5, gelo: 1.3, natureza: 0.7 },
    skills: [['m_ferroada', 'm_rasante'], ['m_ferroada', 'm_enxame'], ['m_ferroada', 'm_enxame', 'm_uivo']],
    drops: [{ item: 'ferrao', chance: 0.6 }, { item: 'fragmento', chance: 0.25 }, { item: 'brigadeiro', chance: 0.1 }],
    xp: 12, gold: 9, size: 0.95,
  },
  flor_carnivora: {
    id: 'flor_carnivora', name: 'Flor Carnívora', family: 'flor',
    palette: { body: '#ff6fae', dark: '#b83273', light: '#ffd1e6', extra: '#3f9a3a' },
    desc: 'Era a flor mais bonita do bosque. Agora morde quem chega perto.',
    base: st(52, 0, 12, 7, 10, 8, 7, 5), resist: { fogo: 1.8, gelo: 1.2, natureza: 0.3 },
    skills: [['m_engolir', 'm_polen'], ['m_engolir', 'm_polen', 'm_folhas'], ['m_engolir', 'm_polen', 'm_raizes']],
    drops: [{ item: 'petala', chance: 0.6 }, { item: 'fragmento', chance: 0.3 }, { item: 'broche_vida', chance: 0.04 }],
    xp: 15, gold: 11, size: 1.05,
  },
  golem_pedra: {
    id: 'golem_pedra', name: 'Golem de Pedra', family: 'golem',
    palette: { body: '#9a948a', dark: '#5e5a53', light: '#cfcac0', extra: '#6fd06a' },
    desc: 'Pedras do rio que se juntaram. Duro contra golpes, mas a magia o racha.',
    base: st(70, 0, 13, 15, 4, 4, 4, 3), resist: { fisico: 0.6, raio: 0.7, fogo: 0.8, natureza: 1.5, gelo: 1.1 },
    skills: [['m_pedregulho', 'm_endurecer'], ['m_pedregulho', 'm_endurecer', 'm_terremoto'], ['m_pedregulho', 'm_terremoto', 'm_endurecer']],
    drops: [{ item: 'pedrisco', chance: 0.6 }, { item: 'fragmento', chance: 0.35 }, { item: 'broche_pedra', chance: 0.05 }],
    xp: 18, gold: 14, size: 1.2,
  },
  carvalho: {
    id: 'carvalho', name: 'Carvalho Corrompido', family: 'carvalho', boss: true,
    palette: { body: '#7a5332', dark: '#47301c', light: '#a9784a', extra: '#b36bff' },
    desc: 'O guardião da Floresta Inicial. Uma Semente Sombria brilha no seu tronco.',
    base: st(330, 0, 15, 11, 14, 10, 8, 5), resist: { fogo: 1.6, natureza: 0.3, sombra: 0.7, luz: 1.3 },
    skills: [['m_galhada', 'm_raizes', 'm_semente', 'm_seiva'], ['m_galhada', 'm_raizes', 'm_semente', 'm_seiva'], ['m_galhada', 'm_raizes', 'm_semente', 'm_seiva', 'm_espinhos']],
    drops: [{ item: 'semente_sombria', chance: 1 }, { item: 'coroa_glutao', chance: 1 }, { item: 'fragmento', chance: 1 }],
    xp: 70, gold: 60, size: 2,
  },
};

export function monsterStats(sp: Species, lv: number): Stats {
  const g = 1 + 0.16 * (lv - 1);
  const gh = 1 + 0.22 * (lv - 1);
  return {
    hp: Math.round(sp.base.hp * gh),
    mp: 0,
    atk: Math.round(sp.base.atk * g),
    def: Math.round(sp.base.def * g),
    mag: Math.round(sp.base.mag * g),
    res: Math.round(sp.base.res * g),
    spd: Math.round(sp.base.spd * (1 + 0.06 * (lv - 1))),
    sor: sp.base.sor,
  };
}
