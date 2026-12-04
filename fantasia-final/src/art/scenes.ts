import { MascotId } from '../data/types';
import { flower, shadeColor, star } from './hero';

export function mascotSVG(id: MascotId, ko = false): string {
  const eyes = (x1: number, x2: number, y: number, r: number) => ko
    ? `<path d="M${x1 - r},${y - r} l${2 * r},${2 * r} M${x1 + r},${y - r} l-${2 * r},${2 * r} M${x2 - r},${y - r} l${2 * r},${2 * r} M${x2 + r},${y - r} l-${2 * r},${2 * r}" stroke="#222" stroke-width="3"/>`
    : `<circle cx="${x1}" cy="${y}" r="${r}" fill="#1a1a1a"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#1a1a1a"/><circle cx="${x1 - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/><circle cx="${x2 - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`;
  let s = '';
  if (id === 'pudim') {
    s = `<ellipse cx="100" cy="186" rx="50" ry="7" fill="rgba(0,0,0,.25)"/>
    <path d="M140,160 Q182,150 172,112 Q166,100 160,112 Q166,140 132,150Z" fill="#f2a04a" stroke="#8a4f1a" stroke-width="3"/>
    <ellipse cx="104" cy="152" rx="48" ry="36" fill="#f6b25c" stroke="#8a4f1a" stroke-width="3"/>
    <ellipse cx="96" cy="164" rx="28" ry="20" fill="#fff1d6"/>
    <path d="M118,124 q8,10 0,22 M132,130 q6,10 0,20" stroke="#d9822e" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M58,84 L56,48 L82,70Z M118,70 L140,46 L142,84Z" fill="#f6b25c" stroke="#8a4f1a" stroke-width="3"/>
    <path d="M62,78 L61,58 L75,70Z M126,70 L137,57 L137,78Z" fill="#ffb3c0"/>
    <ellipse cx="98" cy="98" rx="44" ry="36" fill="#f6b25c" stroke="#8a4f1a" stroke-width="3"/>
    <path d="M84,66 q4,10 0,18 M98,64 v18 M112,66 q-4,10 0,18" stroke="#d9822e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="98" cy="112" rx="22" ry="14" fill="#fff1d6"/>
    ${eyes(82, 114, 98, 6.5)}
    <path d="M94,108 l4,4 l4,-4Z" fill="#ff7a9a"/><path d="M98,112 q-6,8 -12,2 M98,112 q6,8 12,2" stroke="#5a3a1a" stroke-width="2" fill="none"/>
    <path d="M60,110 h-20 M60,116 l-18,6 M136,110 h20 M136,116 l18,6" stroke="#5a3a1a" stroke-width="1.5"/>
    <ellipse cx="70" cy="112" rx="6" ry="3.5" fill="#ff7a9a" opacity=".5"/><ellipse cx="126" cy="112" rx="6" ry="3.5" fill="#ff7a9a" opacity=".5"/>
    <ellipse cx="78" cy="184" rx="14" ry="8" fill="#fff1d6" stroke="#8a4f1a" stroke-width="2.5"/><ellipse cx="120" cy="184" rx="14" ry="8" fill="#fff1d6" stroke="#8a4f1a" stroke-width="2.5"/>`;
  } else if (id === 'faisca') {
    s = `<ellipse cx="100" cy="186" rx="34" ry="6" fill="rgba(0,0,0,.2)"/>
    <defs><radialGradient id="ffg"><stop offset="0" stop-color="#fff7a0"/><stop offset=".5" stop-color="#ffe14a" stop-opacity=".6"/><stop offset="1" stop-color="#ffe14a" stop-opacity="0"/></radialGradient></defs>
    <circle class="pulse" cx="132" cy="124" r="56" fill="url(#ffg)"/>
    <g class="buzz"><ellipse cx="88" cy="74" rx="20" ry="34" fill="#e6f6ff" opacity=".7" stroke="#8ab" stroke-width="2" transform="rotate(-30 88 74)"/><ellipse cx="112" cy="72" rx="18" ry="30" fill="#e6f6ff" opacity=".6" stroke="#8ab" stroke-width="2" transform="rotate(25 112 72)"/></g>
    <ellipse cx="132" cy="124" rx="30" ry="24" fill="#fff27a" stroke="#c9a520" stroke-width="3"/>
    <ellipse cx="100" cy="112" rx="18" ry="16" fill="#4a3a2a" stroke="#221a12" stroke-width="3"/>
    <circle cx="72" cy="104" r="26" fill="#5a4632" stroke="#221a12" stroke-width="3"/>
    <path d="M62,80 Q56,56 44,50 M80,80 Q84,56 96,48" stroke="#221a12" stroke-width="3" fill="none"/><circle cx="44" cy="50" r="5" fill="#ffe14a"/><circle cx="96" cy="48" r="5" fill="#ffe14a"/>
    <circle cx="62" cy="104" r="9" fill="#fff"/><circle cx="84" cy="104" r="9" fill="#fff"/>${eyes(62, 84, 105, 6)}
    <path d="M66,118 q7,6 14,0" stroke="#fff" stroke-width="2.5" fill="none"/>
    <path d="M90,126 l-6,16 M104,128 l0,16" stroke="#221a12" stroke-width="3"/>`;
  } else {
    s = `<ellipse cx="100" cy="186" rx="46" ry="7" fill="rgba(0,0,0,.25)"/>
    <path d="M120,170 Q186,170 180,100 Q176,48 134,52 Q156,74 150,104 Q144,140 118,150Z" fill="#b8733a" stroke="#5a3314" stroke-width="3"/>
    <path d="M140,64 Q166,80 164,112 Q160,140 136,152" stroke="#e0a870" stroke-width="8" fill="none" opacity=".6"/>
    <ellipse cx="96" cy="148" rx="34" ry="34" fill="#c27d40" stroke="#5a3314" stroke-width="3"/>
    <ellipse cx="90" cy="156" rx="20" ry="22" fill="#f2d2a8"/>
    <path d="M62,74 L60,46 L80,64Z M104,62 L116,38 L122,68Z" fill="#c27d40" stroke="#5a3314" stroke-width="3"/>
    <circle cx="88" cy="96" r="34" fill="#c27d40" stroke="#5a3314" stroke-width="3"/>
    <ellipse cx="80" cy="108" rx="18" ry="13" fill="#f2d2a8"/>
    ${eyes(74, 100, 92, 6.5)}
    <ellipse cx="72" cy="104" rx="4" ry="3" fill="#3a2010"/>
    <path d="M72,110 q4,4 8,0" stroke="#3a2010" stroke-width="2" fill="none"/><rect x="72" y="111" width="7" height="6" fill="#fff" stroke="#ccc"/>
    <ellipse cx="94" cy="110" rx="6" ry="3.5" fill="#ff7a9a" opacity=".5"/>
    <g><ellipse cx="70" cy="140" rx="12" ry="13" fill="#a0652a" stroke="#4a2a10" stroke-width="2.5"/><path d="M58,134 Q70,120 82,134Z" fill="#6a4020" stroke="#4a2a10" stroke-width="2"/></g>
    <ellipse cx="80" cy="182" rx="12" ry="7" fill="#c27d40" stroke="#5a3314" stroke-width="2.5"/><ellipse cx="110" cy="182" rx="12" ry="7" fill="#c27d40" stroke="#5a3314" stroke-width="2.5"/>`;
  }
  return `<svg viewBox="20 20 180 180" xmlns="http://www.w3.org/2000/svg" class="mascot-svg">${s}</svg>`;
}

// ---------------- Backgrounds ----------------

function trees(n: number, y: number, color: string, h: number, seed = 1): string {
  let s = '';
  let r = seed;
  const rand = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
  for (let i = 0; i < n; i++) {
    const x = (i / n) * 1700 - 40 + rand() * 60;
    const hh = h * (0.7 + rand() * 0.5);
    s += `<rect x="${x - 6}" y="${y - hh * 0.35}" width="12" height="${hh * 0.4}" fill="${shadeColor(color, -0.35)}"/>`;
    s += `<ellipse cx="${x}" cy="${y - hh * 0.55}" rx="${hh * 0.32}" ry="${hh * 0.42}" fill="${color}"/>`;
    s += `<ellipse cx="${x - hh * 0.1}" cy="${y - hh * 0.65}" rx="${hh * 0.14}" ry="${hh * 0.18}" fill="${shadeColor(color, 0.12)}"/>`;
  }
  return s;
}

function grassTufts(y0: number, y1: number, color: string, n = 60): string {
  let s = '';
  let r = 7;
  const rand = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
  for (let i = 0; i < n; i++) {
    const x = rand() * 1600, y = y0 + rand() * (y1 - y0);
    s += `<path d="M${x},${y} l-5,-12 M${x},${y} l0,-15 M${x},${y} l5,-11" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`;
  }
  return s;
}

export function battleBg(kind: string): string {
  const P: Record<string, { sky: [string, string]; hill: string; tree: string; ground: [string, string]; extra?: string }> = {
    clareira: { sky: ['#8fd3ff', '#e6f7ff'], hill: '#8fcf7a', tree: '#4fa24a', ground: ['#7cc46a', '#5ea54e'] },
    trilha: { sky: ['#ffb36b', '#ffe3b8'], hill: '#c9b36a', tree: '#6d9a3c', ground: ['#c2a66a', '#a88a4e'] },
    gruta: { sky: ['#1b2440', '#34406a'], hill: '#2a3352', tree: '#3a4670', ground: ['#4a4f66', '#33384c'] },
    bosque: { sky: ['#3a2f5a', '#6a5a8a'], hill: '#3d5a46', tree: '#2a4a36', ground: ['#3f5f40', '#2c442e'] },
    covil: { sky: ['#2a1238', '#6a2a6a'], hill: '#3a2244', tree: '#2a1a30', ground: ['#3a2a3a', '#241824'] },
    casa: { sky: ['#8fd3ff', '#e6f7ff'], hill: '#8fcf7a', tree: '#4fa24a', ground: ['#7cc46a', '#5ea54e'] },
  };
  const p = P[kind] ?? P.clareira;
  let s = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient>
    <linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.ground[0]}"/><stop offset="1" stop-color="${p.ground[1]}"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#sky)"/>`;
  if (kind === 'gruta') {
    s += `<rect width="1600" height="900" fill="url(#sky)"/>`;
    for (let i = 0; i < 22; i++) { const x = i * 76 + (i % 3) * 12; const h = 60 + ((i * 37) % 120); s += `<path d="M${x},0 L${x + 22},${h} L${x + 44},0Z" fill="#232b48"/>`; }
    for (let i = 0; i < 14; i++) { const x = 40 + i * 118; s += `<path d="M${x},${560} L${x + 18},${470 - (i % 4) * 20} L${x + 36},560Z" fill="#2c3554"/>`; }
    for (let i = 0; i < 9; i++) s += `<path d="M${120 + i * 170},${380 + (i % 3) * 30} l12,-30 l12,30z" fill="#7fdcff" opacity=".7"/>`;
  } else {
    if (kind === 'clareira' || kind === 'casa') s += `<circle cx="1320" cy="140" r="70" fill="#fff6b0"/><circle cx="1320" cy="140" r="100" fill="#fff6b0" opacity=".25"/>`;
    if (kind === 'trilha') s += `<circle cx="300" cy="300" r="90" fill="#ffd27a"/>`;
    if (kind === 'bosque' || kind === 'covil') s += `<circle cx="1250" cy="150" r="64" fill="#e0b3ff" opacity=".9"/><circle cx="1250" cy="150" r="110" fill="#b36bff" opacity=".2"/>`;
    for (const [x, y, w] of [[200, 140, 160], [620, 90, 200], [1000, 200, 140]]) if (kind !== 'covil') s += `<g opacity=".85"><ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="26" fill="#fff"/><ellipse cx="${x - w / 4}" cy="${y + 8}" rx="${w / 3}" ry="22" fill="#fff"/><ellipse cx="${x + w / 4}" cy="${y + 6}" rx="${w / 3}" ry="20" fill="#fff"/></g>`;
    s += `<path d="M0,520 Q200,400 420,470 Q640,380 860,460 Q1100,390 1300,470 Q1460,420 1600,460 L1600,900 L0,900Z" fill="${p.hill}"/>`;
    s += trees(16, 560, p.tree, 200, 3);
  }
  s += `<path d="M0,560 Q400,530 800,550 Q1200,570 1600,545 L1600,900 L0,900Z" fill="url(#gnd)"/>`;
  if (kind !== 'gruta') s += grassTufts(580, 880, shadeColor(p.ground[0], -0.2));
  if (kind === 'clareira' || kind === 'trilha') for (let i = 0; i < 12; i++) s += flower(80 + i * 135, 640 + (i % 3) * 70, 7, ['#ff8fc0', '#fff07a', '#ffffff'][i % 3], '#ffcf3f');
  if (kind === 'bosque' || kind === 'covil') for (let i = 0; i < 10; i++) s += `<circle class="corrupt-p" style="animation-delay:${i * 0.5}s" cx="${100 + i * 150}" cy="${600 + (i % 4) * 60}" r="5" fill="#c77dff" opacity=".7"/>`;
  if (kind === 'covil') s += `<rect width="1600" height="900" fill="#6a1a8a" opacity=".12"/>`;
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="bg-svg">${s}</svg>`;
}

// ---------------- Real-world room (intro) ----------------
export function realRoomSVG(): string {
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="bg-svg">
  <defs><radialGradient id="tvglow" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#7fdcff" stop-opacity=".55"/><stop offset="1" stop-color="#7fdcff" stop-opacity="0"/></radialGradient></defs>
  <rect width="1600" height="900" fill="#2a2440"/>
  <rect y="640" width="1600" height="260" fill="#3a2f2a"/>
  <path d="M0,640 H1600" stroke="#1f1a2a" stroke-width="6"/>
  <rect x="1180" y="110" width="260" height="220" rx="8" fill="#0f1430" stroke="#5a4a3a" stroke-width="12"/>
  <path d="M1310,110 V330 M1180,220 H1440" stroke="#5a4a3a" stroke-width="8"/>
  <circle cx="1390" cy="160" r="30" fill="#fff6c8"/><circle cx="1378" cy="152" r="30" fill="#0f1430"/>
  ${star(1220, 150, 5, '#fff')}${star(1260, 270, 4, '#fff')}${star(1400, 280, 5, '#fff')}
  <rect x="80" y="140" width="180" height="140" fill="#3b3456" stroke="#c9a86a" stroke-width="6"/><circle cx="170" cy="210" r="40" fill="#f2cf5b" opacity=".6"/>
  <rect x="560" y="330" width="480" height="270" rx="10" fill="#111" stroke="#333" stroke-width="10"/>
  <rect x="580" y="350" width="440" height="230" fill="#4fa3d9"/>
  <rect x="580" y="500" width="440" height="80" fill="#6fdc5c"/>
  <circle cx="680" cy="470" r="24" fill="#f6b25c"/><rect x="900" y="440" width="40" height="60" fill="#c4232e"/>
  <text x="800" y="400" text-anchor="middle" font-family="Arial Black,Arial" font-size="30" fill="#fff" stroke="#000" stroke-width="2">FASE 99</text>
  <rect x="740" y="600" width="120" height="40" fill="#1a1a1a"/>
  <ellipse cx="800" cy="460" rx="420" ry="300" fill="url(#tvglow)"/>
  <rect x="300" y="620" width="1000" height="150" rx="40" fill="#6a3a5a" stroke="#3a1f30" stroke-width="6"/>
  <rect x="270" y="560" width="70" height="210" rx="30" fill="#7a4a6a" stroke="#3a1f30" stroke-width="6"/>
  <rect x="1260" y="560" width="70" height="210" rx="30" fill="#7a4a6a" stroke="#3a1f30" stroke-width="6"/>
  <rect x="200" y="780" width="160" height="40" rx="10" fill="#8a5a3a"/>
  <g transform="translate(1380 730)"><circle r="34" fill="#e8762b" stroke="#5a2a0a" stroke-width="3"/><path d="M-34,0 H34 M0,-34 V34 M-24,-24 Q0,0 -24,24 M24,-24 Q0,0 24,24" stroke="#5a2a0a" stroke-width="3" fill="none"/></g>
  <g transform="translate(180 770) rotate(-10)"><rect x="-40" y="-14" width="80" height="28" rx="14" fill="#333"/><circle cx="-20" cy="0" r="6" fill="#e2453f"/><circle cx="20" cy="0" r="6" fill="#4fa3d9"/></g>
  </svg>`;
}

// ---------------- House interior ----------------
export function houseSVG(level: number): string {
  const wood = '#8a5a34', woodD = '#5e3a1e', woodL = '#a8744a';
  let s = `<defs>
    <linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${woodL}"/><stop offset="1" stop-color="${wood}"/></linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient>
    <filter id="hov"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
  s += `<rect width="1600" height="900" fill="url(#hw)"/>`;
  for (let i = 0; i < 20; i++) s += `<path d="M${i * 82},0 V650" stroke="${woodD}" stroke-width="4" opacity=".55"/>`;
  for (let i = 0; i < 30; i++) s += `<circle cx="${(i * 173) % 1600}" cy="${(i * 97) % 600 + 30}" r="4" fill="${woodD}" opacity=".5"/>`;
  // floor
  s += `<path d="M0,650 H1600 V900 H0Z" fill="#6e4426"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M0,${660 + i * 30} H1600" stroke="#4a2c16" stroke-width="3" opacity=".6"/>`;
  // roof beam
  s += `<rect y="0" width="1600" height="40" fill="${woodD}"/>`;
  if (level < 5) {
    s += `<path d="M380,0 l40,40 l50,-40 Z M1080,0 l30,40 l60,-40Z" fill="#8fd3ff"/>`;
    s += `<path d="M380,40 L300,650 L560,650 L470,40Z" fill="url(#beam)"/><path d="M1080,40 L1000,650 L1260,650 L1170,40Z" fill="url(#beam)"/>`;
  } else {
    s += `<rect x="0" y="40" width="1600" height="16" fill="#4a2c16"/>`;
  }
  // window
  s += `<rect x="640" y="150" width="240" height="200" rx="6" fill="#8fd3ff" stroke="${woodD}" stroke-width="14"/><path d="M760,150 V350 M640,250 H880" stroke="${woodD}" stroke-width="10"/>`;
  s += `<ellipse cx="700" cy="210" rx="30" ry="12" fill="#fff" opacity=".8"/>`;
  if (level >= 5) s += `<path d="M626,140 Q660,200 640,360 L620,360Z M894,140 Q860,200 880,360 L900,360Z" fill="#c0392b"/>`;
  // door
  s += obj('door', `<rect x="1360" y="300" width="180" height="350" rx="12" fill="#5e3a1e" stroke="#3a2010" stroke-width="8"/><path d="M1390,330 h120 v130 h-120z M1390,490 h120 v130 h-120z" fill="none" stroke="#3a2010" stroke-width="5"/><circle cx="1510" cy="480" r="10" fill="#e9c46a"/>`, 1450, 290, 'Sair (Mapa)');
  // bed
  s += obj('bed', `<rect x="60" y="480" width="40" height="190" rx="6" fill="${woodD}"/><rect x="420" y="560" width="30" height="110" rx="6" fill="${woodD}"/><rect x="80" y="560" width="360" height="80" rx="10" fill="#e8e0d0" stroke="#9a8a6a" stroke-width="4"/><rect x="200" y="540" width="250" height="90" rx="16" fill="${level >= 5 ? '#4fa3d9' : '#8a7a9a'}" stroke="#3a3a5a" stroke-width="4"/><ellipse cx="140" cy="550" rx="50" ry="26" fill="#fff" stroke="#bbb" stroke-width="3"/>`, 250, 470, 'Cama (Salvar)');
  if (level >= 1) s += obj('chest', `<rect x="520" y="560" width="160" height="100" rx="10" fill="#8a5a24" stroke="#3a2010" stroke-width="5"/><path d="M520,590 Q600,530 680,590" fill="#a8742e" stroke="#3a2010" stroke-width="5"/><rect x="520" y="600" width="160" height="10" fill="#c99a3b"/><rect x="588" y="596" width="24" height="28" rx="4" fill="#e9c46a" stroke="#6e4c14" stroke-width="3"/>`, 600, 520, 'Baú (Equipamentos)');
  if (level >= 2) s += obj('shelf', `<rect x="960" y="250" width="200" height="400" fill="${woodD}" stroke="#3a2010" stroke-width="6"/>${[0, 1, 2, 3].map((i) => `<rect x="970" y="${270 + i * 95}" width="180" height="80" fill="#4a2c16"/>${books(975, 350 + i * 95, i)}`).join('')}`, 1060, 240, 'Estante (Bestiário)');
  if (level >= 3) s += obj('forge', `<rect x="720" y="560" width="200" height="40" fill="#6e5a4a" stroke="#3a2a1a" stroke-width="5"/><rect x="740" y="600" width="24" height="70" fill="#4a3a2a"/><rect x="876" y="600" width="24" height="70" fill="#4a3a2a"/><path d="M760,560 l20,-40 h60 l20,40z" fill="#555c66" stroke="#2a2e34" stroke-width="4"/><path d="M860,520 l40,-50" stroke="#7a4a24" stroke-width="10" stroke-linecap="round"/><rect x="884" y="452" width="40" height="22" rx="4" fill="#777" transform="rotate(-50 904 463)"/>`, 820, 450, 'Forja (Melhorias)');
  if (level >= 4) {
    s += obj('trophies', `<rect x="140" y="160" width="360" height="220" rx="10" fill="#4a2c16" stroke="#c9a86a" stroke-width="6"/>${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="translate(${190 + (i % 3) * 110} ${210 + Math.floor(i / 3) * 95})"><path d="M-18,-20 h36 v14 q0,20 -18,24 q-18,-4 -18,-24z" fill="#e9c46a" stroke="#8a6a1a" stroke-width="3"/><rect x="-6" y="16" width="12" height="12" fill="#c99a3b"/><rect x="-16" y="28" width="32" height="8" fill="#8a6a1a"/></g>`).join('')}`, 320, 150, 'Troféus (Conquistas)');
    s += obj('pets', `<ellipse cx="1240" cy="700" rx="110" ry="34" fill="#c0392b" stroke="#7a1a1a" stroke-width="4"/><ellipse cx="1240" cy="692" rx="90" ry="22" fill="#e05a4a"/><rect x="1180" y="740" width="120" height="30" rx="8" fill="#8a5a34"/><text x="1240" y="762" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="18" fill="#fff">PETS</text>`, 1240, 640, 'Cantinho dos Mascotes');
  }
  if (level >= 5) {
    s += `<rect x="560" y="740" width="500" height="120" rx="50" fill="#4fa3d9" opacity=".7"/><rect x="580" y="755" width="460" height="90" rx="40" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>`;
    s += `<g transform="translate(1000 790) rotate(-8)"><rect x="-40" y="-14" width="80" height="28" rx="14" fill="#333"/><circle cx="-20" cy="0" r="6" fill="#e2453f"/><circle cx="20" cy="0" r="6" fill="#4fa3d9"/></g>`;
    s += `<g transform="translate(470 790)"><circle r="32" fill="#e8762b" stroke="#5a2a0a" stroke-width="3"/><path d="M-32,0 H32 M0,-32 V32 M-22,-22 Q0,0 -22,22 M22,-22 Q0,0 22,22" stroke="#5a2a0a" stroke-width="3" fill="none"/></g>`;
    s += `<g transform="translate(940 620)"><rect x="-24" y="0" width="48" height="40" fill="#c0703a"/><path d="M0,0 q-30,-40 -10,-80 q10,30 10,80 q0,-60 24,-70 q10,40 -24,70" fill="#4caf50"/></g>`;
  }
  return `<svg viewBox="0 0 1600 900" xmlns="http://www.w3.org/2000/svg" class="bg-svg house-svg">${s}</svg>`;
}

function books(x: number, y: number, row: number): string {
  const cols = ['#c0392b', '#2a9d4b', '#4fa3d9', '#e9c46a', '#8e5bd6', '#e8762b'];
  let s = '';
  let cx = x;
  for (let i = 0; i < 8; i++) {
    const w = 14 + ((i + row) % 3) * 4, h = 50 + ((i * 7 + row) % 4) * 6;
    s += `<rect x="${cx}" y="${y - h}" width="${w}" height="${h}" fill="${cols[(i + row) % cols.length]}" stroke="#222" stroke-width="1.5"/>`;
    cx += w + 3;
  }
  return s;
}

function obj(id: string, inner: string, lx: number, ly: number, label: string): string {
  return `<g class="hobj" data-obj="${id}"><g class="hobj-glow">${inner}</g>${inner}<g class="hobj-label"><rect x="${lx - 110}" y="${ly - 44}" width="220" height="36" rx="18" fill="rgba(20,16,30,.85)" stroke="#ffe08a" stroke-width="2"/><text x="${lx}" y="${ly - 19}" text-anchor="middle" font-family="Trebuchet MS,Arial" font-weight="bold" font-size="18" fill="#ffe08a">${label}</text></g></g>`;
}

// ---------------- World map ----------------
export function worldMapSVG(): string {
  let s = `<defs><radialGradient id="sea" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#5ab4e0"/><stop offset="1" stop-color="#2a6fa0"/></radialGradient>
  <linearGradient id="land" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ed67a"/><stop offset="1" stop-color="#6fb05a"/></linearGradient></defs>
  <rect width="1600" height="900" fill="url(#sea)"/>`;
  for (let i = 0; i < 18; i++) s += `<path d="M${(i * 211) % 1600},${(i * 137) % 900} q10,-6 20,0 q10,6 20,0" stroke="#bfe6ff" stroke-width="3" fill="none" opacity=".6"/>`;
  s += `<path d="M120,620 Q100,420 260,330 Q380,250 560,300 Q700,200 900,230 Q1100,150 1300,180 Q1520,200 1560,360 Q1600,560 1500,760 Q1300,860 1060,800 Q820,860 620,800 Q380,840 220,780 Q120,720 120,620Z" fill="url(#land)" stroke="#e8d8a0" stroke-width="10"/>`;
  // forest region (left)
  s += `<path d="M180,640 Q170,480 300,410 Q430,340 620,380 Q860,360 1020,420 Q1080,560 940,660 Q760,780 560,760 Q300,760 180,640Z" fill="#5aa04a" opacity=".55"/>`;
  s += trees(26, 640, '#3f8a3a', 70, 11).replace(/<rect/g, '<rect opacity=".9"');
  // locked regions as clouds
  const clouds = [[1240, 250], [1380, 500], [1300, 720], [1480, 320], [1120, 640], [1000, 200]];
  for (const [x, y] of clouds) s += `<g opacity=".92"><ellipse cx="${x}" cy="${y}" rx="120" ry="50" fill="#e8eef6"/><ellipse cx="${x - 60}" cy="${y + 14}" rx="80" ry="40" fill="#f4f8fc"/><ellipse cx="${x + 70}" cy="${y + 10}" rx="80" ry="38" fill="#dfe7f0"/></g>`;
  // paths between nodes
  s += `<path d="M300,560 Q400,480 520,420 M300,560 Q400,650 520,680 M520,420 Q660,470 780,540 M520,680 Q660,620 780,540 M780,540 Q890,440 990,400" stroke="#f6e7b0" stroke-width="10" fill="none" stroke-dasharray="4 14" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="bg-svg">${s}</svg>`;
}
