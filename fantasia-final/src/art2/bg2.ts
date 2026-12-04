import { OL, Pic, mix } from './kit';

/** Floresta ensolarada em camadas (parallax), estilo pintado. */
export function forestBg(): string {
  const p = new Pic();
  let r = 11;
  const rand = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
  // sky
  p.add(`<rect width="1600" height="900" fill="${p.lin(['#5fb8f0', '#a9dcff', '#e9f7ff'])}"/>`);
  p.add(`<circle cx="1240" cy="120" r="220" fill="${p.rad(['#fffbe0@0.9', '#fff3b0@0.35', '#fff3b0@0'], 0.5, 0.5, 0.5)}"/><circle cx="1240" cy="120" r="54" fill="#fffbe8"/>`);
  // clouds
  const cloud = (x: number, y: number, w: number, o: number) => {
    p.add(`<g opacity="${o}"><ellipse cx="${x}" cy="${y}" rx="${w * 0.5}" ry="${w * 0.17}" fill="#fff"/><ellipse cx="${x - w * 0.22}" cy="${y - w * 0.08}" rx="${w * 0.22}" ry="${w * 0.16}" fill="#fff"/><ellipse cx="${x + w * 0.12}" cy="${y - w * 0.13}" rx="${w * 0.26}" ry="${w * 0.2}" fill="#fff"/><ellipse cx="${x}" cy="${y + w * 0.06}" rx="${w * 0.46}" ry="${w * 0.09}" fill="#d6ecff"/></g>`);
  };
  cloud(240, 150, 300, 0.95); cloud(700, 90, 360, 0.9); cloud(1500, 230, 260, 0.85); cloud(980, 220, 200, 0.7);
  // far mountains
  p.add(`<path d="M0,430 L140,300 L240,360 L380,240 L520,350 L640,280 L780,370 L920,260 L1060,340 L1200,250 L1340,330 L1460,270 L1600,340 L1600,560 L0,560Z" fill="${p.lin(['#9cc3e6', '#c4dcef'])}"/>`);
  p.add(`<path d="M380,240 L410,270 L392,268 L372,290 L360,262Z M920,260 L948,290 L930,286 L912,306 L900,280Z M1200,250 L1228,280 L1210,276 L1192,296 L1180,270Z" fill="#fff" opacity=".8"/>`);
  // far forest band (hazy)
  let far = 'M0,520';
  for (let x = 0; x <= 1600; x += 40) far += ` Q${x + 20},${470 + rand() * 30} ${x + 40},${500 + rand() * 20}`;
  p.add(`<path d="${far} L1600,620 L0,620Z" fill="#7fae8a"/>`);
  // mid trees
  const tree = (x: number, y: number, h: number, dark: string, mid: string, light: string) => {
    p.add(`<path d="M${x - 8},${y} L${x - 5},${y - h * 0.45} L${x + 5},${y - h * 0.45} L${x + 9},${y}Z" fill="#5a3a22" stroke="${OL}" stroke-width="2.5"/>`);
    const blobs: [number, number, number][] = [[0, -0.62, 0.3], [-0.2, -0.48, 0.22], [0.2, -0.5, 0.22], [0, -0.82, 0.2]];
    for (const [dx, dy, rr] of blobs) p.add(`<circle cx="${x + dx * h}" cy="${y + dy * h}" r="${rr * h + 2.5}" fill="${OL}"/>`);
    for (const [dx, dy, rr] of blobs) p.add(`<circle cx="${x + dx * h}" cy="${y + dy * h}" r="${rr * h}" fill="${mid}"/>`);
    for (const [dx, dy, rr] of blobs) p.add(`<circle cx="${x + dx * h + rr * h * 0.25}" cy="${y + dy * h + rr * h * 0.3}" r="${rr * h * 0.75}" fill="${dark}" opacity=".55"/>`);
    for (const [dx, dy, rr] of blobs) p.add(`<circle cx="${x + dx * h - rr * h * 0.3}" cy="${y + dy * h - rr * h * 0.32}" r="${rr * h * 0.42}" fill="${light}" opacity=".6"/>`);
  };
  for (let i = 0; i < 14; i++) tree(i * 125 + rand() * 50 - 20, 590 + rand() * 20, 170 + rand() * 80, '#2f6a3a', '#4c9a4e', '#8fd07a');
  // ground
  p.add(`<path d="M0,580 Q400,550 800,570 Q1200,590 1600,560 L1600,900 L0,900Z" fill="${p.lin(['#8fd06a', '#6ab04e', '#4a8a3a'])}"/>`);
  // dirt path
  p.add(`<path d="M-50,860 C300,700 700,660 900,650 C1150,640 1400,680 1700,740 L1700,800 C1400,750 1150,720 900,724 C680,730 360,780 60,920Z" fill="${p.lin(['#e2c08a', '#c99a62'])}" opacity=".9"/>`);
  // light patches
  p.add(`<ellipse cx="420" cy="700" rx="260" ry="50" fill="#fff6c0" opacity=".18"/><ellipse cx="1160" cy="660" rx="240" ry="40" fill="#fff6c0" opacity=".18"/>`);
  // rocks & flowers & grass
  const rock = (x: number, y: number, s: number) => p.shape(`M${x - 30 * s},${y} C${x - 34 * s},${y - 22 * s} ${x - 10 * s},${y - 34 * s} ${x + 6 * s},${y - 30 * s} C${x + 30 * s},${y - 26 * s} ${x + 36 * s},${y - 6 * s} ${x + 30 * s},${y}Z`, p.lin(['#c8c2b8', '#8a847a']), { ol: 2.6, hiD: `M${x - 26 * s},${y - 14 * s} C${x - 20 * s},${y - 28 * s} ${x},${y - 30 * s} ${x + 6 * s},${y - 28 * s} L${x - 6 * s},${y - 18 * s}Z`, hi: 'rgba(255,255,255,.4)' });
  rock(90, 760, 1.4); rock(1520, 700, 1.1); rock(760, 620, 0.7);
  for (let i = 0; i < 90; i++) {
    const x = rand() * 1600, y = 600 + rand() * 300, h = 10 + (y - 600) / 18;
    const c = mix('#4a8a3a', -0.1 - rand() * 0.2);
    p.add(`<path d="M${x},${y} q-4,${-h * 0.6} -${h * 0.5},${-h} M${x},${y} q0,${-h * 0.7} ${h * 0.1},${-h * 1.1} M${x},${y} q4,${-h * 0.6} ${h * 0.5},${-h * 0.9}" stroke="${c}" stroke-width="${2 + (y - 600) / 120}" fill="none" stroke-linecap="round"/>`);
  }
  const fl = ['#ff7aa8', '#fff07a', '#ffffff', '#9fd0ff'];
  for (let i = 0; i < 26; i++) {
    const x = rand() * 1600, y = 620 + rand() * 260, s = 4 + (y - 600) / 50, c = fl[i % 4];
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; p.add(`<circle cx="${(x + Math.cos(a) * s).toFixed(1)}" cy="${(y + Math.sin(a) * s).toFixed(1)}" r="${(s * 0.7).toFixed(1)}" fill="${c}" stroke="${OL}" stroke-width="1"/>`); }
    p.add(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(s * 0.5).toFixed(1)}" fill="#ffb02e"/>`);
  }
  // sun rays
  p.add(`<g opacity=".16">${[0, 1, 2, 3].map((i) => `<path d="M${1180 + i * 40},0 L${700 + i * 160},900 L${820 + i * 160},900 L${1220 + i * 40},0Z" fill="#fff6c0"/>`).join('')}</g>`);
  // foreground framing grass (dark, blurred)
  p.add(`<path d="M0,900 L0,820 Q20,790 30,830 Q40,770 60,820 Q80,760 96,830 Q120,800 130,900Z M1600,900 L1600,800 Q1580,770 1570,820 Q1556,760 1540,816 Q1520,770 1506,840 Q1490,810 1470,900Z" fill="#2f5a2a"/>`);
  return p.svg('0 0 1600 900', 'bg2').replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
}
