import { OL, Pic, mix } from './kit';

/** Clareira na floresta vista de cima (câmera alta, estilo EBF4/5): pouco céu,
 *  borda de árvores no topo e chão ocupando ~75% da tela, com perspectiva. */
export function forestBg3(): string {
  const p = new Pic();
  let r = 41;
  const rand = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
  const f = (n: number) => n.toFixed(1);
  const HZ = 250; // onde a borda da floresta encontra o chão
  const sc = (y: number) => 0.3 + 0.7 * Math.max(0, (y - HZ) / (900 - HZ));

  // ---- ground base (far = hazy/light, near = rich/dark)
  p.add(`<rect width="1600" height="900" fill="${p.lin([[0, '#a6c878'], [0.3, '#86b85a'], [0.65, '#5e9a40'], [1, '#3e7430']])}"/>`);
  // big soft color variation patches
  for (let i = 0; i < 26; i++) {
    const y = HZ + rand() * 650, s = sc(y);
    p.add(`<ellipse cx="${f(rand() * 1600)}" cy="${f(y)}" rx="${f(120 * s + 60)}" ry="${f(40 * s + 14)}" fill="${rand() > 0.5 ? '#b4d470' : '#2e6a2a'}" opacity="${f(0.18 + rand() * 0.14)}" filter="${p.blur(14)}"/>`);
  }
  // worn dirt arena where the fight happens
  p.add(`<ellipse cx="820" cy="600" rx="720" ry="190" fill="#b89a64" opacity=".55" filter="${p.blur(28)}"/>`);
  p.add(`<ellipse cx="840" cy="610" rx="560" ry="140" fill="#c8a872" opacity=".55" filter="${p.blur(22)}"/>`);
  // dirt path coming from the back
  p.add(`<path d="M700,${HZ} C690,330 640,400 600,470 L1000,470 C930,400 870,330 820,${HZ}Z" fill="#c4a46c" opacity=".55" filter="${p.blur(10)}"/>`);
  // pebbles on the dirt
  for (let i = 0; i < 70; i++) {
    const a = rand() * Math.PI * 2, rr = Math.sqrt(rand());
    const x = 830 + Math.cos(a) * rr * 600, y = 605 + Math.sin(a) * rr * 150, s = sc(y);
    p.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f((2 + rand() * 4) * s * 1.6)}" ry="${f((1.2 + rand() * 2) * s * 1.6)}" fill="${rand() > 0.5 ? '#8a7454' : '#d8c49a'}" opacity=".85"/>`);
  }
  // cracks in the dirt
  for (let i = 0; i < 8; i++) { const x = 420 + rand() * 800, y = 540 + rand() * 140; p.add(`<path d="M${f(x)},${f(y)} l${f(14 + rand() * 20)},${f(rand() * 6 - 3)} l${f(10 + rand() * 12)},${f(rand() * 8)} m-14,-3 l6,-6" stroke="#7a6040" stroke-width="1.3" fill="none" opacity=".6"/>`); }

  // ---- canopy shadow falling on the far ground
  p.add(`<rect x="0" y="${HZ - 10}" width="1600" height="90" fill="${p.lin(['#1a3a18@0.55', '#1a3a18@0'])}"/>`);

  // ---- forest wall (top) : back canopy
  p.add(`<rect width="1600" height="${HZ - 30}" fill="${p.lin(['#0e2a16', '#1a4422'])}"/>`);
  // small sky gaps with light
  for (const [x, y, w] of [[260, 20, 120], [880, 8, 160], [1340, 30, 110]] as number[][]) p.add(`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.35}" fill="#dff4ff" opacity=".75" filter="${p.blur(10)}"/>`);
  // foliage clumps (layered, lit from top-left)
  const clump = (x: number, y: number, rr: number, dark: string, mid: string, light: string) => {
    p.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr + 2)}" fill="${OL}" opacity=".6"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${mid}"/>`);
    p.add(`<circle cx="${f(x + rr * 0.25)}" cy="${f(y + rr * 0.3)}" r="${f(rr * 0.75)}" fill="${dark}" opacity=".6"/>`);
    p.add(`<circle cx="${f(x - rr * 0.3)}" cy="${f(y - rr * 0.35)}" r="${f(rr * 0.4)}" fill="${light}" opacity=".55"/>`);
  };
  for (let i = 0; i < 46; i++) clump(rand() * 1640 - 20, 10 + rand() * 90, 40 + rand() * 40, '#0a2210', '#1e4a24', '#3e7a38');
  // trunks with flared roots
  const trunk = (x: number, w: number, top: number, base: number) => {
    const d = `M${x - w / 2},${top} L${x - w / 2 - 2},${base - 26} C${x - w / 2 - 8},${base - 10} ${x - w - 14},${base - 2} ${x - w - 22},${base + 4} L${x + w + 22},${base + 4} C${x + w + 14},${base - 2} ${x + w / 2 + 8},${base - 10} ${x + w / 2 + 2},${base - 26} L${x + w / 2},${top}Z`;
    p.shape(d, p.lin(['#8a6440', '#5a3a20', '#2a180a'], 0, 0, 1, 0), { ol: 3, shadeD: `M${x + w * 0.1},${top} L${x + w},${top} L${x + w + 30},${base + 6} L${x + w * 0.2},${base + 6}Z`, shade: 'rgba(20,8,0,.35)' });
    for (let k = 0; k < 4; k++) p.add(`<path d="M${f(x - w * 0.3 + k * w * 0.2)},${top + 10} q${f(rand() * 6 - 3)},${f((base - top) * 0.5)} ${f(rand() * 4 - 2)},${f(base - top - 30)}" stroke="#2a180a" stroke-width="1.6" fill="none" opacity=".55"/>`);
    // moss
    p.add(`<path d="M${x - w / 2 - 4},${base - 14} q${w * 0.3},-14 ${w * 0.7},-4 q${w * 0.3},4 ${w * 0.5},2" stroke="#5aa040" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  };
  for (const [x, w] of [[90, 46], [330, 34], [560, 52], [1040, 40], [1260, 56], [1500, 38]] as number[][]) trunk(x, w, 60, HZ - 6 + rand() * 10);
  // front canopy clumps overlapping trunk tops
  for (let i = 0; i < 30; i++) clump(rand() * 1640 - 20, 40 + rand() * 60, 30 + rand() * 30, '#13361a', '#2c6a30', '#5aa448');
  // treeline undergrowth: bushes + ferns along the edge
  for (let i = 0; i < 34; i++) {
    const x = i * 50 + rand() * 30 - 10, y = HZ - 6 + rand() * 18, rr = 18 + rand() * 18;
    clump(x, y, rr, '#1a4a1e', '#3a8434', '#86c860');
  }
  for (let i = 0; i < 18; i++) {
    const x = rand() * 1600, y = HZ + 12 + rand() * 20;
    for (let k = -3; k <= 3; k++) p.add(`<path d="M${f(x)},${f(y)} q${k * 6},-16 ${k * 13},-${f(20 - Math.abs(k) * 3)}" stroke="#4e9a3a" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  }

  // ---- sun dapples on the ground (soft, flattened by perspective)
  for (let i = 0; i < 22; i++) {
    const y = HZ + 40 + rand() * 600, s = sc(y);
    p.add(`<ellipse cx="${f(rand() * 1600)}" cy="${f(y)}" rx="${f(60 * s + 20)}" ry="${f(16 * s + 5)}" fill="#fff6c0" opacity="${f(0.16 + rand() * 0.12)}" filter="${p.blur(6)}"/>`);
  }
  // ---- grass tufts with perspective
  const tufts: { x: number; y: number }[] = [];
  for (let i = 0; i < 420; i++) tufts.push({ x: rand() * 1600, y: HZ + 30 + Math.pow(rand(), 0.8) * 640 });
  tufts.sort((a, b) => a.y - b.y);
  for (const t of tufts) {
    const onDirt = ((t.x - 830) / 600) ** 2 + ((t.y - 605) / 150) ** 2 < 0.8;
    if (onDirt && rand() > 0.15) continue;
    const s = sc(t.y), h = 6 + 16 * s, c = mix('#4a8a34', (t.y - 600) / -1600 - rand() * 0.15);
    p.add(`<path d="M${f(t.x)},${f(t.y)} q-${f(h * 0.2)},-${f(h * 0.6)} -${f(h * 0.5)},-${f(h)} M${f(t.x)},${f(t.y)} q${f(h * 0.05)},-${f(h * 0.7)} ${f(h * 0.1)},-${f(h * 1.15)} M${f(t.x)},${f(t.y)} q${f(h * 0.2)},-${f(h * 0.6)} ${f(h * 0.5)},-${f(h * 0.9)}" stroke="${c}" stroke-width="${f(1.2 + 1.6 * s)}" fill="none" stroke-linecap="round"/>`);
    if (rand() > 0.7) p.add(`<path d="M${f(t.x)},${f(t.y)} q${f(h * 0.05)},-${f(h * 0.7)} ${f(h * 0.1)},-${f(h * 1.15)}" stroke="#b8e07a" stroke-width="${f(0.8 * s + 0.4)}" fill="none" opacity=".7"/>`);
  }
  // clover & flowers & mushrooms & stones (scaled by depth)
  const fl = ['#ffffff', '#ffe56a', '#ff8ab0', '#a8c8ff'];
  for (let i = 0; i < 40; i++) {
    const x = rand() * 1600, y = HZ + 40 + rand() * 620, s = sc(y);
    if (((x - 830) / 600) ** 2 + ((y - 605) / 150) ** 2 < 1) continue;
    const c = fl[i % 4], rr = 3.2 * s + 1;
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; p.add(`<ellipse cx="${f(x + Math.cos(a) * rr)}" cy="${f(y + Math.sin(a) * rr * 0.6)}" rx="${f(rr * 0.7)}" ry="${f(rr * 0.5)}" fill="${c}" stroke="${OL}" stroke-width=".6"/>`); }
    p.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr * 0.45)}" fill="#ffb02e"/>`);
  }
  const stone = (x: number, y: number) => {
    const s = sc(y) * 1.3;
    p.add(`<ellipse cx="${f(x + 4 * s)}" cy="${f(y + 2)}" rx="${f(30 * s)}" ry="${f(7 * s)}" fill="rgba(0,0,0,.3)" filter="${p.blur(2)}"/>`);
    p.shape(`M${f(x - 28 * s)},${f(y)} C${f(x - 30 * s)},${f(y - 18 * s)} ${f(x - 8 * s)},${f(y - 28 * s)} ${f(x + 8 * s)},${f(y - 24 * s)} C${f(x + 28 * s)},${f(y - 20 * s)} ${f(x + 32 * s)},${f(y - 4 * s)} ${f(x + 26 * s)},${f(y)}Z`, p.lin(['#d4cec2', '#9a948a', '#5e5850']), { ol: 2.2, hiD: `M${f(x - 22 * s)},${f(y - 10 * s)} C${f(x - 16 * s)},${f(y - 24 * s)} ${f(x)},${f(y - 26 * s)} ${f(x + 6 * s)},${f(y - 22 * s)} L${f(x - 6 * s)},${f(y - 14 * s)}Z`, hi: 'rgba(255,255,255,.45)' });
    p.add(`<path d="M${f(x - 24 * s)},${f(y - 3)} q${f(20 * s)},${f(-6 * s)} ${f(44 * s)},0" stroke="#6aa040" stroke-width="${f(4 * s)}" fill="none" stroke-linecap="round"/>`);
  };
  stone(120, 700); stone(380, 330); stone(1180, 340); stone(1560, 860);
  const shroom = (x: number, y: number) => {
    const s = sc(y) * 1.2;
    p.add(`<path d="M${f(x - 3 * s)},${f(y)} L${f(x - 2.5 * s)},${f(y - 12 * s)} L${f(x + 2.5 * s)},${f(y - 12 * s)} L${f(x + 3 * s)},${f(y)}Z" fill="#f4ecd8" stroke="${OL}" stroke-width="1"/>`);
    p.add(`<path d="M${f(x - 11 * s)},${f(y - 11 * s)} C${f(x - 10 * s)},${f(y - 24 * s)} ${f(x + 10 * s)},${f(y - 24 * s)} ${f(x + 11 * s)},${f(y - 11 * s)}Z" fill="${p.lin(['#ff7a5a', '#c02a2a'])}" stroke="${OL}" stroke-width="1.2"/><circle cx="${f(x - 4 * s)}" cy="${f(y - 17 * s)}" r="${f(1.8 * s)}" fill="#fff"/><circle cx="${f(x + 4 * s)}" cy="${f(y - 15 * s)}" r="${f(1.4 * s)}" fill="#fff"/>`);
  };
  shroom(150, 360); shroom(170, 372); shroom(1440, 420); shroom(60, 820); shroom(1300, 860);
  // fallen leaves
  for (let i = 0; i < 40; i++) {
    const x = rand() * 1600, y = HZ + 30 + rand() * 630, s = sc(y) * 1.2, a = rand() * 360;
    p.add(`<path d="M0,0 q5,-4 10,0 q-5,4 -10,0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(s)} ${f(s * 0.6)})" fill="${['#c8a040', '#a86a2a', '#7aa040'][i % 3]}" stroke="${OL}" stroke-width=".8"/>`);
  }
  // ---- light rays from the canopy gaps
  p.add(`<g opacity=".13">${[260, 880, 1340].map((x) => `<path d="M${x - 40},0 L${x - 220},900 L${x + 60},900 L${x + 40},0Z" fill="#fff6c0"/>`).join('')}</g>`);
  // ---- vignette + foreground framing
  p.add(`<rect width="1600" height="900" fill="${p.rad(['#000@0', '#000@0', '#0a1408@0.45'], 0.5, 0.55, 0.75)}"/>`);
  p.add(`<path d="M0,900 L0,780 Q20,740 34,800 Q44,720 62,790 Q80,700 98,800 Q124,760 136,820 Q150,780 170,900Z M1600,900 L1600,770 Q1580,730 1568,800 Q1556,720 1538,790 Q1516,740 1502,820 Q1488,780 1460,900Z" fill="#1e4a1c" filter="${p.blur(2.5)}"/>`);
  p.add(`<path d="M0,0 L0,90 Q40,60 70,100 Q90,50 130,70 Q150,20 200,0Z M1600,0 L1600,110 Q1560,70 1530,110 Q1510,60 1470,80 Q1450,30 1400,0Z" fill="#081a0c" filter="${p.blur(3)}"/>`);
  return p.svg('0 0 1600 900', 'bg3').replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
}
