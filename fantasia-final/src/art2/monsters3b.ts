// Monstros novos no padrão v3 (contorno grosso, sombreado em camadas, rostos com personalidade).
// Todos olham para a esquerda (para os heróis). Chão em y=206 no MON_VB; o chefe tem viewBox próprio.
import { OL, Pic, Pt, mix, smooth, sparkle } from './kit';
import { C, C3, grad } from './heroes3';
import { MON_VB } from './monsters3';

const f = (n: number) => n.toFixed(1);
const G = 206;
function rng(seed: number) { let r = seed; return () => { r = (r * 9301 + 49297) % 233280; return r / 233280; }; }

/** Tufo de pelo/folha curvo apontando no ângulo `ang`. */
function tuft(p: Pic, x: number, y: number, ang: number, len: number, wid: number, fill: string, ol = 1.6, bend = 0.35) {
  const ca = Math.cos(ang), sa = Math.sin(ang);
  const tx = x + ca * len, ty = y + sa * len;
  const nx = -sa, ny = ca;
  const b = bend * len;
  const d = `M${f(x + nx * wid)},${f(y + ny * wid)} Q${f(x + ca * len * 0.5 + nx * (wid * 0.4) + ca * 0 - nx * b * 0.2)},${f(y + sa * len * 0.5 + ny * wid * 0.4 - ny * b * 0.2)} ${f(tx - nx * b * 0.3)},${f(ty - ny * b * 0.3)} Q${f(x + ca * len * 0.45 - nx * wid * 0.6)},${f(y + sa * len * 0.45 - ny * wid * 0.6)} ${f(x - nx * wid)},${f(y - ny * wid)}Z`;
  p.add(`<path d="${d}" fill="${fill}" stroke="${OL}" stroke-width="${ol}" stroke-linejoin="round"/>`);
}

/** Olho de fera amendoado com sobrancelha baixa (raiva). s=+1 olho mais perto da câmera, -1 o de trás. */
function beastEye(p: Pic, x: number, y: number, w: number, h: number, ang: number, c: { glow: string; iris: string; socket?: string }, o: { slit?: boolean; lid?: string } = {}) {
  p.add(`<g transform="translate(${f(x)} ${f(y)}) rotate(${ang})">`);
  p.add(`<ellipse cx="0" cy="${f(h * 0.1)}" rx="${f(w * 1.5)}" ry="${f(h * 1.5)}" fill="${c.socket ?? '#05030a'}" opacity=".7" filter="${p.blur(3)}"/>`);
  p.add(`<ellipse cx="0" cy="0" rx="${f(w * 1.3)}" ry="${f(h * 1.1)}" fill="${c.glow}" opacity=".45" filter="${p.blur(4)}"/>`);
  const d = `M${f(-w)},${f(h * 0.15)} Q${f(-w * 0.2)},${f(-h * 1.05)} ${f(w)},${f(-h * 0.25)} Q${f(w * 0.2)},${f(h * 1.05)} ${f(-w)},${f(h * 0.15)}Z`;
  p.add(`<path d="${d}" fill="${p.rad(['#fffbe0', c.glow, c.iris], 0.45, 0.45, 0.7)}" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>`);
  if (o.slit !== false) p.add(`<ellipse cx="${f(-w * 0.12)}" cy="0" rx="${f(w * 0.14)}" ry="${f(h * 0.62)}" fill="#120406"/>`);
  else p.add(`<circle cx="${f(-w * 0.15)}" cy="0" r="${f(h * 0.42)}" fill="#120406"/>`);
  p.add(`<circle cx="${f(-w * 0.42)}" cy="${f(-h * 0.25)}" r="${f(h * 0.2)}" fill="#fff"/>`);
  // heavy angry lid
  p.add(`<path d="M${f(-w * 1.25)},${f(-h * 0.95)} L${f(w * 1.2)},${f(-h * 0.05)} L${f(w * 1.2)},${f(-h * 0.7)} Q${f(0)},${f(-h * 1.6)} ${f(-w * 1.25)},${f(-h * 1.3)}Z" fill="${o.lid ?? OL}"/>`);
  p.add(`<path d="M${f(-w * 1.25)},${f(-h * 0.95)} L${f(w * 1.2)},${f(-h * 0.05)}" stroke="${OL}" stroke-width="2.6" stroke-linecap="round"/>`);
  p.add('</g>');
}

/** Presa curva. dir=+1 para baixo, -1 para cima. */
function fang(p: Pic, x: number, y: number, w: number, len: number, dir = 1, lean = 0) {
  p.add(`<path d="M${f(x - w)},${f(y)} Q${f(x - w * 0.6 + lean * 0.5)},${f(y + dir * len * 0.7)} ${f(x + lean)},${f(y + dir * len)} Q${f(x + w * 0.5 + lean * 0.5)},${f(y + dir * len * 0.5)} ${f(x + w)},${f(y)}Z" fill="${p.lin(dir > 0 ? ['#ffffff', '#f0e6c8', '#b8a47a'] : ['#b8a47a', '#f0e6c8', '#ffffff'])}" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/>`);
}

/** Marca da Semente Sombria: mancha roxa brilhante com veias. */
function seedMark(p: Pic, x: number, y: number, r: number, rnd: () => number) {
  p.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 2.2)}" fill="#c040ff" opacity=".35" filter="${p.blur(5)}"/>`);
  let v = '';
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + rnd() * 0.5, l = r * (1.6 + rnd() * 1.2);
    v += `M${f(x + Math.cos(a) * r * 0.6)},${f(y + Math.sin(a) * r * 0.6)} Q${f(x + Math.cos(a + 0.3) * l * 0.6)},${f(y + Math.sin(a + 0.3) * l * 0.6)} ${f(x + Math.cos(a) * l)},${f(y + Math.sin(a) * l)} `;
  }
  p.add(`<path d="${v}" stroke="#2a0838" stroke-width="3" fill="none" stroke-linecap="round"/><path d="${v}" stroke="#ff6ae8" stroke-width="1.2" fill="none" stroke-linecap="round"/>`);
  p.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r * 0.8)}" ry="${f(r)}" fill="${p.rad(['#ffd0ff', '#b030e0', '#2a0838'], 0.4, 0.35, 0.8)}" stroke="${OL}" stroke-width="1.6"/>`);
  p.add(`<path d="M${f(x)},${f(y - r * 0.7)} q${f(r * 0.3)},${f(r * 0.7)} 0,${f(r * 1.4)}" stroke="#2a0838" stroke-width="1.2" fill="none"/>`);
}

function shadow(p: Pic, cx: number, rx: number, ry = 9, y = G + 2, op = 0.45) {
  p.add(`<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="rgba(8,12,6,${op})" filter="${p.blur(3)}"/>`);
}

// =============================================================================
/** Lobo Sombrio — agachado pronto para o bote, pelo eriçado, focinho rosnando, marca da semente no ombro. */
export function lobo3(): string {
  const p = new Pic();
  const r = rng(11);
  const fur = C('#b4c0d4', '#5e6a86', '#262c40');
  const furD = C('#7a86a0', '#3a4258', '#161a28');
  const belly = C('#e8eef4', '#b8c2d0', '#6a7488');
  shadow(p, 140, 108);
  // tail (bushy) behind
  const tail = 'M204,118 C224,108 236,92 240,66 C248,48 262,50 258,70 C254,96 238,122 210,138Z';
  p.shape(tail, grad(p, furD, 'h'), { ol: 2.6 });
  for (let i = 0; i < 9; i++) { const t = i / 8, x = 210 + t * 44, y = 128 - t * 70; tuft(p, x + 4, y, -0.6 - t * 0.8, 14, 5, i % 2 ? furD.base : furD.light, 1.4); }
  tuft(p, 254, 58, -1.6, 16, 6, '#d8e0ec', 1.4);
  // far legs
  p.tube([[96, 150, 18], [90, 178, 14], [86, 200, 12]], furD, { ol: 2.4 });
  p.tube([[206, 140, 22], [222, 168, 14], [212, 200, 11]], furD, { ol: 2.4 });
  for (const x of [82, 208]) p.add(`<ellipse cx="${x}" cy="203" rx="12" ry="6" fill="${furD.base}" stroke="${OL}" stroke-width="2"/>`);
  // body
  const body = 'M96,116 C110,90 150,82 186,90 C214,96 228,116 224,140 C220,160 196,168 170,164 C146,162 124,166 108,160 C94,152 88,132 96,116Z';
  p.shape(body, p.lin([fur.light, fur.base, fur.dark], 0.2, 0, 0.5, 1), { ol: 3, shadeD: 'M90,140 C130,150 180,150 230,136 L230,180 L90,180Z', shade: 'rgba(10,10,30,.35)' });
  p.add(`<path d="M112,158 C140,164 170,160 196,160 C176,170 140,172 112,158Z" fill="${belly.base}" opacity=".8"/>`);
  // fur strokes on body
  for (let i = 0; i < 26; i++) { const x = 110 + r() * 110, y = 100 + r() * 50; p.add(`<path d="M${f(x)},${f(y)} q${f(6 + r() * 4)},${f(2 + r() * 3)} ${f(12 + r() * 6)},${f(6 + r() * 4)}" stroke="${r() > 0.5 ? fur.dark : fur.light}" stroke-width="1.2" fill="none" opacity=".55"/>`); }
  // hackles: spiky raised fur along the back, purple tips
  for (let i = 0; i < 14; i++) {
    const t = i / 13, x = 104 + t * 110, y = 104 - Math.sin(t * Math.PI) * 18 + t * 4;
    const len = 14 + Math.sin(t * Math.PI) * 14 + r() * 4;
    tuft(p, x, y + 4, -1.9 + t * 0.9, len, 5.5, i % 3 === 0 ? '#3a1a50' : furD.base, 1.6, 0.3);
    if (i % 3 === 0) p.add(`<circle cx="${f(x + Math.cos(-1.9 + t * 0.9) * len)}" cy="${f(y + 4 + Math.sin(-1.9 + t * 0.9) * len)}" r="2" fill="#ff6ae8" filter="${p.glow(1.5)}"/>`);
  }
  // seed mark on the shoulder
  seedMark(p, 150, 122, 7, r);
  // scar
  p.add(`<path d="M186,108 l14,14 M190,104 l4,6 M196,112 l4,6" stroke="#e8c8d0" stroke-width="2" stroke-linecap="round"/>`);
  // near rear leg: haunch + hock + paw
  p.shape('M178,112 C206,106 226,124 220,150 C216,166 206,174 196,170 C186,162 176,142 178,112Z', p.lin([fur.light, fur.base, fur.dark], 0.2, 0, 0.8, 1), { ol: 2.6 });
  p.tube([[204, 162, 18], [214, 182, 12], [206, 200, 11]], fur, { ol: 2.4 });
  // neck ruff (mane)
  p.shape('M118,82 C100,80 80,96 76,120 C74,140 86,158 102,166 C112,150 124,132 128,110 C130,98 126,88 118,82Z', grad(p, fur, 'h'), { ol: 2.6 });
  for (let i = 0; i < 10; i++) { const a = 1.6 + i * 0.22; tuft(p, 104 + Math.cos(a) * 26, 122 + Math.sin(a) * 34, a + 0.3, 13, 5, i % 2 ? fur.light : fur.base, 1.4); }
  // near front leg
  p.tube([[112, 140, 24], [104, 168, 17], [98, 194, 14]], fur, { ol: 2.6 });
  // paws with claws
  const paw = (x: number, y: number, c: C3) => {
    p.shape(`M${x - 16},${y + 4} C${x - 18},${y - 8} ${x + 10},${y - 10} ${x + 12},${y + 2} L${x + 12},${y + 6} L${x - 16},${y + 6}Z`, grad(p, c, 'v'), { ol: 2.4 });
    for (const dx of [-14, -8, -2]) p.add(`<path d="M${x + dx},${y + 4} l-5,4 l6,-1z" fill="#f4ecd8" stroke="${OL}" stroke-width="1"/>`);
    p.add(`<path d="M${x - 8},${y - 3} v6 M${x - 2},${y - 4} v7" stroke="${c.dark}" stroke-width="1.2"/>`);
  };
  paw(98, 198, fur); paw(206, 198, fur);
  // head
  const skull = 'M60,82 C74,62 106,62 120,80 C128,94 124,116 110,128 C96,138 74,138 58,130Z';
  // back ear
  p.shape('M98,72 L118,30 L124,74Z', grad(p, furD, 'h'), { ol: 2.4 });
  p.shape(skull, p.lin([fur.light, fur.base, fur.dark], 0.3, 0, 0.7, 1), { ol: 2.8 });
  // snout + snarl
  p.shape('M64,90 C48,88 26,94 14,104 C8,110 10,118 20,118 L64,118Z', p.lin([fur.light, fur.base], 0, 0, 0, 1), { ol: 2.6 });
  p.add(`<path d="M40,96 q4,-4 8,0 M48,93 q4,-4 8,0 M56,92 q4,-4 8,0" stroke="${fur.dark}" stroke-width="1.6" fill="none"/>`);
  // nose
  p.add(`<path d="M8,104 C8,96 22,96 24,104 C22,110 10,110 8,104Z" fill="${p.lin(['#4a4a5a', '#0a0a12'])}" stroke="${OL}" stroke-width="1.6"/><ellipse cx="13" cy="101" rx="3" ry="1.6" fill="#fff" opacity=".7"/>`);
  // open jaw
  const mouth = 'M18,118 L70,118 C74,126 70,136 60,138 C44,142 28,140 22,132Z';
  p.add(`<path d="${mouth}" fill="${p.lin(['#5a0a1a', '#1a0206'])}" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`);
  p.add(`<path d="M30,132 C40,128 54,128 62,132" stroke="#c84a6a" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  for (const [x, l] of [[22, 12], [34, 7], [44, 6], [54, 8], [64, 5]]) fang(p, x, 118, 3, l, 1, -0.5);
  for (const [x, l] of [[28, 9], [40, 5], [52, 6]]) fang(p, x, 137, 2.6, l, -1, 0.5);
  p.shape('M22,134 C30,148 56,152 70,140 L72,130 C60,140 40,142 22,134Z', grad(p, fur, 'v'), { ol: 2.2 });
  // drool
  p.add(`<path d="M34,140 c-1,8 -3,12 1,16 c3,-4 1,-8 2,-16z" fill="#d8f4ff" opacity=".8" stroke="${OL}" stroke-width=".8"/>`);
  // cheek fur
  for (let i = 0; i < 5; i++) tuft(p, 78 + i * 6, 128 + i * 2, 1.9 + i * 0.1, 12, 4, fur.light, 1.3);
  // eye
  beastEye(p, 70, 92, 10, 6, 14, { glow: '#ffe14a', iris: '#d86a00' }, { lid: fur.dark });
  // front ear
  p.shape('M102,76 L104,26 L130,70Z', grad(p, fur, 'h'), { ol: 2.6 });
  p.add(`<path d="M106,68 L107,38 L122,66Z" fill="#c88a9a" opacity=".8"/><path d="M110,30 l4,8" stroke="${OL}" stroke-width="2"/>`);
  // forehead brow wrinkle
  p.add(`<path d="M80,80 q6,-4 14,-2 M84,86 q6,-3 12,0" stroke="${fur.dark}" stroke-width="1.6" fill="none"/>`);
  p.add(sparkle(16, 94, 4, '#fff'));
  return p.svg(MON_VB, 'mon3');
}

// =============================================================================
/** Cogumelo Venenoso — chapéu vermelho de pintas, lamelas, rosto no caule, bracinhos, esporos tóxicos e filhotes. */
export function cogumelo3(): string {
  const p = new Pic();
  const r = rng(23);
  const cap = C('#ff8a7a', '#d8283a', '#5e0614');
  const stem = C('#fffaf0', '#e8dcc4', '#9a8a6a');
  shadow(p, 130, 84);
  // spore cloud
  for (let i = 0; i < 22; i++) { const x = 40 + r() * 190, y = 20 + r() * 150; p.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.5 + r() * 3)}" fill="${r() > 0.5 ? '#c8ff6a' : '#d8a0ff'}" opacity="${f(0.4 + r() * 0.5)}" filter="${p.glow(1.5)}"/>`); }
  // baby mushrooms at the feet
  const baby = (x: number, s: number) => {
    p.tube([[x, G, 7 * s], [x + 1, G - 14 * s, 6 * s]], stem, { ol: 1.8 });
    p.shape(`M${x - 14 * s},${G - 12 * s} C${x - 12 * s},${G - 30 * s} ${x + 12 * s},${G - 30 * s} ${x + 14 * s},${G - 12 * s}Z`, p.rad([cap.light, cap.base, cap.dark], 0.35, 0.3, 0.9), { ol: 1.8 });
    p.add(`<circle cx="${x - 4 * s}" cy="${G - 22 * s}" r="${2.4 * s}" fill="#fff" stroke="${OL}" stroke-width=".8"/><circle cx="${x - 3 * s}" cy="${G - 8 * s}" r="1.2" fill="${OL}"/><circle cx="${x + 3 * s}" cy="${G - 8 * s}" r="1.2" fill="${OL}"/>`);
  };
  baby(56, 1); baby(212, 0.8);
  // root feet
  for (const [x, s] of [[108, -1], [152, 1]]) {
    p.tube([[x, 186, 18], [x + s * 10, 200, 14], [x + s * 22, 204, 8]], stem, { ol: 2.4 });
    p.add(`<path d="M${x + s * 18},204 l${s * 8},2 M${x + s * 14},205 l${s * 6},5" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>`);
  }
  // back arm
  p.tube([[164, 140, 12], [184, 150, 10], [196, 138, 8]], stem, { ol: 2.2 });
  // stem body
  const st = 'M100,108 C94,140 92,170 100,196 C118,204 146,204 162,196 C170,170 168,140 162,108Z';
  p.shape(st, p.lin([stem.light, stem.base, stem.dark], 0, 0, 1, 0), { ol: 3, shadeD: 'M146,104 C160,140 162,176 156,204 L174,204 L174,104Z', shade: 'rgba(80,60,20,.25)' });
  for (let i = 0; i < 6; i++) p.add(`<path d="M${f(104 + i * 10)},${f(170 + r() * 10)} q2,10 0,22" stroke="${stem.dark}" stroke-width="1" fill="none" opacity=".5"/>`);
  // skirt ring (annulus) torn
  p.shape('M94,124 C110,116 152,116 168,124 L172,138 L164,134 L158,142 L148,136 L140,144 L130,136 L120,144 L112,136 L102,142 L96,134 L90,138Z', p.lin(['#ffffff', '#e0d4bc']), { ol: 2.2 });
  // face on the stem
  beastEye(p, 112, 154, 9, 7, 16, { glow: '#d8ff6a', iris: '#4a8a00' }, { lid: stem.dark, slit: false });
  beastEye(p, 144, 152, 8, 6.5, -14, { glow: '#d8ff6a', iris: '#4a8a00' }, { lid: stem.dark, slit: false });
  // wide crooked grin
  const m = 'M106,170 C116,176 140,176 152,166 C150,182 134,190 122,188 C112,186 106,180 106,170Z';
  p.add(`<path d="${m}" fill="${p.lin(['#4a0a2a', '#14020a'])}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>`);
  const cm = p.clip(m);
  p.add(`<g clip-path="${cm}"><ellipse cx="128" cy="190" rx="16" ry="8" fill="#a8e040" opacity=".8"/></g>`);
  for (const [x, l] of [[112, 6], [122, 7], [132, 7], [142, 6]]) fang(p, x, 172 + (x > 130 ? -2 : 0), 3.4, l, 1);
  p.add(`<path d="M126,186 c0,8 -3,12 0,16 c3,-4 1,-8 2,-16z" fill="#c8ff6a" stroke="${OL}" stroke-width="1"/>`);
  // front arm with tiny fist
  p.tube([[100, 140, 12], [80, 152, 10], [70, 140, 9]], stem, { ol: 2.2 });
  p.add(`<circle cx="68" cy="136" r="9" fill="${p.rad([stem.light, stem.base, stem.dark])}" stroke="${OL}" stroke-width="2.2"/><path d="M62,132 h10 M62,138 h10" stroke="${stem.dark}" stroke-width="1.2"/>`);
  // cap: underside gills
  p.shape('M38,108 C70,128 190,128 222,108 C200,120 60,120 38,108Z', p.lin(['#f0d8b0', '#a07a4a']), { ol: 2.4 });
  for (let i = 0; i < 26; i++) { const t = i / 25, x = 44 + t * 172; p.add(`<path d="M${f(x)},${f(110 + Math.sin(t * Math.PI) * 6)} L130,${f(124)}" stroke="#7a5a30" stroke-width=".9" opacity=".6"/>`); }
  // cap dome
  const dome = 'M34,108 C26,64 74,22 130,20 C186,22 236,62 226,108 C200,122 60,122 34,108Z';
  p.shape(dome, p.rad([cap.light, cap.base, cap.dark], 0.38, 0.25, 0.85), { ol: 3.2, shadeD: 'M30,96 C80,118 180,118 232,96 L232,130 L30,130Z', shade: 'rgba(40,0,10,.35)', hiD: 'M62,58 C80,36 110,28 130,28 C104,38 84,52 74,72Z', hi: 'rgba(255,255,255,.5)' });
  // raised spots
  for (const [x, y, rx, ry] of [[90, 50, 14, 9], [140, 38, 16, 9], [186, 62, 12, 8], [62, 86, 10, 7], [116, 80, 12, 8], [204, 92, 9, 6], [164, 84, 8, 5], [44, 100, 6, 4]]) {
    p.add(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${p.rad(['#ffffff', '#f4ecd8', '#c8b898'], 0.35, 0.3, 0.9)}" stroke="${OL}" stroke-width="1.6"/><ellipse cx="${x - rx * 0.3}" cy="${y - ry * 0.35}" rx="${rx * 0.35}" ry="${ry * 0.25}" fill="#fff"/>`);
  }
  // corruption: purple veins + glowing pustule
  p.add(`<path d="M190,104 C196,88 206,82 216,76 M196,92 C204,96 210,98 218,94" stroke="#2a0838" stroke-width="3" fill="none"/><path d="M190,104 C196,88 206,82 216,76 M196,92 C204,96 210,98 218,94" stroke="#ff6ae8" stroke-width="1" fill="none"/>`);
  p.add(`<circle cx="210" cy="80" r="5" fill="${p.rad(['#ffd0ff', '#c040e0', '#3a0848'])}" stroke="${OL}" stroke-width="1.2" filter="${p.glow(1.5)}"/>`);
  // shadow of the cap over the face
  p.add(`<path d="M98,124 C120,132 146,132 164,124 L164,132 C146,140 118,140 98,132Z" fill="rgba(40,10,0,.25)"/>`);
  p.add(sparkle(78, 44, 6, '#fff'));
  return p.svg(MON_VB, 'mon3');
}

// =============================================================================
/** Morcego Vampiro — asas abertas com membrana rasgada, orelhonas, presas e olhos vermelhos. Voando. */
export function morcego3(): string {
  const p = new Pic();
  const r = rng(5);
  const fur = C('#8a6aa8', '#4a2e66', '#1c0e2e');
  const mem = C('#a87ac8', '#5e3a80', '#24103a');
  shadow(p, 130, 50, 7, G + 2, 0.35);
  const cx = 130, cy = 96;
  // wings: bones + scalloped membrane
  for (const s of [-1, 1]) {
    const sh: Pt = [cx + s * 22, cy - 6];
    const elbow: Pt = [cx + s * 62, cy - 40];
    const wrist: Pt = [cx + s * 96, cy - 30];
    const tips: Pt[] = [[cx + s * 126, cy - 54], [cx + s * 128, cy - 6], [cx + s * 112, cy + 30], [cx + s * 80, cy + 44]];
    let d = `M${sh[0]},${sh[1]} L${elbow[0]},${elbow[1]} L${wrist[0]},${wrist[1]} L${tips[0][0]},${tips[0][1]}`;
    const prev: Pt[] = [tips[0], tips[1], tips[2], tips[3], [cx + s * 26, cy + 26]];
    for (let i = 1; i < prev.length; i++) {
      const [ax, ay] = prev[i - 1], [bx, by] = prev[i];
      const mx = (ax + bx) / 2 - (wrist[0] - (ax + bx) / 2) * 0.22, my = (ay + by) / 2 - (wrist[1] - (ay + by) / 2) * 0.22;
      d += ` Q${f(mx)},${f(my)} ${bx},${by}`;
    }
    d += 'Z';
    p.shape(d, p.lin([mem.light, mem.base, mem.dark], s < 0 ? 1 : 0, 0, s < 0 ? 0 : 1, 1), { ol: 2.6 });
    // torn holes
    p.add(`<path d="M${cx + s * 100},${cy + 6} q${s * 6},-4 ${s * 8},2 q${-s * 2},6 ${-s * 8},-2z M${cx + s * 70},${cy + 18} l${s * 6},-2 l${s * 2},5z" fill="#1a1c3a" stroke="${OL}" stroke-width="1.2"/>`);
    // bones
    p.add(`<path d="M${sh[0]},${sh[1]} L${elbow[0]},${elbow[1]} L${wrist[0]},${wrist[1]}" stroke="${OL}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${sh[0]},${sh[1]} L${elbow[0]},${elbow[1]} L${wrist[0]},${wrist[1]}" stroke="${fur.base}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
    for (const t of tips) p.add(`<path d="M${wrist[0]},${wrist[1]} L${t[0]},${t[1]}" stroke="${OL}" stroke-width="4.4" stroke-linecap="round"/><path d="M${wrist[0]},${wrist[1]} L${t[0]},${t[1]}" stroke="${fur.light}" stroke-width="2" stroke-linecap="round"/>`);
    p.add(`<path d="M${wrist[0]},${wrist[1]} l${s * 4},-12 l${s * 2},10z" fill="#f4ecd8" stroke="${OL}" stroke-width="1.2"/>`);
    // membrane veins
    p.add(`<path d="M${cx + s * 40},${cy + 4} q${s * 20},-6 ${s * 40},4 M${cx + s * 50},${cy - 16} q${s * 20},0 ${s * 44},-10" stroke="${mem.dark}" stroke-width="1" fill="none" opacity=".7"/>`);
  }
  // feet dangling
  for (const s of [-1, 1]) p.add(`<path d="M${cx + s * 8},${cy + 36} l${s * 2},12 l${s * -4},6 M${cx + s * 10},${cy + 48} l${s * 4},6" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  // ears
  for (const s of [-1, 1]) {
    p.shape(`M${cx + s * 10},${cy - 24} L${cx + s * 30},${cy - 74} C${cx + s * 40},${cy - 52} ${cx + s * 36},${cy - 30} ${cx + s * 26},${cy - 16}Z`, grad(p, fur, 'h'), { ol: 2.4 });
    p.add(`<path d="M${cx + s * 16},${cy - 26} L${cx + s * 29},${cy - 62} C${cx + s * 34},${cy - 46} ${cx + s * 32},${cy - 32} ${cx + s * 25},${cy - 22}Z" fill="#e08aa8" opacity=".75"/>`);
  }
  // furry body
  const body = `M${cx - 28},${cy - 10} C${cx - 30},${cy - 36} ${cx + 30},${cy - 36} ${cx + 28},${cy - 10} C${cx + 30},${cy + 20} ${cx + 16},${cy + 40} ${cx},${cy + 42} C${cx - 16},${cy + 40} ${cx - 30},${cy + 20} ${cx - 28},${cy - 10}Z`;
  p.shape(body, p.rad([fur.light, fur.base, fur.dark], 0.4, 0.3, 0.8), { ol: 2.8 });
  for (let i = 0; i < 12; i++) { const a = Math.PI * (0.15 + i * 0.065); tuft(p, cx + Math.cos(a) * 24, cy + 8 + Math.sin(a) * 30, a, 9, 3.4, i % 2 ? fur.base : fur.dark, 1.2); }
  p.add(`<path d="M${cx - 12},${cy + 18} q12,8 24,0" stroke="${fur.light}" stroke-width="1.6" fill="none" opacity=".6"/>`);
  seedMark(p, cx + 12, cy + 24, 4.5, r);
  // face
  beastEye(p, cx - 12, cy - 14, 8, 6, 18, { glow: '#ff5a4a', iris: '#a00010' }, { lid: fur.dark });
  beastEye(p, cx + 12, cy - 14, 8, 6, -18, { glow: '#ff5a4a', iris: '#a00010' }, { lid: fur.dark });
  p.add(`<path d="M${cx - 5},${cy - 4} C${cx - 4},${cy - 9} ${cx + 4},${cy - 9} ${cx + 5},${cy - 4} L${cx},${cy}Z" fill="#e08aa8" stroke="${OL}" stroke-width="1.4"/>`);
  const m = `M${cx - 16},${cy + 2} C${cx - 8},${cy + 8} ${cx + 8},${cy + 8} ${cx + 16},${cy + 2} C${cx + 12},${cy + 18} ${cx - 12},${cy + 18} ${cx - 16},${cy + 2}Z`;
  p.add(`<path d="${m}" fill="${p.lin(['#6a0a2a', '#1a0208'])}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`);
  fang(p, cx - 8, cy + 5, 3, 11, 1); fang(p, cx + 8, cy + 5, 3, 11, 1);
  p.add(`<path d="M${cx - 3},${cy + 12} q3,3 6,0" stroke="#e05a7a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
  p.add(`<path d="M${cx + 8},${cy + 16} c0,6 -2,8 0,11 c2,-3 1,-5 1,-11z" fill="#ff3a4a" stroke="${OL}" stroke-width=".8"/>`);
  // motion lines
  for (const s of [-1, 1]) p.add(`<path d="M${cx + s * 136},${cy - 40} q${s * 8},10 0,20 M${cx + s * 140},${cy - 8} q${s * 8},10 0,20" stroke="#fff" stroke-width="2" fill="none" opacity=".4" stroke-linecap="round"/>`);
  return p.svg(MON_VB, 'mon3');
}

// =============================================================================
/** Vespa Ferrão-Tóxico — abdômen listrado apontando o ferrão, olhos compostos, mandíbulas, 4 asas com veias. */
export function vespa3(): string {
  const p = new Pic();
  const r = rng(41);
  const yel = C('#fff38a', '#f2b81a', '#8a5600');
  const blk = C('#5a5468', '#24202e', '#0a080e');
  shadow(p, 134, 54, 7, G + 2, 0.35);
  const wing = (x: number, y: number, ang: number, len: number, wid: number, op: number) => {
    const d = `M0,0 C${len * 0.3},${-wid} ${len * 0.85},${-wid * 0.9} ${len},${-wid * 0.2} C${len * 0.9},${wid * 0.4} ${len * 0.4},${wid * 0.5} 0,0Z`;
    p.add(`<g transform="translate(${x} ${y}) rotate(${ang})"><path d="${d}" fill="${p.lin(['#ffffff@0.75', '#bfe8ff@0.45', '#8ac8f0@0.3'], 0, 0, 1, 0)}" stroke="${OL}" stroke-width="1.8" opacity="${op}"/>`);
    p.add(`<path d="M2,0 C${len * 0.4},${-wid * 0.5} ${len * 0.7},${-wid * 0.5} ${len * 0.95},${-wid * 0.25} M${len * 0.3},${-wid * 0.55} L${len * 0.45},${wid * 0.2} M${len * 0.6},${-wid * 0.7} L${len * 0.7},${wid * 0.1}" stroke="#3a4a6a" stroke-width="1" fill="none" opacity=".7"/>`);
    p.add(`<path d="M${len * 0.2},${-wid * 0.6} C${len * 0.5},${-wid * 0.85} ${len * 0.75},${-wid * 0.8} ${len * 0.85},${-wid * 0.55}" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/></g>`);
  };
  // back wings
  wing(134, 70, -128, 92, 26, 0.75); wing(140, 74, -100, 74, 20, 0.7);
  // abdomen (curled forward, stinger to the left-bottom)
  p.add('<g transform="rotate(30 158 100)">');
  const ab = 'M150,88 C176,70 222,78 236,104 C246,124 230,140 206,140 C186,140 164,124 150,112Z';
  p.shape(ab, p.lin([yel.light, yel.base, yel.dark], 0, 0, 0, 1), { ol: 3 });
  const cl = p.clip(ab);
  p.add(`<g clip-path="${cl}">`);
  for (const x of [172, 196, 220]) p.add(`<path d="M${x},70 C${x + 10},96 ${x + 10},120 ${x - 2},150 L${x + 12},150 C${x + 24},120 ${x + 24},96 ${x + 12},70Z" fill="${p.lin([blk.light, blk.base, blk.dark])}"/>`);
  p.add(`<path d="M150,90 C180,80 220,82 236,100" stroke="#fff" stroke-width="5" fill="none" opacity=".35"/><path d="M150,118 C176,140 220,146 240,124 L240,150 L150,150Z" fill="rgba(60,20,0,.3)"/></g>`);
  p.add(`<path d="${ab}" fill="none" stroke="${OL}" stroke-width="3"/>`);
  p.add('</g>');
  // stinger at the abdomen tip
  p.add('<g transform="rotate(30 158 100)">');
  p.add(`<path d="M234,96 C246,100 256,104 270,106 C256,110 246,114 234,118Z" fill="${p.lin(['#ffffff', '#c8c8d8', '#6a6a7a'])}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/><path d="M236,104 C248,105 258,106 266,106" stroke="#fff" stroke-width="1.2"/>`);
  p.add(`<circle cx="272" cy="106" r="4" fill="#9aff3a" stroke="${OL}" stroke-width="1" filter="${p.glow(2)}"/>`);
  p.add('</g>');
  // legs (6) dangling
  for (const [x, y, dx] of [[100, 120, -8], [112, 124, 0], [124, 124, 8], [106, 118, -18], [118, 122, -4], [130, 120, 12]] as [number, number, number][]) {
    p.add(`<path d="M${x},${y} l${dx * 0.6},20 l${dx * 0.4 - 4},22" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x},${y} l${dx * 0.6},20 l${dx * 0.4 - 4},22" stroke="${blk.light}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
    p.add(`<circle cx="${x + dx * 0.6}" cy="${y + 20}" r="2.6" fill="${yel.base}" stroke="${OL}" stroke-width="1"/>`);
  }
  // thorax (fuzzy)
  const th = 'M96,96 C100,72 140,68 154,88 C162,104 152,124 130,128 C108,130 94,116 96,96Z';
  p.shape(th, p.rad([blk.light, blk.base, blk.dark], 0.4, 0.3, 0.8), { ol: 2.8 });
  for (let i = 0; i < 16; i++) { const a = r() * Math.PI * 2; tuft(p, 124 + Math.cos(a) * 26, 100 + Math.sin(a) * 24, a, 6, 2, i % 2 ? '#3a3448' : '#8a6a20', 1); }
  p.add(`<path d="M108,94 C116,86 132,84 142,90" stroke="${yel.base}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  seedMark(p, 128, 108, 4.5, r);
  // front wings
  wing(126, 80, -150, 98, 28, 0.9); wing(130, 84, -118, 80, 22, 0.85);
  // head
  const hd = 'M46,96 C42,74 66,60 88,66 C108,72 112,94 104,112 C96,128 72,132 56,122 C48,116 46,106 46,96Z';
  p.shape(hd, p.rad([yel.light, yel.base, yel.dark], 0.45, 0.3, 0.85), { ol: 2.8 });
  // compound eyes (faceted)
  const ceye = (x: number, y: number, rx: number, ry: number, a: number) => {
    const d = `M${x - rx},${y} a${rx},${ry} 0 1 0 ${2 * rx},0 a${rx},${ry} 0 1 0 ${-2 * rx},0Z`;
    p.add(`<g transform="rotate(${a} ${x} ${y})"><path d="${d}" fill="${p.rad(['#ff9a7a', '#c8101a', '#3a0004'], 0.35, 0.3, 0.85)}" stroke="${OL}" stroke-width="2"/>`);
    const c2 = p.clip(d);
    let hex = '';
    for (let yy = y - ry; yy < y + ry; yy += 4) for (let xx = x - rx; xx < x + rx; xx += 4.6) hex += `M${f(xx + ((yy - y) / 4 % 2 ? 2.3 : 0))},${f(yy)} l2.3,1.3 v2.6 l-2.3,1.3 l-2.3,-1.3 v-2.6z `;
    p.add(`<g clip-path="${c2}"><path d="${hex}" fill="none" stroke="#5a0008" stroke-width=".6" opacity=".7"/></g><ellipse cx="${x - rx * 0.35}" cy="${y - ry * 0.4}" rx="${rx * 0.3}" ry="${ry * 0.2}" fill="#fff" opacity=".85"/></g>`);
  };
  ceye(84, 86, 15, 19, 20);
  ceye(56, 88, 9, 14, 10);
  // angry brow plate
  p.add(`<path d="M44,74 L100,80 L96,70 C80,60 56,60 44,74Z" fill="${blk.base}" stroke="${OL}" stroke-width="2"/>`);
  // antennae
  for (const [x, y, ex, ey] of [[70, 66, 52, 22], [80, 66, 96, 18]]) p.add(`<path d="M${x},${y} Q${(x + ex) / 2 - 10},${(y + ey) / 2 - 6} ${ex},${ey}" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x},${y} Q${(x + ex) / 2 - 10},${(y + ey) / 2 - 6} ${ex},${ey}" stroke="${blk.light}" stroke-width="1.8" fill="none"/><circle cx="${ex}" cy="${ey}" r="3.4" fill="${yel.base}" stroke="${OL}" stroke-width="1.2"/>`);
  // mandibles + mouth
  p.add(`<path d="M60,118 C46,124 38,134 44,142 C50,136 58,132 66,128Z" fill="${p.lin([blk.light, blk.dark])}" stroke="${OL}" stroke-width="1.8"/><path d="M76,122 C72,136 64,144 54,146 C62,138 66,130 68,122Z" fill="${p.lin([blk.light, blk.dark])}" stroke="${OL}" stroke-width="1.8"/>`);
  p.add(`<path d="M58,120 C62,126 70,126 74,120" stroke="${OL}" stroke-width="2.4" fill="#5a0a1a"/>`);
  p.add(`<path d="M48,140 c-2,6 0,10 3,12" stroke="#9aff3a" stroke-width="2" fill="none" opacity=".9"/>`);
  // buzz lines
  for (let i = 0; i < 3; i++) p.add(`<path d="M${200 + i * 12},${40 - i * 4} q6,-6 12,0" stroke="#fff" stroke-width="2" fill="none" opacity=".45"/>`);
  return p.svg(MON_VB, 'mon3');
}

// =============================================================================
/** Flor Carnívora — boca de dionéia com dentes, pétalas em volta, olhinhos, caule grosso, folhas e cipós espinhosos. */
export function florCarnivora3(): string {
  const p = new Pic();
  const r = rng(77);
  const leaf = C('#b8f07a', '#4aa83a', '#14501a');
  const petal = C('#ffb0d8', '#e8308a', '#6a0a3a');
  shadow(p, 134, 78);
  // dirt mound + roots
  p.add(`<path d="M74,${G + 4} C90,${G - 12} 178,${G - 14} 196,${G + 4} C170,${G + 10} 100,${G + 10} 74,${G + 4}Z" fill="${p.lin(['#8a6a44', '#4a3420'])}" stroke="${OL}" stroke-width="2"/>`);
  // thorny vines (arms)
  for (const s of [-1, 1]) {
    const d = s < 0 ? `M118,170 C90,160 70,150 58,124 C50,106 58,92 70,96` : `M150,168 C186,164 206,150 214,124 C220,104 210,92 198,98`;
    p.add(`<path d="${d}" stroke="${OL}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${leaf.base}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${leaf.light}" stroke-width="1.6" fill="none" stroke-linecap="round" transform="translate(-1 -2)"/>`);
    for (const t of [0.2, 0.45, 0.7]) {
      const x = s < 0 ? 118 - t * 60 : 150 + t * 64, y = 170 - t * 60 - Math.sin(t * Math.PI) * 6;
      p.add(`<path d="M${f(x - 3)},${f(y - 2)} L${f(x + s * 6)},${f(y - 12)} L${f(x + 3)},${f(y - 1)}Z" fill="#f4e8c0" stroke="${OL}" stroke-width="1.1"/>`);
    }
    // little bud claw at the tip
    const [tx, ty] = s < 0 ? [70, 96] : [198, 98];
    p.add(`<path d="M${tx},${ty} l${s * -8},-8 M${tx},${ty} l${s * -10},2 M${tx},${ty} l${s * -4},-12" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M${tx},${ty} l${s * -8},-8 M${tx},${ty} l${s * -10},2 M${tx},${ty} l${s * -4},-12" stroke="${leaf.dark}" stroke-width="2" stroke-linecap="round"/>`);
  }
  // big ground leaves
  for (const [x, ang, len] of [[110, -2.6, 54], [158, -0.5, 58], [126, -1.9, 40], [146, -1.2, 42]] as [number, number, number][]) {
    const ca = Math.cos(ang), sa = Math.sin(ang), tx = x + ca * len, ty = 200 + sa * len * 0.5;
    const d = `M${x},200 Q${f(x + ca * len * 0.5 - sa * 18)},${f(200 + sa * len * 0.25 - 22)} ${f(tx)},${f(ty)} Q${f(x + ca * len * 0.5 + sa * 6)},${f(200 + sa * len * 0.25 + 4)} ${x},200Z`;
    p.add(`<path d="${d}" fill="${p.lin([leaf.light, leaf.base, leaf.dark])}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/><path d="M${x},200 Q${f(x + ca * len * 0.5 - sa * 6)},${f(200 + sa * len * 0.25 - 10)} ${f(tx)},${f(ty)}" stroke="${leaf.dark}" stroke-width="1.2" fill="none"/>`);
  }
  // stem (thick, curved)
  p.tube([[134, 204, 26], [138, 178, 22], [130, 150, 20], [120, 128, 19]], leaf, { ol: 2.8 });
  for (let i = 0; i < 4; i++) p.add(`<path d="M${126 + i * 3},${190 - i * 18} q8,-2 14,2" stroke="${leaf.dark}" stroke-width="1.4" fill="none"/>`);
  seedMark(p, 136, 172, 5, r);
  // petal ring behind the head
  const hx = 112, hy = 92;
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * 0.1 + (i / 9) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a), len = 66, wid = 22;
    const tx = hx + ca * len, ty = hy + sa * len * 0.9;
    const d = `M${f(hx + ca * 16)},${f(hy + sa * 14)} Q${f(hx + ca * len * 0.6 - sa * wid)},${f(hy + sa * len * 0.55 + ca * wid)} ${f(tx)},${f(ty)} Q${f(hx + ca * len * 0.6 + sa * wid)},${f(hy + sa * len * 0.55 - ca * wid)} ${f(hx + ca * 16)},${f(hy + sa * 14)}Z`;
    p.add(`<path d="${d}" fill="${p.rad([petal.light, petal.base, petal.dark], 0.2, 0.5, 1)}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>`);
    p.add(`<path d="M${f(hx + ca * 22)},${f(hy + sa * 20)} L${f(tx - ca * 8)},${f(ty - sa * 8)}" stroke="${petal.dark}" stroke-width="1.2" opacity=".7"/>`);
    for (let k = 0; k < 2; k++) p.add(`<circle cx="${f(hx + ca * (26 + k * 8) + sa * 4)}" cy="${f(hy + sa * (24 + k * 7) - ca * 4)}" r="1.6" fill="#fff4f8" opacity=".9"/>`);
  }
  // head: open flytrap jaw facing left (upper and lower lobes)
  const upper = `M${hx + 34},${hy + 2} C${hx + 30},${hy - 34} ${hx - 22},${hy - 44} ${hx - 50},${hy - 14} C${hx - 30},${hy - 10} ${hx - 4},${hy - 4} ${hx + 34},${hy + 2}Z`;
  const lower = `M${hx + 34},${hy + 6} C${hx + 30},${hy + 40} ${hx - 22},${hy + 46} ${hx - 48},${hy + 22} C${hx - 28},${hy + 18} ${hx - 4},${hy + 12} ${hx + 34},${hy + 6}Z`;
  // mouth interior
  p.add(`<path d="M${hx + 34},${hy + 4} L${hx - 50},${hy - 14} C${hx - 60},${hy + 4} ${hx - 56},${hy + 18} ${hx - 48},${hy + 22}Z" fill="${p.lin(['#ff8ab8', '#a01048', '#3a0218'], 1, 0, 0, 0)}" stroke="${OL}" stroke-width="2.2"/>`);
  p.add(`<ellipse cx="${hx - 18}" cy="${hy + 4}" rx="18" ry="7" fill="#3a0218" opacity=".7" filter="${p.blur(3)}"/>`);
  // tongue
  p.add(`<path d="M${hx - 4},${hy + 6} C${hx - 30},${hy + 2} ${hx - 52},${hy + 12} ${hx - 62},${hy + 32} C${hx - 54},${hy + 30} ${hx - 52},${hy + 36} ${hx - 58},${hy + 42} C${hx - 44},${hy + 34} ${hx - 34},${hy + 16} ${hx - 4},${hy + 12}Z" fill="${p.lin(['#ffb0c8', '#e0407a', '#7a0a30'])}" stroke="${OL}" stroke-width="1.8"/>`);
  // lobes
  for (const [d, up] of [[upper, true], [lower, false]] as [string, boolean][]) {
    p.shape(d, p.lin(up ? [leaf.light, leaf.base, leaf.dark] : [leaf.dark, leaf.base, leaf.light]), { ol: 2.8 });
    p.add(`<path d="${d}" fill="#e83a5a" opacity=".35" transform="translate(${up ? 0 : 0} ${up ? 3 : -3})" clip-path="${p.clip(d)}"/>`);
  }
  // teeth along the lobe edges (spiky cilia)
  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) / 8;
    const ux = hx + 30 - t * 80, uy = hy - 2 - t * 10;
    fang(p, ux, uy, 3.4, 12 - Math.abs(t - 0.5) * 6, 1, -1);
    const lx = hx + 30 - t * 78, ly = hy + 10 + t * 10;
    fang(p, lx, ly, 3.2, 10 - Math.abs(t - 0.5) * 6, -1, -1);
  }
  // drool strands
  p.add(`<path d="M${hx - 30},${hy - 8} C${hx - 32},${hy + 4} ${hx - 28},${hy + 10} ${hx - 30},${hy + 18}" stroke="#ffe0f0" stroke-width="1.6" fill="none" opacity=".8"/><path d="M${hx - 50},${hy + 24} c-2,8 -4,12 0,16 c3,-4 2,-8 2,-16z" fill="#c8ff9a" stroke="${OL}" stroke-width="1"/>`);
  // eyes on top of the upper lobe
  for (const [x, y, rr, a] of [[hx - 6, hy - 34, 7.5, 14], [hx + 16, hy - 30, 6.5, -10]] as [number, number, number, number][]) {
    p.tube([[x + 2, y + 14, 6], [x, y + 4, 7]], leaf, { ol: 1.8 });
    p.add(`<circle cx="${x}" cy="${y}" r="${rr + 2}" fill="${leaf.base}" stroke="${OL}" stroke-width="2"/>`);
    beastEye(p, x, y, rr * 0.9, rr * 0.75, a, { glow: '#ffe14a', iris: '#c84a00', socket: '#0a2a0a' }, { lid: leaf.dark });
  }
  // spines on the back of the lobes
  for (let i = 0; i < 5; i++) { const t = (i + 0.5) / 5; p.add(`<path d="M${f(hx + 30 - t * 70)},${f(hy - 26 - Math.sin(t * Math.PI) * 14)} l-2,-10 l6,8z" fill="#f4e8c0" stroke="${OL}" stroke-width="1"/>`); }
  p.add(sparkle(60, 60, 5, '#ffd0e8'));
  return p.svg(MON_VB, 'mon3');
}

// =============================================================================
/** Golem de Pedra — blocos de rocha com musgo, rachaduras com cristais brilhando, punhos enormes no chão. */
export function golem3(): string {
  const p = new Pic();
  const r = rng(91);
  const stone = C('#c8c4b8', '#7e7a70', '#3a3832');
  const stoneD = C('#9a968a', '#5a564e', '#26241e');
  const moss = C('#c8f07a', '#5aa03a', '#1e4a14');
  const glow = '#6af0ff';
  shadow(p, 130, 112, 10);
  const rock = (d: string, c: C3, cracks = 1) => {
    p.shape(d, p.lin([c.light, c.base, c.dark], 0.2, 0, 0.8, 1), { ol: 3 });
    const cl = p.clip(d);
    let ns = '';
    for (let i = 0; i < 18; i++) ns += `<circle cx="${f(r() * 260)}" cy="${f(r() * 230)}" r="${f(1 + r() * 2)}" fill="${r() > 0.5 ? c.dark : c.light}" opacity=".35"/>`;
    p.add(`<g clip-path="${cl}">${ns}</g>`);
    void cracks;
  };
  const crack = (pts: Pt[]) => {
    const d = 'M' + pts.map(([x, y]) => `${x},${y}`).join(' L');
    p.add(`<path d="${d}" stroke="${glow}" stroke-width="5" fill="none" opacity=".5" filter="${p.blur(2)}" stroke-linejoin="round"/><path d="${d}" stroke="#0a1a20" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="${glow}" stroke-width="1.2" fill="none" stroke-linejoin="round"/>`);
  };
  const mossOn = (x: number, y: number, w: number) => {
    p.add(`<path d="M${x - w},${y} C${x - w * 0.6},${y - 8} ${x + w * 0.6},${y - 10} ${x + w},${y} C${x + w * 0.6},${y + 4} ${x + w * 0.3},${y + 10} ${x},${y + 6} C${x - w * 0.3},${y + 12} ${x - w * 0.7},${y + 4} ${x - w},${y}Z" fill="${p.lin([moss.light, moss.base, moss.dark])}" stroke="${OL}" stroke-width="1.6"/>`);
    for (let i = 0; i < 4; i++) p.add(`<path d="M${f(x - w * 0.6 + i * w * 0.4)},${f(y + 4)} v${f(4 + r() * 6)}" stroke="${moss.base}" stroke-width="2" stroke-linecap="round"/>`);
  };
  // back arm + fist
  rock('M178,96 L214,92 L226,130 L214,140 L184,132Z', stoneD);
  rock('M206,134 L230,132 L238,168 L222,174 L206,166Z', stoneD);
  rock('M200,168 C202,156 240,154 244,168 L246,200 C232,208 208,208 200,200Z', stoneD);
  // legs
  rock('M96,160 L130,160 L132,200 L94,202Z', stone);
  rock('M138,160 L172,158 L176,202 L136,202Z', stone);
  for (const x of [112, 156]) p.add(`<path d="M${x - 14},200 h30" stroke="${stone.dark}" stroke-width="2"/>`);
  // torso: big boulder chest
  rock('M80,80 C92,58 172,52 192,74 C206,92 200,140 184,160 C160,172 104,172 86,158 C72,136 70,100 80,80Z', stone);
  // chest crystal core (Semente Sombria corrupting it)
  p.add(`<ellipse cx="136" cy="116" rx="26" ry="22" fill="${glow}" opacity=".35" filter="${p.blur(6)}"/>`);
  p.add(`<path d="M136,94 L150,112 L142,136 L128,138 L120,114Z" fill="${p.lin(['#e0ffff', '#4ad8f0', '#0a5a7a'], 0, 0, 1, 1)}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/><path d="M136,94 L136,138 M120,114 L150,112" stroke="#fff" stroke-width="1" opacity=".6"/><path d="M130,100 L124,114 L130,112Z" fill="#fff" opacity=".85"/>`);
  p.add(`<path d="M142,124 C150,120 156,128 152,134 C148,138 144,134 142,124Z" fill="#c040ff" stroke="${OL}" stroke-width="1.2" filter="${p.glow(1.5)}"/>`);
  crack([[150, 112], [166, 104], [174, 90]]); crack([[120, 114], [104, 120], [96, 140]]); crack([[142, 136], [150, 152], [146, 164]]);
  mossOn(110, 66, 24); mossOn(178, 78, 14);
  // little flowers in the moss
  for (const [x, y] of [[100, 60], [118, 58]]) p.add(`<circle cx="${x}" cy="${y}" r="3" fill="#fff4a0" stroke="${OL}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="1.2" fill="#e8a020"/>`);
  // head: small block sunk into the shoulders
  rock('M108,52 C110,32 160,28 166,48 L164,72 C150,80 118,80 108,70Z', stoneD);
  p.add(`<path d="M112,52 L162,48 L162,62 L112,64Z" fill="#0a0a10"/>`);
  for (const x of [124, 150]) p.add(`<ellipse cx="${x}" cy="57" rx="8" ry="4.5" fill="${glow}" filter="${p.glow(3)}"/><ellipse cx="${x}" cy="57" rx="3" ry="2" fill="#fff"/>`);
  p.add(`<path d="M108,48 L166,44 L164,52 L110,56Z" fill="${p.lin([stoneD.light, stoneD.base])}" stroke="${OL}" stroke-width="2.2"/>`);
  mossOn(140, 34, 16);
  // shoulder boulders
  rock('M58,74 C62,54 98,50 106,68 C110,84 96,98 78,96 C64,94 56,86 58,74Z', stone);
  mossOn(80, 58, 16);
  // front arm + huge fist on the ground
  rock('M60,94 L92,98 L90,138 L58,136Z', stone);
  crack([[66, 104], [76, 118], [72, 130]]);
  rock('M34,138 C36,124 96,120 102,138 L106,184 C96,206 42,208 30,190Z', stone);
  for (const y of [152, 168, 184]) p.add(`<path d="M36,${y} C52,${y - 4} 80,${y - 4} 102,${y}" stroke="${stone.dark}" stroke-width="2" fill="none"/>`);
  p.add(`<path d="M30,192 C44,204 92,206 104,190" stroke="${OL}" stroke-width="2.4" fill="none"/>`);
  crack([[52, 140], [60, 154], [56, 170]]);
  // pebbles + dust
  for (let i = 0; i < 8; i++) p.add(`<ellipse cx="${f(20 + r() * 230)}" cy="${f(G - 2 + r() * 6)}" rx="${f(2 + r() * 4)}" ry="${f(1.5 + r() * 2)}" fill="${stone.base}" stroke="${OL}" stroke-width="1"/>`);
  p.add(sparkle(146, 100, 6, '#fff'));
  return p.svg(MON_VB, 'mon3');
}

// =============================================================================
export const BOSS_VB = '0 0 420 380';
/** Chefe: Carvalho Ancião Corrompido — tronco com rosto, galhos-braços, copa densa, raízes, semente pulsando no peito. */
export function carvalho3(): string {
  const p = new Pic();
  const r = rng(303);
  const bark = C('#b08a5e', '#6a4428', '#2a160a');
  const barkD = C('#8a6a48', '#4a2e18', '#1a0c04');
  const leafR = ['#0e2010', '#1e4a22', '#3a7a34', '#6aac48', '#b0e07a'];
  const corrR = ['#14061a', '#341040', '#5e1e6a', '#9a3aa0', '#e08ae0'];
  const GB = 350, cx = 210;
  p.add(`<ellipse cx="${cx}" cy="200" rx="200" ry="170" fill="${p.rad(['#b03aff@0.28', '#6a1aa0@0.1', '#000@0'], 0.5, 0.5, 0.5)}"/>`);
  p.add(`<ellipse cx="${cx}" cy="${GB + 4}" rx="180" ry="16" fill="rgba(8,10,6,.55)" filter="${p.blur(4)}"/>`);
  // canopy back mass
  const blob: Pt[] = [];
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; blob.push([cx + Math.cos(a) * 170 * (0.9 + r() * 0.12), 110 + Math.sin(a) * 92 * (0.9 + r() * 0.12)]); }
  p.add(`<path d="${smooth(blob, true)}" fill="${leafR[1]}" stroke="${OL}" stroke-width="3"/>`);
  // leaves
  const ramp = (cols: string[], t: number) => cols[Math.max(0, Math.min(cols.length - 1, Math.round(t * (cols.length - 1))))];
  type L = { x: number; y: number; a: number; s: number; b: number; c: boolean };
  const leaves: L[] = [];
  for (let i = 0; i < 520; i++) {
    const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 1.02;
    const x = cx + Math.cos(a) * rr * 168, y = 110 + Math.sin(a) * rr * 92;
    const nx = (x - cx) / 168, ny = (y - 110) / 92;
    const b = 0.36 - nx * 0.14 - ny * 0.24 + (r() - 0.5) * 0.3;
    const c = Math.hypot(nx - 0.3, ny - 0.1) < 0.55 + r() * 0.2 || r() < 0.1;
    leaves.push({ x, y, a: Math.atan2(y - 110, x - cx) + (r() - 0.5) * 1.2, s: 10 + r() * 7, b, c });
  }
  leaves.sort((A, B) => A.b - B.b);
  for (const L of leaves) {
    const col = ramp(L.c ? corrR : leafR, L.b);
    const ca = Math.cos(L.a), sa = Math.sin(L.a), len = L.s * 1.5, wid = L.s * 0.55;
    const tx = L.x + ca * len, ty = L.y + sa * len, mx = (L.x + tx) / 2, my = (L.y + ty) / 2;
    p.add(`<path d="M${f(L.x)},${f(L.y)} Q${f(mx - sa * wid)},${f(my + ca * wid)} ${f(tx)},${f(ty)} Q${f(mx + sa * wid)},${f(my - ca * wid)} ${f(L.x)},${f(L.y)}Z" fill="${col}" stroke="${L.c ? '#0a020e' : '#0a1e0a'}" stroke-width="1.1"/>`);
    if (L.b > 0.66) p.add(`<path d="M${f(L.x + ca * len * 0.3)},${f(L.y + sa * len * 0.3)} L${f(tx - ca * 3)},${f(ty - sa * 3)}" stroke="rgba(255,255,220,.5)" stroke-width="1"/>`);
  }
  // glowing purple fruits / eyes in the canopy
  for (let i = 0; i < 7; i++) { const x = cx - 130 + r() * 260, y = 50 + r() * 100; p.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="12" ry="7" fill="#05020a" filter="${p.blur(2)}"/>`); for (const dx of [-4, 4]) p.add(`<ellipse cx="${f(x + dx)}" cy="${f(y)}" rx="2.6" ry="1.6" fill="#ff8af0" filter="${p.glow(1.5)}"/>`); }
  // roots
  for (const [dx, len, w] of [[-1, 150, 30], [-0.5, 90, 24], [0.45, 100, 24], [1, 160, 30], [-0.15, 50, 18]] as [number, number, number][]) {
    const x0 = cx + dx * 40, x1 = cx + dx * len;
    p.tube([[x0, GB - 50, w], [(x0 + x1) / 2, GB - 10, w * 0.6], [x1, GB + 4, 6]], bark, { ol: 2.6 });
  }
  // trunk
  const trunk = `M${cx - 62},${GB - 10} C${cx - 50},${GB - 80} ${cx - 64},${GB - 150} ${cx - 54},180 C${cx - 30},160 ${cx + 30},160 ${cx + 56},176 C${cx + 64},${GB - 150} ${cx + 52},${GB - 80} ${cx + 64},${GB - 10} C${cx + 20},${GB} ${cx - 20},${GB} ${cx - 62},${GB - 10}Z`;
  p.shape(trunk, p.lin([bark.light, bark.base, bark.dark], 0, 0, 1, 0), { ol: 3.4, shadeD: `M${cx + 20},160 C${cx + 40},220 ${cx + 40},300 ${cx + 30},${GB} L${cx + 80},${GB} L${cx + 80},160Z`, shade: 'rgba(20,6,0,.35)' });
  const tcl = p.clip(trunk);
  let grain = '';
  for (let i = 0; i < 12; i++) { const x = cx - 54 + i * 10 + r() * 4; grain += `M${f(x)},180 C${f(x + (r() - 0.5) * 16)},230 ${f(x + (r() - 0.5) * 16)},290 ${f(x + (r() - 0.5) * 10)},${GB} `; }
  p.add(`<g clip-path="${tcl}"><path d="${grain}" stroke="${bark.dark}" stroke-width="1.6" fill="none" opacity=".6"/></g>`);
  // arms (big branches with claws)
  for (const s of [-1, 1]) {
    const pts: [number, number, number][] = [[cx + s * 46, 210, 36], [cx + s * 100, 196, 28], [cx + s * 140, 220, 20], [cx + s * 160, 256, 13]];
    p.tube(pts, barkD, { ol: 2.8 });
    for (const [a, l] of [[0.6, 30], [0.1, 34], [-0.4, 26]]) {
      const ang = Math.PI / 2 + s * a * -1 + (s < 0 ? 0.3 : -0.3), x0 = cx + s * 160, y0 = 256;
      const ex = x0 + Math.cos(ang) * l * (s < 0 ? 1 : 1) + s * 6, ey = y0 + Math.sin(ang) * l;
      p.add(`<path d="M${x0},${y0} Q${f((x0 + ex) / 2 + s * 6)},${f((y0 + ey) / 2)} ${f(ex)},${f(ey)}" stroke="${OL}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M${x0},${y0} Q${f((x0 + ex) / 2 + s * 6)},${f((y0 + ey) / 2)} ${f(ex)},${f(ey)}" stroke="${barkD.base}" stroke-width="5" stroke-linecap="round" fill="none"/>`);
    }
    for (let k = 0; k < 4; k++) { const x = cx + s * (60 + k * 26), y = 200 + (k > 1 ? (k - 1) * 14 : 0); p.add(`<path d="M${x - 3},${y - 8} L${x + s * 2},${y - 22} L${x + 4},${y - 8}Z" fill="#e8d8b0" stroke="${OL}" stroke-width="1.2"/>`); }
    // purple thorny vine wrapped around the arm
    const vd = `M${cx + s * 50},224 C${cx + s * 70},196 ${cx + s * 90},226 ${cx + s * 110},200 C${cx + s * 126},210 ${cx + s * 136},236 ${cx + s * 150},236`;
    p.add(`<path d="${vd}" stroke="${OL}" stroke-width="6" fill="none"/><path d="${vd}" stroke="#5e1e6a" stroke-width="3.4" fill="none"/><path d="${vd}" stroke="#ff6ae8" stroke-width="1" fill="none" stroke-dasharray="2 8"/>`);
  }
  // face in the trunk
  const fy = 226;
  p.add(`<ellipse cx="${cx}" cy="${fy + 10}" rx="52" ry="46" fill="#050302" opacity=".5" filter="${p.blur(8)}"/>`);
  for (const [x, s] of [[cx - 24, 1], [cx + 24, -1]] as [number, number][]) {
    p.add(`<ellipse cx="${x}" cy="${fy}" rx="20" ry="15" fill="${p.rad([bark.light, bark.base, bark.dark], 0.4, 0.35, 0.75)}" stroke="${OL}" stroke-width="2.4"/>`);
    p.add(`<ellipse cx="${x}" cy="${fy}" rx="14" ry="10" fill="#050302"/>`);
    beastEye(p, x, fy + 1, 11, 7, s * 16, { glow: '#ff8af0', iris: '#a0108a', socket: '#050302' }, { lid: barkD.base });
  }
  // heavy brow ridge
  p.tube([[cx - 52, fy - 34, 12], [cx - 10, fy - 14, 14], [cx, fy - 12, 12], [cx + 10, fy - 14, 14], [cx + 52, fy - 34, 12]], barkD, { ol: 2.4 });
  // nose knot
  p.add(`<path d="M${cx - 8},${fy + 6} C${cx - 10},${fy + 22} ${cx + 10},${fy + 22} ${cx + 8},${fy + 6}" fill="${p.lin([bark.light, bark.dark])}" stroke="${OL}" stroke-width="2"/>`);
  // big jagged mouth
  const top: Pt[] = [], bot: Pt[] = [];
  const n = 11, mw = 46, my = fy + 40;
  for (let i = 0; i <= n; i++) { const t = i / n; top.push([cx - mw + t * 2 * mw, my - Math.sin(t * Math.PI) * 4 + (i % 2 ? 4 : -2)]); }
  for (let i = n; i >= 0; i--) { const t = i / n; bot.push([cx - mw + t * 2 * mw, my + Math.sin(t * Math.PI) * 34 + (i % 2 ? -3 : 3)]); }
  const md = 'M' + [...top, ...bot].map(([a, b]) => `${f(a)},${f(b)}`).join(' L') + 'Z';
  p.add(`<path d="${md}" fill="none" stroke="${OL}" stroke-width="14" stroke-linejoin="round"/><path d="${md}" fill="none" stroke="${bark.base}" stroke-width="9" stroke-linejoin="round"/>`);
  p.add(`<path d="${md}" fill="${p.lin(['#1a0604', '#050101'])}"/>`);
  const mcl = p.clip(md);
  p.add(`<g clip-path="${mcl}"><ellipse cx="${cx}" cy="${my + 30}" rx="34" ry="16" fill="#ff3bd5" opacity=".55" filter="${p.blur(7)}"/>`);
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = cx - mw + t * 2 * mw; fang(p, x, my - 2, mw / n * 0.9, 10 + r() * 10, 1, (r() - 0.5) * 4); }
  for (let i = 0; i < 7; i++) { const t = 0.12 + (i + 0.5) / 7 * 0.76, x = cx - mw + t * 2 * mw; fang(p, x, my + Math.sin(t * Math.PI) * 34 + 2, mw / n * 0.8, 8 + r() * 8, -1, (r() - 0.5) * 4); }
  p.add('</g>');
  // the Dark Seed pulsing in the chest, under the mouth
  p.add(`<circle cx="${cx}" cy="${fy + 100}" r="30" fill="#c040ff" opacity=".45" filter="${p.blur(8)}"/>`);
  let veins = '';
  for (let i = 0; i < 9; i++) { const a = Math.PI * (0.05 + (i / 8) * 0.9) * (i % 2 ? 1 : 1), l = 24 + r() * 22; veins += `M${cx},${fy + 100} Q${f(cx + Math.cos(a + 0.4) * l * 0.6)},${f(fy + 100 + Math.sin(a + 0.4) * l * 0.6)} ${f(cx + Math.cos(a) * l)},${f(fy + 100 + Math.sin(a) * l)} `; }
  p.add(`<g clip-path="${tcl}"><path d="${veins}" stroke="#2a0838" stroke-width="4" fill="none"/><path d="${veins}" stroke="#ff6ae8" stroke-width="1.6" fill="none"/></g>`);
  p.add(`<path d="M${cx},${fy + 82} C${cx + 16},${fy + 88} ${cx + 16},${fy + 112} ${cx},${fy + 120} C${cx - 16},${fy + 112} ${cx - 16},${fy + 88} ${cx},${fy + 82}Z" fill="${p.rad(['#ffd8ff', '#c040ff', '#3a0848'], 0.4, 0.35, 0.8)}" stroke="${OL}" stroke-width="2.4"/><path d="M${cx - 4},${fy + 90} q-4,8 0,16" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`);
  // moss + mushrooms on the trunk
  for (const [x, y] of [[cx - 50, 300], [cx + 44, 290]]) p.add(`<path d="M${x - 14},${y} C${x - 8},${y - 8} ${x + 8},${y - 8} ${x + 14},${y} C${x + 6},${y + 6} ${x - 6},${y + 6} ${x - 14},${y}Z" fill="${p.lin(['#a8e070', '#3a7a28'])}" stroke="${OL}" stroke-width="1.4"/>`);
  for (const [x, y] of [[cx + 58, 262], [cx + 62, 276]]) p.add(`<path d="M${x},${y} C${x + 2},${y - 10} ${x + 20},${y - 10} ${x + 22},${y}Z" fill="${p.lin(['#ff9a7a', '#c8283a'])}" stroke="${OL}" stroke-width="1.4"/><circle cx="${x + 9}" cy="${y - 5}" r="1.8" fill="#fff"/>`);
  // falling corrupted leaves + spores
  for (let i = 0; i < 10; i++) { const x = 20 + r() * 380, y = 200 + r() * 140; p.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.5 + r() * 2.5)}" fill="#ff8af0" opacity=".7" filter="${p.glow(1.5)}"/>`); }
  void mix;
  return p.svg(BOSS_VB, 'mon3');
}
