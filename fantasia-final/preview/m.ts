import { slime3, arbusto3 } from '../src/art2/monsters3';
document.body.style.margin='0';
const cell=(s:string)=>`<div style="width:480px;height:420px">${s}</div>`;
document.body.innerHTML = `<div id="s" style="width:1500px;height:860px;display:flex;flex-wrap:wrap;background:linear-gradient(#7aa860,#4a7a3a)">${[0,1,2].map(t=>cell(slime3(t))).join('')}${[0,1,2].map(t=>cell(arbusto3(t))).join('')}</div>`;
