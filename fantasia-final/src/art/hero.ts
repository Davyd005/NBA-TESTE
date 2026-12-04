import { CLASSES, HEROES } from '../data/classes';
import { GEAR, RARITY } from '../data/items';
import { ClassId, ELEMENT_INFO, HeroId } from '../data/types';
import { G, gearByUid } from '../game/state';

export interface HeroLook {
  hero: HeroId;
  classId: ClassId | 'casual';
  hat?: { style: string; main: string; accent: string } | null;
  armor?: { main: string; accent: string; style: string } | null;
  weaponGlow?: string | null;
  ko?: boolean;
  sleepy?: boolean;
  crop?: 'head' | 'full';
}

let gid = 0;

export function lookFromState(hero: HeroId): HeroLook {
  const h = G.heroes[hero];
  const look: HeroLook = { hero, classId: h.classId ?? 'casual' };
  const hat = gearByUid(h.equip.hat);
  if (hat) { const d = GEAR[hat.id]; look.hat = { style: d.hatStyle!, main: d.colors!.main, accent: d.colors!.accent }; }
  const ar = gearByUid(h.equip.armor);
  if (ar) { const d = GEAR[ar.id]; look.armor = { main: d.colors!.main, accent: d.colors!.accent, style: d.armorStyle! }; }
  const w = gearByUid(h.equip.weapon);
  if (w) {
    const d = GEAR[w.id];
    if (d.rarity === 'epico' || d.rarity === 'lendario' || w.plus >= 3) look.weaponGlow = d.element ? ELEMENT_INFO[d.element].color : RARITY[d.rarity].color;
  }
  return look;
}

const DEFAULT_HAT: Record<string, string | null> = {
  arqueiro: 'capuz', sniper: 'boina', estilinguero: 'bone_tras', espartano: 'elmo_espartano', viking: 'elmo_viking',
  lutador: 'faixa', enfermeira: 'touca', maga: 'chapeu_maga', bruxa: 'chapeu_bruxa', casual: null,
};

const CASUAL: Record<HeroId, { main: string; accent: string; detail: string }> = {
  neymur: { main: '#f5f5f5', accent: '#2f4f8f', detail: '#f2cf5b' },
  letron: { main: '#2b5fb8', accent: '#3a3a44', detail: '#ffffff' },
  byle: { main: '#1d1d24', accent: '#2a2a33', detail: '#7ee07a' },
};

export function heroSVG(look: HeroLook): string {
  const id = ++gid;
  const H = HEROES[look.hero];
  const cls = look.classId;
  const base = cls === 'casual' ? CASUAL[look.hero] : CLASSES[cls].colors;
  const main = look.armor?.main ?? base.main;
  const accent = look.armor?.accent ?? base.accent;
  const detail = base.detail;
  const hatStyle = look.hat ? look.hat.style : DEFAULT_HAT[cls];
  const hatMain = look.hat?.main;
  const hatAccent = look.hat?.accent;
  const skin = H.skin, shade = H.skinShade;
  const robe = cls === 'maga' || cls === 'bruxa' || look.armor?.style === 'manto';
  const parts: string[] = [];
  const defs: string[] = [];

  defs.push(`<linearGradient id="hg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${H.hairAccent}"/><stop offset="${look.hero === 'byle' ? 0.32 : 0.45}" stop-color="${H.hairAccent}"/><stop offset="${look.hero === 'byle' ? 0.5 : 0.7}" stop-color="${H.hair}"/></linearGradient>`);
  defs.push(`<linearGradient id="tg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${main}"/><stop offset="1" stop-color="${shadeColor(main, -0.18)}"/></linearGradient>`);
  defs.push(`<filter id="glow${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`);

  // Shadow
  if (look.crop !== 'head') parts.push(`<ellipse cx="100" cy="252" rx="52" ry="8" fill="rgba(0,0,0,.28)"/>`);

  // ---- Back layer: capes, quiver, long hair
  if (cls === 'espartano') parts.push(`<path d="M72,138 Q40,190 38,246 Q70,236 96,244 L104,150 Z" fill="${look.armor ? accent : '#b3262b'}" stroke="#5c1010" stroke-width="2"/>`);
  if (cls === 'viking') parts.push(`<path d="M70,138 Q46,190 48,240 Q74,232 98,240 L104,150 Z" fill="#7b5a3c" stroke="#3f2c1c" stroke-width="2"/>`);
  if (cls === 'arqueiro') parts.push(`<g transform="rotate(-18 70 150)"><rect x="58" y="108" width="20" height="74" rx="6" fill="#7a4a24" stroke="#3e250f" stroke-width="2"/><path d="M60,108 l4,-16 l4,16 M68,108 l4,-18 l4,18" fill="#e9e1c8" stroke="#8a7c5a" stroke-width="1.5"/></g>`);
  if (look.hero === 'byle') parts.push(`<path d="M50,80 Q46,28 100,28 Q154,28 150,80 L158,172 Q128,184 100,178 Q72,184 42,172 Z" fill="url(#hg${id})"/>`);

  // ---- Legs
  const pants = cls === 'casual' ? (look.hero === 'byle' ? '#2a2a33' : '#3d5a99') : cls === 'lutador' ? skin : cls === 'enfermeira' ? '#f4f6fb' : cls === 'estilinguero' ? skin : cls === 'espartano' ? skin : shadeColor(accent, -0.1);
  const shoes = cls === 'enfermeira' ? '#4fa3d9' : cls === 'viking' ? '#6e5038' : cls === 'espartano' ? '#7a4a1e' : cls === 'estilinguero' ? '#1c1c1c' : '#2b2420';
  if (!robe) {
    parts.push(`<path d="M80,190 L78,240 L96,240 L98,192 Z" fill="${pants}" stroke="${shadeColor(pants, -0.3)}" stroke-width="2"/>`);
    parts.push(`<path d="M102,192 L104,240 L122,240 L120,190 Z" fill="${pants}" stroke="${shadeColor(pants, -0.3)}" stroke-width="2"/>`);
    if (cls === 'estilinguero') parts.push(`<rect x="78" y="214" width="19" height="24" fill="#fff"/><rect x="103" y="214" width="19" height="24" fill="#fff"/>`);
    if (cls === 'espartano') parts.push(`<path d="M79,212 h18 v26 h-18z M103,212 h18 v26 h-18z" fill="#c99a3b" stroke="#7a5a1e" stroke-width="2"/>`);
  } else {
    parts.push(`<path d="M68,180 Q60,220 58,244 Q100,252 142,244 Q140,220 132,180 Z" fill="url(#tg${id})" stroke="${shadeColor(main, -0.4)}" stroke-width="2"/>`);
    parts.push(`<path d="M60,240 Q100,248 140,240" stroke="${accent}" stroke-width="5" fill="none"/>`);
    if (cls === 'maga' || look.armor?.style === 'manto') parts.push(star(80, 222, 5, accent) + star(118, 230, 4, accent) + star(102, 206, 3.5, accent));
  }
  parts.push(`<ellipse cx="86" cy="244" rx="14" ry="7" fill="${shoes}"/><ellipse cx="116" cy="244" rx="14" ry="7" fill="${shoes}"/>`);

  // Shorts / skirt
  if (cls === 'lutador') parts.push(`<path d="M74,184 L72,216 L98,216 L100,198 L102,216 L128,216 L126,184 Z" fill="#1d1d24" stroke="#000" stroke-width="2"/><path d="M75,200 L73,214 M125,200 L127,214" stroke="${main}" stroke-width="4"/>`);
  if (cls === 'estilinguero') parts.push(`<path d="M74,184 L72,212 L98,212 L100,198 L102,212 L128,212 L126,184 Z" fill="${detail}" stroke="#163a73" stroke-width="2"/>`);
  if (cls === 'espartano') parts.push(`<path d="M70,184 L68,214 L132,214 L130,184 Z" fill="${look.armor ? main : '#b3262b'}"/><path d="M76,190 v24 M88,190 v24 M100,190 v24 M112,190 v24 M124,190 v24" stroke="#5c1010" stroke-width="2"/>`);
  if (cls === 'enfermeira') parts.push(`<path d="M68,182 L62,220 Q100,228 138,220 L132,182 Z" fill="${main}" stroke="#b7c1d6" stroke-width="2"/><path d="M63,216 Q100,224 137,216" stroke="${accent}" stroke-width="4" fill="none"/>`);

  // ---- Back arm
  const sleeve = cls === 'lutador' || (cls === 'casual' && look.hero === 'letron') ? skin : cls === 'espartano' ? skin : main;
  parts.push(`<path d="M74,146 Q60,168 62,190" stroke="${sleeve}" stroke-width="17" stroke-linecap="round" fill="none"/>`);
  if (look.hero === 'byle' && sleeve !== skin) parts.push(`<path d="M74,146 Q58,168 60,186" stroke="${shadeColor(sleeve, -0.12)}" stroke-width="21" stroke-linecap="round" fill="none" opacity=".5"/>`);
  if (cls === 'lutador') parts.push(`<circle cx="62" cy="194" r="13" fill="#c4232e" stroke="#7a0d14" stroke-width="2"/><path d="M54,188 q8,-6 16,0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`);
  else parts.push(`<circle cx="62" cy="192" r="8" fill="${skin}" stroke="${shade}" stroke-width="1.5"/>`);
  if (cls === 'espartano') {
    parts.push(`<g><circle cx="60" cy="184" r="30" fill="#c99a3b" stroke="#6e4c14" stroke-width="3"/><circle cx="60" cy="184" r="22" fill="none" stroke="#e9c46a" stroke-width="3"/><path d="M48,196 L60,168 L72,196" stroke="#8a2020" stroke-width="5" fill="none" stroke-linejoin="round"/></g>`);
  }

  // ---- Torso
  parts.push(`<path d="M68,138 Q100,128 132,138 L136,194 Q100,202 64,194 Z" fill="url(#tg${id})" stroke="${shadeColor(main, -0.45)}" stroke-width="2"/>`);
  switch (cls) {
    case 'arqueiro':
      parts.push(`<path d="M86,136 L100,156 L114,136" fill="${skin}" stroke="${shadeColor(main, -0.4)}" stroke-width="2"/><rect x="64" y="178" width="72" height="9" fill="${accent}"/><rect x="95" y="176" width="10" height="13" fill="${detail}" stroke="#6e5a1e" stroke-width="1.5"/><path d="M74,140 L120,182" stroke="#5a3a1a" stroke-width="5"/>`);
      break;
    case 'sniper':
      parts.push(`<ellipse cx="82" cy="160" rx="10" ry="6" fill="${accent}" opacity=".6"/><ellipse cx="118" cy="174" rx="12" ry="6" fill="${accent}" opacity=".6"/><ellipse cx="104" cy="148" rx="7" ry="4" fill="${detail}" opacity=".5"/><path d="M72,140 L126,190 M128,140 L74,190" stroke="#1d2116" stroke-width="5"/><rect x="88" y="160" width="24" height="16" rx="3" fill="#2c3326" stroke="#111" stroke-width="1.5"/>`);
      break;
    case 'estilinguero':
      parts.push(`<path d="M86,135 Q100,146 114,135" stroke="${accent}" stroke-width="6" fill="none"/><text x="100" y="178" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="22" fill="${detail}">10</text><path d="M68,140 L64,150 M132,140 L136,150" stroke="${accent}" stroke-width="5"/>`);
      break;
    case 'espartano':
      parts.push(`<path d="M70,140 Q100,132 130,140 L132,184 Q100,190 68,184 Z" fill="${look.armor ? main : '#c99a3b'}" stroke="#6e4c14" stroke-width="2"/><path d="M88,154 q12,6 24,0 M90,166 q10,4 20,0 M100,142 v40" stroke="#7a5a1e" stroke-width="2" fill="none"/>`);
      break;
    case 'viking':
      parts.push(`<path d="M64,140 Q78,126 100,134 Q122,126 136,140 Q130,152 100,148 Q70,152 64,140Z" fill="#d9c7a3" stroke="#8a7656" stroke-width="2"/><rect x="64" y="178" width="72" height="9" fill="#3b2a1d"/><circle cx="100" cy="182" r="7" fill="${accent}" stroke="#555" stroke-width="2"/><path d="M84,156 l6,10 M110,158 l6,10" stroke="${shadeColor(main, -0.3)}" stroke-width="3"/>`);
      break;
    case 'lutador':
      parts.push(`<path d="M80,134 Q100,150 120,134" fill="${skin}"/><path d="M72,138 L80,134 M128,138 L120,134" stroke="${skin}" stroke-width="8"/><text x="100" y="176" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="13" fill="#fff">MMA</text>`);
      break;
    case 'enfermeira':
      parts.push(`<path d="M86,136 L100,150 L114,136" fill="none" stroke="${accent}" stroke-width="4"/><rect x="92" y="156" width="16" height="16" rx="2" fill="#fff"/><path d="M100,158 v12 M94,164 h12" stroke="${detail}" stroke-width="5"/><rect x="66" y="178" width="68" height="6" fill="${accent}"/>`);
      break;
    case 'maga':
      parts.push(`<path d="M84,136 L100,160 L116,136" fill="${accent}"/><path d="M100,160 L100,196" stroke="${accent}" stroke-width="4"/>${star(82, 172, 5, accent)}${star(120, 160, 4, accent)}`);
      break;
    case 'bruxa':
      parts.push(`<path d="M84,136 L100,154 L116,136" fill="${accent}"/><rect x="66" y="176" width="68" height="8" fill="${detail}"/><rect x="94" y="174" width="12" height="12" fill="none" stroke="${accent}" stroke-width="3"/>`);
      break;
    case 'casual':
      if (look.hero === 'byle') parts.push(`<path d="M80,140 Q100,160 120,140" stroke="${detail}" stroke-width="3" fill="none"/><path d="M92,150 v22 M108,150 v22" stroke="#ddd" stroke-width="2"/><rect x="82" y="174" width="36" height="14" rx="4" fill="${accent}"/>`);
      else if (look.hero === 'letron') parts.push(`<path d="M80,134 Q100,150 120,134" fill="${skin}"/><text x="100" y="178" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="22" fill="#fff">6</text>`);
      else parts.push(`<path d="M88,134 Q100,144 112,134" stroke="#ccc" stroke-width="3" fill="none"/><circle cx="100" cy="166" r="9" fill="${detail}"/>`);
      break;
  }
  if (look.armor) parts.push(armorOverlay(look.armor.style, look.armor.main, look.armor.accent));

  // ---- Head
  parts.push(`<rect x="90" y="124" width="20" height="16" fill="${shade}"/>`);
  parts.push(`<circle cx="57" cy="96" r="9" fill="${skin}" stroke="${shade}" stroke-width="2"/>`);
  parts.push(`<ellipse cx="100" cy="90" rx="45" ry="45" fill="${skin}" stroke="${shade}" stroke-width="2"/>`);
  // hair (behind hat)
  parts.push(hairSVG(look.hero, id, hatStyle));
  // face
  parts.push(faceSVG(look));
  if (look.hero === 'letron') parts.push(`<path d="M58,96 Q60,136 100,140 Q140,136 142,96 Q134,122 100,126 Q66,122 58,96Z" fill="${H.hair}"/><path d="M90,116 Q104,110 118,116 Q104,120 90,116Z" fill="${H.hair}"/>`);
  // hat
  if (hatStyle) parts.push(hatSVG(hatStyle, hatMain, hatAccent, look.hero, cls));

  // ---- Front arm + weapon
  const weapon = cls === 'casual' ? '' : weaponSVG(cls);
  const wGroup = look.weaponGlow ? `<g filter="url(#glow${id})" style="color:${look.weaponGlow}"><g opacity="1">${weapon}</g></g>` : weapon;
  const frontArm = `<path d="M126,146 Q144,160 150,176" stroke="${sleeve}" stroke-width="17" stroke-linecap="round" fill="none"/>`;
  const hand = cls === 'lutador'
    ? `<circle cx="154" cy="180" r="14" fill="#c4232e" stroke="#7a0d14" stroke-width="2"/><path d="M146,174 q8,-6 16,0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`
    : `<circle cx="152" cy="179" r="8.5" fill="${skin}" stroke="${shade}" stroke-width="1.5"/>`;
  if (cls === 'sniper' || cls === 'estilinguero') parts.push(frontArm, wGroup, hand);
  else parts.push(frontArm, hand, wGroup);
  if (look.weaponGlow) parts.push(`<circle cx="152" cy="178" r="26" fill="${look.weaponGlow}" opacity=".18"/>`);

  // ---- Status overlays
  if (look.sleepy) parts.push(`<text x="140" y="40" font-size="22" font-weight="bold" fill="#9fd8ff" font-family="Arial">z</text><text x="154" y="22" font-size="28" font-weight="bold" fill="#9fd8ff" font-family="Arial">Z</text>`);

  const scale = H.scale;
  const inner = `<g transform="translate(100 252) scale(${scale}) translate(-100 -252)">${parts.join('')}</g>`;
  const vb = look.crop === 'head' ? '40 18 120 120' : '-20 -30 240 290';
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="hero-svg"><defs>${defs.join('')}</defs>${inner}</svg>`;
}

function faceSVG(look: HeroLook): string {
  const eyeCol = look.hero === 'byle' ? '#4d9bd1' : look.hero === 'letron' ? '#3b2416' : '#5a3a1e';
  if (look.ko) {
    return `<path d="M82,88 l12,12 M94,88 l-12,12 M114,88 l12,12 M126,88 l-12,12" stroke="#333" stroke-width="3.5" stroke-linecap="round"/><path d="M98,120 q8,-6 16,0" stroke="#7a3a2a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  if (look.sleepy) {
    return `<path d="M80,96 q8,6 16,0 M112,96 q8,6 16,0" stroke="#333" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="106" cy="118" rx="5" ry="4" fill="#7a3a2a"/>`;
  }
  const eye = (cx: number) => `<g class="eye"><ellipse cx="${cx}" cy="94" rx="9" ry="11" fill="#fff" stroke="#2b1d14" stroke-width="2"/><circle cx="${cx + 2}" cy="96" r="6.5" fill="${eyeCol}"/><circle cx="${cx + 2}" cy="96" r="3.2" fill="#111"/><circle cx="${cx + 4.5}" cy="92" r="2.4" fill="#fff"/></g>`;
  const brows = look.hero === 'byle'
    ? `<path d="M78,78 q10,-3 18,1 M110,79 q10,-4 18,0" stroke="#1c1b22" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<path d="M77,78 q10,-6 20,0 M109,78 q10,-6 20,0" stroke="${look.hero === 'neymur' ? '#2a1d14' : '#1a1210'}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const mouth = look.hero === 'byle'
    ? `<path d="M98,118 q8,3 16,-1" stroke="#a0525a" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : look.hero === 'neymur'
      ? `<path d="M94,114 q12,14 24,0 Z" fill="#7a2a2a"/><path d="M96,115 h20 v3 h-20z" fill="#fff"/>`
      : `<path d="M94,116 q12,8 24,0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return `${eye(88)}${eye(120)}${brows}<path d="M108,102 q4,6 0,8" stroke="rgba(0,0,0,.35)" stroke-width="2" fill="none"/>${mouth}<ellipse cx="76" cy="110" rx="7" ry="4" fill="#ff8080" opacity=".25"/><ellipse cx="132" cy="110" rx="7" ry="4" fill="#ff8080" opacity=".25"/>`;
}

const COVER = ['elmo_espartano', 'elmo_viking', 'capacete', 'capuz', 'gorro', 'cartola', 'chapeu_maga', 'chapeu_bruxa', 'palha', 'touca', 'boina', 'bone', 'bone_tras'];

function hairSVG(hero: HeroId, id: number, hat: string | null): string {
  const H = HEROES[hero];
  const covered = hat && COVER.includes(hat);
  if (hero === 'neymur') {
    let s = `<path d="M55,86 Q52,42 100,38 Q148,42 145,86 Q138,62 100,60 Q62,62 55,86Z" fill="${H.hair}"/>`;
    if (!covered) s += `<path d="M74,58 L80,26 L90,48 L98,14 L106,46 L116,22 L120,46 L130,34 L126,62 Q100,52 74,58Z" fill="url(#hg${id})" stroke="#1a120c" stroke-width="1.5"/>`;
    return s;
  }
  if (hero === 'letron') return `<path d="M56,84 Q54,40 100,38 Q146,40 144,84 Q138,60 100,56 Q62,60 56,84Z" fill="${H.hair}"/>`;
  // byle bangs
  return `<path d="M54,86 Q52,32 100,32 Q148,32 146,86 Q134,60 116,60 Q112,74 100,72 Q86,62 70,66 Q60,72 54,86Z" fill="url(#hg${id})"/>`;
}

function hatSVG(style: string, main?: string, accent?: string, _hero?: HeroId, cls?: string): string {
  switch (style) {
    case 'capuz': {
      const c = main ?? CLASSES.arqueiro.colors.main;
      return `<path d="M50,100 Q44,30 100,30 Q156,30 150,100 Q146,64 100,58 Q56,62 50,100Z" fill="${c}" stroke="${shadeColor(c, -0.4)}" stroke-width="2"/><path d="M50,100 Q40,130 72,140" stroke="${c}" stroke-width="10" fill="none"/>`;
    }
    case 'boina': {
      const c = main ?? '#2c3a22';
      return `<ellipse cx="96" cy="50" rx="52" ry="18" fill="${c}" stroke="#111" stroke-width="2" transform="rotate(-8 96 50)"/><circle cx="96" cy="34" r="4" fill="${c}"/><rect x="66" y="62" width="70" height="10" rx="4" fill="#1d2116"/><circle cx="84" cy="67" r="7" fill="#9fd8ff" stroke="#333" stroke-width="2"/><circle cx="116" cy="67" r="7" fill="#9fd8ff" stroke="#333" stroke-width="2"/>`;
    }
    case 'bone_tras': case 'bone': {
      const c = main ?? (cls === 'estilinguero' ? '#2a9d4b' : '#e23b3b');
      const brim = style === 'bone_tras' ? `<path d="M58,62 Q30,62 26,74 Q44,76 62,70Z" fill="${shadeColor(c, -0.2)}"/>` : `<path d="M140,62 Q170,62 176,74 Q156,78 138,70Z" fill="${shadeColor(c, -0.2)}"/>`;
      return `<path d="M54,70 Q54,32 100,32 Q146,32 146,70 Z" fill="${c}" stroke="${shadeColor(c, -0.4)}" stroke-width="2"/>${brim}<circle cx="100" cy="34" r="4" fill="${accent ?? '#fff'}"/><path d="M100,34 v34" stroke="${shadeColor(c, -0.25)}" stroke-width="2"/>`;
    }
    case 'elmo_espartano': {
      const c = main ?? '#c99a3b';
      return `<path d="M100,40 Q60,-2 40,40 Q70,18 100,40Z" fill="${accent ?? '#b3262b'}"/><path d="M100,42 Q70,-6 100,-10 Q130,-6 100,42Z" fill="${accent ?? '#b3262b'}" stroke="#5c1010" stroke-width="2"/><path d="M52,96 Q46,36 100,34 Q154,36 148,96 L136,96 L134,76 L120,76 L118,110 L110,110 L110,70 L90,70 L90,110 L82,110 L80,76 L66,76 L64,110 L54,110Z" fill="${c}" stroke="#6e4c14" stroke-width="2"/>`;
    }
    case 'elmo_viking': {
      const c = main ?? '#9aa4ad';
      return `<path d="M58,56 Q30,50 26,18 Q46,40 62,44Z" fill="#f0e6cc" stroke="#9a8a66" stroke-width="2"/><path d="M142,56 Q170,50 174,18 Q154,40 138,44Z" fill="#f0e6cc" stroke="#9a8a66" stroke-width="2"/><path d="M54,74 Q54,30 100,30 Q146,30 146,74 Z" fill="${c}" stroke="#4d5560" stroke-width="2"/><rect x="52" y="66" width="96" height="10" rx="3" fill="${accent ?? '#6c7680'}"/><rect x="96" y="66" width="8" height="34" rx="2" fill="${accent ?? '#6c7680'}"/>`;
    }
    case 'faixa': {
      const c = main ?? '#c4232e';
      return `<path d="M55,70 Q100,58 145,70 L144,80 Q100,68 56,80Z" fill="${c}"/><path d="M56,74 Q40,86 34,104 M58,76 Q46,94 46,112" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    }
    case 'touca': {
      const c = main ?? '#ffffff';
      return `<path d="M64,56 Q100,26 136,56 L132,66 Q100,54 68,66Z" fill="${c}" stroke="#b7c1d6" stroke-width="2"/><path d="M100,36 v14 M93,43 h14" stroke="${accent ?? '#e2453f'}" stroke-width="4"/>`;
    }
    case 'chapeu_maga': {
      const c = main ?? '#3b3f9e';
      return `<path d="M100,-20 Q108,30 150,62 Q100,74 50,62 Q90,30 100,-20Z" fill="${c}" stroke="${shadeColor(c, -0.4)}" stroke-width="2"/><ellipse cx="100" cy="62" rx="58" ry="10" fill="${c}" stroke="${shadeColor(c, -0.4)}" stroke-width="2"/><path d="M60,56 Q100,66 140,56 L138,48 Q100,58 62,48Z" fill="${accent ?? '#f2c94c'}"/>${star(100, 20, 7, accent ?? '#f2c94c')}`;
    }
    case 'chapeu_bruxa': {
      const c = main ?? '#2b2236';
      return `<path d="M100,-16 Q130,-24 140,-6 Q118,-10 112,8 Q120,40 140,60 Q100,70 60,60 Q86,30 100,-16Z" fill="${c}" stroke="#000" stroke-width="2"/><ellipse cx="100" cy="62" rx="66" ry="11" fill="${c}" stroke="#000" stroke-width="2"/><path d="M68,54 Q100,62 132,54 L130,46 Q100,54 70,46Z" fill="#a06bd6"/><rect x="92" y="44" width="14" height="12" fill="none" stroke="${accent ?? '#7ee07a'}" stroke-width="3"/>`;
    }
    case 'gorro': {
      const c = main ?? '#5a7bd8';
      return `<path d="M54,72 Q54,24 100,24 Q146,24 146,72Z" fill="${c}" stroke="${shadeColor(c, -0.35)}" stroke-width="2"/><rect x="52" y="62" width="96" height="14" rx="6" fill="${accent ?? '#fff'}"/><circle cx="100" cy="20" r="11" fill="${accent ?? '#fff'}"/><path d="M70,40 v20 M86,32 v28 M100,30 v30 M114,32 v28 M130,40 v20" stroke="${shadeColor(c, -0.2)}" stroke-width="3"/>`;
    }
    case 'palha': {
      const c = main ?? '#e8c46a';
      return `<ellipse cx="100" cy="62" rx="74" ry="14" fill="${c}" stroke="#a8862e" stroke-width="2"/><path d="M62,62 Q62,26 100,26 Q138,26 138,62Z" fill="${c}" stroke="#a8862e" stroke-width="2"/><rect x="62" y="50" width="76" height="9" fill="${accent ?? '#c0392b'}"/>`;
    }
    case 'tiara': {
      const c = main ?? '#ff8fc0';
      let s = `<path d="M58,66 Q100,40 142,66" stroke="#4caf50" stroke-width="4" fill="none"/>`;
      for (const [x, y] of [[62, 62], [78, 52], [100, 47], [122, 52], [138, 62]]) s += flower(x, y, 7, c, accent ?? '#fff07a');
      return s;
    }
    case 'capacete': {
      const c = main ?? '#a7b0ba';
      return `<path d="M52,92 Q46,30 100,30 Q154,30 148,92 L138,92 L136,70 L64,70 L62,92Z" fill="${c}" stroke="#4d5560" stroke-width="2"/><path d="M100,30 v40" stroke="${accent ?? '#6c7680'}" stroke-width="6"/><circle cx="70" cy="56" r="3" fill="#555"/><circle cx="130" cy="56" r="3" fill="#555"/>`;
    }
    case 'cartola': {
      const c = main ?? '#23202b';
      return `<ellipse cx="100" cy="60" rx="58" ry="10" fill="${c}"/><rect x="68" y="-4" width="64" height="64" rx="6" fill="${c}" stroke="#000" stroke-width="2"/><rect x="68" y="40" width="64" height="10" fill="${accent ?? '#c0392b'}"/>${star(120, 16, 5, '#f2c94c')}`;
    }
    case 'coroa': {
      const c = main ?? '#ffcf3f';
      return `<path d="M60,60 L56,20 L78,42 L100,10 L122,42 L144,20 L140,60 Z" fill="${c}" stroke="#a87a10" stroke-width="2.5"/><circle cx="100" cy="44" r="7" fill="${accent ?? '#e2453f'}"/><circle cx="74" cy="50" r="4.5" fill="#4fa3ff"/><circle cx="126" cy="50" r="4.5" fill="#6ee06a"/><circle cx="56" cy="20" r="4" fill="${c}"/><circle cx="100" cy="10" r="4" fill="${c}"/><circle cx="144" cy="20" r="4" fill="${c}"/>`;
    }
  }
  return '';
}

function weaponSVG(cls: string): string {
  switch (cls) {
    case 'arqueiro':
      return `<path d="M148,104 Q194,178 148,252" stroke="#7a4a24" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M148,104 Q194,178 148,252" stroke="currentColor" stroke-width="2" fill="none" opacity=".6"/><line x1="148" y1="104" x2="148" y2="252" stroke="#eee" stroke-width="1.5"/>`;
    case 'sniper':
      return `<g><rect x="104" y="166" width="40" height="14" rx="4" fill="#5a3a20" stroke="#2a1a0e" stroke-width="2"/><rect x="140" y="168" width="60" height="10" rx="2" fill="#3a3f44" stroke="#111" stroke-width="2"/><rect x="196" y="170" width="22" height="5" fill="#222"/><rect x="146" y="154" width="30" height="10" rx="4" fill="#222"/><circle cx="176" cy="159" r="4" fill="#7fdcff"/><path d="M150,178 l-4,14 h8 z" fill="#222"/></g>`;
    case 'estilinguero':
      return `<g><path d="M154,188 L154,206" stroke="#7a4a24" stroke-width="8" stroke-linecap="round"/><path d="M154,190 L142,160 M154,190 L168,160" stroke="#7a4a24" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M142,160 Q130,176 120,172 Q130,166 168,160" stroke="#d84a4a" stroke-width="3" fill="none"/><circle cx="122" cy="171" r="5" fill="#8a8a8a"/></g>`;
    case 'espartano':
      return `<line x1="156" y1="44" x2="156" y2="250" stroke="#7a4a1e" stroke-width="6" stroke-linecap="round"/><path d="M156,14 L166,46 L156,54 L146,46Z" fill="#d8c07a" stroke="#6e4c14" stroke-width="2"/><path d="M156,14 L166,46 L156,54 L146,46Z" fill="currentColor" opacity=".25"/>`;
    case 'viking':
      return `<line x1="140" y1="214" x2="178" y2="110" stroke="#6e4a2a" stroke-width="7" stroke-linecap="round"/><path d="M170,104 Q204,96 206,130 Q190,126 176,134 Z" fill="#c9d1d8" stroke="#4d5560" stroke-width="2.5"/><path d="M174,118 Q150,104 152,82 Q166,98 180,106Z" fill="#c9d1d8" stroke="#4d5560" stroke-width="2.5"/><path d="M170,104 Q204,96 206,130" stroke="currentColor" stroke-width="3" fill="none" opacity=".5"/>`;
    case 'lutador':
      return `<path d="M144,170 h20" stroke="#d9c07a" stroke-width="3" opacity=".8"/>`;
    case 'enfermeira':
      return `<g transform="rotate(12 160 170)"><rect x="146" y="140" width="34" height="44" rx="3" fill="#a8723c" stroke="#5a3a1a" stroke-width="2"/><rect x="150" y="148" width="26" height="32" fill="#fff"/><rect x="156" y="136" width="14" height="8" rx="2" fill="#bbb"/><path d="M154,156 h18 M154,162 h18 M154,168 h12" stroke="#4fa3d9" stroke-width="2"/><path d="M160,150 v8 M156,154 h8" stroke="#e2453f" stroke-width="2.5"/></g>`;
    case 'maga':
      return `<line x1="160" y1="60" x2="152" y2="250" stroke="#7a4a24" stroke-width="7" stroke-linecap="round"/><path d="M148,66 Q160,30 176,58" stroke="#c99a3b" stroke-width="4" fill="none"/><circle cx="162" cy="52" r="14" fill="#9fd8ff" stroke="#2a6fb0" stroke-width="2.5"/><circle cx="162" cy="52" r="14" fill="currentColor" opacity=".3"/><circle cx="157" cy="47" r="4" fill="#fff"/>`;
    case 'bruxa':
      return `<line x1="120" y1="236" x2="180" y2="84" stroke="#6e4a2a" stroke-width="6" stroke-linecap="round"/><path d="M116,222 L96,254 L112,252 L106,264 L124,250 L128,262 L134,244 L140,254 L134,228 Z" fill="#d9b45a" stroke="#8a6a2a" stroke-width="2"/><rect x="118" y="220" width="16" height="10" rx="2" fill="#a06bd6" transform="rotate(22 126 225)"/>`;
  }
  return '';
}

function armorOverlay(style: string, main: string, accent: string): string {
  switch (style) {
    case 'placas':
      return `<path d="M70,142 Q100,134 130,142 L132,160 Q100,154 68,160Z M68,164 Q100,158 132,164 L134,180 Q100,174 66,180Z" fill="${accent}" opacity=".65"/><circle cx="72" cy="146" r="10" fill="${main}" stroke="${accent}" stroke-width="2"/><circle cx="128" cy="146" r="10" fill="${main}" stroke="${accent}" stroke-width="2"/>`;
    case 'couro':
      return `<path d="M100,134 V196" stroke="${accent}" stroke-width="3"/><path d="M84,134 L94,152 M116,134 L106,152" stroke="${accent}" stroke-width="5"/>`;
    case 'tunica':
      return `<path d="M70,190 l6,10 l6,-10 l6,10 l6,-10 l6,10 l6,-10 l6,10 l6,-10 l6,10 l6,-10" stroke="${accent}" stroke-width="3" fill="none"/><path d="M76,150 q6,-8 12,0 q-6,8 -12,0z M110,164 q6,-8 12,0 q-6,8 -12,0z" fill="${accent}"/>`;
    case 'manto':
      return `<path d="M86,136 L100,158 L114,136" fill="${accent}" opacity=".9"/>${star(80, 170, 4, accent)}${star(120, 178, 4, accent)}`;
    case 'moletom':
      return `<path d="M76,136 Q100,150 124,136 Q120,128 100,130 Q80,128 76,136Z" fill="${shadeColor(main, -0.2)}"/><path d="M94,140 v18 M106,140 v18" stroke="${accent}" stroke-width="2.5"/><rect x="80" y="172" width="40" height="16" rx="5" fill="${shadeColor(main, -0.15)}"/>${star(100, 160, 6, accent)}`;
  }
  return '';
}

export function star(cx: number, cy: number, r: number, color: string): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${color}"/>`;
}

export function flower(x: number, y: number, r: number, petal: string, center: string): string {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5;
    s += `<circle cx="${(x + Math.cos(a) * r * 0.7).toFixed(1)}" cy="${(y + Math.sin(a) * r * 0.7).toFixed(1)}" r="${(r * 0.55).toFixed(1)}" fill="${petal}"/>`;
  }
  return s + `<circle cx="${x}" cy="${y}" r="${(r * 0.4).toFixed(1)}" fill="${center}"/>`;
}

export function shadeColor(hex: string, amt: number): string {
  const m = hex.replace('#', '');
  const n = parseInt(m.length === 3 ? m.split('').map((c) => c + c).join('') : m, 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  r = f(r); g = f(g); b = f(b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
