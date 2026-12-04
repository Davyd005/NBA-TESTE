// Ponte entre os dados do jogo e a arte v3: sprites de heróis por classe, monstros por espécie/nível e retratos.
import { byle3, letron3, neymur3 } from '../art2/heroes3';
import { byleBruxa, byleEnfermeira, letronLutador, letronViking, neymurEstilingue, neymurSniper } from '../art2/heroes3b';
import { MON_VB, SLIME_GREEN, SlimePal, arbusto3, slime3 } from '../art2/monsters3';
import { BOSS_VB, carvalho3, cogumelo3, florCarnivora3, golem3, lobo3, morcego3, vespa3 } from '../art2/monsters3b';
import { mascotSVG } from '../art/scenes';
import { SPECIES } from '../data/monsters';
import { ClassId, HeroId, MascotId } from '../data/types';

const cache = new Map<string, string>();
const memo = (k: string, fn: () => string) => { let v = cache.get(k); if (!v) { v = fn(); cache.set(k, v); } return v; };

export const DEFAULT_CLASS: Record<HeroId, ClassId> = { neymur: 'arqueiro', letron: 'espartano', byle: 'maga' };

const CLASS_ART: Record<ClassId, () => string> = {
  arqueiro: neymur3, sniper: neymurSniper, estilinguero: neymurEstilingue,
  espartano: letron3, viking: letronViking, lutador: letronLutador,
  maga: byle3, enfermeira: byleEnfermeira, bruxa: byleBruxa,
};

/** viewBox (largura/altura) e fração da altura onde ficam os pés. */
export const HERO_BOX: Record<HeroId, { w: number; h: number; feet: number; face: string }> = {
  neymur: { w: 290, h: 500, feet: 0.964, face: '118 8 140 140' },
  letron: { w: 330, h: 560, feet: 0.968, face: '100 -15 150 150' },
  byle: { w: 290, h: 570, feet: 0.968, face: '106 30 140 140' },
};

export function heroOfClass(c: ClassId): HeroId {
  return ['arqueiro', 'sniper', 'estilinguero'].includes(c) ? 'neymur' : ['espartano', 'viking', 'lutador'].includes(c) ? 'letron' : 'byle';
}

export function classSVG(c: ClassId): string { return memo('c:' + c, CLASS_ART[c]); }

export function portraitSVG(c: ClassId): string {
  const box = HERO_BOX[heroOfClass(c)];
  return classSVG(c).replace(/viewBox="[^"]*"/, `viewBox="${box.face}"`).replace(/<svg /, '<svg preserveAspectRatio="xMidYMid slice" ');
}

const SLIME_ICE: SlimePal = { body: '#5ab8f0', light: '#e0f8ff', dark: '#1e5a8a', deep: '#08203a', rim: '#f0ffff' };

export function monsterSVG(speciesId: string, tier: number): string {
  return memo(`m:${speciesId}:${tier}`, () => {
    const fam = SPECIES[speciesId].family;
    switch (fam) {
      case 'slime': return slime3(tier, speciesId === 'slime_gelo' ? SLIME_ICE : SLIME_GREEN);
      case 'arbusto': return arbusto3(tier);
      case 'cogumelo': return cogumelo3();
      case 'lobo': return lobo3();
      case 'morcego': return morcego3();
      case 'vespa': return vespa3();
      case 'flor': return florCarnivora3();
      case 'golem': return golem3();
      case 'carvalho': return carvalho3();
    }
  });
}

/** As famílias novas têm um desenho só: o nível muda tamanho e aura. */
export function monsterLook(speciesId: string, tier: number): { scale: number; aura: boolean } {
  const fam = SPECIES[speciesId].family;
  if (fam === 'slime' || fam === 'arbusto' || fam === 'carvalho') return { scale: 1, aura: false };
  return { scale: [0.86, 1, 1.12][tier], aura: tier === 2 };
}

export function monsterBox(speciesId: string): { vb: string; w: number; h: number; feet: number } {
  return SPECIES[speciesId].boss ? { vb: BOSS_VB, w: 420, h: 380, feet: 350 / 380 } : { vb: MON_VB, w: 260, h: 230, feet: 206 / 230 };
}

export function mascotArt(id: MascotId, ko = false): string { return mascotSVG(id, ko); }

/** Posiciona um SVG pelos pés: (fx, fy) é o ponto no chão. */
export function placeAt(svg: string, fx: number, fy: number, w: number, h: number, feet: number, cls = '', extra = ''): string {
  return `<div class="spr ${cls}" style="left:${(fx - w / 2).toFixed(1)}px;top:${(fy - h * feet).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;${extra}">${svg}</div>`;
}

export const OTHER_PORTRAITS: Record<string, string> = {
  misterio: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#1a0f24"/><path d="M20,120 Q20,30 60,24 Q100,30 100,120Z" fill="#2a1838"/><ellipse cx="48" cy="66" rx="6" ry="4" fill="#c77dff"/><ellipse cx="72" cy="66" rx="6" ry="4" fill="#c77dff"/></svg>`,
};
export function bossPortrait(): string {
  return carvalho3().replace(/viewBox="[^"]*"/, 'viewBox="150 150 120 120"').replace(/<svg /, '<svg preserveAspectRatio="xMidYMid slice" ');
}
