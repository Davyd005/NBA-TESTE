// Sons e músicas sintetizados na hora (Web Audio): nenhum arquivo de áudio, o jogo continua num HTML só.
// Efeitos passam por um eco/reverb leve para soarem "no ambiente". Tecla M liga/desliga o som.

let ctx: AudioContext | null = null;
let master: GainNode, sfxBus: GainNode, musicBus: GainNode, verbSend: GainNode;
let noiseBuf: AudioBuffer;
let muted = (() => { try { return localStorage.getItem('ff-mute') === '1'; } catch { return false; } })();

function setup() {
  if (ctx) return;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = muted ? 0 : 0.8;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14; comp.ratio.value = 4;
  master.connect(comp).connect(ctx.destination);
  sfxBus = ctx.createGain(); sfxBus.gain.value = 0.9; sfxBus.connect(master);
  musicBus = ctx.createGain(); musicBus.gain.value = 0.32; musicBus.connect(master);
  // reverb: resposta de impulso feita de ruído que decai
  const len = ctx.sampleRate * 1.6;
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  const verb = ctx.createConvolver(); verb.buffer = ir;
  verbSend = ctx.createGain(); verbSend.gain.value = 0.22;
  verbSend.connect(verb).connect(master);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const nd = noiseBuf.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
}

/** O navegador só libera áudio depois de um clique/tecla. */
export function initAudio() {
  const go = () => { setup(); if (ctx?.state === 'suspended') ctx.resume(); };
  window.addEventListener('pointerdown', go);
  window.addEventListener('touchend', go); // iPhone só libera o áudio no fim do toque
  window.addEventListener('keydown', go);
}
export function toggleMute(): boolean {
  muted = !muted;
  try { localStorage.setItem('ff-mute', muted ? '1' : '0'); } catch { /* sem armazenamento */ }
  if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.8, ctx.currentTime, 0.05);
  return muted;
}
export const isMuted = () => muted;

// ---------- blocos básicos ----------
interface ToneO { type?: OscillatorType; vol?: number; a?: number; d?: number; to?: number; delay?: number; bus?: AudioNode; verb?: number; detune?: number; lp?: number }
function tone(freq: number, dur: number, o: ToneO = {}) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + (o.delay ?? 0);
  const osc = ctx.createOscillator();
  osc.type = o.type ?? 'sine';
  osc.frequency.setValueAtTime(freq, t);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t + dur);
  if (o.detune) osc.detune.value = o.detune;
  const g = ctx.createGain();
  const v = o.vol ?? 0.3, a = o.a ?? 0.005;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let node: AudioNode = osc;
  if (o.lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; node.connect(f); node = f; }
  node.connect(g);
  g.connect(o.bus ?? sfxBus);
  if (o.verb !== 0) { const s = ctx.createGain(); s.gain.value = o.verb ?? 0.5; g.connect(s).connect(verbSend); }
  osc.start(t); osc.stop(t + dur + 0.05);
}
interface NoiseO { vol?: number; type?: BiquadFilterType; f?: number; to?: number; q?: number; a?: number; delay?: number; verb?: number; bus?: AudioNode }
function noise(dur: number, o: NoiseO = {}) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + (o.delay ?? 0);
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const f = ctx.createBiquadFilter();
  f.type = o.type ?? 'lowpass';
  f.frequency.setValueAtTime(o.f ?? 1200, t);
  if (o.to) f.frequency.exponentialRampToValueAtTime(Math.max(30, o.to), t + dur);
  f.Q.value = o.q ?? 0.8;
  const g = ctx.createGain();
  const v = o.vol ?? 0.3, a = o.a ?? 0.004;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(o.bus ?? sfxBus);
  if (o.verb !== 0) { const s = ctx.createGain(); s.gain.value = o.verb ?? 0.5; g.connect(s).connect(verbSend); }
  src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.05);
}
const R = (a: number, b: number) => a + Math.random() * (b - a);

// ---------- efeitos ----------
export const sfx = {
  click() { tone(880, 0.06, { type: 'triangle', vol: 0.12, verb: 0 }); },
  select() { tone(660, 0.07, { type: 'triangle', vol: 0.14, verb: 0 }); tone(990, 0.09, { type: 'triangle', vol: 0.12, delay: 0.05, verb: 0 }); },
  back() { tone(520, 0.08, { type: 'triangle', vol: 0.12, to: 380, verb: 0 }); },
  error() { tone(180, 0.16, { type: 'square', vol: 0.08, lp: 900 }); tone(140, 0.2, { type: 'square', vol: 0.08, lp: 900, delay: 0.09 }); },
  whoosh(d = 0.25, v = 0.22) { noise(d, { type: 'bandpass', f: 500, to: 2600, q: 1.2, vol: v, a: d * 0.5, verb: 0.2 }); },
  bow() { tone(260, 0.16, { type: 'triangle', to: 120, vol: 0.22 }); noise(0.12, { type: 'highpass', f: 3000, vol: 0.1 }); sfx.whoosh(0.22, 0.15); },
  arrowHit() { noise(0.09, { type: 'lowpass', f: 1800, to: 300, vol: 0.45 }); tone(180, 0.12, { to: 60, vol: 0.35 }); },
  gun() { noise(0.18, { type: 'bandpass', f: 1600, to: 300, q: 0.7, vol: 0.9, verb: 1.2 }); tone(90, 0.22, { to: 40, vol: 0.6 }); noise(0.5, { type: 'lowpass', f: 600, to: 120, vol: 0.12, delay: 0.08, verb: 1 }); },
  sling() { tone(420, 0.08, { type: 'triangle', to: 900, vol: 0.12 }); sfx.whoosh(0.18, 0.14); },
  rockHit() { noise(0.12, { type: 'lowpass', f: 1400, to: 200, vol: 0.5 }); tone(140, 0.1, { to: 70, vol: 0.3 }); },
  slash() { noise(0.18, { type: 'bandpass', f: 1800, to: 6500, q: 2, vol: 0.4, a: 0.05 }); },
  metal() { tone(1250, 0.35, { type: 'triangle', vol: 0.12 }); tone(1870, 0.3, { type: 'sine', vol: 0.08 }); },
  heavy() { tone(70, 0.3, { to: 35, vol: 0.8 }); noise(0.25, { type: 'lowpass', f: 700, to: 100, vol: 0.55 }); },
  punch() { tone(120, 0.13, { to: 48, vol: 0.7 }); noise(0.07, { type: 'lowpass', f: 2200, to: 400, vol: 0.4 }); },
  bonk() { tone(380, 0.12, { type: 'triangle', to: 200, vol: 0.3 }); noise(0.06, { type: 'lowpass', f: 2600, vol: 0.3 }); },
  bite() { noise(0.1, { type: 'highpass', f: 1500, vol: 0.35 }); tone(200, 0.1, { to: 90, vol: 0.4 }); },
  hit(crit = false) { crit ? (sfx.heavy(), sfx.metal()) : sfx.punch(); },
  miss() { sfx.whoosh(0.3, 0.2); },
  fire(big = false) {
    noise(big ? 1.1 : 0.6, { type: 'lowpass', f: 300, to: 2400, q: 0.6, vol: big ? 0.7 : 0.45, a: 0.08, verb: 0.6 });
    for (let i = 0; i < (big ? 10 : 5); i++) noise(0.03, { type: 'highpass', f: 2500, vol: R(0.08, 0.2), delay: R(0.05, big ? 0.9 : 0.5) });
  },
  explosion(big = false) {
    noise(big ? 1.6 : 0.9, { type: 'lowpass', f: 1600, to: 60, vol: big ? 1 : 0.75, verb: 1 });
    tone(55, big ? 1.1 : 0.6, { to: 28, vol: big ? 0.9 : 0.6 });
  },
  ice() {
    for (let i = 0; i < 6; i++) tone(R(1800, 4200), R(0.25, 0.6), { vol: 0.06, delay: i * 0.035, verb: 1 });
    noise(0.5, { type: 'highpass', f: 5000, vol: 0.1, a: 0.1 });
  },
  shatter() { for (let i = 0; i < 9; i++) { noise(0.04, { type: 'highpass', f: R(3000, 7000), vol: 0.25, delay: i * 0.02 }); tone(R(2500, 5000), 0.2, { vol: 0.05, delay: i * 0.02 }); } },
  thunder(big = false) {
    noise(0.08, { type: 'highpass', f: 2000, vol: 1 });
    noise(big ? 2.2 : 1.4, { type: 'lowpass', f: 380, to: 60, vol: big ? 1 : 0.8, a: 0.04, delay: 0.04, verb: 1.2 });
    tone(45, 0.9, { to: 30, vol: 0.5, delay: 0.03 });
  },
  zap() { for (let i = 0; i < 3; i++) tone(R(300, 900), 0.08, { type: 'sawtooth', to: R(1500, 2500), vol: 0.1, delay: i * 0.06, lp: 4000 }); },
  nature() { noise(0.5, { type: 'bandpass', f: 3200, q: 1.5, vol: 0.2, a: 0.1 }); tone(160, 0.15, { type: 'triangle', to: 90, vol: 0.25, delay: 0.1 }); },
  poison() { for (let i = 0; i < 6; i++) tone(R(300, 600), 0.09, { to: R(900, 1400), vol: 0.08, delay: i * 0.07 }); },
  shadow() {
    tone(70, 1.0, { type: 'sawtooth', vol: 0.18, a: 0.3, lp: 500, detune: -12 });
    tone(73, 1.0, { type: 'sawtooth', vol: 0.18, a: 0.3, lp: 500 });
    noise(0.9, { type: 'bandpass', f: 400, to: 1400, q: 3, vol: 0.18, a: 0.4, verb: 1 });
  },
  light() { [1046, 1318, 1568, 2093].forEach((f, i) => tone(f, 0.9, { type: 'sine', vol: 0.09, delay: i * 0.06, verb: 1.2 })); },
  heal() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.7, { type: 'triangle', vol: 0.08, delay: i * 0.07, verb: 1.2 })); },
  buff() { tone(300, 0.5, { type: 'triangle', to: 900, vol: 0.12, a: 0.2 }); [784, 988, 1175].forEach((f, i) => tone(f, 0.4, { vol: 0.07, delay: 0.25 + i * 0.05 })); },
  debuff() { tone(600, 0.5, { type: 'triangle', to: 160, vol: 0.14 }); },
  shout() { noise(0.5, { type: 'bandpass', f: 500, q: 4, vol: 0.4, a: 0.05, verb: 1 }); tone(140, 0.5, { type: 'sawtooth', vol: 0.12, lp: 900 }); },
  sleep() { tone(330, 0.6, { vol: 0.08, a: 0.2 }); tone(247, 0.8, { vol: 0.08, a: 0.2, delay: 0.3 }); },
  stun() { for (let i = 0; i < 4; i++) tone(2200 + i * 200, 0.07, { to: 2800, vol: 0.06, delay: i * 0.09 }); },
  charge() { tone(200, 0.8, { type: 'sawtooth', to: 1600, vol: 0.1, a: 0.6, lp: 3000 }); noise(0.8, { type: 'bandpass', f: 400, to: 4000, q: 4, vol: 0.12, a: 0.6 }); },
  beam() { tone(180, 0.9, { type: 'sawtooth', vol: 0.25, lp: 1800 }); noise(0.9, { type: 'lowpass', f: 3000, to: 400, vol: 0.5 }); },
  heartbeat() { tone(60, 0.15, { vol: 0.8 }); tone(55, 0.15, { vol: 0.6, delay: 0.18 }); },
  ko() { tone(400, 0.5, { type: 'triangle', to: 90, vol: 0.18 }); noise(0.25, { type: 'lowpass', f: 600, vol: 0.3, delay: 0.3 }); },
  poof() { noise(0.4, { type: 'lowpass', f: 2400, to: 200, vol: 0.4, a: 0.02 }); tone(700, 0.35, { to: 150, vol: 0.12 }); },
  levelUp() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, { type: 'square', vol: 0.06, delay: i * 0.09, lp: 3000 })); tone(1318, 0.6, { type: 'square', vol: 0.06, delay: 0.36, lp: 3000 }); },
  learn() { [784, 1046, 1318, 1568, 2093].forEach((f, i) => tone(f, 0.6, { vol: 0.09, delay: i * 0.05, verb: 1.4 })); noise(0.6, { type: 'highpass', f: 6000, vol: 0.08, a: 0.2 }); },
  evolve() {
    tone(110, 1.4, { type: 'sawtooth', to: 440, vol: 0.12, a: 1.0, lp: 2000 });
    [523, 659, 784, 1046, 1318, 1568, 2093].forEach((f, i) => tone(f, 1.0, { vol: 0.08, delay: 1.0 + i * 0.05, verb: 1.5 }));
    sfx.explosion(false);
  },
  coin() { tone(988, 0.08, { type: 'square', vol: 0.06, lp: 4000 }); tone(1318, 0.25, { type: 'square', vol: 0.06, delay: 0.07, lp: 4000 }); },
  chest() { noise(0.3, { type: 'bandpass', f: 600, q: 6, vol: 0.2 }); sfx.light(); },
  encounter() { sfx.whoosh(0.5, 0.4); [220, 207, 196].forEach((f, i) => tone(f, 0.22, { type: 'sawtooth', vol: 0.1, delay: 0.2 + i * 0.12, lp: 1800 })); },
  victory() { [523, 523, 523, 659, 784, 698, 784].forEach((f, i) => tone(f, i === 6 ? 0.9 : 0.16, { type: 'square', vol: 0.07, delay: [0, .14, .28, .42, .7, .84, 1][i], lp: 3200 })); },
  defeat() { [392, 370, 349, 330].forEach((f, i) => tone(f, 0.5, { type: 'triangle', vol: 0.12, delay: i * 0.35 })); },
  step() { noise(0.05, { type: 'lowpass', f: 700, vol: 0.05, verb: 0 }); },
};

/** Som do impacto conforme o elemento. */
export function elementSound(el: string, big = false) {
  switch (el) {
    case 'fogo': sfx.fire(big); if (big) sfx.explosion(); break;
    case 'gelo': sfx.ice(); if (big) sfx.shatter(); break;
    case 'raio': sfx.thunder(big); break;
    case 'natureza': sfx.nature(); break;
    case 'sombra': sfx.shadow(); break;
    case 'luz': sfx.light(); if (big) sfx.explosion(); break;
    default: big ? sfx.heavy() : sfx.punch();
  }
}

// ---------- música ----------
type Song = 'field' | 'battle' | 'boss' | null;
let song: Song = null, timer = 0, step = 0, nextT = 0;
const N = (n: number) => 440 * Math.pow(2, (n - 69) / 12); // número MIDI → Hz

function kick(t: number) { if (!ctx) return; const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.15); g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22); o.connect(g).connect(musicBus); o.start(t); o.stop(t + 0.25); }
function hat(t: number, v = 0.12) { if (!ctx) return; const s = ctx.createBufferSource(); s.buffer = noiseBuf; const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000; const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05); s.connect(f).connect(g).connect(musicBus); s.start(t, Math.random()); s.stop(t + 0.06); }
function snare(t: number) { if (!ctx) return; const s = ctx.createBufferSource(); s.buffer = noiseBuf; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; const g = ctx.createGain(); g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16); s.connect(f).connect(g).connect(musicBus); s.start(t, Math.random()); s.stop(t + 0.18); const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = 190; og.gain.setValueAtTime(0.2, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.08); o.connect(og).connect(musicBus); o.start(t); o.stop(t + 0.1); }
function note(t: number, f: number, d: number, type: OscillatorType, v: number, lp = 2500) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
  o.type = type; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = lp;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(fl).connect(g).connect(musicBus);
  const s = ctx.createGain(); s.gain.value = 0.4; g.connect(s).connect(verbSend);
  o.start(t); o.stop(t + d + 0.05);
}

const SONGS = {
  // batalha: lá menor, 140 bpm, Am–F–C–G
  battle: { bpm: 140, chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], bass: [45, 41, 48, 43], drums: true, lead: [69, 72, 76, 74, 72, 69, 67, 69, 65, 69, 72, 69, 67, 71, 74, 71] },
  // chefe: ré menor, 126 bpm, Dm–Bb–Gm–A
  boss: { bpm: 126, chords: [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]], bass: [38, 34, 43, 33], drums: true, lead: [74, 77, 81, 77, 74, 70, 74, 77, 79, 77, 74, 70, 73, 76, 73, 69] },
  // exploração: dó maior calmo, 92 bpm, C–Am–F–G
  field: { bpm: 92, chords: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], bass: [48, 45, 41, 43], drums: false, lead: [72, 0, 76, 79, 0, 76, 74, 0, 72, 0, 69, 72, 0, 74, 71, 0] },
};

function tick() {
  if (!ctx || !song) return;
  const S = SONGS[song];
  const spb = 60 / S.bpm / 2; // colcheias
  while (nextT < ctx.currentTime + 0.25) {
    const bar = Math.floor(step / 8) % 4, s8 = step % 8;
    if (!muted) {
      const t = nextT;
      if (S.drums) {
        if (s8 === 0 || s8 === 3 || s8 === 5) kick(t);
        if (s8 === 2 || s8 === 6) snare(t);
        hat(t, s8 % 2 ? 0.06 : 0.1);
      }
      note(t, N(S.bass[bar]), spb * (S.drums ? 0.9 : 3.6), S.drums ? 'sawtooth' : 'triangle', S.drums ? 0.16 : 0.12, S.drums ? 700 : 500);
      if (!S.drums && s8 === 0) S.chords[bar].forEach((n) => note(t, N(n), spb * 8, 'sine', 0.05, 1500));
      if (S.drums && s8 % 2 === 0) note(t, N(S.chords[bar][(s8 / 2) % 3] + 12), spb * 1.6, 'square', 0.035, 2200);
      const ln = S.lead[(step % 16)];
      if (ln && (step % 32) >= 16) note(t, N(ln), spb * (S.drums ? 1.8 : 2.6), S.drums ? 'triangle' : 'sine', S.drums ? 0.07 : 0.06, 3000);
      if (song === 'field' && Math.random() < 0.02) { [2800, 3300, 2600].forEach((f, i) => tone(f * R(0.9, 1.1), 0.08, { to: f * 1.3, vol: 0.03, delay: i * 0.09, verb: 1 })); }
    }
    step++;
    nextT += spb;
  }
}

export function playMusic(s: Song) {
  setup();
  if (s === song) return;
  song = s;
  clearInterval(timer);
  if (!s || !ctx) return;
  step = 0;
  nextT = ctx.currentTime + 0.1;
  timer = window.setInterval(tick, 60);
}
