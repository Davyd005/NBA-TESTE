import { SPECIES, Species } from '../data/monsters';
import { shadeColor } from './hero';

let mid = 0;

type Mood = 'cute' | 'angry' | 'evil';

function eye(x: number, y: number, r: number, mood: Mood, skin: string, flip = false): string {
  if (mood === 'evil') {
    return `<g filter="url(#mglow${mid})"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.75}" fill="#ff3b6b"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.22}" ry="${r * 0.6}" fill="#2a0010"/></g>` +
      `<path d="M${x - r * 1.2},${y - r * (flip ? 0.2 : 1)} L${x + r * 1.2},${y - r * (flip ? 1 : 0.2)}" stroke="#1a0a14" stroke-width="${r * 0.45}" stroke-linecap="round"/>`;
  }
  let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#1a1a1a" stroke-width="2"/><circle cx="${x - r * 0.15}" cy="${y + r * 0.1}" r="${r * 0.62}" fill="#1a1a1a"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.25}" r="${r * 0.25}" fill="#fff"/><circle cx="${x + r * 0.15}" cy="${y + r * 0.35}" r="${r * 0.12}" fill="#fff"/>`;
  if (mood === 'angry') {
    const dir = flip ? -1 : 1;
    s += `<path d="M${x - r * 1.2},${y - r * (dir > 0 ? 1.1 : 0.4)} L${x + r * 1.2},${y - r * (dir > 0 ? 0.4 : 1.1)} L${x + r * 1.2},${y - r * 1.5} L${x - r * 1.2},${y - r * 1.5}Z" fill="${skin}"/>` +
      `<path d="M${x - r * 1.2},${y - r * (dir > 0 ? 1.1 : 0.4)} L${x + r * 1.2},${y - r * (dir > 0 ? 0.4 : 1.1)}" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round"/>`;
  }
  return s;
}

function eyes(x1: number, x2: number, y: number, r: number, tier: number, skin: string): string {
  const mood: Mood = tier === 0 ? 'cute' : tier === 1 ? 'angry' : 'evil';
  return eye(x1, y, r, mood, skin, false) + eye(x2, y, r, mood, skin, true);
}

function blush(x1: number, x2: number, y: number) {
  return `<ellipse cx="${x1}" cy="${y}" rx="7" ry="4" fill="#ff7a9a" opacity=".45"/><ellipse cx="${x2}" cy="${y}" rx="7" ry="4" fill="#ff7a9a" opacity=".45"/>`;
}

function teethMouth(x: number, y: number, w: number, h: number, n: number): string {
  let s = `<path d="M${x - w / 2},${y} Q${x},${y + h * 2} ${x + w / 2},${y} Q${x},${y + h * 0.6} ${x - w / 2},${y}Z" fill="#3a0d1a" stroke="#1a0a0a" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) {
    const tx = x - w / 2 + (w / n) * (i + 0.5);
    s += `<path d="M${tx - w / n / 2.4},${y + h * 0.35} L${tx},${y + h * 0.95} L${tx + w / n / 2.4},${y + h * 0.35}Z" fill="#fff"/>`;
  }
  return s;
}

function corruption(cx: number, cy: number, spread: number): string {
  let s = '';
  for (let i = 0; i < 7; i++) {
    const x = cx + (Math.random() - 0.5) * spread * 2;
    const y = cy + (Math.random() - 0.5) * spread * 1.6;
    s += `<circle class="corrupt-p" style="animation-delay:${(i * 0.37).toFixed(2)}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(3 + Math.random() * 4).toFixed(1)}" fill="#c77dff" opacity=".8"/>`;
  }
  return s;
}

function seed(x: number, y: number, r: number) {
  return `<g filter="url(#mglow${mid})"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.25}" fill="#b36bff"/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.4}" rx="${r * 0.3}" ry="${r * 0.4}" fill="#f0d9ff"/></g>`;
}

function veins(paths: string[]) {
  return paths.map((d) => `<path d="${d}" stroke="#9b4dff" stroke-width="2.5" fill="none" opacity=".75" stroke-linecap="round"/>`).join('');
}

function grad(id: string, a: string, b: string) {
  return `<radialGradient id="${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
}

// ---------------- Families ----------------

function slime(sp: Species, tier: number): string {
  const p = sp.palette;
  const body = tier === 2 ? shadeColor(p.body, -0.25) : p.body;
  const g = `sg${mid}`;
  let s = `<defs>${grad(g, p.light, body)}</defs>`;
  if (tier === 2) {
    let spikes = 'M52,96';
    for (let i = 0; i <= 8; i++) spikes += ` L${58 + i * 11},${i % 2 ? 50 : 84}`;
    s += `<path d="${spikes} L150,96Z" fill="${shadeColor(p.dark, -0.3)}" stroke="#1a1a1a" stroke-width="2"/>`;
  }
  if (tier >= 1) s += `<path d="M76,84 l-10,-26 l22,16z M124,84 l10,-26 l-22,16z" fill="${p.dark}" stroke="#1a1a1a" stroke-width="2"/>`;
  s += `<path d="M28,188 Q18,118 70,84 Q100,62 130,84 Q182,118 172,188 Q100,198 28,188Z" fill="url(#${g})" stroke="${shadeColor(p.dark, -0.4)}" stroke-width="3"/>`;
  s += `<ellipse cx="66" cy="110" rx="14" ry="9" fill="#fff" opacity=".55" transform="rotate(-30 66 110)"/><circle cx="58" cy="128" r="4" fill="#fff" opacity=".5"/>`;
  if (tier >= 1) s += `<path d="M46,186 q4,16 8,0 M150,186 q5,18 10,0 M110,192 q3,10 6,0" fill="${body}" stroke="${shadeColor(p.dark, -0.4)}" stroke-width="2"/>`;
  if (tier === 2) s += seed(134, 160, 9) + veins(['M60,170 q14,-20 30,-14', 'M150,120 q-14,10 -10,28']);
  s += eyes(76, 120, 130, tier === 0 ? 12 : 13, tier, body);
  if (tier === 0) s += `<path d="M88,154 q10,10 20,0" stroke="#1a1a1a" stroke-width="3" fill="none" stroke-linecap="round"/>` + blush(62, 136, 150);
  else if (tier === 1) s += `<path d="M82,156 Q100,168 118,156" stroke="#1a1a1a" stroke-width="3" fill="none"/><path d="M88,158 l4,8 l4,-7 M106,159 l4,7 l4,-8" fill="#fff" stroke="#1a1a1a" stroke-width="1"/>`;
  else s += teethMouth(98, 152, 50, 12, 6);
  return s;
}

function arbusto(sp: Species, tier: number): string {
  const p = sp.palette;
  const body = tier === 2 ? '#2f6b2b' : tier === 1 ? '#3f9b3a' : p.body;
  const light = tier === 2 ? '#4f8c3a' : p.light;
  const g = `ag${mid}`;
  let s = `<defs>${grad(g, light, body)}</defs>`;
  const branch = (d: string, w = 6) => `<path d="${d}" stroke="${p.extra}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  if (tier >= 1) {
    s += branch('M48,120 L22,96 M34,108 L26,122', 6) + branch('M152,118 L182,92 M168,104 L182,112', 6) + branch('M100,84 L98,48 M99,62 L84,52', 6);
    if (tier === 2) s += branch('M58,96 L40,56 L28,46 M46,70 L58,52', 7) + branch('M140,94 L162,54 L178,48 M156,66 L146,50', 7) + branch('M40,170 L10,176 M160,172 L192,180', 6);
    const thorns = tier === 2 ? [[24, 98], [180, 94], [98, 50], [40, 58], [164, 56], [12, 176], [190, 180]] : [[24, 98], [180, 94], [98, 50]];
    for (const [x, y] of thorns) s += `<path d="M${x - 5},${y} L${x},${y - 12} L${x + 5},${y}Z" fill="#d8c08a" stroke="#5a3a1a" stroke-width="1.5"/>`;
  }
  if (tier === 2) s += `<path d="M60,186 q-10,6 -22,4 M100,190 q2,8 -6,10 M140,186 q12,6 24,2" stroke="#4a2e14" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const blobs = [[64, 150, 34], [136, 150, 34], [100, 128, 42], [100, 166, 34], [76, 116, 24], [124, 116, 24]];
  for (const [x, y, r] of blobs) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})" stroke="${shadeColor(body, -0.45)}" stroke-width="3"/>`;
  for (const [x, y, r] of blobs) s += `<circle cx="${x}" cy="${y}" r="${r - 3}" fill="url(#${g})"/>`;
  const leaf = (x: number, y: number, rot: number) => `<path d="M${x},${y} q10,-14 22,-4 q-10,14 -22,4z" fill="${light}" stroke="${shadeColor(body, -0.4)}" stroke-width="1.5" transform="rotate(${rot} ${x} ${y})"/>`;
  if (tier === 0) s += leaf(96, 88, -40) + leaf(102, 88, -150);
  if (tier === 2) s += seed(64, 168, 8) + veins(['M120,170 q16,-6 22,-24', 'M70,120 q10,10 26,6', 'M130,110 q6,14 -4,24']);
  s += eyes(82, 120, 132, tier === 0 ? 11 : 12, tier, body);
  if (tier === 0) s += `<path d="M92,152 q8,8 16,0" stroke="#1a1a1a" stroke-width="3" fill="none" stroke-linecap="round"/>` + blush(68, 134, 148);
  else if (tier === 1) s += `<path d="M86,158 Q100,150 114,158" stroke="#1a1a1a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  else s += teethMouth(100, 152, 56, 14, 7);
  return s;
}

function cogumelo(sp: Species, tier: number): string {
  const p = sp.palette;
  const cap = tier === 2 ? '#8a2a6a' : tier === 1 ? shadeColor(p.body, -0.1) : p.body;
  const g = `cg${mid}`;
  let s = `<defs>${grad(g, shadeColor(cap, 0.3), cap)}</defs>`;
  if (tier >= 1) s += `<path d="M76,150 Q56,150 50,166 M124,150 Q144,148 152,134" stroke="${p.extra}" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="82" cy="190" rx="14" ry="7" fill="#7a5a3a"/><ellipse cx="118" cy="190" rx="14" ry="7" fill="#7a5a3a"/>`;
  s += `<path d="M72,112 Q66,186 84,188 L116,188 Q134,186 128,112Z" fill="${p.extra}" stroke="#a8946a" stroke-width="3"/>`;
  const capW = tier === 0 ? 62 : tier === 1 ? 74 : 84;
  s += `<path d="M${100 - capW},118 Q${100 - capW},${tier === 2 ? 28 : 40} 100,${tier === 2 ? 28 : 40} Q${100 + capW},${tier === 2 ? 28 : 40} ${100 + capW},118 Q100,132 ${100 - capW},118Z" fill="url(#${g})" stroke="${shadeColor(cap, -0.45)}" stroke-width="3"/>`;
  const spots = [[72, 84, 10], [104, 64, 12], [134, 90, 9], [92, 98, 6], [52, 104, 6], [150, 108, 6]];
  for (const [x, y, r] of spots) s += tier === 2
    ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#e0b3ff" filter="url(#mglow${mid})"/>`
    : `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.light}"/>`;
  if (tier === 2) {
    for (let i = 0; i < 6; i++) s += `<circle class="spore" style="animation-delay:${i * 0.4}s" cx="${50 + i * 20}" cy="${40 + (i % 3) * 10}" r="4" fill="#d6ff8a" opacity=".7"/>`;
    s += veins(['M80,130 q-4,24 6,40', 'M120,128 q8,20 -2,40']);
  }
  s += eyes(88, 114, 142, 9, tier, p.extra);
  if (tier === 0) s += `<path d="M94,162 q6,6 12,0" stroke="#1a1a1a" stroke-width="3" fill="none" stroke-linecap="round"/>` + blush(80, 122, 156);
  else if (tier === 1) s += `<path d="M90,166 Q100,158 110,166" stroke="#1a1a1a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  else s += teethMouth(100, 160, 36, 10, 5);
  return s;
}

function lobo(sp: Species, tier: number): string {
  const p = sp.palette;
  const fur = tier === 2 ? '#4a3d6e' : tier === 1 ? p.body : shadeColor(p.body, 0.15);
  const dark = tier === 2 ? '#241c3a' : p.dark;
  const g = `lg${mid}`;
  let s = `<defs>${grad(g, shadeColor(fur, 0.35), fur)}</defs>`;
  // tail
  s += `<path d="M150,140 Q190,120 186,${tier === 0 ? 100 : 86} Q176,120 148,152Z" fill="${fur}" stroke="${dark}" stroke-width="3"/>`;
  // back legs
  s += `<rect x="126" y="150" width="16" height="38" rx="7" fill="${dark}"/><rect x="66" y="150" width="16" height="38" rx="7" fill="${dark}"/>`;
  // body
  s += `<ellipse cx="110" cy="142" rx="${tier === 0 ? 44 : 52}" ry="${tier === 0 ? 30 : 32}" fill="url(#${g})" stroke="${dark}" stroke-width="3"/>`;
  s += `<ellipse cx="96" cy="156" rx="26" ry="14" fill="${p.light}" opacity=".7"/>`;
  if (tier >= 1) {
    let sp2 = 'M72,118';
    const n = tier === 2 ? 9 : 6;
    for (let i = 0; i < n; i++) sp2 += ` L${78 + i * (80 / n)},${i % 2 ? 116 : (tier === 2 ? 88 : 100)}`;
    s += `<path d="${sp2} L158,124 Z" fill="${dark}" stroke="#111" stroke-width="2"/>`;
  }
  // front legs
  s += `<rect x="78" y="152" width="17" height="38" rx="7" fill="${fur}" stroke="${dark}" stroke-width="2.5"/><rect x="118" y="154" width="17" height="36" rx="7" fill="${fur}" stroke="${dark}" stroke-width="2.5"/>`;
  // head
  const hx = 60, hy = tier === 0 ? 108 : 102, hr = tier === 0 ? 34 : 32;
  s += `<path d="M${hx - 14},${hy - 22} L${hx - 26},${hy - 58} L${hx},${hy - 30}Z" fill="${fur}" stroke="${dark}" stroke-width="3"/><path d="M${hx + 14},${hy - 26} L${hx + 22},${hy - 62} L${hx + 30},${hy - 20}Z" fill="${fur}" stroke="${dark}" stroke-width="3"/>`;
  s += `<path d="M${hx - 18},${hy - 30} L${hx - 22},${hy - 48} L${hx - 6},${hy - 32}Z" fill="#ffb3c0"/>`;
  s += `<circle cx="${hx}" cy="${hy}" r="${hr}" fill="url(#${g})" stroke="${dark}" stroke-width="3"/>`;
  s += `<path d="M${hx - 20},${hy + 4} Q${hx - 52},${hy + 8} ${hx - 50},${hy + 22} Q${hx - 30},${hy + 30} ${hx - 6},${hy + 22}Z" fill="${p.light}" stroke="${dark}" stroke-width="3"/>`;
  s += `<ellipse cx="${hx - 48}" cy="${hy + 12}" rx="7" ry="5" fill="#1a1a1a"/>`;
  if (tier >= 1) s += `<path d="M${hx - 40},${hy + 22} l4,${tier === 2 ? 14 : 9} l4,-${tier === 2 ? 13 : 8} M${hx - 24},${hy + 24} l4,${tier === 2 ? 14 : 9} l4,-${tier === 2 ? 13 : 8}" fill="#fff" stroke="#fff" stroke-width="2"/>`;
  else s += `<path d="M${hx - 36},${hy + 24} q6,6 12,0" stroke="#1a1a1a" stroke-width="2.5" fill="none"/><path d="M${hx - 32},${hy + 26} q3,10 6,0" fill="#ff7a9a"/>`;
  s += eye(hx - 10, hy - 6, tier === 0 ? 11 : 9, tier === 0 ? 'cute' : tier === 1 ? 'angry' : 'evil', fur);
  if (tier === 0) s += `<ellipse cx="${hx + 10}" cy="${hy + 14}" rx="7" ry="4" fill="#ff7a9a" opacity=".45"/>`;
  if (tier === 2) s += veins(['M100,130 q14,10 30,4', 'M60,82 q10,10 6,22', 'M140,150 q10,8 6,24']) + seed(120, 140, 7);
  return s;
}

function morcego(sp: Species, tier: number): string {
  const p = sp.palette;
  const body = tier === 2 ? '#3a2458' : p.body;
  const dark = tier === 2 ? '#1a0f2a' : p.dark;
  const span = tier === 0 ? 62 : tier === 1 ? 82 : 92;
  const g = `bg${mid}`;
  let s = `<defs>${grad(g, shadeColor(body, 0.35), body)}</defs>`;
  const wing = (dir: number) => {
    const x0 = 100 + dir * 20, x1 = 100 + dir * span;
    return `<path d="M${x0},100 Q${100 + dir * span * 0.6},${60 - tier * 6} ${x1},${78 - tier * 4} Q${x1 - dir * 4},${118} ${100 + dir * span * 0.78},116 Q${100 + dir * span * 0.66},104 ${100 + dir * span * 0.55},124 Q${100 + dir * span * 0.42},110 ${100 + dir * span * 0.32},128 Q${100 + dir * 26},116 ${x0},118Z" fill="${dark}" stroke="#0d0614" stroke-width="2.5"/>`;
  };
  s += `<g class="flap">${wing(-1)}${wing(1)}</g>`;
  if (tier === 2) s += `<circle cx="${100 - span * 0.55}" cy="96" r="5" fill="#0d0614"/><circle cx="${100 + span * 0.62}" cy="92" r="4" fill="#0d0614"/><path d="M${100 - span},74 l-8,-10 M${100 + span},74 l8,-10" stroke="#d8c0ff" stroke-width="3"/>`;
  s += `<path d="M80,86 L76,52 L96,78Z M120,86 L124,52 L104,78Z" fill="${body}" stroke="${dark}" stroke-width="2.5"/>`;
  s += `<circle cx="100" cy="106" r="${tier === 0 ? 28 : 32}" fill="url(#${g})" stroke="${dark}" stroke-width="3"/>`;
  s += `<ellipse cx="100" cy="122" rx="16" ry="10" fill="${p.light}" opacity=".5"/>`;
  if (tier === 2) s += eye(86, 96, 6, 'evil', body) + eye(114, 96, 6, 'evil', body, true) + eye(90, 82, 4, 'evil', body) + eye(110, 82, 4, 'evil', body, true);
  else s += eyes(88, 112, 100, tier === 0 ? 9 : 8, tier, body);
  if (tier === 0) s += `<path d="M94,118 q6,5 12,0" stroke="#1a1a1a" stroke-width="2.5" fill="none"/><path d="M96,119 l2,5 l2,-4" fill="#fff"/>` + blush(80, 120, 112);
  else s += `<path d="M88,118 Q100,128 112,118" stroke="#1a1a1a" stroke-width="2.5" fill="#3a0d1a"/><path d="M92,120 l3,${tier === 2 ? 12 : 8} l3,-10 M105,121 l3,-1 l3,${tier === 2 ? 11 : 7}" fill="#fff" stroke="#fff" stroke-width="1.5"/>`;
  s += `<path d="M90,134 l-4,14 M110,134 l4,14" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>`;
  return s;
}

function vespa(sp: Species, tier: number): string {
  const p = sp.palette;
  const yellow = tier === 2 ? '#e0a020' : p.body;
  const g = `vg${mid}`;
  let s = `<defs>${grad(g, p.light, yellow)}</defs>`;
  s += `<g class="buzz"><ellipse cx="92" cy="62" rx="${22 + tier * 4}" ry="34" fill="#dff4ff" opacity=".65" stroke="#7ab" stroke-width="2" transform="rotate(-25 92 62)"/><ellipse cx="116" cy="62" rx="${18 + tier * 4}" ry="30" fill="#dff4ff" opacity=".55" stroke="#7ab" stroke-width="2" transform="rotate(20 116 62)"/></g>`;
  const ax = tier === 0 ? 128 : 136, arx = tier === 0 ? 30 : 40;
  // stinger
  const st = tier === 0 ? 10 : tier === 1 ? 24 : 34;
  s += `<path d="M${ax + arx - 6},${108} L${ax + arx + st},${118} L${ax + arx - 6},${126}Z" fill="${tier === 2 ? '#3a3a3a' : '#2a2a2a'}" stroke="#111" stroke-width="2"/>`;
  if (tier === 2) s += `<circle cx="${ax + arx + st}" cy="124" r="4" fill="#8aff6a"/><circle class="drip" cx="${ax + arx + st}" cy="132" r="3" fill="#8aff6a"/>`;
  s += `<ellipse cx="${ax}" cy="116" rx="${arx}" ry="${tier === 0 ? 30 : 26}" fill="url(#${g})" stroke="#1f1a14" stroke-width="3"/>`;
  for (let i = 0; i < 3; i++) s += `<path d="M${ax - arx * 0.5 + i * arx * 0.45},${92} Q${ax - arx * 0.62 + i * arx * 0.45},${116} ${ax - arx * 0.5 + i * arx * 0.45},${140}" stroke="#1f1a14" stroke-width="${tier === 0 ? 7 : 9}" fill="none"/>`;
  if (tier === 2) s += `<path d="M${ax - 20},92 Q${ax},84 ${ax + 22},94" stroke="#555" stroke-width="7" fill="none"/>`;
  s += `<circle cx="88" cy="112" r="18" fill="${tier === 2 ? '#2a2a2a' : '#3a2e20'}" stroke="#111" stroke-width="2.5"/>`;
  // head
  s += `<path d="M58,78 Q48,52 40,48 M70,76 Q70,50 64,42" stroke="#1f1a14" stroke-width="3" fill="none"/><circle cx="40" cy="48" r="4" fill="#1f1a14"/><circle cx="64" cy="42" r="4" fill="#1f1a14"/>`;
  s += `<circle cx="60" cy="104" r="${tier === 0 ? 26 : 24}" fill="url(#${g})" stroke="#1f1a14" stroke-width="3"/>`;
  if (tier === 2) s += `<ellipse cx="50" cy="98" rx="10" ry="13" fill="#ff3b6b" filter="url(#mglow${mid})"/><ellipse cx="72" cy="96" rx="8" ry="11" fill="#ff3b6b" filter="url(#mglow${mid})"/>`;
  else s += eye(50, 100, tier === 0 ? 9 : 8, tier === 0 ? 'cute' : 'angry', yellow) + eye(72, 100, tier === 0 ? 8 : 7, tier === 0 ? 'cute' : 'angry', yellow, true);
  if (tier === 0) s += `<path d="M54,116 q6,5 12,0" stroke="#1a1a1a" stroke-width="2.5" fill="none"/>`;
  else s += `<path d="M50,118 l6,8 l4,-6 l4,6 l6,-8" stroke="#1a1a1a" stroke-width="2.5" fill="none"/>`;
  s += `<path d="M78,128 l-6,22 M96,128 l-2,24 M112,132 l4,22" stroke="#1f1a14" stroke-width="4" stroke-linecap="round"/>`;
  return s;
}

function flor(sp: Species, tier: number): string {
  const p = sp.palette;
  const petal = tier === 2 ? '#c2185b' : p.body;
  let s = '';
  s += `<path d="M100,190 Q92,150 100,${tier === 2 ? 112 : 104}" stroke="${p.extra}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M98,170 Q60,150 52,168 Q74,184 98,176Z M102,158 Q140,136 150,154 Q128,170 102,164Z" fill="${p.extra}" stroke="#235a20" stroke-width="2.5"/>`;
  if (tier >= 1) s += `<path d="M96,184 Q40,186 22,150 M104,186 Q160,186 182,146" stroke="${shadeColor(p.extra, -0.2)}" stroke-width="6" fill="none" stroke-linecap="round"/>` +
    (tier === 2 ? `<path d="M22,150 l-6,-8 M30,160 l-8,-2 M182,146 l6,-8 M174,158 l8,-2" stroke="#d8c08a" stroke-width="3"/>` : '');
  const cx = 100, cy = tier === 2 ? 86 : 90;
  if (tier < 2) {
    const n = 8, R = tier === 0 ? 34 : 40;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const x = cx + Math.cos(a) * R * 0.75, y = cy + Math.sin(a) * R * 0.75;
      s += tier === 0
        ? `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${R * 0.45}" ry="${R * 0.32}" fill="${petal}" stroke="${p.dark}" stroke-width="2.5" transform="rotate(${(a * 180) / Math.PI} ${x.toFixed(1)} ${y.toFixed(1)})"/>`
        : `<path d="M${cx},${cy} L${(cx + Math.cos(a - 0.3) * R * 0.8).toFixed(1)},${(cy + Math.sin(a - 0.3) * R * 0.8).toFixed(1)} L${(cx + Math.cos(a) * R * 1.35).toFixed(1)},${(cy + Math.sin(a) * R * 1.35).toFixed(1)} L${(cx + Math.cos(a + 0.3) * R * 0.8).toFixed(1)},${(cy + Math.sin(a + 0.3) * R * 0.8).toFixed(1)}Z" fill="${petal}" stroke="${p.dark}" stroke-width="2.5"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${tier === 0 ? 24 : 26}" fill="#ffd86b" stroke="#c99a2e" stroke-width="3"/>`;
    s += eyes(cx - 10, cx + 10, cy - 4, tier === 0 ? 7 : 7, tier, '#ffd86b');
    s += tier === 0 ? `<path d="M${cx - 6},${cy + 10} q6,5 12,0" stroke="#1a1a1a" stroke-width="2.5" fill="none"/>` : teethMouth(cx, cy + 8, 26, 7, 4);
  } else {
    // Flytrap jaws
    s += `<path d="M44,96 Q50,34 110,40 Q150,46 158,80 Q110,70 44,96Z" fill="${petal}" stroke="#5a0a2a" stroke-width="3"/>`;
    s += `<path d="M44,100 Q60,150 116,146 Q154,138 160,98 Q110,118 44,100Z" fill="${shadeColor(petal, -0.15)}" stroke="#5a0a2a" stroke-width="3"/>`;
    s += `<path d="M52,94 Q100,78 154,84 L154,96 Q100,112 52,102Z" fill="#3a0d1a"/>`;
    for (let i = 0; i < 8; i++) {
      const x = 58 + i * 12;
      s += `<path d="M${x},${88 - i * 0.4} l5,12 l5,-12Z M${x + 2},${106 - i * 0.2} l5,-11 l5,11Z" fill="#fff"/>`;
    }
    for (let i = 0; i < 6; i++) s += `<path d="M${60 + i * 18},${50 - (i % 2) * 4} l-3,-10" stroke="${p.light}" stroke-width="3"/>`;
    s += eye(86, 58, 7, 'evil', petal) + eye(118, 56, 7, 'evil', petal, true);
    s += seed(100, 150, 7) + veins(['M100,180 q-8,-14 0,-26', 'M60,120 q10,4 18,14']);
  }
  return s;
}

function golem(sp: Species, tier: number): string {
  const p = sp.palette;
  const rock = tier === 2 ? '#4f4a58' : p.body;
  const dark = tier === 2 ? '#26232c' : p.dark;
  const g = `gg${mid}`;
  let s = `<defs>${grad(g, shadeColor(rock, 0.3), rock)}</defs>`;
  const crystal = (x: number, y: number, h: number, c: string) => `<path d="M${x - h * 0.3},${y} L${x},${y - h} L${x + h * 0.3},${y} Z" fill="${c}" stroke="${shadeColor(c, -0.4)}" stroke-width="2"${tier === 2 ? ` filter="url(#mglow${mid})"` : ''}/>`;
  if (tier === 0) {
    s += `<path d="M44,186 Q30,120 80,104 Q130,92 156,130 Q172,170 150,188Z" fill="url(#${g})" stroke="${dark}" stroke-width="3"/>`;
    s += `<circle cx="38" cy="166" r="14" fill="url(#${g})" stroke="${dark}" stroke-width="3"/><circle cx="162" cy="166" r="13" fill="url(#${g})" stroke="${dark}" stroke-width="3"/>`;
    s += `<path d="M70,120 l10,8 M120,112 l-6,12" stroke="${dark}" stroke-width="2"/>`;
    s += eyes(84, 116, 142, 10, 0, rock) + `<path d="M92,164 q8,7 16,0" stroke="#1a1a1a" stroke-width="3" fill="none"/>` + blush(70, 132, 160);
    return s;
  }
  // tier 1-2: big body
  s += `<rect x="50" y="160" width="34" height="30" rx="10" fill="url(#${g})" stroke="${dark}" stroke-width="3"/><rect x="116" y="160" width="34" height="30" rx="10" fill="url(#${g})" stroke="${dark}" stroke-width="3"/>`;
  s += `<path d="M40,170 Q26,100 70,80 Q130,64 160,96 Q180,140 160,172Z" fill="url(#${g})" stroke="${dark}" stroke-width="3"/>`;
  s += `<circle cx="28" cy="138" r="22" fill="url(#${g})" stroke="${dark}" stroke-width="3"/><circle cx="22" cy="172" r="18" fill="url(#${g})" stroke="${dark}" stroke-width="3"/>`;
  s += `<circle cx="174" cy="130" r="20" fill="url(#${g})" stroke="${dark}" stroke-width="3"/><circle cx="180" cy="166" r="16" fill="url(#${g})" stroke="${dark}" stroke-width="3"/>`;
  s += `<path d="M76,52 Q70,24 100,22 Q132,24 126,54 Q118,74 100,74 Q80,74 76,52Z" fill="url(#${g})" stroke="${dark}" stroke-width="3"/>`;
  s += `<path d="M70,110 l14,12 l-4,16 M130,100 l-10,18 l8,14" stroke="${dark}" stroke-width="2.5" fill="none"/>`;
  if (tier === 1) {
    s += `<path d="M44,104 Q60,90 80,96 Q70,108 50,112Z M130,72 Q150,74 156,90 Q140,88 128,82Z" fill="${p.extra}" opacity=".85"/>`;
    s += crystal(140, 84, 20, '#8fe3ff') + crystal(56, 92, 16, '#8fe3ff');
  } else {
    s += crystal(140, 84, 34, '#c77dff') + crystal(56, 92, 28, '#c77dff') + crystal(100, 26, 22, '#c77dff') + crystal(170, 112, 20, '#c77dff') + crystal(30, 118, 18, '#c77dff');
    s += `<path d="M90,110 l10,14 l-6,12 l12,14" stroke="#c77dff" stroke-width="4" fill="none" filter="url(#mglow${mid})"/>`;
    s += seed(100, 134, 10);
  }
  s += eyes(88, 112, 50, 7, tier, rock);
  s += tier === 1 ? `<path d="M90,64 h20" stroke="#1a1a1a" stroke-width="3"/>` : teethMouth(100, 62, 26, 6, 4);
  return s;
}

function carvalho(sp: Species): string {
  const p = sp.palette;
  const g = `cv${mid}`;
  let s = `<defs>${grad(g, p.light, p.body)}<radialGradient id="cn${mid}" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#4f7a3a"/><stop offset="1" stop-color="#2a3a2a"/></radialGradient></defs>`;
  // roots
  s += `<path d="M90,284 Q60,290 20,296 M120,286 Q110,296 90,300 M190,286 Q220,292 280,296 M170,288 Q190,296 210,300" stroke="${p.dark}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  // canopy
  const canopy = [[90, 70, 54], [150, 50, 62], [210, 72, 52], [60, 110, 40], [240, 112, 42], [150, 96, 50]];
  for (const [x, y, r] of canopy) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#cn${mid})" stroke="#1a2a1a" stroke-width="3"/>`;
  for (const [x, y] of [[96, 50], [170, 34], [220, 70], [120, 96], [60, 104]]) s += `<circle cx="${x}" cy="${y}" r="5" fill="#c77dff" filter="url(#mglow${mid})"/>`;
  // arms (branches)
  s += `<path d="M98,170 Q50,150 30,190 Q24,210 40,222" stroke="${p.body}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M40,222 l-14,10 M40,222 l4,18 M40,222 l16,8" stroke="${p.body}" stroke-width="8" stroke-linecap="round"/>`;
  s += `<path d="M202,160 Q256,140 270,184 Q276,206 260,220" stroke="${p.body}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M260,220 l14,10 M260,220 l-4,18 M260,220 l-16,8" stroke="${p.body}" stroke-width="8" stroke-linecap="round"/>`;
  // trunk
  s += `<path d="M96,290 Q104,200 100,120 Q150,104 200,120 Q196,200 206,290 Z" fill="url(#${g})" stroke="${p.dark}" stroke-width="4"/>`;
  s += `<path d="M118,280 Q122,220 116,170 M186,280 Q180,226 186,176 M150,290 Q148,260 152,240" stroke="${p.dark}" stroke-width="3" fill="none" opacity=".6"/>`;
  s += veins(['M120,240 q20,-14 30,-40', 'M180,250 q-16,-20 -26,-50', 'M110,150 q20,10 40,30', 'M196,150 q-20,14 -44,30']);
  // face
  s += `<path d="M114,150 L144,162 L144,176 L114,170Z" fill="#1a0a14"/><path d="M188,150 L158,162 L158,176 L188,170Z" fill="#1a0a14"/>`;
  s += `<ellipse cx="132" cy="166" rx="8" ry="6" fill="#ff3bd5" filter="url(#mglow${mid})"/><ellipse cx="170" cy="166" rx="8" ry="6" fill="#ff3bd5" filter="url(#mglow${mid})"/>`;
  s += `<path d="M118,198 Q150,186 184,198 Q170,236 150,234 Q130,236 118,198Z" fill="#1a0a14"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${124 + i * 10},${196 - (i === 0 || i === 5 ? 0 : 3)} l5,12 l5,-12Z" fill="#e8d8b0"/>`;
  s += seed(151, 256, 14);
  s += corruption(150, 160, 110);
  return s;
}

export function monsterSVG(speciesId: string, tier: number): string {
  mid++;
  const sp = SPECIES[speciesId];
  const defs = `<defs><filter id="mglow${mid}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  let body = '';
  let vb = '0 0 200 200';
  switch (sp.family) {
    case 'slime': body = slime(sp, tier); break;
    case 'arbusto': body = arbusto(sp, tier); break;
    case 'cogumelo': body = cogumelo(sp, tier); break;
    case 'lobo': body = lobo(sp, tier); break;
    case 'morcego': body = morcego(sp, tier); break;
    case 'vespa': body = vespa(sp, tier); break;
    case 'flor': body = flor(sp, tier); break;
    case 'golem': body = golem(sp, tier); break;
    case 'carvalho': body = carvalho(sp); vb = '0 0 300 310'; break;
  }
  const shadow = sp.family === 'carvalho' ? '' : `<ellipse cx="100" cy="192" rx="${60 + tier * 10}" ry="8" fill="rgba(0,0,0,.3)"/>`;
  const scale = sp.family === 'carvalho' ? 1 : [0.78, 0.92, 1.06][tier];
  const aura = tier === 2 && sp.family !== 'carvalho' ? `<ellipse cx="100" cy="120" rx="90" ry="80" fill="url(#aura${mid})"/>` + corruption(100, 110, 70) : '';
  const auraDef = `<radialGradient id="aura${mid}"><stop offset="0" stop-color="#b36bff" stop-opacity=".35"/><stop offset="1" stop-color="#b36bff" stop-opacity="0"/></radialGradient>`;
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="monster-svg" overflow="visible">${defs.replace('</defs>', auraDef + '</defs>')}${shadow}<g transform="translate(100 192) scale(${scale}) translate(-100 -192)">${aura}${body}</g></svg>`;
}
