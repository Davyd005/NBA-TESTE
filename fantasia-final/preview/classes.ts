import { neymur3, letron3, byle3 } from '../src/art2/heroes3';
import { neymurSniper, neymurEstilingue, letronViking, letronLutador, byleEnfermeira, byleBruxa } from '../src/art2/heroes3b';
document.body.style.margin='0';
const rows: [string, string, [string, string][]][] = [
  ['Neymur', '#3fb04e', [['Arqueiro', neymur3()], ['Sniper', neymurSniper()], ['Estilingueiro', neymurEstilingue()]]],
  ['Letron', '#e8b848', [['Espartano', letron3()], ['Viking', letronViking()], ['Lutador', letronLutador()]]],
  ['Byle', '#c08aff', [['Maga', byle3()], ['Enfermeira', byleEnfermeira()], ['Bruxa', byleBruxa()]]],
];
const cell = (name: string, svg: string, c: string) => `<div style="width:400px;height:590px;position:relative;overflow:hidden"><div style="position:absolute;left:0;right:0;bottom:0;height:560px">${svg}</div><div style="position:absolute;left:0;right:0;bottom:6px;text-align:center;font:26px Lilita,'Arial Black',sans-serif;color:#fff;text-shadow:0 2px 0 #1c1424,0 0 8px ${c}">${name}</div></div>`;
document.body.innerHTML = rows.map(([h, c, cs], i) => `<div id="r${i}" style="width:1260px;padding:14px 20px;background:radial-gradient(circle at 50% 40%,#3a4a8a,#141a33)"><div style="font:34px Lilita,'Arial Black',sans-serif;color:${c};text-shadow:0 3px 0 #1c1424;margin-left:10px">${h}</div><div style="display:flex;gap:20px">${cs.map(([n, s]) => cell(n, s, c)).join('')}</div></div>`).join('');
