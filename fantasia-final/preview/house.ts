import { neymur3, letron3, byle3 } from '../src/art2/heroes3';
import { houseInterior, worldMap } from '../src/art2/interior';

const at = (svg: string, fx: number, fy: number, w: number, h: number, frac: number) => `<div style="position:absolute;left:${fx - w / 2}px;top:${fy - h * frac}px;width:${w}px;height:${h}px">${svg}</div>`;
const hero = (svg: string, fx: number, fy: number, h: number, vbw: number, vbh: number, frac: number) => at(svg, fx, fy, h * vbw / vbh, h, frac);
const N = neymur3(), L = letron3(), B = byle3();
const party = hero(L, 1060, 872, 330, 330, 560, 0.968) + hero(B, 1190, 866, 306, 290, 570, 0.968) + hero(N, 1320, 870, 296, 290, 500, 0.964);
const keys = (k: string[]) => `<div class="keys">${k.map((s) => `<span><i>${s.split(' ')[0]}</i> ${s.split(' ').slice(1).join(' ')}</span>`).join('')}</div>`;
const tag = (label: string) => `<div class="model">${label}</div>`;
const reform = (lvl: number, name: string, next: string) => `<div class="quests" style="top:20px;width:330px"><div class="qh">🔨 Reforma da Casa</div><div class="q main">Nível <b>${lvl}/6</b> · ${name}</div><div class="lv"><div style="width:${lvl / 6 * 100}%"></div></div><div class="q">${next}</div></div>`;

const H1 = `<div id="H1" class="sheet">${houseInterior(1)}${party}
<div class="area"><div class="an">Casa Velha</div><div class="as">Interior · visão de lado</div></div>
${reform(1, 'Casa Vazia', 'Próximo: <b>Baú</b> · 5 tábuas, 3 pregos, 100 🪙')}
<div class="prompt" style="left:200px;top:470px"><span class="key">E</span> Dormir e salvar</div>
<div class="hint" style="left:780px;top:560px">🗺️ Mapa-mundi</div><div class="hint" style="left:1306px;top:136px">🧥 Equipamentos</div><div class="hint" style="left:470px;top:330px">🔒 Sótão (nível 6)</div>
${keys(['WASD andar', 'E interagir', 'M mapa-mundi', 'Esc sair'])}${tag('CASA NÍVEL 1 · como vocês acordam')}</div>`;

const H6 = `<div id="H6" class="sheet">${houseInterior(6)}${party}
<div class="area"><div class="an">Casa Reformada</div><div class="as">Interior · visão de lado</div></div>
${reform(6, 'Casa Reformada', '✨ Tudo desbloqueado nesta região!')}
<div class="prompt" style="left:200px;top:470px"><span class="key">E</span> Dormir e salvar</div>
<div class="hint" style="left:560px;top:650px">📦 Baú</div><div class="hint" style="left:850px;top:96px">📖 Bestiário</div><div class="hint" style="left:290px;top:690px">🔨 Forja</div><div class="hint" style="left:150px;top:280px">🏆 Troféus</div><div class="hint" style="left:640px;top:730px">🐾 Mascotes</div>
${keys(['WASD andar', 'E interagir', 'M mapa-mundi', 'Esc sair'])}${tag('CASA NÍVEL 6 · depois de todas as reformas')}</div>`;

const M = `<div id="M" class="sheet">${worldMap()}
<div class="legend"><div class="qh">Legenda</div><div>🟢 Área concluída</div><div>🟡 Área liberada</div><div>🔴 Chefe</div><div>🔵 Casa · 🩵 Vila</div><div>⚪ Bloqueada (névoa)</div><div>📍 Vocês estão aqui</div></div>
<div class="info"><div class="qh">🌲 Bosque Profundo</div><div class="q">Nível recomendado <b>7–11</b></div><div class="q">As árvores cochicham. A corrupção roxa é mais forte aqui.</div><div class="q">Tesouros: <b>2/5</b> · Bestiário: <b>3/6</b></div><div class="go">Viajar (Enter)</div></div>
${keys(['Clique escolher região', 'Enter viajar', 'H casa', 'Esc fechar'])}</div>`;
document.body.innerHTML = H1 + H6 + M;
