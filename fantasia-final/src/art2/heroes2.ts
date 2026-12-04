import { OL, Pic, eye, mix, sparkle, star } from './kit';

interface Skin { base: string; shade: string; light: string }
const SKIN: Record<string, Skin> = {
  neymur: { base: '#c98d62', shade: '#9a6440', light: '#e9b78f' },
  letron: { base: '#6e4630', shade: '#47291a', light: '#98694c' },
  byle: { base: '#f6e1d3', shade: '#dcb5a3', light: '#fff6f0' },
};

function hexA(h: string, a: number) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }

const FACE = 'M100,92 C98,52 130,36 160,38 C196,42 214,70 212,104 C210,134 194,156 170,164 C156,168 142,166 132,160 C112,148 102,124 100,92 Z';

function head(p: Pic, sk: Skin, o: { iris: string; fem?: boolean; mouth: 'grin' | 'smirk' | 'smile'; brow: string }) {
  // neck
  p.limb('M150,150 L153,184', 26, sk.base, sk.shade, sk.light);
  p.add(`<path d="M138,168 Q153,180 168,166 L168,178 Q153,186 138,178Z" fill="${sk.shade}" opacity=".7"/>`);
  // ear
  p.shape('M112,96 C96,90 92,112 102,124 C108,132 116,128 118,120 Z', sk.base, { shadeD: 'M100,112 C104,124 112,126 116,118 L118,130 L96,130Z', shade: sk.shade });
  p.line('M106,104 C100,108 102,118 108,120', sk.shade, 2.5);
  // face
  p.shape(FACE, p.rad([sk.light, sk.base, sk.base], 0.3, 0.25, 0.9), {
    shadeD: 'M214,118 C210,146 194,166 168,172 C146,176 128,168 114,152 C150,162 188,154 206,132 C209,128 212,122 214,118Z', shade: hexA(sk.shade, 0.55),
    hiD: 'M110,84 C110,58 130,46 150,46 C130,54 118,68 116,92Z', hi: 'rgba(255,255,255,.28)',
  });
  // cheeks
  p.add(`<ellipse cx="140" cy="132" rx="11" ry="6" fill="#ff6f7f" opacity="${o.fem ? 0.32 : 0.18}"/><ellipse cx="196" cy="130" rx="6" ry="5" fill="#ff6f7f" opacity="${o.fem ? 0.28 : 0.14}"/>`);
  // eyes
  eye(p, 148, 106, 13, 16, o.iris, { fem: o.fem, lash: o.fem ? 4.6 : 4 });
  eye(p, 189, 104, 9.5, 15, o.iris, { fem: o.fem, lash: o.fem ? 4.2 : 3.6, flip: false });
  // brows
  p.add(`<path d="M130,80 C140,72 154,72 164,78 C154,77 142,78 132,84Z" fill="${o.brow}" stroke="${o.brow}" stroke-width="2" stroke-linejoin="round"/>`);
  p.add(`<path d="M180,78 C188,72 198,73 204,80 C197,78 188,78 182,82Z" fill="${o.brow}" stroke="${o.brow}" stroke-width="2" stroke-linejoin="round"/>`);
  // nose
  p.line('M202,112 C208,120 206,126 199,127', mix(sk.shade, -0.25), 2.6);
  // mouth
  if (o.mouth === 'grin') {
    p.shape('M162,138 C172,150 192,150 198,136 C186,140 172,141 162,138Z', '#6a2222', { ol: 2.4 });
    p.add('<path d="M166,139 C176,142 188,141 196,137 L195,141 C186,144 174,144 167,142Z" fill="#fff"/>');
  } else if (o.mouth === 'smile') {
    p.line('M168,140 C176,146 188,146 194,138', mix(sk.shade, -0.45), 3);
  } else {
    p.line('M170,142 C178,144 188,142 195,136', '#9a4a5a', 3);
    p.line('M168,141 l-3,-2', '#9a4a5a', 2);
  }
}

// ---------------------------------------------------------------------------
export function neymurArqueiro(): string {
  const p = new Pic();
  const sk = SKIN.neymur;
  const green = '#3f8f4a', greenD = '#266a35', greenL = '#6dbb62';
  const leather = '#7a4a26', leatherD = '#4e2c14';
  const pants = '#6b5232', pantsD = '#46341e';
  p.add('<ellipse cx="150" cy="398" rx="78" ry="11" fill="rgba(0,0,0,.28)"/>');
  // quiver
  p.add('<g transform="rotate(-24 120 210)">');
  p.add(`<path d="M110,128 l-6,-26 l8,10 l4,-14 l4,14 l8,-10 l-6,26Z" fill="#f2efe4" stroke="${OL}" stroke-width="2.4"/><path d="M126,128 l-4,-30 l8,12 l5,-12 l3,30Z" fill="#d94a3a" stroke="${OL}" stroke-width="2.4"/>`);
  p.shape('M100,128 H140 V222 Q120,232 100,222Z', p.lin([leather, leatherD], 0, 0, 1, 0), { hiD: 'M100,128 H110 V226 H100Z' });
  p.add(`<path d="M100,144 H140 M100,204 H140" stroke="#c99a3b" stroke-width="5"/>`);
  p.add('</g>');
  // back leg
  p.limb('M128,264 Q118,294 114,322', 30, pants, pantsD, mix(pants, 0.3));
  p.limb('M114,322 Q110,346 108,364', 25, pants, pantsD, mix(pants, 0.3));
  p.shape('M92,354 C92,340 122,338 124,354 L126,384 C126,394 84,396 82,386 C82,376 92,372 94,366Z', p.lin(['#6a3e1e', '#3e2210']), { hiD: 'M92,350 h8 v30 h-8z' });
  // back arm
  p.limb('M116,196 Q102,214 98,236', 24, green, greenD, greenL);
  p.limb('M98,236 Q98,256 104,272', 20, sk.base, sk.shade, sk.light);
  p.limb('M99,244 Q99,256 102,264', 22, leather, leatherD, mix(leather, 0.3));
  p.shape('M96,270 C92,282 108,290 114,280 C118,272 108,262 100,264Z', sk.base, { shadeD: 'M108,268 L120,270 L116,292 L104,292Z', shade: sk.shade });
  // front leg
  p.limb('M166,264 Q176,292 178,320', 31, pants, pantsD, mix(pants, 0.3));
  p.limb('M178,320 Q184,344 188,362', 26, pants, pantsD, mix(pants, 0.3));
  p.shape('M172,352 C172,336 204,336 204,352 L208,380 C228,382 232,396 214,398 L176,398 C168,398 170,386 172,378Z', p.lin(['#6a3e1e', '#3e2210']), { hiD: 'M172,350 h8 v34 h-8z' });
  p.add(`<path d="M172,358 C182,354 196,354 205,358" stroke="#c99a3b" stroke-width="4" fill="none"/>`);
  // hood (down, behind neck)
  p.shape('M112,176 C110,150 196,146 198,172 C196,192 116,198 112,176Z', p.lin([greenL, green]), { shadeD: 'M112,180 C140,196 180,194 198,176 L198,200 L112,200Z', shade: greenD });
  // torso
  const torso = 'M108,186 C122,170 172,168 188,180 C196,204 194,236 186,264 C170,276 124,276 114,264 C104,236 100,208 108,186 Z';
  p.shape(torso, p.lin([greenL, green, greenD], 0, 0, 1, 0.3), {
    shadeD: 'M170,176 C196,190 196,240 186,268 L200,268 L200,176Z', shade: 'rgba(20,50,20,.35)',
    hiD: 'M108,190 C114,184 122,180 130,178 C122,200 118,230 120,262 L106,262Z', hi: 'rgba(255,255,255,.18)',
  });
  // V collar
  p.shape('M138,176 L152,204 L166,174 C160,180 144,180 138,176Z', sk.base, { shadeD: 'M138,176 L166,174 L160,186 L144,188Z', shade: sk.shade });
  // vest panels
  p.shape('M112,190 C118,182 130,178 138,178 L150,212 L146,262 C132,266 120,264 114,260 C106,236 106,210 112,190Z', p.lin([mix(leather, 0.15), leatherD], 0, 0, 1, 0), { hiD: 'M112,192 h10 v66 h-10z' });
  p.shape('M166,176 C176,178 184,182 188,186 C194,210 192,238 186,260 C178,264 166,266 158,264 L154,212Z', p.lin([leather, leatherD], 0, 0, 1, 0));
  p.add(`<path d="M120,200 l6,4 M122,222 l6,3 M178,204 l-6,3 M180,228 l-6,3" stroke="#c99a3b" stroke-width="3" stroke-linecap="round"/>`);
  // strap
  p.add(`<path d="M182,186 L120,262" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M182,186 L120,262" stroke="#5a341a" stroke-width="7" stroke-linecap="round"/>`);
  // belt
  p.shape('M110,250 C130,258 170,258 190,248 L192,262 C170,272 130,272 110,264Z', '#3e2512');
  p.shape('M142,252 h18 v16 h-18z', p.lin(['#ffe49a', '#c9962e']), { ol: 2.4 });
  // tunic skirt
  p.shape('M112,264 C130,272 172,272 190,262 L198,302 L180,296 L170,306 L158,298 L146,308 L134,298 L122,306 L106,300Z', p.lin([green, greenD]), { shadeD: 'M170,262 L200,262 L200,310 L168,310Z', shade: 'rgba(20,50,20,.3)' });
  // head
  // back hair (faded sides)
  p.shape('M102,104 C92,62 118,34 154,32 C186,32 208,48 214,78 C204,62 186,56 164,58 C140,60 120,70 114,98 C110,104 106,106 102,104Z', p.lin(['#3a2616', '#1c120a']));
  head(p, sk, { iris: '#6b3a1e', mouth: 'grin', brow: '#2a1c12' });
  // fade/side hair over temple
  p.add(`<path d="M102,104 C94,66 116,40 150,36 C140,44 132,50 128,58 C118,66 114,80 114,96 C112,102 106,106 102,104Z" fill="${p.lin(['#3a2616', '#1c120a'])}" stroke="${OL}" stroke-width="2.5"/>`);
  p.add(`<path d="M114,98 C114,84 118,72 126,64" stroke="#5a3a22" stroke-width="2" fill="none" opacity=".6"/>`);
  // top tuft (mohawk with blond tips)
  const tuft = 'M114,74 C104,46 118,18 142,6 C140,22 148,28 156,16 C164,4 182,0 198,6 C186,14 188,24 198,26 C212,28 222,40 222,54 C210,48 198,52 192,62 C176,54 146,56 126,70 C122,72 118,74 114,74Z';
  p.shape(tuft, p.lin([[0, '#ffe58a'], [0.28, '#f2c94c'], [0.55, '#8a5a24'], [0.8, '#2a1c12']]), {
    hiD: 'M132,30 C144,20 160,14 176,12 C162,22 150,30 140,40Z', hi: 'rgba(255,255,255,.45)',
  });
  p.line('M150,52 C156,38 166,28 180,22 M128,62 C130,46 138,34 150,26 M176,56 C186,46 198,42 210,42', 'rgba(60,30,10,.55)', 2.4);
  // goatee
  p.shape('M174,158 C180,168 192,166 196,152 C190,158 182,160 174,158Z', '#2a1c12', { ol: 1.8 });
  // front arm + bow
  p.limb('M182,196 Q198,208 206,226', 24, green, greenD, greenL);
  p.limb('M206,226 Q218,236 228,240', 20, sk.base, sk.shade, sk.light);
  p.limb('M210,229 Q218,236 224,238', 22, leather, leatherD, mix(leather, 0.3));
  const bow = 'M234,112 C228,104 236,98 242,104 C272,140 274,208 244,240 C274,272 272,340 242,376 C236,382 228,376 234,368';
  p.add(`<path d="M236,108 L236,372" stroke="#efe6d0" stroke-width="2"/>`);
  p.add(`<path d="${bow}" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${bow}" stroke="#8a5a2e" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="${bow}" stroke="#c99060" stroke-width="2.5" fill="none" transform="translate(-1.5 -1)" opacity=".8"/>`);
  p.add(`<path d="M242,226 L248,226 L248,254 L242,254Z" fill="#3e2512" stroke="${OL}" stroke-width="2"/>`);
  p.shape('M232,228 C244,224 254,236 248,248 C242,258 226,256 224,246 C222,238 226,230 232,228Z', sk.base, { shadeD: 'M238,246 L256,240 L252,262 L232,262Z', shade: sk.shade });
  p.line('M236,236 h10 M236,243 h11', sk.shade, 2);
  return p.svg('-10 -20 300 430', 'hero2');
}

// ---------------------------------------------------------------------------
export function letronEspartano(): string {
  const p = new Pic();
  const sk = SKIN.letron;
  const bronze = '#d9a441', bronzeD = '#8a5a1a', bronzeL = '#ffe08a';
  const red = '#c22a2a', redD = '#7a1212';
  p.add('<g transform="translate(150 400) scale(1.12) translate(-150 -400)">');
  p.add('<ellipse cx="150" cy="398" rx="92" ry="12" fill="rgba(0,0,0,.3)"/>');
  // cape
  p.shape('M112,182 C80,230 62,310 50,388 C80,378 110,392 136,382 C130,320 140,250 150,188Z', p.lin([red, redD], 0, 0, 1, 0.4), {
    shadeD: 'M86,250 C78,300 72,350 66,388 L84,388 C90,340 98,290 106,240Z', shade: 'rgba(60,0,0,.35)',
  });
  p.line('M98,230 C90,280 86,330 82,384 M122,240 C116,290 114,336 112,384', 'rgba(60,0,0,.45)', 3);
  // back leg + greave + sandal
  p.limb('M128,264 Q116,294 112,322', 34, sk.base, sk.shade, sk.light);
  p.limb('M112,322 Q108,346 106,364', 28, sk.base, sk.shade, sk.light);
  p.shape('M94,316 C100,308 122,308 126,318 L122,366 C114,372 100,372 94,366Z', p.lin([bronzeL, bronze, bronzeD], 0, 0, 1, 0), { ol: 3 });
  p.shape('M84,372 C86,360 124,360 126,372 L128,386 C128,394 82,396 80,388Z', '#6a3e1e');
  // back arm (bare)
  p.limb('M116,196 Q100,216 96,240', 28, sk.base, sk.shade, sk.light);
  p.limb('M96,240 Q96,258 102,272', 24, sk.base, sk.shade, sk.light);
  // front leg
  p.limb('M168,262 Q180,292 182,320', 35, sk.base, sk.shade, sk.light);
  p.limb('M182,320 Q188,344 192,362', 29, sk.base, sk.shade, sk.light);
  p.shape('M170,316 C176,306 200,306 202,318 L200,366 C192,372 178,372 172,366Z', p.lin([bronzeL, bronze, bronzeD], 0, 0, 1, 0), { ol: 3 });
  p.shape('M168,372 C170,360 206,360 208,372 L214,386 C232,388 230,398 212,398 L170,398 C162,398 164,388 166,382Z', '#6a3e1e');
  p.add(`<path d="M176,316 v48 M196,316 v48" stroke="${bronzeD}" stroke-width="2" opacity=".6"/>`);
  // torso (cuirass)
  const torso = 'M102,186 C120,166 178,164 196,180 C204,206 200,238 192,264 C172,278 124,278 110,264 C98,236 94,208 102,186 Z';
  p.shape(torso, p.lin([bronzeL, bronze, bronzeD], 0, 0, 1, 0.5), {
    shadeD: 'M176,176 C204,196 202,244 192,270 L210,270 L210,176Z', shade: 'rgba(90,50,0,.35)',
    hiD: 'M106,190 C112,182 124,176 134,174 C124,200 118,232 120,264 L104,264Z', hi: 'rgba(255,255,255,.3)',
  });
  // muscle sculpt
  p.line('M150,186 C150,210 150,236 150,262', bronzeD, 2.5);
  p.line('M122,204 C132,214 144,214 148,204 M152,204 C158,214 172,214 182,204', bronzeD, 2.5);
  p.line('M130,228 C138,232 146,232 148,226 M152,226 C156,232 166,232 174,228 M132,246 C140,250 146,250 148,244 M152,244 C156,250 164,250 172,246', bronzeD, 2.2);
  p.add(`<path d="M128,184 C132,196 128,208 120,212 M176,182 C172,196 176,208 184,212" stroke="${bronzeL}" stroke-width="3" fill="none" opacity=".6"/>`);
  // shoulder straps
  p.shape('M104,184 C112,172 126,170 132,178 L124,198 C116,196 108,192 104,184Z', p.lin([bronzeL, bronze]));
  p.shape('M168,176 C180,170 194,174 198,184 C192,192 184,196 176,198Z', p.lin([bronze, bronzeD]));
  // pteruges
  for (let i = 0; i < 8; i++) {
    const x = 110 + i * 11;
    p.shape(`M${x},262 L${x + 11},262 L${x + 10},${304 - (i % 2) * 4} L${x + 1},${304 - (i % 2) * 4}Z`, i % 2 ? '#8a3a1a' : '#a8461f', { ol: 2.2 });
  }
  p.shape('M106,256 C130,266 172,266 196,256 L196,270 C172,280 130,280 106,270Z', '#5a2c12');
  // shield (in front, back arm)
  p.add('<g>');
  p.add(`<circle cx="94" cy="262" r="70" fill="${OL}"/>`);
  p.add(`<circle cx="94" cy="262" r="66" fill="${p.rad([bronzeL, bronze, bronzeD], 0.35, 0.3, 0.9)}"/>`);
  p.add(`<circle cx="94" cy="262" r="52" fill="none" stroke="${bronzeD}" stroke-width="4"/><circle cx="94" cy="262" r="60" fill="none" stroke="${bronzeL}" stroke-width="2" opacity=".7"/>`);
  p.add(`<path d="M68,296 L94,222 L120,296" stroke="${OL}" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="M68,296 L94,222 L120,296" stroke="${red}" stroke-width="10" fill="none" stroke-linejoin="round"/>`);
  p.add(`<path d="M50,220 C64,200 86,192 108,194" stroke="#fff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>`);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; p.add(`<circle cx="${(94 + Math.cos(a) * 60).toFixed(1)}" cy="${(262 + Math.sin(a) * 60).toFixed(1)}" r="2.4" fill="${bronzeD}"/>`); }
  p.add('</g>');
  // head
  p.shape('M102,104 C94,66 118,38 154,36 C188,36 208,52 214,80 L206,96 C196,70 176,62 158,62 C136,62 118,74 112,100Z', '#17100c');
  head(p, sk, { iris: '#3b2416', mouth: 'grin', brow: '#120c08' });
  // beard
  p.shape('M108,118 C110,150 132,174 162,176 C190,176 208,156 212,128 C204,146 196,152 190,150 C184,158 172,160 162,156 C150,160 136,154 128,146 C118,140 112,130 108,118Z', p.lin(['#2a1a12', '#120a06']), { hiD: 'M120,146 C134,160 150,166 168,166 L168,170 C148,170 130,162 120,150Z', hi: 'rgba(255,255,255,.12)' });
  p.shape('M164,134 C172,128 186,128 196,132 C188,136 176,138 164,134Z', '#1a100a', { ol: 1.6 });
  // helmet
  const helm = 'M96,110 C88,58 118,26 156,24 C196,24 220,52 218,92 L206,96 C202,74 184,62 160,62 C136,62 116,76 112,104 L114,136 C106,136 100,130 96,110Z';
  p.shape(helm, p.lin([bronzeL, bronze, bronzeD], 0, 0, 0.6, 1), { hiD: 'M110,60 C122,40 140,32 160,30 C140,40 126,52 118,72Z', hi: 'rgba(255,255,255,.45)' });
  p.add(`<path d="M112,70 C130,56 176,52 210,74" stroke="${bronzeD}" stroke-width="3" fill="none"/>`);
  // crest
  p.shape('M98,52 C96,10 136,-18 180,-14 C214,-10 232,16 230,46 C214,30 196,22 176,20 C146,18 118,30 98,52Z', p.lin([mix(red, 0.15), red, redD]), { hiD: 'M110,30 C126,6 150,-6 176,-6 C150,4 132,16 120,36Z', hi: 'rgba(255,255,255,.25)' });
  p.line('M120,30 C140,10 170,4 200,10 M108,42 C128,22 160,12 196,18', 'rgba(60,0,0,.5)', 2.4);
  p.add(`<path d="M150,26 C148,18 150,8 156,2" stroke="${bronzeD}" stroke-width="7" fill="none"/>`);
  // front arm + spear
  p.limb('M184,196 Q202,208 208,228', 28, sk.base, sk.shade, sk.light);
  p.limb('M208,228 Q220,238 230,240', 24, sk.base, sk.shade, sk.light);
  p.add(`<path d="M244,42 L214,398" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M244,42 L214,398" stroke="#7a4a1e" stroke-width="6.5" stroke-linecap="round"/><path d="M244,42 L214,398" stroke="#b07a46" stroke-width="2" transform="translate(-1.5 0)"/>`);
  p.shape('M248,-6 C262,16 262,34 246,52 C234,36 234,16 248,-6Z', p.lin(['#ffffff', '#c9d1d8', '#7a8590'], 0, 0, 1, 0), { hiD: 'M248,-4 C240,14 240,32 246,48 L248,48Z', hi: 'rgba(255,255,255,.6)' });
  p.add(`<rect x="238" y="50" width="14" height="10" rx="3" fill="${bronze}" stroke="${OL}" stroke-width="2" transform="rotate(5 245 55)"/>`);
  p.shape('M230,228 C244,224 254,238 248,250 C242,260 226,258 224,248 C222,240 224,230 230,228Z', sk.base, { shadeD: 'M238,246 L256,240 L252,262 L232,262Z', shade: sk.shade });
  p.line('M232,236 h12 M232,243 h13', sk.shade, 2);
  p.add('</g>');
  return p.svg('-30 -40 330 460', 'hero2');
}

// ---------------------------------------------------------------------------
export function byleMaga(): string {
  const p = new Pic();
  const sk = SKIN.byle;
  const navy = '#2e3a8c', navyD = '#1a2058', navyL = '#4f62c4';
  const gold = '#f2c94c', goldD = '#a8801e';
  const hairBase = '#18171e';
  p.add('<g transform="translate(150 400) scale(0.97) translate(-150 -400)">');
  p.add('<ellipse cx="152" cy="398" rx="80" ry="11" fill="rgba(0,0,0,.28)"/>');
  // long back hair
  p.shape('M104,96 C92,150 92,230 98,300 C120,312 150,306 170,298 C196,308 214,300 222,292 C220,220 218,150 210,96 C196,60 116,58 104,96Z', p.lin([[0, '#6fd36f'], [0.12, '#4aa85a'], [0.26, hairBase], [1, '#0c0b10']]), {
    hiD: 'M110,120 C104,170 104,230 108,290 L116,292 C112,230 112,170 118,120Z', hi: 'rgba(160,170,255,.18)',
  });
  // robe skirt
  const skirt = 'M118,250 C108,300 94,350 84,390 C128,402 190,402 226,388 C214,346 200,298 188,250Z';
  p.shape(skirt, p.lin([navyL, navy, navyD], 0, 0, 1, 0.2), { shadeD: 'M168,250 C182,300 196,350 208,392 L232,392 L232,250Z', shade: 'rgba(0,0,30,.35)' });
  p.add(`<path d="M84,390 C128,402 190,402 226,388" stroke="${OL}" stroke-width="12" fill="none"/><path d="M86,386 C128,398 190,398 224,384" stroke="${gold}" stroke-width="7" fill="none"/>`);
  p.line('M122,286 C116,320 110,350 106,388 M150,280 C150,316 150,352 152,394 M176,284 C184,318 192,352 198,390', 'rgba(10,10,50,.45)', 2.5);
  p.add(star(116, 340, 7, gold) + star(170, 320, 6, gold) + star(140, 364, 5, gold) + star(194, 360, 6, gold) + star(132, 300, 4, gold));
  p.add(`<ellipse cx="128" cy="396" rx="16" ry="6" fill="#2a1a2a" stroke="${OL}" stroke-width="2"/><ellipse cx="178" cy="396" rx="16" ry="6" fill="#2a1a2a" stroke="${OL}" stroke-width="2"/>`);
  // back arm raised, casting
  p.add(`<circle cx="68" cy="150" r="36" fill="${p.rad(['#e6fbff@0.9', '#7fdcff@0.5', '#7fdcff@0'], 0.5, 0.5, 0.5)}"/>`);
  p.shape('M116,196 C98,198 84,204 76,192 C70,182 78,170 88,174 C98,178 108,180 118,180Z', p.lin([navyL, navy]), {});
  p.add(`<path d="M72,196 C60,200 56,186 62,176 C70,166 86,168 92,178 C88,190 82,196 72,196Z" fill="${navy}" stroke="${OL}" stroke-width="3"/><path d="M60,188 C66,196 80,198 90,190" stroke="${gold}" stroke-width="4" fill="none"/>`);
  p.limb('M74,176 Q70,164 68,156', 16, sk.base, sk.shade, sk.light);
  p.shape('M60,160 C56,146 70,138 78,146 C84,152 80,162 72,164Z', sk.base);
  p.add(`<g filter="${p.glow(5)}"><circle cx="66" cy="134" r="14" fill="#bff4ff"/><circle cx="66" cy="134" r="8" fill="#ffffff"/></g>`);
  p.add(sparkle(40, 112, 9, '#e6fbff') + sparkle(92, 104, 7, '#bff4ff') + sparkle(44, 160, 6, '#ffffff') + sparkle(98, 140, 5, '#bff4ff'));
  // torso
  const torso = 'M114,188 C126,172 170,170 186,182 C192,206 190,232 186,256 C168,264 132,264 118,256 C110,232 108,208 114,188Z';
  p.shape(torso, p.lin([navyL, navy, navyD], 0, 0, 1, 0.3), { shadeD: 'M168,178 C192,196 192,236 186,262 L200,262 L200,178Z', shade: 'rgba(0,0,30,.35)' });
  p.add(`<path d="M150,190 L150,258" stroke="${gold}" stroke-width="4"/>`);
  p.shape('M114,250 C134,258 166,258 188,248 L188,262 C166,270 134,270 114,262Z', '#6a3aa8');
  // capelet
  p.shape('M106,190 C110,168 194,164 198,188 C200,208 182,214 168,210 C160,218 144,218 134,210 C120,214 104,206 106,190Z', p.lin(['#7a4ac8', '#4a2a8a']), { hiD: 'M108,188 C116,176 136,170 150,170 C134,178 120,188 116,204Z', hi: 'rgba(255,255,255,.2)' });
  p.add(`<path d="M108,198 C120,212 134,212 140,208 C148,218 160,218 166,208 C176,212 192,210 198,196" stroke="${gold}" stroke-width="3.5" fill="none"/>`);
  p.shape('M142,176 h18 v14 h-18z', p.lin(['#bff4ff', '#4fa3d9']), { ol: 2.4 });
  // head
  head(p, sk, { iris: '#3f8fd0', fem: true, mouth: 'smirk', brow: '#18171e' });
  // bangs w/ green roots
  p.shape('M98,108 C88,60 116,30 156,30 C194,30 220,54 216,98 C206,78 196,70 184,66 C186,80 180,92 172,98 C172,84 166,74 156,70 C150,86 138,98 124,102 C128,90 128,80 126,74 C116,84 108,98 98,108Z',
    p.lin([[0, '#7ee07a'], [0.34, '#4caf50'], [0.5, hairBase], [1, '#0c0b10']]), {
      hiD: 'M126,46 C142,38 164,36 184,42 C166,44 148,50 136,58Z', hi: 'rgba(255,255,255,.35)',
    });
  p.line('M150,40 C148,58 144,74 138,90 M176,42 C180,58 178,72 172,90 M200,58 C206,70 210,84 212,96', 'rgba(0,0,0,.35)', 2);
  // side lock over ear
  p.shape('M100,100 C92,140 96,180 108,206 C112,186 114,150 116,110Z', p.lin([hairBase, '#0c0b10']));
  // wizard hat
  p.add('<g transform="rotate(-10 156 60)">');
  p.shape('M108,56 C118,30 130,-10 118,-52 C142,-40 160,-10 166,20 C172,34 186,46 204,56Z', p.lin([navyL, navy, navyD], 0, 0, 1, 0.6), { hiD: 'M120,-46 C134,-20 136,20 128,54 L118,54 C124,20 126,-16 120,-46Z', hi: 'rgba(255,255,255,.18)' });
  p.shape('M60,62 C80,44 230,40 252,60 C246,74 72,78 60,62Z', p.lin([navyL, navyD]), { hiD: 'M62,60 C90,48 200,44 250,58 C200,50 100,54 62,62Z', hi: 'rgba(255,255,255,.25)' });
  p.shape('M108,54 C130,46 180,44 204,54 L202,40 C180,32 132,34 112,42Z', p.lin([gold, goldD]));
  p.add(star(156, 46, 9, '#fff6b0', `stroke="${OL}" stroke-width="2"`));
  p.add('</g>');
  // front arm + staff
  p.add(`<path d="M244,74 L216,398" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M244,74 L216,398" stroke="#6e4126" stroke-width="6.5" stroke-linecap="round"/><path d="M244,74 L216,398" stroke="#a8744a" stroke-width="2" transform="translate(-1.5 0)"/>`);
  p.shape('M222,64 C220,30 250,16 272,30 C256,28 240,40 240,62 C240,74 250,82 260,82 C246,92 224,86 222,64Z', p.lin([gold, goldD]), { ol: 2.8 });
  p.add(`<g filter="${p.glow(6)}"><path d="M246,20 L258,46 L246,72 L234,46Z" fill="#9ff0ff" stroke="#2a8fb0" stroke-width="2.5"/></g><path d="M246,26 L252,46 L246,40Z" fill="#fff"/>`);
  p.add(sparkle(270, 8, 7, '#e6fbff') + sparkle(222, 18, 5, '#ffffff'));
  p.shape('M184,198 C200,206 212,222 220,236 C228,250 212,260 204,250 C194,238 180,224 176,212Z', p.lin([navyL, navy]));
  p.shape('M204,238 C214,236 236,244 236,256 C232,262 214,262 206,254Z', navy);
  p.add(`<path d="M204,254 C214,264 230,262 238,254" stroke="${gold}" stroke-width="3.5" fill="none"/>`);
  p.shape('M224,236 C236,230 248,240 244,252 C240,262 224,262 220,252 C218,244 218,240 224,236Z', sk.base, { shadeD: 'M232,250 L250,244 L246,266 L226,266Z', shade: sk.shade });
  p.add('</g>');
  return p.svg('-20 -70 320 480', 'hero2');
}
