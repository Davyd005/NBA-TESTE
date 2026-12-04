import { neymur3, letron3, byle3 } from '../src/art2/heroes3';
document.body.style.margin='0';
document.body.innerHTML = `<div id="s" style="width:1500px;height:760px;display:flex;gap:10px;background:radial-gradient(circle at 50% 40%,#3a4a8a,#141a33)">${[neymur3(),letron3(),byle3()].map(s=>`<div style="width:490px;height:760px">${s}</div>`).join('')}</div>`;
