import { OL, Pic, Pt, eye, lock, mix, smooth, sparkle, star } from './kit';
import { neymurBow, letronSpear, letronShield, byleStaff } from './weapons3';

export type C3 = { light: string; base: string; dark: string };
export const C = (light: string, base: string, dark: string): C3 => ({ light, base, dark });

export const SK = {
  neymur: C('#f2c8a0', '#c98d62', '#8a5434'),
  letron: C('#9c6c4c', '#6a4230', '#3a2016'),
  byle: C('#fff4ee', '#f4dccd', '#cfa594'),
};

const FACE = 'M128,90 C126,60 146,42 170,42 C194,42 210,60 210,88 C210,110 204,126 192,138 C184,146 176,150 170,150 C162,150 152,144 144,136 C134,124 130,108 128,90Z';

export function grad(p: Pic, c: C3, dir: 'h' | 'v' | 'd' = 'h') {
  return dir === 'h' ? p.lin([c.light, c.base, c.dark], 0, 0, 1, 0) : dir === 'v' ? p.lin([c.light, c.base, c.dark]) : p.lin([c.light, c.base, c.dark], 0, 0, 1, 1);
}

export function stitch(p: Pic, d: string, color = 'rgba(255,230,180,.75)') {
  p.add(`<path d="${d}" stroke="${color}" stroke-width="1.6" stroke-dasharray="4 3" fill="none" stroke-linecap="round"/>`);
}
export function rivet(p: Pic, x: number, y: number, r = 2.6) {
  p.add(`<circle cx="${x}" cy="${y}" r="${r}" fill="${p.rad(['#fff6c8', '#e0b040', '#7a5210'], 0.35, 0.3, 0.8)}" stroke="${OL}" stroke-width="1"/>`);
}

export function head(p: Pic, sk: C3, o: { iris: string; fem?: boolean; mouth: 'grin' | 'smirk' | 'calm'; brow: string; lashes?: boolean }) {
  // neck
  p.tube([[164, 140, 22], [165, 158, 21], [166, 176, 23]], sk, { hi: false });
  p.add(`<path d="M154,150 Q166,166 178,150 L178,164 Q166,174 154,164Z" fill="${sk.dark}" opacity=".55"/>`);
  // ear
  p.shape('M140,94 C126,86 120,108 130,120 C136,128 144,124 146,116Z', grad(p, sk, 'h'), { ol: 2.4 });
  p.line('M134,100 C128,104 130,114 136,116', sk.dark, 2);
  // face
  p.shape(FACE, p.rad([sk.light, sk.base, sk.base], 0.32, 0.28, 0.85), {
    ol: 2.8,
    shadeD: 'M212,96 C208,126 194,146 170,154 C154,156 142,150 134,140 C160,148 190,138 206,110Z', shade: hexA(sk.dark, 0.45),
    hiD: 'M134,82 C134,62 148,50 164,48 C150,58 140,70 138,90Z', hi: 'rgba(255,255,255,.25)',
  });
  p.add(`<ellipse cx="156" cy="122" rx="9" ry="4.5" fill="#ff6f7f" opacity="${o.fem ? 0.35 : 0.16}"/><ellipse cx="200" cy="120" rx="5" ry="4" fill="#ff6f7f" opacity="${o.fem ? 0.3 : 0.14}"/>`);
  eye(p, 159, 100, 9.5, 12, o.iris, { fem: o.fem, lash: o.fem ? 3.8 : 3.3 });
  eye(p, 191, 98, 7, 11.5, o.iris, { fem: o.fem, lash: o.fem ? 3.5 : 3 });
  p.add(`<path d="M146,82 C154,76 166,76 172,80 C164,80 154,82 148,86Z" fill="${o.brow}" stroke="${o.brow}" stroke-width="1.6" stroke-linejoin="round"/><path d="M184,79 C190,75 198,76 203,80 C197,79 190,80 186,82Z" fill="${o.brow}" stroke="${o.brow}" stroke-width="1.6"/>`);
  p.line('M199,107 Q203,113 198,116', mix(sk.dark, -0.15), 1.8);
  p.add(`<path d="M196,116 q3,1 5,-1" stroke="rgba(255,255,255,.5)" stroke-width="1.4" fill="none"/>`);
  if (o.mouth === 'grin') {
    p.shape('M180,126 C186,136 198,135 202,125 C194,128 186,128 180,126Z', '#5a1a1a', { ol: 1.8 });
    p.add('<path d="M182,127 C188,129 196,129 201,126 L200,129 C194,131 187,131 183,129Z" fill="#fff"/>');
  } else if (o.mouth === 'smirk') {
    p.line('M184,130 C190,132 197,130 202,125', '#a04a5a', 2.4);
  } else p.line('M184,129 C190,132 196,131 200,127', mix(sk.dark, -0.35), 2.4);
}

export function hexA(h: string, a: number) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }

export function boot(p: Pic, x: number, top: number, c: C3, cuff: C3, gold = true) {
  const d = `M${x - 15},${top} C${x - 16},${top + 30} ${x - 14},${top + 52} ${x - 13},${top + 60} C${x - 16},${top + 66} ${x - 18},${top + 72} ${x - 16},${top + 78} L${x + 34},${top + 78} C${x + 36},${top + 68} ${x + 26},${top + 62} ${x + 14},${top + 58} C${x + 15},${top + 40} ${x + 16},${top + 20} ${x + 16},${top}Z`;
  p.shape(d, grad(p, c, 'h'), { ol: 2.6, shadeD: `M${x + 4},${top} L${x + 20},${top} L${x + 20},${top + 80} L${x + 6},${top + 80}Z`, shade: 'rgba(0,0,0,.22)', hiD: `M${x - 12},${top + 4} h5 v54 h-5z`, hi: 'rgba(255,255,255,.22)' });
  p.add(`<path d="M${x - 17},${top + 78} L${x + 35},${top + 78} L${x + 34},${top + 84} L${x - 16},${top + 84}Z" fill="#241610" stroke="${OL}" stroke-width="2"/>`);
  p.shape(`M${x - 19},${top - 8} C${x - 8},${top - 14} ${x + 10},${top - 14} ${x + 20},${top - 8} L${x + 18},${top + 10} C${x + 8},${top + 6} ${x - 8},${top + 6} ${x - 18},${top + 10}Z`, grad(p, cuff, 'h'), { ol: 2.4 });
  stitch(p, `M${x - 16},${top + 4} C${x - 6},${top} ${x + 8},${top} ${x + 16},${top + 4}`);
  for (const yy of [top + 26, top + 46]) {
    p.add(`<path d="M${x - 15},${yy} L${x + 15},${yy - 2}" stroke="${OL}" stroke-width="7"/><path d="M${x - 15},${yy} L${x + 15},${yy - 2}" stroke="${mix(c.dark, -0.2)}" stroke-width="4.5"/>`);
    if (gold) p.add(`<rect x="${x + 2}" y="${yy - 5}" width="8" height="7" rx="1.5" fill="#e8c060" stroke="${OL}" stroke-width="1.2"/>`);
  }
}

export function hand(p: Pic, x: number, y: number, c: C3, r = 10) {
  p.shape(`M${x - r},${y - r * 0.4} C${x - r},${y - r * 1.2} ${x + r * 0.9},${y - r * 1.2} ${x + r},${y - r * 0.2} C${x + r * 1.1},${y + r * 0.8} ${x + r * 0.2},${y + r * 1.2} ${x - r * 0.4},${y + r} C${x - r * 1.1},${y + r * 0.7} ${x - r * 1.1},${y + r * 0.2} ${x - r},${y - r * 0.4}Z`, grad(p, c, 'd'), { ol: 2.3 });
  p.line(`M${x - r * 0.3},${y - r * 0.6} L${x + r * 0.7},${y - r * 0.6} M${x - r * 0.3},${y} L${x + r * 0.8},${y} M${x - r * 0.2},${y + r * 0.55} L${x + r * 0.6},${y + r * 0.55}`, mix(c.dark, -0.1), 1.4);
}

// =============================================================================
export function neymur3(): string {
  const p = new Pic();
  const sk = SK.neymur;
  const green = C('#8fe07a', '#3c9a48', '#1d5228');
  const cloak = C('#5fb85a', '#2f7a3a', '#143a1c');
  const leather = C('#d08a58', '#8a5228', '#45240e');
  const leatherD = C('#9a6036', '#5e3418', '#2e1608');
  const pants = C('#9a8a64', '#5e5238', '#2e2618');
  const gold = C('#fff2b0', '#e8b848', '#8a5e10');
  const hair = ['#1a100a', '#3a2414', '#c48a30', '#ffe58a'];

  p.add('<ellipse cx="172" cy="462" rx="92" ry="12" fill="rgba(0,0,0,.3)"/>');
  // ---- cloak behind
  p.shape('M138,178 C116,220 104,300 100,382 L112,372 L120,392 L132,376 L142,396 L152,378 L160,390 C162,320 168,240 176,182Z', grad(p, cloak, 'h'), {
    ol: 2.8, shadeD: 'M134,240 C128,300 126,350 124,392 L100,392 L104,240Z', shade: 'rgba(0,20,0,.3)',
  });
  p.line('M128,220 C120,280 116,330 114,376 M150,214 C146,276 144,330 146,384', 'rgba(0,30,0,.4)', 2.4);
  p.add(`<path d="M102,378 L112,372 L120,392 L132,376 L142,396 L152,378 L160,390" stroke="${gold.base}" stroke-width="2.5" fill="none" opacity=".8"/>`);
  // ---- quiver
  p.add('<g transform="rotate(-26 146 186)">');
  for (const [x, c] of [[134, '#f4f0e4'], [142, '#d94a3a'], [150, '#f4f0e4'], [158, '#3a8ad0']] as [number, string][]) {
    p.line(`M${x},128 L${x},96`, '#8a6a3a', 2.4);
    p.shape(`M${x - 5},104 L${x},86 L${x + 5},104 L${x},110Z`, c, { ol: 1.8 });
  }
  p.shape('M126,124 H166 C168,170 166,210 162,232 C152,238 140,238 130,232 C126,200 124,160 126,124Z', grad(p, leather, 'h'), { ol: 2.6 });
  p.shape('M124,118 H168 V132 H124Z', grad(p, gold, 'v'), { ol: 2.2 });
  p.add(`<path d="M128,170 H164 M128,206 H162" stroke="${gold.base}" stroke-width="4"/>`);
  stitch(p, 'M130,140 V226 M162,140 V226');
  p.add('</g>');
  // ---- back arm
  p.tube([[140, 184, 26], [132, 208, 23], [126, 232, 20]], green);
  p.tube([[126, 232, 20], [124, 256, 19], [125, 276, 16]], leather);
  p.add(`<path d="M118,246 L132,244 M118,262 L132,262" stroke="${leatherD.dark}" stroke-width="3"/>`);
  rivet(p, 126, 246); rivet(p, 126, 262);
  hand(p, 126, 286, C('#6a4a2a', '#4a3018', '#24160a'), 10);
  // ---- back leg
  p.tube([[150, 258, 30], [144, 300, 27], [140, 340, 22]], pants);
  p.tube([[140, 340, 21], [137, 372, 18], [135, 392, 17]], pants);
  boot(p, 134, 372, leatherD, leather);
  // ---- front leg
  p.tube([[184, 258, 31], [190, 298, 28], [194, 338, 23]], pants);
  p.tube([[194, 338, 22], [198, 370, 19], [200, 392, 18]], pants);
  p.add(`<ellipse cx="194" cy="338" rx="12" ry="8" fill="${leather.base}" stroke="${OL}" stroke-width="2.2"/>`);
  boot(p, 200, 374, leatherD, leather);
  // ---- torso (tunic)
  const torso = 'M134,182 C146,168 186,166 200,176 C206,200 204,228 198,252 C184,262 150,262 138,252 C130,228 128,204 134,182Z';
  p.shape(torso, grad(p, green, 'h'), { ol: 2.8 });
  // tunic skirt
  p.shape('M136,250 L132,304 L148,296 L158,312 L170,298 L182,312 L192,296 L206,304 L200,250Z', grad(p, green, 'h'), { ol: 2.6, shadeD: 'M178,250 L210,250 L210,314 L176,314Z', shade: 'rgba(0,30,0,.3)' });
  p.add(`<path d="M132,302 L148,294 L158,310 L170,296 L182,310 L192,294 L206,302" stroke="${gold.base}" stroke-width="3" fill="none"/>`);
  p.line('M150,262 L148,294 M170,262 L170,296 M190,262 L192,294', 'rgba(0,40,0,.4)', 2);
  // leather cuirass
  p.shape('M138,188 C150,178 184,176 198,186 C202,206 200,224 196,240 C182,246 152,246 140,240 C134,222 134,206 138,188Z', grad(p, leather, 'h'), {
    ol: 2.6, hiD: 'M140,192 C146,186 152,184 158,182 C152,200 150,220 152,240 L140,240Z', hi: 'rgba(255,255,255,.18)',
  });
  stitch(p, 'M142,194 C152,186 182,184 194,192 M142,236 C156,242 180,242 194,236');
  p.line('M168,186 L168,240', OL, 2.4);
  for (let i = 0; i < 4; i++) p.add(`<path d="M162,${196 + i * 11} L174,${202 + i * 11} M174,${196 + i * 11} L162,${202 + i * 11}" stroke="#e8d2a0" stroke-width="1.8"/>`);
  // collar / hood rim
  p.shape('M140,182 C142,164 192,160 200,178 C192,190 150,192 140,182Z', grad(p, cloak, 'v'), { ol: 2.6 });
  p.add(`<path d="M146,180 C158,186 184,186 196,178" stroke="${gold.base}" stroke-width="2.4" fill="none"/>`);
  // strap + buckle
  p.add(`<path d="M196,184 L142,250" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M196,184 L142,250" stroke="${leatherD.base}" stroke-width="8" stroke-linecap="round"/>`);
  p.shape('M164,214 h14 v14 h-14z', grad(p, gold, 'd'), { ol: 2 });
  // belt + pouch
  p.shape('M136,240 C152,248 184,248 200,238 L200,252 C184,262 152,262 136,252Z', grad(p, leatherD, 'v'), { ol: 2.4 });
  p.shape('M160,240 h16 v16 h-16z', grad(p, gold, 'd'), { ol: 2 });
  p.add(`<rect x="164" y="244" width="8" height="8" fill="${leatherD.dark}"/>`);
  p.shape('M140,248 h18 C160,262 158,274 150,276 C142,276 138,266 140,248Z', grad(p, leather, 'h'), { ol: 2.2 });
  rivet(p, 149, 256, 2.2);
  // pauldron (front shoulder)
  p.shape('M184,172 C198,164 214,172 214,188 C214,196 206,200 198,198 C192,190 188,182 184,172Z', grad(p, leather, 'd'), { ol: 2.6 });
  p.line('M188,176 C198,172 208,178 210,188', gold.base, 2.4);
  rivet(p, 204, 186);
  // ---- head
  neymurHead(p);
  // ---- front arm + bow
  p.tube([[194, 184, 26], [206, 204, 23], [216, 226, 20]], green);
  p.tube([[216, 226, 20], [228, 240, 19], [238, 252, 16]], leather);
  rivet(p, 224, 236); rivet(p, 232, 244);
  neymurBow(p);
  hand(p, 248, 254, C('#6a4a2a', '#4a3018', '#24160a'), 11);
  return p.svg('40 -20 290 500', 'hero3');
}

// =============================================================================
export function letron3(): string {
  const p = new Pic();
  const sk = SK.letron;
  const bronze = C('#fff0b0', '#d9a441', '#7a4a10');
  const red = C('#ff6a5a', '#c22a2a', '#5e0c0c');
  const leather = C('#b06a3a', '#7a3e1a', '#3a1a08');
  p.add('<g transform="translate(170 462) scale(1.1) translate(-170 -462)">');
  p.add('<ellipse cx="172" cy="462" rx="104" ry="13" fill="rgba(0,0,0,.32)"/>');
  // cape
  p.shape('M136,176 C108,230 92,320 84,440 C110,428 136,446 164,432 C158,350 166,260 182,182Z', grad(p, red, 'h'), { ol: 3, shadeD: 'M120,250 C110,330 104,390 100,444 L84,444 L96,250Z', shade: 'rgba(40,0,0,.35)' });
  p.line('M116,240 C106,310 100,370 98,430 M140,236 C134,310 132,370 134,430 M160,230 C156,300 156,370 158,428', 'rgba(60,0,0,.45)', 2.6);
  p.add(`<path d="M86,436 C110,426 136,444 162,432" stroke="${bronze.base}" stroke-width="3" fill="none"/>`);
  // back arm (bare, muscular)
  p.tube([[140, 184, 36], [130, 210, 32], [124, 236, 27]], sk);
  p.tube([[124, 236, 24], [122, 258, 22], [124, 278, 19]], sk);
  p.shape('M112,250 C118,244 132,244 136,252 L134,272 C126,276 116,274 112,268Z', grad(p, leather, 'h'), { ol: 2.2 });
  // back leg
  p.tube([[150, 262, 36], [142, 302, 32], [138, 340, 26]], sk);
  p.tube([[138, 340, 25], [135, 372, 22], [134, 398, 20]], sk);
  p.shape('M120,334 C126,324 150,324 154,336 L150,400 C140,408 126,408 120,400Z', grad(p, bronze, 'h'), { ol: 2.6, hiD: 'M124,336 h6 v62 h-6z', hi: 'rgba(255,255,255,.4)' });
  p.line('M126,350 C134,346 144,346 150,350', bronze.dark, 1.8);
  // sandal back
  p.shape('M116,420 C116,410 156,410 158,420 L160,438 C160,446 114,448 112,440Z', grad(p, leather, 'v'), { ol: 2.4 });
  p.add(`<path d="M120,404 L152,420 M152,404 L120,420" stroke="${leather.dark}" stroke-width="3"/>`);
  // front leg
  p.tube([[188, 262, 37], [196, 300, 33], [200, 338, 27]], sk);
  p.tube([[200, 338, 26], [204, 370, 23], [206, 398, 21]], sk);
  p.shape('M186,332 C192,322 216,322 220,334 L218,400 C208,408 194,408 188,400Z', grad(p, bronze, 'h'), { ol: 2.6, hiD: 'M190,334 h6 v64 h-6z', hi: 'rgba(255,255,255,.4)' });
  p.line('M192,350 C200,346 210,346 216,350', bronze.dark, 1.8);
  p.shape('M184,420 C186,408 224,408 228,420 L242,432 C254,436 252,448 236,448 L186,448 C178,448 180,436 184,428Z', grad(p, leather, 'v'), { ol: 2.4 });
  p.add(`<path d="M190,404 L220,420 M220,404 L190,420" stroke="${leather.dark}" stroke-width="3"/>`);
  // torso: cuirass
  const torso = 'M128,182 C146,164 196,162 212,178 C220,204 216,236 208,262 C190,276 148,276 136,262 C124,236 120,206 128,182Z';
  p.shape(torso, grad(p, bronze, 'h'), { ol: 3, shadeD: 'M190,170 C220,190 218,244 208,270 L230,270 L230,170Z', shade: 'rgba(80,40,0,.32)', hiD: 'M132,188 C138,180 148,174 158,172 C148,198 144,232 146,264 L130,264Z', hi: 'rgba(255,255,255,.32)' });
  p.line('M170,184 C170,210 170,236 170,262', bronze.dark, 2.2);
  p.line('M140,204 C150,216 164,216 168,204 M172,204 C178,216 194,216 204,204', bronze.dark, 2.4);
  p.line('M148,228 C156,232 164,232 168,226 M172,226 C176,232 186,232 194,228 M150,246 C158,250 164,250 168,244 M172,244 C176,250 184,250 192,246', bronze.dark, 2);
  p.add(`<path d="M146,200 C152,212 160,214 166,206" stroke="${bronze.light}" stroke-width="2" fill="none" opacity=".7"/>`);
  // engraved border
  p.add(`<path d="M134,188 C150,176 192,174 206,186" stroke="${bronze.dark}" stroke-width="5" fill="none"/><path d="M134,188 C150,176 192,174 206,186" stroke="${bronze.light}" stroke-width="2" fill="none" stroke-dasharray="3 4"/>`);
  // pteruges
  for (let i = 0; i < 9; i++) {
    const x = 134 + i * 9;
    p.shape(`M${x},262 L${x + 9},262 L${x + 9},${308 - (i % 2) * 6} L${x},${308 - (i % 2) * 6}Z`, grad(p, i % 2 ? leather : C('#d0804a', '#9a4a1e', '#4a1e08'), 'h'), { ol: 2 });
    rivet(p, x + 4.5, 300 - (i % 2) * 6, 1.8);
  }
  p.shape('M130,254 C150,266 192,266 212,254 L212,270 C192,282 150,282 130,270Z', grad(p, C('#7a3a1a', '#4a2010', '#200a04'), 'v'), { ol: 2.4 });
  for (const x of [144, 160, 176, 192, 204]) rivet(p, x, 266, 2.2);
  // shoulder guards
  p.shape('M124,184 C126,168 146,164 156,174 L148,200 C136,200 126,194 124,184Z', grad(p, bronze, 'd'), { ol: 2.4 });
  p.shape('M190,170 C204,164 220,172 220,188 C212,196 202,198 194,196Z', grad(p, bronze, 'd'), { ol: 2.4 });
  // ---- shield (front of back arm)
  letronShield(p, bronze, red);
  // ---- head
  p.add('<g transform="translate(170 150) scale(1.06) translate(-170 -150)">');
  letronFace(p);
  // helmet (corinthian, pushed up)
  p.shape('M124,108 C114,58 140,22 176,20 C212,20 230,50 226,90 L214,94 C210,72 194,60 172,60 C152,60 138,72 134,96 L136,132 C126,130 124,120 124,108Z', grad(p, bronze, 'd'), {
    ol: 2.8, hiD: 'M138,56 C150,36 166,28 184,26 C164,36 152,48 146,66Z', hi: 'rgba(255,255,255,.5)',
  });
  p.add(`<path d="M136,70 C152,58 196,54 222,74" stroke="${bronze.dark}" stroke-width="3.5" fill="none"/><path d="M136,70 C152,58 196,54 222,74" stroke="${bronze.light}" stroke-width="1.4" fill="none" stroke-dasharray="3 3"/>`);
  rivet(p, 132, 110); rivet(p, 133, 124);
  // crest (horsehair, many strands)
  p.shape('M126,58 C120,10 160,-24 206,-18 C240,-12 256,20 252,52 C236,34 216,26 196,24 C166,22 140,34 126,58Z', grad(p, red, 'v'), { ol: 2.8 });
  for (let i = 0; i < 12; i++) p.line(`M${134 + i * 9},${44 - Math.sin(i / 11 * Math.PI) * 30} C${138 + i * 9},${20 - Math.sin(i / 11 * Math.PI) * 30} ${146 + i * 9},${4 - Math.sin(i / 11 * Math.PI) * 20} ${156 + i * 8},${-6 - Math.sin(i / 11 * Math.PI) * 6}`, i % 2 ? 'rgba(90,0,0,.55)' : 'rgba(255,160,140,.45)', 2);
  p.shape('M168,26 C166,16 168,6 174,0 L182,2 C178,8 176,16 178,26Z', grad(p, bronze, 'h'), { ol: 2 });
  p.add('</g>');
  // ---- front arm + spear
  p.tube([[204, 186, 36], [218, 208, 32], [226, 230, 27]], sk);
  p.tube([[226, 230, 23], [236, 244, 21], [246, 254, 19]], sk);
  p.shape('M228,232 C236,228 246,236 246,244 L238,256 C230,256 224,250 224,242Z', grad(p, leather, 'h'), { ol: 2.2 });
  letronSpear(p, bronze, red);
  hand(p, 252, 258, sk, 12);
  p.add('</g>');
  return p.svg('10 -80 330 560', 'hero3');
}

// =============================================================================
export function byle3(): string {
  const p = new Pic();
  const sk = SK.byle;
  const navy = C('#6a7ae0', '#2e3a8c', '#121848');
  const violet = C('#b08aff', '#6a3ac0', '#2e1460');
  const gold = C('#fff2b0', '#e8b848', '#8a5e10');
  const black = C('#5a5a6a', '#26262e', '#0a0a10');
  const hairC = ['#8af08a', '#3a9a4a', '#1a1a22', '#0a0a10'];
  p.add('<g transform="translate(170 462) scale(0.97) translate(-170 -462)">');
  p.add('<ellipse cx="172" cy="462" rx="88" ry="12" fill="rgba(0,0,0,.3)"/>');
  byleBackHair(p);
  // coat tails / skirt (layered)
  p.shape('M138,250 C126,310 114,380 106,440 C140,452 206,452 236,438 C226,378 214,310 204,250Z', grad(p, navy, 'h'), { ol: 3, shadeD: 'M184,250 C196,320 206,390 214,446 L240,446 L240,250Z', shade: 'rgba(0,0,30,.35)' });
  p.shape('M146,262 C140,320 136,380 134,440 C156,446 186,446 206,440 C202,380 196,320 192,262Z', grad(p, violet, 'h'), { ol: 2.4 });
  p.add(`<path d="M106,440 C140,452 206,452 236,438" stroke="${OL}" stroke-width="10" fill="none"/><path d="M108,436 C140,448 206,448 234,434" stroke="${p.lin([gold.light, gold.base])}" stroke-width="6" fill="none"/>`);
  p.add(`<path d="M146,262 C140,320 136,380 134,440 M192,262 C196,320 202,380 206,440" stroke="${gold.base}" stroke-width="3" fill="none"/>`);
  for (const [x, y, r] of [[120, 400, 7], [218, 396, 6], [160, 380, 5], [178, 416, 6], [168, 340, 4], [130, 340, 5], [210, 340, 4]] as [number, number, number][]) p.add(star(x, y, r, gold.light, `stroke="${OL}" stroke-width=".8"`));
  // boots (chunky)
  for (const x of [148, 188]) p.shape(`M${x - 16},432 C${x - 16},422 ${x + 16},420 ${x + 18},432 L${x + 26},446 C${x + 30},456 ${x - 18},458 ${x - 20},450Z`, grad(p, black, 'v'), { ol: 2.4 });
  p.add(`<path d="M128,452 L176,452 M168,452 L216,452" stroke="#3a3a44" stroke-width="5"/>`);
  // back arm raised w/ magic
  p.add(`<circle cx="98" cy="128" r="54" fill="${p.rad(['#eafcff@0.95', '#8ae6ff@0.45', '#8ae6ff@0'], 0.5, 0.5, 0.5)}"/>`);
  p.shape('M140,186 C126,190 110,194 104,180 C100,170 108,162 118,164 L138,172Z', grad(p, navy, 'd'), { ol: 2.6 });
  p.shape('M104,186 C88,190 82,174 88,162 C96,150 116,152 120,164 C118,178 114,186 104,186Z', grad(p, navy, 'd'), { ol: 2.6 });
  p.add(`<path d="M86,176 C94,186 110,188 118,180" stroke="${gold.base}" stroke-width="3.5" fill="none"/>`);
  p.tube([[104, 164, 14], [100, 150, 13], [98, 140, 12]], sk);
  hand(p, 98, 136, sk, 9);
  p.add(`<g filter="${p.glow(6)}"><circle cx="98" cy="114" r="15" fill="#bff4ff"/><circle cx="98" cy="114" r="8" fill="#fff"/></g>`);
  p.add(sparkle(70, 92, 9, '#e6fbff') + sparkle(124, 86, 7, '#bff4ff') + sparkle(66, 140, 6, '#fff') + sparkle(130, 124, 5, '#bff4ff'));
  // torso: coat
  const torso = 'M136,184 C148,170 186,168 200,178 C206,202 204,228 200,254 C184,262 152,262 140,254 C132,228 130,204 136,184Z';
  p.shape(torso, grad(p, navy, 'h'), { ol: 2.8 });
  p.shape('M152,180 L168,214 L184,178 C178,186 158,186 152,180Z', grad(p, black, 'v'), { ol: 2 });
  p.add(`<path d="M168,214 L168,256" stroke="${gold.base}" stroke-width="3.5"/>`);
  for (const y of [222, 236, 250]) p.add(`<circle cx="168" cy="${y}" r="3.2" fill="${gold.light}" stroke="${OL}" stroke-width="1.2"/>`);
  // corset belt with potions
  p.shape('M138,240 C154,250 184,250 202,240 L202,256 C184,266 154,266 138,256Z', grad(p, violet, 'v'), { ol: 2.4 });
  p.shape('M142,250 h10 v6 C156,258 158,266 150,272 C142,272 138,266 142,258Z', p.lin(['#c6ffb0', '#5ad04a']), { ol: 1.8 });
  p.shape('M188,248 h10 v6 C202,256 204,264 196,270 C188,270 184,264 188,256Z', p.lin(['#ffc0e8', '#e04aa0']), { ol: 1.8 });
  // capelet w/ hood
  p.shape('M128,188 C130,164 206,160 212,186 C214,206 196,212 182,206 C174,216 156,216 148,206 C134,212 126,204 128,188Z', grad(p, violet, 'h'), { ol: 2.8, hiD: 'M130,186 C138,174 152,168 166,166 C150,176 140,188 138,204Z', hi: 'rgba(255,255,255,.2)' });
  p.add(`<path d="M130,196 C140,210 152,210 156,204 C164,216 176,216 182,204 C190,210 206,208 212,192" stroke="${gold.base}" stroke-width="3" fill="none"/>`);
  p.shape('M160,180 h16 v14 h-16z', p.lin(['#cff8ff', '#3a9ad0']), { ol: 2 });
  // choker
  p.add(`<path d="M156,170 C164,176 174,176 180,170" stroke="${OL}" stroke-width="6" fill="none"/><path d="M156,170 C164,176 174,176 180,170" stroke="#26262e" stroke-width="3.5" fill="none"/>`);
  // ---- head
  byleFace(p);
  // hat
  p.add('<g transform="rotate(-9 172 50)">');
  p.shape('M124,48 C138,22 146,-20 130,-64 C158,-56 180,-26 186,4 C194,22 210,36 228,46Z', grad(p, navy, 'h'), { ol: 3, hiD: 'M132,-58 C148,-30 150,10 142,46 L130,46 C138,10 140,-24 132,-58Z', hi: 'rgba(255,255,255,.2)' });
  p.add(`<path d="M150,-30 C160,-20 166,0 168,20" stroke="rgba(0,0,30,.4)" stroke-width="3" fill="none"/>`);
  p.shape('M74,58 C96,38 250,34 272,56 C266,72 92,74 74,58Z', grad(p, navy, 'v'), { ol: 3, hiD: 'M76,56 C110,42 220,38 270,54 C220,46 120,50 76,60Z', hi: 'rgba(255,255,255,.25)' });
  p.shape('M124,46 C148,38 200,36 228,46 L226,30 C200,22 150,24 128,32Z', grad(p, gold, 'v'), { ol: 2.4 });
  p.add(star(176, 38, 10, '#fff6b0', `stroke="${OL}" stroke-width="2"`));
  p.add(`<circle cx="130" cy="-64" r="6" fill="${gold.base}" stroke="${OL}" stroke-width="2"/>`);
  p.add('</g>');
  // ---- front arm + staff
  byleStaff(p);
  p.shape('M200,184 C216,192 228,210 236,226 C244,242 226,252 218,242 C208,230 196,214 192,200Z', grad(p, navy, 'h'), { ol: 2.6 });
  p.shape('M216,228 C230,222 254,234 252,248 C246,256 226,256 218,248Z', grad(p, navy, 'h'), { ol: 2.6 });
  p.add(`<path d="M218,248 C228,258 244,256 254,246" stroke="${gold.base}" stroke-width="3.5" fill="none"/>`);
  hand(p, 248, 238, sk, 10);
  p.add('</g>');
  return p.svg('40 -90 290 570', 'hero3');
}


// ---- cabeças compartilhadas entre as classes
export function neymurHead(p: Pic) {
  const sk = SK.neymur;
  const hair = ['#1a100a', '#3a2414', '#c48a30', '#ffe58a'];
  // back/sides hair (fade)
  p.shape('M128,98 C118,62 138,32 172,30 C198,30 216,46 218,72 L210,84 C200,62 186,56 168,56 C148,58 138,72 136,98Z', p.lin(['#3a2414', '#1a100a']), { ol: 2.6 });
  head(p, sk, { iris: '#6b3a1e', mouth: 'grin', brow: '#24160c' });
  p.shape('M130,98 C124,72 136,50 156,44 C148,54 142,64 140,78 C138,86 138,94 136,100Z', p.lin(['#3a2414', '#1a100a']), { ol: 2.2 });
  // sideburn + goatee
  p.shape('M184,142 C188,150 196,150 200,140 C194,144 188,145 184,142Z', '#1a100a', { ol: 1.4 });
  // big swept-up hair (locks)
  // quiff: mass + swept locks
  p.shape('M136,74 C134,40 160,14 196,14 C222,16 236,34 232,58 C222,52 210,54 202,64 C184,58 160,60 142,78Z', p.lin(['#c48a30', '#5a3a1a', '#1a100a'], 0.6, 0, 0.3, 1), { ol: 2.6 });
  const locks: [Pt, Pt, number, number][] = [
    [[140, 74], [150, 22], 20, -10], [[148, 66], [166, 10], 22, -12], [[158, 62], [186, 4], 24, -14], [[170, 60], [206, 6], 24, -12],
    [[182, 60], [226, 18], 22, -10], [[194, 62], [240, 38], 18, -8], [[204, 66], [242, 58], 14, -6],
    [[152, 66], [176, 22], 16, -8], [[166, 62], [198, 20], 16, -8], [[180, 62], [218, 30], 14, -6],
  ];
  for (const [r, t, w, b] of locks) lock(p, r, t, w, b, hair);
  // fringe strands falling to the forehead
  lock(p, [166, 60], [190, 82], 16, 8, ['#2a1a10', '#4a3018', '#b07c2c']);
  lock(p, [178, 62], [206, 78], 12, 6, ['#2a1a10', '#4a3018', '#b07c2c']);
  // earring
  p.add(`<circle cx="134" cy="122" r="3.2" fill="#fff8d0" stroke="${OL}" stroke-width="1.2"/>`);
}
export function letronFace(p: Pic, mouth: 'grin' | 'smirk' | 'calm' = 'grin') {
  const sk = SK.letron;
  head(p, sk, { iris: '#3a2214', mouth, brow: '#120a06' });
  // beard
  p.shape('M132,104 C134,134 148,154 170,158 C192,158 208,140 210,112 C204,128 198,134 192,132 C186,140 178,142 170,140 C160,142 150,136 144,128 C138,120 134,112 132,104Z', p.lin(['#2a1a12', '#0e0804']), { ol: 2.2, hiD: 'M144,132 C154,146 166,150 180,150 L180,154 C164,154 150,148 142,136Z', hi: 'rgba(255,255,255,.12)' });
  p.shape('M178,122 C186,118 196,118 204,122 C196,126 186,127 178,122Z', '#120a06', { ol: 1.4 });
  p.add('<path d="M182,127 C188,129 196,129 201,126 L200,129 C194,131 187,131 183,129Z" fill="#fff"/>');
}
export function byleBackHair(p: Pic) {
  // long back hair: solid mass + locks
  p.shape('M128,80 C116,140 112,230 116,316 C140,334 196,334 222,316 C226,230 222,140 210,80 C196,40 140,40 128,80Z', p.lin(['#24243a', '#121218', '#0a0a10']), { ol: 2.8 });
  for (let i = 0; i < 9; i++) {
    const x = 132 + i * 9;
    lock(p, [x, 70], [x - 18 + i * 4, 300 + (i % 3) * 16], 34, (i - 4) * 3, ['#1a1a22', '#121218', '#24243a'], { gloss: i % 2 === 0 });
  }
}
export function byleFace(p: Pic, mouth: 'grin' | 'smirk' | 'calm' = 'smirk', lips?: string) {
  const sk = SK.byle;
  const hairC = ['#8af08a', '#3a9a4a', '#1a1a22', '#0a0a10'];
  head(p, sk, { iris: '#3f9ad8', fem: true, mouth, brow: '#16161c' });
  // side locks framing face
  lock(p, [134, 72], [128, 190], 24, -6, ['#1a1a22', '#0a0a10', '#24243a']);
  lock(p, [142, 70], [146, 176], 18, -4, ['#1a1a22', '#0a0a10', '#24243a']);
  // bangs with green roots
  const bangs: [Pt, Pt, number, number][] = [
    [[150, 44], [150, 96], 26, -6], [[164, 40], [172, 98], 26, 6], [[178, 42], [196, 92], 24, 8], [[192, 48], [214, 86], 20, 8],
    [[140, 50], [134, 100], 22, -6], [[200, 56], [218, 98], 14, 6],
  ];
  for (const [r, t, w, b] of bangs) lock(p, r, t, w, b, hairC);
  lock(p, [168, 42], [204, 112], 22, 10, hairC);
  if (lips) p.line('M184,130 C190,132 197,130 202,125', lips, 3.2);
}
