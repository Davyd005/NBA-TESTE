export const CSS = `
*{box-sizing:border-box}
html,body{margin:0;height:100%;background:#07050c;overflow:hidden;font-family:Nunito,system-ui,sans-serif;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;overscroll-behavior:none}
html.touch body{position:fixed;inset:0}
#stage{position:absolute;left:50%;top:50%;width:1600px;height:900px;overflow:hidden;background:#000;transform-origin:50% 50%}
svg{display:block;width:100%;height:100%}
.screen{position:absolute;inset:0;overflow:hidden}
.spr{position:absolute}
.btn{font-family:Lilita,sans-serif;font-size:22px;color:#fff;padding:10px 22px;border-radius:12px;cursor:pointer;background:linear-gradient(#5a4a8a,#3a2e60);border:3px solid #1c1424;box-shadow:0 4px 0 #1c1424,inset 0 2px 0 rgba(255,255,255,.25);transition:transform .08s,filter .1s}
.btn:hover{filter:brightness(1.18);transform:translateY(-1px)}
.btn:active{transform:translateY(2px);box-shadow:0 2px 0 #1c1424}
.btn.primary{background:linear-gradient(#ffd86a,#e09a2a);color:#3a1a00}
.btn.small{font-size:16px;padding:5px 12px}
.btn[disabled],.btn.off{opacity:.45;pointer-events:none}
.row{display:flex}.center{justify-content:center;align-items:center}.gap{gap:14px}
.fader{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .45s;z-index:900;display:flex;align-items:center;justify-content:center;pointer-events:none}
.fader.on{opacity:1}
.fader-text{font-family:Lilita;font-size:44px;color:#ffe08a}
.enc{position:absolute;inset:0;z-index:950;pointer-events:none}
.shard{position:absolute;left:50%;top:50%;width:1400px;height:260px;margin:-130px 0 0 -700px;background:linear-gradient(90deg,#000,#2a0a3a,#000);transform:rotate(var(--a)) translateX(1500px);animation:shard .5s var(--d) forwards ease-in}
@keyframes shard{to{transform:rotate(var(--a)) translateX(0)}}
.enc.out{transition:opacity .4s;opacity:0}

/* ---------- dialog ---------- */
.dialog{position:absolute;left:120px;right:120px;bottom:40px;min-height:170px;z-index:800;display:flex;gap:22px;align-items:flex-start;padding:20px 26px;border-radius:20px;background:linear-gradient(rgba(34,26,58,.97),rgba(16,12,28,.98));border:4px solid #c9a24a;box-shadow:0 8px 0 #1c1424,0 0 40px rgba(0,0,0,.6);cursor:pointer}
.dialog.narrador{justify-content:center;text-align:center;border-color:#6a5a9a}
.dialog.narrador .dlg-text{font-style:italic;color:#e8e0ff}
.dialog.misterio{border-color:#b36bff;box-shadow:0 8px 0 #1c1424,0 0 40px rgba(179,107,255,.5)}
.dialog.boss{border-color:#ff5ae0}
.dlg-portrait{width:130px;height:130px;flex:none;border-radius:50%;overflow:hidden;border:4px solid #1c1424;box-shadow:0 0 0 4px #c9a24a;background:radial-gradient(#6a7ad0,#2a2a5a)}
.dlg-body{flex:1}
.dlg-name{font-family:Lilita;font-size:32px;color:#ffe08a;text-shadow:0 3px 0 #1c1424}
.dlg-text{font-size:27px;font-weight:800;color:#fff;line-height:1.35;margin-top:4px}
.dlg-next{position:absolute;right:22px;bottom:12px;font-size:15px;font-weight:900;color:#c9b6ff;animation:blink 1s infinite}
@keyframes blink{50%{opacity:.35}}

/* ---------- toast & modal ---------- */
.toasts{position:absolute;right:24px;top:160px;z-index:850;display:flex;flex-direction:column;gap:8px;align-items:flex-end;pointer-events:none}
.toast{font-weight:900;font-size:20px;color:#fff;padding:10px 18px;border-radius:12px;background:rgba(20,14,36,.92);border:3px solid #ffd86a;box-shadow:0 4px 0 #1c1424;transition:opacity .5s,transform .5s;animation:tin .3s}
.toast.good{border-color:#7af07a}.toast.ach{border-color:#ff9af0}
.toast.out{opacity:0;transform:translateX(40px)}
@keyframes tin{from{transform:translateX(60px);opacity:0}}
.modal-ov{position:absolute;inset:0;z-index:700;background:rgba(6,4,12,.6);display:flex;align-items:center;justify-content:center}
.modal{width:760px;max-height:820px;display:flex;flex-direction:column;border-radius:20px;background:linear-gradient(#2e2450,#171028);border:4px solid #c9a24a;box-shadow:0 10px 0 #1c1424,0 0 60px rgba(0,0,0,.6);color:#fff}
.modal.wide{width:1240px}
.modal-head{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-bottom:3px solid #4a3e6a}
.modal-title{font-family:Lilita;font-size:34px;color:#ffe08a;text-shadow:0 3px 0 #1c1424}
.modal-body{padding:18px 22px;overflow:auto}
.confirm-text{font-size:24px;font-weight:800;text-align:center;margin:10px 0 24px}

/* ---------- title ---------- */
.title-bg{position:absolute;inset:0}
.title-logo{position:absolute;left:0;right:0;top:70px;text-align:center;font-family:Lilita;font-size:130px;color:#ffe08a;letter-spacing:4px;-webkit-text-stroke:6px #1c1424;paint-order:stroke;text-shadow:0 10px 0 #7a4a10,0 0 60px rgba(255,200,80,.5)}
.title-sub{position:absolute;left:0;right:0;top:228px;text-align:center;font-family:Lilita;font-size:34px;color:#cfe2ff;-webkit-text-stroke:2px #1c1424;paint-order:stroke}
.title-menu{position:absolute;left:0;right:0;bottom:90px;display:flex;flex-direction:column;align-items:center;gap:16px}
.title-menu .btn{width:360px;font-size:30px}
.title-heroes{position:absolute;left:0;right:0;top:300px;height:420px}
.title-foot{position:absolute;bottom:16px;left:0;right:0;text-align:center;color:#a8a0c8;font-weight:800;font-size:15px}

/* ---------- class select ---------- */
.cs{position:absolute;inset:0;background:radial-gradient(circle at 50% 35%,#3a4a8a,#141a33)}
.cs-title{text-align:center;font-family:Lilita;font-size:52px;color:#ffe08a;text-shadow:0 4px 0 #7a4a10;padding-top:14px}
.cs-sub{text-align:center;font-weight:900;color:#cfe2ff;font-size:19px;margin-top:-4px}
.cs-cols{display:flex;justify-content:center;gap:26px;margin-top:10px}
.cs-col{width:480px;border-radius:20px;background:rgba(20,14,36,.55);border:3px solid #4a3e6a;padding:10px 14px;text-align:center}
.cs-name{font-family:Lilita;font-size:38px;text-shadow:0 3px 0 #000}
.cs-art{height:410px;position:relative}
.cs-tabs{display:flex;gap:6px;justify-content:center;margin:6px 0}
.cs-tab{font-family:Lilita;font-size:19px;padding:6px 12px;border-radius:10px;cursor:pointer;background:#3a2e60;border:3px solid #1c1424;color:#fff}
.cs-tab.on{background:linear-gradient(#ffd86a,#e09a2a);color:#3a1a00}
.cs-role{font-family:Lilita;font-size:22px;color:#fff}
.cs-desc{font-size:15.5px;font-weight:800;color:#dfe6ff;min-height:44px;margin:2px 0}
.cs-sw{font-size:14.5px;font-weight:900;text-align:left;margin-top:4px}.cs-sw .g{color:#8af07a}.cs-sw .r{color:#ff8a8a}
.cs-go{position:absolute;bottom:18px;left:0;right:0;text-align:center}
.cs-go .btn{font-size:30px;padding:10px 50px}

/* ---------- field ---------- */
.world{position:absolute;left:0;top:0;will-change:transform}
.ground{position:absolute;left:0;top:0}
.obj{position:absolute}
.walker{position:absolute;transition:none}
.walker .spr{transform-origin:50% 96%}
.walker.flip .inner{transform:scaleX(-1)}
.walker .inner{position:absolute;inset:0;transform-origin:50% 96%}
.walker.moving .bob{animation:bob .32s infinite}
.bob{position:absolute;inset:0}
@keyframes bob{50%{transform:translateY(-5px) rotate(-1.5deg)}}
.shadow{position:absolute;border-radius:50%;background:rgba(10,20,6,.35);filter:blur(2px)}
.mon{position:absolute}
.mon .bob{animation:mbob 1s infinite ease-in-out}
@keyframes mbob{50%{transform:translateY(-4px) scaleY(1.03)}}
.mon.alert .tag{color:#ff6a5a}
.tag{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;font-weight:900;font-size:15px;color:#fff;text-shadow:0 2px 0 #000,0 0 6px #000;pointer-events:none}
.tag b{font-family:Lilita;color:#ff9a8a}
.excl{position:absolute;left:50%;top:-34px;transform:translateX(-50%);font-family:Lilita;font-size:34px;color:#ffe14a;-webkit-text-stroke:2px #1c1424;paint-order:stroke;animation:pop .3s}
@keyframes pop{from{transform:translateX(-50%) scale(0)}}
.hud{position:absolute;inset:0;pointer-events:none;z-index:500}
.hud .area{position:absolute;left:24px;top:20px;padding:10px 26px 12px 20px;background:linear-gradient(90deg,rgba(20,14,36,.85),rgba(20,14,36,0));border-left:5px solid #ffd86a}
.an{font-family:Lilita;font-size:38px;color:#ffe08a;text-shadow:0 3px 0 #1c1424;-webkit-text-stroke:1.5px #1c1424;paint-order:stroke}
.as{color:#cfe2ff;font-weight:900;font-size:17px;text-shadow:0 2px 0 #000}
.quests{position:absolute;right:24px;top:20px;width:340px;padding:10px 14px;border-radius:14px;background:rgba(20,14,36,.8);border:3px solid #4a3e6a;color:#fff}
.qh{font-family:Lilita;font-size:22px;color:#ffe08a;margin-bottom:4px}.q{font-size:15px;font-weight:800;color:#dfe6ff;margin:3px 0}.q b{color:#ffe08a}.q.main{color:#fff}.q.done{color:#8af07a;text-decoration:line-through}
.prompt{position:absolute;font-family:Lilita;font-size:22px;color:#fff;padding:6px 14px;background:rgba(20,14,36,.9);border:3px solid #ffd86a;border-radius:12px;box-shadow:0 4px 0 #1c1424;white-space:nowrap;transform:translateX(-50%);z-index:600;pointer-events:none}
.prompt:after{content:'';position:absolute;left:50%;margin-left:-9px;bottom:-21px;border:9px solid transparent;border-top-color:#ffd86a}
.key{display:inline-block;background:#ffd86a;color:#3a1a00;border-radius:6px;padding:0 8px;margin-right:6px;box-shadow:0 3px 0 #7a4a10}
.party{position:absolute;left:20px;bottom:56px;display:flex;align-items:flex-end;gap:14px}
.pf{display:flex;gap:8px}.pp{text-align:center}
.ph{width:70px;height:70px;border-radius:50%;background:radial-gradient(#6a7ad0,#2a2a5a);border:3px solid #1c1424;overflow:hidden;box-shadow:0 0 0 3px #c9a24a}
.pl{font-family:Lilita;color:#ffe08a;font-size:15px;text-shadow:0 2px 0 #000;margin-top:2px}
.pb{width:66px;height:9px;margin:3px auto 0;background:#1a1424;border:2px solid #1c1424;border-radius:6px;overflow:hidden}.pb div{height:100%;background:linear-gradient(#7af07a,#2ea84a)}
.pb.mp div{background:linear-gradient(#7ad0ff,#2a7ad0)}
.gold{font-family:Lilita;font-size:24px;color:#ffe08a;text-shadow:0 2px 0 #1c1424;-webkit-text-stroke:1px #1c1424;paint-order:stroke;margin-bottom:10px}.gold span{font-family:Nunito;font-weight:900;font-size:16px;color:#fff;-webkit-text-stroke:0}
.keys{position:absolute;left:0;right:0;bottom:0;height:42px;display:flex;justify-content:center;gap:22px;align-items:center;background:linear-gradient(rgba(14,10,24,.75),rgba(14,10,24,.95));border-top:3px solid #c9a24a;color:#dfe6ff;font-weight:800;font-size:15px}
.keys i{font-style:normal;font-family:Lilita;background:#3a2e60;border:2px solid #6a5a9a;border-radius:6px;padding:0 7px;margin-right:5px;color:#ffe08a}

/* ---------- battle ---------- */
.bt{position:absolute;inset:0}
.bt .units,.bt .fxl{position:absolute;inset:0}
.bt .fxl{z-index:1002;pointer-events:none}
.bt .bg{position:absolute;inset:0}
.unit{position:absolute;transition:transform .25s ease-out,filter .2s,opacity .5s}
.unit .spr{position:absolute;inset:0}
.unit.hero .idle{position:absolute;inset:0;animation:breathe 2.4s infinite ease-in-out;transform-origin:50% 96%}
.unit.enemy .idle{position:absolute;inset:0;animation:mbreathe 1.8s infinite ease-in-out;transform-origin:50% 90%}
@keyframes breathe{50%{transform:scaleY(1.012) translateY(-2px)}}
@keyframes mbreathe{50%{transform:scale(1.02,.98)}}
.unit.hit{animation:shake .35s}
.unit.hit .idle{filter:brightness(2.2) saturate(.4)}
@keyframes shake{20%{margin-left:-14px}40%{margin-left:12px}60%{margin-left:-8px}80%{margin-left:5px}}
.unit.ko{filter:grayscale(1) brightness(.6)}
.unit.hero.ko .idle{animation:none;transform:rotate(-80deg) translate(-30%,40%);transition:transform .5s}
.unit.enemy.ko{opacity:0;transform:translateY(30px) scale(.9)}
.unit.aura .idle{filter:drop-shadow(0 0 14px rgba(200,80,255,.9))}
.unit.target{cursor:pointer}
.unit.target .idle{filter:drop-shadow(0 0 10px #ffe14a) drop-shadow(0 0 4px #fff)}
.unit.sel .idle{filter:drop-shadow(0 0 16px #ffe14a) drop-shadow(0 0 6px #fff) brightness(1.15)}
.unit.turn:after{content:'▼';position:absolute;left:50%;top:-6px;transform:translateX(-50%);font-size:34px;color:#ffe14a;text-shadow:0 3px 0 #1c1424;animation:bounce .6s infinite}
.tarrow{position:absolute;font-size:44px;color:#ffe14a;text-shadow:0 3px 0 #1c1424;transform:translateX(-50%);animation:bounce .5s infinite;pointer-events:none;z-index:1001}
@keyframes bounce{50%{margin-top:-8px}}
.plate{position:absolute;color:#fff;font-size:18px;text-shadow:0 2px 0 #000,0 0 6px #000;transform:translateX(-50%);white-space:nowrap;z-index:1000;pointer-events:none;text-align:center}
.plate .lvl{font-family:Lilita;color:#ffe08a}.plate .tier{font-size:14px;color:#d9a6ff;font-weight:900}
.plate .sts,.hc .sts{font-size:18px;min-height:22px;letter-spacing:1px}
.bar{background:#1a1424;border:3px solid #1c1424;border-radius:10px;overflow:hidden;box-shadow:0 0 0 2px rgba(255,255,255,.25)}
.bar>div{height:100%;border-radius:6px;box-shadow:inset 0 3px 0 rgba(255,255,255,.35);transition:width .35s}
.hpbar>div{background:linear-gradient(#ff7a6a,#c8243a)}
.ghp>div{background:linear-gradient(#7af07a,#2ea84a)}
.gmp>div{background:linear-gradient(#7ad0ff,#2a7ad0)}
.gteam>div{background:linear-gradient(#ffe36a,#ff9a2a)}
.num{position:absolute;font-family:Lilita;font-size:64px;color:#fff;-webkit-text-stroke:5px #1c1424;paint-order:stroke;text-shadow:0 5px 0 #1c1424;transform:translate(-50%,-50%);pointer-events:none;z-index:400;animation:num 1.1s forwards ease-out}
.num.crit{font-size:88px;color:#ffe36a}
.num.heal{color:#8af07a}.num.mp{color:#7ad0ff;font-size:46px}.num.dot{color:#d88aff;font-size:46px}
.num.miss{color:#cfd6e0;font-size:44px}
.num.small{font-size:30px;color:#fff;-webkit-text-stroke:3px #1c1424}
.num.weak{color:#ffb84a}
@keyframes num{0%{transform:translate(-50%,-50%) scale(.3)}15%{transform:translate(-50%,-70%) scale(1.15)}30%{transform:translate(-50%,-75%) scale(1)}80%{opacity:1}100%{transform:translate(-50%,-120%);opacity:0}}
.lbl{position:absolute;font-family:Lilita;font-size:34px;color:#ffd24a;-webkit-text-stroke:4px #6a1a00;paint-order:stroke;transform:translate(-50%,-50%) rotate(8deg);pointer-events:none;z-index:401;animation:num 1.1s forwards}
.banner{position:absolute;left:50%;top:24px;transform:translateX(-50%);font-family:Lilita;font-size:38px;color:#fff;padding:8px 50px;background:linear-gradient(#c83a2a,#8a1a10);border:4px solid #1c1424;border-radius:14px;box-shadow:0 6px 0 #1c1424,inset 0 3px 0 rgba(255,255,255,.35);-webkit-text-stroke:2px #1c1424;paint-order:stroke;z-index:450;white-space:nowrap;animation:bin .25s}
.banner.hero{background:linear-gradient(#4a7ad0,#2a3e8a)}
.banner.team{font-size:54px;background:linear-gradient(#ffd86a,#e0702a);color:#fff;top:300px}
@keyframes bin{from{transform:translateX(-50%) scale(.6);opacity:0}}
.fx{position:absolute;pointer-events:none;z-index:350}
.proj{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;pointer-events:none;z-index:360}
.boom{position:absolute;border-radius:50%;pointer-events:none;z-index:355;transform:translate(-50%,-50%) scale(.2);animation:boom .5s forwards ease-out}
@keyframes boom{60%{opacity:1}100%{transform:translate(-50%,-50%) scale(1.3);opacity:0}}
.spark{position:absolute;font-size:30px;pointer-events:none;z-index:356;animation:spark .9s forwards ease-out}
@keyframes spark{from{transform:translate(-50%,0) scale(.4);opacity:0}30%{opacity:1}to{transform:translate(-50%,-90px) scale(1.1);opacity:0}}
.flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:430;animation:flash .5s}
@keyframes flash{20%{opacity:.75}}
.panel{position:absolute;left:0;right:0;bottom:0;height:180px;background:linear-gradient(rgba(30,22,48,.94),rgba(14,10,24,.98));border-top:5px solid #c9a24a;box-shadow:0 -4px 0 #1c1424;display:flex;padding:12px 18px;gap:16px;z-index:500}
.cards3{display:flex;gap:10px}
.hc{width:300px;display:flex;gap:10px;background:linear-gradient(#3a2e5a,#241c3a);border:3px solid #4a3e6a;border-radius:14px;padding:6px 8px;color:#fff;position:relative}
.hc.active{border-color:#ffe08a;box-shadow:0 0 16px rgba(255,224,138,.7)}
.hc.ko{filter:grayscale(1);opacity:.7}
.hc.target{cursor:pointer;border-color:#7af07a}
.hc .pt{width:86px;height:86px;border-radius:50%;background:radial-gradient(#6a7ad0,#2a2a5a);border:3px solid #1c1424;overflow:hidden;flex:none;margin-top:14px}
.hn{font-family:Lilita;font-size:24px;color:#fff}.hn span{font-size:17px;color:#ffe08a}
.hl{font-size:13.5px;color:#cfd6ff;font-weight:900;margin-top:1px}.hl b{color:#fff}
.cmd{flex:1;color:#fff;display:flex;flex-direction:column}
.turn{font-size:18px;color:#cfd6ff;margin-bottom:6px}.turn b{color:#ffe08a;font-family:Lilita;font-size:22px}
.btns{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.b{font-family:Lilita;font-size:19px;padding:8px 10px;white-space:nowrap;border-radius:10px;cursor:pointer;background:linear-gradient(#5a4a8a,#3a2e60);border:3px solid #1c1424;box-shadow:0 4px 0 #1c1424,inset 0 2px 0 rgba(255,255,255,.25);color:#fff;overflow:hidden;text-overflow:ellipsis}
.b:hover{filter:brightness(1.2)}
.b.sel{background:linear-gradient(#ffd86a,#e09a2a);color:#3a1a00}
.b.off{opacity:.4;pointer-events:none}
.b.team{background:linear-gradient(#ffe36a,#ff7a2a);color:#3a1a00;animation:glow 1s infinite}
@keyframes glow{50%{box-shadow:0 4px 0 #1c1424,0 0 20px #ffd84a}}
.tb{margin-top:auto;font-weight:900;font-size:15px;color:#ffe08a;display:flex;gap:10px;align-items:center}
.sub{position:absolute;right:18px;bottom:192px;width:620px;max-height:460px;overflow:auto;z-index:1500;border-radius:16px;background:linear-gradient(rgba(40,30,70,.97),rgba(20,14,36,.98));border:4px solid #c9a24a;box-shadow:0 8px 0 #1c1424;padding:10px}
.sk{display:flex;gap:10px;align-items:center;padding:7px 10px;border-radius:10px;cursor:pointer;color:#fff;border:2px solid transparent}
.sk:hover,.sk.sel{background:rgba(255,216,106,.18);border-color:#ffd86a}
.sk.off{opacity:.4;pointer-events:none}
.sk .i{font-size:26px;width:34px;text-align:center}.sk .n{font-family:Lilita;font-size:21px}.sk .d{font-size:14px;font-weight:800;color:#cfd6ff}.sk .c{margin-left:auto;font-family:Lilita;color:#7ad0ff;font-size:19px;white-space:nowrap}
.hint{position:absolute;left:50%;top:96px;transform:translateX(-50%);z-index:1500;font-weight:900;font-size:19px;color:#fff;padding:6px 16px;border-radius:10px;background:rgba(20,14,36,.9);border:3px solid #ffd86a}

/* ---------- results / menus ---------- */
.res{text-align:center}
.res h2{font-family:Lilita;font-size:60px;color:#ffe08a;margin:0;text-shadow:0 4px 0 #7a4a10}
.res .loot{font-size:22px;font-weight:900;margin:8px 0}
.res .lv{display:flex;gap:16px;justify-content:center;margin:14px 0}
.res .lvc{width:220px;padding:10px;border-radius:14px;background:rgba(255,255,255,.06);border:2px solid #4a3e6a}
.res .lvc .ph{margin:0 auto}
.res .up{font-family:Lilita;color:#8af07a;font-size:24px}
.res .ns{font-size:14px;font-weight:900;color:#ffe08a}
.tabs{display:flex;gap:8px;margin-bottom:12px}
.tab{font-family:Lilita;font-size:20px;padding:6px 16px;border-radius:10px;cursor:pointer;background:#3a2e60;border:3px solid #1c1424}
.tab.on{background:linear-gradient(#ffd86a,#e09a2a);color:#3a1a00}
.st-row{display:flex;gap:14px;align-items:center;padding:10px;border-radius:14px;background:rgba(255,255,255,.05);margin-bottom:10px}
.st-row .ph{width:90px;height:90px}
.st-grid{display:grid;grid-template-columns:repeat(4,auto);gap:2px 16px;font-size:15px;font-weight:800;color:#cfd6ff}
.st-grid b{color:#fff}
.it{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:10px;background:rgba(255,255,255,.05);margin-bottom:6px;font-weight:800}
.it .ic{font-size:28px}.it .nm{font-family:Lilita;font-size:21px}.it .ds{font-size:14px;color:#cfd6ff}.it .qt{margin-left:auto;font-family:Lilita;font-size:22px;color:#ffe08a}

.fxcanvas{position:absolute;left:0;top:0;width:1600px;height:900px;pointer-events:none}
.bt{will-change:transform}
.badge{display:inline-block;min-width:24px;padding:1px 7px;border-radius:12px;background:#ff4d6a;color:#fff;font-family:Lilita;font-size:16px;text-align:center;border:2px solid #1c1424;animation:bdg 1.2s ease-in-out infinite}
@keyframes bdg{50%{transform:scale(1.15)}}
.phnote{position:absolute;left:50%;bottom:62px;transform:translateX(-50%);font-weight:900;font-size:20px;color:#fff;padding:8px 18px;border-radius:12px;background:rgba(40,20,70,.9);border:3px solid #c59aff;box-shadow:0 0 20px #a070ff88;animation:bdg 1.6s ease-in-out infinite}
.phnote i{font-style:normal;background:#ffd86a;color:#3a1a00;border-radius:6px;padding:0 7px}
.tr-heroes{display:flex;gap:10px;margin-bottom:10px}
.tr-h{flex:1;display:flex;gap:10px;align-items:center;padding:8px 12px;border-radius:14px;background:rgba(255,255,255,.05);border:3px solid transparent;cursor:pointer;position:relative}
.tr-h.on{border-color:#ffd86a;background:rgba(255,216,106,.12)}
.tr-h .ph{width:64px;height:64px}.tr-h .badge{position:absolute;right:8px;top:8px}
.tr-ph{font-family:Lilita;font-size:22px;color:#c59aff;text-shadow:0 0 10px #a070ff}
.tr-info{font-size:16px;opacity:.85;margin-bottom:10px}
.tr-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-height:560px;overflow:auto;padding-right:6px}
.tr-card{border-radius:14px;padding:10px 12px;background:linear-gradient(#2c2350,#1f1838);border:3px solid #4a3d7a;display:flex;flex-direction:column;gap:6px;position:relative}
.tr-card.locked{opacity:.55;filter:grayscale(.6)}
.tr-card.learned{border-color:#7af07a;box-shadow:0 0 12px #7af07a44}
.tr-card.evolved{border-color:#ffd86a;background:linear-gradient(#4a3418,#2a1d10);box-shadow:0 0 22px #ffb84a77}
.tr-card.pop{animation:tpop .6s}
@keyframes tpop{0%{transform:scale(1)}30%{transform:scale(1.07);box-shadow:0 0 40px #fff}100%{transform:scale(1)}}
.tr-top{display:flex;gap:8px;align-items:center}
.tr-i{font-size:34px;filter:drop-shadow(0 2px 3px #000)}
.tr-n{font-family:Lilita;font-size:21px;color:#ffe08a}
.tr-card.evolved .tr-n{background:linear-gradient(#fff6c0,#ffb84a);-webkit-background-clip:text;color:transparent}
.tr-lv{font-size:13px;font-weight:900;opacity:.7;align-self:flex-start}
.tr-s{font-size:13px;opacity:.8}.tr-s .mpc{color:#7ac8ff}
.tr-d{font-size:14px;line-height:1.25}
.tr-f{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.tr-f .ok{color:#7af07a;font-weight:900}.tr-f .ok.gold{color:#ffd86a}
.cost{font-size:13px;font-weight:900;color:#c59aff}.cost.miss{color:#ff8a9a}
.btn.off{filter:grayscale(1);opacity:.6;cursor:default}
.btn.evo{background:linear-gradient(#ffe9a0,#ff9a2a 60%,#ff5a2a);color:#3a0f00;box-shadow:0 0 14px #ffa04a}
.tr-evo{margin-top:2px;padding:8px;border-radius:10px;background:rgba(255,184,74,.08);border:2px dashed #ffb84a77;display:flex;flex-direction:column;gap:5px}
.tr-evo.dim{opacity:.6}.tr-evo.was{border:none;background:none;padding:0;font-size:13px;opacity:.6}
.tr-evo-h{font-size:15px;color:#ffd86a}
.evo-ov{position:absolute;inset:0;z-index:4000;color:#fff;background:radial-gradient(ellipse at 50% 42%,#2a1a4a,#06030c 75%);overflow:hidden;cursor:pointer}
.evo-ov .fxcanvas{z-index:2}
.evo-old,.evo-new{position:absolute;left:800px;top:380px;font-size:150px;transform:translate(-50%,-50%);filter:drop-shadow(0 0 30px #fff8);z-index:3}
.evo-old{animation:evshake 1.05s ease-in forwards}
.evo-new{opacity:0;transform:translate(-50%,-50%) scale(.2)}
.evo-ov.burst .evo-old{display:none}
.evo-ov.burst .evo-new{animation:evin .7s cubic-bezier(.2,1.6,.4,1) forwards}
@keyframes evshake{0%{transform:translate(-50%,-50%)}60%{transform:translate(-48%,-50%) scale(1.1);filter:brightness(2) drop-shadow(0 0 40px #fff)}80%{transform:translate(-52%,-50%) scale(1.2);filter:brightness(4)}100%{transform:translate(-50%,-50%) scale(.3);filter:brightness(8)}}
@keyframes evin{to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
.evo-txt{position:absolute;left:0;right:0;top:530px;text-align:center;z-index:3;opacity:0}
.evo-ov.burst .evo-txt{animation:fin .6s .35s forwards}
@keyframes fin{to{opacity:1}}
.evo-a{font-size:24px;opacity:.6;color:#c9b8ff;text-decoration:line-through}
.evo-b{font-size:20px;opacity:.8;margin:4px 0}
.evo-c{font-family:Lilita;font-size:64px;background:linear-gradient(#fff6c0,#ffb84a 60%,#ff6a2a);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 #2a1200)}
.evo-d{font-size:20px;max-width:760px;margin:8px auto 0}
.evo-hint{position:absolute;bottom:40px;left:0;right:0;text-align:center;font-size:18px;opacity:0;z-index:3}
.evo-ov.burst .evo-hint{animation:fin .5s 1.2s forwards}

.hudbtns{position:absolute;right:24px;bottom:58px;display:flex;flex-direction:column;gap:10px;align-items:flex-end;pointer-events:auto}
.btn.hb{font-size:20px;padding:8px 16px;display:flex;gap:8px;align-items:center;position:relative}
.btn.hb i{font-style:normal;font-size:14px;background:#1c1424;color:#ffe08a;border-radius:6px;padding:1px 7px}
.btn.hb .badge{position:absolute;right:-10px;top:-12px}
.btn.hb.glow{background:linear-gradient(#e2c8ff,#9a5aff);color:#1c0a3a;box-shadow:0 0 18px #b07aff}
.phnote{pointer-events:auto;cursor:pointer}

.tback{position:absolute;right:24px;top:90px;z-index:1500;font-size:22px}
.sub .sk.back{justify-content:center;font-family:Lilita;font-size:22px;color:#ffe08a;background:rgba(255,216,106,.08)}
/* ---- celular / toque ---- */
#rotate{display:none;position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 40%,#2a1a4a,#07050c);color:#fff;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:30px;font-family:Nunito,system-ui,sans-serif}
@media (orientation:portrait){html.touch #rotate{display:flex}}
.rot-ph{font-size:90px;animation:rot 2s ease-in-out infinite}
@keyframes rot{0%,30%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}
.rot-t{font-family:Lilita,system-ui;font-size:30px;color:#ffe08a;margin-top:18px}
.rot-s{font-size:16px;opacity:.8;margin-top:8px;max-width:320px}
.joy-zone{position:absolute;left:0;top:0;width:760px;height:900px;z-index:450;touch-action:none}
.joy-base{position:absolute;width:230px;height:230px;margin:-115px 0 0 -115px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.10),rgba(255,255,255,.04) 60%,rgba(255,255,255,0) 72%);border:5px solid rgba(255,255,255,.35);opacity:.55;transition:opacity .15s;pointer-events:none}
.joy-base.on{opacity:1;transition:none}
.joy-knob{position:absolute;left:50%;top:50%;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6c8,#ffd86a 45%,#c98a1a);box-shadow:0 6px 0 #6a4310,0 0 20px rgba(255,216,106,.5)}
.tbtn{position:absolute;z-index:600;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;touch-action:none;color:#3a1a00;font-family:Lilita,system-ui;user-select:none}
.tbtn.act{right:60px;bottom:70px;width:190px;height:190px;background:radial-gradient(circle at 35% 30%,#fff2b8,#ffd86a 50%,#e09a2a);border:6px solid #1c1424;box-shadow:0 8px 0 #1c1424;opacity:.6;transition:opacity .2s,transform .08s}
.tbtn.act b{font-size:62px;line-height:1}.tbtn.act span{font-size:24px}
.tbtn.act.on{opacity:1;animation:bdg 1s ease-in-out infinite}
.tbtn.down{transform:scale(.92) translateY(4px)}
html.touch .keys{display:none}
html.touch .party{bottom:16px}
html.touch .hudbtns{bottom:auto;top:170px}
html.touch .btn.hb{font-size:26px;padding:12px 22px}
html.touch .btn.hb i{display:none}
html.touch .phnote{bottom:20px;font-size:24px}
html.touch .cmd .b{min-height:64px}
html.touch .sub .sk{min-height:74px}
`;
