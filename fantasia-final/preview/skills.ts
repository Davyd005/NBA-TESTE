// Quadro de habilidades por classe (nível em que cada uma é aprendida), no visual do jogo.
import { CLASSES, HEROES } from '../src/data/classes';
import { skill } from '../src/data/skills';
import { ClassId, ELEMENT_INFO, HeroId } from '../src/data/types';
import { CSS } from '../src/play/styles';
import { portraitSVG } from '../src/play/sprites';

const st = document.createElement('style');
st.textContent = CSS + `
body{overflow:auto;background:#141a33}
.page{width:1600px;padding:26px 30px;background:radial-gradient(circle at 50% 0%,#3a4a8a,#141a33 70%);color:#fff}
.pt{font-family:Lilita;font-size:50px;color:#ffe08a;text-shadow:0 4px 0 #7a4a10;text-align:center}
.ps{text-align:center;font-weight:900;color:#cfe2ff;font-size:19px;margin-bottom:18px}
.crow{display:flex;gap:14px;align-items:stretch;margin-bottom:18px;padding:12px;border-radius:18px;background:rgba(20,14,36,.6);border:3px solid #4a3e6a}
.cinfo{width:190px;flex:none;text-align:center}
.cinfo .ph{width:120px;height:120px;margin:0 auto}
.cname{font-family:Lilita;font-size:30px;color:#ffe08a;margin-top:6px}
.crole{font-size:14px;font-weight:900;color:#cfd6ff}
.skl{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;flex:1}
.sc{border-radius:14px;padding:8px 9px;background:linear-gradient(#3a2e5a,#241c3a);border:3px solid #1c1424;position:relative;display:flex;flex-direction:column}
.sc.basic{border-color:#c9a24a}
.sc .lvb{position:absolute;top:-2px;right:-2px;font-family:Lilita;font-size:17px;background:linear-gradient(#ffd86a,#e09a2a);color:#3a1a00;border-radius:0 12px 0 10px;padding:1px 9px}
.sc .ic{font-size:34px;line-height:1}
.sc .nm{font-family:Lilita;font-size:19px;line-height:1.1;margin-top:4px}
.sc .ds{font-size:12.5px;font-weight:800;color:#cfd6ff;margin-top:4px;flex:1}
.sc .ft{display:flex;justify-content:space-between;font-family:Lilita;font-size:15px;margin-top:6px}
.sc .mp{color:#7ad0ff}.sc .el{color:#ffe08a}
.legend{display:flex;gap:26px;justify-content:center;font-weight:900;color:#dfe6ff;font-size:16px;margin-top:4px}
.legend b{color:#ffe08a}
`;
document.head.appendChild(st);

const hero = (new URLSearchParams(location.search).get('h') ?? 'neymur') as HeroId;
const H = HEROES[hero];
const row = (cid: ClassId) => {
  const c = CLASSES[cid];
  return `<div class="crow"><div class="cinfo"><div class="ph">${portraitSVG(cid)}</div><div class="cname">${c.name}</div><div class="crole">${c.role}</div></div>
    <div class="skl">${c.skills.map((s) => {
      const k = skill(s.id), basic = s.id === c.basic;
      const el = k.element ? ELEMENT_INFO[k.element] : null;
      return `<div class="sc ${basic ? 'basic' : ''}"><div class="lvb">Nv ${s.lv}</div><div class="ic">${k.icon ?? '✨'}</div><div class="nm">${k.name}</div>
        <div class="ds">${k.desc}</div><div class="ft"><span class="mp">${basic ? 'Ataque básico' : k.mp ? k.mp + ' MP' : 'Grátis'}</span><span class="el">${el ? el.icon : ''}</span></div></div>`;
    }).join('')}</div></div>`;
};
document.body.innerHTML = `<div class="page"><div class="pt">Habilidades de ${H.name}</div>
  <div class="ps">Cada classe aprende novas habilidades ao subir de nível. A borda dourada marca o ataque básico (botão Atacar, não gasta mana).</div>
  ${H.classes.map(row).join('')}
  <div class="legend"><span><b>Nv 1</b> começa com 2</span><span><b>Nv 2, 4, 6</b> chegam no Capítulo 1</span><span><b>Nv 8 e 11</b> pedem mais treino ou os próximos capítulos</span></div></div>`;
