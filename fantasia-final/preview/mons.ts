import { lobo3, cogumelo3, morcego3, vespa3, florCarnivora3, golem3, carvalho3 } from '../src/art2/monsters3b';
document.body.style.margin='0';
const F = "Lilita,'Arial Black',sans-serif";
const cell=(n:string,s:string)=>`<div style="width:420px;height:400px;position:relative"><div style="position:absolute;inset:0 0 40px 0">${s}</div><div style="position:absolute;left:0;right:0;bottom:6px;text-align:center;font:26px ${F};color:#ffe9a8;text-shadow:0 2px 0 #1c1424">${n}</div></div>`;
const bg='background:radial-gradient(circle at 50% 40%,#5a8a4a,#22401e)';
document.body.innerHTML = `<div id="a" style="width:1300px;padding:20px 10px;${bg}"><div style="font:40px ${F};color:#ffe9a8;text-shadow:0 3px 0 #1c1424;text-align:center">Novos monstros</div><div style="display:flex;flex-wrap:wrap;justify-content:center">${[
 ['Lobo Sombrio',lobo3()],['Cogumelo Venenoso',cogumelo3()],['Morcego Vampiro',morcego3()],
 ['Vespa Ferrão-Tóxico',vespa3()],['Flor Carnívora',florCarnivora3()],['Golem de Pedra',golem3()]].map(([n,s])=>cell(n,s)).join('')}</div></div>
<div id="b" style="width:1300px;height:820px;position:relative;background:radial-gradient(circle at 50% 45%,#4a3a6a,#140e22)"><div style="font:44px ${F};color:#ff9af0;text-shadow:0 3px 0 #1c1424;text-align:center;padding-top:16px">CHEFE · Carvalho Ancião Corrompido</div><div style="position:absolute;left:210px;top:80px;width:880px;height:720px">${carvalho3()}</div></div>`;
