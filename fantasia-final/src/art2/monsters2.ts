import { OL, Pic, eye, mix } from './kit';

function evilEye(p: Pic, cx: number, cy: number, r: number, tilt: number) {
  const g = p.glow(3);
  p.add(`<g filter="${g}"><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.72}" fill="#ff3b6b"/><ellipse cx="${cx}" cy="${cy}" rx="${r * 0.55}" ry="${r * 0.42}" fill="#ffd0dc"/></g>`);
  p.add(`<ellipse cx="${cx}" cy="${cy}" rx="${r * 0.18}" ry="${r * 0.6}" fill="#2a0010"/>`);
  p.add(`<path d="M${cx - r * 1.3},${cy - r * (0.9 - tilt)} L${cx + r * 1.3},${cy - r * (0.9 + tilt)}" stroke="${OL}" stroke-width="${r * 0.55}" stroke-linecap="round"/>`);
}

function angryLid(p: Pic, cx: number, cy: number, w: number, h: number, color: string, dir: number) {
  const y1 = cy - h * (dir > 0 ? 0.95 : 0.25), y2 = cy - h * (dir > 0 ? 0.25 : 0.95);
  const white = `M${cx - w * 1.15},${cy} C${cx - w * 1.15},${cy - h * 1.2} ${cx + w * 1.15},${cy - h * 1.2} ${cx + w * 1.15},${cy} L${cx + w * 1.15},${cy - h * 1.3} L${cx - w * 1.15},${cy - h * 1.3}Z`;
  const c = p.clip(`M${cx - w * 1.1},${cy} C${cx - w * 1.1},${cy - h * 1.15} ${cx + w * 1.1},${cy - h * 1.15} ${cx + w * 1.1},${cy}Z`);
  void white;
  p.add(`<g clip-path="${c}"><path d="M${cx - w * 1.3},${y1} L${cx + w * 1.3},${y2} L${cx + w * 1.3},${cy - h * 1.6} L${cx - w * 1.3},${cy - h * 1.6}Z" fill="${color}"/></g>`);
  p.add(`<path d="M${cx - w * 1.25},${y1 - 2} L${cx + w * 1.25},${y2 - 2}" stroke="${OL}" stroke-width="5.5" stroke-linecap="round"/>`);
}

function maw(p: Pic, x: number, y: number, w: number, h: number, n: number) {
  p.shape(`M${x - w / 2},${y} C${x - w / 3},${y + h * 1.7} ${x + w / 3},${y + h * 1.7} ${x + w / 2},${y} C${x + w / 4},${y + h * 0.5} ${x - w / 4},${y + h * 0.5} ${x - w / 2},${y}Z`, p.lin(['#5a0a24', '#1a0008']), { ol: 3 });
  for (let i = 0; i < n; i++) {
    const tx = x - w / 2 + (w / n) * (i + 0.5);
    const top = y + h * 0.28 + Math.abs(i - (n - 1) / 2) * -1;
    p.add(`<path d="M${tx - w / n / 2.2},${top} L${tx},${top + h * 0.75} L${tx + w / n / 2.2},${top}Z" fill="#fffbe8" stroke="${OL}" stroke-width="1.2"/>`);
  }
  for (let i = 0; i < n - 1; i++) {
    const tx = x - w / 2 + (w / (n - 1)) * (i + 0.5);
    p.add(`<path d="M${tx - w / n / 2.6},${y + h * 1.25} L${tx},${y + h * 0.75} L${tx + w / n / 2.6},${y + h * 1.25}Z" fill="#fffbe8" stroke="${OL}" stroke-width="1.2"/>`);
  }
}

function aura(p: Pic, cx: number, cy: number, rx: number, ry: number) {
  p.add(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${p.rad(['#c77dff@0.45', '#9b4dff@0.15', '#9b4dff@0'], 0.5, 0.5, 0.5)}"/>`);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    p.add(`<circle class="corrupt-p" style="animation-delay:${(i * 0.31).toFixed(2)}s" cx="${(cx + Math.cos(a) * rx * 0.85).toFixed(0)}" cy="${(cy + Math.sin(a) * ry * 0.8).toFixed(0)}" r="${3 + (i % 3) * 2}" fill="#d9a6ff" opacity=".8"/>`);
  }
}

function seed(p: Pic, x: number, y: number, r: number) {
  p.add(`<g filter="${p.glow(4)}"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.3}" fill="#b36bff"/><ellipse cx="${x}" cy="${y + r * 0.2}" rx="${r * 0.55}" ry="${r * 0.8}" fill="#f0d9ff"/></g>`);
  p.add(`<path d="M${x},${y - r * 1.3} C${x - r * 0.6},${y - r * 2} ${x - r * 1.4},${y - r * 1.8} ${x - r * 1.6},${y - r * 2.4}" stroke="#7a3acc" stroke-width="2.5" fill="none"/>`);
}

// ------------------------------- SLIME ---------------------------------------
export function slime2(tier: number, pal = { body: '#5fd34e', dark: '#2a8a2a', light: '#d8ffc8' }): string {
  const p = new Pic();
  const s = [0.78, 0.94, 1.1][tier];
  p.add(`<ellipse cx="110" cy="192" rx="${88 * s}" ry="${10 * s}" fill="rgba(0,0,0,.3)"/>`);
  p.add(`<g transform="translate(110 192) scale(${s}) translate(-110 -192)">`);
  if (tier === 2) aura(p, 110, 120, 120, 100);
  const body = tier === 2 ? mix(pal.body, -0.18) : pal.body;
  const dark = tier === 2 ? mix(pal.dark, -0.3) : pal.dark;
  // crown spikes (tier 2) / horns (tier 1)
  if (tier === 2) {
    for (let i = 0; i < 7; i++) {
      const x = 62 + i * 16, h = 40 + (i % 2) * 22 - Math.abs(i - 3) * 6;
      p.shape(`M${x - 9},86 L${x},${84 - h} L${x + 9},86Z`, p.lin(['#e0b3ff', '#7a3acc', '#2a0f4a']), { ol: 2.6 });
    }
  }
  if (tier >= 1) {
    p.shape('M76,84 C66,64 62,50 64,36 C76,48 86,62 92,78Z', p.lin([mix(dark, 0.2), mix(dark, -0.3)]), { ol: 2.8 });
    p.shape('M144,80 C154,62 158,48 156,34 C144,46 134,60 128,76Z', p.lin([mix(dark, 0.2), mix(dark, -0.3)]), { ol: 2.8 });
  }
  const B = 'M24,186 C6,148 22,96 68,74 C94,60 128,58 152,72 C198,96 216,148 196,186 C150,199 70,199 24,186Z';
  p.shape(B, p.rad([pal.light, body, dark], 0.32, 0.25, 0.95), {
    shadeD: 'M14,160 C40,190 150,196 206,160 L206,200 L14,200Z', shade: `rgba(0,40,0,.25)`,
  });
  // inner bubbles + core
  p.add(`<circle cx="150" cy="150" r="9" fill="#fff" opacity=".22"/><circle cx="166" cy="128" r="5" fill="#fff" opacity=".2"/><circle cx="60" cy="160" r="6" fill="#fff" opacity=".18"/>`);
  if (tier === 2) seed(p, 150, 158, 10);
  // rim light + specular
  p.line('M196,120 C206,140 206,162 198,182', 'rgba(255,255,255,.55)', 4);
  p.add(`<ellipse cx="66" cy="104" rx="22" ry="12" fill="#fff" opacity=".7" transform="rotate(-32 66 104)"/><circle cx="50" cy="130" r="6" fill="#fff" opacity=".65"/><circle cx="96" cy="80" r="4" fill="#fff" opacity=".6"/>`);
  if (tier >= 1) {
    for (const [x, h] of [[46, 16], [150, 22], [112, 12]]) p.shape(`M${x - 7},186 C${x - 7},${186 + h} ${x + 7},${186 + h} ${x + 7},186Z`, body, { ol: 2.4 });
  }
  // face
  if (tier === 2) {
    evilEye(p, 80, 128, 15, 0.25); evilEye(p, 132, 128, 15, -0.25);
    maw(p, 106, 152, 70, 16, 7);
  } else {
    eye(p, 80, 130, 15, 18, '#2a2a3a', { lash: 4.5 });
    eye(p, 130, 130, 15, 18, '#2a2a3a', { lash: 4.5 });
    if (tier === 1) { angryLid(p, 80, 130, 15, 18, body, 1); angryLid(p, 130, 130, 15, 18, body, -1); }
    if (tier === 0) {
      p.shape('M94,156 C100,166 112,166 118,156 C110,160 102,160 94,156Z', '#7a2030', { ol: 2.6 });
      p.add(`<ellipse cx="58" cy="152" rx="10" ry="6" fill="#ff6f8f" opacity=".45"/><ellipse cx="152" cy="152" rx="10" ry="6" fill="#ff6f8f" opacity=".45"/>`);
    } else {
      p.line('M86,162 C100,154 114,154 128,162', OL, 4);
      p.add(`<path d="M92,159 l4,10 l5,-11 M114,158 l5,11 l4,-10" fill="#fff" stroke="${OL}" stroke-width="1.5"/>`);
    }
  }
  p.add('</g>');
  return p.svg('0 0 220 210', 'mon2');
}

// ------------------------------- ARBUSTO -------------------------------------
export function arbusto2(tier: number): string {
  const p = new Pic();
  const s = [0.78, 0.94, 1.1][tier];
  const g = tier === 2 ? ['#6aa84a', '#2f6b2b', '#153a18'] : tier === 1 ? ['#9be07f', '#3f9b3a', '#1f5a22'] : ['#c4f2a0', '#56bf4c', '#2a7a2a'];
  const wood = '#7a4a24';
  p.add(`<ellipse cx="110" cy="192" rx="${90 * s}" ry="${10 * s}" fill="rgba(0,0,0,.3)"/>`);
  p.add(`<g transform="translate(110 192) scale(${s}) translate(-110 -192)">`);
  if (tier === 2) aura(p, 110, 120, 130, 100);
  const branch = (d: string, w: number) => p.add(`<path d="${d}" stroke="${OL}" stroke-width="${w + 5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${wood}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#b07a46" stroke-width="${w * 0.3}" fill="none" stroke-linecap="round" transform="translate(-1 -1)"/>`);
  const thorn = (x: number, y: number, a: number) => p.add(`<path d="M${x},${y} l${Math.cos(a - 0.4) * 8},${Math.sin(a - 0.4) * 8} L${x + Math.cos(a) * 16},${y + Math.sin(a) * 16} l${-Math.cos(a + 0.4) * 8 + Math.cos(a - 0.4) * 0},0Z" fill="#e8d8a8" stroke="${OL}" stroke-width="2"/>`);
  if (tier >= 1) {
    branch('M52,122 L22,96 M36,110 L22,124', 7);
    branch('M168,118 L200,90 M186,104 L202,114', 7);
    branch('M110,78 L108,40 M109,56 L92,44', 7);
    thorn(22, 96, -2.4); thorn(200, 90, -0.7); thorn(108, 40, -1.6);
  }
  if (tier === 2) {
    branch('M62,92 L42,50 L24,40 M50,66 L66,46', 8);
    branch('M156,92 L180,50 L198,44 M172,64 L160,46', 8);
    branch('M44,172 L8,182 M176,174 L212,186', 8);
    thorn(24, 40, -2.6); thorn(198, 44, -0.4); thorn(8, 182, 3); thorn(212, 186, 0.2); thorn(66, 46, -1.2);
    p.add(`<path d="M70,186 C60,196 46,196 36,192 M110,190 C112,200 104,206 96,206 M150,186 C160,196 176,196 186,190" stroke="#4a2e14" stroke-width="8" fill="none" stroke-linecap="round"/>`);
  }
  const blobs: [number, number, number][] = [[66, 150, 38], [154, 150, 38], [110, 126, 48], [110, 168, 36], [80, 112, 28], [140, 112, 28]];
  for (const [x, y, r] of blobs) p.add(`<circle cx="${x}" cy="${y}" r="${r + 3.2}" fill="${OL}"/>`);
  for (const [x, y, r] of blobs) p.add(`<circle cx="${x}" cy="${y}" r="${r}" fill="${p.rad([g[0], g[1], g[2]], 0.35, 0.3, 0.9)}"/>`);
  // leaf texture
  for (let i = 0; i < 26; i++) {
    const [bx, by, br] = blobs[i % blobs.length];
    const a = i * 2.39, rr = br * (0.35 + ((i * 37) % 50) / 100);
    const x = bx + Math.cos(a) * rr, y = by + Math.sin(a) * rr;
    p.add(`<path d="M${x.toFixed(1)},${y.toFixed(1)} q6,-8 13,-2 q-6,8 -13,2z" fill="${i % 3 ? g[2] : g[0]}" opacity="${i % 3 ? 0.45 : 0.6}" transform="rotate(${(a * 57) % 360} ${x.toFixed(1)} ${y.toFixed(1)})"/>`);
  }
  if (tier === 0) {
    p.shape('M104,82 C100,66 112,56 124,60 C122,72 114,80 104,82Z', g[0], { ol: 2.4 });
    p.shape('M110,82 C104,70 90,66 82,72 C88,82 100,86 110,82Z', g[1], { ol: 2.4 });
    for (const [x, y] of [[60, 132], [150, 168], [126, 104]]) p.add(`<circle cx="${x}" cy="${y}" r="5" fill="#ff6f8f" stroke="${OL}" stroke-width="1.5"/>`);
  }
  if (tier === 2) seed(p, 64, 170, 9);
  if (tier === 2) {
    evilEye(p, 88, 128, 14, 0.25); evilEye(p, 134, 128, 14, -0.25);
    maw(p, 111, 150, 70, 16, 7);
  } else {
    eye(p, 88, 130, 13, 16, '#2a2a3a', { lash: 4.2 });
    eye(p, 134, 130, 13, 16, '#2a2a3a', { lash: 4.2 });
    if (tier === 1) { angryLid(p, 88, 130, 13, 16, g[1], 1); angryLid(p, 134, 130, 13, 16, g[1], -1); p.line('M96,164 C108,156 118,156 128,164', OL, 4.2); }
    else {
      p.line('M102,158 C108,166 118,166 122,158', OL, 3.6);
      p.add(`<ellipse cx="70" cy="152" rx="10" ry="6" fill="#ff6f8f" opacity=".45"/><ellipse cx="152" cy="152" rx="10" ry="6" fill="#ff6f8f" opacity=".45"/>`);
    }
  }
  p.add('</g>');
  return p.svg('0 0 220 210', 'mon2');
}
