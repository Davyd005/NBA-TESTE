import { neymurArqueiro, letronEspartano, byleMaga } from '../src/art2/heroes2';
document.body.innerHTML = `<div style="display:flex;gap:10px;background:linear-gradient(#8fd3ff,#d9f3ff);padding:20px">
<div style="width:420px;height:600px">${neymurArqueiro()}</div><div style="width:420px;height:600px">${letronEspartano()}</div><div style="width:420px;height:600px">${byleMaga()}</div></div>`;
