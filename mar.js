/* Maré-Lume (Fundo do Mar do Bastiland): o submarino amarelo sai do píer do parque e mergulha até a Vila Maré-Lume.
   Etapa 1 (Explorador das Bolhas) e Etapa 2 (Morador de Maré-Lume): Lumi, Téo, Pingo, B.O.L.H.A., Maestro Coralino, Dona Maré e Dra. Nara.
   Turma original: Dona Tita (tartaruga, escola de pilotagem), Chef Morsa (lanchonete Concha Dourada),
   Professora Lontra (inventora) e Faísca (cavalo-marinho de luz). Sem narração: os textos aparecem só na tela. */
const CSS = `
.mar [hidden]{display:none!important}
.mar{position:fixed;inset:0;z-index:9000;background:#0d4f7a;color:#fff;font-family:Nunito,system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden}
.mar canvas.mar-cv{display:block;width:100%;height:100%}
.mar-legenda{position:absolute;left:50%;top:24%;transform:translateX(-50%);font-size:clamp(20px,3.4vw,32px);font-weight:900;text-align:center;text-shadow:0 2px 12px #000;transition:opacity .6s;pointer-events:none;max-width:90%}
.mar-legenda small{display:block;font-size:.55em;font-weight:800;margin-top:4px;text-shadow:0 2px 6px #000}
.mar-flash{position:absolute;inset:0;background:#e9fbff;opacity:1;pointer-events:none;transition:opacity .9s}
.mar-topo{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;pointer-events:none}
.mar-topo>*{pointer-events:auto}
.mar-marca{display:flex;align-items:center;gap:8px;background:linear-gradient(135deg,#ffcf28,#ff87ac 55%,#219ebc);border:2px solid rgba(255,255,255,.8);border-radius:16px;padding:6px 12px;font-weight:900;font-size:16px;box-shadow:0 4px 16px rgba(10,40,90,.5);text-shadow:0 1px 3px rgba(0,0,0,.4)}
.mar-marca span{background:rgba(255,255,255,.3);border-radius:999px;padding:2px 9px;font-size:15px}
.mar-esp{flex:1}
.mar-bt{border:2px solid rgba(255,255,255,.8);background:linear-gradient(135deg,#219ebc,#49d6ce);color:#fff;font:inherit;font-weight:900;font-size:15px;border-radius:999px;padding:8px 13px;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.3)}
.mar-bt.am{background:linear-gradient(135deg,#ffb21f,#ff5f8a)}
.mar-missao{position:absolute;left:50%;top:62px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;background:rgba(20,45,89,.82);border:3px solid #ffe34f;border-radius:18px;padding:6px 14px 6px 8px;font-weight:900;font-size:16px;cursor:pointer;max-width:min(520px,70vw);box-shadow:0 4px 18px rgba(0,0,0,.35)}
.mar-missao b{font-size:34px;line-height:1}
.mar-missao i{font-style:normal;font-size:20px;opacity:.85}
.mar-radar{position:absolute;left:10px;top:62px;width:150px;height:150px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 3px #142d59,0 6px 18px rgba(0,0,0,.45);cursor:pointer;transition:width .25s,height .25s;z-index:3}
.mar-radar.grande{width:min(320px,70vw);height:min(320px,70vw)}
.mar-mgbar{display:none!important}.mar-mgbar[hidden],.mar-emos[hidden],.mar-cons[hidden],.mar-mira[hidden]{display:none}
.mar-mgbar button{font:inherit;font-size:18px;font-weight:900;border-radius:18px;border:3px solid #fff;background:linear-gradient(135deg,#ffcf28,#ffb21f);color:#142d59;padding:10px 18px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)}
.mar-emos{position:absolute;left:78px;top:206px;display:flex;gap:6px;z-index:6;background:rgba(20,45,89,.88);border:3px solid #ffcf28;padding:6px 8px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.35)}
.mar-emos button{width:44px;height:44px;border-radius:50%;border:2px solid rgba(255,255,255,.8);background:rgba(255,255,255,.22);font-size:23px;cursor:pointer;padding:0}
.mar-emoeco{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);z-index:8;pointer-events:none;text-align:center;animation:marEmo 2.2s forwards}.mar-emoeco b{display:block;font-size:80px}.mar-emoeco small{font-weight:900;font-size:18px;text-shadow:0 2px 8px #000}
@keyframes marEmo{0%{opacity:0;transform:translate(-50%,-30%) scale(.4)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-110%) scale(.8)}}
.mar-cons{position:absolute;left:50%;bottom:62px;transform:translateX(-50%);z-index:5;background:rgba(20,45,89,.88);border:3px solid #ffcf28;border-radius:20px;padding:8px;display:flex;flex-direction:column;gap:6px;width:min(680px,96vw)}
.mar-cons .pal{display:flex;gap:5px;overflow-x:auto;padding-bottom:2px}.mar-cons .pal button{flex:none;width:48px;height:48px;border-radius:14px;border:3px solid rgba(255,255,255,.5);background:var(--c);font-size:24px;cursor:pointer;padding:0}
.mar-cons .pal button.on{border-color:#ffe34f;outline:3px solid #ffe34f;transform:scale(1.08)}
.mar-cons .ac{display:flex;gap:6px;justify-content:center}.mar-cons .ac button{font:inherit;font-size:12px;font-weight:900;border-radius:14px;border:2px solid #fff;background:#a8f0ff;color:#142d59;padding:4px 10px;cursor:pointer;min-width:62px}.mar-cons .ac button b{display:block;font-size:20px}.mar-cons .ac button.on{background:#ff87ac}
.mar-mira{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border:3px solid rgba(255,255,255,.9);border-radius:50%;box-shadow:0 0 6px #000;pointer-events:none;z-index:3}
@media (pointer:coarse){.mar-cons{bottom:178px}.mar-emos{flex-wrap:wrap;max-width:150px;border-radius:20px}.mar-emos button{width:40px;height:40px;font-size:20px}.mar-radar{width:118px;height:118px}}
.mar-dlg{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);width:min(430px,88vw);display:flex;gap:10px;align-items:center;background:#fff;color:#142d59;border:4px solid #142d59;border-radius:30px;padding:12px 14px;box-shadow:5px 6px 0 rgba(20,45,89,.35);z-index:5;--cx:40px}
.mar-dlg:after{content:'';position:absolute;bottom:-22px;left:calc(var(--cx) - 14px);border:14px solid transparent;border-top:22px solid #142d59;border-bottom:0}.mar-dlg:before{content:'';position:absolute;bottom:-15px;left:calc(var(--cx) - 10px);border:10px solid transparent;border-top:17px solid #fff;border-bottom:0;z-index:1}
.mar-dlg.solto{transform:none;bottom:auto}
.mar-dlg .ret{flex:none;width:52px;height:52px;font-size:32px!important;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:46px;background:radial-gradient(circle at 35% 30%,#fff,#bdf0ff);border:3px solid #49d6ce}
.mar-dlg .tx{flex:1;font-size:clamp(19px,2.8vw,24px);font-weight:900;line-height:1.3}
.mar-dlg .tx small{display:block;font-size:14px;color:#219ebc;font-weight:900;margin-bottom:2px}
.mar-dlg .nx.pisca{animation:marNx 1s ease-in-out infinite}@keyframes marNx{50%{transform:scale(1.18);box-shadow:0 0 0 8px rgba(255,207,40,.35)}}
.mar-dlg .nx.fim{background:#ff6b5e;color:#fff}
.mar-dlg .nx{flex:none;font-size:28px;width:56px;height:56px;border-radius:50%;border:none;background:#ffcf28;color:#142d59;font-weight:900;cursor:pointer}
.mar-falar{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);font:inherit;font-size:20px;font-weight:900;color:#142d59;background:linear-gradient(135deg,#ffe34f,#ffb21f);border:3px solid #fff;border-radius:999px;padding:10px 20px;box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer;animation:marPulsa 1s infinite alternate}
@keyframes marPulsa{to{transform:translateX(-50%) scale(1.08)}}
.mar-ctl{position:absolute;right:14px;bottom:24px;display:none;gap:10px;flex-direction:column;align-items:flex-end}
.mar-ctl div{display:flex;gap:10px}
.mar-ctl button{width:66px;height:66px;border-radius:20px;border:3px solid rgba(255,255,255,.8);background:linear-gradient(135deg,rgba(33,158,188,.9),rgba(73,214,206,.9));color:#fff;font-size:28px;font-weight:900;touch-action:none}
.mar-ctl button.on{background:linear-gradient(135deg,#ffe34f,#ffb21f)}
.mar-joy{position:absolute;left:22px;bottom:28px;width:136px;height:136px;border-radius:50%;background:rgba(255,255,255,.16);border:3px solid rgba(255,255,255,.6);display:none;touch-action:none}
.mar-joy i{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;background:linear-gradient(135deg,#ffe34f,#ffb21f);box-shadow:0 2px 8px rgba(0,0,0,.3)}
@media (max-width:700px){.mar .mar-bordo{top:124px}.mar em{display:none}.mar-missao{left:132px;right:8px;transform:none;top:60px;font-size:14px;padding:5px 8px}.mar-missao b{font-size:26px}.mar-missao i{display:none}.mar-bt{padding:7px 10px;font-size:14px}.mar-legenda{top:30%}}
.mar em{font-style:normal}
@media (pointer:coarse){.mar .mar-painel{bottom:176px;height:60px;font-size:13px;gap:18px;width:auto;padding:0 18px;border-radius:20px;border-bottom:3px solid #c99a3a}.mar-ctl{display:flex}.mar-joy{display:block}.mar-radar:not(.grande){width:118px;height:118px}.mar-dlg{bottom:180px}.mar-falar{bottom:196px}}
.mar-dica{position:absolute;left:50%;bottom:110px;transform:translateX(-50%);background:rgba(20,45,89,.85);border:2px solid #49d6ce;border-radius:14px;padding:7px 14px;font-size:14px;font-weight:800;pointer-events:none;transition:opacity .6s;text-align:center;max-width:90%}
.mar-cabine{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 46%,transparent 0 37vmin,#3a2a12 37.3vmin,#c99a3a 38.5vmin,#7a5520 41vmin,#1d1408 42vmin)}
.mar-painel{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:min(720px,100vw);height:96px;background:linear-gradient(#3b4a5c,#1d2733);border-radius:40px 40px 0 0;border:3px solid #c99a3a;border-bottom:none;display:flex;justify-content:center;gap:28px;align-items:center;font-weight:900;font-size:15px}
.mar-painel div{display:flex;flex-direction:column;align-items:center;gap:2px}.mar-painel b{font-size:26px;color:#7fffd4;font-family:ui-monospace,monospace}
.mar-cores{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:9vh;gap:14px;background:linear-gradient(transparent 40%,rgba(10,30,60,.7))}
.mar-cores h2{margin:0;font-size:clamp(22px,4vw,34px);text-shadow:0 2px 10px #000}
.mar-cores div{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}
.mar-cores button{width:74px;height:74px;border-radius:50%;border:5px solid #fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4)}
.mar-cores button.vai{width:auto;border-radius:999px;padding:0 30px;font:inherit;font-size:24px;font-weight:900;background:linear-gradient(135deg,#ffe34f,#ffb21f);color:#142d59}
.mar-pula{position:absolute;right:14px;bottom:20px}
.mar-log{position:absolute;left:12px;bottom:190px;display:flex;flex-direction:column;gap:4px;pointer-events:none;max-width:min(420px,70vw)}
.mar-embarca{position:absolute;left:50%;bottom:220px;transform:translateX(-50%);font:inherit;font-size:20px;font-weight:900;color:#142d59;background:linear-gradient(135deg,#a8f0ff,#49d6ce);border:3px solid #fff;border-radius:999px;padding:11px 20px;box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer;animation:marPulsa 1s infinite alternate;white-space:nowrap}
.mar-bordo{position:absolute;right:14px;top:64px;display:flex;flex-direction:column;gap:10px;align-items:flex-end}
.mar-bordo button{font:inherit;font-size:18px;font-weight:900;border-radius:18px;border:3px solid rgba(255,255,255,.85);background:linear-gradient(135deg,#219ebc,#49d6ce);color:#fff;padding:12px 16px;box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer}
.mar-bordo button.sai{background:linear-gradient(135deg,#ff8a5b,#ff5f8a)}
.mar-olha{position:absolute;left:50%;bottom:110px;transform:translateX(-50%);font-size:14px;font-weight:800;background:rgba(20,45,89,.7);border-radius:12px;padding:5px 12px;pointer-events:none;transition:opacity .8s}
.mar-assentos{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(8,25,50,.6);z-index:6}
.mar-assentos>div{background:linear-gradient(160deg,#fff8dc,#e8fbff);color:#142d59;border:4px solid #ffcf28;border-radius:28px;padding:16px 18px;width:min(460px,94vw);text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.45)}
.mar-assentos h2{margin:0 0 4px;font-size:22px}.mar-assentos p{margin:0 0 10px;font-weight:700;font-size:15px}
.mar-assentos .planta{position:relative;margin:0 auto 12px;width:260px;padding:58px 22px 30px;border-radius:130px 130px 90px 90px/170px 170px 90px 90px;background:#ffcf28;border:4px solid #b77622;display:grid;grid-template-columns:1fr 1fr;gap:14px}
.mar-assentos .planta:before{content:'⬆ frente';position:absolute;top:14px;left:0;right:0;font-size:13px;font-weight:900;color:#7a4b10}
.mar-assentos .planta button{min-height:78px;border-radius:18px;border:3px solid #fff;background:#49d6ce;color:#142d59;font:inherit;font-weight:900;font-size:15px;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.25)}
.mar-assentos .planta button b{display:block;font-size:26px}
.mar-assentos .planta button:disabled{background:#d9d2bf;cursor:default;opacity:.85}
.mar-assentos .planta button.eu{background:#ff87ac;outline:4px solid #fff}
.mar-assentos .fim{font:inherit;font-size:16px;font-weight:900;border:none;border-radius:999px;padding:10px 22px;background:#142d59;color:#fff;cursor:pointer}
.mar-peri{position:absolute;inset:0;z-index:7;background:radial-gradient(circle at 50% 50%,#0c1a2a 0 60%,#05080e 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;touch-action:none}
.mar-peri canvas{width:min(78vmin,560px);height:min(78vmin,560px);border-radius:50%;border:14px solid #b77622;box-shadow:0 0 0 6px #5a3a10,0 0 40px #000 inset,0 10px 40px #000;cursor:grab;background:#7fc6e6}
.mar-peri .cruz{position:absolute;width:min(78vmin,560px);height:min(78vmin,560px);pointer-events:none;background:linear-gradient(transparent calc(50% - 1px),rgba(0,0,0,.35) calc(50% - 1px) calc(50% + 1px),transparent 0),linear-gradient(90deg,transparent calc(50% - 1px),rgba(0,0,0,.35) calc(50% - 1px) calc(50% + 1px),transparent 0);border-radius:50%;margin-top:-62px}
.mar-peri p{margin:0;font-weight:900;font-size:17px;text-shadow:0 2px 8px #000;text-align:center}
.mar-peri div{display:flex;gap:12px}
.mar-log div{background:rgba(20,45,89,.85);border-left:4px solid #ffe34f;border-radius:8px;padding:5px 10px;font-size:14px;font-weight:800;transition:opacity .6s}
.mar-ferr{position:absolute;left:12px;top:222px;display:flex;flex-direction:column;flex-wrap:wrap;align-content:flex-start;max-height:calc(100% - 236px);gap:clamp(6px,1.2vh,10px);z-index:3}
.mar-ferr .mar-bt{width:clamp(40px,7.2vh,56px);height:clamp(40px,7.2vh,56px);padding:0;font-size:clamp(19px,3.5vh,27px);border-radius:16px}
.mar-ferr .mar-bt.on{background:linear-gradient(135deg,#7ff5ea,#29d6cc)}
.mar-mochila p{margin:2px 0;font-weight:800;font-size:15px}.mar-mochila h4{margin:6px 0 2px}
.lj-cli{display:flex;gap:12px;align-items:center;justify-content:center;margin:6px 0 10px}.lj-cli b{font-size:64px;line-height:1}.lj-cli span{font-weight:900;font-size:19px;background:#fff;border:3px solid #ffe34f;border-radius:18px;padding:8px 14px}.lj-cli i{font-style:normal;font-size:36px;vertical-align:middle}.lj-fim{font-weight:800;font-size:18px}
.mk-mochila{margin:0 0 8px;font-weight:900;font-size:16px}
.mk-lista{display:flex;flex-direction:column;gap:8px;text-align:left}
.mk-rec{display:flex;gap:10px;align-items:center;background:#fff;border:3px solid #a8f0ff;border-radius:16px;padding:6px 10px}
.mk-rec>b{font-size:36px}.mk-rec>div{flex:1}.mk-rec strong{display:block;font-size:16px}.mk-rec small{display:block;color:#219ebc;font-weight:700}
.mk-rec span{display:flex;gap:6px;margin-top:3px}.mk-rec i{font-style:normal;font-weight:900;background:#ffe1e1;border-radius:999px;padding:1px 8px}.mk-rec i.ok{background:#c8f7c5}
.mk-rec button{font:inherit;font-weight:900;font-size:15px;border:none;border-radius:999px;padding:10px 14px;background:linear-gradient(135deg,#ffe34f,#ffb21f);color:#142d59;cursor:pointer}
.mk-rec button:disabled{background:#ddd;color:#888;cursor:default}.mk-rec.feito{opacity:.7}
@media (max-height:520px){.mar-ferr{left:50%;top:8px;transform:translateX(-50%);flex-direction:row;gap:8px}.mar-ferr .mar-bt{width:44px;height:44px;font-size:21px}.mar-cuida{left:50%;top:60px;transform:translateX(-50%)}}
.mar-cuida{position:absolute;left:78px;top:206px;display:flex;flex-direction:column;gap:8px;z-index:4;background:rgba(20,45,89,.82);border:3px solid #ffb3e6;border-radius:18px;padding:8px}
.mar-copi{position:absolute;right:14px;bottom:24px;display:flex;flex-direction:column;gap:8px;align-items:center;z-index:3;background:rgba(20,45,89,.78);border:3px solid #7dff9a;border-radius:20px;padding:8px}.mar-copi[hidden],.mar-petcam[hidden]{display:none}
.mar-bt.volta{background:linear-gradient(135deg,#ffcf28,#ffb21f)!important;border-color:#fff!important;animation:marNx 1.2s ease-in-out infinite}
.mar-copi b{font-size:13px;color:#7dff9a}.mar-copi button{width:74px;height:66px;border-radius:18px;border:3px solid #fff;background:linear-gradient(135deg,#2fc9a0,#7dff9a);font-size:28px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}.mar-copi button small{font-size:12px;font-weight:900;color:#142d59}
.mar-petcam{display:none!important}.mar-petcam button{font:inherit;font-size:18px;font-weight:900;border-radius:18px;border:3px solid #fff;background:linear-gradient(135deg,#ffcf28,#ffb21f);color:#142d59;padding:10px 18px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)}
@media (pointer:coarse){.mar-copi{bottom:180px}}
.mar-cuida h4{margin:0 0 2px;font-size:15px;text-align:center}
.mar-cuida button{font:inherit;font-size:17px;font-weight:900;border-radius:14px;border:3px solid #fff;background:linear-gradient(135deg,#ff87ac,#ffb3e6);color:#142d59;padding:9px 14px;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.3)}
.mar-pop{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:3vh;background:linear-gradient(transparent 40%,rgba(10,30,60,.7));z-index:6}
.mar-pop .cx{background:linear-gradient(160deg,#fff8dc,#e8fbff);color:#142d59;border:4px solid #ffcf28;border-radius:26px;padding:10px 12px 12px;width:min(640px,96vw);text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.45);max-height:70vh;overflow:auto}
.mar-pop h2,.mar-pop h3,.mar-medalha h2,.mar-cuida h4{font-family:inherit}
.mar-pop h2{margin:0 0 4px;font-size:clamp(19px,3.4vw,26px)}
.mar-pop h3{margin:6px 0 4px;font-size:14px;color:#219ebc}
.mar-pop .op{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.mar-pop .op button{min-width:76px;min-height:62px;border-radius:18px;border:3px solid #fff;background:#a8f0ff;color:#142d59;font:inherit;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.25);padding:4px 8px}
.mar-pop .op button b{display:block;font-size:28px;line-height:1.15}
.mar-pop .op button.sel{background:#ffe34f;outline:4px solid #ff87ac}
.mar-pop .op button.cor{min-width:52px;width:52px;height:52px;min-height:52px;border-radius:50%;border:4px solid #fff;padding:0}
.mar-pop .ok{font:inherit;font-size:20px;font-weight:900;border:none;border-radius:999px;padding:11px 26px;background:linear-gradient(135deg,#ffe34f,#ffb21f);color:#142d59;cursor:pointer;margin-top:10px;box-shadow:0 4px 12px rgba(0,0,0,.3)}
.mar-pop .nao{font:inherit;font-size:15px;font-weight:900;border:none;border-radius:999px;padding:10px 18px;background:#142d59;color:#fff;cursor:pointer;margin:10px 0 0 8px}
.mar-pop input{font:inherit;font-size:18px;font-weight:800;border:3px solid #49d6ce;border-radius:14px;padding:8px 12px;width:min(260px,80%);text-align:center;margin-top:8px;color:#142d59;background:#fff;user-select:text;-webkit-user-select:text}
.mar-medalha{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(8,25,50,.55);z-index:8;cursor:pointer}
.mar-medalha div{background:radial-gradient(circle at 50% 30%,#fffbe0,#ffe34f 70%,#ffb21f);color:#142d59;border:6px solid #fff;border-radius:32px;padding:22px 28px;text-align:center;box-shadow:0 0 60px #ffe34f;animation:marMed .7s cubic-bezier(.2,1.6,.4,1);max-width:88vw}
.mar-medalha b{display:block;font-size:84px;line-height:1}
.mar-medalha h2{margin:6px 0 2px;font-size:clamp(22px,4vw,32px)}
.mar-medalha p{margin:0;font-weight:800}
@keyframes marMed{from{transform:scale(.2) rotate(-20deg)}}
`;

const COR_SUB = ['#ffcf28', '#ff87ac', '#49d6ce', '#79c64a', '#b77be8', '#ff7a3d'];
const SUP = 70;            /* altura da superfície da água */
const C = 4, N = 120, ORI = -N * C / 2;   /* terreno em colunas (voxel) de 4 x 4 */
const LUG = { vila: { x: 0, z: 0 }, agua: { x: 115, z: -95 }, alga: { x: -125, z: -10 }, nau: { x: 35, z: 140 } };
const DOCA = { x: 0, z: 36 };
const BAIRRO = { x: -72, z: 72 };   /* Bairro das Conchas (Etapa 2) */
const PERS = { tita: { x: -32, z: -6, n: 'Dona Tita', ic: '🐢' }, chef: { x: 30, z: -16, n: 'Chef Morsa', ic: '🦭' }, lontra: { x: 6, z: -40, n: 'Professora Lontra', ic: '🦦' } };
const ANEIS = [[-30, 6, -30], [-52, 9, -44], [-74, 7, -30], [-80, 11, -6], [-64, 7, 16], [-42, 9, 24]];
const CONCHAS = [[-18, -28], [40, 26], [-54, -22], [58, -32], [12, 54]];
const PEROLAS = [[98, -80], [130, -104], [106, -128]];
const BAU = { x: 42, z: 133 };
const NUM = ['zero', 'Uma', 'Duas', 'Três', 'Quatro', 'Cinco'];

const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
function vn(x, z) { const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi, u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
const fbm = (x, z) => vn(x, z) * .55 + vn(x * 2.1 + 3, z * 2.1) * .3 + vn(x * 4.3, z * 4.3 + 5) * .15;
const sst = (a, b, x) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const dl = (x, z, L) => Math.hypot(x - L.x, z - L.z);
function hBase(x, z) {
  let h = (fbm(x * .02, z * .02) - .5) * 14 + (fbm(x * .06 + 7, z * .06) - .5) * 4;
  const dA = dl(x, z, LUG.agua); h += (1 - sst(40, 80, dA)) * (Math.sin(x * .09) * Math.cos(z * .08) * 3.5 + 2);
  const dK = dl(x, z, LUG.alga), kk = 1 - sst(45, 75, dK); h = h * (1 - kk) + (-7 + fbm(x * .05, z * .05) * 3) * kk;
  const dN = dl(x, z, LUG.nau), nn = 1 - sst(30, 60, dN); h = h * (1 - nn) + (-18 + fbm(x * .07, z * .07) * 4) * nn;
  const r = Math.hypot(x, z); h += sst(180, 232, r) * 46 * (.7 + fbm(x * .05, z * .05) * .6);
  const vv = 1 - sst(40, 58, dl(x, z, LUG.vila)); h = h * (1 - vv);
  const vb = 1 - sst(42, 60, dl(x, z, BAIRRO)); h = h * (1 - vb);
  return h;
}
/* junta várias geometrias numa só (para os peixes e os corais irem num InstancedMesh) */
function junta(T, geos) {
  const ps = [], ns = []; for (let g of geos) { g = g.index ? g.toNonIndexed() : g; ps.push(...g.attributes.position.array); ns.push(...g.attributes.normal.array); }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(ps, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(ns, 3)); return o;
}
const semEmoji = s => String(s).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();

export function abrirMar(ctx) {
  const { T, tone = () => {}, onSair, usuario = 'eu' } = ctx;
  const rede = ctx.rede || null, INT = ctx.int || null;
  /* multiplayer: todos jogam a mesma aventura (guardada no servidor); individual: progresso próprio, sem ver ninguém */
  const MULTI = !!rede && ctx.modo !== 'solo';
  document.body.classList.add('lua-on', 'mar-on');
  if (!document.getElementById('marcss')) { const st = document.createElement('style'); st.id = 'marcss'; st.textContent = CSS; document.head.append(st); }
  const raiz = document.createElement('div'); raiz.className = 'mar'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Maré-Lume');
  raiz.innerHTML = `<div class="mar-cabine" hidden></div><div class="mar-painel" hidden><div>Profundidade<b class="mp-prof">0 m</b></div><div>Velocidade<b class="mp-vel">0</b></div><div>🪙<b class="mp-moe">0</b></div></div>
   <div class="mar-legenda"></div><canvas class="mar-radar" width="320" height="320" hidden></canvas>
   <div class="mar-topo" hidden><div class="mar-marca">🌊<em> Maré-Lume</em> <span class="mm-moe">🪙 0</span><span class="mm-col" hidden></span></div><span class="mar-esp"></span>
     <button class="mar-bt am" data-b="ajuda" aria-label="Ajuda">❓</button><button class="mar-bt" data-b="vista" aria-label="Ver de dentro ou de fora do submarino">📷</button><button class="mar-bt" data-b="peri" aria-label="Periscópio">🔭<em> Periscópio</em></button><button class="mar-bt" data-b="sair" aria-label="Voltar ao parque">🏝️<em> Voltar ao parque</em></button></div>
   <div class="mar-missao" hidden></div><div class="mar-ferr"><button class="mar-bt" data-b="sonar" aria-label="Sonar" hidden>📡</button><button class="mar-bt" data-b="pet" aria-label="Meu bichinho" hidden>🐾</button><button class="mar-bt" data-b="mergulho" aria-label="Sair nadando" hidden>🤿</button><button class="mar-bt" data-b="constroi" aria-label="Construir" hidden>🧱</button><button class="mar-bt" data-b="emobt" aria-label="Carinhos" hidden>😊</button><button class="mar-bt" data-b="mochila" aria-label="Mochila" hidden>🎒</button><button class="mar-bt" data-b="lanterna" aria-label="Lanterna" hidden>🔦</button><button class="mar-bt" data-b="veiculo" aria-label="Chamar o meu veículo" hidden>🚗</button></div><div class="mar-log"></div><div class="mar-dica" style="opacity:0"></div>
   <button class="mar-falar" hidden>💬 Conversar</button>
   <div class="mar-bordo" hidden><button data-b="lugar">🔄 Trocar de lugar</button></div><div class="mar-olha" style="opacity:0"></div>
   <div class="mar-peri" hidden><canvas width="512" height="512"></canvas><i class="cruz"></i><p>🔭 O parque lá em cima! Arraste para girar.</p><div><button class="mar-bt" data-b="perizoom">🔍 Aproximar</button><button class="mar-bt am" data-b="perifecha">✖ Fechar</button></div></div>
   <div class="mar-joy" hidden><i></i></div>
   <div class="mar-ctl" hidden><div><button data-k="luz" aria-label="Farol" hidden>🔦</button><button data-k="sobe" aria-label="Subir">⬆️</button></div><div><button data-k="buzina" aria-label="Buzina de bolhas">🫧</button><button data-k="desce" aria-label="Descer">⬇️</button></div></div>
   <div class="mar-copi" hidden><b>Ajude o piloto!</b><button data-b="rede">🥅<small>Rede</small></button><button data-b="csonar">📡<small>Sonar</small></button><button data-b="cbolha">🫧<small>Bolhas</small></button></div>
   <div class="mar-mgbar" hidden><button data-b="mgvolta">🚢 Voltar ao submarino</button></div>
   <div class="mar-emos" hidden>${["👋", "❤️", "😂", "👍", "🎉", "😮"].map(e => `<button data-b="emo" data-e="${e}">${e}</button>`).join("")}</div>
   <div class="mar-cons" hidden><div class="pal"></div><div class="ac"><button data-c="forma"></button><button data-c="giro"><b>🔄</b>Girar</button><button data-c="tirar"><b>⛏️</b>Tirar</button><button data-c="desf"><b>↩️</b>Desfazer</button><button data-c="sai"><b>✖</b>Sair</button></div></div><i class="mar-mira" hidden></i>
   <div class="mar-petcam" hidden><button data-b="petsai">🚢 Voltar ao submarino</button></div>
   <div class="mar-dlg" hidden><div class="ret"></div><div class="tx"></div><button class="nx" aria-label="Continuar">▶</button></div>
   <button class="mar-bt mar-pula" data-b="pula" hidden>Pular ⏩</button>
   <div class="mar-flash"></div>`;
  document.body.append(raiz);
  const $ = s => raiz.querySelector(s);
  const R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  const prQ = globalThis.prAuto ? globalThis.prAuto(R, 1.6) : (R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6)), () => {}); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.1;
  R.domElement.className = 'mar-cv'; raiz.prepend(R.domElement); const cv = R.domElement;
  const cam = new T.PerspectiveCamera(60, 1, .1, 900);
  const tam = () => { const w = raiz.clientWidth, h = raiz.clientHeight; R.setSize(w, h, false); cam.aspect = w / Math.max(1, h); cam.updateProjectionMatrix(); };
  addEventListener('resize', tam); tam();
  const ls = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const LS = 'mar_' + usuario;
  const S = Object.assign({ m: 0, anel: 0, conchas: [], perolas: [], moedas: [], cor: -1, farol: false, faisca: false, voz: true, e1: 0, e2: 0, cris: [], ferr: false, casa: null, viz: [], pet: null, med: [] }, MULTI && ctx.jogo ? JSON.parse(JSON.stringify(ctx.jogo)) : ls.get(LS, {}));
  if (MULTI) { const meu = ls.get(LS, {}); S.voz = meu.voz == null ? true : meu.voz; S.pet = meu.pet || null; }
  let marPend = 0, marT = 0;
  const salva = () => { if (!MULTI) { ls.set(LS, S); return; } const meu = ls.get(LS, {}); if (JSON.stringify(meu.pet || null) !== JSON.stringify(S.pet)) { meu.pet = S.pet; ls.set(LS, meu); } marPend = 1; clearTimeout(marT); marT = setTimeout(() => { marPend = 0; try { rede.enviar({ t: 'mar_s', s: Object.assign({}, S, { pet: undefined, voz: undefined }) }); } catch (e) {} }, 250); };
  /* voz: tudo que aparece escrito também é falado */
  /* sem narração no submarino: os textos só aparecem na tela */
  const fala = () => {};
  const calaVoz = () => { try { speechSynthesis.cancel(); } catch (e) {} };
  const legenda = (t, sub, falar = true) => { const el = $('.mar-legenda'); el.style.opacity = t ? 1 : 0; if (t) { el.innerHTML = t + (sub ? `<small>${sub}</small>` : ''); if (falar) fala(t + '. ' + (sub || '')); } };
  const flash = (v, ms) => { const el = $('.mar-flash'); el.style.transition = `opacity ${ms || 900}ms`; el.style.opacity = v; };
  const log = txt => { const el = document.createElement('div'); el.textContent = txt; const L = $('.mar-log'); L.append(el); while (L.children.length > 3) L.firstChild.remove();
    setTimeout(() => { el.style.opacity = 0; }, 4200); setTimeout(() => el.remove(), 4900); };
  let dicaT = 0; const dica = (t, ms = 4000) => { const el = $('.mar-dica'); el.textContent = t; el.style.opacity = 1; clearTimeout(dicaT); dicaT = setTimeout(() => { el.style.opacity = 0; }, ms); };
  const canvasTex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
  const rr = (x, a, b, w, h, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };

  /* ================= cena ================= */
  const cena = new T.Scene();
  const corRaso = new T.Color('#3fb6d6'), corFundo = new T.Color('#0f4479'), corNau = new T.Color('#0a2c55');
  cena.background = corRaso.clone(); cena.fog = new T.Fog(corRaso.clone(), 18, 175);
  cena.add(new T.HemisphereLight('#c8f6ff', '#d9b878', 1.35));
  const sol = new T.DirectionalLight('#fff4d8', 1.5); sol.position.set(30, 100, 20); cena.add(sol);
  const U = { uT: { value: 0 } };
  /* luz dançando no chão (cáustica), igual à luz do sol atravessando a água */
  function caustica(mat, forca = 1) {
    mat.onBeforeCompile = sh => { sh.uniforms.uT = U.uT;
      sh.vertexShader = 'varying vec3 vWp;varying float vUp;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
        vec4 cwp=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        cwp=instanceMatrix*cwp;
        #endif
        vWp=(modelMatrix*cwp).xyz;vUp=objectNormal.y;`);
      sh.fragmentShader = 'uniform float uT;varying vec3 vWp;varying float vUp;\n' + sh.fragmentShader.replace('#include <fog_fragment>', `
        float c1=sin(vWp.x*.42+uT*1.3)+sin(vWp.z*.37-uT*1.1)+sin((vWp.x-vWp.z)*.29+uT*.8)+sin((vWp.x+vWp.z)*.23-uT*1.2);
        float cc=pow(max(0.,1.-abs(c1)*.5),6.)*clamp((${SUP.toFixed(1)}-vWp.y)/40.,0.,1.)*clamp(1.-(-vWp.y-6.)/26.,.15,1.);
        gl_FragColor.rgb+=vec3(.55,.9,1.)*cc*(.12+.38*max(vUp,0.))*${forca.toFixed(2)};
        #include <fog_fragment>`); };
    return mat;
  }
  const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .62, ...o });
  const add = (geo, mat, x = 0, y = 0, z = 0, pai = cena) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); pai.add(m); return m; };

  /* ---------- terreno em colunas (estilo blocos) ---------- */
  const alt = new Float32Array(N * N);
  const cAreia = new T.Color('#eed49b'), cCampo = new T.Color('#8fd15a'), cAlga = new T.Color('#4f8f55'), cNau = new T.Color('#8b7a5c'), cRocha = new T.Color('#8a7aa8'), cPraca = new T.Color('#f6e7bf'), cPraca2 = new T.Color('#e7cf98'), cBairro = new T.Color('#ffe1d6'), cBairro2 = new T.Color('#f6cdbf'), tmp = new T.Color();
  const terreno = new T.InstancedMesh(new T.BoxGeometry(C, 1, C), caustica(new T.MeshLambertMaterial({ color: '#ffffff' }), 1.2), N * N);
  { const m4 = new T.Matrix4(); let k = 0;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const x = ORI + i * C + C / 2, z = ORI + j * C + C / 2, h = Math.round(hBase(x, z)); alt[i * N + j] = h;
      const fundo = -60, hh = h - fundo; m4.makeScale(1, hh, 1); m4.setPosition(x, fundo + hh / 2, z); terreno.setMatrixAt(k, m4);
      tmp.copy(cAreia); const r = Math.hypot(x, z);
      tmp.lerp(cCampo, (1 - sst(40, 75, dl(x, z, LUG.agua))) * .75); tmp.lerp(cAlga, (1 - sst(40, 72, dl(x, z, LUG.alga))) * .8); tmp.lerp(cNau, (1 - sst(28, 58, dl(x, z, LUG.nau))) * .85);
      tmp.lerp(cRocha, sst(178, 215, r));
      if (r < 15) tmp.copy(((i + j) & 1) ? cPraca : cPraca2);
      const dB = dl(x, z, BAIRRO); if (dB < 27) tmp.copy(((i + j) & 1) ? cBairro : cBairro2).lerp(cAreia, sst(22, 27, dB));
      const v = .93 + hash(i * .7, j * 1.3) * .14; tmp.multiplyScalar(v); terreno.setColorAt(k, tmp); k++; }
    terreno.instanceMatrix.needsUpdate = true; terreno.instanceColor.needsUpdate = true; cena.add(terreno); }
  const chao = (x, z) => { const i = Math.floor((x - ORI) / C), j = Math.floor((z - ORI) / C); if (i < 0 || j < 0 || i >= N || j >= N) return 60; return alt[i * N + j]; };
  /* chão mais alto num raio (para o submarino não entrar na quina de uma coluna) */
  const chaoR = (x, z, r) => Math.max(chao(x, z), chao(x + r, z), chao(x - r, z), chao(x, z + r), chao(x, z - r));

  /* superfície vista de baixo, brilhando */
  const ondasT = canvasTex(256, 256, (x, w) => { x.fillStyle = '#9fe7f5'; x.fillRect(0, 0, w, w); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 3;
    for (let i = 0; i < 28; i++) { x.beginPath(); const cx = Math.random() * w, cy = Math.random() * w, r = 12 + Math.random() * 30; x.ellipse(cx, cy, r, r * .6, Math.random() * 3, 0, Math.PI * 1.4); x.stroke(); } });
  ondasT.wrapS = ondasT.wrapT = T.RepeatWrapping; ondasT.repeat.set(40, 40);
  const superficie = add(new T.PlaneGeometry(1400, 1400), new T.MeshBasicMaterial({ map: ondasT, side: T.DoubleSide, transparent: true, opacity: .9, fog: false }), 0, SUP, 0); superficie.rotation.x = Math.PI / 2;
  /* raios de sol entrando na água */
  const raios = []; { const mat = new T.MeshBasicMaterial({ color: '#e8fbff', transparent: true, opacity: .07, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false });
    for (let i = 0; i < 12; i++) { const r = add(new T.CylinderGeometry(2 + Math.random() * 2, 6 + Math.random() * 5, 90, 10, 1, true), mat, 0, SUP - 45, 0); r.rotation.z = .25; r.userData = { ox: (Math.random() - .5) * 160, oz: (Math.random() - .5) * 160, f: Math.random() * 6 }; raios.push(r); } }
  /* pontinhos boiando na água */
  const PN = 1100, pG = new T.BufferGeometry(), pP = new Float32Array(PN * 3); for (let i = 0; i < PN * 3; i++) pP[i] = (Math.random() - .5) * 90;
  pG.setAttribute('position', new T.BufferAttribute(pP, 3)); const poeira = new T.Points(pG, new T.PointsMaterial({ color: '#e8fbff', size: .12, transparent: true, opacity: .6, depthWrite: false })); cena.add(poeira);
  /* bolhas */
  const bolhaT = canvasTex(64, 64, (x) => { x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 5; x.beginPath(); x.arc(32, 32, 24, 0, 7); x.stroke(); x.fillStyle = 'rgba(255,255,255,.35)'; x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(23, 22, 6, 0, 7); x.fill(); });
  const BN = 500, bG = new T.BufferGeometry(), bP = new Float32Array(BN * 3).fill(-999), bV = new Float32Array(BN * 4); let bI = 0;
  bG.setAttribute('position', new T.BufferAttribute(bP, 3)); const bolhas = new T.Points(bG, new T.PointsMaterial({ map: bolhaT, size: .55, transparent: true, depthWrite: false })); bolhas.frustumCulled = false; cena.add(bolhas);
  function bolha(x, y, z, n = 1, esp = .4, vel = 1) { for (let k = 0; k < n; k++) { const i = bI++ % BN; bP[i * 3] = x + (Math.random() - .5) * esp; bP[i * 3 + 1] = y + (Math.random() - .5) * esp; bP[i * 3 + 2] = z + (Math.random() - .5) * esp; bV[i * 4] = (2 + Math.random() * 2) * vel; bV[i * 4 + 1] = Math.random() * 6; bV[i * 4 + 2] = 3 + Math.random() * 4; bV[i * 4 + 3] = 0; } }
  function animaBolhas(dt) { for (let i = 0; i < BN; i++) { if (bP[i * 3 + 1] < -900) continue; bV[i * 4 + 3] += dt; bP[i * 3 + 1] += bV[i * 4] * dt; bP[i * 3] += Math.sin(bV[i * 4 + 3] * 4 + bV[i * 4 + 1]) * dt * .4;
      if (bV[i * 4 + 3] > bV[i * 4 + 2] || bP[i * 3 + 1] > SUP) bP[i * 3 + 1] = -999; } bG.attributes.position.needsUpdate = true; }

  /* ---------- plantas, corais, pedras ---------- */
  let semente = 9137; const rnd = () => { semente = (Math.imul(1664525, semente) + 1013904223) >>>0; return semente / 4294967296; };
  const ocupado = [[0, 0, 16], [DOCA.x, DOCA.z, 9], [PERS.chef.x, PERS.chef.z + 12, 13], [PERS.tita.x, PERS.tita.z - 6, 12], [PERS.lontra.x, PERS.lontra.z - 5, 10], [-20, 24, 7], [22, 20, 7], [-46, 30, 7], [46, 6, 7], [-10, -48, 7], [LUG.nau.x, LUG.nau.z, 24], [-72, 72, 46], [52, 52, 18], [-20, -125, 44], [140, 30, 36], [95, -30, 30]];
  const livreM = (x, z, folga = 0) => ocupado.slice(0, 11).every(([a, b, r]) => Math.hypot(x - a, z - b) > r + folga) && Math.hypot(x, z) < 205;
  const livre = (x, z, folga = 0) => ocupado.every(([a, b, r]) => Math.hypot(x - a, z - b) > r + folga) && Math.hypot(x, z) < 205;
  /* algas que balançam com a corrente */
  const kelpMat = new T.MeshLambertMaterial({ color: '#ffffff' });
  kelpMat.onBeforeCompile = sh => { sh.uniforms.uT = U.uT; sh.vertexShader = 'uniform float uT;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;float k=position.y*position.y;
      transformed.x+=sin(uT*1.3+ph+position.y*1.7)*.35*k;transformed.z+=cos(uT*1.1+ph+position.y*1.3)*.25*k;`); };
  const kelpG = new T.BoxGeometry(.7, 1, .14, 1, 10, 1); kelpG.translate(0, .5, 0);
  const kelpPos = []; for (let i = 0; i < 520 && kelpPos.length < 400; i++) { const a = rnd() * 7, r = Math.sqrt(rnd()) * 72, x = LUG.alga.x + Math.cos(a) * r, z = LUG.alga.z + Math.sin(a) * r; if (livre(x, z)) kelpPos.push([x, z, 10 + rnd() * 18]); }
  for (let i = 0; i < 70; i++) { const a = rnd() * 7, r = 48 + rnd() * 12, x = Math.cos(a) * r, z = Math.sin(a) * r; if (livre(x, z, 3) && Math.hypot(x - DOCA.x, z - DOCA.z) > 14) kelpPos.push([x, z, 6 + rnd() * 8]); }
  const kelp = new T.InstancedMesh(kelpG, kelpMat, kelpPos.length); { const m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler();
    kelpPos.forEach(([x, z, h], i) => { e.set(0, rnd() * 3, 0); q.setFromEuler(e); m4.compose(new T.Vector3(x, chao(x, z) + .5, z), q, new T.Vector3(1 + rnd() * .6, h, 1)); kelp.setMatrixAt(i, m4);
      kelp.setColorAt(i, tmp.set(['#3f9b4a', '#5cb84a', '#79c64a', '#2f7d45'][i % 4]).multiplyScalar(.9 + rnd() * .2)); }); cena.add(kelp); }
  /* corais (4 tipos) */
  const coralG = [
    junta(T, [new T.CylinderGeometry(.18, .25, 1.6, 6).translate(0, .8, 0), new T.CylinderGeometry(.13, .16, 1.1, 6).rotateZ(.7).translate(-.4, 1.5, 0), new T.CylinderGeometry(.13, .16, 1, 6).rotateZ(-.6).translate(.4, 1.4, 0), new T.CylinderGeometry(.1, .13, .9, 6).rotateX(.6).translate(0, 1.6, .35), new T.SphereGeometry(.16, 6, 5).translate(-.72, 1.95, 0), new T.SphereGeometry(.16, 6, 5).translate(.68, 1.85, 0)]),
    new T.SphereGeometry(1, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    junta(T, [new T.CircleGeometry(1.3, 14, 0, Math.PI).translate(0, .2, 0), new T.CircleGeometry(1.3, 14, 0, Math.PI).rotateY(Math.PI).translate(0, .2, 0), new T.CylinderGeometry(.08, .1, .4, 5).translate(0, .2, 0)]),
    junta(T, [0, 1, 2, 3, 4].map(i => new T.CylinderGeometry(.22, .2, .8 + (i % 3) * .5, 8, 1, true).translate(Math.cos(i * 1.3) * .35, .4 + (i % 3) * .25, Math.sin(i * 1.3) * .35)))];
  const corCoral = ['#ff87ac', '#ffe34f', '#b77be8', '#ff6b5e', '#49d6ce', '#ff9f43'];
  const lugaresCoral = []; for (let i = 0; i < 900 && lugaresCoral.length < 300; i++) {
    const t = rnd(); let x, z; if (t < .45) { const a = rnd() * 7, r = 20 + rnd() * 40; x = Math.cos(a) * r; z = Math.sin(a) * r; } else if (t < .8) { const a = rnd() * 7, r = Math.sqrt(rnd()) * 70; x = LUG.agua.x + Math.cos(a) * r; z = LUG.agua.z + Math.sin(a) * r; } else { x = (rnd() - .5) * 380; z = (rnd() - .5) * 380; }
    if (livre(x, z, 1.5) && Math.hypot(x - DOCA.x, z - DOCA.z) > 12) lugaresCoral.push([x, z]); }
  coralG.forEach((g, ti) => { const lista = lugaresCoral.filter((_, i) => i % 4 === ti), mat = caustica(new T.MeshStandardMaterial({ color: '#ffffff', roughness: .7, side: ti === 2 ? T.DoubleSide : T.FrontSide }), .6), im = new T.InstancedMesh(g, mat, lista.length), m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler();
    lista.forEach(([x, z], i) => { const s = ti === 1 ? .7 + rnd() * .9 : .8 + rnd() * 1.1; e.set(0, rnd() * 6, 0); q.setFromEuler(e); m4.compose(new T.Vector3(x, chao(x, z) + .5, z), q, new T.Vector3(s, ti === 1 ? s * .8 : s, s)); im.setMatrixAt(i, m4); im.setColorAt(i, tmp.set(corCoral[(i * 7 + ti) % corCoral.length])); });
    cena.add(im); });
  /* pedras */
  { const lista = []; for (let i = 0; i < 400 && lista.length < 130; i++) { const x = (rnd() - .5) * 400, z = (rnd() - .5) * 400; if (livre(x, z, 2)) lista.push([x, z]); }
    const im = new T.InstancedMesh(new T.DodecahedronGeometry(1, 0), caustica(new T.MeshLambertMaterial({ color: '#ffffff' })), lista.length), m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler();
    lista.forEach(([x, z], i) => { const s = .8 + rnd() * 2.2; e.set(rnd(), rnd() * 6, rnd()); q.setFromEuler(e); m4.compose(new T.Vector3(x, chao(x, z) + .5 + s * .3, z), q, new T.Vector3(s, s * .7, s)); im.setMatrixAt(i, m4); im.setColorAt(i, tmp.set(['#9b8fb5', '#7f8fa6', '#a89a86'][i % 3])); }); cena.add(im); }

  /* ---------- águas-vivas ---------- */
  const AV = []; { for (let i = 0; i < 60; i++) { const a = rnd() * 7, r = Math.sqrt(rnd()) * 66, x = LUG.agua.x + Math.cos(a) * r, z = LUG.agua.z + Math.sin(a) * r; AV.push({ x, z, y: chao(x, z) + 4 + rnd() * 14, f: rnd() * 6, s: .7 + rnd() * .8 }); }
    for (let i = 0; i < 12; i++) AV.push({ x: 20 + rnd() * 40, z: 70 + rnd() * 40, y: 25 + rnd() * 25, f: rnd() * 6, s: .8 + rnd() * .6 }); }
  const avDomo = new T.InstancedMesh(new T.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshStandardMaterial({ color: '#ffffff', emissive: '#c04ad8', emissiveIntensity: .55, transparent: true, opacity: .82, roughness: .3 }), AV.length);
  const avTent = new T.InstancedMesh(new T.CylinderGeometry(.05, .02, 1, 4).translate(0, -.5, 0), new T.MeshBasicMaterial({ color: '#ffc4ee', transparent: true, opacity: .75 }), AV.length * 4);
  AV.forEach((a, i) => avDomo.setColorAt(i, tmp.set(['#ff87ac', '#b77be8', '#ffb3e6', '#9fd8ff'][i % 4]))); cena.add(avDomo, avTent);
  const _m4 = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _v = new T.Vector3(), _s = new T.Vector3();
  function animaAV(t) { AV.forEach((a, i) => { const p = Math.sin(t * 2.2 + a.f), y = a.y + Math.sin(t * .6 + a.f) * 1.2 + p * .15; _s.set(a.s * (1 + p * .12), a.s * (1 - p * .15), a.s * (1 + p * .12)); _q.identity();
      _m4.compose(_v.set(a.x, y, a.z), _q, _s); avDomo.setMatrixAt(i, _m4);
      for (let k = 0; k < 4; k++) { const ang = k * 1.57 + .4, d = a.s * .5; _e.set(Math.sin(t * 2 + a.f + k) * .25, 0, Math.cos(t * 1.7 + a.f + k) * .25); _q.setFromEuler(_e); _m4.compose(_v.set(a.x + Math.cos(ang) * d, y, a.z + Math.sin(ang) * d), _q, _s.set(1, a.s * (2.2 + p * .4), 1)); avTent.setMatrixAt(i * 4 + k, _m4); } });
    avDomo.instanceMatrix.needsUpdate = avTent.instanceMatrix.needsUpdate = true; }

  /* ---------- cardumes ---------- */
  const peixeG = junta(T, [new T.SphereGeometry(.5, 8, 6).scale(.45, .6, 1), new T.ConeGeometry(.35, .5, 4).rotateX(-Math.PI / 2).scale(.25, 1, 1).translate(0, 0, .62)]);
  const CARD = [[0, 12, 0, 30, .25], [-110, 8, -10, 22, -.3], [110, 14, -95, 26, .22], [40, 30, 90, 18, .35], [-40, 16, 70, 26, -.2], [60, 10, 40, 20, .3], [-60, 22, -80, 30, .18]].map(([x, y, z, r, w], k) => ({ x, y, z, r, w, f: k * 2, n: 28 }));
  const NP = CARD.reduce((s, c) => s + c.n, 0), peixes = new T.InstancedMesh(peixeG, new T.MeshStandardMaterial({ color: '#ffffff', roughness: .4 }), NP), offs = [];
  { let k = 0; CARD.forEach((c, ci) => { const cores = [['#ffe34f', '#ff9f43'], ['#49d6ce', '#219ebc'], ['#ff87ac', '#ffffff'], ['#b77be8', '#ffe34f'], ['#ff6b5e', '#ffe34f'], ['#79c64a', '#49d6ce'], ['#ffffff', '#ff87ac']][ci];
      for (let i = 0; i < c.n; i++) { offs.push([(rnd() - .5) * 6, (rnd() - .5) * 3, (rnd() - .5) * 6, rnd() * 6, ci]); peixes.setColorAt(k++, tmp.set(cores[i % 2])); } }); cena.add(peixes); }
  function animaPeixes(t) { let k = 0; const fw = new T.Vector3();
    CARD.forEach(c => { const a = t * c.w + c.f, cx = c.x + Math.cos(a) * c.r, cz = c.z + Math.sin(a) * c.r, cy = Math.max(chao(cx, cz) + 4, c.y + Math.sin(t * .3 + c.f) * 3); fw.set(-Math.sin(a) * Math.sign(c.w), 0, Math.cos(a) * Math.sign(c.w));
      const yaw = Math.atan2(-fw.x, -fw.z);
      for (let i = 0; i < c.n; i++) { const o = offs[k]; _e.set(0, yaw + Math.sin(t * 6 + o[3]) * .15, 0); _q.setFromEuler(_e);
        _v.set(cx + o[0] + Math.sin(t + o[3]) * .5, cy + o[1] + Math.sin(t * 1.3 + o[3]) * .4, cz + o[2]); if (Math.abs(_v.x - eu.x) < 8 && Math.abs(_v.z - eu.z) < 8) foraDoSub(_v); _m4.compose(_v, _q, _s.set(1, 1, 1)); peixes.setMatrixAt(k++, _m4); } });
    peixes.instanceMatrix.needsUpdate = true; }

  /* ================= personagens ================= */
  const olho = (g, x, y, z, r = .13) => { add(new T.SphereGeometry(r, 12, 10), M('#ffffff', { roughness: .2 }), x, y, z, g); add(new T.SphereGeometry(r * .55, 10, 8), M('#14141e', { roughness: .1 }), x, y, z + r * .62, g); add(new T.SphereGeometry(r * .18, 6, 5), new T.MeshBasicMaterial({ color: '#fff' }), x + r * .18, y + r * .2, z + r * .95, g); };
  const sorriso = (g, y, z, r = .15) => { const s = add(new T.TorusGeometry(r, .03, 6, 14, Math.PI), M('#5a2030'), 0, y, z, g); s.rotation.z = Math.PI; };
  const elipse = (g, mat, x, y, z, sx, sy, sz, seg = 18) => { const m = add(new T.SphereGeometry(1, seg, Math.round(seg * .7)), mat, x, y, z, g); m.scale.set(sx, sy, sz); return m; };
  function criaTita() { const g = new T.Group(), pele = M('#9ed46a');
    const cascoT = canvasTex(256, 256, (x, w) => { x.fillStyle = '#3f9b4a'; x.fillRect(0, 0, w, w); x.strokeStyle = '#2c6e35'; x.lineWidth = 7; x.fillStyle = '#58b85a';
      for (let i = -1; i < 6; i++) for (let j = -1; j < 6; j++) { const cx = i * 52 + (j % 2) * 26, cy = j * 46; x.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; x.lineTo(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24); } x.closePath(); x.fill(); x.stroke(); } });
    elipse(g, M('#ffffff', { map: cascoT }), 0, 1.1, 0, 1.25, .8, 1.4); elipse(g, M('#f3d58a'), 0, .85, 0, 1.15, .42, 1.3);
    add(new T.CylinderGeometry(.3, .36, .6, 12), pele, 0, 1.2, 1.3, g).rotation.x = 1.1; elipse(g, pele, 0, 1.45, 1.65, .55, .5, .55);
    olho(g, -.2, 1.6, 2.02); olho(g, .2, 1.6, 2.02); sorriso(g, 1.33, 2.12);
    const oc = M('#5a3a1a', { metalness: .4 }); for (const s of [-1, 1]) { const l = add(new T.TorusGeometry(.16, .025, 6, 16), oc, s * .2, 1.6, 2.15, g); } add(new T.BoxGeometry(.12, .03, .03), oc, 0, 1.62, 2.15, g);
    const bone = elipse(g, M('#8a5a2b'), 0, 1.85, 1.55, .52, .3, .52); for (const s of [-1, 1]) { add(new T.TorusGeometry(.11, .04, 6, 12), M('#ff9f43'), s * .17, 1.98, 1.98, g).rotation.x = -.4; }
    const nad = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const p = new T.Group(); p.position.set(sx * 1.05, .9, sz * .8); g.add(p); elipse(p, pele, sx * .35, 0, 0, .6, .13, .3); nad.push([p, sx, sz]); }
    g.userData.anima = t => { nad.forEach(([p, sx, sz]) => { p.rotation.z = sx * Math.sin(t * 2.6 + sz) * .45; }); };
    g.scale.setScalar(1.6); return g; }
  function criaChef() { const g = new T.Group(), pele = M('#a8775a'), creme = M('#ecd2b2');
    elipse(g, pele, 0, 1.5, 0, 1.3, 1.5, 1.2); add(new T.BoxGeometry(1.5, 1.4, .12), M('#ffffff'), 0, 1.35, 1.12, g).rotation.x = -.12;
    const avT = canvasTex(128, 128, (x) => { x.font = '84px "Segoe UI Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('🍔', 64, 70); });
    add(new T.PlaneGeometry(.6, .6), new T.MeshBasicMaterial({ map: avT, transparent: true }), 0, 1.3, 1.2, g).rotation.x = -.12;
    elipse(g, pele, 0, 3.05, .2, .85, .8, .8); for (const s of [-1, 1]) elipse(g, creme, s * .3, 2.8, .88, .42, .36, .32);
    add(new T.SphereGeometry(.18, 12, 10), M('#2a1a14'), 0, 3.08, .98, g);
    for (const s of [-1, 1]) { const d = add(new T.ConeGeometry(.09, .75, 10), M('#fffaf0', { roughness: .3 }), s * .22, 2.3, .98, g); d.rotation.x = Math.PI; }
    olho(g, -.3, 3.35, .78, .12); olho(g, .3, 3.35, .78, .12); for (const s of [-1, 1]) add(new T.BoxGeometry(.25, .05, .05), M('#5a3a24'), s * .3, 3.55, .86, g).rotation.z = s * .2;
    add(new T.CylinderGeometry(.55, .5, .55, 18), M('#ffffff'), 0, 3.95, .1, g); for (const [x, z] of [[-.3, 0], [.3, 0], [0, .25], [0, -.25]]) elipse(g, M('#ffffff'), x, 4.35, .1 + z, .38, .3, .38, 12);
    const bracos = []; for (const s of [-1, 1]) { const p = new T.Group(); p.position.set(s * 1.15, 1.9, .2); g.add(p); elipse(p, pele, s * .3, -.35, 0, .3, .62, .22); bracos.push([p, s]); }
    g.userData.anima = t => { bracos[1][0].rotation.z = .4 + Math.sin(t * 3) * .45; bracos[0][0].rotation.z = -.15 + Math.sin(t * 1.4) * .08; };
    g.scale.setScalar(1.3); return g; }
  function criaLontra() { const g = new T.Group(), pele = M('#8b5a3c'), creme = M('#f0d9b5');
    add(new T.CylinderGeometry(.55, .65, 1.7, 16), pele, 0, 1.4, 0, g); elipse(g, pele, 0, .55, 0, .65, .55, .65); elipse(g, pele, 0, 2.25, 0, .55, .5, .55);
    elipse(g, creme, 0, 1.5, .48, .42, .75, .2); elipse(g, pele, 0, 2.75, .1, .6, .55, .58); elipse(g, creme, 0, 2.62, .5, .42, .32, .25);
    for (const s of [-1, 1]) add(new T.SphereGeometry(.15, 10, 8), pele, s * .45, 3.18, 0, g);
    add(new T.SphereGeometry(.1, 10, 8), M('#2a1a14'), 0, 2.72, .76, g); olho(g, -.2, 2.9, .58, .11); olho(g, .2, 2.9, .58, .11); sorriso(g, 2.56, .74, .12);
    for (const s of [-1, 1]) for (const y of [-.04, .04]) add(new T.BoxGeometry(.4, .015, .015), M('#ffffff'), s * .28, 2.66 + y, .72, g).rotation.z = s * y * 3;
    for (const s of [-1, 1]) { const o = add(new T.TorusGeometry(.15, .045, 8, 16), M('#ff9f43', { metalness: .3 }), s * .2, 3.13, .48, g); o.rotation.x = -.45; const l = add(new T.CircleGeometry(.12, 14), M('#49d6ce', { emissive: '#1f8a90', emissiveIntensity: .5, roughness: .1 }), s * .2, 3.13, .49, g); l.rotation.x = -.45; }
    add(new T.TorusGeometry(.62, .07, 8, 24), M('#5a3a24'), 0, 1.0, 0, g).rotation.x = Math.PI / 2; add(new T.BoxGeometry(.2, .18, .08), M('#ffcf28', { metalness: .5 }), 0, 1.0, .64, g);
    add(new T.BoxGeometry(.08, .4, .06), M('#b8c0c8', { metalness: .7 }), .45, .82, .45, g);
    const cauda = add(new T.ConeGeometry(.28, 1.6, 10), pele, 0, .45, -.9, g); cauda.rotation.x = -1.9;
    const bracos = []; for (const s of [-1, 1]) { const p = new T.Group(); p.position.set(s * .55, 1.95, .25); g.add(p); elipse(p, pele, s * .1, -.3, .1, .16, .45, .16); bracos.push(p); }
    g.userData.anima = t => { cauda.rotation.z = Math.sin(t * 2) * .3; bracos[1].rotation.x = -.6 + Math.sin(t * 2.4) * .5; };
    g.scale.setScalar(1.4); return g; }
  function criaFaisca() { const g = new T.Group(), mat = M('#7ff5ea', { emissive: '#29b8b0', emissiveIntensity: .7, roughness: .35 }), bar = M('#c6fff8', { emissive: '#49d6ce', emissiveIntensity: .5 });
    const pts = [[0, 2.2, 0, .38], [0, 1.9, -.06, .3], [0, 1.58, .05, .42], [0, 1.18, .12, .45], [0, .82, .05, .36], [0, .52, -.12, .27]];
    pts.forEach(([x, y, z, r]) => add(new T.SphereGeometry(r, 14, 10), mat, x, y, z, g)); elipse(g, bar, 0, 1.38, .3, .3, .45, .2);
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 1.6, r = .3 * (1 - i / 12); add(new T.SphereGeometry(.22 * (1 - i / 11), 10, 8), mat, 0, .3 + Math.cos(a) * r - .02, -.35 - Math.sin(a) * r * 1.1 + .3 * (i / 9), g); }
    const foc = add(new T.CylinderGeometry(.08, .12, .55, 10), mat, 0, 2.13, .42, g); foc.rotation.x = Math.PI / 2; add(new T.SphereGeometry(.1, 8, 6), mat, 0, 2.13, .7, g);
    for (let i = 0; i < 3; i++) add(new T.ConeGeometry(.07, .25, 6), bar, (i - 1) * .12, 2.6, -.05, g);
    olho(g, -.22, 2.28, .2, .14); olho(g, .22, 2.28, .2, .14); for (const s of [-1, 1]) add(new T.SphereGeometry(.07, 8, 6), M('#ff87ac'), s * .3, 2.08, .22, g);
    const bat = add(new T.CircleGeometry(.4, 14, 0, Math.PI), new T.MeshStandardMaterial({ color: '#ffb3e6', emissive: '#ff87ac', emissiveIntensity: .4, transparent: true, opacity: .8, side: T.DoubleSide }), 0, 1.3, -.32, g); bat.rotation.set(0, Math.PI / 2, Math.PI / 2);
    const luz = new T.PointLight('#7ff5ea', 2.2, 14, 1.5); luz.position.set(0, 1.5, .6); g.add(luz);
    g.userData.anima = t => { bat.rotation.y = Math.PI / 2 + Math.sin(t * 14) * .35; };
    return g; }
  let rotulosOn = false; const rotulo = (txt, cor = '#142d59') => { const t = canvasTex(512, 96, (x, w, h) => { x.font = '900 46px Nunito,system-ui,"Segoe UI Emoji",sans-serif'; const lw = Math.min(w - 8, x.measureText(txt).width + 44); x.fillStyle = 'rgba(255,255,255,.92)'; rr(x, (w - lw) / 2, 8, lw, h - 16, 36); x.fill(); x.fillStyle = cor; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2 + 2); });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.scale.set(5.6, 1.05, 1); s.renderOrder = 10; rotulos.push(s); s.userData.perto = 15; return s; };
  const rotulos = [];
  const emojiSprite = (e, tamanho = 1.6) => { const t = canvasTex(128, 128, (x) => { x.font = '96px "Segoe UI Emoji","Apple Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, 64, 72); });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.scale.set(tamanho, tamanho, 1); s.renderOrder = 11; return s; };
  const npc = {}; for (const [id, f] of [['tita', criaTita], ['chef', criaChef], ['lontra', criaLontra]]) {
    const P = PERS[id], g = f(), y = id === 'chef' ? .5 : 2.5; g.position.set(P.x, y, P.z); cena.add(g);
    const nm = rotulo(P.ic + ' ' + P.n); nm.position.y = id === 'chef' ? 4.4 : 3.3; g.add(nm); nm.scale.multiplyScalar(1 / g.scale.x);
    const marca = emojiSprite('❗', 1.3); marca.position.y = nm.position.y + .9; marca.scale.multiplyScalar(1 / g.scale.x); g.add(marca);
    npc[id] = { id, g, y, P, marca, olha: 0 }; }

  /* ================= construções da Vila Maré-Lume ================= */
  const solidos = []; /* {x, z, r, h}: o submarino não atravessa */
  const placa = (l1, l2, cor = '#ffcf28', w = 6, h = 2.3) => { const t = canvasTex(512, 200, (x, W, H) => { x.fillStyle = cor; rr(x, 6, 6, W - 12, H - 12, 34); x.fill(); x.lineWidth = 8; x.strokeStyle = '#142d59'; x.stroke(); x.fillStyle = '#142d59'; x.textAlign = 'center'; x.textBaseline = 'middle';
      let fs = 92; x.font = `900 ${fs}px Nunito,system-ui,"Segoe UI Emoji",sans-serif`; const lw = x.measureText(l1).width; if (lw > W - 50) { fs = Math.floor(fs * (W - 50) / lw); x.font = `900 ${fs}px Nunito,system-ui,"Segoe UI Emoji",sans-serif`; } x.fillText(l1, W / 2, H / 2 + 4); });
    const g = new T.Group(), m = new T.MeshBasicMaterial({ map: t }); g.add(new T.Mesh(new T.PlaneGeometry(w, h), m)); const tr = new T.Mesh(new T.PlaneGeometry(w, h), m); tr.rotation.y = Math.PI; g.add(tr); return g; };
  /* estação de chegada: plataforma, arcos e o tubo de vidro que sobe até o píer */
  { const g = new T.Group(); g.position.set(DOCA.x, 0, DOCA.z); cena.add(g);
    add(new T.CylinderGeometry(7, 7.5, .8, 32), caustica(M('#cfd8e3', { metalness: .3 })), 0, .4, 0, g); add(new T.TorusGeometry(7, .25, 8, 40), M('#ffcf28', { emissive: '#7a5a00', emissiveIntensity: .4 }), 0, .85, 0, g).rotation.x = Math.PI / 2;
    for (const a of [0, 1, 2]) { const ar = add(new T.TorusGeometry(5, .35, 10, 30, Math.PI), M('#ffcf28', { metalness: .4, roughness: .35 }), 0, .8, 0, g); ar.rotation.y = a * Math.PI / 3; }
    const tubo = add(new T.CylinderGeometry(2.4, 2.4, SUP - 8, 24, 1, true), new T.MeshStandardMaterial({ color: '#bff3ff', transparent: true, opacity: .22, roughness: .05, metalness: .1, side: T.DoubleSide, depthWrite: false }), 0, (SUP - 8) / 2 + 8, 0, g);
    for (let y = 10; y < SUP; y += 8) add(new T.TorusGeometry(2.5, .14, 6, 24), M('#ffcf28', { metalness: .5 }), 0, y, 0, g).rotation.x = Math.PI / 2;
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; add(new T.SphereGeometry(.28, 10, 8), new T.MeshBasicMaterial({ color: i % 2 ? '#ffe34f' : '#7ff5ea' }), Math.cos(a) * 6.6, 1, Math.sin(a) * 6.6, g); }
    const p = placa('🫧 Porto', '', '#7ff5ea', 7, 2.6); p.position.set(0, 10.5, -3.2); p.rotation.y = Math.PI; g.add(p); }
  /* praça com fonte de bolhas */
  const fonte = { x: 0, z: 0 }; { add(new T.CylinderGeometry(4, 4.6, 1.2, 28), caustica(M('#ff87ac')), 0, .6, 0); add(new T.CylinderGeometry(3.3, 3.3, .3, 28), M('#49d6ce', { emissive: '#1f8a90', emissiveIntensity: .4, roughness: .1 }), 0, 1.15, 0);
    add(new T.CylinderGeometry(.6, .9, 4, 12), caustica(M('#ffe34f')), 0, 3, 0); add(new T.SphereGeometry(1.2, 16, 12), M('#ff9f43'), 0, 5.4, 0); solidos.push({ x: 0, z: 0, r: 4.6, h: 7 });
    const pl = [['🍔 Lanchonete', PERS.chef], ['🐢 Escola', PERS.tita], ['🔧 Oficina', PERS.lontra], ['🎐 Águas-vivas', LUG.agua], ['🌿 Algas', LUG.alga], ['⚓ Navio', LUG.nau]];
    pl.forEach(([t, L], i) => { const a = Math.atan2(L.x, L.z), s = placa(t, '', ['#ffe34f', '#79c64a', '#ff9f43', '#ff87ac', '#8fd15a', '#b77be8'][i], 3.4, 1); s.position.set(Math.sin(a) * 1.6, 6.8 + (i % 3) * .9 + (i > 2 ? .45 : 0), Math.cos(a) * 1.6); s.rotation.y = a + Math.PI / 2; cena.add(s); }); }
  /* lanchonete Concha Dourada: uma concha em espiral gigante */
  { const L = PERS.chef, g = new T.Group(); g.position.set(L.x, 0, L.z + 12); cena.add(g); const cor = ['#ffc4a8', '#ffb08f', '#ff9fae', '#ffd7c2'];
    for (let i = 0; i < 9; i++) { const r = 6.2 - i * .62, t = add(new T.TorusGeometry(r, 1.25 - i * .09, 14, 36), caustica(M(cor[i % 4], { roughness: .45 })), 0, 1.2 + i * 1.25, 0, g); t.rotation.x = Math.PI / 2; t.scale.z = 1.4; }
    add(new T.ConeGeometry(.6, 2.2, 16), M('#ffd7c2'), 0, 13.2, 0, g); add(new T.CylinderGeometry(5.6, 6.2, 2.4, 32), caustica(M('#fff1e6')), 0, 1.2, 0, g);
    const porta = add(new T.CircleGeometry(2.2, 24), M('#5a2d1a'), 0, 2.2, -6.25, g); porta.rotation.y = Math.PI; add(new T.TorusGeometry(2.2, .3, 8, 24), M('#ffcf28', { metalness: .5 }), 0, 2.2, -6.3, g);
    add(new T.BoxGeometry(5, 1.2, 1.4), M('#ffcf28'), 0, .6, -7.4, g);
    const p = placa('🍔 Lanchonete', '', '#ffcf28', 8, 3); p.position.set(0, 6, -7.4); p.rotation.y = Math.PI; g.add(p);
    for (const [x, z] of [[-9, -7], [9, -7], [-10, 0]]) { add(new T.CylinderGeometry(1.1, 1.1, .2, 16), M('#ffffff'), x, 1.6, z, g); add(new T.CylinderGeometry(.15, .15, 1.6, 8), M('#cccccc'), x, .8, z, g);
      add(new T.SphereGeometry(1.8, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M('#ff87ac'), x, 3.6, z, g); add(new T.CylinderGeometry(.08, .08, 2, 6), M('#ffffff'), x, 2.6, z, g); }
    solidos.push({ x: L.x, z: L.z + 12, r: 7, h: 14 }); }
  /* escola de pilotagem: prédio com telhado de casco de tartaruga e arco de largada */
  { const L = PERS.tita, g = new T.Group(); g.position.set(L.x, 0, L.z - 9); cena.add(g);
    add(new T.BoxGeometry(12, 6, 9), caustica(M('#cdeffd')), 0, 3, 0, g); for (let i = -2; i <= 2; i++) add(new T.BoxGeometry(1.4, 1.4, .2), M('#219ebc', { emissive: '#0d5f73', emissiveIntensity: .4 }), i * 2.3, 3.6, 4.55, g);
    const teto = add(new T.SphereGeometry(7.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M('#3f9b4a'), 0, 6, 0, g); teto.scale.set(1, .55, .8);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(new T.CylinderGeometry(1.1, 1.1, .3, 6), M('#58b85a'), Math.cos(a) * 3.6, 8.4, Math.sin(a) * 2.6, g).rotation.x = .3; }
    add(new T.BoxGeometry(2.4, 3.4, .3), M('#2c5d8a'), 0, 1.7, 4.6, g);
    const p = placa('🐢 Escola', '', '#79c64a', 8, 3); p.position.set(0, 11.5, 2); g.add(p);
    const xadrez = canvasTex(256, 64, (x) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#111' : '#fff'; x.fillRect(i * 16, j * 16, 16, 16); } });
    for (const s of [-1, 1]) add(new T.CylinderGeometry(.35, .35, 8, 10), M('#ff3b4e'), L.x + s * 5 - g.position.x, 4, 14, g); add(new T.BoxGeometry(10.6, 1.4, .4), M('#ffffff', { map: xadrez }), L.x - g.position.x, 8, 14, g);
    for (let i = 0; i < 6; i++) { const c = add(new T.ConeGeometry(.5, 1.3, 12), M(i % 2 ? '#ffffff' : '#ff7a3d'), -7 + i * 2.8, .65, 9.5, g); }
    solidos.push({ x: L.x, z: L.z - 9, r: 7.2, h: 11 }); }
  /* oficina da Professora Lontra: torre de barris com hélice */
  const helice = new T.Group(); { const L = PERS.lontra, g = new T.Group(); g.position.set(L.x, 0, L.z - 7); cena.add(g);
    [['#ff9f43', 5, 5], ['#49d6ce', 4.2, 4.5], ['#ffe34f', 3.4, 4]].reduce((y, [c, r, h]) => { add(new T.CylinderGeometry(r, r, h, 24), caustica(M(c, { metalness: .2 })), 0, y + h / 2, 0, g); add(new T.TorusGeometry(r, .22, 8, 32), M('#5a6470', { metalness: .7 }), 0, y + h, 0, g).rotation.x = Math.PI / 2; return y + h; }, 0);
    const jan = add(new T.CircleGeometry(1.4, 24), M('#7ff5ea', { emissive: '#29b8b0', emissiveIntensity: .7 }), 0, 6.8, 4.25, g); add(new T.TorusGeometry(1.4, .25, 8, 24), M('#c99a3a', { metalness: .6 }), 0, 6.8, 4.27, g);
    for (let i = 0; i < 2; i++) { const e = add(new T.TorusGeometry(1.2 - i * .4, .3, 6, 10), M('#8d99a6', { metalness: .7, roughness: .3 }), 4.8 - i * 1.4, 3 + i * 2, 2.5, g); e.userData.gira = i ? -1 : 1; helice.userData.engr = (helice.userData.engr || []).concat(e); }
    helice.position.set(0, 14.4, 0); g.add(helice); add(new T.CylinderGeometry(.2, .2, 1.4, 8), M('#5a6470'), 0, -.6, 0, helice);
    for (let i = 0; i < 3; i++) { const p = add(new T.BoxGeometry(.5, .1, 4), M('#ff3b4e'), 0, 0, 0, helice); p.rotation.y = i * Math.PI * 2 / 3; p.position.set(Math.sin(p.rotation.y) * 2, 0, Math.cos(p.rotation.y) * 2); }
    const p = placa('🔧 Oficina', '', '#ff9f43', 7, 2.6); p.position.set(0, 3, 5.2); g.add(p);
    solidos.push({ x: L.x, z: L.z - 7, r: 5.2, h: 15 }); }
  /* casinhas de blocos */
  [[-20, 24, '#ff87ac', '#b77be8'], [22, 20, '#ffe34f', '#ff6b5e'], [-46, 30, '#49d6ce', '#ffcf28'], [46, 6, '#b77be8', '#ffe34f'], [-10, -48, '#79c64a', '#ff87ac']].forEach(([x, z, c1, c2], i) => {
    const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = Math.atan2(-x, -z); cena.add(g);
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) { if (a === 1 && c === 1) continue; add(new T.BoxGeometry(2, 2, 2), caustica(M((a + b + c) % 2 ? c1 : new T.Color(c1).multiplyScalar(.88).getStyle())), (a - 1) * 2, 1 + b * 2, (c - 1) * 2, g); }
    const teto = add(new T.ConeGeometry(4.8, 3.2, 4), M(c2), 0, 7.6, 0, g); teto.rotation.y = Math.PI / 4;
    const j = add(new T.CircleGeometry(.65, 18), M('#bff3ff', { emissive: '#7ff5ea', emissiveIntensity: .5 }), 0, 3.2, 3.03, g); add(new T.TorusGeometry(.65, .12, 6, 18), M('#ffffff'), 0, 3.2, 3.05, g);
    add(new T.BoxGeometry(1.3, 1.8, .1), M('#5a3a24'), 0, .9, 3.03, g);
    solidos.push({ x, z, r: 4.2, h: 9 }); });

  /* ---------- navio afundado e o baú ---------- */
  const bau = { abre: 0, aberto: S.m > 8 }; { const g = new T.Group(), y0 = chao(LUG.nau.x, LUG.nau.z); g.position.set(LUG.nau.x, y0, LUG.nau.z); g.rotation.set(.12, .7, .22); cena.add(g);
    const mad = caustica(M('#7a5230', { roughness: .9 })), madC = caustica(M('#9a6a3c', { roughness: .9 }));
    for (let i = 0; i < 9; i++) { const w = 7 - Math.abs(i - 4) * .9; add(new T.BoxGeometry(w, .9, 2.4), i % 2 ? mad : madC, 0, 1 + i * .02, -10 + i * 2.4, g); for (const s of [-1, 1]) { const l = add(new T.BoxGeometry(.5, 3.6, 2.4), i % 2 ? madC : mad, s * w / 2, 2.6, -10 + i * 2.4, g); l.rotation.z = -s * .18; } }
    add(new T.BoxGeometry(6, 3, 4), madC, 0, 3.5, 7, g); add(new T.CylinderGeometry(.35, .45, 12, 8), mad, 0, 7, -2, g).rotation.z = .5;
    const vela = add(new T.PlaneGeometry(5, 4, 4, 4), M('#efe2c3', { side: T.DoubleSide, roughness: 1 }), 2.4, 9, -2, g); vela.rotation.z = .5;
    for (const [x, z] of [[-6, 4], [-7, 6], [7, -4]]) add(new T.CylinderGeometry(.8, .8, 1.6, 12), mad, x, .8, z, g);
    const anc = new T.Group(); anc.position.set(9, .4, 6); g.add(anc); add(new T.CylinderGeometry(.18, .18, 3, 8), M('#5a6470', { metalness: .7 }), 0, 1.5, 0, anc); add(new T.TorusGeometry(1.1, .18, 8, 16, Math.PI), M('#5a6470', { metalness: .7 }), 0, .9, 0, anc).rotation.z = Math.PI;
    solidos.push({ x: LUG.nau.x, z: LUG.nau.z, r: 10, h: y0 + 8 }); }
  { const g = new T.Group(), y0 = chao(BAU.x, BAU.z); g.position.set(BAU.x, y0 + .5, BAU.z); g.rotation.y = -.5; cena.add(g); bau.g = g; bau.y = y0 + .5;
    const ouro = M('#ffcf28', { metalness: .7, roughness: .3 }), mad = M('#8a4a22');
    add(new T.BoxGeometry(3, 1.6, 2), mad, 0, .8, 0, g); for (const x of [-1.2, 1.2]) add(new T.BoxGeometry(.2, 1.65, 2.05), ouro, x, .8, 0, g);
    const tampa = new T.Group(); tampa.position.set(0, 1.6, -1); g.add(tampa); bau.tampa = tampa;
    const t = add(new T.CylinderGeometry(1, 1, 3, 16, 1, false, 0, Math.PI), mad, 0, 0, 1, tampa); t.rotation.z = Math.PI / 2; t.rotation.y = Math.PI / 2; t.scale.set(1, 1, 1);
    add(new T.BoxGeometry(.5, .6, .2), ouro, 0, .1, 2.05, tampa);
    const brilho = add(new T.SphereGeometry(.9, 16, 12), new T.MeshBasicMaterial({ color: '#fff3a0', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false }), 0, 1.6, 0, g); bau.brilho = brilho;
    const ovo = add(new T.SphereGeometry(.6, 18, 14), new T.MeshStandardMaterial({ map: canvasTex(128, 128, (x) => { x.fillStyle = '#c6fff8'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 14; i++) { x.fillStyle = ['#ff87ac', '#ffe34f', '#b77be8'][i % 3]; x.beginPath(); x.arc(Math.random() * 128, Math.random() * 128, 6 + Math.random() * 8, 0, 7); x.fill(); } }), emissive: '#49d6ce', emissiveIntensity: .35 }), 0, 1.4, 0, g); ovo.scale.set(.85, 1.1, .85); ovo.visible = false; bau.ovo = ovo;
    if (bau.aberto) tampa.rotation.x = -1.9; }

  /* ---------- argolas, conchas douradas, pérolas e moedas ---------- */
  const aneis = ANEIS.map(([x, h, z], i) => { const y = chao(x, z) + h, m = add(new T.TorusGeometry(3.2, .38, 12, 36), new T.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffcf28', emissiveIntensity: 0, transparent: true, opacity: .55 }), x, y, z);
    const n = ANEIS[i + 1] || ANEIS[0]; m.lookAt(n[0], chao(n[0], n[2]) + n[1], n[2]); return { m, pos: new T.Vector3(x, y, z) }; });
  const farolT = canvasTex(64, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,1)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256); });
  const coluna = cor => { const m = new T.Mesh(new T.CylinderGeometry(.6, .9, 40, 12, 1, true), new T.MeshBasicMaterial({ map: farolT, color: cor, transparent: true, opacity: .5, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); m.position.y = 20; return m; };
  const conchaG = junta(T, [new T.SphereGeometry(1, 16, 8, 0, Math.PI, 0, Math.PI / 2).scale(1, .35, 1), new T.CylinderGeometry(.25, .35, .3, 8).translate(0, 0, .1)]);
  const conchas = CONCHAS.map(([x, z], i) => { const g = new T.Group(); g.position.set(x, chao(x, z) + 1.6, z); cena.add(g); const m = add(conchaG, M('#ffcf28', { metalness: .75, roughness: .25, emissive: '#7a5a00', emissiveIntensity: .35, side: T.DoubleSide }), 0, 0, 0, g); m.rotation.x = -1.1; m.scale.setScalar(1.1);
    const c = coluna('#ffe34f'); g.add(c); return { g, c, i, pos: g.position }; });
  const perolas = PEROLAS.map(([x, z], i) => { const g = new T.Group(); g.position.set(x, chao(x, z) + .5, z); cena.add(g); const mat = M('#b77be8', { roughness: .4 });
    add(new T.SphereGeometry(1.3, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat, 0, 0, 0, g).scale.y = .5; const tp = new T.Group(); tp.position.set(0, 0, -1.25); g.add(tp); const t = add(new T.SphereGeometry(1.3, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat, 0, 0, 1.25, tp); t.scale.y = .5;
    const p = add(new T.SphereGeometry(.45, 18, 14), M('#fff5fb', { emissive: '#ffb3e6', emissiveIntensity: .7, roughness: .1 }), 0, .45, 0, g); const c = coluna('#ffb3e6'); g.add(c); return { g, tp, p, c, i, pos: g.position }; });
  const moedaPos = []; { let s2 = 4242; const r2 = () => { s2 = (Math.imul(1664525, s2) + 1013904223) >>> 0; return s2 / 4294967296; };
    while (moedaPos.length < 50) { const a = r2() * 7, r = 25 + Math.sqrt(r2()) * 175, x = Math.cos(a) * r, z = Math.sin(a) * r; if (livreM(x, z, 3)) moedaPos.push([x, chao(x, z) + 2 + r2() * 4, z]); } }
  const moedas = new T.InstancedMesh(new T.CylinderGeometry(.7, .7, .18, 20), new T.MeshStandardMaterial({ color: '#ffcf28', metalness: .8, roughness: .25, emissive: '#7a5a00', emissiveIntensity: .45 }), moedaPos.length); cena.add(moedas);
  function animaMoedas(t) { moedaPos.forEach(([x, y, z], i) => { const tem = !S.moedas.includes(i); _e.set(Math.PI / 2, t * 2 + i, 0); _q.setFromEuler(_e); _m4.compose(_v.set(x, y + Math.sin(t * 2 + i) * .2, z), _q, _s.setScalar(tem ? 1 : 0)); moedas.setMatrixAt(i, _m4); }); moedas.instanceMatrix.needsUpdate = true; }

  /* ================= o submarino ================= */
  const corSub = () => COR_SUB[0];
  function criaSub(cor) { const g = new T.Group(), m = ctx.subModelo ? ctx.subModelo(T) : new T.Mesh(new T.CapsuleGeometry(1, 2.4, 6, 12).rotateX(Math.PI / 2), M('#ffcf28')); g.add(m);
    const pinta = c => m.traverse(o => { if (o.isMesh && o.material && o.userData.pinta !== false) { if (o.userData.base == null) o.userData.base = o.material.color.getHexString() === 'ffcf28'; if (o.userData.base) { if (!o.userData.prop) { o.material = o.material.clone(); o.userData.prop = true; } o.material.color.set(c); } } });
    pinta(cor); g.userData.pinta = pinta;
    const hel = new T.Group(); hel.position.set(0, .05, 2.35); g.add(hel); for (let i = 0; i < 3; i++) { const p = add(new T.BoxGeometry(.18, .85, .06), M('#b77622', { metalness: .6 }), 0, 0, 0, hel); p.rotation.z = i * Math.PI * 2 / 3; p.position.set(Math.sin(-p.rotation.z) * .38, Math.cos(p.rotation.z) * .38, 0); }
    g.userData.hel = hel;
    const luz = new T.SpotLight('#fff6d0', 0, 45, .45, .5, 1); luz.position.set(0, .1, -2); luz.target.position.set(0, -2, -14); g.add(luz, luz.target); g.userData.farol = luz;
    const cone = add(new T.ConeGeometry(3.2, 12, 20, 1, true), new T.MeshBasicMaterial({ color: '#fff6d0', transparent: true, opacity: .07, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }), 0, -.6, -8, g); cone.rotation.x = -Math.PI / 2 + .12; cone.visible = false; g.userData.cone = cone;
    return g; }
  const eu = { x: DOCA.x, y: 5, z: DOCA.z, yaw: 0, v: 0, vy: 0, vr: 0, roll: 0, pitch: 0, turbo: 0 };
  const subG = criaSub(corSub()); cena.add(subG);
  const fwd = new T.Vector3(); const frente = (yaw, o = fwd) => o.set(-Math.sin(yaw), 0, -Math.cos(yaw));
  let faisca = null; function poeFaisca() { if (faisca) return; faisca = criaFaisca(); faisca.scale.setScalar(.85); faisca.position.set(eu.x + 3, eu.y + 1, eu.z); cena.add(faisca); }
  if (S.faisca) poeFaisca();
  function ligaFarol(on) { const l = subG.userData.farol; l.intensity = on ? 60 : 0; subG.userData.cone.visible = on; $('[data-k="luz"]').classList.toggle('on', on); farolOn = on; }
  let farolOn = false;

  /* ================= a cabine por dentro: 4 lugares (o da frente à esquerda pilota) ================= */
  /* fileira de trás um degrau mais alta, como num cinema, para quem senta atrás ver a janela da frente */
  const LUGARES = [{ x: -.4, z: -.32, y: -.27 }, { x: .4, z: -.32, y: -.27 }, { x: -.4, z: .7, y: -.13 }, { x: .4, z: .7, y: -.13 }];
  const CAB_ESC = 1.45, AV_ESC = .45, OLHO = .34;
  function criaCabine() { const g = new T.Group(); g.visible = false; cena.add(g);
    /* casco por dentro, com buracos de verdade nas janelas (dá para ver o mar) */
    const JAN = [[-1, -.85], [-1, 0], [-1, .85], [1, -.85], [1, 0], [1, .85]];
    let geo = new T.SphereGeometry(1, 160, 96); geo.scale(1.0, .88, 2.06); geo = geo.toNonIndexed(); const pa = geo.attributes.position, keep = [];
    for (let i = 0; i < pa.count; i += 3) { let cx = 0, cy = 0, cz = 0; for (let k = 0; k < 3; k++) { cx += pa.getX(i + k) / 3; cy += pa.getY(i + k) / 3; cz += pa.getZ(i + k) / 3; }
      let fura = cz < -1.45 && Math.hypot(cx, cy - .05) < .5; for (const [sx, z] of JAN) if (cx * sx > .7 && Math.hypot(cy - .12, cz - z) < .25) fura = true;
      if (!fura) for (let k = 0; k < 3; k++) keep.push(pa.getX(i + k), pa.getY(i + k), pa.getZ(i + k)); }
    const g2 = new T.BufferGeometry(); g2.setAttribute('position', new T.Float32BufferAttribute(keep, 3)); g2.computeVertexNormals();
    const parede = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#ffd95a'; x.fillRect(0, 0, w, h); x.fillStyle = '#f2c23c'; for (let i = 0; i < 16; i++) x.fillRect(i * 32, 0, 3, h); x.fillStyle = '#c98f2a'; for (let i = 0; i < 16; i++) for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(i * 32 + 8, k * 44 + 20, 3, 0, 7); x.fill(); } });
    add(g2, M('#ffffff', { map: parede, side: T.BackSide, roughness: .55, metalness: .15 }), 0, 0, 0, g);
    const ouro = M('#c9892c', { metalness: .6, roughness: .35 }), vidro = new T.MeshPhysicalMaterial({ color: '#bff4ff', transparent: true, opacity: .14, roughness: .05, depthWrite: false, side: T.DoubleSide });
    /* aro e vidro bem em cima da parede curva (senão aparecem as pontas do buraco) */
    for (const [sx, z] of JAN) { const x = sx * (Math.sqrt(Math.max(0, 1 - (z / 2.06) ** 2 - (.12 / .88) ** 2)) - .015), nrm = new T.Vector3(x, .12 / .7744, z / 4.2436).normalize(), alvoN = new T.Vector3(x, .12, z).add(nrm);
      const a = add(new T.TorusGeometry(.29, .075, 10, 32), ouro, x, .12, z, g); a.lookAt(alvoN); const v = add(new T.CircleGeometry(.3, 28), vidro, x, .12, z, g); v.lookAt(alvoN); }
    { const a = add(new T.TorusGeometry(.55, .1, 10, 40), ouro, 0, .05, -1.6, g); const v = add(new T.CircleGeometry(.56, 36), vidro, 0, .05, -1.64, g); }
    /* chão, painel, volante e alavancas */
    add(new T.BoxGeometry(1.5, .06, 3.3), M('#9a6a3c', { roughness: .8 }), 0, -.5, .05, g); add(new T.BoxGeometry(1.4, .14, .9), M('#8a5d33', { roughness: .8 }), 0, -.43, .75, g);
    const painel = add(new T.BoxGeometry(1.3, .26, .3), M('#2d4a63', { roughness: .4, metalness: .3 }), 0, -.36, -1.22, g); painel.rotation.x = -.5;
    const tela = canvasTex(256, 96, (x, w, h) => { x.fillStyle = '#062b2b'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7fffd4'; x.lineWidth = 3; x.beginPath(); x.arc(60, 48, 34, 0, 7); x.stroke(); x.beginPath(); x.arc(60, 48, 16, 0, 7); x.stroke(); x.fillStyle = '#ffe34f'; x.fillRect(120, 22, 110, 12); x.fillStyle = '#7fffd4'; x.fillRect(120, 46, 80, 12); x.fillStyle = '#ff87ac'; x.fillRect(120, 70, 50, 12); });
    const tl = add(new T.PlaneGeometry(.5, .19), new T.MeshBasicMaterial({ map: tela, toneMapped: false }), .3, -.27, -1.1, g); tl.rotation.x = -.5;
    const vol = new T.Group(); vol.position.set(-.4, -.2, -.82); vol.rotation.x = -1.05; g.add(vol); add(new T.TorusGeometry(.13, .02, 8, 26), M('#c0392b', { roughness: .4 }), 0, 0, 0, vol); for (let i = 0; i < 3; i++) { const r = add(new T.BoxGeometry(.24, .016, .016), M('#7a2a1f'), 0, 0, 0, vol); r.rotation.z = i * Math.PI / 3; }
    g.userData.volante = vol;
    const bt = ['#ff5f5f', '#ffe34f', '#49d6ce', '#79c64a']; bt.forEach((c, i) => { const b = add(new T.SphereGeometry(.035, 10, 8), new T.MeshBasicMaterial({ color: c, toneMapped: false }), -.55 + i * .09 + (i > 1 ? .55 : 0), -.24, -1.13, g); b.userData.pisca = i; });
    /* bancos */
    const banco = [M('#e0473a'), M('#2f8fd8'), M('#2f8fd8'), M('#2f8fd8')];
    LUGARES.forEach((L, i) => { add(new T.BoxGeometry(.44, .1, .4), banco[i], L.x, L.y - .05, L.z, g); const ct = add(new T.BoxGeometry(.44, .3, .08), banco[i], L.x, L.y + .13, L.z + .21, g); ct.rotation.x = .12; add(new T.CylinderGeometry(.04, .05, L.y + .4, 8), ouro, L.x, (L.y - .1 - .5) / 2 + .05, L.z, g); });
    /* periscópio descendo do teto (dá para tocar nele) */
    const peri = new T.Group(); peri.position.set(0, 0, 1.2); peri.rotation.y = Math.PI; g.add(peri);
    add(new T.CylinderGeometry(.06, .06, .5, 14), ouro, 0, .58, 0, peri); add(new T.CylinderGeometry(.09, .09, .16, 14), ouro, 0, .3, 0, peri);
    const oc = add(new T.BoxGeometry(.16, .12, .18), M('#d6a03a', { metalness: .55, roughness: .3 }), 0, .26, -.08, peri); for (const sx of [-1, 1]) add(new T.CylinderGeometry(.025, .025, .16, 8), M('#5a3a10'), sx * .14, .26, 0, peri).rotation.z = Math.PI / 2;
    add(new T.CircleGeometry(.045, 16), new T.MeshBasicMaterial({ color: '#7fffd4', toneMapped: false }), 0, .27, -.171, peri).rotation.y = Math.PI;
    g.userData.peri = peri;
    const luz = new T.PointLight('#ffe9b8', 2.2, 4.5, 1.2); luz.position.set(0, .6, -.1); g.add(luz);
    add(new T.SphereGeometry(.07, 12, 8), new T.MeshBasicMaterial({ color: '#fff3c4', toneMapped: false }), 0, .78, -.5, g);
    g.scale.setScalar(CAB_ESC); return g; }
  const cab = criaCabine();
  /* bichos e peixes não entram no submarino: empurra para fora de um ovo em volta dele */
  const OVO = (() => { const b = new T.Box3().setFromObject(cab), b2 = new T.Box3().setFromObject(subG), sz = new T.Vector3(), s2 = new T.Vector3(); b.getSize(sz); b2.getSize(s2); return { lx: Math.max(sz.x, s2.x) / 2 + 1.1, ly: Math.max(sz.y, s2.y) / 2 + .9, lz: Math.max(sz.z, s2.z) / 2 + 1.1 }; })();
  const _ov = new T.Vector3();
  function foraDoSub(p) { const dx = p.x - subG.position.x, dy = p.y - subG.position.y, dz = p.z - subG.position.z, c = Math.cos(eu.yaw), s = Math.sin(eu.yaw);
    const lx = dx * c - dz * s, lz = dx * s + dz * c, k = Math.hypot(lx / OVO.lx, dy / OVO.ly, lz / OVO.lz); if (k >= 1 || k < 1e-4) return false;
    const f = 1 / k; const nx = lx * f, nz = lz * f; p.x = subG.position.x + nx * c + nz * s; p.z = subG.position.z - nx * s + nz * c; p.y = subG.position.y + dy * f; return true; }
  /* ================= um submarino só, de todo mundo (como o gira-gira, a lua e o balão) =================
     Quem está no fundo do mar está dentro dele. Banco 0 pilota; os outros 3 passeiam. Quem pilota manda a posição. */
  const tripu = {}; let meuLugar = Math.max(0, Math.min(3, Number.isInteger(ctx.lugar) ? ctx.lugar : 0)); const olhar = { y: 0, p: -.05, solto: 0 };
  const euU = rede ? rede.eu : 'eu';
  const nomeDe = (n, u) => rede ? rede.nome(n, u) : (n || u);
  const avs = {};
  function avatarDe(u) { if (avs[u]) return avs[u]; let B = null;
    try { B = ctx.av && ctx.av.monta ? ctx.av.monta(u) : null; } catch (e) { B = null; }
    if (!B) { const g = new T.Group(); add(new T.CapsuleGeometry(.2, .35, 4, 10), M('#ff87ac'), 0, .35, 0, g); const cabeca = add(new T.SphereGeometry(.2, 14, 10), M('#f2c79c'), 0, .82, 0, g); B = { g, cab: cabeca, fake: true }; }
    B.g.scale.setScalar(AV_ESC); cab.add(B.g); avs[u] = B; return B; }
  const ocupados = () => { const o = new Set(); for (const u in tripu) o.add(tripu[u].lugar); return o; };
  const pilotoOutro = () => { for (const u in tripu) if (tripu[u].lugar === 0) return u; return null; };
  const souPiloto = () => meuLugar === 0;
  function poeTripu(u, p, q, n) { if (!q || q[7] !== 'sub') return; const antes = tripu[u], nome = nomeDe(n, u);
    const t = tripu[u] = { lugar: Math.max(0, Math.min(3, Math.round(+q[2] || 0))), ly: +q[3] || 0, lp: +q[4] || 0, n: nome, x: p ? +p[0] : 0, z: p ? +p[1] : 0, y: +q[0] || 5, yaw: +q[1] || 0, luz: +q[6] || 0, dv: typeof q[8] === 'string' ? q[8] : '' };
    lumeOutro(u, q[5], nome);
    if (!antes) { log(`🫧 ${nome} entrou no submarino!`); tone(660, .1, 'triangle', .04); }
    else if (antes.lugar !== t.lugar && t.lugar === 0) log(`🧑‍✈️ ${nome} agora está pilotando`);
    /* dois no mesmo banco: quem tem o nome "maior" troca para um banco livre */
    if (t.lugar === meuLugar && u < euU) { const oc = ocupados(); const livre = [0, 1, 2, 3].find(i => !oc.has(i)); if (livre != null) { meuLugar = livre; ultCh = ''; mostraBordo(); dica(livre === 0 ? 'Esse banco já estava ocupado: agora você pilota!' : 'Esse banco já estava ocupado: você foi para outro lugar!'); } } }
  function tiraTripu(u) { const t = tripu[u]; if (!t) return; delete tripu[u]; lumeSai(u); if (avs[u]) avs[u].g.visible = false; log(`🏝️ ${t.n} voltou para o parque`); }
  function atualizaOutros() { if (!rede || !MULTI) return; const vivos = new Set();
    for (const p of rede.online()) { if (p.u === euU || p.z !== 'm' || !p.q || p.q[7] !== 'sub') continue; vivos.add(p.u); poeTripu(p.u, p.p, p.q, p.n); }
    for (const u in tripu) if (!vivos.has(u)) tiraTripu(u); }
  /* quem não pilota vai junto: o submarino segue o que o piloto manda */
  function segue(dt, o = eu) { const P = pilotoOutro(); if (!P) { o.v *= Math.exp(-dt * 2); o.vr = 0; return; } const a = tripu[P], k = 1 - Math.exp(-dt * 6);
    o.x += (a.x - o.x) * k; o.y += (a.y - o.y) * k; o.z += (a.z - o.z) * k; let d = a.yaw - o.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); o.vr = d * 2; o.yaw += d * k; o.v = 4;
    if (a.luz !== (farolOn ? 1 : 0) && subG.userData.farol) { subG.userData.farol.intensity = a.luz ? 60 : 0; subG.userData.cone.visible = !!a.luz; farolOn = !!a.luz; } }

  /* ================= conversas e missões ================= */
  const QUEM = { tita: ['🐢', 'Dona Tita'], chef: ['🦭', 'Chef Morsa'], lontra: ['🦦', 'Professora Lontra'], faisca: ['✨', 'Faísca'], radio: ['🤖', 'B.O.L.H.A. no rádio'] };
  const toque = matchMedia('(pointer:coarse)').matches;
  const DLG = {
    0: { npc: 'tita', l: [['tita', 'Olá, pequeno piloto! Eu sou a Dona Tita, professora de pilotagem.'], ['tita', 'Vamos treinar? Passe por dentro das argolas amarelas, uma de cada vez!'],
      ['tita', toque ? 'Use a bolinha amarela para andar e virar. As setas sobem e descem.' : 'Use as setas para andar e virar. Espaço sobe e Shift desce.']], fim: () => { S.m = 1; S.anel = 0; } },
    2: { npc: 'chef', l: [['chef', 'Ho ho ho! Bem-vindo à Concha Dourada! Eu sou o Chef Morsa.'], ['chef', 'Quero fazer o Hambúrguer do Mar, mas perdi minhas cinco conchas douradas.'], ['chef', 'Você me ajuda a encontrar? Elas brilham com uma luz amarela!']], fim: () => { S.m = 3; } },
    4: { npc: 'chef', l: [['chef', 'Uau! As cinco conchas douradas! Vamos cozinhar!'], ['chef', 'Mexe, mexe, mexe… Pronto! Um Hambúrguer do Mar quentinho!', () => cozinha()], ['chef', 'Leve este lanche para a Professora Lontra, na oficina. Ela está com fome!']], fim: () => { S.m = 5; } },
    5: { npc: 'lontra', l: [['lontra', 'Oba, um lanche! Obrigada! Eu sou a Professora Lontra, a inventora da vila.'], ['lontra', 'Quero fazer um farol para o seu submarino. Mas preciso de três pérolas brilhantes.'], ['lontra', 'Elas ficam dentro das conchas roxas, no Campo das Águas-Vivas. Siga a seta!']], fim: () => { S.m = 6; } },
    7: { npc: 'lontra', l: [['lontra', 'Três pérolas! Agora é só apertar este parafuso… Pronto!', () => { S.farol = true; ligaFarol(true); $('[data-k="luz"]').hidden = false; tone(880, .15, 'triangle', .05); }], ['lontra', toque ? 'Seu submarino tem um farol! Aperte a lanterna para acender e apagar.' : 'Seu submarino tem um farol! Aperte a tecla F para acender e apagar.'], ['lontra', 'Lá no fundo, perto do navio afundado, tem um baú misterioso. Vamos ver o que tem dentro?']], fim: () => { S.m = 8; } },
  };
  const PAPO = { tita: ['Pilote com cuidado, viu?', 'Você já é um ótimo piloto!', 'Que tal dar uma volta pelas algas?'], chef: ['Volte quando quiser um hambúrguer!', 'Ho ho! Hoje a lanchonete está cheia!', 'Cuidado para não comer o hambúrguer todo de uma vez!'], lontra: ['Já acendeu o farol?', 'Estou inventando uma coisa nova…', 'A ciência é divertida!'] };
  const dlg = { fila: [], at: null, tm: 0 };
  /* frases curtas: cada frase vira um balão */
  function picota(linhas) { const out = []; for (const l of linhas) { const partes = (String(l[1]).match(/[^.!?…]+[.!?…]+[)"”»]?\s*|[^.!?…]+$/g) || [l[1]]).map(p => p.trim()).filter(Boolean); const junta = [];
      for (const p of partes) { const sem = p.replace(/<[^>]*>/g, ''); if (junta.length && (sem.length < 14 || junta[junta.length - 1].replace(/<[^>]*>/g, '').length < 10)) junta[junta.length - 1] += ' ' + p; else junta.push(p); }
      junta.forEach((p, i) => out.push(i === 0 ? [l[0], p, l[2]] : [l[0], p])); } return out; }
  const _pd = new T.Vector3();
  function posDlg() { const el = $('.mar-dlg'); if (!dlg.at || el.hidden) return; const n = npc[dlg.at[0]], W = raiz.clientWidth, H = raiz.clientHeight;
    if (n && n.g.visible) { n.g.getWorldPosition(_pd); _pd.y += (n.g.userData.alto || 3.4) * n.g.scale.y; _pd.project(cam);
      if (_pd.z < 1 && Math.abs(_pd.x) < .95 && _pd.y > -.6 && _pd.y < 1.2) { const sx = (_pd.x + 1) / 2 * W, sy = (1 - _pd.y) / 2 * H, bw = el.offsetWidth, bh = el.offsetHeight;
        const left = Math.max(8, Math.min(W - bw - 8, sx - bw * .3)), top = Math.max(64, Math.min(H - bh - 30, sy - bh - 26)); el.classList.add('solto'); el.style.left = left + 'px'; el.style.top = top + 'px'; el.style.setProperty('--cx', Math.max(24, Math.min(bw - 24, sx - left)) + 'px'); return; } }
    el.classList.remove('solto'); el.style.left = ''; el.style.top = ''; el.style.setProperty('--cx', '44px'); }
  function conversa(linhas, fim) { linhas = picota(linhas); if (dlg.fim) { const g = dlg.fim; dlg.fim = null; g(); salva(); } dlg.fila = linhas.slice(); dlg.fim = fim || null; proxima(); }
  function proxima() { clearTimeout(dlg.tm); const el = $('.mar-dlg'); const l = dlg.fila.shift();
    if (!l) { el.hidden = true; dlg.at = null; const f = dlg.fim; dlg.fim = null; if (f) { f(); salva(); missao(); } return; }
    dlg.at = l; const [ic, n] = QUEM[l[0]]; el.querySelector('.ret').textContent = ic; el.querySelector('.tx').innerHTML = `<small>${n}</small>${l[1]}`; el.hidden = false; { const b = el.querySelector('.nx'), fim = !dlg.fila.length; b.textContent = fim ? '✕' : '▶'; b.classList.toggle('fim', fim); b.setAttribute('aria-label', fim ? 'Fechar' : 'Continuar'); } posDlg(); fala(l[1]); if (l[2]) l[2]();
    if (npc[l[0]]) npc[l[0]].fala = 1.2;
    const nx = el.querySelector('.nx'); nx.classList.remove('pisca'); dlg.tm = setTimeout(() => nx.classList.add('pisca'), 2500); }
  $('.mar-dlg').addEventListener('click', e => { e.stopPropagation(); if (!e.target.closest('.nx')) return; tone(700, .05, 'triangle', .03); proxima(); });
  const ditos = new Set();
  function alvo() { /* para onde a seta aponta */
    if (lumeAtivo()) return alvoLume();
    if (S.m === 0) return { p: npc.tita.g.position, ic: '🐢', t: 'Encontre a Dona Tita' };
    if (S.m === 1) return { p: aneis[S.anel].pos, ic: '⭕', t: `Passe pelas argolas: ${S.anel} de ${aneis.length}` };
    if (S.m === 2) return { p: npc.chef.g.position, ic: '🦭', t: 'Vá até o Chef Morsa' };
    if (S.m === 3) { const c = maisPerto(conchas.filter(c => !S.conchas.includes(c.i))); return { p: c ? c.pos : npc.chef.g.position, ic: '🐚', t: `Ache as conchas douradas: ${S.conchas.length} de 5` }; }
    if (S.m === 4) return { p: npc.chef.g.position, ic: '🦭', t: 'Leve as conchas para o Chef Morsa' };
    if (S.m === 5) return { p: npc.lontra.g.position, ic: '🍔', t: 'Leve o lanche para a Professora Lontra' };
    if (S.m === 6) { const c = maisPerto(perolas.filter(c => !S.perolas.includes(c.i))); return { p: c ? c.pos : npc.lontra.g.position, ic: '⚪', t: `Ache as pérolas: ${S.perolas.length} de 3` }; }
    if (S.m === 7) return { p: npc.lontra.g.position, ic: '🦦', t: 'Leve as pérolas para a Professora Lontra' };
    if (S.m === 8) return { p: bau.g.position, ic: '🧰', t: 'Abra o baú do navio afundado' };
    return null; }
  const _p = new T.Vector3(); const maisPerto = l => { let b = null, bd = 1e9; for (const c of l) { const d = c.pos.distanceTo(_p.set(eu.x, eu.y, eu.z)); if (d < bd) { bd = d; b = c; } } return b; };
  function missao() { const a = alvo(), el = $('.mar-missao'), L = lumeAtivo(), m = L ? -1 : S.m;
    if (estado !== 'mar') el.hidden = true;
    else if (!L && S.m >= 9) { el.hidden = false; el.innerHTML = `<b>🪙</b><span>Explore e ache moedas! ${S.moedas.length} de ${moedaPos.length}</span><i>🔊</i>`; }
    else if (a) { el.hidden = false; el.innerHTML = `<b>${a.ic}</b><span>${a.t}</span><i>🔊</i>`; } else el.hidden = true;
    for (const id in npc) npc[id].marca.visible = L ? lumeMarca(id) : !!(DLG[S.m] && DLG[S.m].npc === id);
    $('.mm-moe').textContent = '🪙 ' + S.moedas.length; $('.mp-moe').textContent = S.moedas.length;
    const col = $('.mm-col'); if (L && S.e2 >= 4 && e3Col()) { col.hidden = false; col.textContent = e3Col(); } else if (L && S.e1 === 3) { col.hidden = false; col.textContent = '💎 ' + S.cris.length + '/5'; } else if (m === 3) { col.hidden = false; col.textContent = '🐚 ' + S.conchas.length + '/5'; } else if (m === 6) { col.hidden = false; col.textContent = '⚪ ' + S.perolas.length + '/3'; } else col.hidden = true;
    aneis.forEach((r, i) => { const vis = m === 1 && i >= S.anel; r.m.visible = vis; r.m.material.emissiveIntensity = i === S.anel ? .9 : 0; r.m.material.opacity = i === S.anel ? .95 : .4; });
    conchas.forEach(c => { c.g.visible = !L && !S.conchas.includes(c.i) && S.m <= 3; c.c.visible = m === 3; });
    perolas.forEach(c => { c.p.visible = !S.perolas.includes(c.i); c.c.visible = m === 6 && c.p.visible; });
    lanche.visible = m === 5 && !vista; lumeMissao(); }
  $('.mar-missao').addEventListener('click', e => { e.stopPropagation(); const a = alvo(); fala(S.m >= 9 ? 'Explore o fundo do mar e ache moedas! O Faísca ajuda.' : a ? a.t : ''); });
  /* hambúrguer em cima do submarino na hora da entrega */
  const lanche = emojiSprite('🍔', 1.5); lanche.position.set(0, 2.9, 0); subG.add(lanche); lanche.visible = false;
  function cozinha() { const c = npc.chef.g.position; for (let i = 0; i < 6; i++) setTimeout(() => { bolha(c.x, c.y + 4, c.z + 2, 6, 1.5); tone(300 + i * 90, .08, 'triangle', .04); }, i * 220); }
  function pegaConcha(c) { S.conchas.push(c.i); salva(); tone(880, .1, 'triangle', .05); setTimeout(() => tone(1175, .15, 'triangle', .05), 110); bolha(c.pos.x, c.pos.y, c.pos.z, 14, 1.5);
    const n = S.conchas.length; if (n >= 5) { S.m = 4; salva(); conversa([['radio', 'Você achou as cinco conchas! Volte para o Chef Morsa.']]); } else legenda(`🐚 ${NUM[n]} concha${n > 1 ? 's' : ''}!`, `Faltam ${5 - n}`);
    setTimeout(() => legenda(''), 2600); missao(); }
  function pegaPerola(c) { S.perolas.push(c.i); salva(); tone(990, .1, 'triangle', .05); setTimeout(() => tone(1320, .15, 'triangle', .05), 110); bolha(c.pos.x, c.pos.y + 1, c.pos.z, 14, 1.5);
    const n = S.perolas.length; if (n >= 3) { S.m = 7; salva(); conversa([['radio', 'Três pérolas! Volte para a Professora Lontra.']]); } else legenda(`⚪ ${NUM[n]} pérola${n > 1 ? 's' : ''}!`, `Faltam ${3 - n}`);
    setTimeout(() => legenda(''), 2600); missao(); }
  function passaAnel() { const r = aneis[S.anel]; tone(660 + S.anel * 80, .12, 'triangle', .05); bolha(r.pos.x, r.pos.y, r.pos.z, 20, 4); S.anel++; salva();
    if (S.anel >= aneis.length) { S.m = 2; salva(); tone(1320, .3, 'triangle', .05); conversa([['tita', 'Muito bem! Você é um ótimo piloto! Ganhou a medalha de piloto! 🏅'], ['tita', 'O Chef Morsa precisa de ajuda na lanchonete. Siga a seta!']]); }
    else { const n = S.anel; legenda(`⭕ ${NUM[n]}!`, '', true); setTimeout(() => legenda(''), 1500); } missao(); }
  function abreBau() { if (bau.aberto) return; bau.aberto = true; bau.abre = .001; tone(330, .4, 'sawtooth', .03);
    conversa([['radio', 'O baú está abrindo…'], ['radio', 'Um ovo brilhante! Olha, ele está mexendo!'], ['faisca', 'Oi! Eu sou o Faísca, um cavalo-marinho de luz!', () => choca()], ['faisca', 'Agora eu sou seu amigo! Vou nadar com você e ajudar a achar moedas escondidas.']],
      () => { S.m = 9; S.faisca = true; }); }
  function choca() { bau.ovo.visible = false; bolha(bau.g.position.x, bau.y + 2, bau.g.position.z, 30, 2); tone(1046, .2, 'triangle', .05); setTimeout(() => tone(1318, .3, 'triangle', .05), 200); poeFaisca(); faisca.position.set(bau.g.position.x, bau.y + 2, bau.g.position.z); }

  /* ================= Maré-Lume · Etapa 1 (Explorador das Bolhas) e Etapa 2 (Morador de Maré-Lume) =================
     Etapa 1: conhecer a Lumi, o Téo, o Pingo e o B.O.L.H.A. no Porto das Bolhas, seguir o Téo até o Bairro das Conchas
     (aprende a pilotar), ganhar a rede e o sonar e achar 5 lumicristais.
     Etapa 2: montar a primeira casa num lote do bairro, conhecer os vizinhos (cada um dá um presente para a casa)
     e adotar um bichinho no Berçário. A casa e o bichinho aparecem para os amigos que estão no mesmo submarino. */
  const lumeAtivo = () => S.e2 < 4 || (S.e3 || 0) < 6 || (S.e4 || 0) < 6;
  Object.assign(QUEM, { lumi: ['🐌', 'Lumi'], teo: ['💜', 'Téo'], pingo: ['🐰', 'Pingo'], bot: ['🤖', 'B.O.L.H.A.'], coralino: ['🎨', 'Maestro Coralino'], mare: ['🐢', 'Dona Maré'], nara: ['🦑', 'Dra. Nara'] });
  Object.assign(PAPO, { lumi: ['Um dia vamos cozinhar juntos!', 'Minha mochila tem tudo que um explorador precisa.', 'Maré-Lume é linda, né?'], teo: ['Vamos brincar de novo?', 'Sabia que eu acho coisas escondidas?', 'Uhuu! Que velocidade!'],
    pingo: ['Fiu-fiu! 🫧', 'Fiu fiu fiuuu! 💖', 'Fiiiu! ✨'], bot: ['Bip bop! Precisa de ajuda? Toque no ❓.', 'Meus sensores dizem: o dia está ótimo!', 'Bip! Siga a seta amarela.'],
    coralino: ['A arte deixa tudo mais bonito!', 'Ouviu o sino de concha?', 'Bravo, bravíssimo!'], mare: ['No Bistrô Concha Azul tem sopa de alga!', 'Bom vizinho é o que ajuda!', 'Sua casa ficou linda!'], nara: ['Viu? Mudei de cor de alegria!', 'A ciência ilumina tudo!', 'Seu poste de luz está funcionando?'] });
  const BR = BAIRRO, TH0 = Math.atan2(-BR.x, -BR.z);
  const anelP = (th, R) => ({ x: BR.x + Math.sin(th) * R, z: BR.z + Math.cos(th) * R });
  const frenteDe = (p, d = 7) => { const dx = BR.x - p.x, dz = BR.z - p.z, l = Math.hypot(dx, dz) || 1; return { x: p.x + dx / l * d, z: p.z + dz / l * d }; };
  const viradoCentro = p => Math.atan2(BR.x - p.x, BR.z - p.z);
  const VIZ = { lumi: anelP(TH0 - .7, 36), teo: anelP(TH0 + .7, 36), coralino: anelP(TH0 + 1.9, 36), mare: anelP(TH0 - 1.9, 36), nara: anelP(TH0 + Math.PI, 36) };
  const VIZ_IDS = ['coralino', 'mare', 'nara'];
  const PORTAL = anelP(TH0, 38);
  const PORTO = { lumi: { x: 5, z: 12 }, pingo: { x: 8.5, z: 14 }, teo: { x: -5, z: 12 }, bot: { x: -10, z: 15 } };
  const CORES_CASA = ['#49d6ce', '#ff87ac', '#ffcf28', '#b77be8', '#79c64a', '#ff9f43'];
  const FORMAS = [['🐚', 'Concha'], ['🫧', 'Bolha'], ['🗼', 'Torre'], ['🧱', 'Blocos']];
  const ENFEITES = [['🪸', 'Corais'], ['⭐', 'Estrela'], ['🌀', 'Turbina'], ['💡', 'Luzinhas']];
  const PETS = [['🐰', 'Coelhinho'], ['🐙', 'Polvinho'], ['🐢', 'Tartaruguinha'], ['🐠', 'Peixe-lume'], ['🐌', 'Caracol'], ['🪼', 'Água-viva']];
  const NOMES_PET = ['Bolinha', 'Pipoca', 'Estrela', 'Lulu', 'Nino', 'Mel'];
  const limpaNome = s => String(s || '').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12);
  const yChao = (x, z, r = 4) => Math.max(chaoR(x, z, r), chaoR(x, z, r * .5));

  /* ---------- personagens novos ---------- */
  function criaLumi() { const g = new T.Group(), pele = M('#2fc9c0', { roughness: .4 }), barriga = M('#c9fbf3'), laranja = M('#ff8a3d');
    elipse(g, pele, 0, .45, -.55, .55, .35, 1.05); elipse(g, pele, 0, 1.2, 0, .72, .95, .62); elipse(g, barriga, 0, 1.1, .38, .45, .7, .3);
    elipse(g, pele, 0, 2.25, .08, .7, .62, .62);
    for (const s of [-1, 1]) { const a = add(new T.CylinderGeometry(.06, .09, .7, 8), pele, s * .28, 2.95, 0, g); a.rotation.z = -s * .35; add(new T.SphereGeometry(.13, 10, 8), laranja, s * .4, 3.28, 0, g); }
    const cristas = []; for (let i = 0; i < 6; i++) { const c = add(new T.ConeGeometry(.16, .5, 8), laranja, 0, 2.55 - i * .34, -.5 - i * .06, g); c.rotation.x = -.9 - i * .1; cristas.push(c); }
    olho(g, -.24, 2.35, .58, .17); olho(g, .24, 2.35, .58, .17); sorriso(g, 2.05, .66, .14);
    for (const s of [-1, 1]) add(new T.SphereGeometry(.09, 8, 6), M('#ff87ac'), s * .42, 2.12, .5, g);
    add(new T.BoxGeometry(.8, .85, .4), M('#b5652b'), 0, 1.45, -.7, g); add(new T.BoxGeometry(.62, .3, .1), M('#ffcf28'), 0, 1.25, -.92, g);
    for (const s of [-1, 1]) { const al = add(new T.TorusGeometry(.42, .05, 6, 14, Math.PI), M('#7a3f18'), s * .38, 1.6, -.2, g); al.rotation.y = Math.PI / 2; }
    const bracos = []; for (const s of [-1, 1]) { const p = new T.Group(); p.position.set(s * .62, 1.55, .1); g.add(p); elipse(p, pele, s * .15, -.3, .05, .16, .42, .16); bracos.push(p); }
    g.userData.anima = t => { cristas.forEach((c, i) => { c.rotation.z = Math.sin(t * 3 + i) * .25; }); bracos[0].rotation.z = -.2 + Math.sin(t * 2) * .15; bracos[1].rotation.z = .3 + Math.sin(t * 2.6) * .4; };
    g.scale.setScalar(1.25); return g; }
  function criaTeo() { const g = new T.Group(), roxo = M('#8a5cd6', { roughness: .45 }), claro = M('#e0d2ff'), ver = M('#3fbf6a');
    const corpo = new T.Group(); corpo.position.y = 1.4; g.add(corpo);
    elipse(corpo, roxo, 0, 0, 0, .95, .38, 1.05); elipse(corpo, M('#f4ecff'), 0, -.12, .1, .8, .22, .85);
    const asas = []; for (const s of [-1, 1]) { const p = new T.Group(); p.position.set(s * .7, 0, 0); corpo.add(p); elipse(p, roxo, s * .75, 0, -.05, .95, .14, .75); asas.push([p, s]); for (let i = 0; i < 3; i++) elipse(p, claro, s * (.5 + i * .3), .11, -.3 + i * .25, .12, .04, .12, 8); }
    for (let i = 0; i < 4; i++) elipse(corpo, claro, i % 2 ? .3 : -.3, .3, -.45 + i * .2, .11, .05, .11, 8);
    const cauda = add(new T.ConeGeometry(.1, 2.2, 8), roxo, 0, 0, -1.9, corpo); cauda.rotation.x = -Math.PI / 2;
    olho(corpo, -.3, .3, .72, .15); olho(corpo, .3, .3, .72, .15); sorriso(corpo, .06, 1.02, .14);
    const lenco = add(new T.TorusGeometry(.62, .12, 8, 20), ver, 0, -.05, .5, corpo); lenco.rotation.x = Math.PI / 2; lenco.scale.set(1, 1, .6);
    add(new T.ConeGeometry(.2, .5, 8), ver, .4, -.25, .95, corpo).rotation.x = 1.9;
    g.userData.anima = t => { asas.forEach(([p, s]) => { p.rotation.z = s * Math.sin(t * 4) * .45; }); cauda.rotation.y = Math.sin(t * 2) * .3; corpo.rotation.x = Math.sin(t * 2) * .08; };
    g.scale.setScalar(1.3); return g; }
  function criaPingo(corA = '#f7fffb', corB = '#8ff0c8') { const g = new T.Group(), bra = M(corA, { roughness: .5 }), menta = M(corB);
    elipse(g, bra, 0, .9, 0, .62, .55, .7);
    for (const [x, y, z] of [[.3, 1.2, .2], [-.35, 1.05, -.25], [.1, 1.35, -.35], [-.2, .8, .45]]) elipse(g, menta, x, y, z, .14, .1, .14, 10);
    const luzes = M('#ffe34f', { emissive: '#ffd000', emissiveIntensity: .9 }); for (const [x, y, z] of [[.45, .95, -.1], [-.5, .9, .1], [0, 1.42, .05]]) add(new T.SphereGeometry(.06, 8, 6), luzes, x, y, z, g);
    const ant = []; for (const s of [-1, 1]) { const p = new T.Group(); p.position.set(s * .22, 1.35, .2); g.add(p); elipse(p, bra, 0, .3, 0, .1, .32, .1, 10); add(new T.SphereGeometry(.1, 8, 6), menta, 0, .62, 0, p); ant.push([p, s]); }
    olho(g, -.2, 1.0, .55, .12); olho(g, .2, 1.0, .55, .12); add(new T.SphereGeometry(.05, 6, 5), M('#ff87ac'), 0, .86, .68, g);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; add(new T.ConeGeometry(.08, .3, 6), menta, Math.cos(a) * .5, .45, Math.sin(a) * .5, g).rotation.x = Math.PI; }
    g.userData.anima = t => { ant.forEach(([p, s]) => { p.rotation.z = s * (.2 + Math.sin(t * 3 + s) * .2); }); };
    g.scale.setScalar(1.3); return g; }
  function criaBot() { const g = new T.Group();
    add(new T.SphereGeometry(.85, 24, 18), M('#e8f4ff', { metalness: .5, roughness: .25 }), 0, 1.5, 0, g);
    const rosto = canvasTex(256, 256, (x) => { x.fillStyle = '#0b1e33'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill(); x.fillStyle = '#7ff5ea'; x.shadowColor = '#7ff5ea'; x.shadowBlur = 18; rr(x, 62, 70, 40, 62, 18); x.fill(); rr(x, 154, 70, 40, 62, 18); x.fill(); x.lineWidth = 14; x.strokeStyle = '#7ff5ea'; x.beginPath(); x.arc(128, 140, 52, .2 * Math.PI, .8 * Math.PI); x.stroke(); });
    add(new T.CircleGeometry(.58, 28), new T.MeshBasicMaterial({ map: rosto }), 0, 1.55, .9, g); add(new T.TorusGeometry(.6, .08, 8, 28), M('#219ebc', { metalness: .6 }), 0, 1.55, .86, g);
    const hel = []; for (const s of [-1, 1]) { add(new T.CylinderGeometry(.12, .12, .3, 10), M('#8d99a6', { metalness: .7 }), s * .95, 1.5, 0, g).rotation.z = Math.PI / 2; const h = new T.Group(); h.position.set(s * 1.12, 1.5, 0); g.add(h); for (let i = 0; i < 2; i++) add(new T.BoxGeometry(.05, .55, .14), M('#ffcf28'), 0, 0, 0, h).rotation.x = i * Math.PI / 2; hel.push(h); }
    add(new T.CylinderGeometry(.03, .03, .5, 6), M('#8d99a6'), 0, 2.55, 0, g); const bol = add(new T.SphereGeometry(.12, 10, 8), M('#ff5f8a', { emissive: '#ff2d6a', emissiveIntensity: 1 }), 0, 2.82, 0, g);
    const lz = []; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; lz.push(add(new T.SphereGeometry(.07, 8, 6), M(['#ff87ac', '#ffe34f', '#49d6ce', '#79c64a'][i % 4], { emissive: ['#ff87ac', '#ffe34f', '#49d6ce', '#79c64a'][i % 4], emissiveIntensity: .8 }), Math.cos(a) * .86, 1.32, Math.sin(a) * .86, g)); }
    g.userData.anima = t => { hel.forEach(h => { h.rotation.x += .4; }); bol.material.emissiveIntensity = (t * 2 % 1) < .5 ? 1.2 : .2; lz.forEach((l, i) => { l.material.emissiveIntensity = .3 + .7 * (Math.sin(t * 5 + i) > 0); }); };
    g.scale.setScalar(1.15); return g; }
  function criaCoralino() { const g = new T.Group(), pele = M('#f2a03d', { roughness: .45 }), barriga = M('#ffd99a'), vinho = M('#7a1f3d', { side: T.DoubleSide });
    [[0, 2.6, 0, .42], [0, 2.25, -.06, .34], [0, 1.85, .06, .5], [0, 1.4, .14, .55], [0, .98, .06, .44], [0, .65, -.12, .32]].forEach(([x, y, z, r]) => add(new T.SphereGeometry(r, 16, 12), pele, x, y, z, g));
    elipse(g, barriga, 0, 1.5, .52, .34, .5, .2);
    add(new T.CylinderGeometry(.6, .64, .9, 20, 1, true), vinho, 0, 1.6, .12, g); for (const y of [1.42, 1.72]) add(new T.SphereGeometry(.05, 6, 5), M('#ffcf28', { metalness: .6 }), 0, y, .76, g);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 1.6, r = .3 * (1 - i / 12); add(new T.SphereGeometry(.24 * (1 - i / 11), 10, 8), pele, 0, .35 + Math.cos(a) * r, -.35 - Math.sin(a) * r * 1.1 + .3 * (i / 8), g); }
    const foc = add(new T.CylinderGeometry(.09, .14, .6, 10), pele, 0, 2.5, .52, g); foc.rotation.x = Math.PI / 2;
    olho(g, -.2, 2.72, .3, .12); olho(g, .2, 2.72, .3, .12);
    const oc = M('#2a1a14', { metalness: .5 }); for (const s of [-1, 1]) add(new T.TorusGeometry(.17, .03, 6, 18), oc, s * .2, 2.72, .44, g); add(new T.BoxGeometry(.14, .03, .03), oc, 0, 2.74, .45, g);
    for (let i = 0; i < 3; i++) add(new T.ConeGeometry(.08, .3, 6), M('#ff6b5e'), (i - 1) * .14, 3.05, -.05, g);
    const bat = add(new T.CircleGeometry(.42, 14, 0, Math.PI), new T.MeshStandardMaterial({ color: '#ffd0a0', transparent: true, opacity: .85, side: T.DoubleSide }), 0, 1.4, -.38, g); bat.rotation.set(0, Math.PI / 2, Math.PI / 2);
    const pincel = new T.Group(); pincel.position.set(.55, 1.7, .3); g.add(pincel); add(new T.CylinderGeometry(.03, .03, .8, 6), M('#8a5a2b'), 0, .3, 0, pincel); add(new T.ConeGeometry(.06, .18, 8), M('#ff3b8a'), 0, .75, 0, pincel);
    g.userData.anima = t => { bat.rotation.y = Math.PI / 2 + Math.sin(t * 12) * .3; pincel.rotation.z = -.4 + Math.sin(t * 2.4) * .4; };
    g.scale.setScalar(1.3); return g; }
  function criaMare() { const g = new T.Group(), pele = M('#86d6a8');
    const cascoT = canvasTex(256, 256, (x, w) => { x.fillStyle = '#2a6fb0'; x.fillRect(0, 0, w, w); for (let i = 0; i < 26; i++) { x.fillStyle = ['#ffcf28', '#ff87ac', '#7ff5ea'][i % 3]; x.beginPath(); x.arc((i * 73) % w, (i * 41) % w, 9 + (i % 3) * 4, 0, 7); x.fill(); } });
    elipse(g, pele, 0, 1.4, 0, .9, 1.15, .8); elipse(g, M('#ffffff', { map: cascoT }), 0, 1.5, -.42, 1.0, 1.25, .55);
    add(new T.TorusGeometry(.98, .07, 8, 28), M('#ffcf28', { metalness: .5 }), 0, 1.5, -.42, g).scale.set(1, 1.27, .5);
    add(new T.BoxGeometry(1.1, 1.25, .08), M('#3a7bd5'), 0, 1.2, .78, g); add(new T.BoxGeometry(.5, .32, .05), M('#8fc0ff'), 0, 1.0, .83, g);
    elipse(g, pele, 0, 2.85, .12, .58, .55, .56); olho(g, -.2, 2.95, .58, .13); olho(g, .2, 2.95, .58, .13); sorriso(g, 2.68, .66, .13);
    for (const s of [-1, 1]) add(new T.SphereGeometry(.08, 8, 6), M('#ff87ac'), s * .36, 2.78, .52, g);
    add(new T.CylinderGeometry(.42, .46, .22, 18), M('#ffffff'), 0, 3.38, .05, g); add(new T.CylinderGeometry(.47, .47, .08, 18), M('#3a7bd5'), 0, 3.3, .05, g);
    const nad = []; for (const s of [-1, 1]) { const p = new T.Group(); p.position.set(s * .85, 1.9, .1); g.add(p); elipse(p, pele, s * .35, -.2, 0, .55, .16, .28); nad.push([p, s]); }
    g.userData.anima = t => { nad.forEach(([p, s]) => { p.rotation.z = s * (.3 + Math.sin(t * 2.2 + s) * .35); }); };
    g.scale.setScalar(1.25); return g; }
  function criaNara() { const g = new T.Group(), mat = M('#c77dff', { roughness: .4 }), matB = M('#f2d9ff');
    elipse(g, mat, 0, 2.05, -.05, .72, 1.05, .62); elipse(g, matB, 0, 1.95, .42, .48, .8, .25);
    for (const s of [-1, 1]) elipse(g, matB, s * .7, 2.0, -.05, .1, .9, .4);
    elipse(g, mat, 0, 1.05, .1, .62, .5, .6);
    for (const s of [-1, 1]) { olho(g, s * .28, 1.15, .55, .16); add(new T.TorusGeometry(.21, .05, 8, 18), M('#5a6470', { metalness: .7 }), s * .28, 1.15, .66, g); add(new T.CircleGeometry(.18, 16), new T.MeshBasicMaterial({ color: '#7ff5ea', transparent: true, opacity: .35 }), s * .28, 1.15, .69, g); }
    add(new T.TorusGeometry(.6, .05, 6, 24), M('#5a6470', { metalness: .7 }), 0, 1.18, .1, g).rotation.x = Math.PI / 2;
    const bracos = []; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, p = new T.Group(); p.position.set(Math.cos(a) * .32, .62, .1 + Math.sin(a) * .32); g.add(p); add(new T.ConeGeometry(.09, .8, 7), mat, 0, -.35, 0, p).rotation.x = Math.PI; bracos.push([p, i]); }
    g.userData.anima = t => { mat.color.setHSL((.78 + Math.sin(t * .4) * .12 + 1) % 1, .62, .64); bracos.forEach(([p, i]) => { p.rotation.x = Math.sin(t * 3 + i) * .3; p.rotation.z = Math.cos(t * 2.6 + i) * .3; }); };
    g.scale.setScalar(1.25); return g; }
  function poeNpc(id, g, x, y, z, ic, nome) { g.position.set(x, y, z); cena.add(g);
    const nm = rotulo(ic + ' ' + nome); nm.position.y = 3.3; g.add(nm); nm.scale.multiplyScalar(1 / g.scale.x);
    const marca = emojiSprite('❗', 1.3); marca.position.y = 4.2; marca.scale.multiplyScalar(1 / g.scale.x); marca.visible = false; g.add(marca);
    PERS[id] = { x, z, n: nome, ic }; npc[id] = { id, g, y, P: PERS[id], marca, olha: 0 }; return npc[id]; }
  const moveNpc = (id, x, z, alto = 2.5) => { const n = npc[id], y = yChao(x, z, 2) + alto; n.g.position.set(x, y, z); n.y = y; PERS[id].x = x; PERS[id].z = z; };

  /* ---------- casas (formato, cor, enfeite e os presentes dos vizinhos) ---------- */
  const estrelaG = (() => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? .45 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }).translate(0, 0, -.15); })();
  function casaModelo(f, c, e, gifts = 0, nome = '', ex = null) {
    const g = new T.Group(), cor = new T.Color(typeof c === 'string' ? c : CORES_CASA[c] || CORES_CASA[0]), anim = [];
    const mc = caustica(M(cor.getStyle(), { roughness: .45 })), mc2 = caustica(M(cor.clone().multiplyScalar(.8).getStyle(), { roughness: .5 })), clara = M(cor.clone().lerp(new T.Color('#ffffff'), .55).getStyle());
    add(new T.CylinderGeometry(4.8, 5.4, 3.6, 28), caustica(M('#e9dcc0')), 0, -1.5, 0, g);
    let topo = 8, fr = 4;
    if (f === 0) { for (let i = 0; i < 7; i++) { const t = add(new T.TorusGeometry(3.6 - i * .45, 1 - i * .09, 12, 30), i % 2 ? mc : mc2, 0, 1.2 + i * 1.05, 0, g); t.rotation.x = Math.PI / 2; t.scale.z = 1.5; }
      add(new T.CylinderGeometry(3.4, 3.7, 2.2, 28), clara, 0, 1.3, 0, g); add(new T.ConeGeometry(.45, 1.6, 14), clara, 0, 8.6, 0, g); topo = 9.4; fr = 4.5; }
    else if (f === 1) { add(new T.CylinderGeometry(4, 4.3, 1.6, 24), caustica(M('#9aa7b8')), 0, .8, 0, g);
      const vid = new T.MeshStandardMaterial({ color: cor, transparent: true, opacity: .5, roughness: .05, metalness: .1, emissive: cor, emissiveIntensity: .18, depthWrite: false, side: T.DoubleSide });
      add(new T.SphereGeometry(3.8, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), vid, 0, 1.6, 0, g); add(new T.SphereGeometry(2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), vid, 2.8, 1.6, -2.6, g);
      add(new T.SphereGeometry(1, 16, 10), M('#fff6d0', { emissive: '#ffe9a0', emissiveIntensity: .9 }), 0, 3, 0, g); add(new T.CylinderGeometry(1.4, 1.4, .3, 16), clara, 0, 1.8, 0, g);
      add(new T.TorusGeometry(3.8, .22, 8, 32), mc2, 0, 1.6, 0, g).rotation.x = Math.PI / 2; topo = 5.6; fr = 4.1; }
    else if (f === 2) { let y = 0; for (let i = 0; i < 5; i++) { const r = 3.4 - i * .4, h = 1.8; add(new T.CylinderGeometry(r, r + .2, h, 26), i % 2 ? mc : mc2, 0, y + h / 2, 0, g); add(new T.TorusGeometry(r + .3, .16, 6, 28), clara, 0, y + h, 0, g).rotation.x = Math.PI / 2; y += h; }
      add(new T.ConeGeometry(1.8, 2.2, 20), clara, 0, y + 1.1, 0, g); topo = y + 2.3; fr = 3.6;
      add(new T.CylinderGeometry(1.5, 1.5, .25, 20, 1, false, -Math.PI / 2, Math.PI), clara, 0, 5.4, 2.6, g); }
    else { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c2 = 0; c2 < 3; c2++) { if (a === 1 && c2 === 1) continue; add(new T.BoxGeometry(2, 2, 2), (a + b + c2) % 2 ? mc : mc2, (a - 1) * 2, 1 + b * 2, (c2 - 1) * 2, g); }
      const tt = add(new T.ConeGeometry(4.8, 3.2, 4), clara, 0, 7.6, 0, g); tt.rotation.y = Math.PI / 4; topo = 9.2; fr = 3.05; }
    /* porta e janela */
    add(new T.CircleGeometry(1.05, 22), M('#5a2d1a'), 0, 1.15, fr + .06, g); add(new T.TorusGeometry(1.05, .18, 8, 22), M('#ffcf28', { metalness: .5 }), 0, 1.15, fr + .08, g);
    if (f !== 1) { add(new T.CircleGeometry(.6, 18), M('#bff3ff', { emissive: '#7ff5ea', emissiveIntensity: .6 }), 0, f === 2 ? 4.4 : 3.7, fr + .06, g); add(new T.TorusGeometry(.6, .12, 6, 18), M('#ffffff'), 0, f === 2 ? 4.4 : 3.7, fr + .08, g); }
    /* enfeite */
    if (e === 0) { for (const [x, z, cc, h] of [[-.6, 0, '#ff6b5e', 1.4], [.5, .3, '#ff87ac', 1.1], [0, -.6, '#ffe34f', 1.7]]) { add(new T.CylinderGeometry(.14, .2, h, 7), M(cc), x, topo + h / 2, z, g); add(new T.SphereGeometry(.28, 10, 8), M(cc), x, topo + h, z, g); add(new T.CylinderGeometry(.1, .12, .7, 6), M(cc), x + .3, topo + h * .6, z, g).rotation.z = -.7; } }
    else if (e === 1) { const s = add(estrelaG, M('#ffe34f', { emissive: '#ffb21f', emissiveIntensity: .9, metalness: .3 }), 0, topo + 1.4, 0, g); s.userData.vivo = true; add(new T.CylinderGeometry(.06, .06, 1, 6), M('#c99a3a'), 0, topo + .4, 0, g); anim.push(t => { s.rotation.y = t * 1.2; }); }
    else if (e === 2) { const h = new T.Group(); h.userData.vivo = true; h.position.set(0, topo + 1.2, .3); g.add(h); add(new T.CylinderGeometry(.08, .08, 1.4, 6), M('#8d99a6'), 0, -.7, -.3, g).position.y = topo + .5; add(new T.SphereGeometry(.22, 10, 8), M('#ffcf28', { metalness: .5 }), 0, 0, 0, h);
      for (let i = 0; i < 3; i++) { const p = add(new T.BoxGeometry(.3, 1.3, .06), M('#ffffff'), 0, 0, 0, h); p.rotation.z = i * Math.PI * 2 / 3; p.position.set(-Math.sin(p.rotation.z) * .65, Math.cos(p.rotation.z) * .65, 0); } anim.push(t => { h.rotation.z = t * 2.5; }); }
    else { const lz = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, m = M(['#ffe34f', '#ff87ac', '#7ff5ea'][i % 3], { emissive: ['#ffe34f', '#ff87ac', '#7ff5ea'][i % 3], emissiveIntensity: 1 }); lz.push(add(new T.SphereGeometry(.2, 8, 6), m, Math.cos(a) * (fr + .2), f === 1 ? 2.2 : topo * .55, Math.sin(a) * (fr + .2), g)); lz[i].userData.vivo = true; }
      anim.push(t => { lz.forEach((l, i) => { l.material.emissiveIntensity = Math.sin(t * 4 + i * 1.7) > 0 ? 1.1 : .15; }); }); }
    /* presentes dos vizinhos */
    if (gifts & 1) { add(new T.CylinderGeometry(.08, .08, 3, 6), M('#c99a3a'), 2.6, 1.5, fr + .5, g); add(new T.BoxGeometry(1, .08, .08), M('#c99a3a'), 2.2, 3, fr + .5, g);
      const s = new T.Group(); s.userData.vivo = true; s.position.set(1.8, 2.95, fr + .5); g.add(s); add(new T.TorusGeometry(.22, .04, 6, 14), M('#ffd7c2'), 0, 0, 0, s).rotation.x = Math.PI / 2;
      const tubos = []; for (let i = 0; i < 3; i++) { const p = new T.Group(); p.position.set((i - 1) * .14, 0, 0); s.add(p); add(new T.CylinderGeometry(.04, .04, .6 + i * .15, 6), M(['#ff87ac', '#ffe34f', '#7ff5ea'][i], { metalness: .4 }), 0, -.35 - i * .07, 0, p); tubos.push(p); }
      anim.push(t => { tubos.forEach((p, i) => { p.rotation.z = Math.sin(t * 2.3 + i * 1.3) * .25; }); }); }
    if (gifts & 2) for (const [x, z] of [[-2.6, fr + .9], [-3.6, fr - .1], [2.9, fr - .2], [-1.8, fr + 1.4]]) { for (let k = 0; k < 3; k++) { const a = add(new T.ConeGeometry(.16, 1.6 + k * .3, 6), M(['#3f9b4a', '#79c64a', '#ff87ac'][k]), x + (k - 1) * .2, .8 + k * .15, z, g); a.rotation.z = (k - 1) * .25; } }
    if (gifts & 4) { add(new T.CylinderGeometry(.1, .14, 3.4, 8), M('#5a6470', { metalness: .6 }), -2.9, 1.7, fr + .6, g); const lp = add(new T.SphereGeometry(.38, 14, 10), M('#e8fffb', { emissive: '#7ff5ea', emissiveIntensity: 1.2 }), -2.9, 3.6, fr + .6, g); lp.userData.vivo = true; add(new T.ConeGeometry(.45, .3, 12), M('#5a6470'), -2.9, 4.05, fr + .6, g);
      anim.push(t => { lp.material.emissiveIntensity = 1 + Math.sin(t * 2) * .3; }); }
    if (gifts & 8) { const cm = M('#ff87ac', { roughness: .45 }); add(new T.CylinderGeometry(.18, .26, 2.6, 7), cm, 3.4, 1.3, fr - .8, g); for (const k of [-1, 1]) add(new T.CylinderGeometry(.1, .14, 1, 6), cm, 3.4 + k * .35, 2.4, fr - .8, g).rotation.z = -k * .7;
      const lc = add(new T.OctahedronGeometry(.5, 0), M('#7ff5ea', { emissive: '#29d6cc', emissiveIntensity: 1.2, roughness: .1 }), 3.4, 3.2, fr - .8, g); lc.scale.y = 1.6; lc.userData.vivo = true; anim.push(t => { lc.rotation.y = t; lc.material.emissiveIntensity = 1 + Math.sin(t * 3) * .35; }); }
    if (ex && ex.q) g.add(quiosqueModelo(ex.q.est, ex.q.c, fr));
    if (ex && ex.v) { const v = veiculoModelo(ex.v.t, ex.v.c); v.position.set(-5.6, .25, 1.2); v.rotation.y = .6; g.add(v); anim.push(v.userData.anima); }
    if (nome) { const r = rotulo(nome); r.userData.perto = 22; r.position.y = topo + 2.6; g.add(r); }
    fundir(g); g.userData = { topo, fr, nome, anima: t => anim.forEach(a => a(t)) }; return g; }
  /* junta as peças paradas de mesma cor numa malha só (menos trabalho para o celular) */
  const _mf = new T.Matrix4();
  function fundir(g) { const grupos = new Map(); g.updateMatrixWorld(true); const inv = new T.Matrix4().copy(g.matrixWorld).invert();
    g.traverse(o => { if (!o.isMesh || o.userData.vivo || o.material.map || o.material.transparent || o.geometry === estrelaG) return; for (let p = o.parent; p && p !== g; p = p.parent) if (p.userData.vivo) return;
      const k = o.material.uuid; if (!grupos.has(k)) grupos.set(k, { mat: o.material, ms: [] }); grupos.get(k).ms.push(o); });
    for (const { mat, ms } of grupos.values()) { if (ms.length < 2) continue; const geos = ms.map(m => m.geometry.clone().applyMatrix4(_mf.multiplyMatrices(inv, m.matrixWorld)));
      g.add(new T.Mesh(junta(T, geos), mat)); ms.forEach(m => { m.parent.remove(m); m.geometry.dispose(); }); geos.forEach(x => x.dispose()); }
    return g; }
  const casas = []; /* casas que animam: {g} */
  function poeCasa(g, x, z) { const y = yChao(x, z, 5); g.position.set(x, y, z); g.rotation.y = viradoCentro({ x, z }); bairroG.add(g); casas.push(g); const s = { x, z, r: 5, h: y + g.userData.topo }; solidos.push(s); return s; }
  function tiraCasa(g, s) { if (!g) return; bairroG.remove(g); const i = casas.indexOf(g); if (i >= 0) casas.splice(i, 1); const j = solidos.indexOf(s); if (j >= 0) solidos.splice(j, 1);
    g.traverse(o => { if (o.geometry && o.geometry !== estrelaG) o.geometry.dispose(); }); }

  /* ---------- Bairro das Conchas ---------- */
  const bairroG = new T.Group(); cena.add(bairroG); const nCena0 = cena.children.length;
  poeCasa(casaModelo(0, '#2fc9c0', 3, 0, '🐌 Casa da Lumi'), VIZ.lumi.x, VIZ.lumi.z);
  poeCasa(casaModelo(1, '#8a5cd6', 0, 0, '💜 Casa do Téo'), VIZ.teo.x, VIZ.teo.z);
  poeCasa(casaModelo(2, '#f6eefc', 1, 0, '🎨 Torre das Marés'), VIZ.coralino.x, VIZ.coralino.z);
  poeCasa(casaModelo(0, '#3a7bd5', 2, 2, '🐢 Bistrô Concha Azul'), VIZ.mare.x, VIZ.mare.z);
  poeCasa(casaModelo(1, '#7ff5ea', 3, 4, '🦑 Estação BioMar'), VIZ.nara.x, VIZ.nara.z);
  /* portal da entrada */
  { const g = new T.Group(), y = yChao(PORTAL.x, PORTAL.z, 7); g.position.set(PORTAL.x, y, PORTAL.z); g.rotation.y = TH0; cena.add(g);
    const ar = add(new T.TorusGeometry(6.5, .6, 12, 36, Math.PI), M('#ff87ac', { roughness: .4 }), 0, 0, 0, g);
    for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI; add(new T.SphereGeometry(.45, 10, 8), M(['#ffe34f', '#7ff5ea', '#ffffff'][i % 3], { emissive: ['#ffe34f', '#7ff5ea', '#ffffff'][i % 3], emissiveIntensity: .7 }), Math.cos(a) * 6.5, Math.sin(a) * 6.5, .5, g); }
    for (const s of [-1, 1]) add(new T.CylinderGeometry(.7, .9, 4, 12), caustica(M('#f6e7bf')), s * 6.5, -1.5, 0, g);
    const p = placa('🏠 Casas', '', '#ffb3e6', 8, 3); p.position.set(0, 8, 0); g.add(p);
    fundir(g); for (const s of [-1, 1]) { const q = anelP(TH0, 38); solidos.push({ x: q.x + Math.cos(TH0) * s * 6.5, z: q.z - Math.sin(TH0) * s * 6.5, r: 1.1, h: y + 7 }); } }
  /* berçário dos bichinhos, no meio do bairro */
  const ber = { y: yChao(BR.x, BR.z, 8), bebes: [] };
  { const g = new T.Group(); g.position.set(BR.x, ber.y, BR.z); cena.add(g);
    add(new T.CylinderGeometry(8.4, 8.8, 3, 32), caustica(M('#f3e2b5')), 0, -1, 0, g);
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, h = 1.2 + (i % 3) * .6, cc = ['#ff87ac', '#ff9f43', '#b77be8', '#49d6ce'][i % 4]; add(new T.CylinderGeometry(.35, .45, h, 8), M(cc), Math.cos(a) * 7.8, .5 + h / 2, Math.sin(a) * 7.8, g); add(new T.SphereGeometry(.5, 10, 8), M(cc), Math.cos(a) * 7.8, .5 + h, Math.sin(a) * 7.8, g); }
    const p = placa('🐾 Bichinhos', '', '#8ff0c8', 7, 2.6); const pa = viradoCentro(PORTAL) + Math.PI; p.position.set(Math.sin(pa) * 9.5, 4.2, Math.cos(pa) * 9.5); p.rotation.y = pa; g.add(p);
    for (const s of [-1, 1]) add(new T.CylinderGeometry(.15, .15, 4, 6), M('#c99a3a'), Math.sin(pa) * 9.5 + Math.cos(pa) * s * 3.2, 2, Math.cos(pa) * 9.5 - Math.sin(pa) * s * 3.2, g);
    fundir(g); solidos.push({ x: BR.x, z: BR.z, r: 8.6, h: ber.y + 2.6 }); }
  /* lotes para as casas dos jogadores */
  const lotes = [...Array(8)].map((_, i) => { const P = anelP(TH0 + Math.PI / 8 + i * Math.PI / 4, 20), y = yChao(P.x, P.z, 5), g = new T.Group(); g.position.set(P.x, y, P.z); cena.add(g);
    add(new T.CylinderGeometry(4.9, 5.3, 3.2, 28), caustica(M('#e9dcc0')), 0, -1.5, 0, g);
    const anel = add(new T.TorusGeometry(4.6, .25, 8, 36), new T.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffe34f', emissiveIntensity: .8, transparent: true, opacity: .85 }), 0, .2, 0, g); anel.rotation.x = Math.PI / 2;
    const c = coluna('#ffe34f'); g.add(c); const e = emojiSprite('🏠', 2); e.position.y = 4; g.add(e);
    return { i, g, anel, c, e, pos: new T.Vector3(P.x, y + 2, P.z), x: P.x, z: P.z, y }; });
  /* lumicristais */
  const cris = [anelP(TH0 + 1.3, 52), anelP(TH0 + 2.5, 50), anelP(TH0 - 2.5, 50), anelP(TH0 - 1.3, 52), anelP(TH0 + Math.PI, 13)].map((P, i) => {
    const y = yChao(P.x, P.z, 2) + (i === 4 ? 7 : 2.5), g = new T.Group(); g.position.set(P.x, y, P.z); cena.add(g);
    const mats = [M('#7ff5ea', { emissive: '#29d6cc', emissiveIntensity: .9, roughness: .15, metalness: .2 }), M('#ffb3e6', { emissive: '#ff6fc8', emissiveIntensity: .8, roughness: .15 })];
    for (let k = 0; k < 5; k++) { const m = add(new T.OctahedronGeometry(.5 + (k === 0 ? .4 : 0), 0), mats[k % 2], k ? Math.cos(k * 1.6) * .6 : 0, k ? -.2 : .2, k ? Math.sin(k * 1.6) * .6 : 0, g); m.scale.y = 1.8; m.rotation.z = k ? (k % 2 ? .4 : -.4) : 0; }
    const c = coluna('#7ff5ea'); g.add(c); return { i, g, c, pos: g.position }; });
  cena.children.slice(nCena0).forEach(o => bairroG.add(o));
  /* as moedas que caíram dentro das casas novas ficam por cima do telhado */
  moedaPos.forEach(m => { for (const s of solidos) if (Math.hypot(m[0] - s.x, m[2] - s.z) < s.r + 1.5 && m[1] < s.h + 2) m[1] = s.h + 2.5; });

  /* personagens no lugar certo de cada fase */
  poeNpc('lumi', criaLumi(), 0, 2.5, 0, '🐌', 'Lumi'); poeNpc('teo', criaTeo(), 0, 2.5, 0, '💜', 'Téo'); poeNpc('pingo', criaPingo(), 0, 3, 0, '🐰', 'Pingo');
  poeNpc('bot', criaBot(), PORTO.bot.x, 4.5, PORTO.bot.z, '🤖', 'B.O.L.H.A.');
  for (const [id, f, nm, ic] of [['coralino', criaCoralino, 'Maestro Coralino', '🎨'], ['mare', criaMare, 'Dona Maré', '🐢'], ['nara', criaNara, 'Dra. Nara', '🦑']]) { const F = frenteDe(VIZ[id]); poeNpc(id, f(), F.x, 0, F.z, ic, nm); moveNpc(id, F.x, F.z); }
  const LUMI_CASA = frenteDe(VIZ.lumi), TEO_CASA = frenteDe(VIZ.teo);
  /* caminho do "siga o Téo": sobe, desce, faz curva e entra no bairro pelo portal */
  const TEO_WP = [[-12, 4, 18], [-24, 12, 31], [-34, 3, 44], [-44, 9, 47], [PORTAL.x - 6, 5, PORTAL.z + 4], [TEO_CASA.x + 5, 3, TEO_CASA.z + 2], [TEO_CASA.x, 2.5, TEO_CASA.z]].map(([x, h, z]) => new T.Vector3(x, yChao(x, z, 2) + h, z));
  const teo = { wi: 0, chama: 4 };
  function posicionaLume() {
    if (S.e1 === 0) { moveNpc('lumi', PORTO.lumi.x, PORTO.lumi.z); moveNpc('pingo', PORTO.pingo.x, PORTO.pingo.z, 3); moveNpc('teo', PORTO.teo.x, PORTO.teo.z); }
    else { moveNpc('lumi', LUMI_CASA.x, LUMI_CASA.z); moveNpc('pingo', BR.x, BR.z, 5); if (S.e1 === 1) { teo.wi = 0; moveNpc('teo', PORTO.teo.x, PORTO.teo.z); } else moveNpc('teo', TEO_CASA.x, TEO_CASA.z); } }
  posicionaLume();
  /* bebês do berçário nadando em roda */
  PETS.forEach((_, i) => { const b = criaPet(i); b.scale.setScalar(1.1); bairroG.add(b); ber.bebes.push(b); });

  /* ---------- bichinhos ---------- */
  function criaPet(tp) { const g = new T.Group(); let an = () => {};
    if (tp === 0) { const p = criaPingo('#fff4fb', '#ffb3e6'); p.scale.setScalar(.75); p.position.y = -.5; g.add(p); an = p.userData.anima; }
    else if (tp === 1) { const m = M('#ff7a5a'); elipse(g, m, 0, .65, 0, .45, .5, .45); olho(g, -.16, .7, .36, .1); olho(g, .16, .7, .36, .1); sorriso(g, .5, .43, .08);
      const t2 = []; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, p = new T.Group(); p.position.set(Math.cos(a) * .3, .25, Math.sin(a) * .3); g.add(p); add(new T.ConeGeometry(.08, .6, 6), m, 0, -.25, 0, p).rotation.x = Math.PI; t2.push([p, i, a]); }
      an = t => t2.forEach(([p, i, a]) => { p.rotation.x = Math.sin(a) * (.5 + Math.sin(t * 4 + i) * .3); p.rotation.z = -Math.cos(a) * (.5 + Math.sin(t * 4 + i) * .3); }); }
    else if (tp === 2) { elipse(g, M('#4fa86b'), 0, .45, -.05, .5, .3, .55); for (let i = 0; i < 5; i++) elipse(g, M('#79c64a'), Math.cos(i * 1.3) * .25, .66, Math.sin(i * 1.3) * .25 - .05, .12, .05, .12, 8);
      const pele = M('#a7e07a'); elipse(g, pele, 0, .45, .55, .22, .2, .22); olho(g, -.09, .52, .7, .07); olho(g, .09, .52, .7, .07);
      const nd = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const p = new T.Group(); p.position.set(sx * .45, .4, sz * .3); g.add(p); elipse(p, pele, sx * .15, 0, 0, .25, .06, .14); nd.push([p, sx]); }
      an = t => nd.forEach(([p, sx]) => { p.rotation.z = sx * Math.sin(t * 5) * .4; }); }
    else if (tp === 3) { const m = M('#ffcf28', { emissive: '#ff9f00', emissiveIntensity: .6 }); elipse(g, m, 0, .6, 0, .25, .38, .55); olho(g, -.12, .7, .38, .08); olho(g, .12, .7, .38, .08);
      const cauda = add(new T.ConeGeometry(.3, .5, 4), M('#ff87ac', { emissive: '#ff5fa0', emissiveIntensity: .5 }), 0, .6, -.65, g); cauda.rotation.x = -Math.PI / 2; cauda.scale.x = .3;
      add(new T.ConeGeometry(.15, .35, 4), M('#ff87ac'), 0, 1.0, -.05, g).scale.z = .3; an = t => { cauda.rotation.y = Math.sin(t * 8) * .5; }; }
    else if (tp === 4) { elipse(g, M('#d7f06a'), 0, .25, .1, .25, .18, .6); for (let i = 0; i < 3; i++) add(new T.TorusGeometry(.38 - i * .12, .13 - i * .03, 8, 18), M(['#ff9fcf', '#ff87ac', '#ffb3e6'][i]), 0, .6 + i * .05, -.1 + i * .05, g).rotation.y = Math.PI / 2;
      const os = []; for (const s of [-1, 1]) { const p = new T.Group(); p.position.set(s * .1, .35, .55); g.add(p); add(new T.CylinderGeometry(.03, .03, .35, 6), M('#d7f06a'), 0, .17, 0, p); add(new T.SphereGeometry(.07, 8, 6), M('#14141e'), 0, .37, 0, p); os.push([p, s]); }
      an = t => os.forEach(([p, s]) => { p.rotation.z = s * (.2 + Math.sin(t * 3) * .15); }); }
    else { const m = new T.MeshStandardMaterial({ color: '#ffb3e6', emissive: '#ff6fc8', emissiveIntensity: .45, transparent: true, opacity: .75, roughness: .2 }); const d = add(new T.SphereGeometry(.5, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), m, 0, .6, 0, g);
      olho(g, -.15, .8, .38, .08); olho(g, .15, .8, .38, .08); const tt = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; tt.push(add(new T.CylinderGeometry(.03, .02, .8, 5), m, Math.cos(a) * .3, .2, Math.sin(a) * .3, g)); }
      an = t => { d.scale.set(1 + Math.sin(t * 4) * .1, 1 - Math.sin(t * 4) * .1, 1 + Math.sin(t * 4) * .1); tt.forEach((c, i) => { c.rotation.x = Math.sin(t * 3 + i) * .3; }); }; }
    g.userData.anima = an; return g; }
  let meuPet = null; const petEst = { brinca: 0, pula: 0 };
  function poeMeuPet() { if (meuPet || !S.pet) return; meuPet = criaPet(S.pet.t); meuPet.scale.setScalar(1.3); meuPet.position.set(eu.x - 3, eu.y + 1, eu.z); cena.add(meuPet);
    const r = rotulo((PETS[S.pet.t] || PETS[0])[0] + ' ' + S.pet.n); r.position.y = 1.9; r.scale.multiplyScalar(.55); meuPet.add(r); }

  /* ---------- minha casa ---------- */
  let casaMinha = null, solidoMinha = null;
  const giftBits = () => (S.viz.includes('coralino') ? 1 : 0) | (S.viz.includes('mare') ? 2 : 0) | (S.viz.includes('nara') ? 4 : 0) | (S.ferr3 && S.ferr3.includes('luminaria') ? 8 : 0);
  const meuNome = () => { try { return nomeDe(null, euU) || usuario; } catch (e) { return usuario; } };
  function refazCasa() { tiraCasa(casaMinha, solidoMinha); casaMinha = null; solidoMinha = null; if (!S.casa) return; const L = lotes[S.casa.l];
    casaMinha = casaModelo(S.casa.f, S.casa.c, S.casa.e, giftBits(), (MULTI ? '🏠 Casa da Turma' : '🏠 Casa de ' + meuNome()), { q: S.quiosque, v: (S.e4 || 0) >= 6 ? S.veiculo : null }); solidoMinha = poeCasa(casaMinha, L.x, L.z); }
  const casaPos = () => S.casa ? lotes[S.casa.l].pos : new T.Vector3(BR.x, ber.y + 4, BR.z);

  /* ---------- casas e bichinhos dos amigos (vêm junto com a posição do submarino) ---------- */
  const outros = {};
  function lumeCodigo() { const c = S.casa ? `${S.casa.l}${S.casa.f}${S.casa.c}${S.casa.e}` : '----'; return c + giftBits().toString(16) + (S.pet ? S.pet.t : '-') + (S.quiosque && !S.quiosque.prev ? `${S.quiosque.est}${S.quiosque.c}` : '--') + (S.veiculo && (S.e4 || 0) >= 6 ? `${S.veiculo.t}${S.veiculo.c}` : '--') + '|' + (S.pet ? S.pet.n : ''); }
  function lumeOutro(u, q5, nome) { const [, cod = '', pn = ''] = String(q5 || '').split('|'); let o = outros[u]; if (!o) o = outros[u] = { cod: '' };
    const chave = cod + '|' + pn; if (o.chave === chave) return; o.chave = chave;
    tiraCasa(o.g, o.s); o.g = null; if (o.pet) { cena.remove(o.pet); o.pet = null; }
    const m = /^([0-7])([0-3])([0-5])([0-3])([0-9a-f])([0-5-])(?:([0-2-])([0-5-]))?(?:([0-2-])([0-5-]))?$/.exec(cod) || (/^----[0-9a-f]([0-5-])/.test(cod) ? [null, '-', 0, 0, 0, '0', /^----[0-9a-f]([0-5-])/.exec(cod)[1]] : null); if (!m) return;
    const lot = m[1] === '-' ? -1 : +m[1]; if (lot >= 0 && !(S.casa && S.casa.l === lot) && !(obra && obra.l === lot)) { o.lot = lot; o.g = casaModelo(+m[2], +m[3], +m[4], parseInt(m[5], 16), '🏠 Casa de ' + nome, { q: m[7] && m[7] !== '-' ? { est: +m[7], c: +m[8] } : null, v: m[9] && m[9] !== '-' ? { t: +m[9], c: +m[10] } : null }); o.s = poeCasa(o.g, lotes[lot].x, lotes[lot].z); } else o.lot = -1;
    if (m[6] !== '-') { o.pet = criaPet(+m[6]); o.pet.scale.setScalar(1.2); o.pet.position.set(eu.x, eu.y, eu.z); cena.add(o.pet); const nm = limpaNome(pn); if (nm) { const r = rotulo((PETS[+m[6]] || PETS[0])[0] + ' ' + nm); r.position.y = 1.9; r.scale.multiplyScalar(.55); o.pet.add(r); } }
    missao(); }
  function lumeSai(u) { const o = outros[u]; if (!o) return; tiraCasa(o.g, o.s); if (o.pet) cena.remove(o.pet); delete outros[u]; }
  const loteLivre = i => !(S.casa && S.casa.l === i) && !Object.values(outros).some(o => o.g && o.lot === i);

  /* ---------- falas ---------- */
  const DL = {
    intro: [['lumi', 'Oi! Bem-vindo a Maré-Lume! Eu sou a Lumi, uma lesma-do-mar exploradora.'], ['pingo', 'Fiu-fiu! Fiuuu! 🫧', () => { bolha(npc.pingo.g.position.x, npc.pingo.g.position.y + 1.5, npc.pingo.g.position.z, 16, 1); tone(1400, .08, 'sine', .04); setTimeout(() => tone(1800, .12, 'sine', .04), 120); }],
      ['lumi', 'Esse é o Pingo, meu bichinho. Ele fala com assobios!'], ['teo', 'E eu sou o Téo! Vamos brincar de siga o mestre?'],
      ['teo', toque ? 'Use a bolinha amarela para andar. As setas sobem e descem. Me siga!' : 'Use as setas para andar. Espaço sobe e Shift desce. Me siga!']],
    teoChegou: [['teo', 'Uhuu! Você pilota muito bem!'], ['teo', 'Aqui é o Bairro das Conchas, onde a gente mora. A minha casa é essa de bolhas!'], ['teo', 'A Lumi já está esperando você na casa dela, a concha azul com luzinhas. Siga a seta!']],
    ferramentas: [['lumi', 'Que bom que você chegou! Todo explorador precisa de ferramentas.'], ['lumi', 'Tome: uma rede 🥅 para pegar coisas e um sonar 📡 para achar tesouros!', () => { S.ferr = true; lumeMissao(); tone(880, .12, 'triangle', .05); setTimeout(() => tone(1175, .18, 'triangle', .05), 140); }],
      ['lumi', 'Ache cinco lumicristais. São pedrinhas que brilham azul e rosa.'], ['lumi', 'O sonar apita mais rápido quando um cristal está perto. Toque no 📡 para procurar!']],
    cristais: [['lumi', 'Cinco lumicristais! Que lindos!'], ['lumi', 'Agora você sabe pilotar, usar a rede e o sonar. Você é um Explorador das Bolhas!']],
    casa: [['lumi', 'Todo explorador precisa de uma casa. E aqui no bairro tem lotes livres!'], ['lumi', 'Vá até um lote brilhante 🏠 e monte a sua casa do jeito que você quiser.']],
    coralino: [['coralino', 'Ah, um vizinho novo! Eu sou o Maestro Coralino, o artista do bairro.'], ['coralino', 'Toda casa precisa de música. Escute só…', () => melodia([523, 659, 784, 1046, 784, 1046])], ['coralino', 'Este sino de concha é para a sua casa. Ele balança com a corrente do mar!']],
    mare: [['mare', 'Seja bem-vindo! Eu sou a Dona Maré, do Bistrô Concha Azul.'], ['mare', 'Aqui no bairro todo mundo se ajuda e divide o que tem.'], ['mare', 'Trouxe mudinhas de algas e corais para o seu jardim!']],
    nara: [['nara', 'Olá! Eu sou a Dra. Nara, cientista. Viu? Eu mudo de cor quando fico feliz!'], ['nara', 'Inventei um poste de luz lume. Ele brilha sem precisar de tomada!'], ['nara', 'Vou colocar um na frente da sua casa. Pronto!']],
    pingo: [['pingo', 'Fiu-fiu! Fiu fiu fiuuu! 💖'], ['bot', 'Bip! Tradução do B.O.L.H.A.: "Esses bebês querem um amigo. Escolha um para morar com você!"']],
  };
  function melodia(ns) { ns.forEach((f, i) => setTimeout(() => tone(f, .22, 'triangle', .05), i * 180)); }
  const ditosL = new Set();
  const chaveL = id => S.e1 < 5 ? 'e1-' + S.e1 : 'e2-' + S.e2 + (S.e2 === 1 ? '-' + id : '');
  function lumeAuto(id) { if (S.e2 >= 4) return e3Auto(id); if (ditosL.has(chaveL(id))) return false;
    if (S.e1 < 5) return (S.e1 === 0 && ['lumi', 'teo', 'pingo'].includes(id)) || ((S.e1 === 2 || S.e1 === 4) && id === 'lumi');
    return (S.e2 === 1 && VIZ_IDS.includes(id) && !S.viz.includes(id)) || (S.e2 === 2 && id === 'pingo'); }
  function lumeFala(id) { if (!lumeAtivo()) return false; if (S.e2 >= 4) return e3Fala(id); const k = chaveL(id);
    if (S.e1 === 0 && ['lumi', 'teo', 'pingo'].includes(id)) { ditosL.add(k); conversa(DL.intro, () => { S.e1 = 1; teo.wi = 0; }); return true; }
    if (S.e1 === 2 && id === 'lumi') { ditosL.add(k); conversa(DL.ferramentas, () => { S.e1 = 3; S.ferr = true; }); return true; }
    if (S.e1 === 4 && id === 'lumi') { ditosL.add(k); conversa(DL.cristais, () => { S.e1 = 5; ganhaMedalha('🫧', 'Explorador das Bolhas', 'Você conheceu a turma e aprendeu a pilotar!', () => conversa(DL.casa)); }); return true; }
    if (S.e1 >= 5 && S.e2 === 1 && VIZ_IDS.includes(id) && !S.viz.includes(id)) { ditosL.add(k); conversa(DL[id], () => presente(id)); return true; }
    if (S.e1 >= 5 && (S.e2 === 2 || (S.e2 > 2 && !S.pet)) && id === 'pingo') { ditosL.add(k); conversa(DL.pingo, () => abrePets()); return true; }
    return false; }
  function presente(id) { if (S.viz.includes(id)) return; S.viz.push(id); refazCasa(); const p = casaPos(); bolha(p.x, p.y + 3, p.z, 40, 6); tone(988, .12, 'triangle', .05); setTimeout(() => tone(1318, .2, 'triangle', .05), 140);
    dica('🎁 Presente novo na sua casa!'); ultCh = '';
    if (S.viz.length >= 3) { S.e2 = 2; setTimeout(() => conversa([['bot', 'Bip! Você conheceu todos os vizinhos! O Pingo está chamando no Berçário dos Bichinhos, no meio do bairro.']]), 300); } }

  /* ---------- medalha ---------- */
  function ganhaMedalha(ic, titulo, sub, depois, soMostra) { if (!soMostra && !S.med.includes(titulo)) S.med.push(titulo); salva();
    const d = document.createElement('div'); d.className = 'mar-medalha'; d.innerHTML = `<div><b>${ic}</b><h2>${soMostra ? '✨' : '🏅'} ${titulo}</h2><p>${sub}</p></div>`; raiz.append(d);
    melodia([523, 659, 784, 1046]); for (let i = 0; i < 4; i++) setTimeout(() => bolha(eu.x + (Math.random() - .5) * 8, eu.y + 2, eu.z + (Math.random() - .5) * 8, 20, 3), i * 200);
    let ok = false; const fecha = () => { if (ok) return; ok = true; d.remove(); depois && depois(); };
    d.addEventListener('pointerdown', e => e.stopPropagation()); d.addEventListener('click', e => { e.stopPropagation(); fecha(); }); setTimeout(fecha, 6000); }

  /* ---------- montar a casa ---------- */
  let obra = null, foco = null;
  function abreObra(l, novo) { if (obra || dlg.at) return; const base = S.casa && !novo ? S.casa : { l, f: 0, c: 0, e: 0 };
    obra = { l: base.l, f: base.f, c: base.c, e: base.e, novo }; const L = lotes[obra.l]; foco = { x: L.x, y: L.y, z: L.z, r: 27, alto: 9, olha: -4.5, a: viradoCentro(L) + .45 };
    if (casaMinha) casaMinha.visible = false; previewObra(); lumeMissao();
    const d = document.createElement('div'); d.className = 'mar-pop mar-obra';
    d.innerHTML = `<div class="cx"><h2>🏠 ${novo ? 'Monte a sua casa!' : 'Reforme a sua casa!'}</h2>
      <h3>Formato</h3><div class="op" data-g="f">${FORMAS.map(([e, n], i) => `<button data-v="${i}"><b>${e}</b>${n}</button>`).join('')}</div>
      <h3>Cor</h3><div class="op" data-g="c">${CORES_CASA.map((c, i) => `<button class="cor" data-v="${i}" style="background:${c}" aria-label="Cor ${i + 1}"></button>`).join('')}</div>
      <h3>Enfeite</h3><div class="op" data-g="e">${ENFEITES.map(([e, n], i) => `<button data-v="${i}"><b>${e}</b>${n}</button>`).join('')}</div>
      <button class="ok">${novo ? 'Construir! 🔨' : 'Pronto ✔'}</button><button class="nao">${novo ? 'Outro lote' : 'Cancelar'}</button></div>`;
    raiz.append(d); const marca = () => d.querySelectorAll('.op').forEach(op => op.querySelectorAll('button').forEach(b => b.classList.toggle('sel', +b.dataset.v === obra[op.dataset.g]))); marca();
    d.addEventListener('pointerdown', e => e.stopPropagation());
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b || !obra) return;
      const op = b.closest('.op'); if (op) { obra[op.dataset.g] = +b.dataset.v; marca(); previewObra(); tone(520 + (+b.dataset.v) * 90, .07, 'triangle', .04); return; }
      if (b.classList.contains('ok')) { d.remove(); confirmaObra(); } else { d.remove(); cancelaObra(); } }); }
  let previa = null, previaS = null;
  function previewObra() { tiraCasa(previa, previaS); const L = lotes[obra.l]; previa = casaModelo(obra.f, obra.c, obra.e, giftBits(), (MULTI ? '🏠 Casa da Turma' : '🏠 Casa de ' + meuNome())); previaS = poeCasa(previa, L.x, L.z); }
  function cancelaObra() { tiraCasa(previa, previaS); previa = null; obra = null; foco = null; if (casaMinha) casaMinha.visible = true; lumeMissao(); }
  function confirmaObra() { const o = obra; tiraCasa(previa, previaS); previa = null; obra = null; S.casa = { l: o.l, f: o.f, c: o.c, e: o.e }; salva(); refazCasa(); ultCh = '';
    casaMinha.scale.y = .02; obraAnim = 1.4; const L = lotes[o.l]; for (let i = 0; i < 7; i++) setTimeout(() => { bolha(L.x + (Math.random() - .5) * 8, L.y + 1, L.z + (Math.random() - .5) * 8, 12, 2); tone(300 + i * 80, .07, 'square', .03); }, i * 180);
    setTimeout(() => { foco = null; if (o.novo && S.e2 === 0) { S.e2 = 1; salva(); missao(); conversa([['bot', 'Bip bip! Casa nova no Bairro das Conchas! 🎉'], ['bot', 'Agora conheça os vizinhos: o Maestro Coralino, a Dona Maré e a Dra. Nara. Cada um tem um presente para você!']]); } else dica('🏠 Casa reformada!'); }, 1800); }
  let obraAnim = 0;

  /* ---------- adotar um bichinho ---------- */
  let petsAberto = false;
  function abrePets() { if (petsAberto || S.pet) return; petsAberto = true; foco = { x: BR.x, y: ber.y, z: BR.z, r: 13, alto: 7, olha: .5, a: viradoCentro(PORTAL) + Math.PI + .4 }; let esc = -1, nome = '';
    const d = document.createElement('div'); d.className = 'mar-pop mar-pets'; raiz.append(d);
    const passo1 = () => { d.innerHTML = `<div class="cx"><h2>🐾 Escolha o seu bichinho!</h2><div class="op">${PETS.map(([e, n], i) => `<button data-p="${i}"><b>${e}</b>${n}</button>`).join('')}</div><button class="nao">Agora não</button></div>`; };
    const passo2 = () => { d.innerHTML = `<div class="cx"><h2>${PETS[esc][0]} Que nome ele vai ter?</h2><div class="op">${NOMES_PET.map(n => `<button data-n="${n}"><b>✨</b>${n}</button>`).join('')}</div>
      <input maxlength="12" placeholder="ou escreva um nome" aria-label="Nome do bichinho"><br><button class="ok">Adotar! 💖</button><button class="nao">Voltar</button></div>`;
      const inp = d.querySelector('input'); inp.addEventListener('input', () => { nome = limpaNome(inp.value); d.querySelectorAll('[data-n]').forEach(b => b.classList.remove('sel')); }); inp.addEventListener('keydown', e => e.stopPropagation()); };
    passo1(); petEsc = -1;
    d.addEventListener('pointerdown', e => e.stopPropagation());
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.p != null) { esc = petEsc = +b.dataset.p; tone(600 + esc * 70, .1, 'triangle', .04); passo2(); return; }
      if (b.dataset.n) { nome = b.dataset.n; d.querySelector('input').value = ''; d.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('sel', x === b)); tone(800, .06, 'triangle', .04); return; }
      if (b.classList.contains('nao')) { if (esc < 0) { d.remove(); petsAberto = false; foco = null; return; } esc = petEsc = -1; nome = ''; passo1(); return; }
      if (b.classList.contains('ok')) { if (!nome) { const inp = d.querySelector('input'); inp.focus(); inp.placeholder = 'Escolha um nome ✨'; return; } d.remove(); adota(esc, nome); } }); }
  let petEsc = -1;
  function adota(t, nome) { petsAberto = false; foco = null; petEsc = -1; S.pet = { t, n: limpaNome(nome) || 'Bolinha', amor: 0 }; S.e2 = Math.max(S.e2, 3); salva(); ultCh = '';
    poeMeuPet(); const b = ber.bebes[t]; if (b) meuPet.position.copy(b.position); melodia([784, 988, 1175, 1568]); bolha(BR.x, ber.y + 3, BR.z, 30, 4);
    lumeMissao(); missao();
    conversa([['pingo', 'Fiu-fiu-fiuuu! 💖'], ['bot', `Bip! ${S.pet.n} agora faz parte da sua família e vai nadar com você.`], ['bot', 'Toque na patinha 🐾 para dar comida, brincar e fazer carinho.'], ['bot', `Leve ${S.pet.n} para conhecer a sua casa nova!`]]); }

  /* ---------- cuidar do bichinho (sem castigo: ele só fica feliz) ---------- */
  const flutuantes = [];
  function flutua(e, p, tam = 1.1) { const s = emojiSprite(e, tam); s.position.copy(p); cena.add(s); flutuantes.push({ s, t: 0 }); }
  function cuida(acao) { if (!meuPet || !S.pet) return; const p = meuPet.position;
    if (acao === 'comer') { flutua('🍤', _lv.set(p.x, p.y + 2.2, p.z)); setTimeout(() => { if (!meuPet) return; petEst.pula = .6; flutua('😋', _lv.set(meuPet.position.x, meuPet.position.y + 1.5, meuPet.position.z)); tone(700, .08, 'triangle', .04); setTimeout(() => tone(900, .1, 'triangle', .04), 90); }, 650); }
    else if (acao === 'brincar') { petEst.brinca = 2.4; tone(600, .1, 'sine', .04); setTimeout(() => tone(900, .12, 'sine', .04), 120); }
    else { for (let i = 0; i < 3; i++) setTimeout(() => meuPet && flutua('❤️', _lv.set(meuPet.position.x + (Math.random() - .5), meuPet.position.y + 1.2, meuPet.position.z + (Math.random() - .5)), .8), i * 160); petEst.pula = .4; tone(1046, .12, 'triangle', .04); }
    S.pet.amor = (S.pet.amor || 0) + 1; salva(); const h = $('.mar-cuida h4'); if (h) h.textContent = `${PETS[S.pet.t][0]} ${S.pet.n} ❤️ ${S.pet.amor}`; }
  function abreCuida() { const v = raiz.querySelector('.mar-cuida'); if (v) { v.remove(); return; } if (!S.pet) return;
    const d = document.createElement('div'); d.className = 'mar-cuida'; d.innerHTML = `<h4>${PETS[S.pet.t][0]} ${S.pet.n} ❤️ ${S.pet.amor || 0}</h4><button data-b="comer">🍤 Comida</button><button data-b="brincar">🫧 Brincar</button><button data-b="carinho">❤️ Carinho</button><button data-b="petcam">📷 Virar o bichinho</button>`; raiz.append(d); }

  /* ---------- sonar ---------- */
  const sonarAnel = add(new T.TorusGeometry(1, .12, 6, 40), new T.MeshBasicMaterial({ color: '#7ff5ea', transparent: true, opacity: 0, depthWrite: false, fog: false }), 0, -999, 0); sonarAnel.rotation.x = Math.PI / 2; let sonarT = 1, sonarV = 0;
  function sonarAlvo() { if (S.e1 === 3) return maisPerto(cris.filter(c => !S.cris.includes(c.i))); let b = null, bd = 1e9; moedaPos.forEach(([x, y, z], i) => { if (S.moedas.includes(i)) return; const d = Math.hypot(x - eu.x, z - eu.z); if (d < bd) { bd = d; b = { pos: _lv2.set(x, y, z) }; } }); return b; }
  function ping(forte) { sonarV = forte ? 1 : .6; sonarAnel.position.set(eu.x, eu.y, eu.z); const a = sonarAlvo(); const d = a ? Math.hypot(a.pos.x - eu.x, a.pos.z - eu.z) : 999;
    tone(d < 15 ? 1600 : d < 40 ? 1250 : 900, .09, 'sine', .05);
    if (forte) { if (!a) dica('📡 Nada escondido por perto.'); else dica(d < 15 ? '📡 🔥 Bem pertinho!' : d < 40 ? '📡 🌡️ Está perto! Siga a seta.' : '📡 ❄️ Está longe. Siga a seta amarela!'); cris.forEach(c => { c.flash = 3; }); } }
  const _lv = new T.Vector3(), _lv2 = new T.Vector3(), _lv3 = new T.Vector3();

  /* ---------- alvo, missão e quem está perto ---------- */
  function alvoLume() { if (S.e2 >= 4) return alvoE3();
    if (S.e1 < 5) { if (S.e1 === 1) return { p: npc.teo.g.position, ic: '💜', t: 'Siga o Téo!' };
      if (S.e1 === 3) { const c = maisPerto(cris.filter(c => !S.cris.includes(c.i))); return { p: c ? c.pos : npc.lumi.g.position, ic: '💎', t: `Ache os lumicristais: ${S.cris.length} de 5` }; }
      return { p: npc.lumi.g.position, ic: '🐌', t: S.e1 === 0 ? 'Conheça a Lumi' : S.e1 === 2 ? 'Vá até a casa da Lumi' : 'Leve os lumicristais para a Lumi' }; }
    if (S.e2 === 0) { const l = maisPerto(lotes.filter(l => loteLivre(l.i))); return { p: l ? l.pos : npc.lumi.g.position, ic: '🏠', t: 'Escolha um lote e monte a sua casa' }; }
    if (S.e2 === 1) { const v = maisPerto(VIZ_IDS.filter(id => !S.viz.includes(id)).map(id => ({ pos: npc[id].g.position }))); return { p: v ? v.pos : casaPos(), ic: '🎁', t: `Conheça os vizinhos: ${S.viz.length} de 3` }; }
    if (S.e2 === 2) return { p: npc.pingo.g.position, ic: '🐾', t: 'Vá ao Berçário dos Bichinhos' };
    return { p: casaPos(), ic: '🏠', t: `Leve ${S.pet ? S.pet.n : 'seu bichinho'} para casa` }; }
  function lumeMarca(id) { if (S.e2 >= 4) return S.e3 >= 6 ? e4Marca(id) : id === 'fagulha' && [0, 2, 5].includes(S.e3); if (S.e1 < 5) return (id === 'lumi' && S.e1 !== 1 && S.e1 !== 3) || (id === 'teo' && S.e1 === 1);
    return (S.e2 === 1 && VIZ_IDS.includes(id) && !S.viz.includes(id)) || (S.e2 === 2 && id === 'pingo'); }
  function lumeMissao() { const at = lumeAtivo();
    lotes.forEach(l => { const v = at && S.e1 >= 5 && S.e2 === 0 && loteLivre(l.i) && !(obra && obra.l === l.i); l.anel.visible = v; l.c.visible = v; l.e.visible = v; });
    cris.forEach(c => { c.g.visible = !S.cris.includes(c.i) && S.e1 <= 3; c.c.visible = S.e1 === 3; });
    const fs = $('[data-b="sonar"]'), fp = $('[data-b="pet"]'); if (fs) fs.hidden = !S.ferr || estado !== 'mar'; if (fp) fp.hidden = !S.pet || estado !== 'mar'; for (const k of ['mergulho', 'constroi']) { const b = $(`[data-b="${k}"]`); if (b) b.hidden = estado !== 'mar'; } if (mg.on || pc.on) for (const k of ['sonar', 'mochila', 'lanterna', 'constroi', 'emobt', 'veiculo', mg.on ? 'pet' : 'mergulho']) { const b = $(`[data-b="${k}"]`); if (b) b.hidden = true; } e3Missao(); }
  function lumePerto(pb) { if (obra || petsAberto || pausaLume()) return null; if (S.e2 >= 4) pb = e3Perto(pb);
    if (S.e1 >= 5 && S.e2 === 0) { let bi = -1, bd = 7.5; lotes.forEach(l => { if (!loteLivre(l.i)) return; const d = Math.hypot(l.x - eu.x, l.z - eu.z); if (d < bd) { bd = d; bi = l.i; } }); if (bi >= 0) return 'lote' + bi; }
    if (!pb && S.casa && S.e2 >= 1) { const L = lotes[S.casa.l]; if (Math.hypot(L.x - eu.x, L.z - eu.z) < 10) return 'casa'; }
    return pb; }
  function rotuloPerto(pb) { if (pb === 'bau') return '🧰 Abrir'; if (pb.startsWith('lote')) return '🏠 Morar aqui'; if (pb.startsWith('mina')) return `⛏️ ${cristaisMina[+pb.slice(4)].golpes}/3`; if (pb === 'maker') return '🛠️ Fazer'; if (pb === 'construirq') return '🏗️ Construir'; if (pb === 'quiosque') return '🍔 Abrir'; if (pb === 'casa') return '🎨 Pintar'; return `💬 ${QUEM[pb][1].split(' ').slice(-1)[0]}`; }
  function lumeAcao(id) { if (!id) return true; if (id.startsWith('mina')) { minera(+id.slice(4)); return true; } if (id === 'maker') { abreMaker(); return true; } if (id === 'construirq') { abreConstrucao(); return true; } if (id === 'quiosque') { abreAtendimento(); return true; } if (id.startsWith('lote')) { abreObra(+id.slice(4), true); return true; } if (id === 'casa') { abreObra(S.casa.l, false); return true; } return false; }
  function lumeChegada() { if (S.e2 >= 4) return e3Chegada(); const a = alvoLume();
    if (S.e1 === 0) conversa([['bot', 'Bip bop! Chegamos ao Porto das Bolhas, em Maré-Lume! A Lumi está esperando você.']]);
    else if (S.e1 === 1) conversa([['bot', 'Bip! O Téo quer brincar de siga o mestre. Siga o Téo!']]);
    else conversa([['bot', 'Bip! Bem-vindo de volta a Maré-Lume! ' + a.t + '.']]); }
  function fimLume() { S.e2 = 4; salva(); ganhaMedalha('🏠', 'Morador de Maré-Lume', 'Você tem casa, vizinhos e um bichinho!', () => {
    conversa([['lumi', 'Agora você é nosso vizinho! Bem-vindo ao bairro!'], ['bot', 'Bip! Chamada da Oficina Engrenagem Marinha: o Fagulha, o inventor, precisa de um ajudante. Siga a seta!']]); missao(); }); }

  /* ---------- o que acontece a cada quadro ---------- */
  function pausaLume() { return !!(obra || petsAberto || makerAberto || quiAberto || atendAberto || veicAberto || raiz.querySelector('.mar-medalha')); }
  function lumeQuadro(dt, t, P) {
    e3Quadro(dt, t, P);
    const longe = Math.hypot(cam.position.x - BR.x, cam.position.z - BR.z) > 235; bairroG.visible = !longe; for (const id of VIZ_IDS) npc[id].g.visible = !longe;
    if (!longe) casas.forEach(g => g.userData.anima(t));
    if (obraAnim > 0 && casaMinha) { obraAnim -= dt; casaMinha.scale.y = Math.min(1, 1 - Math.max(0, obraAnim) / 1.4) || .02; }
    lotes.forEach(l => { if (l.e.visible) l.e.position.y = 4 + Math.sin(t * 3 + l.i) * .3; });
    cris.forEach(c => { if (!c.g.visible) return; c.g.rotation.y += dt; c.flash = Math.max(0, (c.flash || 0) - dt); c.g.scale.setScalar(1 + Math.sin(t * 3 + c.i) * .06 + c.flash * .25); });
    /* bebês do berçário */
    ber.bebes.forEach((b, i) => { const a = t * .4 + i / ber.bebes.length * Math.PI * 2, esc = i === petEsc; b.position.set(BR.x + Math.cos(a) * 4.5, ber.y + 2.6 + Math.sin(t * 2 + i) * .3 + (esc ? Math.abs(Math.sin(t * 6)) * .8 : 0), BR.z + Math.sin(a) * 4.5); b.rotation.y = -a; b.scale.setScalar(esc ? 1.6 : 1.1); b.userData.anima(t); b.visible = !(S.pet && S.pet.t === i && meuPet); });
    /* siga o Téo */
    if (S.e1 === 1 && estado === 'mar' && !dlg.at) { const n = npc.teo, w = TEO_WP[Math.min(teo.wi, TEO_WP.length - 1)], cur = _lv.set(n.g.position.x, n.y, n.g.position.z), d = cur.distanceTo(w), dSub = Math.hypot(cur.x - eu.x, cur.z - eu.z, cur.y - eu.y);
      if (d > .6 && dSub < 20) { const dir = _lv2.copy(w).sub(cur).normalize(); cur.addScaledVector(dir, Math.min(d, dt * 8)); n.g.position.x = cur.x; n.g.position.z = cur.z; n.y = cur.y; n.g.rotation.y = Math.atan2(dir.x, dir.z); if (Math.random() < dt * 8) bolha(cur.x, cur.y + 1.2, cur.z, 1, .4); }
      else if (d <= .6 && dSub < 12) { teo.wi++; tone(660 + teo.wi * 70, .08, 'triangle', .04); if (teo.wi >= TEO_WP.length) { S.e1 = 2; salva(); posicionaLume(); missao(); conversa(DL.teoChegou); } }
      else if (dSub >= 20) { teo.chama -= dt; if (teo.chama < 0) { teo.chama = 7; dica('💜 O Téo está esperando você! Siga a seta.'); } } }
    /* lumicristais */
    if (S.e1 === 3) { for (const c of cris) if (c.g.visible && c.pos.distanceTo(P) < 4.8 * alc()) { S.cris.push(c.i); salva(); c.g.visible = false; c.c.visible = false; bolha(c.pos.x, c.pos.y, c.pos.z, 24, 2); melodia([1046, 1318]); flutua('💎', _lv.copy(c.pos));
        const n = S.cris.length; if (n >= 5) { S.e1 = 4; salva(); conversa([['bot', 'Bip bip! 🥅 Cinco lumicristais na rede! Leve para a Lumi.']]); } else { legenda(`🥅 Pegou um lumicristal!`, `Faltam ${5 - n}`); setTimeout(() => legenda(''), 1800); } missao(); }
      sonarT -= dt; if (sonarT < 0) { const a = sonarAlvo(), dd = a ? Math.hypot(a.pos.x - eu.x, a.pos.z - eu.z) : 99; sonarT = Math.max(.35, Math.min(2.6, dd / 22)); ping(false); } }
    if (sonarV > 0) { sonarV -= dt * .9; const k = 1 - sonarV; sonarAnel.position.set(eu.x, eu.y, eu.z); sonarAnel.scale.setScalar(1 + k * 22); sonarAnel.material.opacity = Math.max(0, sonarV) * .7; } else sonarAnel.material.opacity = 0;
    /* meu bichinho nada junto */
    if (meuPet && !pc.on) { const lado = petEst.brinca > 0 ? _lv.set(Math.cos(t * 5) * 3.5, 1.5 + Math.sin(t * 7), Math.sin(t * 5) * 3.5) : _lv.set(-Math.cos(eu.yaw) * 3.2, .6 + Math.sin(t * 2.4) * .35, Math.sin(eu.yaw) * 3.2);
      const alvoP = _lv2.set(eu.x + lado.x, eu.y + lado.y, eu.z + lado.z); petEst.brinca -= dt; petEst.pula = Math.max(0, petEst.pula - dt);
      const ant = _lv3.copy(meuPet.position); meuPet.position.lerp(alvoP, 1 - Math.exp(-dt * (petEst.brinca > 0 ? 6 : 2.4))); meuPet.position.y += Math.sin(petEst.pula * 10) * petEst.pula * .6; foraDoSub(meuPet.position);
      const mv = alvoP.sub(ant); if (mv.lengthSq() > .01) meuPet.rotation.y = Math.atan2(mv.x, mv.z); meuPet.userData.anima(t);
      if (petEst.brinca > 0 && Math.random() < dt * 10) bolha(meuPet.position.x, meuPet.position.y, meuPet.position.z, 1, .4); }
    /* bichinhos dos amigos */
    let k = 0; for (const u in outros) { const o = outros[u]; if (!o.pet) continue; k++; const s = k % 2 ? 1 : -1, tr = 3.5 + Math.ceil(k / 2) * 2;
      const alvoO = _lv.set(eu.x - fwd.x * tr + Math.cos(eu.yaw) * s * 1.8, eu.y + .8 + Math.sin(t * 2 + k) * .3, eu.z - fwd.z * tr - Math.sin(eu.yaw) * s * 1.8); o.pet.position.lerp(alvoO, 1 - Math.exp(-dt * 2)); foraDoSub(o.pet.position); o.pet.rotation.y = eu.yaw + Math.PI; o.pet.userData.anima(t); }
    /* emojis flutuando */
    for (let i = flutuantes.length - 1; i >= 0; i--) { const f = flutuantes[i]; f.t += dt; f.s.position.y += dt * 1.2; f.s.material.opacity = Math.max(0, 1 - f.t / 1.5); if (f.t > 1.5) { cena.remove(f.s); f.s.material.map.dispose(); f.s.material.dispose(); flutuantes.splice(i, 1); } }
    /* levar o bichinho para casa */
    if (S.e2 === 3 && S.casa && !dlg.at && !pausaLume()) { const L = lotes[S.casa.l]; if (Math.hypot(L.x - eu.x, L.z - eu.z) < 11) { const p = casaPos(); for (let i = 0; i < 6; i++) setTimeout(() => bolha(p.x + (Math.random() - .5) * 10, p.y + 2, p.z + (Math.random() - .5) * 10, 18, 3), i * 150); fimLume(); } }
  }

  /* ================= Maré-Lume · Etapa 3 (Coletor das Marés) =================
     O Fagulha (caranguejo-eremita inventor) ensina a coletar materiais e a fabricar ferramentas na bancada MaréMaker.
     Maréferro no Vale dos Naufrágios + Algafibra na Floresta das Algas → Picareta Marinha;
     Coralita nos Jardins de Coral (bioma novo) e Lumicristal nas Minas Prismáticas (bioma novo, com a picareta);
     no fim, Lanterna Lumicristal (luz no submarino) e Luminária de Coralita (enfeite na casa). */
  const FG = { x: 52, z: 52 }, JC = { x: -20, z: -125 }, MP = { x: 140, z: 30 };
  const MAT = { ferro: ['🔩', 'Maréferro'], alga: ['🌿', 'Algafibra'], coral: ['🪸', 'Coralita'], cris: ['💎', 'Lumicristal'] };
  const RECEITAS = { picareta: { ic: '⛏️', n: 'Picareta Marinha', usa: { ferro: 2, alga: 2 }, d: 'Quebra pedras e cristais' }, lanterna: { ic: '🔦', n: 'Lanterna Lumicristal', usa: { cris: 2, ferro: 1 }, d: 'Uma luz azul em volta do submarino' }, luminaria: { ic: '🏮', n: 'Luminária de Coralita', usa: { coral: 3, cris: 1 }, d: 'Um enfeite que brilha na sua casa' } };
  const BIOMAS = [{ id: 'agua', n: 'Campos Luminosos', ic: '🎐', ...LUG.agua, r: 55 }, { id: 'alga', n: 'Floresta das Algas Gigantes', ic: '🌿', ...LUG.alga, r: 55 }, { id: 'nau', n: 'Vale dos Naufrágios', ic: '⚓', ...LUG.nau, r: 40 }, { id: 'jc', n: 'Jardins de Coral', ic: '🪸', ...JC, r: 42 }, { id: 'mp', n: 'Minas Prismáticas', ic: '💎', ...MP, r: 36 }];
  S.mat = Object.assign({ ferro: 0, alga: 0, coral: 0, cris: 0 }, S.mat || {}); S.ferr3 = S.ferr3 || []; S.bio = S.bio || []; S.pk3 = S.pk3 || []; S.mina = S.mina || [];
  if (S.e3 == null) S.e3 = 0;
  Object.assign(QUEM, { fagulha: ['🦀', 'Fagulha'] });
  Object.assign(PAPO, { fagulha: ['Cuidado com as faíscas! Hehe.', 'Uma ferramenta boa resolve tudo!', 'Já reparou como a MaréMaker brilha?', 'B.O.L.H.A., cadê minha chave inglesa?'] });
  function criaFagulha() { const g = new T.Group(), ver = M('#ff6b3d', { roughness: .45 }), concha = M('#ecd3a8', { roughness: .5 }), concha2 = M('#d8a86a', { roughness: .5 });
    for (let i = 0; i < 4; i++) { const t = add(new T.TorusGeometry(.75 - i * .15, .32 - i * .05, 10, 22), i % 2 ? concha : concha2, 0, 1.25 + i * .38, -.5, g); t.rotation.x = Math.PI / 2; }
    add(new T.ConeGeometry(.18, .5, 10), concha, 0, 2.75, -.5, g);
    const eng = add(new T.TorusGeometry(.3, .09, 6, 10), M('#8d99a6', { metalness: .7, roughness: .3 }), .72, 1.7, -.5, g); eng.rotation.y = Math.PI / 2;
    add(new T.CylinderGeometry(.03, .03, .5, 6), M('#5a6470'), -.35, 2.75, -.5, g); const lamp = add(new T.SphereGeometry(.16, 10, 8), M('#fff6b0', { emissive: '#ffe34f', emissiveIntensity: 1 }), -.35, 3.05, -.5, g);
    add(new T.CylinderGeometry(.18, .18, .35, 10), M('#49d6ce', { metalness: .4 }), .45, 2.35, -.5, g).rotation.z = .4;
    elipse(g, ver, 0, .85, .25, .62, .45, .55); elipse(g, M('#ffb08a'), 0, .75, .62, .4, .25, .2);
    for (const s of [-1, 1]) { add(new T.CylinderGeometry(.05, .05, .6, 6), ver, s * .2, 1.45, .45, g).rotation.z = -s * .2; olho(g, s * .27, 1.8, .5, .14); add(new T.TorusGeometry(.17, .04, 6, 16), M('#5a6470', { metalness: .6 }), s * .27, 1.8, .6, g); }
    add(new T.BoxGeometry(.2, .03, .03), M('#5a6470'), 0, 1.82, .6, g); sorriso(g, .95, .8, .12);
    const garras = []; for (const s of [-1, 1]) { const p = new T.Group(); p.position.set(s * .75, 1.0, .45); g.add(p); elipse(p, ver, s * .15, 0, .1, .28, .22, .32); const d = add(new T.ConeGeometry(.1, .35, 8), ver, s * .15, .12, .45, p); d.rotation.x = Math.PI / 2; garras.push([p, s, d]); }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) add(new T.CylinderGeometry(.05, .04, .6, 6), ver, s * .55, .4, .1 - i * .25, g).rotation.z = s * .9;
    g.userData.anima = t => { eng.rotation.x = t * 2; lamp.material.emissiveIntensity = .7 + Math.sin(t * 7) * .3; garras.forEach(([p, s, d]) => { p.rotation.z = s * Math.sin(t * 2.2 + s) * .25; d.rotation.z = Math.sin(t * 6) * .3; }); };
    g.scale.setScalar(1.35); return g; }
  const JCv = new T.Vector3(JC.x, chao(JC.x, JC.z) + 8, JC.z), MPv = new T.Vector3(MP.x, chao(MP.x, MP.z) + 8, MP.z);
  const PECAS_CORAL = [[JC.x + 14, JC.z + 8], [JC.x - 18, JC.z - 6], [JC.x + 4, JC.z - 22]];
  const BLOCOS_POS = [[JC.x + 26, JC.z - 10], [JC.x - 6, JC.z + 22], [JC.x - 30, JC.z + 12], [JC.x + 12, JC.z - 34]];
  const longeG = []; /* grupos que somem de longe */
  const novoG = (P, raio) => { const g = new T.Group(); cena.add(g); longeG.push({ g, P, r: raio }); return g; };
  /* ---------- Oficina Engrenagem Marinha e a bancada MaréMaker ---------- */
  const fgG = novoG(FG, 30), fgY = yChao(FG.x, FG.z, 8), virFG = Math.atan2(-FG.x, -FG.z);
  const BANCA = { x: FG.x + Math.sin(virFG) * 10, z: FG.z + Math.cos(virFG) * 10 }; BANCA.y = yChao(BANCA.x, BANCA.z, 3);
  const engs = [];
  { const g = new T.Group(); g.position.set(FG.x, fgY, FG.z); g.rotation.y = virFG; fgG.add(g);
    add(new T.CylinderGeometry(7.5, 8, 4, 30), caustica(M('#cfd8e3', { metalness: .3 })), 0, -1.6, 0, g);
    add(new T.CylinderGeometry(5.5, 6, 5, 24), caustica(M('#ff9f43', { metalness: .2 })), 0, 2.6, 0, g); add(new T.SphereGeometry(5.5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), caustica(M('#ffcf28', { metalness: .3 })), 0, 5.1, 0, g);
    add(new T.CylinderGeometry(2.6, 2.8, 3.4, 18), caustica(M('#49d6ce', { metalness: .2 })), -6.5, 1.8, -1.5, g); add(new T.SphereGeometry(2.6, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), M('#7ff5ea', { transparent: true, opacity: .55, roughness: .05 }), -6.5, 3.5, -1.5, g);
    for (const [x, y, z, r, k] of [[5.6, 4.5, 1, 1.8, 1], [5.9, 2.2, -1.5, 1.2, -1.6], [-3.2, 7.6, 2, 1.1, 2]]) { const e = add(new T.TorusGeometry(r, .35, 6, 12), M('#8d99a6', { metalness: .7, roughness: .3 }), x, y, z, g); e.rotation.y = Math.PI / 2 - (x < 0 ? Math.PI / 2 : 0); e.userData.k = k; e.userData.vivo = true; engs.push(e); }
    for (let i = 0; i < 3; i++) { const tb = add(new T.CylinderGeometry(.45, .45, 7, 12, 1, true), new T.MeshStandardMaterial({ color: '#bff3ff', transparent: true, opacity: .3, roughness: .05, side: T.DoubleSide, depthWrite: false }), -2 + i * 2, 4, -4.8, g); tb.rotation.z = Math.PI / 2 * (i === 1 ? 1 : 0); }
    add(new T.CylinderGeometry(.08, .08, 5, 6), M('#5a6470'), 2, 10, 0, g); const ant = add(new T.SphereGeometry(.4, 10, 8), M('#ff5f8a', { emissive: '#ff2d6a', emissiveIntensity: 1 }), 2, 12.6, 0, g); ant.userData.vivo = true; engs.push(ant);
    add(new T.CircleGeometry(1.6, 20), M('#5a2d1a'), 0, 1.6, 5.55, g); add(new T.TorusGeometry(1.6, .25, 8, 20), M('#c99a3a', { metalness: .5 }), 0, 1.6, 5.6, g);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, c = ['#ff87ac', '#ffe34f', '#7ff5ea', '#79c64a'][i % 4]; const l = add(new T.SphereGeometry(.28, 8, 6), M(c, { emissive: c, emissiveIntensity: .9 }), Math.cos(a) * 5.6, 5.3, Math.sin(a) * 5.6, g); }
    const p = placa('⚙️ Oficina', '', '#ff9f43', 8, 3); p.position.set(0, 8.4, 5.2); g.add(p);
    fundir(g); solidos.push({ x: FG.x, z: FG.z, r: 7, h: fgY + 10.5 }); }
  const banca = new T.Group(); { const g = banca; g.position.set(BANCA.x, BANCA.y, BANCA.z); g.rotation.y = virFG; fgG.add(g);
    add(new T.BoxGeometry(5, 1.8, 2.4), caustica(M('#8a5a2b')), 0, .9, 0, g); add(new T.BoxGeometry(5.3, .3, 2.7), M('#c99a3a', { metalness: .4 }), 0, 1.95, 0, g);
    const tampo = add(new T.BoxGeometry(3.6, .12, 1.6), M('#7ff5ea', { emissive: '#29d6cc', emissiveIntensity: .8 }), 0, 2.15, 0, g); tampo.userData.vivo = true; g.userData.tampo = tampo;
    add(new T.BoxGeometry(.3, 2.4, .3), M('#5a6470', { metalness: .6 }), -2.2, 3.2, -.9, g); add(new T.BoxGeometry(2.2, .25, .25), M('#5a6470', { metalness: .6 }), -1.2, 4.3, -.9, g);
    add(new T.ConeGeometry(.5, .8, 10), M('#ffcf28', { emissive: '#ffb21f', emissiveIntensity: .7 }), -.2, 3.8, -.9, g).rotation.x = Math.PI;
    add(new T.CylinderGeometry(.08, .08, .9, 6), M('#8a5a2b'), 1.4, 2.4, .2, g).rotation.z = 1.2; add(new T.BoxGeometry(.5, .35, .35), M('#8d99a6', { metalness: .7 }), 1.8, 2.55, .2, g);
    const pl = placa('🛠️ Fazer', '', '#7ff5ea', 4.6, 1.8); pl.position.set(0, 5.6, -.9); g.add(pl);
    fundir(g); solidos.push({ x: BANCA.x, z: BANCA.z, r: 2.8, h: BANCA.y + 4.5 }); }
  { const lado = virFG + Math.PI / 2, x = BANCA.x + Math.sin(lado) * 4.5, z = BANCA.z + Math.cos(lado) * 4.5; poeNpc('fagulha', criaFagulha(), x, 0, z, '🦀', 'Fagulha'); moveNpc('fagulha', x, z, 2.2); }

  /* ---------- Jardins de Coral (bioma novo) ---------- */
  const jcG = novoG(JC, 60);
  { let sd = 777; const r2 = () => { sd = (Math.imul(1664525, sd) + 1013904223) >>> 0; return sd / 4294967296; }; const g = new T.Group(); jcG.add(g);
    const cores = ['#ff6b8a', '#ff9f43', '#ffe34f', '#b77be8', '#49d6ce', '#ff87ac', '#7fd1ff'];
    for (let i = 0; i < 30; i++) { const a = r2() * Math.PI * 2, r = 8 + Math.sqrt(r2()) * 34, x = JC.x + Math.cos(a) * r, z = JC.z + Math.sin(a) * r, y = chao(x, z), c = cores[i % cores.length], s = 1.6 + r2() * 2.4, tp = i % 3; if (PECAS_CORAL.concat(BLOCOS_POS).some(([px, pz]) => Math.hypot(px - x, pz - z) < 9) || Math.hypot(x - JC.x, z - JC.z - 44) < 9) continue; const sub = new T.Group(); sub.position.set(x, y, z); sub.rotation.y = r2() * 6; sub.scale.setScalar(s); g.add(sub);
      const m = caustica(M(c, { roughness: .55 }));
      if (tp === 0) { add(new T.CylinderGeometry(.25, .35, 2.4, 7), m, 0, 1.2, 0, sub); for (let k = 0; k < 4; k++) { const b = add(new T.CylinderGeometry(.16, .22, 1.5, 6), m, Math.cos(k * 1.6) * .45, 2 + k * .25, Math.sin(k * 1.6) * .45, sub); b.rotation.set(Math.sin(k * 1.6) * .6, 0, -Math.cos(k * 1.6) * .6); add(new T.SphereGeometry(.24, 8, 6), m, Math.cos(k * 1.6) * .85, 2.7 + k * .25, Math.sin(k * 1.6) * .85, sub); } }
      else if (tp === 1) { const f = add(new T.CircleGeometry(1.6, 18, 0, Math.PI), M(c, { side: T.DoubleSide, roughness: .6 }), 0, .3, 0, sub); add(new T.CylinderGeometry(.1, .14, .6, 6), m, 0, .3, 0, sub); }
      else { const b = add(new T.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), m, 0, 0, 0, sub); b.scale.set(1.2, .8, 1); for (let k = 0; k < 6; k++) add(new T.TorusGeometry(.6 - k * .08, .05, 4, 16, Math.PI), M(new T.Color(c).multiplyScalar(.75).getStyle()), 0, .2 + k * .1, 0, sub).rotation.y = k * .5; }
      if (s > 2.6 && tp !== 1) solidos.push({ x, z, r: s * .9, h: y + s * 2.6 }); }
    const ar = new T.Group(), ay = yChao(JC.x, JC.z + 44, 6); ar.position.set(JC.x, ay, JC.z + 44); g.add(ar); add(new T.TorusGeometry(6, .9, 10, 30, Math.PI), caustica(M('#ff6b8a', { roughness: .5 })), 0, 0, 0, ar);
    for (let k = 0; k < 7; k++) add(new T.SphereGeometry(.8, 8, 6), M(cores[k], { roughness: .5 }), Math.cos(k / 6 * Math.PI) * 6, Math.sin(k / 6 * Math.PI) * 6, 0, ar);
    const pl = placa('🪸 Corais', '', '#ff87ac', 6, 2.3); pl.position.set(0, 8.2, 0); ar.add(pl); fundir(g); }
  /* ---------- Minas Prismáticas (bioma novo) ---------- */
  const mpG = novoG(MP, 50), cristaisMina = [];
  { const g = new T.Group(); mpG.add(g); const roch = caustica(M('#5b4a78', { roughness: .9 })), roch2 = caustica(M('#3f3358', { roughness: .9 })); const virMP = Math.atan2(-MP.x, -MP.z);
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; let d = a - virMP; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) < .3) continue; const r = 28 + (i % 3) * 2.5, x = MP.x + Math.sin(a) * r, z = MP.z + Math.cos(a) * r, y = chao(x, z) - 1, h = 12 + (i * 7 % 5) * 3;
      add(new T.CylinderGeometry(2.5 + (i % 2), 5 + (i % 3), h, 7), i % 2 ? roch : roch2, x, y + h / 2, z, g); add(new T.DodecahedronGeometry(3 + (i % 2), 0), roch, x, y + h, z, g); solidos.push({ x, z, r: 5, h: y + h + 2 }); }
    const ent = new T.Group(), ex = MP.x + Math.sin(virMP) * 30, ez = MP.z + Math.cos(virMP) * 30, ey = yChao(ex, ez, 6); ent.position.set(ex, ey, ez); ent.rotation.y = virMP; g.add(ent);
    add(new T.TorusGeometry(7, 1.3, 8, 20, Math.PI), roch, 0, 0, 0, ent);
    const pl = placa('💎 Minas', '', '#b77be8', 6, 2.3); pl.position.set(0, 9.4, 0); ent.add(pl);
    let sd = 4321; const r2 = () => { sd = (Math.imul(1664525, sd) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < 26; i++) { const a = r2() * Math.PI * 2, r = 6 + r2() * 20, x = MP.x + Math.sin(a) * r, z = MP.z + Math.cos(a) * r, y = chao(x, z), c = new T.Color().setHSL(r2(), .8, .62), s = .8 + r2() * 1.6;
      const m = add(new T.OctahedronGeometry(1, 0), M(c.getStyle(), { emissive: c, emissiveIntensity: .7, roughness: .15, metalness: .2 }), x, y + s, z, g); m.scale.set(s * .6, s * 1.8, s * .6); m.rotation.set(r2() * .5, r2() * 3, r2() * .5); }
    add(new T.CylinderGeometry(24, 26, 1, 30), caustica(M('#2e2648')), MP.x, chao(MP.x, MP.z) + .1, MP.z, g); fundir(g);
    [[0, 0], [1.3, 11], [2.6, 15], [4.1, 12], [5.3, 17]].forEach(([a, r], i) => { const x = MP.x + Math.sin(a) * r, z = MP.z + Math.cos(a) * r, y = chao(x, z), gg = new T.Group(); gg.position.set(x, y, z); mpG.add(gg);
      const mats = [M('#7ff5ea', { emissive: '#29d6cc', emissiveIntensity: .9, roughness: .1 }), M('#ffb3e6', { emissive: '#ff6fc8', emissiveIntensity: .8, roughness: .1 }), M('#ffe34f', { emissive: '#ffb21f', emissiveIntensity: .8, roughness: .1 })];
      for (let k = 0; k < 6; k++) { const m = add(new T.OctahedronGeometry(.7 + (k === 0 ? .5 : 0), 0), mats[k % 3], k ? Math.cos(k * 1.2) * .9 : 0, (k ? 1.1 : 1.8), k ? Math.sin(k * 1.2) * .9 : 0, gg); m.scale.y = 2; m.rotation.z = k ? (k % 2 ? .45 : -.45) : 0; }
      add(new T.DodecahedronGeometry(1.4, 0), roch2, 0, .3, 0, gg); const c = coluna('#e0b3ff'); c.position.y = 21; gg.add(c);
      cristaisMina.push({ i, g: gg, c, pos: new T.Vector3(x, y + 2, z), golpes: 0, treme: 0 }); }); }
  /* ---------- peças para coletar ---------- */
  const pecas = [];
  function poePeca(tipo, x, z, alto, i) { const y = yChao(x, z, 2) + alto, g = new T.Group(); g.position.set(x, y, z); cena.add(g);
    if (tipo === 'ferro') { const m = M('#c46a35', { metalness: .7, roughness: .45, emissive: '#5a2a10', emissiveIntensity: .4 }); add(new T.TorusGeometry(.8, .25, 6, 10), m, 0, .4, 0, g).rotation.x = .6; add(new T.BoxGeometry(1.4, .2, 1), m, .3, -.1, .3, g).rotation.z = .3; add(new T.CylinderGeometry(.15, .15, 1.3, 6), M('#8d99a6', { metalness: .8, roughness: .3 }), -.4, .2, -.3, g).rotation.z = 1.2; }
    else if (tipo === 'alga') { const m = M('#79e05a', { emissive: '#2fa83a', emissiveIntensity: .7 }); for (let k = 0; k < 6; k++) { const f = add(new T.ConeGeometry(.12, 2, 5), m, Math.cos(k) * .2, .5, Math.sin(k) * .2, g); f.rotation.z = Math.cos(k) * .3; f.rotation.x = Math.sin(k) * .3; } add(new T.TorusGeometry(.32, .08, 6, 14), M('#c99a3a'), 0, .2, 0, g).rotation.x = Math.PI / 2; }
    else { const m = M('#ff87ac', { emissive: '#ff4f8a', emissiveIntensity: .7, roughness: .4 }); add(new T.DodecahedronGeometry(.6, 0), m, 0, 0, 0, g); for (let k = 0; k < 4; k++) { add(new T.CylinderGeometry(.12, .16, .9, 6), m, Math.cos(k * 1.6) * .3, .5, Math.sin(k * 1.6) * .3, g).rotation.set(Math.sin(k * 1.6) * .5, 0, -Math.cos(k * 1.6) * .5); } }
    const c = coluna({ ferro: '#ff9f43', alga: '#8fff6a', coral: '#ff87ac' }[tipo]); g.add(c);
    const p = { id: tipo + i, tipo, g, c, pos: g.position }; pecas.push(p); return p; }
  [[LUG.nau.x - 16, LUG.nau.z - 12], [LUG.nau.x + 20, LUG.nau.z - 10], [LUG.nau.x - 8, LUG.nau.z + 20]].forEach(([x, z], i) => poePeca('ferro', x, z, 1.5, i));
  [[LUG.alga.x + 22, LUG.alga.z + 14], [LUG.alga.x - 14, LUG.alga.z - 18]].forEach(([x, z], i) => poePeca('alga', x, z, 2.5, i));
  PECAS_CORAL.forEach(([x, z], i) => poePeca('coral', x, z, 2.5, i));
  moedaPos.forEach(m => { for (const s of solidos) if (Math.hypot(m[0] - s.x, m[2] - s.z) < s.r + 1.5 && m[1] < s.h + 2) m[1] = s.h + 2.5; });
  /* ---------- lanterna lumicristal no submarino ---------- */
  const lanterna = new T.PointLight('#7ff5ea', 0, 34, 1.4); lanterna.position.set(0, 1.5, -1); subG.add(lanterna); let lanternaOn = false;
  const aura = emojiSprite('✨', 1.2); aura.position.set(0, 2.6, 0); aura.visible = false; subG.add(aura);
  function ligaLanterna(on) { lanternaOn = on; lanterna.intensity = on ? 7 : 0; aura.visible = on; const b = $('[data-b="lanterna"]'); if (b) b.classList.toggle('on', on); tone(on ? 900 : 500, .1, 'triangle', .04); }

  /* ---------- falas ---------- */
  const DL3 = {
    intro: [['fagulha', 'Ei, explorador! Eu sou o Fagulha, inventor de coisas malucas!'], ['fagulha', 'Esta é a MaréMaker, a minha bancada de fabricar ferramentas.'],
      ['fagulha', 'Mas para fabricar, precisamos de materiais! Traga 3 Maréferros 🔩 do Vale dos Naufrágios e 2 Algafibras 🌿 da Floresta das Algas.'], ['bot', 'Bip! Os materiais vão para a sua mochila 🎒. Siga a seta!']],
    picareta: [['fagulha', 'Uau, você trouxe tudo! Vamos fabricar uma Picareta Marinha?'], ['bot', 'Bip! Escolha a receita e aperte Fabricar.']],
    pronto: [['fagulha', 'Com essa picareta você abre caminho por qualquer lugar!'], ['fagulha', 'Agora explore dois lugares novos: os Jardins de Coral, para buscar Coralita 🪸, e depois as Minas Prismáticas, cheias de cristais!']],
    final: [['fagulha', 'Coralita e Lumicristais! Agora dá para fabricar coisas incríveis.'], ['bot', 'Bip! Fabrique a Lanterna Lumicristal e a Luminária de Coralita.']],
  };

  /* ---------- MaréMaker: escolher a receita e fabricar ---------- */
  let makerAberto = false;
  function receitasDaVez() { return S.e3 <= 2 ? ['picareta'] : ['picareta', 'lanterna', 'luminaria']; }
  const temMat = r => Object.entries(RECEITAS[r].usa).every(([k, n]) => S.mat[k] >= n);
  function abreMaker() { if (makerAberto || dlg.at) return; makerAberto = true; foco = { x: BANCA.x, y: BANCA.y, z: BANCA.z, r: 11, alto: 6, olha: 1, a: virFG + .4 };
    const d = document.createElement('div'); d.className = 'mar-pop mar-maker'; raiz.append(d);
    const desenha = () => { d.innerHTML = `<div class="cx"><h2>🛠️ MaréMaker</h2><p class="mk-mochila">🎒 ${Object.entries(MAT).map(([k, [e]]) => `${e} ${S.mat[k]}`).join(' · ')}</p><div class="mk-lista">${receitasDaVez().map(r => { const R = RECEITAS[r], feito = S.ferr3.includes(r), pode = !feito && temMat(r);
        return `<div class="mk-rec${feito ? ' feito' : ''}"><b>${R.ic}</b><div><strong>${R.n}</strong><small>${R.d}</small><span>${Object.entries(R.usa).map(([k, n]) => `<i class="${S.mat[k] >= n || feito ? 'ok' : ''}">${MAT[k][0]} ${feito ? n : Math.min(S.mat[k], n)}/${n}</i>`).join('')}</span></div><button data-r="${r}" ${pode ? '' : 'disabled'}>${feito ? '✓ Feito' : '🔨 Fabricar'}</button></div>`; }).join('')}</div><button class="nao">Fechar</button></div>`; };
    desenha(); d.addEventListener('pointerdown', e => e.stopPropagation());
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('nao')) { d.remove(); makerAberto = false; foco = null; return; }
      const r = b.dataset.r; if (!r || !temMat(r) || S.ferr3.includes(r)) return; d.remove(); fabrica(r); }); }
  function fabrica(r) { const R = RECEITAS[r]; for (const [k, n] of Object.entries(R.usa)) S.mat[k] -= n; S.ferr3.push(r); salva();
    const tp = banca.userData.tampo; for (let i = 0; i < 8; i++) setTimeout(() => { tone(220 + (i % 2) * 180, .06, 'square', .04); bolha(BANCA.x + (Math.random() - .5) * 3, BANCA.y + 2.6, BANCA.z + (Math.random() - .5) * 2, 6, .8); flutua('✨', _lv.set(BANCA.x + (Math.random() - .5) * 2, BANCA.y + 3, BANCA.z), .8); tp.material.emissiveIntensity = 2.2 - (i % 2); }, i * 170);
    setTimeout(() => { tp.material.emissiveIntensity = .8; makerAberto = false; foco = null; flutua(R.ic, _lv.set(BANCA.x, BANCA.y + 3.5, BANCA.z), 2.2);
      ganhaMedalha(R.ic, R.n, 'Você fabricou: ' + R.d.toLowerCase() + '!', () => depoisFabricar(r), true); }, 1500); }
  function depoisFabricar(r) { ultCh = '';
    if (r === 'picareta') { S.e3 = 3; salva(); missao(); conversa(DL3.pronto); return; }
    if (r === 'lanterna') { ligaLanterna(true); lumeMissao(); dica('🔦 Toque na lanterna para acender e apagar.', 5000); }
    if (r === 'luminaria') { refazCasa(); dica('🏮 A luminária já está na frente da sua casa!', 5000); }
    if (S.ferr3.includes('lanterna') && S.ferr3.includes('luminaria')) { S.e3 = 6; salva(); setTimeout(() => ganhaMedalha('🧺', 'Coletor das Marés', 'Você coletou materiais, fabricou ferramentas e descobriu biomas novos!', () => {
      conversa([['fagulha', 'Você é um verdadeiro Coletor das Marés! Volte sempre para inventar comigo.'], ['bot', 'Bip! A Dona Maré, do Bistrô Concha Azul, tem uma ideia de construção para você! Siga a seta.']]); missao(); }), 400); }
    else { missao(); setTimeout(() => abreMaker(), 600); } }

  /* ---------- minerar ---------- */
  function minera(i) { const c = cristaisMina[i]; if (!c || S.mina.includes(i) || !S.ferr3.includes('picareta')) return; c.golpes++; c.treme = .35; tone(300 + c.golpes * 120, .08, 'square', .05); bolha(c.pos.x, c.pos.y, c.pos.z, 8, 1.2); flutua('⛏️', _lv.set(c.pos.x, c.pos.y + 1.5, c.pos.z), .9);
    if (c.golpes >= 3) { S.mina.push(i); S.mat.cris++; salva(); c.g.visible = false; melodia([1046, 1318, 1568]); bolha(c.pos.x, c.pos.y, c.pos.z, 30, 2.5); flutua('💎', _lv.copy(c.pos), 1.4);
      const n = S.mina.length; if (S.e3 === 4 && n >= 3) { S.e3 = 5; salva(); conversa([['bot', 'Bip bip! Três Lumicristais na mochila! Volte para o Fagulha, na Oficina Engrenagem Marinha.']]); } else legenda('💎 Lumicristal!', `${Math.min(n, 3)} de 3`); setTimeout(() => legenda(''), 1800); missao(); }
    else legenda('⛏️ ' + '💥'.repeat(c.golpes), 'Mais ' + (3 - c.golpes) + '!'); perto = null; }

  /* ---------- mochila ---------- */
  function abreMochila() { const v = raiz.querySelector('.mar-mochila'); if (v) { v.remove(); return; } raiz.querySelector('.mar-cuida')?.remove();
    const d = document.createElement('div'); d.className = 'mar-cuida mar-mochila';
    d.innerHTML = `<h4>🎒 Mochila</h4>${Object.entries(MAT).map(([k, [e, n]]) => `<p>${e} ${n}: <b>${S.mat[k]}</b></p>`).join('')}<h4>🛠️ Ferramentas</h4><p>${['🥅', '📡'].concat(S.ferr3.map(r => RECEITAS[r].ic)).join(' ')}</p><h4>🗺️ Biomas ${S.bio.length}/${BIOMAS.length}</h4><p>${BIOMAS.map(b => S.bio.includes(b.id) ? b.ic : '❔').join(' ')}</p>`; raiz.append(d); }

  /* ---------- ganchos usados pelas etapas ---------- */
  const e3Pecas = () => pecas.filter(p => !S.pk3.includes(p.id));
  function alvoE3() { if (S.e3 >= 6) return alvoE4();
    if (S.e3 === 0) return { p: npc.fagulha.g.position, ic: '🦀', t: 'Conheça o Fagulha na Oficina' };
    if (S.e3 === 1) { const p = maisPerto(e3Pecas().filter(p => p.tipo !== 'coral')); return { p: p ? p.pos : npc.fagulha.g.position, ic: p ? MAT[p.tipo][0] : '🦀', t: `Colete: 🔩 ${Math.min(S.mat.ferro, 3)}/3 · 🌿 ${Math.min(S.mat.alga, 2)}/2` }; }
    if (S.e3 === 2) return { p: npc.fagulha.g.position, ic: '🛠️', t: 'Fabrique a picareta na MaréMaker' };
    if (S.e3 === 3) { const p = maisPerto(e3Pecas().filter(p => p.tipo === 'coral')); return { p: p ? p.pos : JCv, ic: '🪸', t: `Jardins de Coral: 🪸 ${S.mat.coral}/3` }; }
    if (S.e3 === 4) { const c = maisPerto(cristaisMina.filter(c => !S.mina.includes(c.i))); return { p: c ? c.pos : MPv, ic: '⛏️', t: `Minas Prismáticas: 💎 ${Math.min(S.mina.length, 3)}/3` }; }
    return { p: npc.fagulha.g.position, ic: '🛠️', t: 'Fabrique a lanterna e a luminária' }; }
  function e3Perto(pb) { if (makerAberto) return null; if (S.e3 >= 6) return e4Perto(pb);
    if (S.e3 === 4 || (S.e3 >= 4 && S.ferr3.includes('picareta'))) { let bi = -1, bd = 7; cristaisMina.forEach(c => { if (S.mina.includes(c.i)) return; const d = Math.hypot(c.pos.x - eu.x, c.pos.z - eu.z); if (d < bd && Math.abs(c.pos.y - eu.y) < 9) { bd = d; bi = c.i; } }); if (bi >= 0) return 'mina' + bi; }
    if ((S.e3 === 2 || S.e3 >= 5) && pb !== 'fagulha' && Math.hypot(BANCA.x - eu.x, BANCA.z - eu.z) < 8) return 'maker';
    return pb; }
  function e3Chegada() { if (S.e3 >= 6) return e4Chegada(); const a = alvoE3();
    if (S.e3 === 0) conversa([['bot', 'Bip! Chamada da Oficina Engrenagem Marinha: o Fagulha precisa de um ajudante! Siga a seta.']]);
    else conversa([['bot', 'Bip! Bem-vindo de volta a Maré-Lume! ' + a.t + '.']]); }
  function e3Fala(id) { if (S.e3 >= 6) return e4Fala(id); if (id !== 'fagulha') return false; const k = 'e3-' + S.e3;
    if (S.e3 === 0) { ditosL.add(k); conversa(DL3.intro, () => { S.e3 = 1; }); return true; }
    if (S.e3 === 2) { ditosL.add(k); conversa(DL3.picareta, () => abreMaker()); return true; }
    if (S.e3 === 5) { ditosL.add(k); conversa(DL3.final, () => abreMaker()); return true; }
    if (S.e3 > 5 || (S.e3 >= 3 && S.e3 < 5)) return false; return false; }
  const e3Auto = id => S.e3 >= 6 ? e4Auto(id) : id === 'fagulha' && [0, 2, 5].includes(S.e3) && !ditosL.has('e3-' + S.e3);
  function e3Quadro(dt, t, P) {
    e4Quadro(dt, t, P);
    longeG.forEach(o => { o.g.visible = Math.hypot(cam.position.x - o.P.x, cam.position.z - o.P.z) < 175 + o.r; });
    engs.forEach(e => { if (e.userData.k) e.rotation.z += dt * e.userData.k; else e.material.emissiveIntensity = (t * 2 % 1) < .5 ? 1.2 : .2; });
    pecas.forEach(p => { if (p.g.visible) { p.g.rotation.y += dt * 1.2; p.g.position.y += Math.sin(t * 2 + p.id.length) * .004; } });
    cristaisMina.forEach(c => { if (!c.g.visible) return; c.treme = Math.max(0, c.treme - dt); c.g.rotation.y = Math.sin(t * .5 + c.i) * .2; c.g.position.x = c.pos.x + Math.sin(t * 60) * c.treme * .3; });
    /* biomas descobertos */
    if (S.e2 >= 4 && estado === 'mar' && !dlg.at) for (const b of BIOMAS) if (!S.bio.includes(b.id) && Math.hypot(b.x - eu.x, b.z - eu.z) < b.r) { S.bio.push(b.id); salva(); legenda(`📍 ${b.ic} ${b.n}`, `Bioma descoberto! (${S.bio.length} de ${BIOMAS.length})`); melodia([659, 784, 988]); setTimeout(() => legenda(''), 3200); break; }
    /* materiais */
    if (S.e3 === 1 || S.e3 === 3) for (const p of pecas) { if (!p.g.visible || S.pk3.includes(p.id)) continue; if ((S.e3 === 1) !== (p.tipo !== 'coral')) continue; if (p.pos.distanceTo(P) < 5 * alc()) {
      S.pk3.push(p.id); S.mat[p.tipo]++; salva(); p.g.visible = false; bolha(p.pos.x, p.pos.y, p.pos.z, 20, 2); melodia([880, 1175]); flutua(MAT[p.tipo][0], _lv.copy(p.pos), 1.3);
      legenda(`🥅 ${MAT[p.tipo][0]} ${MAT[p.tipo][1]}!`, 'Foi para a mochila 🎒'); setTimeout(() => legenda(''), 1800);
      if (S.e3 === 1 && S.mat.ferro >= 3 && S.mat.alga >= 2) { S.e3 = 2; salva(); conversa([['bot', 'Bip! Mochila cheia de materiais! Volte para o Fagulha, na Oficina Engrenagem Marinha.']]); }
      if (S.e3 === 3 && S.mat.coral >= 3) { S.e3 = 4; salva(); conversa([['bot', 'Bip! Três Coralitas! Agora vá para as Minas Prismáticas e use a picareta ⛏️ nos cristais.']]); }
      missao(); } }
  }
  function e3Missao() { pecas.forEach(p => { const pega = S.pk3.includes(p.id), vez = p.tipo === 'coral' ? S.e3 === 3 : S.e3 === 1; p.g.visible = !pega && S.e2 >= 4 && S.e3 <= 3; p.c.visible = vez && !pega; });
    cristaisMina.forEach(c => { c.g.visible = !S.mina.includes(c.i); c.c.visible = S.e3 === 4 && c.g.visible; });
    const fm = $('[data-b="mochila"]'), fl = $('[data-b="lanterna"]'); if (fm) fm.hidden = !(S.e2 >= 4 && S.e3 >= 1) || estado !== 'mar'; if (fl) fl.hidden = !S.ferr3.includes('lanterna') || estado !== 'mar'; e4Missao(); }
  const e3Col = () => S.e3 >= 6 ? e4Col() : S.e3 === 1 ? `🔩${Math.min(S.mat.ferro, 3)}/3 🌿${Math.min(S.mat.alga, 2)}/2` : S.e3 === 3 ? `🪸 ${S.mat.coral}/3` : S.e3 === 4 ? `💎 ${Math.min(S.mina.length, 3)}/3` : '';


  /* ================= Maré-Lume · Etapa 4 (Construtor de Corais) =================
     Dona Maré: buscar 4 blocos de Coralita, construir um quiosque de lanches na frente da casa e atender 6 clientes.
     Capitã Brisa (Academia de Navegação Maré Alta): montar o primeiro veículo e passar no teste de pilotagem pelas argolas.
     O quiosque e o veículo ficam na casa e os amigos também veem. */
  const AC = { x: 95, z: -30 };
  if (S.e4 == null) S.e4 = 0; if (S.quiosque && S.quiosque.prev) S.quiosque = null; S.pk4 = S.pk4 || []; S.blocos = S.blocos || 0; S.quiosque = S.quiosque || null; S.veiculo = S.veiculo || null; S.caixa = S.caixa || 0; S.anel4 = S.anel4 || 0;
  Object.assign(QUEM, { brisa: ['🐟', 'Capitã Brisa'] });
  Object.assign(PAPO, { brisa: ['Piloto bom é piloto calmo!', 'Cinto afivelado? Então vamos!', 'Quer dar mais uma volta nas argolas?'] });
  const TETOS = [['⛱️', 'Guarda-sol'], ['🐚', 'Concha'], ['⭐', 'Estrela']];
  const VEICULOS = [['🫧', 'Bolhinha'], ['🛵', 'AquaScooter'], ['🏎️', 'AquaRacer']];
  const CARDAPIO = [['🍔', 'Hambúrguer de alga'], ['🥤', 'Suco de coral'], ['🍦', 'Sorvete de espuma'], ['🍕', 'Pizza de concha']];
  const CLIENTES = ['🐠', '🐢', '🦀', '🐙', '🐡', '🦐'];
  function criaBrisa() { const g = new T.Group(), azul = M('#4fb3ff', { roughness: .35 }), claro = M('#d9f2ff'), unif = M('#ff7a3d');
    elipse(g, azul, 0, 1.5, 0, .55, .62, 1.05); elipse(g, claro, 0, 1.3, .15, .42, .4, .85);
    const asas = []; for (const s of [-1, 1]) { const p = new T.Group(); p.position.set(s * .45, 1.65, .1); g.add(p); const a = add(new T.CircleGeometry(1.3, 16, 0, Math.PI), new T.MeshStandardMaterial({ color: '#9fdcff', transparent: true, opacity: .85, side: T.DoubleSide }), s * .1, 0, 0, p); a.rotation.set(Math.PI / 2, 0, s > 0 ? -Math.PI / 2 : Math.PI / 2); asas.push([p, s]); }
    const cauda = add(new T.ConeGeometry(.5, .8, 4), azul, 0, 1.5, -1.25, g); cauda.rotation.x = -Math.PI / 2; cauda.scale.x = .25;
    olho(g, -.22, 1.75, .85, .14); olho(g, .22, 1.75, .85, .14); sorriso(g, 1.45, 1.02, .12);
    for (const s of [-1, 1]) add(new T.TorusGeometry(.18, .05, 6, 16), M('#c99a3a', { metalness: .6 }), s * .22, 1.95, .82, g);
    add(new T.BoxGeometry(.5, .05, .05), M('#5a3a24'), 0, 1.97, .84, g);
    const quepe = add(new T.CylinderGeometry(.45, .5, .3, 16), M('#1d3a6a'), 0, 2.12, .15, g); add(new T.BoxGeometry(.55, .05, .35), M('#1d3a6a'), 0, 2.0, .6, g); add(new T.SphereGeometry(.08, 8, 6), M('#ffcf28', { metalness: .6 }), 0, 2.15, .62, g);
    add(new T.TorusGeometry(.5, .1, 8, 18), unif, 0, 1.25, .35, g).rotation.x = Math.PI / 2.4;
    g.userData.anima = t => { asas.forEach(([p, s]) => { p.rotation.z = s * Math.sin(t * 5) * .35; }); cauda.rotation.y = Math.sin(t * 4) * .4; };
    g.scale.setScalar(1.35); return g; }
  /* veículo (modelo pequeno, colorido) */
  function veiculoModelo(tp, c) { const g = new T.Group(), cor = M(CORES_CASA[c] || CORES_CASA[0], { roughness: .35, metalness: .25 }), vid = new T.MeshStandardMaterial({ color: '#bff3ff', transparent: true, opacity: .55, roughness: .05 }), escuro = M('#2b3440', { metalness: .5 });
    if (tp === 0) { add(new T.SphereGeometry(1, 20, 14), vid, 0, 1.1, 0, g); add(new T.CylinderGeometry(1.05, 1.1, .5, 20), cor, 0, .55, 0, g); add(new T.TorusGeometry(1.02, .12, 8, 24), cor, 0, .82, 0, g).rotation.x = Math.PI / 2; }
    else if (tp === 1) { add(new T.CapsuleGeometry(.45, 1.5, 6, 12), cor, 0, .7, 0, g).rotation.x = Math.PI / 2; add(new T.CylinderGeometry(.06, .06, .9, 6), escuro, 0, 1.3, .6, g).rotation.x = -.4; add(new T.BoxGeometry(.9, .08, .08), escuro, 0, 1.72, .78, g); add(new T.BoxGeometry(.6, .15, .6), M('#5a2d1a'), 0, 1.2, -.2, g); }
    else { const b = add(new T.ConeGeometry(.6, 2.6, 4), cor, 0, .6, .2, g); b.rotation.x = Math.PI / 2; b.rotation.y = Math.PI / 4; b.scale.set(1.4, 1, .55); add(new T.SphereGeometry(.42, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), vid, 0, .85, -.2, g); for (const s of [-1, 1]) add(new T.BoxGeometry(.9, .08, .5), cor, s * .8, .6, -.8, g).rotation.z = s * .2; }
    const hel = new T.Group(); hel.userData.vivo = true; hel.position.set(0, tp === 0 ? .6 : .7, -1.15); g.add(hel); for (let i = 0; i < 3; i++) { const p = add(new T.BoxGeometry(.1, .55, .04), M('#ffcf28', { metalness: .5 }), 0, 0, 0, hel); p.rotation.z = i * Math.PI * 2 / 3; p.position.set(-Math.sin(p.rotation.z) * .25, Math.cos(p.rotation.z) * .25, 0); }
    const farol = add(new T.SphereGeometry(.13, 8, 6), M('#fff6b0', { emissive: '#ffe34f', emissiveIntensity: 1 }), 0, tp === 0 ? .7 : .8, tp === 2 ? 1.5 : 1.05, g);
    g.userData.anima = t => { hel.rotation.z = t * 9; }; return g; }
  /* quiosque (em volta da porta da casa) */
  function quiosqueModelo(est, c, fr) { const g = new T.Group(), cor = caustica(M(CORES_CASA[c] || CORES_CASA[0], { roughness: .45 })), branco = M('#fff8ea');
    g.position.set(0, 0, fr + 4.4);
    add(new T.BoxGeometry(3.6, 1.1, 1.2), cor, 0, .55, 0, g); add(new T.BoxGeometry(3.9, .14, 1.5), branco, 0, 1.17, 0, g);
    for (let i = 0; i < 3; i++) add(new T.SphereGeometry(.22, 10, 8), M(['#ff6b5e', '#ffe34f', '#79c64a'][i], { emissive: ['#ff6b5e', '#ffe34f', '#79c64a'][i], emissiveIntensity: .3 }), -1 + i, 1.4, -.1, g);
    for (const s of [-1, 1]) { add(new T.CylinderGeometry(.12, .12, .8, 8), M('#8a5a2b'), s * 1.3, .4, 1.3, g); add(new T.CylinderGeometry(.35, .35, .12, 12), cor, s * 1.3, .85, 1.3, g); }
    add(new T.CylinderGeometry(.07, .07, 3.4, 6), M('#c99a3a'), 0, 1.7, -.6, g);
    if (est === 0) { const tt = canvasTex(128, 32, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#ffffff' : CORES_CASA[c]; x.fillRect(i * 16, 0, 16, h); } }); add(new T.ConeGeometry(2.4, 1, 16, 1, true), new T.MeshStandardMaterial({ map: tt, side: T.DoubleSide }), 0, 3.6, -.6, g); }
    else if (est === 1) { const s = add(new T.SphereGeometry(2.2, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), M('#ffd7c2', { side: T.DoubleSide }), 0, 3.2, -.6, g); s.scale.y = .5; for (let i = 0; i < 8; i++) add(new T.BoxGeometry(.08, .06, 2.2), M('#ffb08f'), 0, 3.25, -.6, g).rotation.y = i * Math.PI / 8; }
    else { add(new T.ConeGeometry(2.3, 1.2, 5), cor, 0, 3.7, -.6, g); add(estrelaG, M('#ffe34f', { emissive: '#ffb21f', emissiveIntensity: .8 }), 0, 4.8, -.6, g).scale.setScalar(.45); }
    const pl = placa('🍔 Lanches', '', '#ffe34f', 2.4, .9); pl.position.set(0, 2.15, .62); g.add(pl);
    return g; }
  /* ---------- Academia de Navegação Maré Alta e argolas do teste ---------- */
  const acG = novoG(AC, 40), acY = yChao(AC.x, AC.z, 8), virAC = Math.atan2(-AC.x, -AC.z);
  { const g = new T.Group(); g.position.set(AC.x, acY, AC.z); g.rotation.y = virAC; acG.add(g);
    add(new T.CylinderGeometry(7, 7.5, 3, 28), caustica(M('#cfe8f2')), 0, -1.2, 0, g);
    const hg = add(new T.CylinderGeometry(4.5, 4.5, 9, 20, 1, true, 0, Math.PI), caustica(M('#4f8fe8', { side: T.DoubleSide })), 0, .3, -2, g); hg.rotation.z = Math.PI / 2; hg.rotation.y = Math.PI / 2;
    const xadrez = canvasTex(256, 64, (x) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#111' : '#fff'; x.fillRect(i * 16, j * 16, 16, 16); } });
    for (const s of [-1, 1]) add(new T.CylinderGeometry(.3, .3, 7, 10), M('#ff3b4e'), s * 5.5, 3.5, 4, g); add(new T.BoxGeometry(11.4, 1.2, .3), M('#ffffff', { map: xadrez }), 0, 7, 4, g);
    const p = placa('🐟 Academia', '', '#4fb3ff', 8, 3); p.position.set(0, 9.4, 4); g.add(p);
    const biruta = add(new T.ConeGeometry(.5, 2, 10, 1, true), M('#ff7a3d', { side: T.DoubleSide }), -6.5, 6, -1, g); biruta.rotation.z = Math.PI / 2; add(new T.CylinderGeometry(.08, .08, 6, 6), M('#5a6470'), -6.5, 3, -1, g);
    fundir(g); solidos.push({ x: AC.x, z: AC.z, r: 6, h: acY + 5 }); }
  { const F = { x: AC.x + Math.sin(virAC) * 9, z: AC.z + Math.cos(virAC) * 9 }; poeNpc('brisa', criaBrisa(), F.x, 0, F.z, '🐟', 'Capitã Brisa'); moveNpc('brisa', F.x, F.z, 2.6); }
  const ANEIS4 = [0, 1, 2, 3, 4, 5].map(i => { const a = virAC + .9 + i / 6 * Math.PI * 1.75, r = 24, x = AC.x + Math.sin(a) * r, z = AC.z + Math.cos(a) * r, y = yChao(x, z, 3) + [5, 10, 4, 12, 6, 8][i]; return { x, y, z, pos: new T.Vector3(x, y, z) }; });
  const aneis4 = ANEIS4.map((p, i) => { const m = add(new T.TorusGeometry(3.4, .4, 12, 36), new T.MeshStandardMaterial({ color: '#ffffff', emissive: '#4fb3ff', emissiveIntensity: 0, transparent: true, opacity: .55 }), p.x, p.y, p.z); acG.add(m); const n = ANEIS4[i + 1] || ANEIS4[0]; m.lookAt(n.x, n.y, n.z); return { m, pos: p.pos }; });
  /* blocos de coralita nos Jardins de Coral */
  const blocos = BLOCOS_POS.map(([x, z], i) => { const y = yChao(x, z, 2) + 2.2, g = new T.Group(); g.position.set(x, y, z); cena.add(g);
    const m = M('#ff87ac', { emissive: '#ff4f8a', emissiveIntensity: .5, roughness: .5 }); add(new T.BoxGeometry(1.2, 1.2, 1.2), m, 0, 0, 0, g); add(new T.BoxGeometry(1.25, .12, 1.25), M('#ffd7e6'), 0, .2, 0, g); add(new T.BoxGeometry(1.25, .12, 1.25), M('#ffd7e6'), 0, -.25, 0, g);
    const c = coluna('#ff87ac'); g.add(c); return { id: 'bloco' + i, g, c, pos: g.position }; });
  moedaPos.forEach(m => { for (const s of solidos) if (Math.hypot(m[0] - s.x, m[2] - s.z) < s.r + 1.5 && m[1] < s.h + 2) m[1] = s.h + 2.5; });
  /* meu veículo acompanhando o submarino */
  let meuVeic = null, veicSegue = false;
  function poeMeuVeic() { if (meuVeic) { cena.remove(meuVeic); meuVeic = null; } if (!S.veiculo) return; meuVeic = veiculoModelo(S.veiculo.t, S.veiculo.c); meuVeic.position.set(eu.x, eu.y, eu.z); cena.add(meuVeic); meuVeic.visible = veicSegue; }
  function chamaVeic(on) { veicSegue = on; if (meuVeic) { meuVeic.visible = on; if (on) meuVeic.position.set(eu.x + 4, eu.y, eu.z); } const b = $('[data-b="veiculo"]'); if (b) b.classList.toggle('on', on); tone(on ? 760 : 480, .1, 'triangle', .04); }

  /* ---------- falas ---------- */
  const DL4 = {
    intro: [['mare', 'Olá, vizinho! Tenho uma ideia: que tal abrir um quiosque de lanches na frente da sua casa?'], ['mare', 'Para construir, precisamos de 4 blocos de Coralita 🧱. Eles ficam nos Jardins de Coral.'], ['bot', 'Bip! Siga a seta e pegue os blocos com a rede.']],
    pronto: [['mare', 'Que quiosque lindo! Agora é hora de atender os clientes.'], ['mare', 'Cada cliente pede um lanche. É só tocar no lanche certo!']],
    servido: [['mare', 'Você é um ótimo cozinheiro! Os clientes adoraram.'], ['bot', 'Bip! Mensagem da Capitã Brisa: ela quer te ensinar a construir o seu primeiro veículo, na Academia Maré Alta.']],
    brisa: [['brisa', 'Olá, piloto! Eu sou a Capitã Brisa, da Academia de Navegação Maré Alta.'], ['brisa', 'Todo construtor precisa de um veículo. Vamos montar o seu?']],
    teste: [['brisa', 'Que veículo incrível! Agora vem o teste de pilotagem.'], ['brisa', 'Passe pelas 6 argolas azuis com o submarino. O seu veículo vai junto!']],
  };

  /* ---------- montar o quiosque ---------- */
  let quiAberto = false;
  function abreConstrucao() { if (quiAberto || dlg.at) return; quiAberto = true; const L = lotes[S.casa.l]; foco = { x: L.x, y: L.y, z: L.z, r: 24, alto: 9, olha: -3, a: viradoCentro(L) + .45 };
    const sel = { est: 0, c: 1 }; S.quiosque = { est: 0, c: 1, prev: true }; refazCasa();
    const d = document.createElement('div'); d.className = 'mar-pop'; raiz.append(d);
    const desenha = () => { d.innerHTML = `<div class="cx"><h2>🏗️ Construa o seu quiosque!</h2><h3>Telhado</h3><div class="op" data-g="est">${TETOS.map(([e, n], i) => `<button data-v="${i}" class="${sel.est === i ? 'sel' : ''}"><b>${e}</b>${n}</button>`).join('')}</div>
      <h3>Cor</h3><div class="op" data-g="c">${CORES_CASA.map((c, i) => `<button class="cor ${sel.c === i ? 'sel' : ''}" data-v="${i}" style="background:${c}" aria-label="Cor ${i + 1}"></button>`).join('')}</div><button class="ok">Construir! 🔨</button></div>`; };
    desenha(); d.addEventListener('pointerdown', e => e.stopPropagation());
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; const op = b.closest('.op');
      if (op) { sel[op.dataset.g] = +b.dataset.v; S.quiosque = { est: sel.est, c: sel.c, prev: true }; refazCasa(); desenha(); tone(560 + (+b.dataset.v) * 80, .07, 'triangle', .04); return; }
      if (b.classList.contains('ok')) { d.remove(); S.quiosque = { est: sel.est, c: sel.c }; S.blocos = Math.max(0, S.blocos - 4); S.e4 = 3; salva(); refazCasa(); ultCh = '';
        for (let i = 0; i < 8; i++) setTimeout(() => { bolha(L.x + (Math.random() - .5) * 8, L.y + 2, L.z + (Math.random() - .5) * 8, 12, 2); tone(260 + i * 70, .07, 'square', .03); }, i * 160);
        setTimeout(() => { quiAberto = false; foco = null; missao(); conversa(DL4.pronto, () => abreAtendimento()); }, 1500); } }); }
  /* ---------- atender os clientes ---------- */
  let atendAberto = false;
  function abreAtendimento() { if (atendAberto || !S.quiosque) return; atendAberto = true; const L = lotes[S.casa.l]; foco = { x: L.x, y: L.y, z: L.z, r: 17, alto: 6, olha: 0, a: viradoCentro(L) + .3 };
    let n = 0, pedido = 0, cli = '', espera = false; const TOTAL = 6, ganhoIni = S.caixa;
    const d = document.createElement('div'); d.className = 'mar-pop mar-loja'; raiz.append(d);
    const novo = () => { espera = false; if (n >= TOTAL) return; cli = CLIENTES[n % CLIENTES.length]; pedido = Math.floor(Math.random() * CARDAPIO.length); desenha(''); tone(700, .08, 'triangle', .04); };
    const desenha = msg => { d.innerHTML = `<div class="cx"><h2>🍔 Quiosque · cliente ${Math.min(n + 1, TOTAL)} de ${TOTAL} · 🪙 ${S.caixa}</h2><div class="lj-cli"><b>${cli}</b><span>${msg || 'Eu quero…'} <i>${CARDAPIO[pedido][0]}</i></span></div>
      <div class="op">${CARDAPIO.map(([e, nm], i) => `<button data-f="${i}"><b>${e}</b>${nm}</button>`).join('')}</div><button class="nao">${n >= TOTAL ? 'Fechar' : 'Fechar o quiosque'}</button></div>`; };
    novo(); d.addEventListener('pointerdown', e => e.stopPropagation());
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('nao')) { d.remove(); atendAberto = false; foco = null; if (S.e4 === 3 && n >= TOTAL) fimAtendimento(); return; }
      if (b.dataset.f == null || n >= TOTAL || espera) return;
      if (+b.dataset.f !== pedido) { tone(260, .12, 'sine', .04); desenha('Hmm… não é esse. Eu quero'); return; }
      espera = true; n++; S.caixa += 3; salva(); melodia([880, 1175]); flutua('😋', _lv.set(L.x, L.y + 6, L.z), 1.3); flutua('🪙', _lv.set(L.x + 1.5, L.y + 5, L.z), 1);
      if (n >= TOTAL) { d.innerHTML = `<div class="cx"><h2>🎉 Todos os clientes atendidos!</h2><p class="lj-fim">Você ganhou 🪙 ${S.caixa - ganhoIni} conchinhas.</p><button class="ok">Pronto ✔</button></div>`;
        d.querySelector('.ok').onclick = ev => { ev.stopPropagation(); d.remove(); atendAberto = false; foco = null; if (S.e4 === 3) fimAtendimento(); }; return; }
      setTimeout(novo, 500); desenha('Obrigado! 💖'); }); }
  function fimAtendimento() { S.e4 = 4; salva(); missao(); conversa(DL4.servido); }
  /* ---------- montar o veículo ---------- */
  let veicAberto = false;
  function abreVeiculo() { if (veicAberto || dlg.at) return; veicAberto = true; const sel = { t: 0, c: 2 }; let prev = null; const P = npc.brisa.g.position;
    foco = { x: P.x, y: P.y - 2, z: P.z, r: 9, alto: 4, olha: 1, a: virAC + .5 };
    const mostra = () => { if (prev) cena.remove(prev); prev = veiculoModelo(sel.t, sel.c); prev.position.set(P.x + Math.cos(virAC) * 3, P.y - .5, P.z - Math.sin(virAC) * 3); prev.scale.setScalar(1.5); cena.add(prev); };
    const d = document.createElement('div'); d.className = 'mar-pop'; raiz.append(d);
    const desenha = () => { d.innerHTML = `<div class="cx"><h2>🔧 Monte o seu veículo!</h2><h3>Modelo</h3><div class="op" data-g="t">${VEICULOS.map(([e, n], i) => `<button data-v="${i}" class="${sel.t === i ? 'sel' : ''}"><b>${e}</b>${n}</button>`).join('')}</div>
      <h3>Cor</h3><div class="op" data-g="c">${CORES_CASA.map((c, i) => `<button class="cor ${sel.c === i ? 'sel' : ''}" data-v="${i}" style="background:${c}" aria-label="Cor ${i + 1}"></button>`).join('')}</div><button class="ok">Montar! 🔧</button></div>`; };
    desenha(); mostra(); d.addEventListener('pointerdown', e => e.stopPropagation());
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; const op = b.closest('.op');
      if (op) { sel[op.dataset.g] = +b.dataset.v; desenha(); mostra(); tone(560 + (+b.dataset.v) * 80, .07, 'triangle', .04); return; }
      if (b.classList.contains('ok')) { d.remove(); if (prev) { bolha(prev.position.x, prev.position.y, prev.position.z, 30, 2); cena.remove(prev); } S.veiculo = { t: sel.t, c: sel.c }; S.e4 = 5; S.anel4 = 0; salva(); refazCasa(); poeMeuVeic(); chamaVeic(true); ultCh = ''; melodia([660, 880, 1046]);
        setTimeout(() => { veicAberto = false; foco = null; lumeMissao(); missao(); conversa(DL4.teste); }, 900); } }); }
  function fimTeste() { S.e4 = 6; salva(); refazCasa(); missao(); ganhaMedalha('🏗️', 'Construtor de Corais', 'Você construiu um quiosque, atendeu clientes e montou o seu veículo!', () => {
    conversa([['brisa', 'Aprovado com nota máxima! Agora você tem licença de piloto.'], ['bot', 'Bip! O seu veículo fica estacionado na sua casa. Toque no 🚗 para chamá-lo quando quiser.'], ['bot', S.m === 0 ? 'Bip! A Dona Tita, da Escola de Pilotagem, também tem um desafio de argolas para você!' : 'Bip! Sua aventura continua. Siga a seta amarela!']]); }); }

  /* ---------- ganchos ---------- */
  const casaE4 = () => S.casa ? lotes[S.casa.l] : null;
  function alvoE4() { const L = casaE4();
    if (S.e4 === 0) return { p: npc.mare.g.position, ic: '🐢', t: 'Fale com a Dona Maré no Bistrô' };
    if (S.e4 === 1) { const b = maisPerto(blocos.filter(b => !S.pk4.includes(b.id))); return { p: b ? b.pos : JCv, ic: '🧱', t: `Blocos de Coralita: ${S.blocos}/4` }; }
    if (S.e4 === 2) return { p: L ? L.pos : casaPos(), ic: '🏗️', t: 'Construa o quiosque na sua casa' };
    if (S.e4 === 3) return { p: L ? L.pos : casaPos(), ic: '🍔', t: 'Atenda os clientes no quiosque' };
    if (S.e4 === 4) return { p: npc.brisa.g.position, ic: '🐟', t: 'Vá à Academia Maré Alta' };
    const r = aneis4[Math.min(S.anel4, 5)]; return { p: r.pos, ic: '⭕', t: `Teste de pilotagem: ${S.anel4} de 6` }; }
  const e4Marca = id => (id === 'mare' && S.e4 === 0) || (id === 'brisa' && S.e4 === 4);
  const e4Auto = id => e4Marca(id) && !ditosL.has('e4-' + S.e4);
  function e4Fala(id) { if (id === 'mare' && S.e4 === 0) { ditosL.add('e4-0'); conversa(DL4.intro, () => { S.e4 = 1; }); return true; }
    if (id === 'brisa' && S.e4 === 4) { ditosL.add('e4-4'); conversa(DL4.brisa, () => abreVeiculo()); return true; } return false; }
  function e4Perto(pb) { if (quiAberto || atendAberto || veicAberto) return null; const L = casaE4();
    if (L && !pb) { if (S.e4 === 2 && S.blocos >= 4 && Math.hypot(L.x - eu.x, L.z - eu.z) < 11) return 'construirq'; const K = frenteDe(L, 8.5); if (S.quiosque && S.e4 >= 3 && Math.hypot(K.x - eu.x, K.z - eu.z) < 6) return 'quiosque'; }
    return pb; }
  function e4Chegada() { const a = alvoE4(); conversa([['bot', S.e4 === 0 ? 'Bip! A Dona Maré, do Bistrô Concha Azul, tem uma ideia para você! Siga a seta.' : 'Bip! Bem-vindo de volta a Maré-Lume! ' + a.t + '.']]); }
  function e4Quadro(dt, t, P) {
    blocos.forEach(b => { if (b.g.visible) b.g.rotation.y += dt; });
    if (S.e4 === 1) for (const b of blocos) { if (!b.g.visible || S.pk4.includes(b.id) || b.pos.distanceTo(P) > 5 * alc()) continue; S.pk4.push(b.id); S.blocos++; salva(); b.g.visible = false; bolha(b.pos.x, b.pos.y, b.pos.z, 20, 2); melodia([784, 1046]); flutua('🧱', _lv.copy(b.pos), 1.3);
      legenda('🥅 Bloco de Coralita!', `${S.blocos} de 4`); setTimeout(() => legenda(''), 1800); if (S.blocos >= 4) { S.e4 = 2; salva(); conversa([['bot', 'Bip! Quatro blocos! Volte para a sua casa e construa o quiosque.']]); } missao(); }
    aneis4.forEach((r, i) => { const vis = S.e4 === 5 && i >= S.anel4; r.m.visible = vis; if (vis) { r.m.material.emissiveIntensity = i === S.anel4 ? .9 : 0; r.m.material.opacity = i === S.anel4 ? .95 : .4; } });
    if (S.e4 === 5 && !dlg.at) { const r = aneis4[S.anel4]; r.m.rotation.z += dt; if (r.pos.distanceTo(P) < 3.8) { S.anel4++; salva(); tone(660 + S.anel4 * 90, .12, 'triangle', .05); bolha(r.pos.x, r.pos.y, r.pos.z, 20, 4); if (S.anel4 >= 6) fimTeste(); else missao(); } }
    if (meuVeic && veicSegue) { const alvoV = _lv.set(eu.x + Math.cos(eu.yaw) * 4.5 - fwd.x * 1.5, eu.y + .3 + Math.sin(t * 1.7) * .3, eu.z - Math.sin(eu.yaw) * 4.5 - fwd.z * 1.5); meuVeic.position.lerp(alvoV, 1 - Math.exp(-dt * 2.5)); meuVeic.rotation.y = eu.yaw + Math.PI; meuVeic.userData.anima(t); }
  }
  function e4Missao() { blocos.forEach(b => { b.g.visible = S.e4 === 1 && !S.pk4.includes(b.id); }); const fv = $('[data-b="veiculo"]'); if (fv) fv.hidden = !S.veiculo || estado !== 'mar'; }
  const e4Col = () => S.e4 === 1 ? `🧱 ${S.blocos}/4` : S.e4 === 5 ? `⭕ ${S.anel4}/6` : '';

  if (S.pet) poeMeuPet(); refazCasa(); poeMeuVeic();

  /* ================= controles ================= */
  const pc = { on: false, casa: null, yaw: 0 };
  const tec = {}; let joy = { x: 0, y: 0 }, sobeT = false, desceT = false, vista = 0;
  const camO = { y: 0, p: .3, dist: 11, solto: 0 };
  const kd = e => { if (e.target && /input|textarea/i.test(e.target.tagName)) return; const k = e.key.toLowerCase(); if (k === 't') return; tec[k] = true;
    if (estado === 'mar') { if (k === 'e' || k === 'enter') { if (perto) { e.preventDefault(); falaCom(perto); } } if (k === 'f' && S.farol) ligaFarol(!farolOn); if (k === 'b') buzina(); if (k === 'v') trocaVista(); if (k === 'p') { if (peri.aberto) fechaPeri(); else abrePeri(); } if (k === 'escape' && peri.aberto) fechaPeri(); }
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault(); e.stopPropagation(); };
  const ku = e => { tec[e.key.toLowerCase()] = false; e.stopPropagation(); };
  addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
  const joyEl = $('.mar-joy'), bola = joyEl.querySelector('i'); let jid = null;
  const movJ = e => { const r = joyEl.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } joy = { x, y }; bola.style.transform = `translate(${x * 38}px,${y * 38}px)`; };
  joyEl.addEventListener('pointerdown', e => { jid = e.pointerId; joyEl.setPointerCapture(jid); movJ(e); e.stopPropagation(); });
  joyEl.addEventListener('pointermove', e => { if (e.pointerId === jid) movJ(e); });
  const soltaJ = () => { jid = null; joy = { x: 0, y: 0 }; bola.style.transform = ''; }; joyEl.addEventListener('pointerup', soltaJ); joyEl.addEventListener('pointercancel', soltaJ);
  for (const b of raiz.querySelectorAll('.mar-ctl button')) { const k = b.dataset.k;
    b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (k === 'sobe') sobeT = true; else if (k === 'desce') desceT = true; else if (k === 'buzina') buzina(); else if (k === 'luz') ligaFarol(!farolOn); });
    const solta = () => { if (k === 'sobe') sobeT = false; if (k === 'desce') desceT = false; }; b.addEventListener('pointerup', solta); b.addEventListener('pointercancel', solta); b.addEventListener('pointerleave', solta); }
  /* arrastar na tela gira a câmera em volta do submarino */
  let arr = null; cv.addEventListener('pointerdown', e => { arr = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }; });
  const rc = new T.Raycaster(), ndc = new T.Vector2();
  cv.addEventListener('pointerup', e => { if (!arr || !vista || Math.hypot(e.clientX - arr.x0, e.clientY - arr.y0) > 8) return; const r = cv.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); rc.setFromCamera(ndc, cam);
    if (rc.intersectObject(cab.userData.peri, true).length) abrePeri(); });
  const pm = e => { if (!arr || e.pointerId !== arr.id) return;
    if (vista) { olhar.y = Math.max(-2.5, Math.min(2.5, olhar.y - (e.clientX - arr.x) * .006)); olhar.p = Math.max(-.85, Math.min(.75, olhar.p - (e.clientY - arr.y) * .005)); arr.x = e.clientX; arr.y = e.clientY; olhar.solto = 3; return; }
    camO.y -= (e.clientX - arr.x) * .006; camO.p = Math.max(-.15, Math.min(1.25, camO.p + (e.clientY - arr.y) * .004)); arr.x = e.clientX; arr.y = e.clientY; camO.solto = 2.5; }; addEventListener('pointermove', pm);
  const fimArr = e => { if (arr && e.pointerId === arr.id) arr = null; }; addEventListener('pointerup', fimArr); addEventListener('pointercancel', fimArr);
  cv.addEventListener('wheel', e => { camO.dist = Math.max(6, Math.min(24, camO.dist + e.deltaY * .01)); }, { passive: true });
  function buzina() { tone(392, .12, 'square', .04); setTimeout(() => tone(523, .18, 'square', .04), 130); const f = frente(eu.yaw, new T.Vector3()); bolha(eu.x + f.x * 2.2, eu.y + 1.6, eu.z + f.z * 2.2, 25, 1.2, 1.4); buzT = 'bz' + (Date.now() % 1000); ultCh = ''; }
  function aplicaVista() { $('.mar-cabine').hidden = true; $('.mar-painel').hidden = !vista; lanche.visible = !vista && S.m === 5; cam.near = vista ? .03 : .1; cam.updateProjectionMatrix(); olhar.solto = 0;
    if (vista) { const el = $('.mar-olha'); el.textContent = toque ? '👆 Arraste a tela para olhar em volta e pelas janelas' : '🖱️ Arraste a tela (ou use as setas) para olhar em volta'; el.style.opacity = 1; setTimeout(() => { el.style.opacity = 0; }, 4500); } }
  function trocaVista() { vista = vista ? 0 : 1; aplicaVista(); }
  const escH = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* ================= entrar no submarino de um amigo ================= */
  /* ================= bancos: trocar de lugar ================= */
  function mostraBordo() { const pil = souPiloto(), mar = estado === 'mar'; $('.mar-bordo').hidden = !mar; for (const k of ['.mar-joy', '.mar-ctl']) $(k).hidden = !(pil || pc.on || mg.on) || !mar; if (!pil && !pc.on && !mg.on) { joy = { x: 0, y: 0 }; sobeT = desceT = false; } $('.mar-copi').hidden = pil || !mar || pc.on || mg.on; $('[data-b="emobt"]').hidden = !mar || !MULTI; { const bm = $('[data-b="mergulho"]'), bp = $('[data-b="pet"]'); bm.textContent = mg.on ? '🚢' : '🤿'; bm.classList.toggle('volta', mg.on); bm.setAttribute('aria-label', mg.on ? 'Voltar ao submarino' : 'Sair nadando'); bp.textContent = pc.on ? '🚢' : '🐾'; bp.classList.toggle('volta', pc.on); } if (!mar || !MULTI) $('.mar-emos').hidden = true; }
  function abreAssentos() { raiz.querySelector('.mar-assentos')?.remove();
    const nomes = {}; for (const u in tripu) nomes[tripu[u].lugar] = tripu[u].n;
    const d = document.createElement('div'); d.className = 'mar-assentos';
    d.innerHTML = `<div><h2>🪑 Yellow Submarine</h2><p>Cabem 4: quem senta no volante pilota. Escolha o seu banco!</p><div class="planta">${LUGARES.map((Lg, i) => { const meu = meuLugar === i, quem = nomes[i];
      return `<button data-l="${i}" class="${meu ? 'eu' : ''}" ${quem ? 'disabled' : ''}><b>${meu ? '😀' : quem ? '🙂' : i === 0 ? '🧑‍✈️' : '🪑'}</b>${meu ? 'Você' : quem ? escH(quem) : i === 0 ? 'Volante (piloto)' : 'Livre'}</button>`; }).join('')}</div><button class="fim">Voltar</button></div>`;
    raiz.append(d);
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.classList.contains('fim')) { d.remove(); return; }
      const l = +b.dataset.l; d.remove(); if (l === meuLugar) return; if (ocupados().has(l)) { dica('Alguém acabou de sentar aí!'); abreAssentos(); return; } trocaLugar(l); }); }
  function trocaLugar(l) { meuLugar = l; ultCh = ''; olhar.y = 0; olhar.p = -.05; mostraBordo(); tone(660, .08, 'triangle', .04); setTimeout(() => tone(880, .12, 'triangle', .04), 90);
    if (l === 0) dica(toque ? '🧑‍✈️ Agora você pilota! Use a bolinha amarela.' : '🧑‍✈️ Agora você pilota! Use as setas.'); else { if (!vista) { vista = 1; aplicaVista(); } dica('🪑 Você trocou de banco. Arraste a tela para olhar em volta.'); } }
  /* ================= periscópio: o parque visto lá de cima ================= */
  const peri = { aberto: false, y: 0, p: 0, fov: 40 }, periEl = $('.mar-peri'), periCv = periEl.querySelector('canvas');
  function abrePeri() { if (!ctx.vistaParque) { dica('O periscópio está embaçado agora.'); return; } peri.aberto = true; periEl.hidden = false; peri.y = 0; peri.p = 0; peri.fov = 40; $('[data-b="perizoom"]').textContent = '🔍 Aproximar';
    tone(300, .2, 'sine', .04); setTimeout(() => tone(600, .25, 'sine', .04), 220); fala('Subindo o periscópio! Olha o parque lá em cima!'); }
  function fechaPeri() { peri.aberto = false; periEl.hidden = true; tone(500, .15, 'sine', .04); }
  { let pa = null; periCv.addEventListener('pointerdown', e => { pa = { id: e.pointerId, x: e.clientX, y: e.clientY }; periCv.setPointerCapture(e.pointerId); e.stopPropagation(); });
    periCv.addEventListener('pointermove', e => { if (!pa || e.pointerId !== pa.id) return; const k = peri.fov / 40; peri.y += (e.clientX - pa.x) * .005 * k; peri.p = Math.max(-.35, Math.min(.45, peri.p + (e.clientY - pa.y) * .004 * k)); pa.x = e.clientX; pa.y = e.clientY; });
    const fim = () => { pa = null; }; periCv.addEventListener('pointerup', fim); periCv.addEventListener('pointercancel', fim); periEl.addEventListener('pointerdown', e => e.stopPropagation()); }
  raiz.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (!b) return; e.stopPropagation(); b.blur(); const k = b.dataset.b;
    if (k === 'sair') volta(); else if (k === 'vista') trocaVista(); else if (k === 'peri') abrePeri(); else if (k === 'perifecha') fechaPeri();
    else if (k === 'perizoom') { const F = [40, 22, 12], i = (F.indexOf(peri.fov) + 1) % F.length; peri.fov = F[i]; b.textContent = i === 2 ? '🔎 Afastar' : '🔍 Aproximar'; tone(700 + i * 150, .06, 'triangle', .03); }
    else if (k === 'sonar') ping(true); else if (k === 'mochila') abreMochila(); else if (k === 'lanterna') ligaLanterna(!lanternaOn); else if (k === 'veiculo') chamaVeic(!veicSegue); else if (k === 'pet') { if (pc.on) ligaPetCam(false); else abreCuida(); } else if (k === 'comer' || k === 'brincar' || k === 'carinho') cuida(k); else if (k === 'petcam') ligaPetCam(true); else if (k === 'mergulho') { if (mg.on) voltaSub(); else abreMergulho(); } else if (k === 'mgvolta') voltaSub(); else if (k === 'constroi') ligaConstroi(!cb.on); else if (k === 'emo') { mandaEmo(b.dataset.e); $('.mar-emos').hidden = true; } else if (k === 'emobt') { const p = $('.mar-emos'), r = b.getBoundingClientRect(), rr2 = raiz.getBoundingClientRect(); p.style.top = (r.top - rr2.top) + 'px'; p.style.left = (r.right - rr2.left + 8) + 'px'; p.hidden = !p.hidden; } else if (k === 'petsai') ligaPetCam(false); else if (k === 'rede') lancaRede(); else if (k === 'csonar') ping(true); else if (k === 'cbolha') buzina();
    else if (k === 'lugar') abreAssentos(); else if (k === 'pula') { viagem.t0 = performance.now() - DUR * 1000; }
    else if (k === 'ajuda') dica(toque ? 'Mexa a bolinha amarela para pilotar. As setas sobem e descem. Siga a seta amarela para achar a próxima aventura!' : 'Use as setas para pilotar. Espaço sobe, Shift desce. Siga a seta amarela para achar a próxima aventura!', 6000); });
  const falarBt = $('.mar-falar'); falarBt.addEventListener('click', e => { e.stopPropagation(); if (perto) falaCom(perto); });
  let perto = null;
  function falaCom(id) { if (dlg.at || pausaLume()) return; if (lumeAcao(id)) return; if (id === 'bau') { if (!lumeAtivo() && S.m === 8) abreBau(); return; } if (lumeFala(id)) return; const d = lumeAtivo() ? null : DLG[S.m];
    if (d && d.npc === id) { ditos.add(S.m); conversa(d.l, d.fim); return; }
    const l = PAPO[id]; conversa([[id, l[Math.floor(Math.random() * l.length)]]]); }

  /* ================= escolher a cor ================= */
  function escolheCor(antes) { const d = document.createElement('div'); d.className = 'mar-cores';
    d.innerHTML = `<h2>🎨 Escolha a cor do seu submarino!</h2><div>${COR_SUB.map((c, i) => `<button data-c="${i}" style="background:${c}" aria-label="Cor ${i + 1}"></button>`).join('')}</div><div><button class="vai">${antes ? 'Mergulhar! 🌊' : 'Pronto ✔'}</button></div>`;
    raiz.append(d); fala('Escolha a cor do seu submarino!');
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.c != null) { S.cor = +b.dataset.c; subG.userData.pinta(corSub()); tone(500 + S.cor * 80, .08, 'triangle', .04); d.querySelectorAll('[data-c]').forEach(x => x.style.outline = x === b ? '5px solid #ffe34f' : ''); return; }
      if (b.classList.contains('vai')) { if (S.cor < 0) S.cor = 0; salva(); d.remove(); if (antes) comeca(); } }); }

  /* ================= descida (o mesmo relógio para todo mundo) ================= */
  const viagem = { t: 0 }, DUR = 24;
  const ROT = [[0, 'Mergulhar! 🌊', 'O submarino está descendo para o fundo do mar'], [5, 'Olha os peixinhos! 🐠', 'Um cardume está passando'], [10, 'Águas-vivas! 🎐', 'Elas brilham e pulsam'], [13, '🤖 Chamada do B.O.L.H.A.!', 'Bip bop! Bem-vindo a Maré-Lume, explorador!'], [16.5, '📡 O radar achou uma cidade!', ''], [19.5, 'Vila Maré-Lume à vista! 🫧', 'Chegando ao Porto das Bolhas']];
  const P0 = new T.Vector3(55, SUP - 3, 118), P1 = new T.Vector3(40, 40, 70), P2 = new T.Vector3(DOCA.x, 6, DOCA.z - 16);
  /* o cardume e as águas-vivas passam bem no caminho da descida */
  CARD[3].x = 68; CARD[3].z = 100; CARD[3].y = 50; CARD[3].r = 9;
  let estado = 'cor';
  function comeca() { estado = 'viagem'; viagem.t0 = performance.now(); $('[data-b="pula"]').hidden = false; flash(0, 1400); }
  function quadroViagem(dt, t) { const v = viagem; v.t = (performance.now() - v.t0) / 1000; const k = Math.min(1, v.t / DUR), e = k * k * (3 - 2 * k);
    const lab = ROT.filter(x => x[0] <= v.t).pop(); if (lab && v.lab !== lab[0]) { v.lab = lab[0]; legenda(lab[1], lab[2]); tone(660, .1, 'triangle', .04); if (lab[0] === 16.5 || lab[0] === 13) { tone(1200, .08, 'sine', .05); setTimeout(() => tone(1200, .08, 'sine', .05), 300); } }
    const a = P0.clone().lerp(P1, e), b = P1.clone().lerp(P2, e), p = a.lerp(b, e); const ant = new T.Vector3(eu.x, eu.y, eu.z); eu.x = p.x; eu.y = p.y; eu.z = p.z;
    const d = p.clone().sub(ant); if (d.lengthSq() > 1e-6 && k < .97) eu.yaw = Math.atan2(-d.x, -d.z);
    subG.position.set(eu.x, eu.y, eu.z); subG.rotation.set(-Math.min(.3, d.y * 3), eu.yaw, Math.sin(t * .8) * .05); subG.userData.hel.rotation.z += dt * 10;
    if (Math.random() < dt * 12) bolha(eu.x + Math.sin(eu.yaw) * 2.6, eu.y, eu.z + Math.cos(eu.yaw) * 2.6, 2);
    const ang = eu.yaw + 1.1 + v.t * .05; cam.position.set(eu.x + Math.sin(ang) * 10, eu.y + 2.5, eu.z + Math.cos(ang) * 10); cam.lookAt(eu.x, eu.y, eu.z);
    if (v.t >= DUR) chega(); }
  function chega() { estado = 'mar'; legenda(''); $('[data-b="pula"]').hidden = true; for (const s of ['.mar-topo', '.mar-radar', '.mar-joy', '.mar-ctl']) $(s).hidden = false;
    $('[data-k="luz"]').hidden = !S.farol; if (S.farol) ligaFarol(false);
    eu.x = DOCA.x; eu.z = DOCA.z - 16; eu.y = 6; eu.yaw = 0; $('.mar-missao').hidden = false; missao();
    if (rede && rede.conectado()) atualizaOutros(); if (INT) INT.abre(intO);
    { const u = pilotoOutro() || Object.keys(tripu)[0]; if (u) { const a = tripu[u]; eu.x = a.x; eu.z = a.z; eu.y = a.y; eu.yaw = a.yaw; } }
    if (ocupados().has(meuLugar)) { const oc = ocupados(), l = [0, 1, 2, 3].find(i => !oc.has(i)); if (l != null) meuLugar = l; }
    if (!souPiloto()) { vista = 1; aplicaVista(); } mostraBordo();
    if (lumeAtivo()) lumeChegada();
    else if (S.m === 0) conversa([['radio', 'Bem-vindo de volta a Maré-Lume! A Dona Tita, da Escola de Pilotagem, tem um desafio para você. Siga a seta!']]);
    else if (S.m >= 9) conversa([['faisca', 'Oba, você voltou! Vamos procurar moedas?']]);
    else { const a = alvo(); conversa([['radio', 'Bem-vindo de volta a Maré-Lume! ' + (a ? a.t + '.' : '')]]); } }

  /* ================= laço do mar ================= */
  const seta = new T.Group(); { const m = new T.MeshStandardMaterial({ color: '#ffe34f', emissive: '#ffb21f', emissiveIntensity: .8 }); const c = add(new T.ConeGeometry(.55, 1.2, 14), m, 0, 0, -.9, seta); c.rotation.x = -Math.PI / 2; const h = add(new T.CylinderGeometry(.2, .2, 1, 10), m, 0, 0, .1, seta); h.rotation.x = Math.PI / 2; seta.renderOrder = 5; cena.add(seta); }
  const radar = $('.mar-radar'), rx = radar.getContext('2d'); let tRadar = 0;
  function desenhaRadar(t) { const W = 320, c = W / 2, esc = radarGrande ? .8 : 1.3; rx.clearRect(0, 0, W, W); rx.save(); rx.beginPath(); rx.arc(c, c, c - 2, 0, 7); rx.clip();
    const gr = rx.createRadialGradient(c, c, 10, c, c, c); gr.addColorStop(0, 'rgba(18,90,140,.96)'); gr.addColorStop(1, 'rgba(8,40,80,.96)'); rx.fillStyle = gr; rx.fillRect(0, 0, W, W);
    rx.strokeStyle = 'rgba(127,255,212,.5)'; rx.lineWidth = 2; for (const r of [52, 104, 150]) { rx.beginPath(); rx.arc(c, c, r, 0, 7); rx.stroke(); } rx.beginPath(); rx.moveTo(c, 0); rx.lineTo(c, W); rx.moveTo(0, c); rx.lineTo(W, c); rx.stroke();
    const sw = (t * 1.8) % (Math.PI * 2); rx.fillStyle = 'rgba(127,255,212,.22)'; rx.beginPath(); rx.moveTo(c, c); rx.arc(c, c, c, sw - .5, sw); rx.fill();
    const pos = (x, z) => { const dx = x - eu.x, dz = z - eu.z, cs = Math.cos(eu.yaw), sn = Math.sin(eu.yaw); let a = (dx * cs - dz * sn) * esc, b = (dx * sn + dz * cs) * esc; const l = Math.hypot(a, b), mx = c - 22; let fora = false; if (l > mx) { a *= mx / l; b *= mx / l; fora = true; } return [c + a, c + b, fora]; };
    rx.textAlign = 'center'; rx.textBaseline = 'middle'; 
    const emo = (e, x, z, s = 34) => { const [a, b, fora] = pos(x, z); rx.globalAlpha = fora ? .55 : 1; rx.font = (fora ? s * .75 : s) + 'px "Segoe UI Emoji","Apple Color Emoji",sans-serif'; rx.fillText(e, a, b); rx.globalAlpha = 1; };
    emo('🏠', 0, 0, 30); emo('🐚', BAIRRO.x, BAIRRO.z); emo('⚙️', FG.x, FG.z, 30); emo('🪸', JC.x, JC.z); emo('💎', MP.x, MP.z); emo('🐟', AC.x, AC.z, 30); emo('🎐', LUG.agua.x, LUG.agua.z); emo('🌿', LUG.alga.x, LUG.alga.z); emo('⚓', LUG.nau.x, LUG.nau.z);
    for (const id in npc) emo(PERS[id].ic, npc[id].g.position.x, npc[id].g.position.z, 28);
    if (mg.on) emo('🚢', sb.x, sb.z, 32); for (const u in mgOutros) emo('🤿', mgOutros[u].position.x, mgOutros[u].position.z, 26);
    const al = alvo(); if (al) { const [a, b, fora] = pos(al.p.x, al.p.z), r = 16 + Math.sin(t * 6) * 5; rx.strokeStyle = '#ffe34f'; rx.lineWidth = 7; rx.beginPath(); rx.arc(a, b, r, 0, 7); rx.stroke(); rx.fillStyle = 'rgba(255,227,79,.35)'; rx.fill();
      if (fora) { const ang = Math.atan2(b - c, a - c); rx.fillStyle = '#ffe34f'; rx.beginPath(); rx.moveTo(a + Math.cos(ang) * 14, b + Math.sin(ang) * 14); rx.lineTo(a + Math.cos(ang + 2.4) * 12, b + Math.sin(ang + 2.4) * 12); rx.lineTo(a + Math.cos(ang - 2.4) * 12, b + Math.sin(ang - 2.4) * 12); rx.fill(); } }
    rx.restore(); rx.fillStyle = mg.on ? '#ff87ac' : corSub(); rx.strokeStyle = '#fff'; rx.lineWidth = 4; rx.beginPath(); rx.moveTo(c, c - 20); rx.lineTo(c + 14, c + 14); rx.lineTo(c, c + 6); rx.lineTo(c - 14, c + 14); rx.closePath(); rx.stroke(); rx.fill();
    rx.fillStyle = '#fff'; rx.font = '900 20px system-ui,sans-serif'; rx.font = '22px "Segoe UI Emoji",sans-serif'; rx.fillText(radarGrande ? '➖' : '➕', c, W - 24); }
  let ultEnv = 0, ultCh = '', tFa = 0, buzT = '';
  function animaCabine(t) { if (!cab.visible) return; const usados = new Set();
    for (const u in tripu) { const m = tripu[u], B = avatarDe(u), Lg = LUGARES[m.lugar] || LUGARES[1]; usados.add(u); B.g.visible = !m.dv; B.g.position.set(Lg.x, Lg.y, Lg.z); B.g.rotation.y = Math.PI;
      if (!B.fake && ctx.av && ctx.av.sentado) try { ctx.av.sentado(B, t + m.lugar); } catch (e) {}
      if (B.cab) B.cab.rotation.y = Math.max(-1.3, Math.min(1.3, m.ly || 0)); }
    for (const u in avs) if (!usados.has(u)) avs[u].g.visible = false;
    cab.userData.volante.rotation.z = -eu.vr * .5; }
  function quadroMar(dt, t) {
    /* passageiro: o submarino é do amigo; as setas e o arrastar só viram a cabeça */
    const sh = (tec.a || tec.arrowleft ? 1 : 0) - (tec.d || tec.arrowright ? 1 : 0), sv = (tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0);
    if (peri.aberto) { peri.y += sh * dt * 1.2 * peri.fov / 40; peri.p = Math.max(-.35, Math.min(.45, peri.p + sv * dt * .8)); }
    if (mg.on) mergulhoTick(dt, t);
    else if (!souPiloto()) { segue(dt); frente(eu.yaw);
      if (!peri.aberto && !pc.on && (sh || sv)) { olhar.y = Math.max(-2.5, Math.min(2.5, olhar.y + sh * dt * 1.8)); olhar.p = Math.max(-.85, Math.min(.75, olhar.p + sv * dt * 1.2)); }
      subG.position.set(eu.x, eu.y + Math.sin(t * 1.4) * .08, eu.z); subG.rotation.set(0, eu.yaw, -eu.vr * .12, 'YXZ'); subG.userData.hel.rotation.z += dt * (pilotoOutro() ? 7 : 2); }
    else {
    /* pilotar (com o periscópio aberto o submarino fica parado) */
    const pf = peri.aberto || pausaLume() || pc.on ? 0 : 1, fw = pf * ((tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0) - joy.y), vira = pf * ((tec.a || tec.arrowleft ? 1 : 0) - (tec.d || tec.arrowright ? 1 : 0) - joy.x);
    const up = pf * ((tec[' '] || sobeT ? 1 : 0) - (tec.shift || tec.c || desceT ? 1 : 0)), VMAX = 13 * vTurbo(); turboJoy();
    eu.v += (Math.max(-.5, Math.min(1, fw)) * VMAX - eu.v) * Math.min(1, dt * 1.5); eu.vr += (Math.max(-1, Math.min(1, vira)) * 1.5 - eu.vr) * Math.min(1, dt * 4); eu.vy += (up * 7 - eu.vy) * Math.min(1, dt * 2.5);
    eu.yaw += eu.vr * dt; frente(eu.yaw); let nx = eu.x + fwd.x * eu.v * dt, nz = eu.z + fwd.z * eu.v * dt;
    for (const s of solidos) { const dx = nx - s.x, dz = nz - s.z, d = Math.hypot(dx, dz), r = s.r + 1.6; if (d < r && eu.y < s.h + 1) { nx = s.x + dx / (d || 1) * r; nz = s.z + dz / (d || 1) * r; eu.v *= .9; } }
    const rr2 = Math.hypot(nx, nz); if (rr2 > 225) { nx *= 225 / rr2; nz *= 225 / rr2; }
    if (temBloco(nx + fwd.x * 1.8 * Math.sign(eu.v || 1), eu.y, nz + fwd.z * 1.8 * Math.sign(eu.v || 1)) || temBloco(nx, eu.y, nz)) { nx = eu.x; nz = eu.z; eu.v *= .3; }
    eu.x = nx; eu.z = nz; eu.y += eu.vy * dt; if (temBloco(eu.x, eu.y - 1.6, eu.z) && eu.vy < 0) { eu.y -= eu.vy * dt; eu.vy = 0; } const ch = chaoR(eu.x, eu.z, 1.6) + 1.7; if (eu.y < ch) { eu.y += (ch - eu.y) * Math.min(1, dt * 10); if (eu.y < ch - 1.5) eu.y = ch - 1.5; eu.vy = Math.max(0, eu.vy); } if (eu.y > SUP - 3) { eu.y = SUP - 3; eu.vy = Math.min(0, eu.vy); }
    eu.roll += (-eu.vr * .3 - eu.roll) * Math.min(1, dt * 3); eu.pitch += (eu.vy * .05 - eu.pitch) * Math.min(1, dt * 3);
    subG.position.set(eu.x, eu.y + Math.sin(t * 1.4) * .08, eu.z); subG.rotation.set(eu.pitch, eu.yaw, eu.roll, 'YXZ'); subG.userData.hel.rotation.z += dt * (2 + Math.abs(eu.v) * 1.4);
    if (Math.abs(eu.v) > 2 && Math.random() < dt * Math.abs(eu.v) * (turbo ? 3 : .9)) bolha(eu.x - fwd.x * 2.6, eu.y + .05, eu.z - fwd.z * 2.6, turbo ? 3 : 1, .3);
    }
    /* câmera */
    if (INT && INT.CAM.on) { const k = INT.CAM.k; camO.y += ((k.arrowleft ? 1 : 0) - (k.arrowright ? 1 : 0)) * dt * 1.6; camO.p = Math.max(-.15, Math.min(1.25, camO.p + ((k.arrowup ? 1 : 0) - (k.arrowdown ? 1 : 0)) * dt)); camO.solto = 2; }
    camO.solto -= dt; if (camO.solto < 0) { camO.y *= Math.exp(-dt * 1.2); camO.p += (.3 - camO.p) * Math.min(1, dt * .8); }
    cab.position.copy(subG.position); cab.quaternion.copy(subG.quaternion); cab.visible = !!vista; subG.visible = !vista;
    if (vista && souPiloto()) { const lh = (tec.j ? 1 : 0) - (tec.l ? 1 : 0), lv = (tec.i ? 1 : 0) - (tec.k ? 1 : 0); if (lh || lv) { olhar.y = Math.max(-2.5, Math.min(2.5, olhar.y + lh * dt * 1.8)); olhar.p = Math.max(-.85, Math.min(.75, olhar.p + lv * dt * 1.2)); olhar.solto = 3; } }
    if (vista) { if (souPiloto()) { olhar.solto -= dt; if (olhar.solto < 0) { olhar.y *= Math.exp(-dt * 1.5); olhar.p += (-.05 - olhar.p) * Math.min(1, dt * 1.5); } }
      cab.updateMatrixWorld(true); const L = LUGARES[meuLugar], cy = Math.cos(olhar.p);
      cam.position.set(L.x, L.y + OLHO, L.z - .02); cab.localToWorld(cam.position);
      _v.set(-Math.sin(olhar.y) * cy, Math.sin(olhar.p), -Math.cos(olhar.y) * cy).applyQuaternion(cab.quaternion).add(cam.position); cam.lookAt(_v);
      $('.mp-prof').textContent = Math.max(0, Math.round(SUP - eu.y)) + ' m'; $('.mp-vel').textContent = Math.round(Math.abs(eu.v)); }
    else { const ay = eu.yaw + camO.y, dist = camO.dist * (cam.aspect < .9 ? 1.5 : 1), des = _v.set(eu.x + Math.sin(ay) * dist * Math.cos(camO.p), eu.y + 1.4 + dist * Math.sin(camO.p), eu.z + Math.cos(ay) * dist * Math.cos(camO.p));
      for (let k = 1; k <= 6; k++) { const f = k / 6, px = eu.x + (des.x - eu.x) * f, pz = eu.z + (des.z - eu.z) * f, py = eu.y + 1.4 + (des.y - eu.y - 1.4) * f, g = chao(px, pz) + 1.2; if (g > py) des.y += (g - py) / f; }
      if (mg.on) for (let k = 2; k <= 8; k++) { const f = k / 8, px = eu.x + (des.x - eu.x) * f, pz = eu.z + (des.z - eu.z) * f, py = eu.y + 1.4 + (des.y - eu.y - 1.4) * f; if (solidos.some(q => Math.hypot(px - q.x, pz - q.z) < q.r + .4 && py < q.h + .5)) { const f2 = (k - 1) / 8; des.set(eu.x + (des.x - eu.x) * f2, eu.y + 1.4 + (des.y - eu.y - 1.4) * f2 + .8, eu.z + (des.z - eu.z) * f2); break; } }
      cam.position.lerp(des, 1 - Math.exp(-dt * 4)); const cc = chao(cam.position.x, cam.position.z) + 1; if (cam.position.y < cc) cam.position.y = cc; if (cam.position.y > SUP - 1) cam.position.y = SUP - 1;
      cam.lookAt(eu.x + fwd.x * 2, eu.y + 1, eu.z + fwd.z * 2); }
    if (foco) { cab.visible = false; subG.visible = false; const a = foco.a + Math.sin(t * .3) * .35, fr2 = cam.aspect < .9 ? 1.55 : 1; _lv.set(foco.x + Math.sin(a) * foco.r * fr2, foco.y + foco.alto * fr2, foco.z + Math.cos(a) * foco.r * fr2); if (!foco.p) foco.p = cam.position.clone(); foco.p.lerp(_lv, 1 - Math.exp(-dt * 3)); cam.position.copy(foco.p); cam.lookAt(foco.x, foco.y + foco.olha, foco.z); }
    animaCabine(t);
    /* seta para o próximo objetivo */
    const al = dlg.at ? null : alvo(); const P = _p.set(eu.x, eu.y, eu.z);
    if (al && al.p.distanceTo(P) > 12 && !vista) { seta.visible = true; seta.position.set(eu.x + fwd.x * 2.5, eu.y + 2.6 + Math.sin(t * 4) * .15, eu.z + fwd.z * 2.5); seta.lookAt(al.p.x, Math.max(eu.y + 2, Math.min(eu.y + 5, al.p.y)), al.p.z); seta.rotateY(Math.PI); seta.scale.setScalar(.8 + Math.sin(t * 5) * .06); }
    else seta.visible = false;
    /* personagens olham para o submarino; quem está perto */
    let pb = null, pd = 11;
    for (const id in npc) { const n = npc[id], g = n.g; g.userData.anima(t); g.position.y = n.y + Math.sin(t * 1.3 + id.length) * .25; const d = Math.hypot(g.position.x - eu.x, g.position.z - eu.z);
      const ry = d < 30 ? Math.atan2(eu.x - g.position.x, eu.z - g.position.z) : 0; let dd = ry - g.rotation.y; dd = Math.atan2(Math.sin(dd), Math.cos(dd)); g.rotation.y += dd * Math.min(1, dt * 3);
      n.marca.position.y = (id === 'chef' ? 4.4 : 3.3) + .9 + Math.abs(Math.sin(t * 4)) * .3; if (n.fala > 0) { n.fala -= dt; g.scale.y = g.scale.x * (1 + Math.sin(t * 18) * .03); } else g.scale.y = g.scale.x;
      if (d < pd && Math.abs(g.position.y - eu.y) < 14) { pd = d; pb = id; } }
    if (!lumeAtivo() && S.m === 8 && Math.hypot(bau.g.position.x - eu.x, bau.g.position.z - eu.z) < 10) pb = 'bau';
    pb = lumePerto(pb);
    if (pb !== perto) { perto = pb; falarBt.hidden = !pb; if (pb) falarBt.textContent = rotuloPerto(pb); }
    if (pb && !dlg.at && !pausaLume()) { if (lumeAtivo()) { if (lumeAuto(pb)) falaCom(pb); } else { const d = DLG[S.m]; if ((d && d.npc === pb && !ditos.has(S.m)) || (pb === 'bau' && S.m === 8)) falaCom(pb); } }
    falarBt.hidden = !perto || !!dlg.at; falarBt.style.bottom = toque ? '' : (vista ? '118px' : '');
    /* argolas, conchas, pérolas, moedas */
    lumeQuadro(dt, t, P);
    if (!lumeAtivo() && S.m === 1) { const r = aneis[S.anel]; r.m.rotation.z += dt; if (r.pos.distanceTo(P) < 3.6) passaAnel(); }
    if (!lumeAtivo() && S.m === 3) for (const c of conchas) if (c.g.visible && c.pos.distanceTo(P) < 3.8 * alc()) pegaConcha(c);
    if (!lumeAtivo() && S.m === 6) for (const c of perolas) if (c.p.visible && c.pos.distanceTo(P) < 4.2 * alc()) pegaPerola(c);
    conchas.forEach(c => { c.g.rotation.y += dt * 1.5; c.g.position.y = chao(c.pos.x, c.pos.z) + 1.6 + Math.sin(t * 2 + c.i) * .2; });
    perolas.forEach(c => { c.tp.rotation.x = -.5 - Math.abs(Math.sin(t * 1.2 + c.i)) * .6; });
    moedaPos.forEach(([x, y, z], i) => { if (!S.moedas.includes(i) && Math.abs(x - eu.x) < 3.4 * alc() && Math.abs(z - eu.z) < 3.4 * alc() && Math.abs(y - eu.y) < 3.4 * alc()) { S.moedas.push(i); salva(); tone(1320, .06, 'square', .03); setTimeout(() => tone(1760, .1, 'square', .03), 70); bolha(x, y, z, 8, 1); missao();
      if (S.moedas.length === moedaPos.length) conversa([['faisca', 'Você achou todas as moedas do mar! Você é um super explorador!']]); } });
    /* baú abrindo */
    if (bau.abre > 0 && bau.abre < 1) { bau.abre = Math.min(1, bau.abre + dt * .5); bau.tampa.rotation.x = -1.9 * bau.abre; bau.brilho.material.opacity = Math.sin(bau.abre * Math.PI) * .8; bau.brilho.scale.setScalar(1 + bau.abre * 2); if (bau.abre > .45 && !S.faisca && !faisca) bau.ovo.visible = true; }
    if (bau.ovo.visible) bau.ovo.rotation.z = Math.sin(t * 9) * .15;
    /* Faísca acompanha e mostra moedas por perto */
    if (faisca) { const lado = _v.set(Math.cos(eu.yaw) * 3.2, 1 + Math.sin(t * 2) * .4, -Math.sin(eu.yaw) * 3.2); let alvoF = new T.Vector3(eu.x + lado.x, eu.y + lado.y, eu.z + lado.z);
      tFa -= dt; let mi = -1, md = 26; moedaPos.forEach(([x, y, z], i) => { if (S.moedas.includes(i)) return; const d = Math.hypot(x - eu.x, z - eu.z); if (d < md) { md = d; mi = i; } });
      if (mi >= 0 && S.m >= 9) { const [x, y, z] = moedaPos[mi]; alvoF.set(x, y + 1.5, z); if (tFa < 0) { tFa = 25; fala('Tem uma moeda por aqui!'); dica('✨ Faísca achou uma moeda! Siga o Faísca!'); } }
      faisca.position.lerp(alvoF, 1 - Math.exp(-dt * 2.2)); faisca.rotation.y = Math.atan2(alvoF.x - faisca.position.x, alvoF.z - faisca.position.z) || eu.yaw; faisca.userData.anima(t);
      if (Math.random() < dt * 4) bolha(faisca.position.x, faisca.position.y + 1, faisca.position.z, 1, .3); }
    /* rede: eu conto onde estou */
    if (rede && rede.conectado()) { const ag = performance.now(), fx = mg.on ? sb : eu, p = [+fx.x.toFixed(2), +fx.z.toFixed(2), 0], ol = Math.round(olhar.y * 20) / 20,
        q = [+fx.y.toFixed(2), +fx.yaw.toFixed(3), meuLugar, vista ? ol : 0, Math.round(olhar.p * 20) / 20, buzT + '|' + lumeCodigo(), farolOn ? 1 : 0, MULTI ? 'sub' : 'solo', mg.on ? `${mg.tipo},${eu.x.toFixed(1)},${eu.y.toFixed(1)},${eu.z.toFixed(1)},${eu.yaw.toFixed(2)}` : ''], ck = p.concat(q).join(',');
      if (ck !== ultCh && ag - ultEnv > 120) { ultCh = ck; ultEnv = ag; rede.enviar({ t: 'pos', z: 'm', p, q }); } }
    if (INT && eu.pertoU !== '') { eu.pertoU = ''; INT.perto(null); }
    tRadar -= dt; if (tRadar < 0) { tRadar = .08; desenhaRadar(t); }
  }
  /* cor da água: mais escura no fundo e perto do navio */
  const corAgua = new T.Color();
  function agua(y, x, z) { const k = Math.max(0, Math.min(1, (SUP - 10 - y) / 75)); corAgua.copy(corRaso).lerp(corFundo, k); const n = 1 - sst(25, 70, Math.hypot(x - LUG.nau.x, z - LUG.nau.z)); const nm = 1 - sst(25, 60, Math.hypot(x - MP.x, z - MP.z)); corAgua.lerp(corNau, Math.max(n * .75, nm * .65));
    cena.background.copy(corAgua); cena.fog.color.copy(corAgua); cena.fog.far = 175 - Math.max(n * 70, nm * 55); }
  let vivo = true, raf = 0, ult = performance.now();
  function laco(tm) { if (!vivo) return; raf = requestAnimationFrame(laco); const dt = Math.min(.05, (tm - ult) / 1000); ult = tm; const t = tm / 1000; U.uT.value = t;
    somTick(dt); if (dlg.at) posDlg();
    { const c = cam.position, perto = mg.on || pc.on, ref = pc.on && meuPet ? meuPet.position : eu; for (const r of rotulos) { if (!r.parent) continue; r.getWorldPosition(_ov); const dPerto = Math.hypot(_ov.x - ref.x, _ov.z - ref.z), lim = r.userData.perto || 15; let o = Math.min(1, Math.max(0, (lim + 4 - dPerto) / 4)); o = Math.min(o, Math.max(0, (_ov.distanceTo(c) - (perto ? 5 : 6)) / 4)); r.material.opacity = o; r.visible = o > .02; r.material.depthTest = perto; } }
    if (estado === 'viagem') quadroViagem(dt, t); else if (estado === 'mar') { quadroMar(dt, t); redeTick(dt); mgOutrosTick(dt, t); if (pc.on) { petCamTick(dt, t); subG.visible = true; cab.visible = false; } if (mg.on && pc.casa) camCasaMerg(); }
    else if (estado === 'cor') { subG.position.set(P0.x, P0.y, P0.z); subG.rotation.set(0, t * .5, 0); subG.userData.hel.rotation.z += dt * 3; cam.position.set(P0.x + 7, P0.y + 1.5, P0.z + 7); cam.lookAt(P0.x, P0.y + .3, P0.z); }
    if (pc.casa) { cena.background.set('#3a2a1e'); cena.fog.color.set('#3a2a1e'); cena.fog.far = 400; } else agua(cam.position.y, cam.position.x, cam.position.z);
    animaBolhas(dt); animaAV(t); animaPeixes(t); animaMoedas(t); helice.rotation.y += dt * 2; (helice.userData.engr || []).forEach(e => { e.rotation.z += dt * e.userData.gira; });
    ondasT.offset.set(t * .01, t * .007);
    for (const r of raios) { r.position.set(Math.floor(cam.position.x / 160) * 160 + r.userData.ox, SUP - 45, Math.floor(cam.position.z / 160) * 160 + r.userData.oz); r.material.opacity = .05 + Math.sin(t * .5 + r.userData.f) * .025; }
    const cp = [cam.position.x, cam.position.y, cam.position.z]; for (let i = 0; i < PN; i++) { const j = i * 3; for (let a = 0; a < 3; a++) { const c = cp[a], d = pP[j + a] - c; if (d > 45) pP[j + a] -= 90; else if (d < -45) pP[j + a] += 90; } }
    pG.attributes.position.needsUpdate = true;
    if (peri.aberto) { peri.k = (peri.k || 0) + 1; if (peri.k % 2 === 1) try { ctx.vistaParque(periCv, peri.y, peri.p, peri.fov); } catch (e) { console.error(e); fechaPeri(); } }
    else { prQ(dt); R.render(cena, cam); } }
  raf = requestAnimationFrame(laco);

  function volta() { if (estado === 'saindo') return; estado = 'saindo'; calaVoz(); legenda('Subindo para o parque… 🏝️', '', false); flash(1, 900); tone(500, .3, 'triangle', .04);
    setTimeout(() => { destroi(); onSair && onSair(); }, 1000); }
  function destroi() { if (!vivo) return; vivo = false; paraSom(); clearTimeout(dlg.tm); clearTimeout(dicaT); calaVoz(); document.body.classList.remove('lua-on', 'mar-on'); if (INT) INT.fecha(intO); cancelAnimationFrame(raf);
    removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('resize', tam); removeEventListener('pointermove', pm); removeEventListener('pointerup', fimArr); removeEventListener('pointercancel', fimArr);
    salva(); cena.traverse(o => { o.geometry?.dispose?.(); [].concat(o.material || []).forEach(m => { m.map?.dispose?.(); m.dispose?.(); }); }); R.dispose(); R.forceContextLoss(); raiz.remove(); }
  const intO = { balao(u, n, x) { if (!tripu[u]) return false; const B = cab.visible ? avatarDe(u) : null; INT.balao(T, B && B.g.visible ? B.g : subG, n, x, B && B.g.visible ? 2.2 : 3.4); return true; }, meuBalao(x) { INT.balao(T, subG, 'Você', x, 3.4); }, podeT: () => estado === 'mar' };
  function recebe(m) { if (!vivo) return;
    if (m.t === 'mar_jogo') { if (MULTI && m.s) aplicaRemoto(m.s); return; }
    if (!MULTI) return;
    if (m.t === 'emo') { const o = tripu[m.u]; if (!o) return; const g = mgOutros[m.u]; mostraEmo(g ? g.position : subG.position, m.e, o.n); tone(980, .06, 'triangle', .035); return; }
    if (m.t === 'marb_mundo') { for (const v of m.b || []) poeBlocoMar(...v, false); return; }
    if (m.t === 'marb_por') { const v = m.b || []; if (poeBlocoMar(...v, false)) tone(700, .03, 'triangle', .015); return; }
    if (m.t === 'marb_tirar') { tiraBlocoMar(String(m.k || ''), false); return; }
    if (m.t === 'online') { if (estado === 'mar') atualizaOutros(); return; }
    if (m.t === 'pos' && m.z !== 'm') { if (tripu[m.u]) atualizaOutros(); return; }
    if (m.t === 'pos' && m.z === 'm') { if (estado !== 'mar') return; const ant = tripu[m.u]; poeTripu(m.u, m.p, m.q, (rede.online().find(x => x.u === m.u) || {}).n);
      const bz = m.q && typeof m.q[5] === 'string' ? m.q[5].split('|')[0] : '';
      if (bz.startsWith('bz') && ant && bz !== ant.bz) { tripu[m.u] && (tripu[m.u].bz = bz); bolha(eu.x, eu.y + 1.6, eu.z, 20, 1.2, 1.4); tone(392, .12, 'square', .03); setTimeout(() => tone(523, .18, 'square', .03), 130); }
      else if (tripu[m.u] && ant) tripu[m.u].bz = ant.bz; return; } }

  /* ================= câmera do bichinho: o pet nada sozinho e entra nas casas ================= */
  const luzCasa = new T.PointLight('#ffd9a8', 0, 30, 1.2); luzCasa.position.set(0, -999, 0); cena.add(luzCasa);
  const interiores = new Map(); let escondidosPet = [], fovAntes = 60;
  const texCanvas = (w, h, f) => { const t = canvasTex(w, h, f); t.colorSpace = T.SRGBColorSpace; return t; };
  function portaDe(g) { const v = new T.Vector3(0, 0, g.userData.fr + 1.4); g.localToWorld(v); return v; }
  const nomeCasa = g => g.userData.nome || '';
  function montaInterior(g, i) { if (interiores.has(g)) return interiores.get(g); const W = 12, D = 10, H = 5, X = 2000 + i * 60, Z = 2000, I = new T.Group(); I.position.set(X, 0, Z); I.visible = false; cena.add(I);
    let sd = i * 97 + 13; const rr = () => { sd = (sd * 9301 + 49297) % 233280; return sd / 233280; };
    const cor = new T.Color(['#ffd6e7', '#d6f0ff', '#fff2c6', '#e2fbd8', '#eadcff', '#ffe1cc'][i % 6]);
    const parede = texCanvas(256, 256, x => { x.fillStyle = cor.getStyle(); x.fillRect(0, 0, 256, 256); x.fillStyle = 'rgba(255,255,255,.55)'; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { x.beginPath(); x.arc(a * 64 + 32 + (b % 2) * 16, b * 64 + 32, 7, 0, 7); x.fill(); } });
    parede.wrapS = parede.wrapT = T.RepeatWrapping; parede.repeat.set(3, 1.3);
    const piso = texCanvas(256, 256, x => { for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#c48a55' : '#b67b48'; x.fillRect(0, k * 32, 256, 32); x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(0, k * 32, 256, 2); x.fillRect((k * 83) % 256, k * 32, 2, 32); } });
    piso.wrapS = piso.wrapT = T.RepeatWrapping; piso.repeat.set(3, 2.5);
    const pm = new T.MeshStandardMaterial({ map: parede, roughness: .9 }), MI = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .7 }, o || {}));
    const ch = add(new T.PlaneGeometry(W, D), new T.MeshStandardMaterial({ map: piso, roughness: .8 }), 0, 0, 0, I); ch.rotation.x = -Math.PI / 2;
    add(new T.BoxGeometry(W, H, .2), pm, 0, H / 2, -D / 2, I); add(new T.BoxGeometry(W, H, .2), pm, 0, H / 2, D / 2, I); add(new T.BoxGeometry(.2, H, D), pm, -W / 2, H / 2, 0, I); add(new T.BoxGeometry(.2, H, D), pm, W / 2, H / 2, 0, I);
    add(new T.BoxGeometry(W, .2, D), MI('#fff8ee'), 0, H, 0, I);
    const tp = add(new T.CircleGeometry(2.2, 32), MI(['#ff87ac', '#7ff5ea', '#ffe34f', '#b77be8'][i % 4], { roughness: 1 }), 0, .02, .5, I); tp.rotation.x = -Math.PI / 2; tp.scale.x = 1.3;
    /* janelinhas redondas com o mar lá fora */
    const mar = texCanvas(128, 128, x => { const gr = x.createRadialGradient(64, 64, 10, 64, 64, 64); gr.addColorStop(0, '#5fd4e8'); gr.addColorStop(1, '#14608c'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); x.font = '34px sans-serif'; x.fillText('🐟', 22, 60); x.fillText('🫧', 76, 96); });
    for (const jx of [-3.5, 3.5]) { add(new T.CircleGeometry(.8, 24), new T.MeshBasicMaterial({ map: mar }), jx, 3, -D / 2 + .12, I); add(new T.TorusGeometry(.8, .12, 8, 24), MI('#ffcf28', { metalness: .5 }), jx, 3, -D / 2 + .14, I); }
    /* quadros de família */
    const nome = nomeCasa(g), dono = (nome.match(/\p{Extended_Pictographic}/u) || ['🏠'])[0], pet = S.pet ? PETS[S.pet.t][0] : '🐾';
    const fotos = [[dono, '❤️'], ['👨‍👩‍👧', '🏖️'], [dono + pet, '⭐'], ['👵👴', '🌸']];
    fotos.forEach(([e, f], k) => { const t = texCanvas(128, 160, x => { x.fillStyle = ['#fff6d6', '#e8f7ff', '#ffe8f1', '#eaffe4'][k]; x.fillRect(0, 0, 128, 160); x.font = (e.length > 3 ? 40 : 64) + 'px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, 64, 72); x.font = '24px sans-serif'; x.fillText(f, 104, 140); });
      const qx = k < 2 ? -W / 2 + .12 : W / 2 - .12, qz = k % 2 ? 1.6 : -1.4, ry = k < 2 ? Math.PI / 2 : -Math.PI / 2;
      const q = add(new T.PlaneGeometry(.9, 1.15), new T.MeshBasicMaterial({ map: t }), qx, 3.1, qz, I); q.rotation.y = ry; const mo = add(new T.BoxGeometry(1.1, 1.35, .06), MI(['#c99a3a', '#ff87ac', '#49d6ce', '#8a5cd6'][k]), qx + (k < 2 ? -.04 : .04), 3.1, qz, I); mo.rotation.y = ry; });
    const sol = []; const solido = (x, z, w, d) => sol.push({ x, z, w, d });
    /* cama */
    const cama = new T.Group(); cama.position.set(-W / 2 + 1.6, 0, -D / 2 + 2); I.add(cama); add(new T.BoxGeometry(2.6, .6, 3.6), MI('#a8743a'), 0, .3, 0, cama); add(new T.BoxGeometry(2.5, .35, 3.5), MI('#ffffff'), 0, .75, 0, cama);
    add(new T.BoxGeometry(2.55, .15, 2.2), MI(['#ff87ac', '#49d6ce', '#ffcf28', '#8a5cd6'][i % 4]), 0, .95, .65, cama); add(new T.BoxGeometry(1.6, .35, .7), MI('#fff8ee'), 0, 1.05, -1.3, cama); add(new T.BoxGeometry(2.7, 1.6, .2), MI('#8a5a2a'), 0, .8, -1.85, cama); solido(cama.position.x, cama.position.z, 2.8, 3.8);
    /* mesa com xícaras e cadeiras */
    add(new T.CylinderGeometry(1, 1, .12, 24), MI('#f6eefc'), 2.6, 1.3, -1.8, I); add(new T.CylinderGeometry(.12, .2, 1.3, 10), MI('#c99a3a'), 2.6, .65, -1.8, I); solido(2.6, -1.8, 2, 2);
    for (const [cx, cz, cc] of [[2.2, -1.6, '#ff6b5e'], [3, -2, '#49d6ce']]) { add(new T.CylinderGeometry(.12, .1, .2, 12), MI('#ffffff'), cx, 1.46, cz, I); add(new T.TorusGeometry(.07, .02, 6, 10), MI(cc), cx + .14, 1.46, cz, I); }
    add(new T.SphereGeometry(.2, 12, 10), MI('#ff87ac'), 2.7, 1.55, -1.4, I);
    for (const s of [-1, 1]) { const cd = new T.Group(); cd.position.set(2.6 + s * 1.5, 0, -1.8); I.add(cd); add(new T.BoxGeometry(.8, .1, .8), MI('#ffcf28'), 0, .8, 0, cd); add(new T.BoxGeometry(.8, .9, .1), MI('#ffcf28'), 0, 1.3, s * .35, cd).rotation.y = Math.PI / 2;
      for (const [a, b] of [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]]) add(new T.BoxGeometry(.08, .8, .08), MI('#a8743a'), a, .4, b, cd); solido(cd.position.x, cd.position.z, .9, .9); }
    /* sofá fofinho */
    const sf = new T.Group(); sf.position.set(2.8, 0, 2.6); sf.rotation.y = Math.PI; I.add(sf); const sc = MI(['#8a5cd6', '#ff6b5e', '#2fc9c0', '#ff87ac'][(i + 1) % 4], { roughness: 1 });
    add(new T.BoxGeometry(3.2, .6, 1.3), sc, 0, .5, 0, sf); add(new T.BoxGeometry(3.2, 1.1, .35), sc, 0, 1.1, -.55, sf); for (const s of [-1, 1]) add(new T.BoxGeometry(.35, .9, 1.3), sc, s * 1.6, .75, 0, sf); for (const s of [-.75, .75]) add(new T.BoxGeometry(1.4, .22, 1.1), MI('#fff8ee'), s, .9, .05, sf);
    add(new T.BoxGeometry(.5, .5, .2), MI('#ffe34f'), -.9, 1.15, -.3, sf).rotation.z = .3; solido(2.8, 2.6, 3.6, 1.6);
    /* estante de livros, brinquedos, planta e abajur */
    const es = new T.Group(); es.position.set(-W / 2 + .5, 0, 2.6); es.rotation.y = Math.PI / 2; I.add(es); add(new T.BoxGeometry(2.4, 2.6, .5), MI('#8a5a2a'), 0, 1.3, 0, es);
    for (let y = .5; y < 2.6; y += .8) for (let x = -1; x < 1.05; x += .22) { const hh = .35 + rr() * .2; add(new T.BoxGeometry(.18, hh, .4), MI(['#ff6b5e', '#49d6ce', '#ffcf28', '#8a5cd6', '#79c64a'][(rr() * 5) | 0]), x, y + hh / 2, .1, es); } solido(-W / 2 + .5, 2.6, .8, 2.6);
    const bola = add(new T.SphereGeometry(.35, 16, 12), MI('#ff6b5e', { roughness: .3 }), -1.4, .35, 2.8, I);
    for (let k = 0; k < 3; k++) add(new T.BoxGeometry(.45, .45, .45), MI(['#ffcf28', '#49d6ce', '#ff87ac'][k]), -2.6 + k * .2, .22 + k * .45, 3.6, I).rotation.y = k * .4;
    add(new T.CylinderGeometry(.4, .3, .6, 12), MI('#e07a4a'), W / 2 - .8, .3, -D / 2 + .8, I); for (let k = 0; k < 5; k++) { const a = add(new T.ConeGeometry(.1, 1.6 + k * .2, 6), MI('#3f9b4a'), W / 2 - .8 + Math.cos(k) * .15, 1.4, -D / 2 + .8 + Math.sin(k) * .15, I); a.rotation.z = Math.cos(k * 2) * .2; }
    add(new T.CylinderGeometry(.05, .05, 2, 8), MI('#c99a3a'), -W / 2 + 3.4, 1, -D / 2 + .6, I); add(new T.ConeGeometry(.5, .5, 16, 1, true), MI('#fff2c6', { emissive: '#ffd27a', emissiveIntensity: .9, side: T.DoubleSide }), -W / 2 + 3.4, 2.1, -D / 2 + .6, I);
    /* porta de saída */
    add(new T.CircleGeometry(1.05, 22), MI('#5a2d1a'), 0, 1.15, D / 2 - .12, I).rotation.y = Math.PI; add(new T.TorusGeometry(1.05, .14, 8, 22), MI('#ffcf28', { metalness: .5 }), 0, 1.15, D / 2 - .14, I);
    const R = { g, I, X, Z, W, D, H, sol, bola, nome, petiscos: [] };
    interiores.set(g, R); return R; }
  function escondePetiscos(R) { R.petiscos.forEach(p => R.I.remove(p)); R.petiscos = []; const L = [[-4.4, -.8], [4.6, -3.8], [-1.2, -3.8], [4.8, 4], [-4.8, 4.2], [0, -2.5], [-2.6, 1.2], [1, 3.8]].sort(() => Math.random() - .5).slice(0, 3);
    for (const [x, z] of L) { const s = emojiSprite('🍤', .8); s.position.set(x, .5, z); R.I.add(s); R.petiscos.push(s); } }
  function entraCasa(g, at) { if (pc.casa || pc.trocando) return; pc.trocando = true; at = at || meuPet.position; pc.ator = at; const i = casas.indexOf(g), R = montaInterior(g, i < 0 ? 0 : i); flash(1, 250);
    setTimeout(() => { pc.trocando = false; for (const c of cena.children) if (c.visible && !c.isLight && c !== R.I && c !== meuPet && c !== diverG) { c.visible = false; escondidosPet.push(c); }
      R.I.visible = true; pc.casa = R; luzCasa.position.set(R.X, R.H - .8, R.Z); luzCasa.intensity = 40; if (!R.petiscos.length) escondePetiscos(R);
      at.x = R.X; at.y = 0; at.z = R.Z + R.D / 2 - 1.4; pc.yaw = Math.PI; if (at === eu) eu.yaw = 0; flash(0, 500); tone(880, .1, 'triangle', .04); setTimeout(() => tone(1175, .14, 'triangle', .04), 120);
      legenda(`🏠 ${R.nome.replace(/^\S+\s/, '') || 'Casinha'}`, at === eu ? 'Ache os 3 petiscos 🍤 escondidos! Saia pela porta redonda.' : `${PETS[S.pet.t][0]} ${S.pet.n}: ache os 3 petiscos 🍤 escondidos!`); setTimeout(() => legenda(''), 3200); }, 260); }
  function saiCasa() { const R = pc.casa; if (!R || pc.trocando) return; pc.trocando = true; flash(1, 250); setTimeout(() => { pc.trocando = false; R.I.visible = false; for (const c of escondidosPet) c.visible = true; escondidosPet = []; luzCasa.intensity = 0; pc.casa = null;
      const p = portaDe(R.g), v = new T.Vector3().subVectors(p, R.g.getWorldPosition(new T.Vector3())).setY(0).normalize(); const at = pc.ator || meuPet.position; at.x = p.x + v.x * 2.5; at.y = p.y + 1; at.z = p.z + v.z * 2.5; pc.yaw = Math.atan2(v.x, v.z); if (at === eu) eu.yaw = pc.yaw + Math.PI; pc.cd = 2; flash(0, 500); }, 260); }
  function ligaPetCam(on) { if (on && (mg.on || !meuPet || !S.pet || estado !== 'mar')) return; if (!on && pc.casa) { saiCasa(); setTimeout(() => ligaPetCam(false), 300); return; }
    pc.on = on; const v = raiz.querySelector('.mar-cuida'); if (v) v.remove(); $('.mar-petcam').hidden = !on;
    if (on) { fovAntes = cam.fov; cam.fov = 72; cam.near = .05; pc.yaw = meuPet.rotation.y; dica(`🐾 Você é o ${S.pet.n}! ${toque ? 'Use a bolinha' : 'Use as setas'} para nadar. Entre pela porta das casas!`, 5000); }
    else { cam.fov = fovAntes; cam.near = vista ? .03 : .1; meuPet.visible = true; }
    cam.updateProjectionMatrix(); mostraBordo(); missao(); tone(on ? 880 : 520, .1, 'triangle', .04); }
  function andaCasa(p, yaw, sp, dt, t) { const R = pc.casa; let nx = p.x + Math.sin(yaw) * sp * dt, nz = p.z + Math.cos(yaw) * sp * dt;
      for (const g of [R]) { for (const s of R.sol) { const x0 = R.X + s.x, z0 = R.Z + s.z, hx = s.w / 2 + .35, hz = s.d / 2 + .35; if (Math.abs(nx - x0) < hx && Math.abs(nz - z0) < hz) { if (Math.abs(p.x - x0) >= hx) nx = p.x; else nz = p.z; } }
      nx = Math.max(R.X - R.W / 2 + .5, Math.min(R.X + R.W / 2 - .5, nx)); nz = Math.max(R.Z - R.D / 2 + .5, Math.min(R.Z + R.D / 2 - .3, nz)); p.x = nx; p.z = nz; p.y = Math.abs(sp) > .1 ? Math.abs(Math.sin(t * 9)) * .08 : 0;
      if (Math.hypot(R.bola.position.x + R.X - p.x, R.bola.position.z + R.Z - p.z) < .8 && Math.abs(sp) > .1) { R.bola.position.x += Math.sin(yaw) * .9; R.bola.position.z += Math.cos(yaw) * .9; R.bola.position.x = Math.max(-5.5, Math.min(5.5, R.bola.position.x)); R.bola.position.z = Math.max(-4.5, Math.min(4.5, R.bola.position.z)); tone(500, .06, 'triangle', .03); }
      for (let k = R.petiscos.length - 1; k >= 0; k--) { const s = R.petiscos[k]; s.position.y = .5 + Math.sin(t * 3 + k) * .12; if (Math.hypot(s.position.x + R.X - p.x, s.position.z + R.Z - p.z) < .9) { R.I.remove(s); R.petiscos.splice(k, 1); if (S.pet) { S.pet.amor = (S.pet.amor || 0) + 1; salva(); } melodia([784, 1046]);
        flutua('❤️', _lv.set(p.x, p.y + 1.2, p.z), .8); if (!R.petiscos.length) { legenda(mg.on ? '🎉 Você achou todos os petiscos!' : `🎉 ${S.pet.n} achou todos os petiscos!`, S.pet && !mg.on ? '❤️ +3 de amor' : '🍤🍤🍤'); setTimeout(() => legenda(''), 2600); } else dica(`🍤 Nhac! Faltam ${R.petiscos.length}.`); } }
      if (nz > R.Z + R.D / 2 - .8 && Math.abs(nx - R.X) < 1.1 && sp > 0) saiCasa(); } }
  function petCamTick(dt, t) { if (!pc.on || !meuPet) return; const p = meuPet.position, R = pc.casa;
    const fw = (tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0) - joy.y, vr = (tec.a || tec.arrowleft ? 1 : 0) - (tec.d || tec.arrowright ? 1 : 0) - joy.x, up = (tec[' '] || sobeT ? 1 : 0) - (tec.shift || tec.c || desceT ? 1 : 0);
    pc.yaw += Math.max(-1, Math.min(1, vr)) * dt * 2.2; const sp = Math.max(-.5, Math.min(1, fw)) * (R ? 3.2 : 6);
    let nx = p.x + Math.sin(pc.yaw) * sp * dt, nz = p.z + Math.cos(pc.yaw) * sp * dt;
    if (R) andaCasa(p, pc.yaw, sp, dt, t);
    else { for (const g of casas) { const c = g.position, dx = nx - c.x, dz = nz - c.z, d = Math.hypot(dx, dz); if (d < 4.6 && p.y < c.y + g.userData.topo) { nx = c.x + dx / d * 4.6; nz = c.z + dz / d * 4.6; } }
      const lx = nx - eu.x, lz = nz - eu.z, ld = Math.hypot(lx, lz); if (ld > 45) { nx = eu.x + lx / ld * 45; nz = eu.z + lz / ld * 45; }
      p.x = nx; p.z = nz; p.y = Math.max(chao(p.x, p.z) + .5, Math.min(SUP - 2, p.y + up * dt * 4)); foraDoSub(p);
      pc.cd = Math.max(0, (pc.cd || 0) - dt); if (!pc.cd) for (const g of casas) { const d = portaDe(g); if (Math.hypot(d.x - p.x, d.z - p.z) < 1.8 && Math.abs(d.y + 1 - p.y) < 2.5) { entraCasa(g); break; } } }
    meuPet.rotation.y = pc.yaw; meuPet.userData.anima(t); meuPet.visible = false;
    const s = meuPet.scale.x; cam.position.set(p.x + Math.sin(pc.yaw) * .25 * s, p.y + .85 * s, p.z + Math.cos(pc.yaw) * .25 * s); cam.lookAt(cam.position.x + Math.sin(pc.yaw) * 4, cam.position.y - .35, cam.position.z + Math.cos(pc.yaw) * 4); }

  /* ================= copiloto e passageiros ajudam: rede, sonar e bolhas ================= */
  let redeT = 0; const alc = () => redeT > 0 ? 3.2 : 1;
  const redeM = add(new T.SphereGeometry(1, 20, 14), new T.MeshBasicMaterial({ color: '#7dff9a', wireframe: true, transparent: true, opacity: 0, depthWrite: false, fog: false }), 0, -999, 0);
  function lancaRede() { if (redeT > 0) return; redeT = 2.2; tone(440, .1, 'square', .04); setTimeout(() => tone(660, .14, 'square', .04), 120); dica('🥅 Rede lançada! Ela pega tudo que estiver pertinho.', 2500); }
  function redeTick(dt) { if (redeT <= 0) { redeM.material.opacity = 0; return; } redeT -= dt; const k = 1 - redeT / 2.2; redeM.position.set(eu.x, eu.y, eu.z); redeM.scale.setScalar(2 + k * 12); redeM.rotation.y += dt * 2; redeM.material.opacity = Math.max(0, Math.sin(k * Math.PI)) * .55; }
  /* ================= turbo: aperta "para frente" 2x ================= */
  let turbo = false, ultFrente = 0, joyArmado = true;
  function tocaFrente() { const ag = performance.now(); if (ag - ultFrente < 420 && !turbo) { turbo = true; dica('🚀 TURBO!', 1400); tone(300, .25, 'sawtooth', .035); setTimeout(() => tone(600, .3, 'sawtooth', .03), 120); } ultFrente = ag; }
  addEventListener('keydown', e => { const k = e.key.toLowerCase(); if ((k === 'w' || k === 'arrowup') && !e.repeat && estado === 'mar') tocaFrente(); }, true);
  addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (k === 'w' || k === 'arrowup') turbo = false; }, true);
  function turboJoy() { if (joy.y < -.72) { if (joyArmado) { joyArmado = false; tocaFrente(); } } else if (joy.y > -.3) { joyArmado = true; if (turbo && !(tec.w || tec.arrowup)) turbo = false; } }
  const vTurbo = () => turbo ? 2 : 1;

  /* ================= mergulhador ou escafandro: sair do submarino nadando ================= */
  const mg = { on: false, tipo: 'm', t: 0 }, sb = { x: 0, y: 0, z: 0, yaw: 0, v: 0, vr: 0 }; let diverG = null, vistaAntes = 0, mangueira = null;
  const mgOutros = {};
  function montaMergulhador(tipo, u) { const g = new T.Group(), corpo = new T.Group(); g.add(corpo); let B = null;
    try { B = ctx.av && ctx.av.monta ? ctx.av.monta(u) : null; } catch (e) { B = null; }
    if (!B) { B = { g: new T.Group() }; add(new T.CapsuleGeometry(.25, .55, 4, 10), M('#ff87ac'), 0, .65, 0, B.g); add(new T.SphereGeometry(.27, 14, 10), M('#f2c79c'), 0, 1.35, 0, B.g); }
    const bx = new T.Box3().setFromObject(B.g), sz = new T.Vector3(); bx.getSize(sz); const H = 1.7, k = sz.y > .1 ? H / sz.y : 1; B.g.scale.multiplyScalar(k); B.g.position.y = -bx.min.y * k - H / 2; corpo.add(B.g);
    const cab = H * .36, fr = .2;
    if (tipo === 'e') { /* escafandro de latão */ const lat = M('#d4a017', { metalness: .75, roughness: .3 }), vid = new T.MeshStandardMaterial({ color: '#bff3ff', transparent: true, opacity: .55, roughness: .05, emissive: '#5fd4e8', emissiveIntensity: .3 });
      add(new T.SphereGeometry(.36, 20, 16), lat, 0, cab, 0, corpo); add(new T.TorusGeometry(.32, .07, 8, 20), lat, 0, cab - .3, 0, corpo).rotation.x = Math.PI / 2;
      for (const [a, s] of [[0, .17], [Math.PI / 2, .11], [-Math.PI / 2, .11]]) { const w = new T.Group(); w.rotation.y = a; w.position.y = cab; corpo.add(w); add(new T.CircleGeometry(s, 18), vid, 0, 0, .355, w); add(new T.TorusGeometry(s, .03, 6, 18), lat, 0, 0, .36, w); }
      for (let i = 0; i < 6; i++) add(new T.SphereGeometry(.035, 6, 5), lat, Math.cos(i) * .3, cab - .28, Math.sin(i) * .3, corpo);
      for (const s of [-1, 1]) add(new T.BoxGeometry(.24, .16, .36), M('#3a3f48', { metalness: .4 }), s * .14, -H / 2 + .08, .04, corpo);
      const luz = add(new T.CylinderGeometry(.07, .09, .12, 10), M('#fff2c6', { emissive: '#ffd27a', emissiveIntensity: 1.4 }), 0, cab + .3, .22, corpo); luz.rotation.x = Math.PI / 2; }
    else { /* mergulhador com máscara, cilindro e nadadeiras */ const am = M('#ffcf28', { roughness: .35, metalness: .3 });
      add(new T.CylinderGeometry(.13, .13, .62, 14), am, 0, .05, -.24, corpo); add(new T.SphereGeometry(.13, 12, 8), am, 0, .36, -.24, corpo);
      add(new T.BoxGeometry(.36, .17, .1), M('#142d59'), 0, cab + .02, fr, corpo); add(new T.PlaneGeometry(.3, .12), new T.MeshStandardMaterial({ color: '#7ff5ea', emissive: '#29d6cc', emissiveIntensity: .5, roughness: .05 }), 0, cab + .02, fr + .052, corpo);
      add(new T.CylinderGeometry(.025, .025, .4, 6), M('#ff6b5e'), .16, cab + .2, fr - .05, corpo);
      for (const s of [-1, 1]) { const n = add(new T.BoxGeometry(.2, .03, .5), M('#ff6b5e', { roughness: .5 }), s * .12, -H / 2 + .03, .22, corpo); n.userData.nad = s; } }
    g.userData = { corpo, B, tipo }; return g; }
  function animaMerg(g, t, nadando, dt) { const { corpo, B } = g.userData; corpo.rotation.x += ((nadando ? 1.15 : .15) - corpo.rotation.x) * Math.min(1, dt * 4);
    const f = Math.sin(t * (nadando ? 9 : 3)) * (nadando ? .5 : .12); if (B.pE) B.pE.rotation.x = f; if (B.pD) B.pD.rotation.x = -f; if (B.bE) B.bE.rotation.x = -2.6 + f * .3; if (B.bD) B.bD.rotation.x = -2.6 - f * .3;
    corpo.children.forEach(o => { if (o.userData.nad) o.rotation.x = f * .8 * o.userData.nad; }); }
  function abreMergulho() { if (mg.on || pc.on || estado !== 'mar') return; const v = raiz.querySelector('.mar-pop.mg'); if (v) { v.remove(); return; }
    const d = document.createElement('div'); d.className = 'mar-pop mg'; d.innerHTML = `<div class="cx"><h2>🤿 Sair nadando!</h2><div class="op"><button data-t="m"><b>🤿</b>Mergulhador<br><small>rápido, com nadadeiras</small></button><button data-t="e"><b>👨‍🚀</b>Escafandro<br><small>capacete de latão e lanterna</small></button></div><button class="nao">Ficar no submarino</button></div>`; raiz.append(d);
    d.addEventListener('pointerdown', e => e.stopPropagation()); d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; d.remove(); if (b.dataset.t) mergulha(b.dataset.t); }); }
  function mergulha(tipo) { Object.assign(sb, { x: eu.x, y: eu.y, z: eu.z, yaw: eu.yaw, v: 0, vr: 0 }); mg.on = true; mg.tipo = tipo; mg.t = 0; vistaAntes = vista; if (vista) { vista = 0; aplicaVista(); }
    if (diverG) cena.remove(diverG); diverG = montaMergulhador(tipo, euU); cena.add(diverG); const rx = Math.cos(eu.yaw), rz = -Math.sin(eu.yaw); eu.x += rx * 3.4; eu.z += rz * 3.4; eu.v = 0; eu.vr = 0; eu.vy = 0; camO.dist0 = camO.dist; camO.dist = 6;
    if (tipo === 'e') { mangueira = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3()]), new T.LineBasicMaterial({ color: '#ffcf28' })); cena.add(mangueira); }
    for (let i = 0; i < 8; i++) setTimeout(() => bolha(eu.x, eu.y + 1, eu.z, 6, .8), i * 90); tone(500, .15, 'triangle', .04); setTimeout(() => tone(330, .2, 'triangle', .04), 140);
    $('.mar-mgbar').hidden = false; ultCh = ''; mostraBordo(); missao(); dica(tipo === 'e' ? '👨‍🚀 Escafandro! Nade com as setas. Entre nas casas pela porta!' : '🤿 Mergulhador! Nade com as setas (2x para frente = turbo). Entre nas casas pela porta!', 5000); }
  function voltaSub() { if (!mg.on) return; if (pc.casa) { saiCasa(); setTimeout(voltaSub, 320); return; } flash(1, 200);
    setTimeout(() => { mg.on = false; if (diverG) { cena.remove(diverG); diverG = null; } if (mangueira) { cena.remove(mangueira); mangueira = null; } Object.assign(eu, { x: sb.x, y: sb.y, z: sb.z, yaw: sb.yaw, v: 0, vr: 0, vy: 0 }); camO.dist = camO.dist0 || 11; if (vistaAntes) { vista = 1; aplicaVista(); }
      $('.mar-mgbar').hidden = true; ultCh = ''; mostraBordo(); missao(); flash(0, 500); tone(660, .1, 'triangle', .04); setTimeout(() => tone(880, .12, 'triangle', .04), 100); }, 210); }
  function mergulhoTick(dt, t) { mg.t += dt;
    if (!souPiloto() && pilotoOutro()) segue(dt, sb); subG.position.set(sb.x, sb.y + Math.sin(t * 1.4) * .08, sb.z); subG.rotation.set(0, sb.yaw, 0, 'YXZ'); subG.userData.hel.rotation.z += dt * 2;
    const pf = peri.aberto || pausaLume() ? 0 : 1, fw = pf * ((tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0) - joy.y), vira = pf * ((tec.a || tec.arrowleft ? 1 : 0) - (tec.d || tec.arrowright ? 1 : 0) - joy.x);
    const up = pf * ((tec[' '] || sobeT ? 1 : 0) - (tec.shift || tec.c || desceT ? 1 : 0)); turboJoy();
    if (pc.casa) { eu.yaw += Math.max(-1, Math.min(1, vira)) * dt * 2.4; const sp = Math.max(-.5, Math.min(1, fw)) * 4 * vTurbo(); andaCasa(eu, eu.yaw + Math.PI, sp, dt, t); eu.v = sp; frente(eu.yaw); }
    else { const VMAX = (mg.tipo === 'm' ? 16 : 13) * vTurbo(); eu.v += (Math.max(-.5, Math.min(1, fw)) * VMAX - eu.v) * Math.min(1, dt * 3); eu.vr += (Math.max(-1, Math.min(1, vira)) * 2.2 - eu.vr) * Math.min(1, dt * 6); eu.vy += (up * 8 - eu.vy) * Math.min(1, dt * 3);
      eu.yaw += eu.vr * dt; frente(eu.yaw); let nx = eu.x + fwd.x * eu.v * dt, nz = eu.z + fwd.z * eu.v * dt;
      for (const s of solidos) { const dx = nx - s.x, dz = nz - s.z, d = Math.hypot(dx, dz), r = s.r + .5; if (d < r && eu.y < s.h + .5) { nx = s.x + dx / (d || 1) * r; nz = s.z + dz / (d || 1) * r; } }
      const rr2 = Math.hypot(nx, nz); if (rr2 > 225) { nx *= 225 / rr2; nz *= 225 / rr2; }
      if (temBloco(nx, eu.y - .5, nz) || temBloco(nx, eu.y + .5, nz)) { nx = eu.x; nz = eu.z; eu.v *= .3; }
      eu.x = nx; eu.z = nz; eu.y += eu.vy * dt; if (temBloco(eu.x, eu.y - .9, eu.z)) { eu.y = (Math.floor((eu.y - .9) / UB) + 1) * UB + .9; eu.vy = Math.max(0, eu.vy); } const ch = chao(eu.x, eu.z) + .95; if (eu.y < ch) { eu.y += (ch - eu.y) * Math.min(1, dt * 10); eu.vy = Math.max(0, eu.vy); } if (eu.y > SUP - 1.5) { eu.y = SUP - 1.5; eu.vy = Math.min(0, eu.vy); }
      const pv = _ov.set(eu.x, eu.y, eu.z); if (foraDoSub(pv)) { eu.x = pv.x; eu.y = pv.y; eu.z = pv.z; }
      if (mg.t > 2.5 && Math.hypot(sb.x - eu.x, sb.z - eu.z) < 4.2 && Math.abs(sb.y - eu.y) < 3) { if (!mg.dicaSub) { mg.dicaSub = 1; dica('🚢 Toque em "Voltar ao submarino" para entrar.', 2500); } } else mg.dicaSub = 0;
      pc.cd = Math.max(0, (pc.cd || 0) - dt); if (!pc.cd) for (const g of casas) { const d = portaDe(g); if (Math.hypot(d.x - eu.x, d.z - eu.z) < 2 && Math.abs(d.y + 1 - eu.y) < 2.6) { entraCasa(g, eu); break; } }
      if (Math.abs(eu.v) > 3 && Math.random() < dt * 3) bolha(eu.x, eu.y + 1, eu.z, 1, .25); }
    if (diverG) { diverG.position.set(eu.x, eu.y, eu.z); diverG.rotation.y = eu.yaw + Math.PI; animaMerg(diverG, t, Math.abs(eu.v) > .6, dt); }
    if (mangueira && diverG) { const a = mangueira.geometry.attributes.position; a.setXYZ(0, sb.x, sb.y + 1, sb.z); a.setXYZ(1, eu.x, eu.y + .9, eu.z); a.needsUpdate = true; mangueira.geometry.computeBoundingSphere(); mangueira.visible = !pc.casa; } }
  /* câmera dentro das casas (mergulhador): atrás dele, sem atravessar a parede */
  function camCasaMerg() { const R = pc.casa; if (!R) return; const d = 3.4, px = eu.x - Math.sin(eu.yaw + Math.PI) * 0, b = _ov.set(eu.x + Math.sin(eu.yaw) * d, 2.6, eu.z + Math.cos(eu.yaw) * d);
    b.x = Math.max(R.X - R.W / 2 + .3, Math.min(R.X + R.W / 2 - .3, b.x)); b.z = Math.max(R.Z - R.D / 2 + .3, Math.min(R.Z + R.D / 2 - .3, b.z)); cam.position.copy(b); cam.lookAt(eu.x, 1.1, eu.z); }
  /* mergulhadores dos amigos */
  function mgOutrosTick(dt, t) { for (const u in tripu) { const m = tripu[u], s = m.dv; let g = mgOutros[u];
      if (!s) { if (g) { cena.remove(g); delete mgOutros[u]; } continue; } const [tp, x, y, z, yaw] = s.split(','); if (!g || g.userData.tipo !== tp) { if (g) cena.remove(g); g = mgOutros[u] = montaMergulhador(tp, u); cena.add(g); g.position.set(+x, +y, +z); }
      const k = 1 - Math.exp(-dt * 8), px = g.position.x; g.position.x += (+x - g.position.x) * k; g.position.y += (+y - g.position.y) * k; g.position.z += (+z - g.position.z) * k; let dr = (+yaw + Math.PI) - g.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); g.rotation.y += dr * k;
      const dentroX = +x > 1000; g.visible = pc.casa ? Math.abs(+x - pc.casa.X) < pc.casa.W && Math.abs(+z - pc.casa.Z) < pc.casa.D : !dentroX; animaMerg(g, t, Math.abs(g.position.x - px) > dt * .5, dt); }
    for (const u in mgOutros) if (!tripu[u]) { cena.remove(mgOutros[u]); delete mgOutros[u]; } }

  /* ================= radar maior e mais fácil de ler ================= */
  let radarGrande = false;
  $('.mar-radar').addEventListener('click', e => { e.stopPropagation(); radarGrande = !radarGrande; $('.mar-radar').classList.toggle('grande', radarGrande); tone(radarGrande ? 760 : 540, .06, 'triangle', .03); });

  /* ================= carinhos: tchau, coração... ================= */
  const EMOS = ['👋', '❤️', '😂', '👍', '🎉', '😮'];
  function mandaEmo(e) { try { ctx.emo && ctx.emo(e); } catch (er) {} mostraEmo(diverG && mg.on ? diverG.position : subG.position, e, 'Você'); tone(880, .06, 'triangle', .04); }
  function mostraEmo(p, e, quem) { flutua(e, _lv.set(p.x + (Math.random() - .5), p.y + 3, p.z + (Math.random() - .5)), 1.6); const el = document.createElement('div'); el.className = 'mar-emoeco'; el.innerHTML = `<b>${e}</b>${quem ? `<small>${String(quem).replace(/[<>&]/g, '')}</small>` : ''}`; raiz.append(el); setTimeout(() => el.remove(), 2200); }

  /* ================= sons do fundo do mar (sem narração) ================= */
  let AU = null;
  function somOn() { try { return ctx.somOn ? ctx.somOn() : true; } catch (e) { return true; } }
  function iniciaSom() { if (AU || !somOn()) { if (AU && AU.ac.state === 'suspended') AU.ac.resume(); return; } try { const ac = new (window.AudioContext || window.webkitAudioContext)(), mest = ac.createGain(); mest.gain.value = .5; mest.connect(ac.destination);
      const ruido = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = ruido.getChannelData(0); let ult = 0; for (let i = 0; i < d.length; i++) { ult = (ult + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = ult * 3.5; }
      const fonte = ac.createBufferSource(); fonte.buffer = ruido; fonte.loop = true; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; const ga = ac.createGain(); ga.gain.value = .35; fonte.connect(lp).connect(ga).connect(mest); fonte.start();
      const mot = ac.createOscillator(); mot.type = 'sawtooth'; mot.frequency.value = 55; const mlp = ac.createBiquadFilter(); mlp.type = 'lowpass'; mlp.frequency.value = 240; const mg2 = ac.createGain(); mg2.gain.value = 0; mot.connect(mlp).connect(mg2).connect(mest); mot.start();
      AU = { ac, mest, mot, mg: mg2, lp, bolhaT: 1 }; } catch (e) { AU = null; } }
  addEventListener('pointerdown', iniciaSom, true); addEventListener('keydown', iniciaSom, true);
  function somTick(dt) { if (!AU) return; const on = somOn() && estado === 'mar' && !document.hidden; AU.mest.gain.value += ((on ? .5 : 0) - AU.mest.gain.value) * Math.min(1, dt * 3);
    const v = mg.on ? 0 : Math.abs(eu.v); AU.mot.frequency.value = 45 + v * 4 * (turbo ? 1.4 : 1); AU.mg.gain.value += (Math.min(.22, v * .02) - AU.mg.gain.value) * Math.min(1, dt * 4); AU.lp.frequency.value = pc.casa ? 180 : 420;
    AU.bolhaT -= dt; if (AU.bolhaT < 0 && on) { AU.bolhaT = .6 + Math.random() * 2.4; const n = 2 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) { const t0 = AU.ac.currentTime + i * .07, o = AU.ac.createOscillator(), g = AU.ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(400 + Math.random() * 500, t0); o.frequency.exponentialRampToValueAtTime(1200 + Math.random() * 600, t0 + .08); g.gain.setValueAtTime(.05, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + .1); o.connect(g).connect(AU.mest); o.start(t0); o.stop(t0 + .12); } } }
  function paraSom() { if (AU) { try { AU.ac.close(); } catch (e) {} AU = null; } removeEventListener('pointerdown', iniciaSom, true); removeEventListener('keydown', iniciaSom, true); }
  /* ================= construir no fundo do mar (como no Mooncraft) ================= */
  const PECAS_MAR = [['coral', '🪸', 'Coral rosa', '#ff7fa8', {}], ['laranja', '🧡', 'Coral laranja', '#ff9a4a', {}], ['areia', '🏖️', 'Areia', '#eed49b', {}], ['pedra', '🪨', 'Pedra', '#8a8fa0', {}],
    ['concha', '🐚', 'Concha', '#fff0f5', { metalness: .3, roughness: .25 }], ['alga', '🌿', 'Alga', '#3f9b4a', {}], ['cristal', '💎', 'Cristal', '#7ff5ea', { emissive: '#29d6cc', emissiveIntensity: .8, roughness: .1 }],
    ['madeira', '🪵', 'Madeira', '#8a5a2a', {}], ['ouro', '🪙', 'Ouro', '#ffcf28', { metalness: .8, roughness: .25 }], ['vidro', '🫧', 'Vidro', '#bff3ff', { transparent: true, opacity: .45, roughness: .05 }],
    ['esponja', '🧽', 'Esponja', '#ffe34f', { roughness: 1 }], ['perola', '⚪', 'Pérola', '#fbf7ff', { metalness: .2, roughness: .15, emissive: '#ffffff', emissiveIntensity: .15 }]];
  const FORMAS_MAR = [['cubo', '⬛', 'Bloco'], ['meio', '▬', 'Meio'], ['pilar', '▮', 'Pilar'], ['cupula', '◓', 'Cúpula'], ['placa', '▯', 'Parede']];
  const UB = 2, GEO_MAR = { cubo: new T.BoxGeometry(UB, UB, UB), meio: new T.BoxGeometry(UB, UB / 2, UB).translate(0, -UB / 4, 0), pilar: new T.CylinderGeometry(UB * .3, UB * .3, UB, 12), cupula: new T.SphereGeometry(UB / 2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, -UB / 2, 0), placa: new T.BoxGeometry(UB, UB, UB * .2) };
  const matMar = PECAS_MAR.map(([, , , c, o]) => M(c, o));
  const blocosG = new T.Group(); cena.add(blocosG); const BLK = new Map(); const LSB = 'mar_blocos_' + usuario;
  const cb = { on: false, peca: 0, forma: 0, giro: 0, tirar: false, desf: [] };
  const guardaBlocos = () => ls.set(LSB, [...BLK.values()].map(b => b.v));
  function poeBlocoMar(x, y, z, id, f, r, salvar = true) { const k = x + ',' + y + ',' + z; if (BLK.has(k)) return false; const i = PECAS_MAR.findIndex(p => p[0] === id); if (i < 0 || !GEO_MAR[f]) return false;
    const m = new T.Mesh(GEO_MAR[f], matMar[i]); m.position.set((x + .5) * UB, (y + .5) * UB, (z + .5) * UB); m.rotation.y = (r & 3) * Math.PI / 2; m.userData.k = k; blocosG.add(m); BLK.set(k, { m, v: [x, y, z, id, f, r & 3] }); if (salvar && !MULTI) guardaBlocos(); return true; }
  function tiraBlocoMar(k, salvar = true) { const b = BLK.get(k); if (!b) return false; blocosG.remove(b.m); BLK.delete(k); if (salvar && !MULTI) guardaBlocos(); return true; }
  const temBloco = (x, y, z) => BLK.size > 0 && BLK.has(Math.floor(x / UB) + ',' + Math.floor(y / UB) + ',' + Math.floor(z / UB));
  if (!MULTI) for (const v of ls.get(LSB, [])) poeBlocoMar(...v, false);
  else setTimeout(() => { try { rede.enviar({ t: 'marb_ini' }); } catch (e) {} }, 300);
  const rcB = new T.Raycaster(), ndcB = new T.Vector2();
  function cliqueConstroi(ex, ey) { const r = cv.getBoundingClientRect(); ndcB.set((ex - r.left) / r.width * 2 - 1, -(ey - r.top) / r.height * 2 + 1); rcB.setFromCamera(ndcB, cam); rcB.far = 45;
    const hb = rcB.intersectObjects(blocosG.children, false)[0];
    if (cb.tirar) { if (!hb) return; const k = hb.object.userData.k, v = BLK.get(k).v; if (tiraBlocoMar(k)) { cb.desf.push({ op: 'tira', v }); if (MULTI) rede.enviar({ t: 'marb_tirar', k }); tone(300, .08, 'square', .03); bolha((v[0] + .5) * UB, (v[1] + .5) * UB, (v[2] + .5) * UB, 8, .6); } return; }
    let ponto, nrm; if (hb) { ponto = hb.point; nrm = hb.face.normal.clone().transformDirection(hb.object.matrixWorld); } else { const ht = rcB.intersectObject(terreno, false)[0]; if (!ht) return; ponto = ht.point; nrm = ht.face ? ht.face.normal.clone() : new T.Vector3(0, 1, 0); }
    const p = ponto.clone().addScaledVector(nrm, UB / 2).divideScalar(UB), x = Math.floor(p.x), y = Math.floor(p.y), z = Math.floor(p.z);
    if (Math.hypot(x, z) * UB > 222 || (y + 1) * UB > SUP - 2) return; if (mg.on && Math.abs((x + .5) * UB - eu.x) < 1.3 && Math.abs((z + .5) * UB - eu.z) < 1.3 && Math.abs((y + .5) * UB - eu.y) < 1.8) return;
    const P = PECAS_MAR[cb.peca], f = FORMAS_MAR[cb.forma][0];
    if (poeBlocoMar(x, y, z, P[0], f, cb.giro)) { cb.desf.push({ op: 'poe', k: x + ',' + y + ',' + z }); if (cb.desf.length > 300) cb.desf.shift(); if (MULTI) rede.enviar({ t: 'marb_por', b: [x, y, z, P[0], f, cb.giro] }); tone(520 + cb.peca * 40, .06, 'triangle', .04); bolha((x + .5) * UB, (y + .5) * UB, (z + .5) * UB, 4, .5); } }
  function desfazBloco() { const u = cb.desf.pop(); if (!u) return; if (u.op === 'poe') { if (tiraBlocoMar(u.k) && MULTI) rede.enviar({ t: 'marb_tirar', k: u.k }); } else { const v = u.v; if (poeBlocoMar(...v) && MULTI) rede.enviar({ t: 'marb_por', b: v }); } tone(440, .06, 'triangle', .03); }
  function montaBarraCons() { const el = $('.mar-cons'); el.querySelector('.pal').innerHTML = PECAS_MAR.map((p, i) => `<button data-cp="${i}" class="${i === cb.peca && !cb.tirar ? 'on' : ''}" title="${p[2]}" style="--c:${p[3]}"><b>${p[1]}</b></button>`).join('');
    el.querySelector('[data-c="forma"]').innerHTML = `<b>${FORMAS_MAR[cb.forma][1]}</b>${FORMAS_MAR[cb.forma][2]}`; el.querySelector('[data-c="tirar"]').classList.toggle('on', cb.tirar); }
  function ligaConstroi(on) { cb.on = on; $('.mar-cons').hidden = !on; $('.mar-mira').hidden = !on; if (on) { montaBarraCons(); dica(toque ? '🧱 Toque onde quer colocar o bloco!' : '🧱 Clique onde quer colocar o bloco! (arraste para girar a câmera)', 4500); } tone(on ? 760 : 520, .08, 'triangle', .04); }
  $('.mar-cons').addEventListener('pointerdown', e => e.stopPropagation());
  $('.mar-cons').addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; b.blur();
    if (b.dataset.cp != null) { cb.peca = +b.dataset.cp; cb.tirar = false; tone(600 + cb.peca * 30, .05, 'triangle', .03); }
    else if (b.dataset.c === 'forma') cb.forma = (cb.forma + 1) % FORMAS_MAR.length; else if (b.dataset.c === 'giro') cb.giro = (cb.giro + 1) & 3;
    else if (b.dataset.c === 'tirar') cb.tirar = !cb.tirar; else if (b.dataset.c === 'desf') desfazBloco(); else if (b.dataset.c === 'sai') { ligaConstroi(false); return; } montaBarraCons(); });
  cv.addEventListener('pointerup', e => { if (!cb.on || !arr || Math.hypot(e.clientX - arr.x0, e.clientY - arr.y0) > 8) return; cliqueConstroi(e.clientX, e.clientY); });
  /* chegou a aventura atualizada por outro jogador: junta com a minha */
  const MAXK = ['m', 'e1', 'e2', 'e3', 'e4', 'anel', 'anel4', 'blocos'];
  function aplicaRemoto(s) { if (!s || typeof s !== 'object') return; const antes = JSON.stringify(S), cod = lumeCodigo(), pt = S.pet && S.pet.t;
    for (const k in s) { if (k === 'voz' || k === 'pet') continue; const x = s[k], y = S[k];
      if (MAXK.includes(k) && typeof x === 'number') S[k] = Math.max(+y || 0, x);
      else if (Array.isArray(x) && Array.isArray(y)) { const st = new Set(y.map(v => JSON.stringify(v))); for (const v of x) if (!st.has(JSON.stringify(v))) y.push(v); }
      else if (!marPend || y === undefined) S[k] = x && typeof x === 'object' ? JSON.parse(JSON.stringify(x)) : x; }
    if (JSON.stringify(S) === antes) return;
    try { if (lumeCodigo() !== cod) refazCasa(); if (meuPet && (!S.pet || S.pet.t !== pt)) { cena.remove(meuPet); meuPet = null; } if (S.pet && !meuPet) poeMeuPet(); if (S.faisca) poeFaisca();
      if (S.m >= 9 && !bau.aberto) { bau.aberto = true; bau.tampa.rotation.x = -1.9; if (bau.ovo) bau.ovo.visible = false; }
      $('[data-k="luz"]').hidden = !S.farol || estado !== 'mar'; if (estado === 'mar') { missao(); e4Missao(); } } catch (e) { console.error(e); } }
  missao(); flash(0, 1200);
  /* se já tem gente no submarino, entra direto nele lá embaixo; senão faz a descida */
  if (ctx.jaNoMar) setTimeout(() => { flash(0, 900); chega(); }, 300); else setTimeout(comeca, 400);
  return { destroi, volta, recebe, _dbg: { mg, sb, mergulha, voltaSub, ligaConstroi, cliqueConstroi, BLK, get turbo() { return turbo; }, get pet() { return meuPet; }, saiCasa, pc, ligaPetCam, casas, portaDe, lancaRede, get redeT() { return redeT; }, S, eu, tec, npc, aneis, conchas, perolas, bau, moedaPos, get estado() { return estado; }, get perto() { return perto; }, pular: () => { viagem.t0 = performance.now() - DUR * 1000; }, conversa, proxima, missao, falaCom, cena, cam, tripu, cab, get meuLugar() { return meuLugar; }, trocaLugar, abreAssentos, abrePeri, fechaPeri, peri, olhar, get vista() { return vista; }, trocaVista, lume: { lotes, cris, teo, TEO_WP, abreObra, abrePets, adota, ping, cuida, abreCuida, outros, lumeOutro, get obra() { return obra; }, R, bairroG, e3: { pecas, cristaisMina, abreMaker, minera, abreMochila, BANCA, FG, JC, MP, get makerAberto() { return makerAberto; } }, e4: { blocos, aneis4, abreConstrucao, abreAtendimento, abreVeiculo, chamaVeic, get meuVeic() { return meuVeic; } }, get casaMinha() { return casaMinha; }, get meuPet() { return meuPet; }, BR, VIZ, ber, posicionaLume } } };
}
