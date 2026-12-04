// As outras 6 classes no estilo v3 aprovado: mesmo rosto/cabelo, roupa e arma únicas por classe.
import { OL, Pic, mix, sparkle, star, smooth, lock, Pt } from './kit';
import { C, C3, SK, grad, stitch, rivet, boot, hand, neymurHead, letronFace, byleBackHair, byleFace } from './heroes3';

const f = (n: number) => n.toFixed(1);
const GOLD = C('#fff2b0', '#e8b848', '#8a5e10');
const STEEL = C('#f4f8fc', '#a8b4c0', '#4a5662');

function band(p: Pic, x: number, y: number, w: number, h: number, c: C3) {
  p.add(`<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h * 0.3}" fill="${grad(p, c, 'h')}" stroke="${OL}" stroke-width="1.6"/><path d="M${x - w / 2 + 1.5},${y - h / 2 + 1.2} h${w - 3}" stroke="rgba(255,255,255,.6)" stroke-width="1"/>`);
}
function gem(p: Pic, x: number, y: number, r: number, c: C3) {
  p.add(`<path d="M${x},${y - r} L${x + r * 0.85},${y} L${x},${y + r} L${x - r * 0.85},${y}Z" fill="${p.rad([c.light, c.base, c.dark], 0.35, 0.3, 0.9)}" stroke="${OL}" stroke-width="1.4"/><path d="M${x - r * 0.15},${y - r * 0.7} L${x - r * 0.5},${y} L${x - r * 0.2},${y - r * 0.1}Z" fill="#fff" opacity=".85"/>`);
}
function armRing(p: Pic, x: number, y: number, w: number, ang = 0) {
  p.add(`<g transform="rotate(${ang} ${x} ${y})"><rect x="${x - w / 2}" y="${y - 4}" width="${w}" height="8" rx="3" fill="${grad(p, GOLD, 'v')}" stroke="${OL}" stroke-width="1.6"/><path d="M${x - w / 2 + 3},${y} h${w - 6}" stroke="${GOLD.dark}" stroke-width="1" stroke-dasharray="2 2"/></g>`);
}

// ============================================================================= NEYMUR
const N_SK = SK.neymur;
const N_GLOVE = C('#6a4a2a', '#4a3018', '#24160a');

/** Sniper — sobretudo camuflado, cachecol, bandoleira de balas, óculos de proteção e o "Rifle Falcão". */
export function neymurSniper(): string {
  const p = new Pic();
  const coat = C('#7aa890', '#3a6a58', '#163a2e');
  const coatD = C('#5a8070', '#2a4e42', '#0e241c');
  const pants = C('#8a8a74', '#55553e', '#26261a');
  const leather = C('#b8865a', '#7a4e2a', '#3a2010');
  const scarf = C('#fff27a', '#f0c020', '#8a6400');
  p.add('<ellipse cx="172" cy="462" rx="92" ry="12" fill="rgba(0,0,0,.3)"/>');
  // coat tail behind
  p.shape('M140,182 C120,250 110,330 106,424 L122,416 L132,430 L146,418 L158,428 L166,300 L178,184Z', grad(p, coatD, 'h'), { ol: 2.8 });
  for (let i = 0; i < 7; i++) p.add(`<ellipse cx="${118 + (i % 3) * 14}" cy="${270 + i * 22}" rx="7" ry="4" fill="${coat.dark}" opacity=".55" transform="rotate(-20 ${118 + (i % 3) * 14} ${270 + i * 22})"/>`);
  // scarf tail flying back
  p.shape('M150,180 C128,186 108,178 90,196 C104,198 112,204 102,216 C122,210 138,200 154,192Z', grad(p, scarf, 'h'), { ol: 2.4 });
  p.add(`<path d="M96,200 l-6,8 M104,214 l-8,6" stroke="${scarf.dark}" stroke-width="2"/>`);
  // back arm
  p.tube([[140, 184, 27], [132, 208, 24], [126, 232, 21]], coat);
  p.tube([[126, 232, 20], [124, 256, 19], [125, 276, 16]], leather);
  hand(p, 126, 286, N_GLOVE, 10);
  // legs
  p.tube([[150, 258, 30], [144, 300, 27], [140, 340, 22]], pants);
  p.tube([[140, 340, 21], [137, 372, 18], [135, 392, 17]], pants);
  boot(p, 134, 372, C('#5a4a3a', '#3a2c20', '#1a120a'), leather, false);
  p.tube([[184, 258, 31], [190, 298, 28], [194, 338, 23]], pants);
  p.tube([[194, 338, 22], [198, 370, 19], [200, 392, 18]], pants);
  p.add(`<path d="M182,286 h22 v18 h-22z" fill="${grad(p, pants, 'h')}" stroke="${OL}" stroke-width="2"/><path d="M184,292 h18" stroke="${OL}" stroke-width="1.4"/>`);
  p.shape('M184,330 C186,320 206,320 208,332 L206,348 C198,352 188,352 184,346Z', grad(p, C('#8a8a96', '#4a4a56', '#1a1a22'), 'h'), { ol: 2.2 });
  boot(p, 200, 374, C('#5a4a3a', '#3a2c20', '#1a120a'), leather, false);
  // coat front panels
  p.shape('M136,248 L126,356 L152,350 L166,262Z', grad(p, coat, 'h'), { ol: 2.6 });
  p.shape('M172,262 L184,352 L212,356 L202,248Z', grad(p, coat, 'h'), { ol: 2.6, shadeD: 'M196,248 L214,248 L214,360 L200,360Z', shade: 'rgba(0,20,10,.35)' });
  // torso (coat)
  p.shape('M134,182 C146,168 186,166 200,176 C206,200 204,228 198,252 C184,262 150,262 138,252 C130,228 128,204 134,182Z', grad(p, coat, 'h'), { ol: 2.8 });
  for (const [x, y] of [[146, 206], [186, 226], [158, 238], [192, 196]]) p.add(`<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" fill="${coat.dark}" opacity=".5" transform="rotate(-25 ${x} ${y})"/>`);
  // lapels
  p.shape('M150,178 L166,226 L160,182Z', grad(p, coatD, 'v'), { ol: 2 });
  p.shape('M186,176 L172,226 L178,180Z', grad(p, coatD, 'v'), { ol: 2 });
  for (const y of [200, 216, 232]) p.add(`<circle cx="182" cy="${y}" r="2.8" fill="${GOLD.base}" stroke="${OL}"/>`);
  // bandolier with brass cartridges
  p.add(`<path d="M196,182 L140,252" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M196,182 L140,252" stroke="${leather.base}" stroke-width="10" stroke-linecap="round"/>`);
  for (let i = 0; i < 8; i++) { const t = 0.08 + i * 0.11, x = 196 - 56 * t, y = 182 + 70 * t; p.add(`<g transform="rotate(-51 ${f(x)} ${f(y)})"><rect x="${f(x - 3)}" y="${f(y - 9)}" width="6" height="12" rx="2" fill="${grad(p, GOLD, 'h')}" stroke="${OL}" stroke-width="1"/><path d="M${f(x - 3)},${f(y - 6)} q3,-6 6,0" fill="#c8c8d0" stroke="${OL}" stroke-width=".8"/></g>`); }
  // belt + pouches
  p.shape('M136,240 C152,248 184,248 200,238 L200,252 C184,262 152,262 136,252Z', grad(p, leather, 'v'), { ol: 2.4 });
  p.shape('M162,240 h14 v14 h-14z', grad(p, STEEL, 'd'), { ol: 2 });
  for (const x of [142, 186]) p.shape(`M${x},248 h14 v16 C${x + 14},270 ${x},270 ${x},264Z`, grad(p, leather, 'h'), { ol: 2 });
  // scarf around neck
  p.shape('M140,180 C142,162 194,160 202,176 C196,192 148,194 140,180Z', grad(p, scarf, 'v'), { ol: 2.6 });
  p.add(`<path d="M146,178 C160,186 184,186 196,176" stroke="${scarf.dark}" stroke-width="2" fill="none"/><path d="M152,170 C164,174 182,174 192,168" stroke="#fff" stroke-width="1.6" fill="none" opacity=".5"/>`);
  // pauldron
  p.shape('M184,172 C198,164 214,172 214,188 C214,196 206,200 198,198 C192,190 188,182 184,172Z', grad(p, coatD, 'd'), { ol: 2.6 });
  // head + goggles on the hair
  neymurHead(p);
  p.add(`<path d="M134,84 C146,70 168,64 182,64" stroke="${OL}" stroke-width="8" fill="none"/><path d="M134,84 C146,70 168,64 182,64" stroke="#3a2c20" stroke-width="5" fill="none"/>`);
  for (const [x, y] of [[188, 62], [212, 60]]) {
    p.add(`<circle cx="${x}" cy="${y}" r="12" fill="${grad(p, GOLD, 'd')}" stroke="${OL}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="8" fill="${p.rad(['#c8fff0', '#3ac0a0', '#0a4a3a'], 0.35, 0.3, 0.9)}" stroke="${OL}" stroke-width="1.2"/><path d="M${x - 4},${y - 4} q3,-2 5,0" stroke="#fff" stroke-width="1.6" fill="none"/>`);
  }
  p.add(`<rect x="198" y="58" width="4" height="6" fill="${GOLD.dark}" stroke="${OL}" stroke-width="1"/>`);
  // front arm + rifle + hand
  p.tube([[194, 184, 27], [206, 204, 24], [216, 226, 21]], coat);
  p.tube([[216, 226, 20], [228, 240, 19], [238, 252, 16]], leather);
  rifle(p);
  hand(p, 248, 254, N_GLOVE, 11);
  p.add(`<path d="M242,248 h12 M242,256 h12" stroke="#2a1a0a" stroke-width="1.4"/>`);
  return p.svg('40 -20 290 500', 'hero3');
}

function rifle(p: Pic) {
  const ang = Math.atan2(46, 420) * 180 / Math.PI;
  p.add(`<g transform="translate(250 254) rotate(${f(ang)})">`);
  const wood = C('#d8a068', '#8a5228', '#3a1a08');
  // sling
  p.add(`<path d="M-8,-120 C-46,-40 -40,80 -6,150" stroke="${OL}" stroke-width="7" fill="none"/><path d="M-8,-120 C-46,-40 -40,80 -6,150" stroke="#7a4e2a" stroke-width="4" fill="none"/>`);
  // stock
  p.shape('M-9,26 L-12,110 C-14,140 -10,160 -8,176 L14,176 C16,150 18,120 14,96 C10,80 10,50 10,26Z', grad(p, wood, 'h'), { ol: 2.6, hiD: 'M-8,30 h5 v140 h-5z', hi: 'rgba(255,230,190,.35)' });
  p.add(`<path d="M-11,72 C-4,66 6,66 12,72" stroke="#3a1a08" stroke-width="1.6" fill="none"/><path d="M-4,120 l3,-8 l3,8 l-3,8z" fill="${GOLD.light}" stroke="${GOLD.dark}" stroke-width=".8"/>`);
  p.add(`<path d="M1,90 C2,110 2,140 1,166" stroke="#2f9a44" stroke-width="3"/><path d="M5,90 C6,110 6,140 5,166" stroke="${GOLD.base}" stroke-width="1.4"/>`);
  p.add(`<rect x="-9" y="172" width="25" height="10" rx="3" fill="#2a2a2a" stroke="${OL}" stroke-width="2"/>`);
  // receiver + trigger guard
  p.shape('M-9,-40 h20 v70 h-20z', grad(p, STEEL, 'h'), { ol: 2.4 });
  p.add(`<path d="M-9,12 C-24,14 -24,30 -9,30" stroke="${OL}" stroke-width="3" fill="none"/><path d="M-9,16 l-6,6" stroke="${OL}" stroke-width="2.4"/>`);
  for (const y of [-30, -2, 22]) p.add(`<circle cx="1" cy="${y}" r="2" fill="${GOLD.base}" stroke="${OL}" stroke-width=".8"/>`);
  p.add(`<path d="M11,-20 h10 v6 h-10z" fill="${grad(p, STEEL, 'v')}" stroke="${OL}" stroke-width="1.4"/><circle cx="24" cy="-17" r="4" fill="${grad(p, STEEL, 'd')}" stroke="${OL}" stroke-width="1.4"/>`);
  // handguard + barrel + muzzle
  p.shape('M-7,-150 h16 v112 h-16z', grad(p, wood, 'h'), { ol: 2.4 });
  for (let y = -144; y < -44; y += 12) p.add(`<path d="M-6,${y} h14" stroke="#3a1a08" stroke-width="1"/>`);
  p.add(`<rect x="-3" y="-262" width="8" height="114" fill="${grad(p, STEEL, 'h')}" stroke="${OL}" stroke-width="2"/>`);
  p.shape('M-6,-280 h14 v22 h-14z', grad(p, C('#8a8a96', '#4a4a56', '#1a1a22'), 'h'), { ol: 2 });
  for (const y of [-274, -266]) p.add(`<path d="M-6,${y} h14" stroke="#fff" stroke-width="1" opacity=".6"/>`);
  band(p, 1, -150, 18, 6, GOLD); band(p, 1, -40, 22, 6, GOLD); band(p, 1, -210, 12, 5, GOLD);
  // folded bipod
  p.add(`<path d="M-10,-140 L-12,-70 M-15,-140 L-17,-74" stroke="${OL}" stroke-width="3.4"/><path d="M-10,-140 L-12,-70 M-15,-140 L-17,-74" stroke="#8a96a2" stroke-width="1.6"/>`);
  // scope
  p.add(`<rect x="12" y="-128" width="7" height="10" fill="${STEEL.base}" stroke="${OL}" stroke-width="1.4"/><rect x="12" y="-70" width="7" height="10" fill="${STEEL.base}" stroke="${OL}" stroke-width="1.4"/>`);
  p.shape('M16,-150 h14 v110 h-14z', grad(p, C('#5a6470', '#2a3038', '#0e1014'), 'h'), { ol: 2.4 });
  p.shape('M13,-166 h20 v18 h-20z', grad(p, C('#5a6470', '#2a3038', '#0e1014'), 'h'), { ol: 2.2 });
  p.shape('M14,-44 h18 v14 h-18z', grad(p, C('#5a6470', '#2a3038', '#0e1014'), 'h'), { ol: 2.2 });
  for (const y of [-148, -42]) band(p, 23, y, 18, 5, GOLD);
  p.add(`<rect x="15" y="-169" width="16" height="4" rx="2" fill="${p.lin(['#c8fff0', '#3ac0a0'])}" stroke="${OL}" stroke-width="1"/><path d="M19,-140 v86" stroke="#fff" stroke-width="1.6" opacity=".35"/>`);
  p.add(`<rect x="30" y="-104" width="6" height="10" rx="2" fill="${GOLD.base}" stroke="${OL}" stroke-width="1"/>`);
  // green/yellow ribbon tied to barrel
  p.add(`<path d="M5,-232 C18,-236 26,-224 34,-214 C26,-216 20,-220 14,-226 C20,-214 22,-206 20,-196 C14,-206 10,-216 5,-226Z" fill="#3fb04e" stroke="${OL}" stroke-width="1.4"/><path d="M5,-232 C12,-228 14,-222 16,-214" stroke="#ffd84a" stroke-width="2" fill="none"/>`);
  p.add(sparkle(23, -170, 8, '#e8fffa'));
  p.add('</g>');
}

/** Estilingueiro — caçador antigo do sertão (sem chapéu): gibão de couro,
 *  camisa de algodão rasgada e remendada, lenço vermelho, calça puída, alpercatas, bornal de pedras,
 *  cabaça d'água e o "Estilingue de Umburana". */
export function neymurEstilingue(): string {
  const p = new Pic();
  const sk = N_SK;
  const linen = C('#fbf0d2', '#d8c08e', '#8a7046');
  const hide = C('#d49a5e', '#9a5e2c', '#4a260c');
  const pants = C('#b8a688', '#7a6a50', '#3a3022');
  const scarf = C('#ff8a6a', '#c8302a', '#5a0e0c');
  const strap = C('#a8703e', '#6a3e1a', '#2e1606');
  p.add('<ellipse cx="172" cy="462" rx="92" ry="12" fill="rgba(0,0,0,.3)"/>');
  // cabaça (gourd flask) behind the back hip
  p.add(`<path d="M150,190 C130,214 116,236 108,262" stroke="${OL}" stroke-width="5" fill="none"/><path d="M150,190 C130,214 116,236 108,262" stroke="#c8a870" stroke-width="2.6" fill="none"/>`);
  p.shape('M100,266 C92,262 92,250 102,248 C110,248 112,258 106,266 C122,274 124,302 106,310 C88,316 78,294 86,278 C90,270 96,268 100,266Z', p.rad(['#f4d890', '#c89a40', '#6a4a10'], 0.35, 0.3, 0.9), { ol: 2.4 });
  p.add(`<rect x="98" y="242" width="8" height="8" rx="2" fill="#6a3e1a" stroke="${OL}" stroke-width="1.2"/><path d="M90,284 C98,290 112,290 118,284" stroke="#6a4a10" stroke-width="1.4" fill="none"/>`);
  // back arm: rolled sleeve + bare forearm, holding a glowing stone
  p.tube([[140, 184, 27], [134, 204, 25], [130, 220, 23]], linen);
  p.add(`<path d="M118,214 C126,222 138,224 144,218 L142,228 C134,232 124,230 118,224Z" fill="${grad(p, linen, 'h')}" stroke="${OL}" stroke-width="2"/>`);
  p.tube([[130, 226, 20], [127, 252, 18], [126, 276, 15]], sk);
  p.add(`<path d="M124,240 l6,8 M128,236 l2,10" stroke="${sk.dark}" stroke-width="1.2" opacity=".6"/>`);
  hand(p, 126, 286, sk, 10);
  p.add(`<circle cx="120" cy="296" r="10" fill="#ffe7a0" opacity=".6" filter="${p.glow(4)}"/><circle cx="120" cy="296" r="6" fill="${p.rad(['#fffbe0', '#c8b088', '#6a5a40'])}" stroke="${OL}" stroke-width="1.4"/>`);
  // legs: worn trousers torn at the knee, rolled-up ragged hems, bare shins
  p.tube([[150, 258, 30], [144, 300, 27], [140, 340, 23]], pants);
  p.tube([[140, 340, 22], [138, 372, 20], [137, 392, 19]], pants);
  p.tube([[137, 392, 15], [136, 412, 14], [135, 430, 13]], sk);
  p.tube([[184, 258, 31], [190, 298, 28], [194, 338, 24]], pants);
  p.tube([[194, 338, 23], [197, 370, 21], [199, 392, 20]], pants);
  p.tube([[199, 392, 15], [200, 412, 14], [200, 432, 13]], sk);
  // knee holes + patches
  p.add(`<path d="M134,330 C138,322 148,324 148,334 C146,342 136,344 134,330Z" fill="${sk.base}" stroke="${OL}" stroke-width="1.6"/><path d="M134,330 l-3,-3 M148,334 l3,2 M140,342 l0,3" stroke="${OL}" stroke-width="1.4"/>`);
  p.add(`<path d="M186,322 h18 v18 h-18z" fill="${grad(p, C('#c8b48a', '#8a7a5a', '#4a3e2a'), 'h')}" stroke="${OL}" stroke-width="1.8" transform="rotate(6 195 331)"/>`);
  stitch(p, 'M188,324 h14 v14 h-14z', 'rgba(255,240,200,.8)');
  // rolled, frayed hems
  for (const [x, w] of [[137, 26], [199, 27]]) {
    p.shape(`M${x - w / 2},384 C${x - w / 4},380 ${x + w / 4},380 ${x + w / 2},384 L${x + w / 2},396 L${x + w / 3},402 L${x + w / 8},396 L${x - w / 8},403 L${x - w / 3},396 L${x - w / 2},400Z`, grad(p, pants, 'h'), { ol: 2 });
    p.add(`<path d="M${x - w / 2 + 2},389 h${w - 4}" stroke="${pants.dark}" stroke-width="1.4"/>`);
  }
  // alpercatas (leather sandals)
  const sandal = (x: number, top: number) => {
    p.shape(`M${x - 12},${top} C${x - 12},${top - 6} ${x + 10},${top - 6} ${x + 14},${top} L${x + 30},${top + 10} C${x + 36},${top + 14} ${x + 34},${top + 20} ${x + 24},${top + 20} L${x - 14},${top + 20}Z`, grad(p, sk, 'v'), { ol: 2.2 });
    p.add(`<path d="M${x - 16},${top + 18} L${x + 34},${top + 18} L${x + 32},${top + 26} L${x - 16},${top + 26}Z" fill="${grad(p, hide, 'h')}" stroke="${OL}" stroke-width="2"/>`);
    p.add(`<path d="M${x - 12},${top + 4} C${x - 2},${top + 14} ${x + 12},${top + 14} ${x + 20},${top + 8} M${x - 12},${top - 2} L${x - 12},${top + 16}" stroke="${OL}" stroke-width="5" fill="none"/><path d="M${x - 12},${top + 4} C${x - 2},${top + 14} ${x + 12},${top + 14} ${x + 20},${top + 8} M${x - 12},${top - 2} L${x - 12},${top + 16}" stroke="${hide.base}" stroke-width="3" fill="none"/>`);
    p.add(`<path d="M${x + 22},${top + 14} v4 M${x + 27},${top + 14} v4" stroke="${sk.dark}" stroke-width="1.2"/>`);
  };
  sandal(135, 428); sandal(200, 430);
  // shirt tail (torn hem) under the vest
  p.shape('M134,240 L130,292 L138,284 L144,296 L152,286 L160,298 L170,284 L180,296 L190,284 L198,294 L206,282 L202,240Z', grad(p, linen, 'h'), { ol: 2.4 });
  // linen shirt torso
  p.shape('M134,182 C146,168 186,166 200,176 C206,200 206,228 202,252 C186,262 150,262 136,252 C130,228 128,204 134,182Z', grad(p, linen, 'h'), { ol: 2.8 });
  p.add(`<path d="M160,176 L170,214 L180,176" fill="${sk.base}" stroke="${OL}" stroke-width="2"/><path d="M166,196 l8,0 M167,204 l6,0" stroke="${OL}" stroke-width="1.2"/>`);
  // leather gibão (vest), with tooled pattern and torn edges
  const vestL = 'M136,182 C144,174 152,172 158,174 L166,216 L160,258 L150,252 L144,258 L136,250 C130,228 130,204 136,182Z';
  const vestR = 'M182,172 C190,172 198,174 202,180 C208,204 208,230 204,252 L196,258 L188,250 L180,256 L174,216Z';
  for (const d of [vestL, vestR]) p.shape(d, grad(p, hide, 'h'), { ol: 2.6 });
  p.add(`<path d="M142,196 l8,8 l-8,8 l8,8 M196,192 l-8,8 l8,8 l-8,8" stroke="${hide.dark}" stroke-width="1.8" fill="none"/>`);
  for (const [x, y] of [[148, 186], [190, 184]]) p.add(star(x, y, 4, '#f4e0a0', `stroke="${OL}" stroke-width=".8"`));
  stitch(p, 'M140,190 C138,214 138,234 140,246', 'rgba(255,230,180,.8)');
  stitch(p, 'M200,188 C202,214 202,232 200,246', 'rgba(255,230,180,.8)');
  // rope belt + bornal (canvas bag) of stones on the hip
  p.add(`<path d="M134,248 C152,258 186,258 204,246" stroke="${OL}" stroke-width="8" fill="none"/><path d="M134,248 C152,258 186,258 204,246" stroke="#c8a870" stroke-width="5" fill="none" stroke-dasharray="4 2"/>`);
  p.add(`<path d="M178,256 C182,266 178,272 182,280 M182,256 C188,264 186,274 190,280" stroke="#c8a870" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  p.add(`<path d="M196,184 C176,200 150,236 132,268" stroke="${OL}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M196,184 C176,200 150,236 132,268" stroke="${strap.base}" stroke-width="5.5" stroke-linecap="round" fill="none"/>`);
  p.shape('M112,270 C110,258 146,256 148,268 L146,298 C136,306 118,306 112,298Z', grad(p, C('#e8d8b0', '#b09a6a', '#5a4a2a'), 'h'), { ol: 2.4 });
  for (const [x, y] of [[120, 266], [130, 262], [139, 267]]) p.add(`<circle cx="${x}" cy="${y}" r="5" fill="${p.rad(['#fff', '#a8a090', '#5a5040'])}" stroke="${OL}" stroke-width="1.2"/>`);
  p.add(`<path d="M114,274 C126,280 138,280 148,274" stroke="${OL}" stroke-width="1.6" fill="none"/><path d="M122,286 h14 M126,282 l6,8" stroke="#8a3020" stroke-width="2"/>`);
  p.add(`<path d="M114,298 l3,6 l3,-5 l3,6 M140,300 l2,5 l3,-4" stroke="${OL}" stroke-width="1.4" fill="none"/>`);
  // shirt rip on chest + patch
  p.add(`<path d="M172,232 l6,-4 l-2,8 l6,-2" stroke="${OL}" stroke-width="1.6" fill="${sk.base}"/>`);
  // red neck scarf (lenço) knotted
  p.shape('M146,176 C150,164 192,162 198,174 C190,186 154,188 146,176Z', grad(p, scarf, 'v'), { ol: 2.4 });
  p.shape('M162,182 L154,206 L166,200 L170,212 L176,186Z', grad(p, scarf, 'h'), { ol: 2 });
  p.add(`<circle cx="170" cy="184" r="5" fill="${scarf.dark}" stroke="${OL}" stroke-width="1.4"/><path d="M152,172 q4,3 8,0 M176,170 q4,3 8,0" stroke="#ffd0b8" stroke-width="1.4" fill="none" opacity=".7"/>`);
  // head + leather hat (aba virada, meia-lua, estrelas)
  neymurHead(p);
  p.add(`<path d="M148,130 l4,3 M196,126 l-3,4" stroke="${sk.dark}" stroke-width="1.4" opacity=".7"/>`);
  // front arm: rolled sleeve + forearm with leather wrap
  p.tube([[194, 184, 27], [204, 202, 25], [212, 216, 23]], linen);
  p.add(`<path d="M200,212 C208,222 222,222 226,212 L228,222 C220,230 206,230 200,222Z" fill="${grad(p, linen, 'h')}" stroke="${OL}" stroke-width="2"/>`);
  p.tube([[216, 222, 21], [228, 238, 18], [238, 252, 16]], sk);
  p.add(`<rect x="222" y="234" width="22" height="12" rx="3" fill="${grad(p, hide, 'h')}" stroke="${OL}" stroke-width="1.6" transform="rotate(40 233 240)"/><path d="M226,236 l12,10" stroke="#c8a870" stroke-width="1.6" transform="rotate(0)"/>`);
  slingshot(p);
  hand(p, 248, 256, sk, 11);
  return p.svg('40 -20 290 500', 'hero3');
}

function slingshot(p: Pic) {
  const wood = C('#d8a468', '#8a5426', '#3e2008');
  const twine = '#e8d8a8';
  p.add('<g transform="rotate(14 250 256)">');
  // handle (natural branch) wrapped in leather + twine
  p.tube([[250, 302, 12], [251, 272, 14], [250, 238, 15]], wood, { ol: 2.4 });
  p.add(`<rect x="242" y="250" width="17" height="38" rx="4" fill="${grad(p, C('#a8703e', '#6a3e1a', '#2e1606'), 'h')}" stroke="${OL}" stroke-width="1.8"/>`);
  for (let i = 0; i < 6; i++) p.add(`<path d="M242,${254 + i * 6} l17,3" stroke="${twine}" stroke-width="1.8"/>`);
  p.add(`<path d="M250,302 l-4,6 M251,300 l5,5" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"/>`);
  // fork with knots and bark
  p.tube([[250, 240, 15], [238, 214, 13], [228, 188, 12], [224, 160, 11]], wood, { ol: 2.4 });
  p.tube([[250, 240, 15], [263, 216, 13], [275, 190, 12], [280, 162, 11]], wood, { ol: 2.4 });
  for (const [x, y] of [[236, 210], [268, 202], [251, 270]]) p.add(`<ellipse cx="${x}" cy="${y}" rx="3" ry="2" fill="${wood.dark}" opacity=".8"/>`);
  p.add(`<path d="M228,196 q-6,-4 -10,0 M276,180 q6,-6 10,-2" stroke="${wood.dark}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
  // twine lashing on the tips
  for (const [x, y] of [[224, 166], [280, 168]]) for (let k = 0; k < 3; k++) p.add(`<path d="M${x - 7},${y + k * 4} l14,2" stroke="${twine}" stroke-width="2" stroke-linecap="round"/>`);
  // rubber (dark band) + leather pouch with glowing stone
  p.add(`<path d="M224,162 C214,196 226,214 238,220 M280,162 C284,198 268,216 256,220" stroke="${OL}" stroke-width="6" fill="none"/><path d="M224,162 C214,196 226,214 238,220 M280,162 C284,198 268,216 256,220" stroke="#6a4a3a" stroke-width="3.5" fill="none"/>`);
  p.shape('M234,214 C236,232 258,232 260,214 C252,220 242,220 234,214Z', grad(p, C('#c8925a', '#8a5a2e', '#4a2a10'), 'h'), { ol: 2 });
  p.add(`<circle cx="247" cy="216" r="9" fill="#ffe36a" opacity=".6" filter="${p.glow(3)}"/><circle cx="247" cy="216" r="5.5" fill="${p.rad(['#fffbe0', '#ffd84a', '#a87000'])}" stroke="${OL}" stroke-width="1.2"/>`);
  // hanging charm: a wild boar tooth on a cord
  p.add(`<path d="M250,304 C250,316 246,322 248,330" stroke="${twine}" stroke-width="1.6" fill="none"/><path d="M244,330 C242,342 248,352 256,354 C250,346 250,338 252,330Z" fill="${p.lin(['#ffffff', '#e8dcc0', '#a89a70'])}" stroke="${OL}" stroke-width="1.6"/><circle cx="248" cy="330" r="2.4" fill="#c8302a" stroke="${OL}" stroke-width=".8"/>`);
  p.add('</g>');
  p.add(sparkle(296, 150, 7, '#fff') + sparkle(210, 150, 4, '#fff6b0'));
}

// ============================================================================= LETRON
const L_SK = SK.letron;

/** Viking — manto de pele, túnica azul com cota de malha, braceletes de ouro, tranças na barba,
 *  elmo com chifres e o machado de duas lâminas "Quebra-Tempestade". */
export function letronViking(): string {
  const p = new Pic();
  const sk = L_SK;
  const fur = C('#efe4d0', '#a8987a', '#4a3e30');
  const tunic = C('#7a9ae0', '#2e4a9a', '#12224a');
  const wool = C('#a89a80', '#6a5c44', '#2e261a');
  const leather = C('#b06a3a', '#7a3e1a', '#3a1a08');
  p.add('<g transform="translate(170 462) scale(1.1) translate(-170 -462)">');
  p.add('<ellipse cx="172" cy="462" rx="104" ry="13" fill="rgba(0,0,0,.32)"/>');
  // fur cloak behind
  const cloak = 'M134,176 C104,232 88,320 80,436 L94,428 L102,442 L114,430 L124,446 L136,432 L148,444 L160,430 C158,350 166,260 182,182Z';
  p.shape(cloak, grad(p, fur, 'h'), { ol: 3, shadeD: 'M118,250 C108,330 102,390 98,446 L80,446 L94,250Z', shade: 'rgba(40,20,0,.3)' });
  for (let i = 0; i < 26; i++) { const x = 92 + (i % 6) * 12 + (i % 2) * 4, y = 220 + Math.floor(i / 6) * 50 + (i % 3) * 8; p.add(`<path d="M${x},${y} q4,10 0,18" stroke="${fur.dark}" stroke-width="1.6" fill="none" opacity=".6"/>`); }
  // back arm bare with rings + bracer, fist
  p.tube([[140, 184, 36], [130, 210, 32], [124, 236, 27]], sk);
  p.tube([[124, 236, 24], [122, 258, 22], [124, 278, 19]], sk);
  armRing(p, 130, 214, 30, -20);
  p.shape('M112,250 C118,244 132,244 136,252 L134,274 C126,278 116,276 112,270Z', grad(p, leather, 'h'), { ol: 2.2 });
  p.add(`<path d="M114,258 l20,2 M114,266 l20,2" stroke="${GOLD.base}" stroke-width="2"/>`);
  hand(p, 124, 288, sk, 12);
  // legs: wool trousers + leg wraps + fur boots
  for (const [a, b] of [[[150, 262, 36], [142, 302, 32]], [[188, 262, 37], [196, 300, 33]]] as number[][][]) p.tube([a as [number, number, number], b as [number, number, number], [b[0] - (a[0] < 170 ? 4 : -4), 340, 27]], wool);
  p.tube([[138, 340, 26], [135, 372, 23], [134, 404, 22]], wool);
  p.tube([[200, 340, 27], [204, 372, 24], [206, 404, 22]], wool);
  for (const x of [135, 204]) for (let k = 0; k < 4; k++) p.add(`<path d="M${x - 13},${346 + k * 14} L${x + 13},${356 + k * 14} M${x + 13},${346 + k * 14} L${x - 13},${356 + k * 14}" stroke="${leather.dark}" stroke-width="3"/>`);
  for (const [x, top] of [[134, 406], [206, 406]]) {
    p.shape(`M${x - 22},${top} C${x - 20},${top - 10} ${x + 20},${top - 12} ${x + 24},${top} L${x + 38},${top + 26} C${x + 44},${top + 38} ${x - 20},${top + 40} ${x - 24},${top + 34}Z`, grad(p, fur, 'v'), { ol: 2.6 });
    p.add(`<path d="M${x - 22},${top + 4} q6,6 12,0 q6,6 12,0 q6,6 12,0" stroke="${fur.dark}" stroke-width="1.6" fill="none"/><path d="M${x - 24},${top + 34} L${x + 40},${top + 30}" stroke="#2a1a0a" stroke-width="6"/>`);
  }
  // tunic skirt
  p.shape('M132,256 L124,316 C150,326 190,326 216,316 L208,256Z', grad(p, tunic, 'h'), { ol: 2.6 });
  p.add(`<path d="M126,310 C150,320 190,320 214,310" stroke="${GOLD.base}" stroke-width="4" fill="none"/><path d="M128,302 C150,312 190,312 212,302" stroke="#c22a2a" stroke-width="3" fill="none" stroke-dasharray="6 4"/>`);
  // torso: tunic + chainmail
  const torso = 'M128,182 C146,164 196,162 212,178 C220,204 216,236 208,262 C190,276 148,276 136,262 C124,236 120,206 128,182Z';
  p.shape(torso, grad(p, tunic, 'h'), { ol: 3 });
  const mail = 'M134,190 C150,178 192,176 206,188 C210,208 208,228 204,244 C188,252 152,252 138,244 C132,226 130,206 134,190Z';
  p.shape(mail, grad(p, STEEL, 'h'), { ol: 2.4 });
  const cl = p.clip(mail);
  let rings = '';
  for (let y = 182; y < 254; y += 6) for (let x = 130; x < 212; x += 7) rings += `M${x + ((y / 6) % 2) * 3.5},${y} a3.5,3 0 0 1 7,0 `;
  p.add(`<g clip-path="${cl}"><path d="${rings}" stroke="#4a5662" stroke-width="1.2" fill="none"/><rect x="186" y="176" width="40" height="80" fill="rgba(0,0,30,.25)"/></g>`);
  // wide belt with knotwork buckle
  p.shape('M130,248 C150,262 192,262 212,248 L212,268 C192,282 150,282 130,268Z', grad(p, leather, 'v'), { ol: 2.6 });
  p.add(`<circle cx="170" cy="266" r="15" fill="${grad(p, GOLD, 'd')}" stroke="${OL}" stroke-width="2.4"/><path d="M162,260 C170,252 178,268 170,272 C162,276 160,264 170,260 C180,256 178,272 170,272" stroke="${GOLD.dark}" stroke-width="2" fill="none"/>`);
  // fur mantle over the shoulders
  p.shape('M116,190 C112,170 130,158 146,164 C160,150 184,150 196,160 C212,154 228,168 224,186 C214,198 196,192 186,198 C172,190 160,198 150,192 C138,200 122,200 116,190Z', grad(p, fur, 'v'), { ol: 2.8 });
  for (let i = 0; i < 10; i++) p.add(`<path d="M${122 + i * 10},${172 + (i % 2) * 6} q3,10 -2,18" stroke="${fur.dark}" stroke-width="1.6" fill="none" opacity=".6"/>`);
  p.add(`<circle cx="190" cy="186" r="7" fill="${grad(p, GOLD, 'd')}" stroke="${OL}" stroke-width="1.6"/>`);
  // head: face + braided beard + horned helmet
  p.add('<g transform="translate(170 150) scale(1.06) translate(-170 -150)">');
  letronFace(p, 'grin');
  for (const x of [160, 184]) {
    for (let k = 0; k < 4; k++) p.add(`<ellipse cx="${x}" cy="${160 + k * 9}" rx="5.5" ry="6" fill="${p.lin(['#3a2a1e', '#0e0804'])}" stroke="${OL}" stroke-width="1.4"/>`);
    p.add(`<rect x="${x - 5}" y="${190}" width="10" height="7" rx="2" fill="${grad(p, GOLD, 'h')}" stroke="${OL}" stroke-width="1.2"/>`);
  }
  p.shape('M126,96 C120,52 146,26 176,26 C208,26 228,50 224,92 L214,96 C210,74 194,62 172,62 C152,62 138,74 134,98Z', grad(p, STEEL, 'd'), { ol: 2.8, hiD: 'M138,56 C150,40 164,32 180,32 C162,42 152,52 146,66Z', hi: 'rgba(255,255,255,.6)' });
  p.add(`<path d="M130,82 C150,68 200,64 222,82" stroke="${OL}" stroke-width="9" fill="none"/><path d="M130,82 C150,68 200,64 222,82" stroke="${GOLD.base}" stroke-width="5.5" fill="none"/>`);
  for (const x of [144, 164, 186, 206]) rivet(p, x, 76 - (x > 170 ? 0 : 2), 2.2);
  p.add(`<path d="M176,28 L176,62" stroke="${OL}" stroke-width="7"/><path d="M176,28 L176,62" stroke="${GOLD.base}" stroke-width="3.5"/>`);
  p.shape('M196,80 L204,80 L206,108 L200,112 L194,108Z', grad(p, STEEL, 'h'), { ol: 2 });
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? 132 : 214, y0 = 62;
    p.shape(`M${x0},${y0 + 8} C${x0 + s * 18},${y0} ${x0 + s * 34},${y0 - 18} ${x0 + s * 34},${y0 - 52} C${x0 + s * 28},${y0 - 30} ${x0 + s * 16},${y0 - 18} ${x0 - s * 2},${y0 - 10}Z`, p.lin(['#fffbe8', '#e8dcb8', '#a8946a'], 0, 0, 1, 1), { ol: 2.4 });
    p.add(`<path d="M${x0 + s * 8},${y0 - 2} l${s * 6},-6 M${x0 + s * 18},${y0 - 12} l${s * 6},-6 M${x0 + s * 26},${y0 - 26} l${s * 6},-4" stroke="#a8946a" stroke-width="1.6"/>`);
    p.add(`<rect x="${x0 - 7}" y="${y0 - 4}" width="14" height="10" rx="3" fill="${grad(p, GOLD, 'h')}" stroke="${OL}" stroke-width="1.4" transform="rotate(${s * 30} ${x0} ${y0})"/>`);
  }
  p.add('</g>');
  // front arm + axe + fist
  p.tube([[204, 186, 36], [218, 208, 32], [226, 230, 27]], sk);
  p.tube([[226, 230, 23], [236, 244, 21], [246, 254, 19]], sk);
  armRing(p, 214, 204, 32, 30);
  p.shape('M228,232 C236,228 246,236 246,244 L238,256 C230,256 224,250 224,242Z', grad(p, leather, 'h'), { ol: 2.2 });
  // tattoo
  p.add(`<path d="M210,196 l6,6 l6,-6 M206,206 l10,8 l10,-8" stroke="#1a0a04" stroke-width="2" fill="none" opacity=".6"/>`);
  vikingAxe(p);
  hand(p, 252, 258, sk, 12);
  p.add('</g>');
  return p.svg('10 -80 330 560', 'hero3');
}

function vikingAxe(p: Pic) {
  const ang = Math.atan2(26, 380) * 180 / Math.PI;
  p.add(`<g transform="translate(264 84) rotate(${f(ang)})">`);
  const wood = C('#c48a52', '#7a4a1e', '#3a1e08');
  p.add(`<rect x="-7" y="-20" width="14" height="390" rx="6" fill="${OL}"/><rect x="-5" y="-18" width="10" height="386" rx="4" fill="${grad(p, wood, 'h')}"/>`);
  for (let i = 0; i < 6; i++) p.add(`<path d="M-1,${30 + i * 56} q2,16 -.5,30" stroke="#3a1e08" stroke-width=".9" fill="none" opacity=".6"/>`);
  // leather wrap at the grip (hand at local ~176)
  p.add(`<rect x="-8" y="140" width="16" height="80" rx="3" fill="${grad(p, C('#9a5a2e', '#5a2a10', '#240c02'), 'h')}" stroke="${OL}" stroke-width="1.8"/>`);
  for (let k = 0; k < 10; k++) p.add(`<path d="M-8,${144 + k * 7.5} L8,${149 + k * 7.5}" stroke="#1e0a02" stroke-width="1.6"/>`);
  band(p, 0, 138, 20, 7, GOLD); band(p, 0, 222, 20, 7, GOLD); band(p, 0, 366, 18, 10, GOLD);
  p.add(`<path d="M-6,372 L0,392 L6,372Z" fill="${grad(p, STEEL, 'h')}" stroke="${OL}" stroke-width="1.8"/>`);
  // runes carved on the haft
  p.add(`<path d="M-2,250 l3,6 l-3,6 M2,280 v12 M-2,286 h4 M-2,310 l4,8 M2,310 l-4,8" stroke="#ffd84a" stroke-width="1.4" fill="none"/>`);
  // double bearded head
  const big = 'M8,-30 C30,-44 58,-62 74,-70 C88,-40 92,10 78,52 C64,44 40,40 30,46 C26,34 18,24 8,22Z';
  const small = 'M-8,-24 C-22,-34 -40,-44 -52,-46 C-60,-22 -60,8 -52,26 C-40,20 -24,20 -16,24 C-14,14 -12,8 -8,8Z';
  for (const d of [big, small]) {
    p.add(`<path d="${d}" fill="${OL}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`);
    p.add(`<path d="${d}" fill="${p.lin(['#ffffff', '#c8d2dc', '#6a7682'], 0, 0, 1, 1)}"/>`);
    const cl = p.clip(d);
    p.add(`<g clip-path="${cl}"><path d="${d}" fill="none" stroke="#fff" stroke-width="7" opacity=".7" transform="${d === big ? 'translate(4 0)' : 'translate(-4 0)'}"/><rect x="-60" y="-80" width="140" height="40" fill="rgba(255,255,255,.15)"/></g>`);
    p.add(`<path d="${d}" fill="none" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`);
  }
  // knotwork + glowing runes on the big blade
  p.add(`<g filter="${p.glow(2)}"><path d="M34,-24 l8,14 l8,-14 M38,0 v18 M32,8 h12 M56,-20 l10,26" stroke="#7ad8ff" stroke-width="2.2" fill="none"/></g>`);
  p.add(`<path d="M20,-6 C30,-14 30,10 20,6 C12,2 18,-10 26,-2" stroke="${GOLD.dark}" stroke-width="1.6" fill="none"/>`);
  // socket + top spike
  p.shape('M-10,-34 h20 v62 h-20z', grad(p, C('#8a8a96', '#4a4a56', '#1a1a22'), 'h'), { ol: 2.2 });
  for (const y of [-26, 0, 20]) rivet(p, 0, y, 2.2);
  p.add(`<path d="M-7,-34 L0,-62 L7,-34Z" fill="${grad(p, STEEL, 'h')}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`);
  // fur tassel
  p.add(`<path d="M-8,30 C-20,40 -24,60 -18,74 C-12,60 -8,48 -4,34Z" fill="${grad(p, C('#efe4d0', '#a8987a', '#4a3e30'), 'h')}" stroke="${OL}" stroke-width="1.6"/>`);
  p.add(sparkle(72, -66, 9, '#fff') + sparkle(-50, -40, 5, '#fff'));
  p.add('</g>');
}

/** Lutador (MMA) — sem camisa, short de luta, cinturão de campeão no ombro, faixa na cabeça,
 *  luvas de MMA e o soco inglês dourado. Pose de guarda. */
export function letronLutador(): string {
  const p = new Pic();
  const sk = L_SK;
  const shorts = C('#5a5a66', '#1e1e26', '#08080c');
  const red = C('#ff6a5a', '#d22a2a', '#5e0c0c');
  p.add('<g transform="translate(170 462) scale(1.1) translate(-170 -462)">');
  p.add('<ellipse cx="172" cy="462" rx="104" ry="13" fill="rgba(0,0,0,.32)"/>');
  // headband tails flying behind
  p.shape('M132,92 C114,96 98,90 84,100 C96,104 100,112 92,120 C110,114 122,106 134,104Z', grad(p, red, 'h'), { ol: 2.2 });
  // back arm in guard (fist near chin)
  p.tube([[140, 186, 36], [128, 212, 32], [124, 234, 28]], sk);
  // legs (bare) + ankle tape + bare feet
  p.tube([[150, 262, 38], [142, 302, 34], [138, 340, 28]], sk);
  p.tube([[138, 340, 26], [135, 380, 23], [134, 420, 21]], sk);
  p.tube([[190, 262, 39], [198, 300, 35], [202, 338, 28]], sk);
  p.tube([[202, 338, 27], [206, 380, 24], [208, 420, 22]], sk);
  p.add(`<path d="M138,320 C140,330 142,342 138,350 M202,318 C200,330 200,342 204,350" stroke="${sk.dark}" stroke-width="2" fill="none" opacity=".7"/>`);
  for (const x of [134, 208]) { for (let k = 0; k < 3; k++) p.add(`<rect x="${x - 12}" y="${404 + k * 7}" width="24" height="7" fill="${p.lin(['#ffffff', '#d8dce0'])}" stroke="${OL}" stroke-width="1.2"/>`); p.shape(`M${x - 13},426 C${x - 14},438 ${x - 12},448 ${x - 6},448 L${x + 30},448 C${x + 38},446 ${x + 34},436 ${x + 22},432 L${x + 12},426Z`, grad(p, sk, 'v'), { ol: 2.4 }); p.add(`<path d="M${x + 22},440 v6 M${x + 28},440 v6" stroke="${sk.dark}" stroke-width="1.4"/>`); }
  // fight shorts
  p.shape('M130,252 L120,330 C140,340 162,340 172,332 L172,292 L174,332 C186,340 206,340 222,330 L212,252Z', grad(p, shorts, 'h'), { ol: 2.8 });
  p.add(`<path d="M124,300 L120,328 C130,332 140,334 150,334 L150,300Z" fill="${red.base}" stroke="${OL}" stroke-width="1.8"/><path d="M218,300 L222,328 C212,332 202,334 192,334 L192,300Z" fill="${red.base}" stroke="${OL}" stroke-width="1.8"/>`);
  p.add(`<path d="M128,292 L216,292" stroke="${GOLD.base}" stroke-width="3"/>`);
  p.shape('M128,250 C150,262 192,262 214,250 L214,268 C192,280 150,280 128,268Z', grad(p, C('#ffe8a0', '#e8b848', '#8a5e10'), 'v'), { ol: 2.4 });
  p.add(`<text x="171" y="270" font-family="Lilita" font-size="13" text-anchor="middle" fill="#1e1e26">LETRON</text>`);
  // bare torso with muscles
  const torso = 'M128,182 C146,164 196,162 212,178 C220,204 216,236 208,262 C190,276 148,276 136,262 C124,236 120,206 128,182Z';
  p.shape(torso, p.rad([sk.light, sk.base, sk.dark], 0.35, 0.3, 0.95), { ol: 3, shadeD: 'M196,170 C222,196 220,244 208,270 L230,270 L230,170Z', shade: 'rgba(20,6,0,.3)' });
  p.add(`<path d="M138,200 C150,214 164,214 168,200 M172,200 C178,214 194,214 204,200" stroke="${sk.dark}" stroke-width="2.4" fill="none"/>`);
  p.add(`<path d="M170,214 V258 M152,226 C158,230 164,230 168,226 M172,226 C176,230 184,230 190,226 M154,242 C160,246 164,246 168,242 M172,242 C176,246 182,246 188,242" stroke="${sk.dark}" stroke-width="2" fill="none"/>`);
  p.add(`<path d="M142,194 C150,206 160,208 166,200" stroke="${sk.light}" stroke-width="2.4" fill="none" opacity=".6"/>`);
  // championship belt over the shoulder
  p.add(`<path d="M206,176 L132,262" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="M206,176 L132,262" stroke="#1a1a22" stroke-width="19" stroke-linecap="round"/><path d="M206,176 L132,262" stroke="${GOLD.base}" stroke-width="2" stroke-dasharray="4 6" transform="translate(4 4)"/>`);
  p.add('<g transform="rotate(-49 168 220)">');
  p.add(`<ellipse cx="168" cy="220" rx="34" ry="24" fill="${p.rad([GOLD.light, GOLD.base, GOLD.dark], 0.4, 0.3, 0.9)}" stroke="${OL}" stroke-width="2.6"/><ellipse cx="168" cy="220" rx="26" ry="17" fill="none" stroke="${GOLD.dark}" stroke-width="2"/>`);
  gem(p, 168, 218, 9, C('#ffb0b0', '#e02a3a', '#5a0610'));
  for (const s of [-1, 1]) p.add(`<rect x="${168 + s * 44 - 9}" y="211" width="18" height="18" rx="3" fill="${grad(p, GOLD, 'd')}" stroke="${OL}" stroke-width="1.8"/>`);
  p.add(star(168, 206, 4, '#fff', '') + '</g>');
  // head: face + buzz cut + headband
  p.add('<g transform="translate(170 150) scale(1.06) translate(-170 -150)">');
  letronFace(p, 'grin');
  p.shape('M128,98 C118,58 142,30 172,30 C202,30 220,50 218,82 C208,66 192,58 172,58 C152,60 138,72 134,98Z', p.lin(['#2a1a12', '#0e0804']), { ol: 2.4 });
  for (let i = 0; i < 26; i++) p.add(`<circle cx="${f(136 + (i % 9) * 9 + (Math.floor(i / 9) % 2) * 4)}" cy="${f(44 + Math.floor(i / 9) * 10)}" r="1" fill="#4a3a2a"/>`);
  p.add(`<path d="M128,92 C150,74 196,70 218,82" stroke="${OL}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M128,92 C150,74 196,70 218,82" stroke="${red.base}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M130,88 C152,72 194,68 216,78" stroke="${red.light}" stroke-width="2" fill="none"/>`);
  p.add(`<path d="M206,92 c2,6 -2,10 -3,6 z" fill="#bff4ff" stroke="${OL}" stroke-width=".8"/>`);
  p.add('</g>');
  // back forearm in guard, glove in front of the chest
  p.tube([[124, 234, 25], [138, 222, 23], [150, 210, 21]], sk);
  mmaGlove(p, 154, 198, red, false);
  // front arm guard: elbow down, fist up
  p.tube([[204, 186, 36], [222, 212, 32], [236, 236, 28]], sk);
  p.tube([[236, 236, 26], [240, 210, 24], [240, 186, 22]], sk);
  mmaGlove(p, 242, 168, red, true);
  p.add('</g>');
  return p.svg('10 -80 330 560', 'hero3');
}

function mmaGlove(p: Pic, x: number, y: number, c: C3, knuckles: boolean) {
  // wrist strap
  p.add(`<rect x="${x - 15}" y="${y + 12}" width="30" height="14" rx="4" fill="${p.lin(['#ffffff', '#c8ccd0'])}" stroke="${OL}" stroke-width="2"/><path d="M${x - 15},${y + 19} h30" stroke="${c.base}" stroke-width="2.4"/>`);
  // padded fist
  p.shape(`M${x - 18},${y + 14} C${x - 22},${y - 4} ${x - 16},${y - 22} ${x},${y - 22} C${x + 18},${y - 22} ${x + 24},${y - 6} ${x + 20},${y + 14}Z`, p.rad([c.light, c.base, c.dark], 0.35, 0.3, 0.9), { ol: 2.6, hiD: `M${x - 14},${y - 4} C${x - 12},${y - 16} ${x - 4},${y - 20} ${x + 4},${y - 18} C${x - 4},${y - 12} ${x - 8},${y - 4} ${x - 10},${y + 6}Z`, hi: 'rgba(255,255,255,.4)' });
  p.add(`<path d="M${x - 14},${y - 2} h${30} M${x - 12},${y - 12} h${26}" stroke="${c.dark}" stroke-width="1.6" opacity=".7"/>`);
  if (knuckles) {
    // brass knuckles (soco inglês)
    p.add(`<path d="M${x + 14},${y - 22} C${x + 26},${y - 20} ${x + 28},${y + 10} ${x + 18},${y + 14}" stroke="${OL}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M${x + 14},${y - 22} C${x + 26},${y - 20} ${x + 28},${y + 10} ${x + 18},${y + 14}" stroke="${p.lin([GOLD.light, GOLD.base, GOLD.dark], 0, 0, 1, 0)}" stroke-width="7" fill="none" stroke-linecap="round"/>`);
    for (const yy of [-16, -5, 6]) p.add(`<circle cx="${x + 25}" cy="${y + yy}" r="4.6" fill="${p.rad([GOLD.light, GOLD.base, GOLD.dark])}" stroke="${OL}" stroke-width="1.6"/>`);
    p.add(sparkle(x + 32, y - 26, 8, '#fff') + `<path d="M${x + 38},${y - 4} l10,-2 M${x + 38},${y + 4} l12,2" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`);
  }
}

// ============================================================================= BYLE
const B_SK = SK.byle;

/** Enfermeira — vestido branco e menta, avental com cruz, touca, laço rosa, bolsinha de remédios,
 *  mão com cura em corações e a "Seringa Sagrada". */
export function byleEnfermeira(): string {
  const p = new Pic();
  const sk = B_SK;
  const white = C('#ffffff', '#eef4f4', '#a8bcc0');
  const mint = C('#d0fff0', '#6ad8b8', '#1e8a70');
  const pink = C('#ffd0e4', '#ff6aa8', '#a8205a');
  p.add('<g transform="translate(170 462) scale(0.97) translate(-170 -462)">');
  p.add('<ellipse cx="172" cy="462" rx="88" ry="12" fill="rgba(0,0,0,.3)"/>');
  byleBackHair(p);
  // skirt + apron
  p.shape('M138,250 C126,300 116,350 110,400 C140,412 206,412 232,398 C224,350 214,300 204,250Z', grad(p, mint, 'h'), { ol: 3 });
  p.add(`<path d="M110,398 C140,410 206,410 232,396" stroke="#fff" stroke-width="6" fill="none"/><path d="M112,404 q10,8 20,0 q10,8 20,0 q10,8 20,0 q10,8 20,0 q10,8 20,0 q10,8 20,0" stroke="${OL}" stroke-width="2" fill="#fff"/>`);
  p.shape('M148,256 C142,300 140,340 140,388 C160,396 188,396 204,388 C202,340 198,300 192,256Z', grad(p, white, 'h'), { ol: 2.4 });
  p.add(`<path d="M164,330 h16 M172,322 v16" stroke="${pink.base}" stroke-width="5" stroke-linecap="round"/><rect x="156" y="316" width="32" height="28" rx="5" fill="none" stroke="${pink.base}" stroke-width="1.6" stroke-dasharray="3 2"/>`);
  // legs: white stockings + pink shoes
  for (const x of [150, 188]) { p.tube([[x, 396, 18], [x + 1, 420, 16], [x, 434, 15]], white); p.shape(`M${x - 14},432 C${x - 14},424 ${x + 14},422 ${x + 16},432 L${x + 22},444 C${x + 24},452 ${x - 16},454 ${x - 18},448Z`, grad(p, pink, 'v'), { ol: 2.4 }); p.add(`<path d="M${x - 10},430 C${x - 2},426 ${x + 6},426 ${x + 12},430" stroke="${OL}" stroke-width="2" fill="none"/>`); }
  // back arm raised: healing glow with hearts and plus signs
  p.add(`<circle cx="98" cy="122" r="58" fill="${p.rad(['#f0fff8@0.95', '#8af0c8@0.45', '#ff8ac8@0'], 0.5, 0.5, 0.5)}"/>`);
  p.shape('M140,186 C126,190 110,194 104,180 C100,170 108,162 118,164 L138,172Z', grad(p, white, 'd'), { ol: 2.6 });
  p.shape('M104,186 C88,190 82,174 88,162 C96,150 116,152 120,164 C118,178 114,186 104,186Z', grad(p, white, 'd'), { ol: 2.6 });
  p.add(`<path d="M86,176 C94,186 110,188 118,180" stroke="${pink.base}" stroke-width="3.5" fill="none"/>`);
  p.tube([[104, 164, 14], [100, 150, 13], [98, 140, 12]], sk);
  hand(p, 98, 136, sk, 9);
  const heart = (x: number, y: number, s: number, c: string) => p.add(`<path d="M${x},${y + s * 0.9} C${x - s * 1.4},${y} ${x - s},${y - s} ${x},${y - s * 0.3} C${x + s},${y - s} ${x + s * 1.4},${y} ${x},${y + s * 0.9}Z" fill="${c}" stroke="${OL}" stroke-width="1.4"/>`);
  p.add(`<g filter="${p.glow(4)}"><circle cx="98" cy="112" r="14" fill="#c8ffe8"/></g>`);
  heart(98, 112, 9, '#ff6aa8'); heart(70, 92, 6, '#ff9ac8'); heart(126, 84, 5, '#ff6aa8');
  p.add(`<path d="M66,130 h10 M71,125 v10 M122,118 h8 M126,114 v8" stroke="#3ad8a0" stroke-width="3" stroke-linecap="round"/>`);
  p.add(sparkle(132, 104, 6, '#fff') + sparkle(60, 112, 5, '#e8fff4'));
  // torso: blouse + collar + bow
  p.shape('M136,184 C148,170 186,168 200,178 C206,202 204,228 200,254 C184,262 152,262 140,254 C132,228 130,204 136,184Z', grad(p, white, 'h'), { ol: 2.8 });
  p.shape('M140,180 C150,196 160,200 170,196 C180,200 192,196 200,178 C188,170 152,170 140,180Z', grad(p, mint, 'v'), { ol: 2.4 });
  p.shape('M156,196 C146,186 142,206 154,206 L170,200 L186,206 C198,206 194,186 184,196 L170,200Z', grad(p, pink, 'v'), { ol: 2 });
  p.add(`<circle cx="170" cy="200" r="5" fill="${pink.dark}" stroke="${OL}" stroke-width="1.4"/>`);
  for (const y of [220, 236]) p.add(`<circle cx="170" cy="${y}" r="3" fill="${mint.base}" stroke="${OL}" stroke-width="1.2"/>`);
  // belt with medicine pouch + vials
  p.shape('M138,242 C154,252 184,252 202,242 L202,258 C184,268 154,268 138,258Z', grad(p, mint, 'v'), { ol: 2.4 });
  p.shape('M184,250 h20 v18 C204,276 184,276 184,268Z', grad(p, white, 'h'), { ol: 2 });
  p.add(`<path d="M190,259 h8 M194,255 v8" stroke="${pink.base}" stroke-width="2.4"/>`);
  for (const [x, c] of [[146, '#ff6aa8'], [158, '#6ad8b8']] as [number, string][]) p.shape(`M${x},254 h7 v6 C${x + 11},262 ${x + 12},272 ${x + 3},274 C${x - 6},272 ${x - 4},262 ${x},260Z`, p.lin(['#ffffff', c]), { ol: 1.6 });
  // head + nurse cap
  byleFace(p, 'calm');
  p.add('<g transform="rotate(-8 172 40)">');
  p.shape('M128,48 C130,22 150,8 176,8 C204,8 222,22 224,46 C204,40 150,40 128,48Z', grad(p, white, 'v'), { ol: 2.8 });
  p.shape('M126,50 C150,40 204,38 226,48 L224,58 C204,50 150,50 128,60Z', grad(p, mint, 'v'), { ol: 2.2 });
  p.add(`<path d="M168,22 h16 M176,14 v16" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M168,22 h16 M176,14 v16" stroke="${pink.base}" stroke-width="5.5" stroke-linecap="round"/>`);
  p.add('</g>');
  p.add(`<path d="M208,64 l10,-4 l2,8z" fill="${pink.base}" stroke="${OL}" stroke-width="1.2"/>`);
  // front arm + syringe + hand
  syringe(p);
  p.shape('M200,184 C216,192 228,210 236,226 C244,242 226,252 218,242 C208,230 196,214 192,200Z', grad(p, white, 'h'), { ol: 2.6 });
  p.shape('M216,228 C230,222 254,234 252,248 C246,256 226,256 218,248Z', grad(p, white, 'h'), { ol: 2.6 });
  p.add(`<path d="M218,248 C228,258 244,256 254,246" stroke="${pink.base}" stroke-width="3.5" fill="none"/>`);
  hand(p, 248, 238, sk, 10);
  p.add('</g>');
  return p.svg('40 -90 290 570', 'hero3');
}

function syringe(p: Pic) {
  const ang = Math.atan2(30, 400) * 180 / Math.PI;
  p.add(`<g transform="translate(268 30) rotate(${f(ang)})">`);
  // needle (bottom, toward the ground)
  p.add(`<path d="M-2,300 L0,410 L2,300Z" fill="${grad(p, STEEL, 'h')}" stroke="${OL}" stroke-width="1.6"/><path d="M-1,310 L-.4,400" stroke="#fff" stroke-width=".8"/>`);
  p.shape('M-8,286 h16 l-4,16 h-8z', grad(p, GOLD, 'h'), { ol: 2 });
  // barrel (glass) with glowing liquid
  const barrel = 'M-18,0 h36 v272 c0,10 -8,16 -18,16 c-10,0 -18,-6 -18,-16Z';
  p.add(`<path d="${barrel}" fill="rgba(220,250,255,.35)" stroke="${OL}" stroke-width="2.6"/>`);
  const cl = p.clip(barrel);
  p.add(`<g clip-path="${cl}"><rect x="-20" y="90" width="40" height="210" fill="${p.lin(['#c8ffb0', '#5ad890', '#1e8a60'], 0, 0, 1, 0)}" opacity=".9"/><path d="M-20,90 q10,-6 20,0 t20,0" fill="#e8fff0"/>`);
  for (const [x, y, r] of [[-6, 140, 3], [6, 180, 2.2], [-4, 230, 2.6], [8, 250, 1.8], [0, 120, 1.6]]) p.add(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".8"/>`);
  p.add(`<rect x="-14" y="0" width="6" height="290" fill="#fff" opacity=".45"/></g>`);
  for (let i = 1; i < 14; i++) p.add(`<path d="M8,${i * 20} h${i % 2 ? 6 : 10}" stroke="${OL}" stroke-width="1.4"/>`);
  p.add(`<g filter="${p.glow(4)}"><path d="M-18,96 h36" stroke="#8affc8" stroke-width="2" opacity=".6"/></g>`);
  // gold collar + finger flanges with wings
  p.shape('M-26,-8 h52 v12 h-52z', grad(p, GOLD, 'v'), { ol: 2.2 });
  for (const s of [-1, 1]) p.add(`<path d="M${s * 26},-4 C${s * 40},-20 ${s * 56},-18 ${s * 62},-30 C${s * 54},-6 ${s * 40},2 ${s * 26},4Z" fill="${p.lin(['#ffffff', '#e0ecf4'])}" stroke="${OL}" stroke-width="1.8"/><path d="M${s * 34},-6 q${s * 8},-6 ${s * 18},-8 M${s * 32},0 q${s * 8},-4 ${s * 16},-4" stroke="#a8bcc8" stroke-width="1.2" fill="none"/>`);
  // plunger rod + ring handle with heart
  p.add(`<rect x="-5" y="-70" width="10" height="64" fill="${grad(p, STEEL, 'h')}" stroke="${OL}" stroke-width="1.8"/>`);
  p.add(`<circle cx="0" cy="-90" r="20" fill="none" stroke="${OL}" stroke-width="10"/><circle cx="0" cy="-90" r="20" fill="none" stroke="${p.lin([GOLD.light, GOLD.base, GOLD.dark])}" stroke-width="6"/>`);
  p.add(`<path d="M0,-78 C-16,-88 -12,-104 0,-96 C12,-104 16,-88 0,-78Z" fill="#ff6aa8" stroke="${OL}" stroke-width="1.6"/><path d="M-5,-94 q2,-3 5,-1" stroke="#fff" stroke-width="1.4" fill="none"/>`);
  // hanging charm: little cross
  p.add(`<path d="M-26,4 C-30,16 -28,24 -30,32" stroke="${GOLD.dark}" stroke-width="1.4" fill="none" stroke-dasharray="2 1.2"/><path d="M-36,38 h12 M-30,32 v12" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-36,38 h12 M-30,32 v12" stroke="#ff6aa8" stroke-width="3.4" stroke-linecap="round"/>`);
  p.add(sparkle(26, -110, 8, '#fff') + sparkle(-24, 60, 5, '#e8fff4'));
  p.add('</g>');
}

/** Bruxa — vestido preto e roxo rasgado com teia, meias listradas, chapéu torto remendado com morcego,
 *  colar de caveira, orbe de maldição e o "Cajado da Caveira Sussurrante". */
export function byleBruxa(): string {
  const p = new Pic();
  const sk = B_SK;
  const black = C('#5a5a6a', '#26262e', '#0a0a10');
  const purple = C('#d0a0ff', '#7a2ac0', '#2e0a50');
  const toxic = C('#e0ffb0', '#8af04a', '#2a7a10');
  p.add('<g transform="translate(170 462) scale(0.97) translate(-170 -462)">');
  p.add('<ellipse cx="172" cy="462" rx="88" ry="12" fill="rgba(0,0,0,.3)"/>');
  byleBackHair(p);
  // striped stockings + pointy boots
  for (const x of [150, 188]) {
    p.tube([[x, 360, 19], [x + 1, 400, 17], [x, 432, 15]], purple);
    for (let k = 0; k < 6; k++) p.add(`<path d="M${x - 9},${368 + k * 11} h18" stroke="#120818" stroke-width="5"/>`);
    p.shape(`M${x - 14},428 C${x - 14},420 ${x + 14},418 ${x + 16},428 L${x + 34},440 C${x + 44},434 ${x + 42},446 ${x + 30},450 L${x - 18},450Z`, grad(p, black, 'v'), { ol: 2.4 });
    p.add(`<rect x="${x - 4}" y="430" width="10" height="8" rx="1" fill="none" stroke="${GOLD.base}" stroke-width="2"/>`);
  }
  // tattered skirt: purple under + black over with web
  p.shape('M140,250 C128,290 120,330 114,372 L126,364 L134,384 L146,366 L158,388 L170,368 L182,390 L194,368 L206,386 L216,364 L228,372 C222,330 214,290 204,250Z', grad(p, purple, 'h'), { ol: 2.6 });
  const over = 'M138,250 C128,284 120,318 116,352 L128,342 L136,360 L150,340 L162,362 L176,340 L190,360 L202,338 L216,356 L226,346 C220,312 212,282 204,250Z';
  p.shape(over, grad(p, black, 'h'), { ol: 2.8 });
  const cl = p.clip(over);
  let web = '';
  for (let i = 0; i < 7; i++) { const a = Math.PI * (0.15 + i * 0.12); web += `M170,250 L${f(170 + Math.cos(a) * 140)},${f(250 + Math.sin(a) * 140)} `; }
  for (const r of [30, 55, 80, 105]) { web += `M${f(170 + Math.cos(Math.PI * 0.15) * r)},${f(250 + Math.sin(Math.PI * 0.15) * r)} `; for (let i = 1; i < 7; i++) { const a = Math.PI * (0.15 + i * 0.12), a0 = a - 0.06; web += `Q${f(170 + Math.cos(a0) * r * 0.9)},${f(250 + Math.sin(a0) * r * 0.9)} ${f(170 + Math.cos(a) * r)},${f(250 + Math.sin(a) * r)} `; } }
  p.add(`<g clip-path="${cl}"><path d="${web}" stroke="#8a7aa8" stroke-width="1.2" fill="none" opacity=".7"/></g>`);
  p.add(`<path d="M116,350 L128,340 L136,358 L150,338 L162,360 L176,338 L190,358 L202,336 L216,354 L226,344" stroke="${toxic.base}" stroke-width="2.4" fill="none" opacity=".9"/>`);
  // back arm raised: curse orb
  p.add(`<circle cx="98" cy="122" r="58" fill="${p.rad(['#f0d0ff@0.85', '#a04ae0@0.4', '#2a0a4a@0'], 0.5, 0.5, 0.5)}"/>`);
  p.shape('M140,186 C126,190 110,194 104,180 C100,170 108,162 118,164 L138,172Z', grad(p, purple, 'd'), { ol: 2.6 });
  p.shape('M104,186 C88,190 80,170 88,160 L96,168 L100,156 L110,166 L120,164 C118,178 114,186 104,186Z', grad(p, purple, 'd'), { ol: 2.6 });
  p.tube([[104, 164, 14], [100, 150, 13], [98, 140, 12]], sk);
  hand(p, 98, 136, sk, 9);
  p.add(`<g filter="${p.glow(5)}"><circle cx="98" cy="110" r="16" fill="${p.rad(['#e0ffb0', '#8af04a', '#4a0a7a'], 0.4, 0.4, 0.8)}"/></g>`);
  p.add(`<path d="M86,108 C90,96 106,96 110,108 C110,116 104,120 98,120 C92,120 86,116 86,108Z" fill="#1a0a24" opacity=".55"/><circle cx="93" cy="108" r="3" fill="#e0ffb0"/><circle cx="103" cy="108" r="3" fill="#e0ffb0"/><path d="M92,116 h12" stroke="#e0ffb0" stroke-width="1.4" stroke-dasharray="2 1.5"/>`);
  for (let i = 0; i < 3; i++) { const a = i * 2.1; p.add(`<path d="M${f(98 + Math.cos(a) * 24)},${f(110 + Math.sin(a) * 24)} q${f(Math.cos(a + 1.6) * 14)},${f(Math.sin(a + 1.6) * 14)} ${f(Math.cos(a + 1.2) * 20)},${f(Math.sin(a + 1.2) * 20)}" stroke="#c08aff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`); }
  p.add(sparkle(66, 92, 6, '#e0ffb0') + sparkle(130, 132, 5, '#d0a0ff'));
  // torso: corset with green laces + shawl
  p.shape('M136,184 C148,170 186,168 200,178 C206,202 204,228 200,254 C184,262 152,262 140,254 C132,228 130,204 136,184Z', grad(p, purple, 'h'), { ol: 2.8 });
  p.shape('M142,206 C156,200 186,200 198,206 L198,254 C184,262 154,262 142,254Z', grad(p, black, 'h'), { ol: 2.4 });
  for (let k = 0; k < 5; k++) p.add(`<path d="M164,${212 + k * 9} L176,${218 + k * 9} M176,${212 + k * 9} L164,${218 + k * 9}" stroke="${toxic.base}" stroke-width="2"/>`);
  p.shape('M126,190 C130,168 206,164 214,188 L206,214 L196,200 L186,220 L176,202 L166,222 L156,202 L146,218 L138,200 L130,212Z', grad(p, black, 'h'), { ol: 2.6 });
  // skull necklace
  p.add(`<path d="M154,176 C162,190 178,190 186,176" stroke="${GOLD.dark}" stroke-width="1.6" fill="none"/><path d="M164,190 C164,182 176,182 176,190 C176,196 172,198 170,198 C168,198 164,196 164,190Z" fill="#f4f0e4" stroke="${OL}" stroke-width="1.4"/><circle cx="167.5" cy="190" r="1.6" fill="${OL}"/><circle cx="172.5" cy="190" r="1.6" fill="${OL}"/>`);
  // potion on the belt
  p.shape('M188,248 h10 v6 C202,256 204,264 196,270 C188,270 184,264 188,256Z', p.lin(['#e0ffb0', '#8af04a']), { ol: 1.8 });
  p.add(`<path d="M190,246 h6 v-6 h-6z" fill="#8a5a2e" stroke="${OL}" stroke-width="1.2"/>`);
  // head (dark lips) + crooked witch hat
  byleFace(p, 'smirk', '#5a1a7a');
  p.add(`<path d="M150,94 q8,-4 18,-2 M184,92 q8,-3 16,0" stroke="#6a2a9a" stroke-width="2.4" fill="none" opacity=".7"/>`);
  p.add('<g transform="rotate(-11 172 50)">');
  p.shape('M124,48 C136,20 140,-10 132,-40 C150,-60 168,-70 196,-78 C186,-60 176,-46 178,-30 C182,-6 196,22 228,46Z', grad(p, black, 'h'), { ol: 3, hiD: 'M134,-36 C142,-12 140,20 130,46 L124,46 C134,20 138,-10 134,-36Z', hi: 'rgba(255,255,255,.15)' });
  p.add(`<path d="M196,-78 L210,-72 L202,-66Z" fill="${black.base}" stroke="${OL}" stroke-width="2"/>`);
  p.add(`<rect x="146" y="-18" width="24" height="20" fill="#3a2a4a" stroke="${OL}" stroke-width="1.6" transform="rotate(10 158 -8)"/><path d="M148,-14 l20,4 M148,-6 l20,4 M154,-18 l-2,20 M162,-16 l-2,20" stroke="#8a7aa8" stroke-width="1" stroke-dasharray="2 2"/>`);
  p.shape('M70,58 C92,36 254,32 276,56 C270,72 90,74 70,58Z', grad(p, black, 'v'), { ol: 3, hiD: 'M72,56 C110,42 220,38 274,54 C220,46 120,50 72,60Z', hi: 'rgba(255,255,255,.18)' });
  p.shape('M124,46 C148,38 200,36 228,46 L226,30 C200,22 150,24 128,32Z', grad(p, purple, 'v'), { ol: 2.4 });
  p.add(`<rect x="166" y="28" width="20" height="16" rx="2" fill="none" stroke="${GOLD.base}" stroke-width="3"/>`);
  // little bat on the brim
  p.add(`<path d="M232,40 C238,30 246,30 250,36 C254,30 262,30 268,40 C262,38 258,42 256,46 C254,42 252,42 250,44 C248,42 246,42 244,46 C242,42 238,38 232,40Z" fill="#1a1224" stroke="${OL}" stroke-width="1.4"/><circle cx="248" cy="38" r="1.4" fill="#ff5ae0"/><circle cx="253" cy="38" r="1.4" fill="#ff5ae0"/>`);
  p.add('</g>');
  // spider hanging from the brim
  p.add(`<path d="M96,70 V112" stroke="#d8d8e0" stroke-width="1"/><circle cx="96" cy="116" r="5" fill="#1a1224" stroke="${OL}" stroke-width="1"/><path d="M91,114 l-6,-4 M91,118 l-6,4 M101,114 l6,-4 M101,118 l6,4" stroke="#1a1224" stroke-width="1.4"/>`);
  // front arm + skull staff + hand
  skullStaff(p);
  p.shape('M200,184 C216,192 228,210 236,226 C244,242 226,252 218,242 C208,230 196,214 192,200Z', grad(p, purple, 'h'), { ol: 2.6 });
  p.shape('M216,228 C226,222 238,230 246,226 L240,236 L252,240 C246,256 226,256 218,248Z', grad(p, black, 'h'), { ol: 2.6 });
  hand(p, 248, 238, sk, 10);
  p.add('</g>');
  return p.svg('40 -90 290 570', 'hero3');
}

function skullStaff(p: Pic) {
  const ang = Math.atan2(30, 386) * 180 / Math.PI;
  p.add(`<g transform="translate(266 70) rotate(${f(ang)})">`);
  const wood = C('#8a7a6a', '#3a2e26', '#120c08');
  // gnarled shaft
  const pts: Pt[] = [];
  for (let y = -10; y <= 390; y += 20) pts.push([Math.sin(y / 30) * 4 + (y > 360 ? 0 : 0), y]);
  const tube = pts.map(([x, y]) => [x, y, 11 - (y > 330 ? (y - 330) / 10 : 0)] as [number, number, number]);
  p.tube(tube, wood, { ol: 2.6 });
  for (const [y, s] of [[60, 1], [150, -1], [250, 1]]) p.add(`<path d="M${s * 4},${y} C${s * 14},${y - 6} ${s * 20},${y - 16} ${s * 18},${y - 26}" stroke="${OL}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${s * 4},${y} C${s * 14},${y - 6} ${s * 20},${y - 16} ${s * 18},${y - 26}" stroke="${wood.base}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  // thorny purple vine
  let vine = 'M0,20';
  for (let y = 20; y <= 230; y += 10) vine += ` L${f(Math.sin(y / 14) * 9)},${y}`;
  p.add(`<path d="${vine}" stroke="${OL}" stroke-width="4" fill="none"/><path d="${vine}" stroke="#7a2ac0" stroke-width="2.2" fill="none"/>`);
  for (let y = 30; y < 230; y += 22) { const x = Math.sin(y / 14) * 9; p.add(`<path d="M${f(x - 2)},${y} l${x > 0 ? 7 : -7},-4 l-3,6z" fill="#1a0a24" stroke="${OL}" stroke-width=".8"/>`); }
  // claw holding the skull
  for (const s of [-1, 1]) p.add(`<path d="M${s * 3},0 C${s * 22},-6 ${s * 26},-30 ${s * 16},-48" stroke="${OL}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${s * 3},0 C${s * 22},-6 ${s * 26},-30 ${s * 16},-48" stroke="${wood.base}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  // skull
  p.add(`<ellipse cx="2" cy="-48" rx="40" ry="34" fill="#a04ae0" opacity=".35" filter="${p.blur(8)}"/>`);
  p.shape('M-24,-46 C-28,-82 30,-86 28,-50 C28,-38 22,-32 18,-30 L16,-18 L-14,-18 L-16,-30 C-20,-32 -24,-38 -24,-46Z', p.rad(['#ffffff', '#ece6d4', '#a89a7a'], 0.4, 0.3, 0.9), { ol: 2.6 });
  p.add(`<path d="M-14,-18 v6 h30 v-6 M-8,-18 v6 M-2,-18 v6 M4,-18 v6 M10,-18 v6" stroke="${OL}" stroke-width="1.6" fill="#ece6d4"/>`);
  p.add(`<path d="M-2,-36 l4,-8 l4,8z" fill="${OL}"/><path d="M-12,-70 q6,4 4,10" stroke="#a89a7a" stroke-width="1.4" fill="none"/>`);
  for (const x of [-10, 14]) {
    p.add(`<ellipse cx="${x}" cy="-50" rx="8" ry="9" fill="#120818"/>`);
    p.add(`<g filter="${p.glow(3)}"><path d="M${x - 4},-46 C${x - 6},-56 ${x},-58 ${x - 2},-68 C${x + 6},-60 ${x + 6},-54 ${x + 4},-46Z" fill="#c060ff"/></g><circle cx="${x}" cy="-48" r="2.6" fill="#e0ffb0"/>`);
  }
  // cursed flame on top
  p.add(`<g filter="${p.glow(4)}"><path d="M-10,-78 C-16,-96 -4,-100 -6,-116 C4,-104 2,-98 6,-110 C16,-96 14,-86 10,-78Z" fill="${p.lin(['#e0ffb0', '#8af04a', '#7a2ac0'])}"/></g>`);
  // hanging charms: bone + bat wing + chain
  p.add(`<path d="M-20,-28 C-24,-10 -26,4 -24,18" stroke="#8a8a96" stroke-width="1.6" fill="none" stroke-dasharray="3 1.6"/><path d="M-32,22 h16 m-16,0 a3,3 0 1 1 0,0.1 M-16,22 a3,3 0 1 1 0,0.1" stroke="#f4f0e4" stroke-width="4" stroke-linecap="round"/>`);
  p.add(`<path d="M18,-24 C22,-8 22,4 20,14" stroke="#8a8a96" stroke-width="1.6" fill="none" stroke-dasharray="3 1.6"/><path d="M20,16 C28,12 34,16 36,24 C30,22 28,26 26,30 C24,26 22,26 20,28Z" fill="#1a1224" stroke="${OL}" stroke-width="1.2"/>`);
  p.add(`<path d="M-8,0 C-18,12 -22,30 -34,40 C-24,40 -18,34 -14,28 C-12,40 -16,52 -24,60 C-10,54 -6,36 -4,6Z" fill="${p.lin(['#c08aff', '#7a2ac0', '#2e0a50'])}" stroke="${OL}" stroke-width="1.6"/>`);
  p.add(sparkle(30, -90, 7, '#e0ffb0') + sparkle(-34, -70, 5, '#d0a0ff'));
  p.add('</g>');
}

// helper to avoid unused import warnings
void smooth; void mix;
