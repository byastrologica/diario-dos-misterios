/* Mooncraft: o gira-gira vira foguete, sobe pela atmosfera, a Terra fica pequena, voa até a Lua,
   pousa e a criança anda com a gravidade da Lua, coleta cristais e constrói o que quiser.
   Carregado pelo index.html (vaiLua). */

const G_LUA = 1.62;
const CSS = `
.lua{position:fixed;inset:0;z-index:9000;background:#000;color:#fff;font-family:inherit;touch-action:none;user-select:none;-webkit-user-select:none}
.lua canvas{display:block;width:100%;height:100%}
.lua-legenda{position:absolute;left:50%;top:14%;transform:translateX(-50%);font-size:clamp(18px,3.2vw,30px);font-weight:900;text-align:center;text-shadow:0 2px 12px #000;transition:opacity .6s;pointer-events:none;max-width:90%}
.lua-legenda small{display:block;font-size:.55em;font-weight:800;color:#fff;text-shadow:0 2px 6px #000,0 0 3px #000;margin-top:4px}
.lua-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .9s}
.lua-topo{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap;pointer-events:none}
.lua-topo>*{pointer-events:auto}
.lua-marca{display:flex;align-items:center;gap:8px;background:linear-gradient(135deg,#ff4fa3,#8a4dff 55%,#2f9bff);border:2px solid rgba(255,255,255,.7);border-radius:16px;padding:6px 12px;font-weight:900;font-size:16px;box-shadow:0 4px 16px rgba(80,30,160,.5)}
.lua-marca .lua-cri{background:rgba(255,255,255,.25);border-radius:999px;padding:2px 9px;font-size:14px}
.lua-jato{width:64px;height:9px;border-radius:9px;background:rgba(0,0,0,.35);overflow:hidden;border:1px solid rgba(255,255,255,.6)}
.lua-jato i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ff8a1f,#ffe14a);transition:width .15s}
.lua-info{background:linear-gradient(135deg,rgba(40,20,110,.9),rgba(20,70,160,.9));border:2px solid rgba(255,255,255,.45);border-radius:14px;padding:8px 12px;font-size:13.5px;line-height:1.45;max-width:360px}
.lua-info b{color:#ffe14a}
.lua-esp{flex:1}
.lua-bt{border:2px solid rgba(255,255,255,.75);background:linear-gradient(135deg,#2f9bff,#8a4dff);color:#fff;font:inherit;font-weight:900;font-size:14px;border-radius:999px;padding:8px 14px;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.3)}
.lua-bt.amarelo{background:linear-gradient(135deg,#ffb21f,#ff5f8a);}
.lua-mira{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;pointer-events:none}
.lua-mira::before,.lua-mira::after{content:'';position:absolute;background:#fff;box-shadow:0 0 3px #000}
.lua-mira::before{left:10px;top:2px;width:2px;height:18px}
@media (pointer:fine){.lua:not(.travado) .lua-mira:not(.arma){display:none}}
.lua-mira.arma{width:34px;height:34px;margin:-17px 0 0 -17px;border:3px solid #7fe9ff;border-radius:50%;box-shadow:0 0 8px #7fe9ff}.lua-mira.arma::before,.lua-mira.arma::after{display:none}
.lua-av{position:absolute;left:12px;top:64px;display:flex;flex-direction:column;gap:6px;pointer-events:none;z-index:3;font:600 14px system-ui,sans-serif;color:#fff;text-shadow:0 1px 3px #000}
.lua-vidas{font-size:22px;letter-spacing:2px}.lua-ataque{background:rgba(20,10,40,.6);padding:4px 10px;border-radius:12px;align-self:flex-start}
.lua-chefe{background:rgba(40,10,60,.75);padding:6px 10px;border-radius:12px;width:220px}.lua-chefe div{height:10px;background:#3a2050;border-radius:6px;overflow:hidden;margin-top:4px}.lua-chefe i{display:block;height:100%;background:linear-gradient(90deg,#ff4fb8,#b06bff);transition:width .2s}
.lua-missao{background:rgba(60,30,0,.7);border:2px solid #ffe14a;padding:6px 10px;border-radius:12px;display:flex;flex-direction:column;gap:3px;max-width:260px}
.lua-bussola{display:flex;align-items:center;gap:6px}.lua-bussola i{display:inline-block;font-style:normal;font-size:22px;color:#ffe14a;transition:transform .15s}
.lua-dano{position:fixed;inset:0;pointer-events:none;background:radial-gradient(transparent 40%,rgba(255,0,40,.6));opacity:0}.lua-dano.on{animation:luaDano .6s}@keyframes luaDano{0%{opacity:1}100%{opacity:0}}
.lua-ctl .lua-bolha{background:#2ab7e0!important;font-size:26px}.lua-mira::after{top:10px;left:2px;height:2px;width:18px}
.lua-barra{position:absolute;left:0;right:0;margin:0 auto;width:max-content;bottom:12px;display:flex;gap:5px;background:linear-gradient(135deg,rgba(90,40,190,.93),rgba(30,110,220,.93));border:2px solid rgba(255,255,255,.6);border-radius:20px;padding:6px;flex-wrap:wrap;justify-content:center;max-width:calc(100% - 20px);box-shadow:0 6px 24px rgba(30,10,80,.5)}
.lua-p{width:54px;height:54px;border-radius:13px;border:3px solid rgba(255,255,255,.25);background:rgba(255,255,255,.14);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;font:inherit;color:#fff;font-size:10px;font-weight:900;gap:2px;position:relative;padding:0}
.lua-p i{width:28px;height:24px;border-radius:6px;display:block;box-shadow:inset 0 -4px 0 rgba(0,0,0,.18),0 0 0 2px rgba(255,255,255,.5)}
.lua-p b{font-size:19px;line-height:1}
.lua-p.on{border-color:#ffe14a;box-shadow:0 0 14px #ffe14a;background:rgba(255,255,255,.3)}
.lua-p kbd{position:absolute;left:4px;top:1px;font-size:9px;opacity:.85;font-family:inherit}
.lua-p[disabled]{opacity:.55;cursor:default}
.lua-sep{width:2px;border-radius:2px;background:rgba(255,255,255,.35);margin:0 2px}
.lua-painel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,94vw);max-height:80vh;overflow:auto;background:linear-gradient(160deg,#5b2ad1,#2276e6);border:3px solid #fff;border-radius:22px;padding:14px 16px;box-shadow:0 12px 40px rgba(0,0,0,.5)}
.lua-painel h3{margin:2px 0 8px;font-size:18px;font-weight:900}
.lua-painel p{margin:0 0 10px;font-size:13px;opacity:.95}
.lua-grade{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}
.lua-grade .lua-p{width:64px;height:64px}
.lua-ctl{position:absolute;right:12px;bottom:96px;display:none;gap:8px;flex-direction:column;align-items:flex-end}
.lua-ctl div{display:flex;gap:8px}
.lua-ctl button{width:58px;height:58px;border-radius:18px;border:2px solid rgba(255,255,255,.7);background:linear-gradient(135deg,rgba(255,95,138,.85),rgba(138,77,255,.85));color:#fff;font-size:22px;font-weight:900;touch-action:none}
.lua-joy{position:absolute;left:18px;bottom:100px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.14);border:3px solid rgba(255,255,255,.55);display:none;touch-action:none}
.lua-joy i{position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:linear-gradient(135deg,#ffe14a,#ff8a1f)}
@media (pointer:coarse){.lua-ctl{display:flex}.lua-joy{display:block}.lua-p{width:44px;height:44px}.lua-p kbd{display:none}.lua-p i{width:22px;height:18px}}
.lua-dica{position:absolute;left:50%;top:70px;transform:translateX(-50%);background:linear-gradient(135deg,#ff4fa3,#8a4dff);border:2px solid #fff;border-radius:14px;padding:7px 14px;font-size:14px;font-weight:800;pointer-events:none;transition:opacity .5s;text-align:center;max-width:90%}
.lua-log{position:absolute;left:12px;bottom:96px;display:flex;flex-direction:column;gap:4px;pointer-events:none;max-width:min(420px,70vw)}
.lua-log div{background:rgba(30,15,90,.85);border-left:4px solid #ffe14a;border-radius:8px;padding:5px 10px;font-size:13.5px;font-weight:700;transition:opacity .6s}
.lua-cmd{position:absolute;left:12px;bottom:96px;width:min(420px,80vw)}
.lua-cmd input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;font-weight:700;padding:10px 14px;border-radius:14px;border:3px solid #ffe14a;background:rgba(20,10,60,.92);color:#fff;outline:none}
@media (pointer:coarse) and (max-height:520px){
 .lua-topo{top:max(6px,env(safe-area-inset-top));left:max(8px,env(safe-area-inset-left));right:max(8px,env(safe-area-inset-right));gap:6px}
 .lua-marca{font-size:13px;padding:4px 9px;gap:6px}.lua-marca .lua-cri{font-size:12px;padding:1px 7px}.lua-jato{width:44px}
 .lua-bt{font-size:16px;padding:7px 12px;min-height:42px}.lua-btx{display:none}
 .lua-info{max-height:calc(100svh - 70px);overflow:auto;font-size:13px}
 .lua-av{top:56px;left:max(8px,env(safe-area-inset-left));font-size:12px;gap:4px}.lua-vidas{font-size:17px}
 .lua-missao{max-width:210px;font-size:12px;padding:4px 8px}.lua-chefe{width:170px}
 .lua-dica{top:56px;font-size:12px;padding:5px 10px;max-width:46vw}
 .lua-legenda{top:20%;font-size:20px}
 .lua-joy{left:max(12px,env(safe-area-inset-left));bottom:max(10px,env(safe-area-inset-bottom));width:116px;height:116px}
 .lua-ctl{right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));gap:6px}
 .lua-ctl div{gap:6px}.lua-ctl button{width:52px;height:52px;font-size:20px;border-radius:16px}
 .lua-barra{bottom:max(8px,env(safe-area-inset-bottom));flex-wrap:nowrap;overflow-x:auto;max-width:calc(100% - 330px);justify-content:flex-start;padding:4px;gap:4px;border-radius:16px;scrollbar-width:none}
 .lua-barra::-webkit-scrollbar{display:none}.lua-barra .lua-p{flex:none}.lua-sep{flex:none}
 .lua-log{bottom:136px;left:max(8px,env(safe-area-inset-left));max-width:40vw}.lua-log div{font-size:12px;padding:3px 8px}
 .lua-painel{max-height:calc(100svh - 20px);padding:10px 12px}
}
`;

/* ---------- texturas desenhadas na hora ---------- */
function ruido(seed) {
  const p = new Uint8Array(512); let s = seed; for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 256; i++) p[i + 256] = p[i];
  const g = (h, x, y) => ((h & 1) ? x : -x) + ((h & 2) ? y : -y);
  const f = t => t * t * t * (t * (t * 6 - 15) + 10);
  const n2 = (x, y) => { const X = Math.floor(x) & 255, Y = Math.floor(y) & 255; x -= Math.floor(x); y -= Math.floor(y); const u = f(x), v = f(y), a = p[X] + Y, b = p[X + 1] + Y;
    const l = (a1, b1, t) => a1 + t * (b1 - a1); return l(l(g(p[a], x, y), g(p[b], x - 1, y), u), l(g(p[a + 1], x, y - 1), g(p[b + 1], x - 1, y - 1), u), v); };
  return (x, y, o = 5) => { let t = 0, a = 1, fr = 1, s2 = 0; for (let i = 0; i < o; i++) { t += a * n2(x * fr, y * fr); s2 += a; a *= .5; fr *= 2; } return t / s2; };
}
const rng = seed => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const canvasTex = (T, c) => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
function texTerra(T) {
  const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), N = ruido(7), img = x.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const lat = (j / H - .5) * Math.PI, lon = i / W * Math.PI * 2, cx = Math.cos(lat) * Math.cos(lon), cz = Math.cos(lat) * Math.sin(lon), cy = Math.sin(lat);
    const v = N(cx * 1.6 + 5, cz * 1.6 + cy * 1.3 + 9, 6) + .04, gelo = Math.abs(cy) > .86 + N(cx * 3, cz * 3) * .08; const k = (j * W + i) * 4; let r, g, b;
    if (gelo) { r = 245; g = 250; b = 255; }
    else if (v > .02) { const d = N(cx * 6, cz * 6 + cy * 4, 4), seco = Math.abs(cy) < .4 && d > .1; r = seco ? 236 : 70 + d * 90; g = seco ? 196 : 190 + d * 50; b = seco ? 120 : 70; }
    else { const fundo = Math.min(1, -v * 4); r = 20 - fundo * 10; g = 130 - fundo * 50; b = 240 - fundo * 30; }
    img.data[k] = r; img.data[k + 1] = g; img.data[k + 2] = b; img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0); return canvasTex(T, c);
}
function texNuvens(T) {
  const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), N = ruido(31), img = x.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const lat = (j / H - .5) * Math.PI, lon = i / W * Math.PI * 2, cx = Math.cos(lat) * Math.cos(lon), cz = Math.cos(lat) * Math.sin(lon), cy = Math.sin(lat);
    const v = N(cx * 3 + 2, cz * 3 + cy * 4, 5); const a = Math.max(0, Math.min(1, (v - .05) * 3.2)); const k = (j * W + i) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = 255; img.data[k + 3] = a * 235;
  }
  x.putImageData(img, 0, 0); return canvasTex(T, c);
}
function texLua(T, tam = 1024) {
  const c = document.createElement('canvas'); c.width = tam; c.height = tam / 2; const x = c.getContext('2d'), N = ruido(91), img = x.createImageData(c.width, c.height);
  for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) {
    const lat = (j / c.height - .5) * Math.PI, lon = i / c.width * Math.PI * 2, cx = Math.cos(lat) * Math.cos(lon), cz = Math.cos(lat) * Math.sin(lon), cy = Math.sin(lat);
    const mar = N(cx * 1.4 + 3, cz * 1.4 + cy, 4) > .08, d = N(cx * 9, cz * 9 + cy * 7, 4); const v = (mar ? 150 : 210) + d * 45; const k = (j * c.width + i) * 4;
    img.data[k] = v; img.data[k + 1] = v * .97; img.data[k + 2] = v * 1.02; img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const r = rng(5);
  for (let k = 0; k < 220; k++) { const cx = r() * c.width, cy = r() * c.height, R = 2 + Math.pow(r(), 3) * 26; const g = x.createRadialGradient(cx - R * .2, cy - R * .2, R * .2, cx, cy, R);
    g.addColorStop(0, 'rgba(90,85,110,.45)'); g.addColorStop(.75, 'rgba(120,115,140,.2)'); g.addColorStop(.9, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill(); }
  return canvasTex(T, c);
}
function texChao(T) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), N = ruido(13), img = x.createImageData(512, 512);
  for (let j = 0; j < 512; j++) for (let i = 0; i < 512; i++) { const u = i / 512 * 8, v = j / 512 * 8;
    /* ruído que se repete sem emenda */
    const a = N(u, v, 5), b = N(u - 8, v, 5), cc = N(u, v - 8, 5), d = N(u - 8, v - 8, 5), fx = i / 512, fy = j / 512;
    const n = a * (1 - fx) * (1 - fy) + b * fx * (1 - fy) + cc * (1 - fx) * fy + d * fx * fy; const g = Math.min(255, 212 + n * 70 + (Math.random() - .5) * 16); const k = (j * 512 + i) * 4;
    img.data[k] = g; img.data[k + 1] = g; img.data[k + 2] = g; img.data[k + 3] = 255; }
  x.putImageData(img, 0, 0);
  const t = canvasTex(T, c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(40, 40); return t;
}
/* céu colorido com nebulosas (equiretangular) */
function texCeu(T, { seed = 1, noite = false, todo = false } = {}) {
  const W = 2048, H = 1024, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), r = rng(seed);
  const g = x.createLinearGradient(0, 0, 0, H);
  if (todo) { g.addColorStop(0, '#07052a'); g.addColorStop(.5, '#120a48'); g.addColorStop(1, '#07052a'); }
  else if (noite) { g.addColorStop(0, '#05031c'); g.addColorStop(.44, '#140c4a'); g.addColorStop(.5, '#3a1f78'); g.addColorStop(1, '#05031c'); }
  else { g.addColorStop(0, '#120c4c'); g.addColorStop(.3, '#2b1d86'); g.addColorStop(.44, '#5a35b8'); g.addColorStop(.5, '#ff8fc8'); g.addColorStop(.52, '#5a35b8'); g.addColorStop(1, '#120c4c'); }
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'lighter';
  const neb = ['255,80,190', '60,220,255', '150,90,255', '255,170,80', '90,255,190'];
  for (let i = 0; i < 70; i++) { const cx = r() * W, cy = todo ? r() * H : H * (.06 + r() * .4), R = 60 + r() * 260, a = (noite ? .08 : .14) * (.5 + r());
    const gr = x.createRadialGradient(cx, cy, 0, cx, cy, R); gr.addColorStop(0, `rgba(${neb[i % neb.length]},${a})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(cx - R, cy - R, R * 2, R * 2); }
  for (let i = 0; i < 2600; i++) { const cx = r() * W, cy = todo ? r() * H : r() * H * .5, s = r() < .06 ? 2.2 : 1.1, q = r();
    x.fillStyle = q < .12 ? 'rgba(255,200,240,.95)' : q < .24 ? 'rgba(180,230,255,.95)' : `rgba(255,255,255,${.5 + r() * .5})`; x.fillRect(cx, cy, s, s); }
  const t = canvasTex(T, c); t.mapping = T.EquirectangularReflectionMapping; return t;
}
function texBrilho(T) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return canvasTex(T, c); }
/* texturas das peças especiais */
function texPeca(T, tipo) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  if (tipo === 'solar') { x.fillStyle = '#1f3fd0'; x.fillRect(0, 0, 64, 64); x.strokeStyle = '#9fd0ff'; x.lineWidth = 2; for (let i = 0; i <= 64; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 64); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(64, i); x.stroke(); } }
  if (tipo === 'arco') ['#ff3b4e', '#ff8a1f', '#ffd21f', '#4cd964', '#2f9bff', '#8a4dff'].forEach((cor, i) => { x.fillStyle = cor; x.fillRect(0, i * 64 / 6, 64, 64 / 6 + 1); });
  if (tipo === 'listras') { x.fillStyle = '#ffffff'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#ff5a1f'; for (let i = -64; i < 128; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 11, 0); x.lineTo(i + 75, 64); x.lineTo(i + 64, 64); x.fill(); } }
  if (tipo === 'xadrez') for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#ffd21f' : '#8a4dff'; x.fillRect(i * 16, j * 16, 16, 16); }
  if (tipo === 'bolinhas') { x.fillStyle = '#ff5fb8'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#ffffff'; for (const [a, b] of [[16, 16], [48, 16], [32, 32], [16, 48], [48, 48], [0, 32], [64, 32], [32, 0], [32, 64]]) { x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); } }
  const t = canvasTex(T, c); t.magFilter = T.NearestFilter; return t;
}

/* ---------- peças de construção ---------- */
const PECAS = [
  { id: 'vermelho', n: 'Vermelho', cor: '#ff3b4e' },
  { id: 'laranja', n: 'Laranja', cor: '#ff8a1f' },
  { id: 'amarelo', n: 'Amarelo', cor: '#ffd21f' },
  { id: 'lima', n: 'Limão', cor: '#a4ec2a' },
  { id: 'verde', n: 'Verde', cor: '#1fd06e' },
  { id: 'ciano', n: 'Turquesa', cor: '#18d6dd' },
  { id: 'azul', n: 'Azul', cor: '#2f7bff' },
  { id: 'roxo', n: 'Roxo', cor: '#8a4dff' },
  { id: 'rosa', n: 'Rosa', cor: '#ff5fb8' },
  { id: 'branco', n: 'Branco', cor: '#ffffff' },
  { id: 'metal', n: 'Metal', cor: '#dbe4ee', o: { metalness: .45, roughness: .28 } },
  { id: 'vidro', n: 'Vidro', cor: '#9beaff', o: { transparent: true, opacity: .42, roughness: .05 } },
  { id: 'luz', n: 'Luz', cor: '#fff3b0', o: { emissive: '#ffd84a', emissiveIntensity: 1.5 }, luz: '#ffd84a' },
  { id: 'solar', n: 'Painel solar', cor: '#ffffff', tex: 'solar', o: { metalness: .35, roughness: .3 } },
  { id: 'rocha', n: 'Rocha lunar', cor: '#d8d0c6', o: { roughness: 1 } },
  { id: 'listras', n: 'Foguete', cor: '#ffffff', tex: 'listras' },
  { id: 'xadrez', n: 'Xadrez', cor: '#ffffff', tex: 'xadrez', custo: 3 },
  { id: 'bolinhas', n: 'Bolinhas', cor: '#ffffff', tex: 'bolinhas', custo: 6 },
  { id: 'neon', n: 'Neon', cor: '#ff6fe0', o: { emissive: '#ff2fd0', emissiveIntensity: 1.2 }, luz: '#ff4fd8', custo: 10 },
  { id: 'cristal', n: 'Cristal', cor: '#7ff5ff', o: { emissive: '#21c8ff', emissiveIntensity: .9, transparent: true, opacity: .85, roughness: .1 }, luz: '#3fd9ff', custo: 15 },
  { id: 'arcoiris', n: 'Arco-íris', cor: '#ffffff', tex: 'arco', custo: 20 },
  { id: 'ouro', n: 'Ouro', cor: '#ffcc33', o: { metalness: .85, roughness: .22, emissive: '#5a3a00', emissiveIntensity: .3 }, custo: 30 }
];
/* ---------- móveis modernos para montar a casa na Lua (cada um ocupa um quadradinho; alguns passam um pouco para o lado) ---------- */
const MOVEIS = [
  { id: 'porta', n: 'Porta', ic: '🚪', alt: -1 }, { id: 'janela', n: 'Janela', ic: '🪟', alt: 1 }, { id: 'cama', n: 'Cama', ic: '🛏️', alt: .5 },
  { id: 'sofa', n: 'Sofá', ic: '🛋️', alt: .45 }, { id: 'tv', n: 'TV', ic: '📺', alt: 1 }, { id: 'rack', n: 'Rack', ic: '🗄️', alt: .48 },
  { id: 'computador', n: 'Computador', ic: '💻', alt: .76 }, { id: 'videogame', n: 'Videogame', ic: '🎮', alt: .4 }, { id: 'estante', n: 'Estante de livros', ic: '📚', alt: 1 },
  { id: 'sanitario', n: 'Vaso sanitário', ic: '🚽', alt: .45 }, { id: 'pia', n: 'Pia', ic: '🚰', alt: .86 }, { id: 'chuveiro', n: 'Chuveiro', ic: '🚿', alt: -1 }
];
function criaMovel(T, id) {
  const g = new T.Group(), M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .55, ...o });
  const box = (w, h, d, m, x, y, z, p = g) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y - .49, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  const cil = (r1, r2, h, m, x, y, z, p = g, s = 16) => { const o = new T.Mesh(new T.CylinderGeometry(r1, r2, h, s), m); o.position.set(x, y - .49, z); o.castShadow = true; p.add(o); return o; };
  const tela = (w, h, f) => { const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256 * h / w); const x = c.getContext('2d'); f(x, c.width, c.height); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return new T.MeshBasicMaterial({ map: t, toneMapped: false }); };
  const madeira = M('#a8743f'), escuro = M('#2a2730', { roughness: .3 }), branco = M('#f6f6f8', { roughness: .25 }), cromado = M('#d8dde6', { metalness: .85, roughness: .2 });
  switch (id) {
    case 'porta': {
      for (const sx of [-.46, .46]) box(.08, 1.96, .14, madeira, sx, .98, 0); box(1, .1, .14, madeira, 0, 1.93, 0);
      const fol = new T.Group(); fol.position.set(-.42, -.49, 0); g.add(fol); g.userData.folha = fol;
      const f = new T.Mesh(new T.BoxGeometry(.84, 1.84, .06), M('#e8eef7', { roughness: .4 })); f.position.set(.42, .94, 0); f.castShadow = true; fol.add(f);
      for (const y of [.55, 1.35]) { const q = new T.Mesh(new T.BoxGeometry(.6, .5, .07), M('#cfd8e6')); q.position.set(.42, y, 0); fol.add(q); }
      const k = new T.Mesh(new T.SphereGeometry(.045, 10, 8), M('#ffcc33', { metalness: .8, roughness: .2 })); k.position.set(.74, .95, .06); fol.add(k); break; }
    case 'janela': {
      box(.98, .08, .16, branco, 0, .04, 0); box(.98, .08, .16, branco, 0, .94, 0); for (const sx of [-.45, .45]) box(.08, .98, .16, branco, sx, .49, 0);
      box(.04, .86, .1, branco, 0, .49, 0); box(.86, .04, .1, branco, 0, .49, 0);
      box(.86, .86, .03, M('#aee8ff', { transparent: true, opacity: .35, roughness: .05, metalness: .2 }), 0, .49, 0); break; }
    case 'cama': {
      box(.94, .22, 1.9, madeira, 0, .14, .46); box(.88, .16, 1.82, branco, 0, .33, .46); box(.94, .7, .08, madeira, 0, .4, -.47);
      box(.6, .1, .3, M('#ffffff'), 0, .44, -.25); box(.9, .06, 1.1, M('#4f7bff'), 0, .43, .8); box(.9, .2, .04, M('#4f7bff'), 0, .32, 1.36); break; }
    case 'sofa': {
      const tec = M('#ff6f91', { roughness: .9 }); box(1.9, .28, .8, tec, .46, .26, 0); box(1.9, .55, .2, tec, .46, .55, -.32);
      for (const sx of [-.42, 1.34]) box(.18, .45, .8, tec, sx, .4, 0); for (const sx of [.05, .87]) box(.78, .1, .58, M('#ff9bb3', { roughness: .9 }), sx, .44, .06);
      for (const [sx, sz] of [[-.45, -.33], [1.37, -.33], [-.45, .33], [1.37, .33]]) box(.06, .12, .06, escuro, sx, .06, sz); break; }
    case 'tv': {
      box(.5, .04, .25, escuro, 0, .02, 0); box(.06, .3, .06, escuro, 0, .17, 0); box(1.4, .82, .06, escuro, 0, .72, 0);
      const t = new T.Mesh(new T.PlaneGeometry(1.32, .74), tela(1.32, .74, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2fd0ff'); gr.addColorStop(1, '#a35cff'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
        x.fillStyle = '#ffe14a'; x.beginPath(); x.arc(w * .3, h * .45, h * .22, 0, 7); x.fill(); x.fillStyle = '#7dff5a'; x.fillRect(0, h * .75, w, h * .25); x.fillStyle = '#fff'; x.font = `bold ${h * .16}px sans-serif`; x.fillText('▶ Bastiland TV', w * .5, h * .3); }));
      t.position.set(0, .72 - .49, .035); g.add(t); break; }
    case 'rack': {
      box(.96, .44, .42, madeira, 0, .24, 0); for (const sx of [-.24, .24]) box(.44, .34, .02, M('#c08a50'), sx, .24, .21); for (const sx of [-.04, .04]) box(.02, .1, .03, escuro, sx, .24, .23);
      for (const sx of [-.4, .4]) box(.05, .04, .05, escuro, sx, .02, .15); break; }
    case 'computador': {
      box(.96, .04, .55, branco, 0, .74, 0); for (const sx of [-.44, .44]) box(.04, .72, .5, branco, sx, .36, 0);
      box(.52, .32, .03, escuro, 0, 1.0, -.12); box(.06, .14, .06, escuro, 0, .82, -.12);
      const t = new T.Mesh(new T.PlaneGeometry(.48, .28), tela(.48, .28, (x, w, h) => { x.fillStyle = '#0e1630'; x.fillRect(0, 0, w, h); const c = ['#ff4fd8', '#3fe0ff', '#ffe14a', '#7dff5a']; for (let i = 0; i < 9; i++) { x.fillStyle = c[i % 4]; x.fillRect(16 + (i % 3) * 78, 14 + Math.floor(i / 3) * 42, 62, 32); } }));
      t.position.set(0, 1.0 - .49, -.104); g.add(t); box(.4, .02, .14, escuro, 0, .77, .12); box(.06, .02, .09, escuro, .3, .77, .12);
      box(.2, .44, .42, escuro, .3, .27, 0); box(.02, .38, .02, M('#3fe0ff', { emissive: '#3fe0ff', emissiveIntensity: 1.5 }), .19, .27, .21); break; }
    case 'videogame': {
      box(.96, .3, .42, escuro, 0, .16, 0);
      const ps = new T.Group(); ps.position.set(-.2, -.49 + .31, 0); g.add(ps);
      const lado = new T.Mesh(new T.BoxGeometry(.06, .4, .3), branco); lado.position.set(-.04, .2, 0); ps.add(lado); const lado2 = lado.clone(); lado2.position.x = .04; ps.add(lado2);
      const meio = new T.Mesh(new T.BoxGeometry(.04, .36, .26), escuro); meio.position.set(0, .19, 0); ps.add(meio);
      const luz = new T.Mesh(new T.BoxGeometry(.045, .3, .01), M('#5aa8ff', { emissive: '#5aa8ff', emissiveIntensity: 1.6 })); luz.position.set(0, .2, .15); ps.add(luz);
      const ct = new T.Group(); ct.position.set(.22, -.49 + .32, .04); ct.rotation.y = -.4; g.add(ct);
      const c0 = new T.Mesh(new T.BoxGeometry(.2, .04, .1), branco); ct.add(c0); for (const sx of [-.08, .08]) { const h = new T.Mesh(new T.SphereGeometry(.045, 10, 8), branco); h.position.set(sx, 0, .04); ct.add(h); }
      const tp = new T.Mesh(new T.BoxGeometry(.08, .012, .05), escuro); tp.position.y = .025; ct.add(tp); break; }
    case 'estante': {
      const lado = M('#7a5232'); for (const sx of [-.46, .46]) box(.05, 1.94, .36, lado, sx, .97, 0); box(.96, 1.94, .02, lado, 0, .97, -.17);
      const cores = ['#ff3b4e', '#ffd21f', '#2f7bff', '#1fd06e', '#8a4dff', '#ff8a1f', '#18d6dd', '#ff5fb8'];
      for (let k = 0; k < 5; k++) { const y = .04 + k * .47; box(.92, .04, .34, lado, 0, y, 0); if (k < 4) { let x = -.42; let i = k * 3; while (x < .38) { const w = .05 + ((i * 7) % 5) * .012, h = .28 + ((i * 3) % 4) * .03; box(w, h, .26, M(cores[i % cores.length]), x + w / 2, y + .02 + h / 2, .02); x += w + .01; i++; } } } break; }
    case 'sanitario': {
      box(.32, .3, .38, branco, 0, .15, .04); const t = cil(.2, .16, .12, branco, 0, .36, .1); t.scale.z = 1.25;
      const ass = cil(.21, .21, .03, M('#e8e8ee'), 0, .43, .1); ass.scale.z = 1.25; box(.42, .34, .16, branco, 0, .62, -.28); box(.44, .04, .18, branco, 0, .8, -.28);
      cil(.025, .025, .03, cromado, .14, .83, -.28); break; }
    case 'pia': {
      box(.8, .8, .5, M('#f0e6d8'), 0, .4, 0); box(.84, .06, .54, M('#d8dde6', { roughness: .3 }), 0, .83, 0);
      const cuba = cil(.22, .17, .1, branco, 0, .9, .02); cuba.scale.z = .8; const fundo = cil(.18, .18, .02, M('#9fb8c8'), 0, .945, .02);
      cil(.025, .025, .25, cromado, 0, 1.0, -.2); const bico = box(.03, .03, .15, cromado, 0, 1.12, -.13); for (const sx of [-.2, .2]) box(.16, .02, .02, cromado, sx, .03 + .4, .26);
      box(.5, .6, .02, M('#bfe9ff', { metalness: .6, roughness: .05 }), 0, 1.6, -.24); break; }
    case 'chuveiro': {
      box(.96, .06, .96, M('#e8f2f8'), 0, .03, 0); box(.02, 1.9, .96, M('#aee8ff', { transparent: true, opacity: .3, roughness: .05 }), .47, .98, 0);
      box(.96, 1.9, .02, M('#9fd0ea', { roughness: .3 }), 0, .98, -.47); cil(.02, .02, 1.6, cromado, .3, 1.0, -.44);
      box(.02, .02, .3, cromado, .3, 1.8, -.3); const ch = cil(.12, .08, .04, cromado, .3, 1.78, -.16); ch.rotation.x = .3; break; }
  }
  return g;
}

for (const m of MOVEIS) PECAS.push({ id: m.id, n: m.n, cor: '#ffffff', ic: m.ic, movel: true, alt: m.alt });
const IDX = Object.fromEntries(PECAS.map((p, i) => [p.id, i]));
const FORMAS = [['cubo', '⬛', 'Bloco'], ['meio', '▬', 'Meio'], ['rampa', '◢', 'Rampa'], ['escada', '▟', 'Escada'], ['pilar', '▮', 'Pilar'], ['cupula', '◓', 'Cúpula'], ['placa', '▯', 'Parede']];
const HOT_PADRAO = ['vermelho', 'laranja', 'amarelo', 'verde', 'azul', 'roxo', 'rosa', 'branco', 'luz'];
const N_CRISTAIS = 1000;

export function abrirLua(ctx) {
  const { T, tone = () => {}, ehToque = false, onSair, usuario = 'eu' } = ctx;
  const rede = ctx.rede || null, INT = ctx.int || null; /* rede: falar com o servidor do salão; INT: balões, chamar atenção e câmera */
  document.body.classList.add('lua-on');
  if (!document.getElementById('luacss')) { const st = document.createElement('style'); st.id = 'luacss'; st.textContent = CSS; document.head.append(st); }
  const raiz = document.createElement('div'); raiz.className = 'lua'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Mooncraft: viagem à Lua');
  raiz.innerHTML = `<div class="lua-legenda"></div><div class="lua-mira" hidden></div><div class="lua-dica" hidden></div>
   <div class="lua-topo" hidden><div class="lua-marca">🌙 Mooncraft <span class="lua-cri">💎 0</span><span class="lua-cri lua-gente" hidden></span><span class="lua-jato" title="Mochila a jato"><i></i></span></div>
     <button class="lua-bt amarelo" data-l="ajuda">❓</button><span class="lua-esp"></span><button class="lua-bt" data-l="vista" aria-label="Câmera">👁<span class="lua-btx"> Câmera</span></button><button class="lua-bt" data-l="voltar" aria-label="Voltar para a Terra">🌍<span class="lua-btx"> Voltar para a Terra</span></button>
     <div class="lua-info" hidden style="flex-basis:100%;max-width:400px"></div></div>
   <div class="lua-barra" hidden></div><div class="lua-painel" hidden></div><div class="lua-joy" hidden><i></i></div><div class="lua-log"></div>
   <form class="lua-cmd" hidden><input autocomplete="off" spellcheck="false" placeholder="Comando… (/ajuda)"></form>
   <div class="lua-ctl" hidden><div><button data-k="desfaz" aria-label="Desfazer">↶</button><button data-k="pulo" aria-label="Pular / mochila a jato">⤒</button></div><div><button data-k="desce" aria-label="Descer" hidden>⤓</button><button data-k="tirar" aria-label="Tirar peça">✖</button><button data-k="por" aria-label="Colocar peça">＋</button></div><div><button data-k="bolha" aria-label="Soltar bolha" class="lua-bolha">🫧</button></div></div>
   <div class="lua-flash" style="opacity:1"></div>`;
  document.body.append(raiz);
  const $ = s => raiz.querySelector(s);
  const R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  const prQ = globalThis.prAuto ? globalThis.prAuto(R, 1.75) : (R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)), () => {}); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
  R.shadowMap.enabled = true; R.shadowMap.type = matchMedia('(pointer:coarse)').matches ? T.PCFShadowMap : T.PCFSoftShadowMap;
  raiz.prepend(R.domElement); const cv = R.domElement;
  const cam = new T.PerspectiveCamera(62, 1, .05, 30000);
  const tam = () => { const w = raiz.clientWidth, h = raiz.clientHeight; R.setSize(w, h, false); cam.aspect = w / Math.max(1, h); cam.updateProjectionMatrix(); };
  addEventListener('resize', tam); tam();
  const legenda = (t, sub) => { const el = $('.lua-legenda'); el.style.opacity = t ? 1 : 0; if (t) el.innerHTML = t + (sub ? `<small>${sub}</small>` : ''); };
  const flash = (v, ms) => { const el = $('.lua-flash'); el.style.transition = `opacity ${ms || 900}ms`; el.style.opacity = v; };
  const log = txt => { const el = document.createElement('div'); el.textContent = txt; const L = $('.lua-log'); L.append(el); while (L.children.length > 4) L.firstChild.remove();
    setTimeout(() => { el.style.opacity = 0; }, 4200); setTimeout(() => el.remove(), 4900); };
  const ls = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const brilho = texBrilho(T);

  /* ================= cena do espaço ================= */
  const espaco = new T.Scene(); espaco.background = texCeu(T, { seed: 11, todo: true });
  const estrelas = (n, raio, tam = 1.6) => { const g = new T.BufferGeometry(), p = new Float32Array(n * 3), cor = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const u = Math.random() * 2 - 1, a = Math.random() * 7, r2 = Math.sqrt(1 - u * u); p[i * 3] = r2 * Math.cos(a) * raio; p[i * 3 + 1] = u * raio; p[i * 3 + 2] = r2 * Math.sin(a) * raio;
      const b = .7 + Math.random() * .3, q = Math.random(); cor[i * 3] = b * (q < .2 ? 1 : .85); cor[i * 3 + 1] = b * (q > .4 && q < .6 ? 1 : .85); cor[i * 3 + 2] = b * (q > .75 ? 1 : .9); }
    g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('color', new T.BufferAttribute(cor, 3));
    return new T.Points(g, new T.PointsMaterial({ size: tam, sizeAttenuation: false, vertexColors: true, depthWrite: false })); };
  espaco.add(estrelas(5000, 20000));
  const solE = new T.DirectionalLight('#fff6e8', 3.4); solE.position.set(-1, .35, .6).multiplyScalar(100); espaco.add(solE); espaco.add(new T.AmbientLight('#5a6aa8', .6));
  const RT = 64, terra = new T.Mesh(new T.SphereGeometry(RT, 96, 64), new T.MeshStandardMaterial({ map: texTerra(T), roughness: .8 }));
  espaco.add(terra);
  const nuvens = new T.Mesh(new T.SphereGeometry(RT * 1.012, 96, 64), new T.MeshStandardMaterial({ map: texNuvens(T), transparent: true, depthWrite: false, roughness: 1 })); espaco.add(nuvens);
  const atmo = new T.Mesh(new T.SphereGeometry(RT * 1.06, 64, 48), new T.ShaderMaterial({ transparent: true, side: T.BackSide, blending: T.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 vN;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec3 vN;varying vec3 vP;void main(){float f=pow(1.-abs(dot(normalize(-vP),vN)),2.);gl_FragColor=vec4(.35,.75,1.,1.)*f*2.;}' }));
  espaco.add(atmo);
  const RL = RT * .273, DL = RT * 30, luaE = new T.Mesh(new T.SphereGeometry(RL, 96, 64), new T.MeshStandardMaterial({ map: texLua(T), roughness: 1 }));
  const dirLua = new T.Vector3(.55, .32, -.77).normalize(); luaE.position.copy(dirLua).multiplyScalar(DL); espaco.add(luaE);
  /* a criança vai sentada no gira-gira (ele aparece embaixo da câmera) */
  const nave = new T.Group(); cam.add(nave);
  (() => { const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .5, ...o });
    const d = new T.Mesh(new T.CylinderGeometry(1.08, 1.08, .13, 48), M('#2ec4b6')); d.position.set(0, -1.05, -.55); nave.add(d);
    const ei = new T.Mesh(new T.CylinderGeometry(.17, .19, .65, 16), M('#ffd23a')); ei.position.set(0, -.75, -.55); nave.add(ei);
    const luzN = new T.PointLight('#fff2dd', 3, 6, 1.2); luzN.position.set(0, .6, .4); nave.add(luzN);
    for (let i = 0; i < 4; i++) { const a = new T.Group(); a.rotation.y = i * Math.PI / 2; a.position.set(0, -1.05, -.55); nave.add(a);
      const s = new T.Mesh(new T.BoxGeometry(.39, .085, .26), M('#ff3b5c')); s.position.set(.7, .2, 0); a.add(s);
      const b = new T.Mesh(new T.BoxGeometry(.45, .04, .04), M('#ffd23a', { metalness: .3 })); b.position.set(.43, .57, -.18); a.add(b); }
    const fogo = new T.Mesh(new T.ConeGeometry(.5, 1.6, 20, 1, true), new T.MeshBasicMaterial({ color: '#ffb347', transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false }));
    fogo.position.set(0, -1.95, -.55); fogo.rotation.x = Math.PI; nave.add(fogo); nave.userData.fogo = fogo; })();
  nave.scale.setScalar(.55); nave.position.set(0, -.35, -1.1);

  /* ponto de partida: o parque no Brasil, olhando para baixo */
  const parque = new T.Vector3().setFromSphericalCoords(1, Math.PI / 2 + .3, -.9);
  const viagem = { t: 0 };
  const VIAGEM = [
    [0, 'Decolagem!', 'O gira-gira virou foguete 🚀'],
    [4, 'Saindo da atmosfera…', 'O céu azul vai ficando escuro'],
    [9, 'Olha a Terra lá embaixo! 🌍', 'Ela é uma bola azul, com nuvens e continentes'],
    [16, 'Rumo à Lua 🌕', 'Ela fica a uns 384 mil km da Terra'],
    [24, 'Preparar para o pouso…', 'Segure firme!']
  ];
  const DUR = 30;
  function quadroViagem(dt) {
    /* o tempo da viagem é o do relógio: se a tela ficar em segundo plano, ao voltar a viagem já andou (todo mundo chega junto) */
    const v = viagem, ag = performance.now(); if (v.t0 == null) v.t0 = ag - v.t * 1000; v.t = (ag - v.t0) / 1000; const t = v.t;
    terra.rotation.y += dt * .01; nuvens.rotation.y += dt * .016;
    const lab = VIAGEM.filter(x => x[0] <= t).pop(); if (lab && v.lab !== lab[0]) { v.lab = lab[0]; legenda(lab[1], lab[2]); tone(660, .1, 'triangle', .04); }
    /* 0–13 s: sobe para longe da Terra; 13–30 s: vira e voa até a Lua */
    const e = (a, b, x) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
    const alt = RT * (1.03 + 2.6 * Math.pow(e(0, 13, t), 1.4));
    const subida = parque.clone().multiplyScalar(alt);
    const k2 = e(13, DUR, t), ate = luaE.position.clone().add(dirLua.clone().multiplyScalar(-RL * 1.03));
    cam.position.copy(subida.clone().lerp(ate, k2 * k2 * (3 - 2 * k2)));
    const mira = new T.Vector3(0, 0, 0).lerp(luaE.position, e(11, 17, t));
    if (t < 2.5) mira.copy(cam.position.clone().multiplyScalar(.2)); /* começo: olhando para baixo, para o parque */
    /* "para cima" da câmera: tangente ao chão (nunca na mesma direção para onde ela olha, senão a imagem gira e treme) */
    { const n = cam.position.clone().normalize(), tg = new T.Vector3(0, 1, 0).addScaledVector(n, -n.y); if (tg.lengthSq() < 1e-4) tg.set(1, 0, 0); cam.up.copy(tg.normalize().lerp(new T.Vector3(0, 1, 0), e(12, 18, t)).normalize()); }
    cam.lookAt(mira);
    nave.userData.fogo.scale.setScalar(1 + Math.sin(t * 40) * .15); nave.userData.fogo.visible = t < 22;
    nave.position.x = (Math.random() - .5) * (t < 6 ? .02 : .004); nave.position.y = -.35 + (Math.random() - .5) * (t < 6 ? .02 : .004);
    if (t > DUR - 1.2 && !v.flash) { v.flash = 1; flash(1, 1000); }
    if (t > DUR) entraLua();
  }

  /* ================= superfície da Lua ================= */
  const lua = new T.Scene();
  const ceuDia = texCeu(T, { seed: 3, todo: true }); let ceuNoite = null; lua.background = ceuDia;
  lua.add(estrelas(2500, 1800, 2));
  const sol = new T.DirectionalLight('#fff4e0', 3); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 300 }); sol.shadow.bias = -.0006; lua.add(sol, sol.target);
  const hemi = new T.HemisphereLight('#bcd3ff', '#f0c8ff', 1.25); lua.add(hemi);
  /* a Terra no céu da Lua */
  const terraCeu = new T.Mesh(new T.SphereGeometry(60, 64, 48), new T.MeshStandardMaterial({ map: terra.material.map, emissiveMap: terra.material.map, emissive: '#ffffff', emissiveIntensity: .45, roughness: .9 }));
  terraCeu.position.set(500, 700, -1300); lua.add(terraCeu);
  const nuvCeu = new T.Mesh(new T.SphereGeometry(61, 64, 48), new T.MeshStandardMaterial({ map: nuvens.material.map, transparent: true, depthWrite: false })); nuvCeu.position.copy(terraCeu.position); lua.add(nuvCeu);
  const halo = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#7fc8ff', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); halo.scale.setScalar(200); halo.position.copy(terraCeu.position); lua.add(halo);
  /* ===== a Lua é uma esfera gigante; no alto fica o planalto plano da Base Lunar (onde se constrói) ===== */
  const R_LUA = 320, PLAN = 70, CEN = new T.Vector3(0, -R_LUA, 0), EIXO_Y = new T.Vector3(0, 1, 0);
  const TH_P = Math.atan(PLAN / R_LUA), BANDA = .075;
  const NL = ruido(77);
  const N3 = (d, f, o) => (NL(d.x * f + 11, d.z * f - 7, o) + NL(d.y * f - 3, d.x * f + 5, o) + NL(d.z * f + 9, d.y * f + 2, o)) / 3;
  const sstep = k => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k);
  /* castelo do Rei Alien: a 60° da base, na direção para onde a gente olha ao pousar */
  const D_CAST = new T.Vector3(0, Math.cos(1.05), -Math.sin(1.05)).normalize();
  /* Templo da Lua (à direita de quem pousa) e Fazenda da Lua (atrás), pertinho do planalto */
  const D_TEMP = new T.Vector3(Math.sin(.4), Math.cos(.4), 0).normalize(), D_FAZ = new T.Vector3(-Math.sin(.17), Math.cos(.37), Math.sin(.33)).normalize();
  const crateras = []; { const r = rng(3); for (let i = 0; i < 160; i++) { const d = new T.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize(); const rm = 4 + Math.pow(r(), 2) * 38, a = rm / R_LUA;
      if (Math.acos(d.y) < TH_P + BANDA + a + .02 || d.angleTo(D_CAST) < .12 + a || d.angleTo(D_TEMP) < .1 + a || d.angleTo(D_FAZ) < .1 + a) continue; crateras.push({ d, a, rm, c: Math.cos(a * 1.35) }); } }
  function raioBruto(d) {
    let h = N3(d, 5, 4) * 10 + N3(d, 38, 2) * 1.1;
    for (const c of crateras) { const cs = d.dot(c.d); if (cs < c.c) continue; const q = Math.acos(Math.min(1, cs)) / c.a; h += q < 1 ? -(1 - q * q) * c.rm * .22 : 0; h += Math.exp(-Math.pow((q - 1) / .16, 2)) * c.rm * .09; }
    const ac = d.angleTo(D_CAST); if (ac < .12) { const k = sstep((ac - .08) / .04); h = 2 * (1 - k) + h * k; } /* praça plana do castelo */
    for (const [D0, r0, h0] of [[D_TEMP, .062, 1], [D_FAZ, .07, 1]]) { const a2 = d.angleTo(D0); if (a2 < r0) { const k = sstep((a2 - (r0 - .025)) / .025); h = h0 * (1 - k) + h * k; } } /* praças planas do templo e da fazenda */
    return R_LUA + h;
  }
  function raioEm(d) { const th = Math.acos(Math.min(1, d.y)); if (th >= TH_P + BANDA) return raioBruto(d); const plano = R_LUA / Math.max(.2, d.y); if (th <= TH_P) return plano; const k = sstep((th - TH_P) / BANDA); return plano * (1 - k) + raioBruto(d) * k; }
  const _d = new T.Vector3();
  const dirDe = p => _d.copy(p).sub(CEN).normalize();
  /* "para cima" em cada ponto: no planalto é o Y do mundo; fora dele, para longe do centro da Lua */
  function upEm(p, alvo = new T.Vector3()) { const d = dirDe(p), th = Math.acos(Math.min(1, d.y)), k = sstep((th - TH_P + .01) / (BANDA + .01)); return alvo.copy(EIXO_Y).lerp(d, k).normalize(); }
  const noPlanalto = p => Math.hypot(p.x, p.z) < PLAN - .5 && p.y > -3;
  function chaoPonto(d, alvo = new T.Vector3()) { return alvo.copy(d).multiplyScalar(raioEm(d)).add(CEN); }
  const hTerreno = () => 0; /* o planalto é plano em y = 0 */
  const geo = new T.SphereGeometry(1, 420, 210); geo.rotateZ(Math.PI / 2);
  { const p = geo.attributes.position, cor = new Float32Array(p.count * 3), NC = ruido(55), base = new T.Color('#fbf3e8'), tmp = new T.Color(), d = new T.Vector3(), lil = new T.Color('#b9a8e8'), plat = new T.Color('#f2ece4');
    const tintas = ['#d8c6ff', '#ffcfbd', '#bff0e2', '#fff0a8', '#c3d8ff'].map(c => new T.Color(c));
    for (let i = 0; i < p.count; i++) { d.set(p.getX(i), p.getY(i), p.getZ(i)).normalize(); const rr = raioEm(d); p.setXYZ(i, CEN.x + d.x * rr, CEN.y + d.y * rr, CEN.z + d.z * rr);
      const m = NC(d.x * 4 + 3, d.z * 4 - 5 + d.y * 3, 2), n = NC(d.x * 16 + d.y * 9, d.z * 16, 3);
      tmp.copy(base).lerp(tintas[Math.min(4, Math.max(0, Math.floor((m + .5) * 5)))], Math.max(0, Math.min(1, .4 + n * 1.6)));
      const fundo = rr - R_LUA; if (fundo < -1.5) tmp.lerp(lil, Math.min(.5, -fundo * .05));
      if (Math.acos(Math.min(1, d.y)) < TH_P) tmp.lerp(plat, .35);
      cor[i * 3] = tmp.r; cor[i * 3 + 1] = tmp.g; cor[i * 3 + 2] = tmp.b; }
    geo.setAttribute('color', new T.BufferAttribute(cor, 3)); geo.computeVertexNormals(); }
  const texC = texChao(T); texC.repeat.set(260, 130);
  const chao = new T.Mesh(geo, new T.MeshStandardMaterial({ map: texC, vertexColors: true, roughness: .95 })); chao.receiveShadow = true; lua.add(chao);
  /* põe um objeto em pé no chão da esfera, numa direção, virado para "frente" */
  const _m = new T.Matrix4(), _x = new T.Vector3(), _z = new T.Vector3();
  function orienta(obj, up, frente) { _z.copy(frente).addScaledVector(up, -frente.dot(up)).normalize().negate(); if (_z.lengthSq() < .1) _z.set(0, 0, 1); _x.crossVectors(up, _z).normalize(); _z.crossVectors(_x, up); _m.makeBasis(_x, up, _z); obj.quaternion.setFromRotationMatrix(_m); }
  function poeNoChao(obj, d, frente, alt = 0) { const up = upEm(chaoPonto(d)); obj.position.copy(chaoPonto(d)).addScaledVector(up, alt); orienta(obj, up, frente || new T.Vector3(1, 0, 0)); return obj; }
  const dirAleatoria = (r, longe = true) => { for (;;) { const d = new T.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); if (d.lengthSq() > 1) continue; d.normalize(); if (!longe || Math.acos(d.y) > TH_P + BANDA + .02) return d; } };
  /* anel de luzes na borda do planalto */
  { const Mp = new T.MeshStandardMaterial({ color: '#dbe4ee', metalness: .5, roughness: .3 }); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, x = Math.cos(a) * (PLAN - 1.5), z = Math.sin(a) * (PLAN - 1.5);
      const poste = new T.Mesh(new T.CylinderGeometry(.06, .08, 1.6, 8), Mp); poste.position.set(x, .8, z); lua.add(poste);
      const l = new T.Mesh(new T.SphereGeometry(.16, 12, 8), new T.MeshBasicMaterial({ color: ['#ff4fd8', '#3fe0ff', '#ffe14a'][i % 3] })); l.position.set(x, 1.7, z); lua.add(l); } }
  /* pedras coloridas espalhadas pela esfera */
  { const pg = new T.DodecahedronGeometry(.3, 0), pm = new T.MeshStandardMaterial({ color: '#ffffff', roughness: .9, flatShading: true }); const n = 1200, im = new T.InstancedMesh(pg, pm, n); const q = new T.Quaternion(), q2 = new T.Quaternion(), sc = new T.Vector3(), mm = new T.Matrix4(), r = rng(8);
    const tons = ['#e0d6ca', '#cbb8f2', '#f0c2b0', '#b8e2d6', '#f2e6b0', '#b8ccf5'].map(c => new T.Color(c));
    for (let i = 0; i < n; i++) { const d = dirAleatoria(r); const s = .3 + Math.pow(r(), 3) * 3.2; sc.set(s, s * (.5 + r() * .5), s); q.setFromUnitVectors(EIXO_Y, d); q2.setFromAxisAngle(EIXO_Y, r() * 6); q.multiply(q2);
      mm.compose(chaoPonto(d).addScaledVector(d, s * .05), q, sc); im.setMatrixAt(i, mm); im.setColorAt(i, tons[i % tons.length]); }
    im.castShadow = im.receiveShadow = true; lua.add(im); }
  /* o gira-gira pousado e uma bandeira */
  { const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .5, ...o }); const giraLua = new T.Group();
    const d = new T.Mesh(new T.CylinderGeometry(1.08, 1.08, .13, 48), M('#2ec4b6')); d.position.y = .3; giraLua.add(d);
    const b = new T.Mesh(new T.CylinderGeometry(.49, .61, .3, 24), M('#ff3b5c')); b.position.y = .15; giraLua.add(b);
    const ei = new T.Mesh(new T.CylinderGeometry(.17, .19, .65, 16), M('#ffd23a')); ei.position.y = .6; giraLua.add(ei);
    giraLua.traverse(o => { if (o.isMesh) o.castShadow = true; }); giraLua.position.set(2.5, 0, 1); lua.add(giraLua);
    const mastro = new T.Mesh(new T.CylinderGeometry(.03, .03, 2.4, 8), M('#eee', { metalness: .6 })); mastro.position.set(-2, 1.2, -2); lua.add(mastro);
    const bc = document.createElement('canvas'); bc.width = 256; bc.height = 160; const bx = bc.getContext('2d'); const bg = bx.createLinearGradient(0, 0, 256, 160); bg.addColorStop(0, '#ff4fa3'); bg.addColorStop(.5, '#8a4dff'); bg.addColorStop(1, '#2f9bff');
    bx.fillStyle = bg; bx.fillRect(0, 0, 256, 160); bx.font = '90px "Segoe UI Emoji",sans-serif'; bx.textAlign = 'center'; bx.textBaseline = 'middle'; bx.fillText('🔎', 128, 84);
    const band = new T.Mesh(new T.PlaneGeometry(1.1, .7), new T.MeshStandardMaterial({ map: canvasTex(T, bc), side: T.DoubleSide })); band.position.set(-1.45, 2.05, -2); lua.add(band); }

  /* ---------- diamantes para coletar: 360 espalhados pela Lua + 5 em cada base alienígena (liberam peças e compram classes na loja do bunker) ---------- */
  const LSC = 'lua_cristais_' + usuario, LSCC = 'lua_cris_col_' + usuario, LSG = 'lua_gastos_' + usuario, LSB = 'lua_bases_' + usuario;
  let nCristais = +ls.get(LSC, 0) || 0;
  /* cada diamante pego volta a brotar no mesmo lugar depois de 3 minutos: a Lua sempre tem uns 1000 diamantes */
  const LSCT = 'lua_cris_t_' + usuario, RESP = 180000; let colT = ls.get(LSCT, null); if (!colT || typeof colT !== 'object') { colT = {}; for (const i of ls.get(LSCC, []) || []) colT[i] = Date.now(); ls.set(LSCT, colT); }
  const saldo = () => Math.max(0, nCristais - (+ls.get(LSG, 0) || 0));
  const CRI_CORES = ['#ff4fd8', '#3fe0ff', '#ffe14a', '#7dff5a', '#a66bff', '#ff8a3d'];
  const cristais = []; /* { i, pos, c, fase, vis, base } */
  const novoDiamante = (pos, c, base = -1) => { const i = cristais.length; cristais.push({ i, pos, c, fase: Math.random() * 6, vis: !(i in colT) || (base < 0 && Date.now() - colT[i] > RESP), base }); return i; };
  { const r = rng(21);
    for (let i = 0; i < N_CRISTAIS; i++) {
      let d; if (i < 90) { const a = r() * Math.PI * 2, th = (12 + r() * 120) / R_LUA; d = new T.Vector3(Math.sin(th) * Math.cos(a), Math.cos(th), Math.sin(th) * Math.sin(a)); } else d = dirAleatoria(r);
      const p = chaoPonto(d.clone()); p.addScaledVector(upEm(p), .55); novoDiamante(p, CRI_CORES[i % CRI_CORES.length]); } }
  /* ---------- bases alienígenas: cada uma guarda 5 diamantes num campo de força; acerte o núcleo para abrir ---------- */
  const basesAbertas = new Set(ls.get(LSB, []));
  const bases = []; { const r = rng(77), M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .4, ...o });
    for (let b = 0; b < 8; b++) { let d; do { d = dirAleatoria(r); } while (d.angleTo(D_CAST) < .3 || d.angleTo(D_TEMP) < .14 || d.angleTo(D_FAZ) < .14);
      const g = new T.Group(), frente = new T.Vector3(1, 0, 0); poeNoChao(g, d.clone(), frente);
      const plat = new T.Mesh(new T.CylinderGeometry(4.2, 4.6, .5, 6), M('#3d2766')); plat.position.y = .1; g.add(plat);
      const casa = new T.Mesh(new T.SphereGeometry(1.8, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), M('#7a4bd6', { metalness: .3 })); casa.position.set(-1.6, .35, 0); g.add(casa);
      for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2, j = new T.Mesh(new T.SphereGeometry(.18, 10, 8), M('#5ef2b4', { emissive: '#1fbf88', emissiveIntensity: 1.2 })); j.position.set(-1.6 + Math.cos(a) * 1.55, 1.0, Math.sin(a) * 1.55); g.add(j); }
      const mastro = new T.Mesh(new T.CylinderGeometry(.08, .1, 3.4, 8), M('#8a8f96', { metalness: .7 })); mastro.position.set(-1.6, 2.6, 0); g.add(mastro);
      const nucleo = new T.Mesh(new T.IcosahedronGeometry(.45, 1), M('#ff3fd0', { emissive: '#ff1aa8', emissiveIntensity: 1.4 })); nucleo.position.set(-1.6, 4.5, 0); g.add(nucleo);
      const torre = new T.Group(); torre.position.set(-1.6, 2.1, 0); g.add(torre); const cano = new T.Mesh(new T.CylinderGeometry(.09, .12, .9, 10), M('#2a2730', { metalness: .6 })); cano.rotation.z = Math.PI / 2; cano.position.x = .5; torre.add(cano);
      const campo = new T.Mesh(new T.SphereGeometry(2.1, 28, 18), new T.MeshStandardMaterial({ color: '#5ef2b4', transparent: true, opacity: .22, emissive: '#5ef2b4', emissiveIntensity: .5, depthWrite: false, side: T.DoubleSide })); campo.position.set(1.7, 1.2, 0); g.add(campo);
      g.traverse(o => { if (o.isMesh) o.castShadow = true; }); lua.add(g); g.updateMatrixWorld();
      const B = { b, g, nucleo, torre, campo, vida: 6, aberta: basesAbertas.has(b), cd: 2 + Math.random() * 2, dia: [] };
      for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2, p = g.localToWorld(new T.Vector3(1.7 + Math.cos(a) * .9, .9, Math.sin(a) * .9)); B.dia.push(novoDiamante(p, CRI_CORES[(b + k) % 6], b)); }
      if (B.aberta) { campo.visible = false; nucleo.material.emissiveIntensity = .05; nucleo.material.color.set('#555'); }
      bases.push(B); } }
  /* desenho dos diamantes (um só objeto para todos, para a Lua continuar leve) e o brilho em volta */
  const geoD = new T.OctahedronGeometry(.24, 0); geoD.scale(1, 1.7, 1);
  const imD = new T.InstancedMesh(geoD, new T.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: .3, roughness: .12, metalness: .15, flatShading: true }), cristais.length);
  cristais.forEach(c => imD.setColorAt(c.i, new T.Color(c.c))); lua.add(imD);
  const glowPos = new Float32Array(cristais.length * 3), glowCor = new Float32Array(cristais.length * 3);
  cristais.forEach(c => { const k = new T.Color(c.c); glowCor.set([k.r, k.g, k.b], c.i * 3); });
  const geoG = new T.BufferGeometry(); geoG.setAttribute('position', new T.BufferAttribute(glowPos, 3)); geoG.setAttribute('color', new T.BufferAttribute(glowCor, 3));
  const glow = new T.Points(geoG, new T.PointsMaterial({ map: brilho, size: 2.2, sizeAttenuation: true, vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); glow.frustumCulled = false; lua.add(glow);
  const _mD = new T.Matrix4(), _qD = new T.Quaternion(), _qD2 = new T.Quaternion(), _sD = new T.Vector3(), _uD = new T.Vector3(), _pD = new T.Vector3(); let tBrota = 0;
  function desenhaDiamantes(tS) {
    if (tS - tBrota > 2) { tBrota = tS; const ag = Date.now(); let mudou = false; for (const c of cristais) if (!c.vis && c.base < 0 && ag - (colT[c.i] || 0) > RESP) { c.vis = true; delete colT[c.i]; mudou = true; } if (mudou) ls.set(LSCT, colT); }
    for (const c of cristais) { const trancado = c.base >= 0 && !bases[c.base].aberta;
      if (!c.vis) { _sD.set(0, 0, 0); _mD.compose(c.pos, _qD.identity(), _sD); imD.setMatrixAt(c.i, _mD); glowPos[c.i * 3 + 1] = -1e5; continue; }
      upEm(c.pos, _uD); _qD.setFromUnitVectors(EIXO_Y, _uD); _qD.multiply(_qD2.setFromAxisAngle(EIXO_Y, tS * 1.6 + c.fase));
      _pD.copy(c.pos).addScaledVector(_uD, Math.sin(tS * 2 + c.fase) * .08); _sD.setScalar(trancado ? .8 : 1); _mD.compose(_pD, _qD, _sD); imD.setMatrixAt(c.i, _mD);
      glowPos[c.i * 3] = _pD.x; glowPos[c.i * 3 + 1] = _pD.y; glowPos[c.i * 3 + 2] = _pD.z; }
    imD.instanceMatrix.needsUpdate = true; geoG.attributes.position.needsUpdate = true;
  }
  function abreBase(B) { if (B.aberta) return; B.aberta = true; basesAbertas.add(B.b); ls.set(LSB, [...basesAbertas]); B.campo.visible = false; B.nucleo.material.emissiveIntensity = .05; B.nucleo.material.color.set('#555');
    poeira(B.nucleo.getWorldPosition(new T.Vector3()).x, B.nucleo.getWorldPosition(new T.Vector3()).y, B.nucleo.getWorldPosition(new T.Vector3()).z, 30, '#ff3fd0', 3);
    legenda('🛸 Base alienígena aberta!', 'Pegue os 5 diamantes 💎 que estavam no campo de força'); setTimeout(() => legenda(''), 3500); [523, 659, 784].forEach((f, i) => setTimeout(() => tone(f, .14, 'triangle', .05), i * 110)); }

  /* ---------- blocos ---------- */
  const blocos = new Map(), colunas = new Map(), grupoB = new T.Group(); lua.add(grupoB);
  const matB = PECAS.map(p => { const o = { color: p.cor, roughness: .5, ...(p.o || {}) }; if (p.tex) o.map = texPeca(T, p.tex); return new T.MeshStandardMaterial(o); });
  const extr = pts => { const s = new T.Shape(); s.moveTo(...pts[0]); for (const p of pts.slice(1)) s.lineTo(...p); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: .98, bevelEnabled: false }); g.translate(0, 0, -.49); return g; };
  const geoB = {
    cubo: new T.BoxGeometry(.98, .98, .98),
    meio: (() => { const g = new T.BoxGeometry(.98, .48, .98); g.translate(0, -.25, 0); return g; })(),
    rampa: extr([[-.49, -.49], [.49, -.49], [-.49, .49]]),
    escada: extr([[-.49, -.49], [.49, -.49], [.49, 0], [0, 0], [0, .49], [-.49, .49]]),
    pilar: new T.CylinderGeometry(.22, .22, .98, 18),
    cupula: (() => { const g = new T.SphereGeometry(.49, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2); g.translate(0, -.49, 0); return g; })(),
    placa: new T.BoxGeometry(.98, .98, .14)
  };
  /* altura do topo da peça num ponto (x,z), ou -1 se o ponto não está sobre ela */
  function alturaEm(b, x, z) {
    const lx = x - b.x - .5, lz = z - b.z - .5, a = -b.r * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), u = lx * c + lz * s, w = -lx * s + lz * c;
    switch (b.f) {
      case 'meio': return .5;
      case 'rampa': return Math.max(.05, Math.min(1, .5 - u));
      case 'escada': return u < 0 ? 1 : .5;
      case 'pilar': return u * u + w * w < .06 ? 1 : -1;
      case 'cupula': { const d = u * u + w * w; return d < .235 ? Math.sqrt(.2401 - d) : -1; }
      case 'placa': return Math.abs(w) < .09 ? 1 : -1;
      case 'obj': return PECAS[b.p].alt;
      default: return 1;
    }
  }
  const chaveB = (x, y, z) => `${x},${y},${z}`, chaveC = (x, z) => `${x},${z}`;
  const LS = 'lua_base2_' + usuario;
  let luzesSujas = true;
  let compartilhada = false;
  const online = () => !!(rede && rede.conectado() && compartilhada);
  function poeBloco(x, y, z, p, f, r, salvar = true, dono = usuario) {
    const k = chaveB(x, y, z); if (blocos.has(k) || !matB[p] || (f === 'obj' ? !PECAS[p].movel : !geoB[f] || PECAS[p].movel)) return false;
    const m = f === 'obj' ? criaMovel(T, PECAS[p].id) : new T.Mesh(geoB[f], matB[p]); m.position.set(x + .5, y + .5, z + .5); m.rotation.y = r * Math.PI / 2; m.castShadow = m.receiveShadow = true; m.userData.k = k;
    if (f === 'obj') { m.traverse(o => { o.userData.k = k; }); if (m.userData.folha) portas.add(m); }
    grupoB.add(m); const b = { x, y, z, p, f, r, m, u: dono }; blocos.set(k, b);
    const ck = chaveC(x, z); if (!colunas.has(ck)) colunas.set(ck, []); colunas.get(ck).push(b);
    if (PECAS[p].luz) luzesSujas = true; if (salvar) guarda(); return true;
  }
  const portas = new Set();
  function tiraBloco(k, salvar = true) { const b = blocos.get(k); if (!b) return null; grupoB.remove(b.m); portas.delete(b.m); blocos.delete(k);
    const col = colunas.get(chaveC(b.x, b.z)); col.splice(col.indexOf(b), 1); if (PECAS[b.p].luz) luzesSujas = true; if (salvar) guarda(); return b; }
  let guardaT = 0; function guarda() { clearTimeout(guardaT); guardaT = setTimeout(() => ls.set(LS, [...blocos.values()].map(b => [b.x, b.y, b.z, PECAS[b.p].id, b.f, b.r])), 400); }
  { let salvo = ls.get(LS, null);
    if (!salvo) { const ANT = ['metal', 'branco', 'vidro', 'solar', 'listras', 'luz', 'rocha', 'verde']; salvo = (ls.get('lua_base_' + usuario, []) || []).map(([x, y, z, p, f, r]) => [x, y, z, ANT[p] || 'branco', f, r]); }
    for (const [x, y, z, id, f, r] of salvo) if (IDX[id] != null) poeBloco(x, y, z, IDX[id], f, r, false); }
  /* 8 luzes de verdade, que vão para as peças que brilham mais perto da criança */
  const poolL = Array.from({ length: 8 }, () => { const l = new T.PointLight('#ffffff', 0, 9, 1.5); lua.add(l); return l; });
  function atualizaLuzes() {
    const em = []; for (const b of blocos.values()) if (PECAS[b.p].luz) em.push(b);
    em.sort((a, b) => Math.hypot(a.x - eu.x, a.z - eu.z) - Math.hypot(b.x - eu.x, b.z - eu.z));
    poolL.forEach((l, i) => { const b = em[i]; if (b) { l.position.copy(b.m.position); l.color.set(PECAS[b.p].luz); l.intensity = noite ? 7 : 4; } else l.intensity = 0; });
  }

  /* fantasma de onde a peça vai cair */
  const fantasma = new T.Mesh(geoB.cubo, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .35, depthWrite: false }));
  const contorno = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.001, 1.001, 1.001)), new T.LineBasicMaterial({ color: '#ffe14a' }));
  lua.add(fantasma, contorno); fantasma.visible = contorno.visible = false;
  const marcaTirar = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.04, 1.04, 1.04)), new T.LineBasicMaterial({ color: '#ff3b4e' })); marcaTirar.visible = false; lua.add(marcaTirar);

  /* pegadas e poeira colorida */
  const pegadas = []; const geoPe = new T.PlaneGeometry(.16, .3); geoPe.rotateX(-Math.PI / 2); const matPe = new T.MeshStandardMaterial({ color: '#9b8fb8', roughness: 1, transparent: true, opacity: .7, depthWrite: false });
  function pegada(pos, up, f, lado) { const m = new T.Mesh(geoPe, matPe); const lat = new T.Vector3().crossVectors(f, up).normalize(); m.position.copy(pos).addScaledVector(up, .02).addScaledVector(lat, .12 * lado); orienta(m, up, f); lua.add(m); pegadas.push(m); if (pegadas.length > 400) lua.remove(pegadas.shift()); }
  const poeiras = [], geoPo = new T.SphereGeometry(.045, 6, 4);
  function poeira(x, y, z, n = 14, cor = '#e8e0f5', forca = 1.6) { const p0 = new T.Vector3(x, y, z), up = upEm(p0).clone(); for (let i = 0; i < n; i++) { const s = new T.Mesh(geoPo, new T.MeshBasicMaterial({ color: cor, transparent: true })); s.position.copy(p0);
    s.userData.v = new T.Vector3((Math.random() - .5) * forca, (Math.random() - .5) * forca, (Math.random() - .5) * forca).addScaledVector(up, Math.random() * forca + forca * .2); s.userData.up = up; s.userData.t = 0; lua.add(s); poeiras.push(s); } }

  /* ---------- astronautas: o meu (câmera de fora) e o de cada amigo na Lua ---------- */
  const corDe = u => new T.Color().setHSL((([...String(u)].reduce((a, c) => a + c.charCodeAt(0), 0) * 47) % 360) / 360, .85, .55);
  function criaAstro(cor, u) {
    const g = new T.Group(), pernas = [], bracos = [];
    const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .5, ...o }); const branco = M('#ffffff'), cA = M(cor), visor = M('#ffb21f', { metalness: .6, roughness: .15, emissive: '#8a4a00', emissiveIntensity: .45 });
    const corpo = new T.Mesh(new T.CapsuleGeometry(.24, .36, 6, 14), branco); corpo.position.y = .88; g.add(corpo);
    const cinto = new T.Mesh(new T.CylinderGeometry(.252, .252, .08, 18), cA); cinto.position.y = .72; g.add(cinto);
    /* capacete: casco branco atrás, viseira de vidro na frente e o rosto do avatar do jogador lá dentro */
    const cap = new T.Group(); cap.position.y = 1.36; g.add(cap);
    let rosto = null; try { if (ctx.av && ctx.av.cabeca && u) { rosto = ctx.av.cabeca(u); rosto.scale.setScalar(.92); rosto.rotation.y = Math.PI; rosto.position.y = -.02; cap.add(rosto); } } catch (e) { rosto = null; }
    if (!rosto) { const vis = new T.Mesh(new T.SphereGeometry(.2, 22, 14, Math.PI * 1.15, Math.PI * .7, Math.PI * .28, Math.PI * .4), visor); vis.scale.setScalar(1.3); cap.add(vis); }
    const casco = new T.Mesh(new T.SphereGeometry(.285, 26, 18, 0, Math.PI), branco); cap.add(casco);
    const vidro = new T.Mesh(new T.SphereGeometry(.282, 26, 18, Math.PI, Math.PI), new T.MeshPhysicalMaterial({ color: '#cfefff', transparent: true, opacity: .2, roughness: .03, metalness: .1, clearcoat: 1, depthWrite: false }));
    vidro.renderOrder = 2; cap.add(vidro);
    const aro = new T.Mesh(new T.TorusGeometry(.284, .024, 10, 36), visor); cap.add(aro);
    const gola = new T.Mesh(new T.TorusGeometry(.2, .045, 10, 28), cA); gola.rotation.x = Math.PI / 2; gola.position.y = -.24; cap.add(gola);
    const brilhoV = new T.Mesh(new T.SphereGeometry(.05, 10, 8), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .55, depthWrite: false })); brilhoV.scale.set(1.4, .6, .3); brilhoV.position.set(-.12, .13, -.22); cap.add(brilhoV);
    const moch = new T.Mesh(new T.BoxGeometry(.38, .44, .2), cA); moch.position.set(0, .98, .28); g.add(moch);
    const chamas = new T.Group(); for (const sx of [-.1, .1]) { const f = new T.Mesh(new T.ConeGeometry(.07, .4, 12, 1, true), new T.MeshBasicMaterial({ color: '#ffb347', transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false })); f.rotation.x = Math.PI; f.position.set(sx, .58, .3); chamas.add(f); }
    chamas.visible = false; g.add(chamas);
    for (const sx of [-1, 1]) { const piv = new T.Group(); piv.position.set(sx * .12, .55, 0); const p = new T.Mesh(new T.CapsuleGeometry(.09, .3, 4, 10), branco); p.position.y = -.25; piv.add(p); const bota = new T.Mesh(new T.BoxGeometry(.17, .1, .24), cA); bota.position.set(0, -.5, -.03); piv.add(bota); g.add(piv); pernas.push(piv);
      const pb = new T.Group(); pb.position.set(sx * .33, 1.08, 0); const br = new T.Mesh(new T.CapsuleGeometry(.075, .3, 4, 10), branco); br.position.y = -.2; pb.add(br); pb.rotation.z = sx * .18; g.add(pb); bracos.push(pb); }
    g.traverse(o => { if (o.isMesh && o.material !== vidro.material) o.castShadow = true; }); lua.add(g); return { g, pernas, bracos, chamas };
  }
  function animaAstro(A, movendo, fase, jato) { const ang = movendo ? Math.sin(fase) * .6 : 0; A.pernas[0].rotation.x = ang; A.pernas[1].rotation.x = -ang; A.bracos[0].rotation.x = -ang * .7; A.bracos[1].rotation.x = ang * .7; A.chamas.visible = !!jato; if (jato) A.chamas.scale.setScalar(.8 + Math.random() * .4); }
  const EU = criaAstro(corDe(usuario), usuario), astro = EU.g, pernas = EU.pernas, bracos = EU.bracos, chamas = EU.chamas; astro.visible = false;
  function rotulo(txt) { const c = document.createElement('canvas'); c.width = 320; c.height = 72; const x = c.getContext('2d'); x.font = '800 34px system-ui,sans-serif'; const w = Math.min(300, x.measureText(txt).width + 36);
    x.fillStyle = 'rgba(40,20,110,.85)'; x.beginPath(); x.roundRect ? x.roundRect((320 - w) / 2, 8, w, 56, 28) : x.rect((320 - w) / 2, 8, w, 56); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 160, 37);
    const s = new T.Sprite(new T.SpriteMaterial({ map: canvasTex(T, c), transparent: true, depthWrite: false })); s.scale.set(1.4, .32, 1); return s; }
  /* amigos na Lua: posição (x, y, z) e para onde olham (f) */
  const outros = {};
  const alvoDe = (p, q) => ({ pos: new T.Vector3(+p[0] || 0, q ? +q[0] || 0 : 0, +p[1] || 0), f: q && q.length >= 4 ? new T.Vector3(+q[1] || 0, +q[2] || 0, +q[3] || -1) : new T.Vector3(0, 0, -1), jato: q ? (q.length >= 5 ? q[4] : q[2]) : 0, classe: q && q.length >= 6 ? CLASSE_NUM[q[5]] || '' : '', vidas: q && q.length >= 7 && Number.isFinite(+q[6]) ? Math.max(0, Math.min(5, +q[6])) : null });
  function atualizaOutros() {
    if (!rede) return; const vivos = new Set();
    for (const p of rede.online()) { if (p.u === rede.eu || p.z !== 'l') continue; vivos.add(p.u); let o = outros[p.u];
      if (!o) { const A = criaAstro(corDe(p.u), p.u), n = rede.nome(p.n, p.u), nm = rotulo(n); nm.position.y = 1.95; A.g.add(nm); o = outros[p.u] = { A, n, alvo: null, fase: 0 }; if (p.p) A.g.position.set(p.p[0], p.q ? +p.q[0] || 0 : 0, p.p[1]); log(`👩‍🚀 ${n} chegou na Lua!`); }
      if (p.p && !o.alvo) o.alvo = alvoDe(p.p, p.q); }
    for (const u in outros) if (!vivos.has(u)) { const o = outros[u]; lua.remove(o.A.g); log(`🚀 ${o.n} voltou para a Terra`); delete outros[u]; }
    const n = Object.keys(outros).length, el = $('.lua-gente'); el.hidden = !n; el.textContent = '👥 ' + (n + 1);
  }

  /* ---------- jogador ---------- */
  const eu = { x: 0, z: 3, y: 0, vy: 0, yaw: 0, yawAnt: 0, pitch: -.1, chao: true, passo: 0, lado: 1, tAr: 0, comb: 1, jato: false, anda: 0, f: new T.Vector3(0, 0, -1), up: new T.Vector3(0, 1, 0) };
  const ALTURA = 1.35, SUBIDA = .6;
  function chaoEm(x, z, pes) {
    let h = hTerreno(x, z); const col = colunas.get(chaveC(Math.floor(x), Math.floor(z))); if (!col) return h;
    for (const b of col) { const t = alturaEm(b, x, z); if (t < 0) continue; const topo = b.y + t; if (topo <= pes + SUBIDA && topo > h) h = topo; }
    return h;
  }
  /* altura dos pés acima do chão (no planalto conta as peças construídas) */
  const _g = new T.Vector3();
  function chaoAlt(p, up) { if (noPlanalto(p)) return p.y - chaoEm(p.x, p.z, p.y); return _g.copy(p).sub(chaoPonto(dirDe(p).clone(), _g.clone())).dot(up); }
  const bateEm = (x, z, pes) => { const col = colunas.get(chaveC(Math.floor(x), Math.floor(z))); if (!col) return false;
    for (const b of col) { const t = alturaEm(b, x, z); if (t < 0) continue; if (b.y + t > pes + SUBIDA && b.y < pes + ALTURA) return true; } return false; };
  /* o corpo do astronauta tem largura: testa o centro e a volta dele, para não entrar nas paredes (nem nas finas) */
  const CORPO = [[0, 0], [.3, 0], [-.3, 0], [0, .3], [0, -.3], [.21, .21], [-.21, .21], [.21, -.21], [-.21, -.21]];
  const bateCorpo = (x, z, pes) => { for (const [a, c] of CORPO) if (bateEm(x + a, z + c, pes)) return true; return false; };

  /* ================= controles ================= */
  const tec = {}; let slot = 0, forma = 0, giro = 0, modo = 'por', travado = false, joy = { x: 0, y: 0 }, vista = 1, voar = false, noite = false, jatoToque = false, desceToque = false;
  let hot = ls.get('lua_hot_' + usuario, HOT_PADRAO).map(id => IDX[id] ?? 0); if (hot.length !== 9) hot = HOT_PADRAO.map(id => IDX[id]);
  const liberada = i => !PECAS[i].custo || nCristais >= PECAS[i].custo;
  const desfazer = [];
  const barra = $('.lua-barra'), painel = $('.lua-painel');
  const amostra = p => p.movel ? 'background:#fff7e8;font-style:normal;font-size:17px;line-height:24px;text-align:center' : p.tex ? `background:url(${matB[IDX[p.id]].map.image.toDataURL()}) center/cover` : `background:${p.cor}${p.id === 'vidro' ? ';opacity:.6' : ''}${p.luz ? `;box-shadow:0 0 10px ${p.luz},0 0 0 2px #fff` : ''}`;
  function montaBarra() {
    const F = FORMAS[forma];
    barra.innerHTML = hot.map((pi, i) => { const p = PECAS[pi]; return `<button class="lua-p ${i === slot && modo === 'por' ? 'on' : ''}" data-s="${i}" title="${p.n}"><kbd>${i + 1}</kbd><i style="${amostra(p)}">${p.ic || ''}</i>${p.n.split(' ')[0]}</button>`; }).join('') +
      `<span class="lua-sep"></span><button class="lua-p" data-m="forma" title="Trocar forma (F)"><b>${F[1]}</b>${F[2]}</button><button class="lua-p" data-m="girar" title="Girar peça (R)"><b>↻</b>Girar</button>` +
      `<button class="lua-p ${modo === 'tirar' ? 'on' : ''}" data-m="tirar" title="Tirar peça (Q)"><b>✖</b>Tirar</button><button class="lua-p" data-m="desfaz" title="Desfazer (Z)"><b>↶</b>Voltar</button><button class="lua-p" data-m="painel" title="Caixa de peças (E)"><b>🎨</b>Peças</button><button class="lua-p ${arma ? 'on' : ''}" data-m="arma" title="Arma (B)"><b>${classe ? (CLASSES[classe].bt || [CLASSES[classe].ic])[0] : '🫧'}</b>${classe ? (CLASSES[classe].bt || [0, CLASSES[classe].n])[1] : 'Bolhas'}</button>${ESPECIAL[classe] ? `<button class="lua-p" data-m="especial" title="${ESPECIAL[classe][2]} (X)"><b>${classe === 'fazendeiro' ? SEM[semente].e : ESPECIAL[classe][0]}</b>${ESPECIAL[classe][1]}</button>` : ''}`;
    $('.lua-cri').textContent = '💎 ' + saldo();
  }
  function montaPainel() {
    const bt = (p, i) => liberada(i) ? `<button class="lua-p ${hot[slot] === i ? 'on' : ''}" data-pp="${i}" title="${p.n}"><i style="${amostra(p)}">${p.ic || ''}</i>${p.n}</button>` : `<button class="lua-p" disabled title="Precisa de ${p.custo} diamantes coletados"><b>🔒</b>💎 ${p.custo}</button>`;
    painel.innerHTML = `<h3>🎨 Caixa de peças</h3><p>Escolha uma peça para colocar no espaço <b>${slot + 1}</b> da barra. Pegue 💎 diamantes pela Lua para liberar as peças com cadeado!</p>
      <div class="lua-grade">${PECAS.map((p, i) => p.movel ? '' : bt(p, i)).join('')}</div>
      <h3>🛋️ Móveis para a casa</h3><div class="lua-grade">${PECAS.map((p, i) => p.movel ? bt(p, i) : '').join('')}</div>
      <h3>Formas</h3><div class="lua-grade">${FORMAS.map((f, i) => `<button class="lua-p ${i === forma ? 'on' : ''}" data-ff="${i}"><b>${f[1]}</b>${f[2]}</button>`).join('')}</div>
      <button class="lua-bt amarelo" data-pf="1">Pronto ✔</button>`;
  }
  function abrePainel(v) { painel.hidden = !v; if (v) { if (document.pointerLockElement) document.exitPointerLock(); montaPainel(); } }
  painel.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
    if (b.dataset.pp) { hot[slot] = +b.dataset.pp; modo = 'por'; ls.set('lua_hot_' + usuario, hot.map(i => PECAS[i].id)); tone(760, .05, 'triangle', .04); }
    if (b.dataset.ff) { forma = +b.dataset.ff; modo = 'por'; tone(700, .05, 'triangle', .04); }
    if (b.dataset.pf) { abrePainel(false); montaBarra(); return; }
    montaPainel(); montaBarra(); });
  const girar = () => { giro = (giro + 1) % 4; tone(620, .04, 'triangle', .03); };
  barra.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
    if (b.dataset.s) { slot = +b.dataset.s; modo = 'por'; } else if (b.dataset.m === 'forma') { forma = (forma + 1) % FORMAS.length; modo = 'por'; }
    else if (b.dataset.m === 'tirar') modo = modo === 'tirar' ? 'por' : 'tirar'; else if (b.dataset.m === 'girar') girar(); else if (b.dataset.m === 'desfaz') desfaz();
    else if (b.dataset.m === 'painel') { abrePainel(painel.hidden); }
    else if (b.dataset.m === 'arma') { armar(!arma); return; }
    else if (b.dataset.m === 'especial') { especial(); return; }
    if (b.dataset.s || b.dataset.m === 'forma') arma = false, $('.lua-mira').classList.remove('arma');
    tone(700, .04, 'triangle', .03); montaBarra(); });
  const AJUDA_PC = '<b>Andar:</b> W A S D · <b>olhar:</b> arraste com o mouse (ou ← →; <b>L</b> trava o mouse) · <b>Espaço</b> pula — segure no ar para a <b>mochila a jato</b><br><b>Clique</b> coloca onde o cursor aponta · <b>botão direito</b> tira · <b>rodinha</b> ou <b>1–9</b> trocam a peça · <b>E</b> caixa de peças · <b>F</b> forma · <b>R</b> gira · <b>G</b> copia a peça que você mira · <b>Z</b> desfaz · <b>V</b> câmera · <b>/</b> comandos';
  const AJUDA_TOQUE = '<b>Joystick</b> anda · <b>arraste</b> para olhar · <b>toque</b> coloca · <b>✖</b> tira · segure <b>⤒</b> no ar para a <b>mochila a jato</b> · <b>🎨</b> abre a caixa de peças · <b>↶</b> desfaz';
  const ajuda = v => { const el = $('.lua-info'); el.hidden = !v; if (v) el.innerHTML = `🌙 <b>Você está na Lua!</b> A gravidade aqui é 6 vezes mais fraca: os pulos são altos e lentos. Junte 💎 diamantes coloridos para liberar peças especiais.<br>${ehToque ? AJUDA_TOQUE : AJUDA_PC}`; };
  $('[data-l="ajuda"]').addEventListener('click', e => { e.stopPropagation(); ajuda($('.lua-info').hidden); });
  $('[data-l="vista"]').addEventListener('click', e => { e.stopPropagation(); trocaVista(); });
  const orbita = () => !!(INT && INT.CAM.on);
  function trocaVista() {
    if (orbita()) { INT.CAM.alterna(false); vista = 1; log('👁 Câmera nos olhos do astronauta'); }
    else if (vista === 1) { vista = 3; log('👁 Câmera de trás: você vê seu astronauta'); }
    else if (INT) { vista = 1; INT.CAM.alterna(true); log(ehToque ? '👁 Câmera em volta: as setinhas da tela giram para ver seu rosto' : '👁 Câmera em volta: Shift + setas giram para ver seu rosto'); }
    else { vista = 1; log('👁 Câmera nos olhos do astronauta'); } }

  /* comandos */
  const cmdF = $('.lua-cmd'), cmdIn = cmdF.querySelector('input');
  function abreCmd(ini) { if (document.pointerLockElement) document.exitPointerLock(); cmdF.hidden = false; cmdIn.value = ini; cmdIn.focus(); }
  cmdIn.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') { cmdF.hidden = true; cv.focus?.(); } });
  cmdF.addEventListener('submit', e => { e.preventDefault(); const t = cmdIn.value.trim(); cmdF.hidden = true; cmdIn.blur(); if (t) comando(t); });
  function comando(t) {
    const [c0, ...args] = t.replace(/^\//, '').toLowerCase().split(/\s+/); const c = c0.normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (c === 'ajuda' || c === 'help') log('Comandos: /voar /andar /base /dia /noite /camera /peca <nome> /classe <nome> /limpar');
    else if (c === 'classe') { const q = (args[0] || '').toLowerCase(), k = Object.keys(CLASSES).find(x => x.startsWith(q.normalize('NFD').replace(/[\u0300-\u036f]/g, '').slice(0, 3))); if (!q || q === 'nenhuma') trocaClasse(''); else if (k) trocaClasse(k); else log('Classes: alien, ciborgue, feiticeiro, anjo, caçador, médico, guardião, fazendeiro (compre na loja do bunker)'); }
    else if (c === 'voar') { voar = true; eu.vy = 0; $('[data-k="desce"]').hidden = false; log('🕊️ Modo voo: Espaço sobe, Shift desce. /andar volta ao normal'); }
    else if (c === 'andar') { voar = false; $('[data-k="desce"]').hidden = true; log('🚶 Andando com a gravidade da Lua'); }
    else if (c === 'base') { eu.x = 0; eu.z = 3; eu.y = chaoEm(0, 3, 99); eu.vy = 0; eu.f.set(0, 0, -1); eu.up.set(0, 1, 0); log('📍 De volta ao lugar do pouso'); }
    else if (c === 'noite' || c === 'dia') { noite = c === 'noite'; if (noite && !ceuNoite) ceuNoite = texCeu(T, { seed: 3, noite: true, todo: true }); lua.background = noite ? ceuNoite : ceuDia;
      sol.intensity = noite ? .5 : 3; hemi.intensity = noite ? .4 : 1.25; luzesSujas = true; log(noite ? '🌌 Noite: as peças de luz brilham mais!' : '☀️ Dia de sol na Lua'); }
    else if (c === 'camera') trocaVista();
    else if (c === 'peca' || c === 'cor') { const nome = args.join(' ').normalize('NFD').replace(/[̀-ͯ]/g, ''); const i = PECAS.findIndex(p => p.n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').startsWith(nome));
      if (!nome || i < 0) log('Não achei essa peça. Ex.: /peca azul'); else if (!liberada(i)) log(`🔒 ${PECAS[i].n} precisa de ${PECAS[i].custo} cristais`); else { hot[slot] = i; modo = 'por'; montaBarra(); log('✔ ' + PECAS[i].n + ' na mão'); } }
    else if (c === 'limpar') { if (args[0] !== 'sim') log(online() ? 'Isso tira todas as peças que VOCÊ colocou. Para confirmar: /limpar sim' : 'Isso apaga TODA a sua construção. Para confirmar: /limpar sim'); else if (online()) { rede.enviar({ t: 'lua_limpar' }); desfazer.length = 0; log('🧹 Tirando as peças que VOCÊ colocou (as dos amigos ficam).'); } else { for (const k of [...blocos.keys()]) tiraBloco(k, false); desfazer.length = 0; guarda(); log('🧹 Tudo limpo!'); } }
    else log('Não conheço esse comando. Digite /ajuda');
    tone(560, .05, 'triangle', .03);
  }

  const kd = e => { if (estado !== 'lua' || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '')) return; const k = e.key.toLowerCase();
    if (e.shiftKey && k.startsWith('arrow')) return; /* Shift + setas: câmera girando em volta (fica com o salão) */
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'shift', 'c'].includes(k)) { tec[k] = true; if (k !== 'shift') e.preventDefault(); }
    if (e.repeat) return;
    if (k === ' ') pula();
    if (k === 'b') armar(!arma);
    if (k === 'x') especial();
    if (/^[1-9]$/.test(k)) { slot = +k - 1; modo = 'por'; if (arma) armar(false); montaBarra(); if (!painel.hidden) montaPainel(); }
    if (k === 'r') girar();
    if (k === 'q') { modo = modo === 'tirar' ? 'por' : 'tirar'; montaBarra(); }
    if (k === 'l' && !ehToque) { if (travado) document.exitPointerLock(); else if (painel.hidden && cmdF.hidden) cv.requestPointerLock?.(); }
    if (k === 'f') { forma = (forma + 1) % FORMAS.length; montaBarra(); }
    if (k === 'e') abrePainel(painel.hidden);
    if (k === 'g') contaGotas();
    if (k === 'z') desfaz();
    if (k === 'v') trocaVista();
    if (k === '/' || k === 'enter') { e.preventDefault(); abreCmd(k === '/' ? '/' : ''); } };
  const ku = e => { tec[e.key.toLowerCase()] = false; };
  addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
  /* olhar: mouse travado (computador) ou arrastando (toque) */
  /* computador: o cursor fica sempre visível. Arrastar com o botão esquerdo gira a câmera; clique rápido coloca onde o cursor aponta;
     botão direito tira. Quem prefere o mouse travado (jeito de jogo de tiro) aperta L. */
  const miraNdc = new T.Vector2(0, 0); let arrM = null;
  const ndcDe = e => { const r = cv.getBoundingClientRect(); return new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); };
  cv.addEventListener('mousedown', e => { if (estado !== 'lua' || travado || ehToque) return; e.preventDefault(); arrM = { x: e.clientX, y: e.clientY, b: e.button, mov: 0 }; });
  addEventListener('mousemove', e => { if (estado !== 'lua' || travado || ehToque) return;
    if (arrM && arrM.b === 0 && (e.buttons & 1)) { const dx = e.clientX - arrM.x, dy = e.clientY - arrM.y; arrM.x = e.clientX; arrM.y = e.clientY; arrM.mov += Math.abs(dx) + Math.abs(dy); if (arrM.mov > 6) { eu.yaw -= dx * .005; eu.pitch = Math.max(-1.45, Math.min(1.45, eu.pitch - dy * .005)); cv.style.cursor = 'grabbing'; } }
    else if (e.target === cv) miraNdc.copy(ndcDe(e)); });
  addEventListener('mouseup', e => { if (!arrM) return; const a = arrM; arrM = null; cv.style.cursor = ''; if (estado !== 'lua' || travado || a.mov > 6 || e.target !== cv) return;
    miraNdc.copy(ndcDe(e)); if (a.b === 2) acao('tirar'); else if (a.b === 1) contaGotas(); else if (a.b === 0) acao(modo); });
  cv.addEventListener('mouseleave', () => miraNdc.set(0, 0));
  const muda = () => { travado = document.pointerLockElement === cv; raiz.classList.toggle('travado', travado); };
  document.addEventListener('pointerlockchange', muda);
  const mm = e => { if (estado !== 'lua' || !travado) return; eu.yaw -= e.movementX * .0024; eu.pitch = Math.max(-1.45, Math.min(1.45, eu.pitch - e.movementY * .0024)); };
  document.addEventListener('mousemove', mm);
  cv.addEventListener('mousedown', e => { if (estado !== 'lua' || !travado) return; e.preventDefault(); if (e.button === 2) acao('tirar'); else if (e.button === 1) contaGotas(); else if (e.button === 0) acao(modo); });
  cv.addEventListener('wheel', e => { if (estado !== 'lua') return; e.preventDefault(); slot = (slot + (e.deltaY > 0 ? 1 : 8)) % 9; modo = 'por'; montaBarra(); }, { passive: false });
  cv.addEventListener('contextmenu', e => e.preventDefault());
  let arr = null;
  cv.addEventListener('pointerdown', e => { if (estado !== 'lua' || e.pointerType === 'mouse') return; arr = { x: e.clientX, y: e.clientY, id: e.pointerId, mov: 0 }; });
  cv.addEventListener('pointermove', e => { if (!arr || e.pointerId !== arr.id) return; const dx = e.clientX - arr.x, dy = e.clientY - arr.y; arr.x = e.clientX; arr.y = e.clientY; arr.mov += Math.abs(dx) + Math.abs(dy); eu.yaw -= dx * .005; eu.pitch = Math.max(-1.45, Math.min(1.45, eu.pitch - dy * .005)); });
  cv.addEventListener('pointerup', e => { if (arr && e.pointerId === arr.id && arr.mov < 8) acao(modo); arr = null; });
  /* joystick e botões de toque */
  const joyEl = $('.lua-joy'), bola = joyEl.querySelector('i'); let jid = null;
  joyEl.addEventListener('pointerdown', e => { jid = e.pointerId; joyEl.setPointerCapture(jid); movJ(e); });
  joyEl.addEventListener('pointermove', e => { if (e.pointerId === jid) movJ(e); });
  const soltaJ = () => { jid = null; joy = { x: 0, y: 0 }; bola.style.transform = ''; }; joyEl.addEventListener('pointerup', soltaJ); joyEl.addEventListener('pointercancel', soltaJ);
  function movJ(e) { const r = joyEl.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } joy = { x, y }; bola.style.transform = `translate(${x * 34}px,${y * 34}px)`; }
  const ctl = $('.lua-ctl');
  ctl.addEventListener('pointerdown', e => { const b = e.target.closest('[data-k]'); if (!b) return; e.preventDefault(); const k = b.dataset.k;
    if (k === 'pulo') { pula(); jatoToque = true; } else if (k === 'desce') desceToque = true; else if (k === 'desfaz') desfaz(); else if (k === 'bolha') { if (!arma) armar(true); atira(); } else acao(k); });
  const soltaCtl = () => { jatoToque = false; desceToque = false; }; ctl.addEventListener('pointerup', soltaCtl); ctl.addEventListener('pointercancel', soltaCtl); ctl.addEventListener('pointerleave', soltaCtl);
  $('[data-l="voltar"]').addEventListener('click', () => volta(resgateFeito ? { resgate: true } : null));

  const ray = new T.Raycaster(), _centro = new T.Vector2(0, 0);
  const PLANO0 = new T.Plane(new T.Vector3(0, 1, 0), 0), _pt = new T.Vector3();
  function mirando() {
    ray.setFromCamera(travado || ehToque ? _centro : miraNdc, cam); ray.far = vista === 3 || orbita() ? 10.5 : 7;
    const h = ray.intersectObjects(grupoB.children, true)[0];
    const temPlano = ray.ray.intersectPlane(PLANO0, _pt) && _pt.distanceTo(ray.ray.origin) <= ray.far;
    if (h && (!temPlano || h.distance <= _pt.distanceTo(ray.ray.origin) + .01)) { const b = blocos.get(h.object.userData.k); const n = h.face.normal.clone().transformDirection(h.object.matrixWorld); const ax = Math.abs(n.x) > Math.abs(n.y) ? (Math.abs(n.x) > Math.abs(n.z) ? 'x' : 'z') : (Math.abs(n.y) > Math.abs(n.z) ? 'y' : 'z');
      const d = { x: 0, y: 0, z: 0 }; d[ax] = Math.sign(n[ax]); return { tirar: h.object.userData.k, pos: [b.x + d.x, b.y + d.y, b.z + d.z] }; }
    if (!temPlano) return null;
    if (Math.hypot(_pt.x, _pt.z) > PLAN - 2) return { fora: true };
    return { pos: [Math.floor(_pt.x), 0, Math.floor(_pt.z)] };
  }

  function acao(m) {
    if (estado !== 'lua' || tun.on) return;
    if (m !== 'tirar' && fazClique()) return;
    if (arma && m !== 'tirar') { atira(); return; }
    const a = mirando(); if (!a) { tone(180, .05, 'square', .02); return; }
    if (a.fora) { tone(180, .05, 'square', .02); log('🏗️ Só dá para construir no planalto da Base Lunar (dentro do anel de luzes).'); return; }
    if (m === 'tirar') { const b = a.tirar && tiraBloco(a.tirar); if (b) { if (online()) rede.enviar({ t: 'lua_tirar', k: a.tirar }); desfazer.push({ op: 'tirou', d: [b.x, b.y, b.z, b.p, b.f, b.r] }); if (!ehToque && modo === 'tirar') { modo = 'por'; montaBarra(); } tone(260, .08, 'triangle', .04); poeira(b.x + .5, b.y + .5, b.z + .5, 12, PECAS[b.p].cor === '#ffffff' && PECAS[b.p].tex ? '#ffd21f' : PECAS[b.p].cor, 2.2); } else tone(180, .05, 'square', .02); return; }
    const [x, y, z] = a.pos, p = hot[slot];
    /* não deixa colocar uma peça dentro da criança */
    const dentro = Math.floor(eu.x) === x && Math.floor(eu.z) === z && y + 1 > eu.y && y < eu.y + ALTURA;
    if (dentro || blocos.size >= 4000 || !liberada(p)) { tone(180, .05, 'square', .02); if (blocos.size >= 4000) log('A base está cheia! (4000 peças)'); return; }
    const fm = PECAS[p].movel ? 'obj' : FORMAS[forma][0];
    if (poeBloco(x, y, z, p, fm, giro)) { if (online()) rede.enviar({ t: 'lua_por', b: [x, y, z, PECAS[p].id, fm, giro] }); desfazer.push({ op: 'pos', k: chaveB(x, y, z) }); if (desfazer.length > 300) desfazer.shift(); tone(520 + (p % 9) * 45, .06, 'triangle', .04); }
  }
  function desfaz() { const u = desfazer.pop(); if (!u) { log('Nada para desfazer'); return; }
    if (u.op === 'pos') { if (tiraBloco(u.k) && online()) rede.enviar({ t: 'lua_tirar', k: u.k }); }
    else if (poeBloco(...u.d) && online()) { const [x, y, z, p, f, r] = u.d; rede.enviar({ t: 'lua_por', b: [x, y, z, PECAS[p].id, f, r] }); }
    tone(440, .06, 'sine', .04); }
  function contaGotas() { const a = mirando(); if (!a || !a.tirar) return; const b = blocos.get(a.tirar); if (!liberada(b.p)) return;
    let i = hot.indexOf(b.p); if (i < 0) { hot[slot] = b.p; i = slot; ls.set('lua_hot_' + usuario, hot.map(i => PECAS[i].id)); }
    slot = i; forma = Math.max(0, FORMAS.findIndex(f => f[0] === b.f)); giro = b.r; modo = 'por'; montaBarra(); log('🎯 Copiou: ' + PECAS[b.p].n + ' · ' + FORMAS[forma][2]); tone(900, .05, 'triangle', .04); }
  function pula() { if (estado !== 'lua' || voar || !eu.chao || tun.on) return; eu.vy = 3.1; eu.chao = false; eu.tAr = 0; tone(330, .12, 'sine', .04); poeira(eu.x, eu.y, eu.z, 10); }
  function pegaCristal(c) {
    c.vis = false; colT[c.i] = Date.now(); nCristais++; ls.set(LSC, nCristais); ls.set(LSCT, colT); const g = { position: c.pos, userData: { c: c.c } };
    [880, 1109, 1319, 1760].forEach((f, i) => setTimeout(() => tone(f, .09, 'triangle', .05), i * 70));
    poeira(g.position.x, g.position.y + .5, g.position.z, 24, g.userData.c, 2.6);
    const nova = PECAS.find(p => p.custo === nCristais);
    if (nova) { legenda(`Peça nova liberada: ${nova.n}! ✨`, 'Abra a caixa de peças 🎨 para usar'); setTimeout(() => legenda(''), 3500); }
    else log(`💎 Diamante! Você tem ${saldo()}`);
    if (bases.every(B => B.aberta && B.dia.every(i => !cristais[i].vis))) { for (const B of bases) for (const i of B.dia) delete colT[i]; ls.set(LSCT, colT); basesAbertas.clear(); ls.set(LSB, []); setTimeout(() => { for (const B of bases) for (const i of B.dia) cristais[i].vis = true; for (const B of bases) { B.aberta = false; B.vida = 6; B.campo.visible = true; B.nucleo.material.emissiveIntensity = 1.4; B.nucleo.material.color.set('#ff3fd0'); } log('✨ As bases alienígenas foram reconstruídas, com diamantes novos!'); }, 4000); }
    montaBarra();
  }

  /* ================= aventura: ataques alienígenas, vidas, pistas e o castelo do Rei Alien ================= */
  const hist = ctx.historia || { etapa: 0 }, salvaHist = ctx.salvaHist || (() => {});
  const missao = () => hist.etapa === 2;
  let vidas = 5, proxAtaque = 300, ataque = false, chefe = null, arma = false, resgateFeito = hist.etapa >= 3, tempoLua = 0, invul = 0, ultTiro = 0, ultTick = 0;
  /* com internet, a aventura é uma só para todo mundo na Lua: o servidor decide ataques, pistas e o chefe; sem internet, roda aqui mesmo */
  const avOn = () => !!(rede && rede.conectado());
  const pede = (ev, extra = {}) => rede.enviar({ t: 'lua_av', ev, ...extra });
  const nomeDe = (n, u) => { try { return rede ? rede.nome(n, u) : (n || u); } catch (e) { return n || u || 'Alguém'; } };
  const aliens = [], orbes = [], bolhasT = [];
  /* um ponto está dentro de alguma peça construída? (tiros e alienígenas não atravessam paredes) */
  const _np = new T.Vector3();
  function dentroBloco(p) { if (!noPlanalto(p)) return false; const col = colunas.get(chaveC(Math.floor(p.x), Math.floor(p.z))); if (!col) return false; for (const b of col) { const t = alturaEm(b, p.x, p.z); if (t >= 0 && p.y >= b.y && p.y <= b.y + t) return true; } return false; }
  const bloqueado = p => { if (dentroBloco(p)) return true; const u = upEm(p); return dentroBloco(_hp2.copy(p).addScaledVector(u, .9)) || dentroBloco(_hp2.copy(p).addScaledVector(u, 1.6)); };
  const _hp2 = new T.Vector3();
  const hudA = document.createElement('div'); hudA.className = 'lua-av'; hudA.hidden = true;
  hudA.innerHTML = `<div class="lua-vidas" aria-label="Vidas"></div><div class="lua-ataque"></div>
    <div class="lua-chefe" hidden><b>👑 Rei Alien</b><div><i></i></div></div>
    <div class="lua-missao" hidden><b>🍦 Missão: salvar o sorveteiro</b><span class="lua-pistas"></span><div class="lua-bussola"><i>➤</i><span></span></div></div><div class="lua-dano"></div>`;
  raiz.append(hudA);
  function hudVidas() { hudA.querySelector('.lua-vidas').textContent = '❤️'.repeat(Math.max(0, vidas)) + '🤍'.repeat(Math.max(0, 5 - vidas)); }
  hudVidas();
  function armar(v) { arma = v; $('.lua-mira').classList.toggle('arma', v); montaBarra(); }
  /* alienígena (o rei é maior, roxo e de coroa) */
  function criaAlien(esc = 1, rei = false) {
    const g = new T.Group(), M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .45, ...o });
    const pele = M(rei ? '#b06bff' : '#5ef2b4', { emissive: rei ? '#3a1070' : '#0b5a3a', emissiveIntensity: .35 });
    const corpo = new T.Mesh(new T.CapsuleGeometry(.28, .4, 6, 14), pele); corpo.position.y = .75; g.add(corpo);
    const cab = new T.Mesh(new T.SphereGeometry(.38, 22, 16), pele); cab.position.y = 1.35; cab.scale.set(1.15, .95, 1); g.add(cab);
    const preto = M('#101018', { roughness: .2 }), br = M('#ffffff', { emissive: '#ffffff', emissiveIntensity: .8 });
    [-.15, 0, .15].forEach((x, i) => { const o = new T.Mesh(new T.SphereGeometry(i === 1 ? .1 : .08, 12, 10), preto); o.position.set(x, 1.4 + (i === 1 ? .08 : 0), -.32); o.scale.z = .6; g.add(o); const b = new T.Mesh(new T.SphereGeometry(.025, 8, 6), br); b.position.set(x + .025, 1.43 + (i === 1 ? .08 : 0), -.38); g.add(b); });
    const ant = new T.Mesh(new T.CylinderGeometry(.015, .015, .35, 6), pele); ant.position.set(0, 1.85, 0); g.add(ant);
    const bola = new T.Mesh(new T.SphereGeometry(.07, 10, 8), M('#ffef5a', { emissive: '#ffd400', emissiveIntensity: 1.2 })); bola.position.set(0, 2.05, 0); g.add(bola);
    for (const sx of [-1, 1]) { const b = new T.Mesh(new T.CapsuleGeometry(.07, .3, 4, 8), pele); b.position.set(sx * .36, .85, 0); b.rotation.z = sx * .5; g.add(b); }
    const disco = new T.Mesh(new T.CylinderGeometry(.55, .35, .12, 24), M('#c9d4e6', { metalness: .7, roughness: .25 })); disco.position.y = .25; g.add(disco);
    const anel = new T.Mesh(new T.TorusGeometry(.5, .04, 6, 24), M('#77ffff', { emissive: '#33ffff', emissiveIntensity: 1.5 })); anel.rotation.x = Math.PI / 2; anel.position.y = .25; g.add(anel);
    if (rei) { const ouro = M('#ffcc33', { metalness: .8, roughness: .25, emissive: '#6a4a00', emissiveIntensity: .4 });
      const coroa = new T.Mesh(new T.CylinderGeometry(.3, .26, .18, 16, 1, true), ouro); coroa.position.y = 1.72; g.add(coroa);
      for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, c = new T.Mesh(new T.ConeGeometry(.06, .18, 6), ouro); c.position.set(Math.cos(a) * .28, 1.88, Math.sin(a) * .28); g.add(c); }
      const capa = new T.Mesh(new T.CylinderGeometry(.3, .55, .9, 20, 1, true, -Math.PI * .4, Math.PI * .8), M('#ff3f8a', { side: T.DoubleSide })); capa.position.y = .8; g.add(capa); }
    g.scale.setScalar(esc); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); lua.add(g); g.userData.pele = pele; return g;
  }
  const descarta = o => { lua.remove(o); o.traverse(x => { if (x.isMesh && x.geometry !== geoBol && x.geometry !== geoOrb) { x.geometry.dispose(); } }); };
  function sirene() { for (let k = 0; k < 6; k++) setTimeout(() => tone(k % 2 ? 520 : 780, .18, 'square', .035), k * 200); }
  /* quem usa a classe Alien é amigo dos alienígenas: eles vêm visitar, dão oi e não atacam */
  const amigoAlien = () => classe === 'alien';
  let visitaT = 0;
  function comecaAtaque() {
    if (amigoAlien()) { ataque = true; const n = 3;
      legenda('👽 Visita dos alienígenas!', 'Eles viram que você também é alien e vieram dar oi. São seus amigos!'); setTimeout(() => legenda(''), 4200); tone(660, .15, 'triangle', .04); setTimeout(() => tone(880, .2, 'triangle', .04), 160);
      for (let i = 0; i < n; i++) { criaInimigo(i / n * Math.PI * 2 + Math.random() * .4, -1 - i); aliens[aliens.length - 1].amigo = true; }
      clearTimeout(visitaT); visitaT = setTimeout(() => { if (!vivo) return; for (let i = aliens.length - 1; i >= 0; i--) if (aliens[i].amigo && !aliens[i].preso) { descarta(aliens[i].g); aliens.splice(i, 1); }
        ataque = false; proxAtaque = 300; log('👽 Os alienígenas amigos voltaram para casa. Tchau!'); }, 22000);
      return; }
    ataque = true; const n = Math.min(7, 3 + Math.floor(tempoLua / 600));
    legenda('👾 Ataque alienígena!', ehToque ? 'Toque no 🫧 para prender os alienígenas em bolhas!' : 'Clique para soltar bolhas e prender os alienígenas!'); setTimeout(() => legenda(''), 3800); sirene(); armar(true);
    for (let i = 0; i < n; i++) criaInimigo(i / n * Math.PI * 2 + Math.random() * .4, -1 - i);
  }
  /* ataque que veio do servidor (o mesmo para todo mundo) */
  function ataqueDoServidor(A) { ataque = true; for (const a of A.aliens) { if (aliens.some(x => x.id === a.id)) continue; criaInimigo(a.ang, a.id, a.alvo, a.dist); if (A.presos && A.presos.includes(a.id)) prende(aliens[aliens.length - 1], true); }
    if (amigoAlien()) legenda('👾 Ataque alienígena!', 'Os alienígenas não atacam você (você é alien!), mas ajude a turma a prendê-los em bolhas.'); else legenda('👾 Ataque alienígena!', ehToque ? 'Toque no 🫧 para prender os alienígenas em bolhas!' : 'Clique para soltar bolhas e prender os alienígenas!'); setTimeout(() => legenda(''), 3800); sirene(); armar(true); }
  /* posição de cada criança na Lua (eu ou um amigo): os alienígenas voam em volta do seu alvo */
  const posDe = u => (!u || !rede || u === rede.eu || !outros[u]) ? _P : outros[u].A.g.position;
  function criaInimigo(ang, id = 0, alvo = '', dist = 0) { const g = criaAlien(1, false), P0 = posDe(alvo), up = upEm(P0).clone(), base = new T.Vector3(1, 0, 0).addScaledVector(up, -up.x).normalize();
    g.position.copy(P0).addScaledVector(base.clone().applyAxisAngle(up, ang), 20 + Math.random() * 8).addScaledVector(up, 18);
    aliens.push({ g, ang, base, id, alvo, dist: dist || 6.5 + Math.random() * 3.5, cd: 3 + Math.random() * 2.5, fase: Math.random() * 6, preso: 0 }); }
  const geoOrb = new T.SphereGeometry(.18, 12, 10), geoBol = new T.SphereGeometry(.28, 16, 12);
  const matBol = (op = .45) => new T.MeshStandardMaterial({ color: '#bff4ff', transparent: true, opacity: op, roughness: .05, metalness: .2, emissive: '#7fdfff', emissiveIntensity: .3, depthWrite: false });
  function atiraOrbe(de, vel, desvio = null, alvoP = null) { const P0 = alvoP || _P, alvo = P0.clone().addScaledVector(upEm(P0), .9); if (desvio) alvo.add(desvio); const v = alvo.sub(de).normalize().multiplyScalar(vel);
    const m = new T.Mesh(geoOrb, new T.MeshBasicMaterial({ color: '#ff3fd0' })); const gl = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#ff3fd0', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); gl.scale.setScalar(1.1); m.add(gl);
    m.position.copy(de); lua.add(m); orbes.push({ m, v, t: 0, meu: P0 === _P }); if (P0 === _P) tone(520, .06, 'square', .02); }
  /* (o tiro de cada classe fica mais abaixo, em atira) */
  /* ===== classes (compradas na loja do bunker): cada uma tem a sua arma ===== */
  const CLASSES = { alien: { n: 'Alien', ic: '👽', num: 1 }, ciborgue: { n: 'Ciborgue', ic: '🤖', num: 2 }, feiticeiro: { n: 'Feiticeiro', ic: '🧙', num: 3 }, anjo: { n: 'Anjo', ic: '😇', num: 4 },
    cacador: { n: 'Caçador', ic: '🗺️', num: 5, bt: ['⛏️', 'Pá'] }, medico: { n: 'Médico', ic: '🩺', num: 6, bt: ['💗', 'Remédio'] }, guardiao: { n: 'Guardião', ic: '🛡️', num: 7, bt: ['🔱', 'Lança'] }, fazendeiro: { n: 'Fazendeiro', ic: '🧑‍🌾', num: 8, bt: ['🍅', 'Tomate'] } };
  const CLASSE_NUM = ['', 'alien', 'ciborgue', 'feiticeiro', 'anjo', 'cacador', 'medico', 'guardiao', 'fazendeiro'];
  const LSK = 'lua_classes_' + usuario; const minhas = ls.get(LSK, { tem: [], usa: '' }) || { tem: [], usa: '' };
  let classe = CLASSES[minhas.usa] && (minhas.tem || []).includes(minhas.usa) ? minhas.usa : '';
  let ultEspecial = -1e9;
  /* arma na mão (primeira pessoa): fica presa na câmera */
  const armaG = new T.Group(); cam.add(armaG); armaG.position.set(.3, -.3, -.6); armaG.scale.setScalar(.55); armaG.visible = false;
  function montaArma() {
    armaG.clear(); const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .35, ...o }), add = (geo, mat, x, y, z) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); armaG.add(m); return m; };
    if (classe === 'ciborgue') { for (const sx of [-1.1, 0]) { const c = add(new T.CylinderGeometry(.06, .075, .36, 14), M('#9aa6b8', { metalness: .85 }), sx, 0, 0); c.rotation.x = Math.PI / 2; add(new T.TorusGeometry(.07, .015, 8, 16), M('#3fe0ff', { emissive: '#3fe0ff', emissiveIntensity: 1.6 }), sx, 0, -.18); add(new T.BoxGeometry(.12, .1, .16), M('#5b6474', { metalness: .7 }), sx, -.04, .1); } }
    else if (classe === 'feiticeiro') { const b = add(new T.CylinderGeometry(.018, .025, .7, 8), M('#7a4f2a'), 0, -.05, -.1); b.rotation.x = -1.1; const e = add(new T.OctahedronGeometry(.07, 0), M('#fff6a8', { emissive: '#ffe14a', emissiveIntensity: 2 }), 0, .12, -.36); e.userData.gira = 1;
      const sp = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#fff1a0', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); sp.scale.setScalar(.35); sp.position.set(0, .12, -.36); armaG.add(sp); }
    else if (classe === 'alien') { const c = add(new T.CylinderGeometry(.05, .09, .34, 16), M('#5ef2b4', { metalness: .4, emissive: '#1fbf88', emissiveIntensity: .5 }), 0, 0, -.05); c.rotation.x = Math.PI / 2;
      for (let k = 0; k < 3; k++) add(new T.TorusGeometry(.07 + k * .015, .012, 6, 18), M('#b06bff', { emissive: '#b06bff', emissiveIntensity: 1.4 }), 0, 0, -.12 - k * .06); add(new T.SphereGeometry(.06, 12, 10), M('#ffffff', { emissive: '#a7fff0', emissiveIntensity: 2 }), 0, 0, -.25); }
    else if (classe === 'anjo') { const ouro = M('#ffd96a', { metalness: .6, roughness: .25, emissive: '#ffb800', emissiveIntensity: .6 }); const arco = add(new T.TorusGeometry(.26, .018, 8, 30, Math.PI), ouro, 0, 0, -.2); arco.rotation.z = Math.PI / 2;
      const corda = add(new T.CylinderGeometry(.004, .004, .52, 4), M('#ffffff', { emissive: '#ffffff', emissiveIntensity: 1 }), -.02, 0, -.2); const fl = add(new T.CylinderGeometry(.01, .01, .45, 6), M('#fff6d0', { emissive: '#ffe9a0', emissiveIntensity: 1.2 }), .1, 0, -.25); fl.rotation.x = Math.PI / 2; add(new T.ConeGeometry(.03, .08, 8), ouro, .1, 0, -.5).rotation.x = -Math.PI / 2; }
    else if (classe === 'cacador') { const cabo = add(new T.CylinderGeometry(.022, .026, .8, 8), M('#9a6a3a'), 0, -.02, -.12); cabo.rotation.x = -1.25; const lam = add(new T.BoxGeometry(.2, .025, .24), M('#b8c2cc', { metalness: .8, roughness: .3 }), 0, -.15, -.5); lam.rotation.x = -.35; add(new T.TorusGeometry(.05, .014, 6, 14), M('#5a3a1a'), 0, .13, .25).rotation.y = Math.PI / 2; }
    else if (classe === 'medico') { const c = add(new T.CylinderGeometry(.06, .075, .32, 14), M('#ff8fc4'), 0, 0, -.05); c.rotation.x = Math.PI / 2; const br = M('#ffffff', { emissive: '#ffffff', emissiveIntensity: .4 }); add(new T.BoxGeometry(.03, .1, .1), br, 0, .08, -.05); add(new T.BoxGeometry(.03, .03, .2), br, 0, .08, -.05); add(new T.SphereGeometry(.085, 14, 10), M('#ff3b7a', { emissive: '#ff2a6a', emissiveIntensity: 1, transparent: true, opacity: .85 }), 0, 0, -.25); }
    else if (classe === 'guardiao') { const ouro = M('#ffd36a', { metalness: .7, roughness: .25, emissive: '#7a5200', emissiveIntensity: .4 }); const h = add(new T.CylinderGeometry(.018, .018, .9, 8), M('#8a5a2a'), .02, -.04, -.18); h.rotation.x = Math.PI / 2; add(new T.ConeGeometry(.05, .18, 10), ouro, .02, -.04, -.7).rotation.x = -Math.PI / 2; add(new T.TorusGeometry(.04, .012, 6, 12), ouro, .02, -.04, -.58); }
    else if (classe === 'fazendeiro') { const v = M('#3fbf6a', { metalness: .3, roughness: .4 }); const c = add(new T.CylinderGeometry(.09, .1, .18, 16), v, 0, -.04, -.08); const b = add(new T.CylinderGeometry(.012, .02, .26, 8), v, 0, .02, -.26); b.rotation.x = -1.1; add(new T.TorusGeometry(.07, .014, 6, 16), v, 0, .07, -.02).rotation.y = Math.PI / 2; add(new T.SphereGeometry(.05, 10, 8), M('#ff3b4e', { roughness: .35 }), .12, .06, -.2); }
    else { const c = add(new T.CylinderGeometry(.05, .07, .3, 14), M('#ffcf28'), 0, 0, -.04); c.rotation.x = Math.PI / 2; add(new T.SphereGeometry(.08, 14, 10), M('#bff4ff', { transparent: true, opacity: .7 }), 0, 0, -.22); }
  }
  montaArma();
  /* roupa de cada classe no astronauta (o meu e o dos amigos) */
  function vesteClasse(A, c) {
    if (A.classe === c) return; A.classe = c; if (A.extra) { A.g.remove(A.extra); } const x = new T.Group(); A.extra = x; A.g.add(x); if (!c) return;
    const M = (cor, o = {}) => new T.MeshStandardMaterial({ color: cor, roughness: .4, ...o }), add = (geo, mat, px, py, pz, pai = x) => { const m = new T.Mesh(geo, mat); m.position.set(px, py, pz); pai.add(m); return m; };
    if (c === 'alien') { for (const sx of [-.12, .12]) { add(new T.CylinderGeometry(.015, .015, .32, 6), M('#5ef2b4'), sx, 1.66, 0).rotation.z = -sx; add(new T.SphereGeometry(.05, 10, 8), M('#ffef5a', { emissive: '#ffd400', emissiveIntensity: 1.2 }), sx * 1.6, 1.82, 0); }
      for (const b of A.bracos) { const g2 = add(new T.CylinderGeometry(.05, .07, .26, 12), M('#5ef2b4', { emissive: '#1fbf88', emissiveIntensity: .6 }), 0, -.42, -.05, b); g2.rotation.x = Math.PI / 2; break; } }
    if (c === 'ciborgue') { for (const b of A.bracos) { const g2 = add(new T.CylinderGeometry(.07, .08, .3, 12), M('#9aa6b8', { metalness: .85 }), 0, -.45, -.06, b); g2.rotation.x = Math.PI / 2; add(new T.TorusGeometry(.07, .015, 6, 14), M('#3fe0ff', { emissive: '#3fe0ff', emissiveIntensity: 1.5 }), 0, -.45, -.22, b); }
      add(new T.BoxGeometry(.3, .06, .02), M('#ff3b4e', { emissive: '#ff1a2a', emissiveIntensity: 1.5 }), 0, 1.38, -.24); }
    if (c === 'feiticeiro') { add(new T.ConeGeometry(.28, .55, 18), M('#5a2a9a'), 0, 1.72, 0); add(new T.CylinderGeometry(.34, .34, .03, 20), M('#5a2a9a'), 0, 1.47, 0);
      for (let k = 0; k < 3; k++) add(new T.OctahedronGeometry(.04, 0), M('#ffe14a', { emissive: '#ffd400', emissiveIntensity: 1.2 }), Math.cos(k * 2) * .18, 1.6 + k * .1, Math.sin(k * 2) * .18);
      const b = A.bracos[1] || A.bracos[0]; add(new T.CylinderGeometry(.015, .02, .9, 8), M('#7a4f2a'), 0, -.3, 0, b); add(new T.OctahedronGeometry(.06, 0), M('#fff6a8', { emissive: '#ffe14a', emissiveIntensity: 2 }), 0, .17, 0, b); }
    if (c === 'anjo') { const aur = add(new T.TorusGeometry(.2, .03, 8, 28), M('#ffe27a', { emissive: '#ffd000', emissiveIntensity: 1.6 }), 0, 1.86, 0); aur.rotation.x = Math.PI / 2;
      const asaM = M('#ffffff', { emissive: '#fff4d8', emissiveIntensity: .5, side: T.DoubleSide }); for (const sx of [-1, 1]) { const asa = new T.Group(); asa.position.set(sx * .12, 1.15, .22); asa.rotation.y = sx * .5; x.add(asa); A.asas = (A.asas || []).concat(asa);
        for (let k = 0; k < 3; k++) { const p = new T.Mesh(new T.SphereGeometry(.28 - k * .05, 12, 8), asaM); p.scale.set(1.5, .55, .12); p.position.set(sx * (.3 + k * .18), .05 - k * .13, 0); p.rotation.z = sx * (.3 + k * .2); asa.add(p); } } }
    if (c === 'cacador') { const marrom = M('#8a5a2a'); add(new T.CylinderGeometry(.42, .42, .03, 24), marrom, 0, 1.6, 0); add(new T.CylinderGeometry(.21, .24, .2, 20), marrom, 0, 1.72, 0); add(new T.CylinderGeometry(.245, .245, .05, 20), M('#3a2410'), 0, 1.65, 0);
      const rolo = add(new T.CylinderGeometry(.06, .06, .42, 10), M('#f2dfb0'), 0, 1.22, .38); rolo.rotation.z = Math.PI / 2; add(new T.CylinderGeometry(.05, .05, .1, 10), M('#ffe14a', { emissive: '#ffd000', emissiveIntensity: 1.2 }), .24, .7, -.16);
      const b = A.bracos[1] || A.bracos[0]; add(new T.CylinderGeometry(.02, .02, .7, 6), M('#9a6a3a'), 0, -.35, -.05, b); add(new T.BoxGeometry(.16, .2, .03), M('#b8c2cc', { metalness: .8 }), 0, -.75, -.05, b); }
    if (c === 'medico') { const verm = M('#ff2a3a', { emissive: '#aa0010', emissiveIntensity: .4 }); add(new T.BoxGeometry(.24, .07, .07), verm, 0, 1.66, 0); add(new T.BoxGeometry(.07, .07, .24), verm, 0, 1.66, 0);
      add(new T.BoxGeometry(.06, .2, .02), verm, 0, .98, .39); add(new T.BoxGeometry(.2, .06, .02), verm, 0, .98, .39); const es = add(new T.TorusGeometry(.17, .015, 6, 24, Math.PI * 1.5), M('#5b6474', { metalness: .6 }), 0, 1.12, -.08); es.rotation.x = Math.PI / 2 - .3;
      const b = A.bracos[1] || A.bracos[0]; add(new T.BoxGeometry(.2, .16, .1), M('#ffffff'), 0, -.48, -.04, b); add(new T.BoxGeometry(.08, .03, .105), verm, 0, -.48, -.04, b); }
    if (c === 'guardiao') { const ouro = M('#ffd36a', { metalness: .7, roughness: .25, emissive: '#7a5200', emissiveIntensity: .4 }); add(new T.BoxGeometry(.06, .2, .5), M('#e8344e'), 0, 1.74, .02); add(new T.TorusGeometry(.29, .025, 6, 30, Math.PI), ouro, 0, 1.38, 0).rotation.y = Math.PI / 2;
      const e = A.bracos[0]; const esc = add(new T.CylinderGeometry(.24, .24, .04, 24), ouro, -.06, -.3, -.02, e); esc.rotation.z = Math.PI / 2; add(new T.TorusGeometry(.1, .025, 6, 16, Math.PI * 1.4), M('#ffffff', { emissive: '#bfe8ff', emissiveIntensity: .8 }), -.09, -.3, -.02, e).rotation.y = Math.PI / 2;
      const d = A.bracos[1] || e; add(new T.CylinderGeometry(.018, .018, 1.3, 8), M('#8a5a2a'), 0, -.2, -.05, d); add(new T.ConeGeometry(.045, .16, 10), ouro, 0, .53, -.05, d); }
    if (c === 'fazendeiro') { const palha = M('#f2d06b', { roughness: .9 }); add(new T.CylinderGeometry(.46, .46, .03, 26), palha, 0, 1.6, 0); add(new T.CylinderGeometry(.2, .23, .2, 20), palha, 0, 1.72, 0); add(new T.CylinderGeometry(.235, .235, .05, 20), M('#e8344e'), 0, 1.65, 0);
      for (const sx of [-.1, .1]) add(new T.BoxGeometry(.05, .4, .02), M('#3a6ad0'), sx, .92, -.25); const b = A.bracos[1] || A.bracos[0]; add(new T.CylinderGeometry(.08, .09, .16, 14), M('#3fbf6a', { metalness: .3 }), 0, -.5, -.08, b); add(new T.CylinderGeometry(.01, .015, .2, 6), M('#3fbf6a'), 0, -.46, -.22, b).rotation.x = -1; }
  }
  vesteClasse(EU, classe);
  function trocaClasse(c) { if (c && !(minhas.tem || []).includes(c)) { log(`🔒 Compre a classe ${CLASSES[c].n} na loja do bunker (embaixo da toalha do piquenique).`); return; }
    classe = c; minhas.usa = c; ls.set(LSK, minhas); montaArma(); vesteClasse(EU, c); montaBarra(); log(c ? `${CLASSES[c].ic} Agora você é ${CLASSES[c].n}!` : '🫧 Lança-bolhas comum');
    if (c !== 'cacador') mapaEl.hidden = true; const dc = DICA_CLASSE[c]; if (dc) { legenda(dc[0], dc[1]); setTimeout(() => legenda(''), 5200); } }
  /* acerta alienígenas, o Rei Alien e os núcleos das bases perto de um ponto; devolve true se acertou */
  const _hp = new T.Vector3();
  function acertaEm(p, raio, dano) {
    if (tplAcerta(p, raio)) return true;
    for (const a of aliens) { if (a.preso) continue; if (p.distanceTo(_hp.copy(a.g.position).addScaledVector(upEm(a.g.position), 1)) < raio) { prende(a); if (avOn() && a.id > 0) pede('prende', { id: a.id }); return true; } }
    if (chefe && p.distanceTo(_hp.copy(chefe.g.position).addScaledVector(castelo.up, 3)) < raio + 1.8) { chefe.ferido = .25; tone(300, .12, 'square', .05); if (avOn()) pede('acerta', { n: dano }); else { chefe.vida -= dano; atualizaChefe(); if (chefe.vida <= 0) venceChefe(); } return true; }
    for (const B of bases) { if (B.aberta) continue; B.nucleo.getWorldPosition(_hp); if (p.distanceTo(_hp) < raio + .4) { B.vida -= dano; B.nucleo.scale.setScalar(1.35); setTimeout(() => B.nucleo.scale.setScalar(1), 120); tone(420 - B.vida * 20, .1, 'square', .04); if (B.vida <= 0) abreBase(B); else log(`🛸 Núcleo da base: faltam ${B.vida}`); return true; } }
    return false;
  }
  const matLuz = () => new T.MeshBasicMaterial({ color: '#fff6a8', transparent: true, opacity: .95 });
  function disparo(origem, dir, tipo) {
    let m, vel = 17, raio = 1, dano = 1;
    if (tipo === 'luz') { m = new T.Mesh(new T.OctahedronGeometry(.16, 0), matLuz()); const sp = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#fff1a0', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); sp.scale.setScalar(1.2); m.add(sp); vel = 22; raio = 1.6; dano = 2; }
    else if (tipo === 'flecha') { m = new T.Group(); const c = new T.Mesh(new T.CylinderGeometry(.025, .025, .7, 6), matLuz()); c.rotation.x = Math.PI / 2; m.add(c); const p = new T.Mesh(new T.ConeGeometry(.07, .18, 8), new T.MeshBasicMaterial({ color: '#ffd96a' })); p.rotation.x = -Math.PI / 2; p.position.z = -.42; m.add(p); const sp = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#fff1c0', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); sp.scale.setScalar(.8); m.add(sp); m.quaternion.setFromUnitVectors(new T.Vector3(0, 0, -1), dir); m.material = { dispose() {} }; vel = 26; raio = 1.4; dano = 2; }
    else if (tipo === 'lanca') { m = new T.Group(); const c = new T.Mesh(new T.CylinderGeometry(.03, .03, .9, 6), new T.MeshBasicMaterial({ color: '#ffe9a0' })); c.rotation.x = Math.PI / 2; m.add(c); const p = new T.Mesh(new T.ConeGeometry(.08, .24, 8), new T.MeshBasicMaterial({ color: '#ffd36a' })); p.rotation.x = -Math.PI / 2; p.position.z = -.55; m.add(p); const sp = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#ffe27a', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); sp.scale.setScalar(1); m.add(sp); m.quaternion.setFromUnitVectors(new T.Vector3(0, 0, -1), dir); m.material = { dispose() {} }; vel = 20; raio = 1.4; dano = 2; }
    else if (tipo === 'terra') { m = new T.Mesh(new T.DodecahedronGeometry(.2, 0), new T.MeshStandardMaterial({ color: '#a8835a', roughness: 1 })); vel = 15; raio = 1.1; }
    else if (tipo === 'tomate') { m = new T.Mesh(new T.SphereGeometry(.17, 12, 10), new T.MeshStandardMaterial({ color: '#ff3b4e', roughness: .35 })); vel = 16; raio = 1.1; }
    else if (tipo === 'cura') { m = new T.Mesh(geoBol, new T.MeshStandardMaterial({ color: '#ffb3d6', transparent: true, opacity: .55, emissive: '#ff6aa8', emissiveIntensity: .5, depthWrite: false })); raio = 1.15; }
    else { m = new T.Mesh(geoBol, matBol()); if (tipo === 'ciborgue') raio = 1.2; }
    m.position.copy(origem); lua.add(m); bolhasT.push({ m, v: dir.clone().multiplyScalar(vel), t: 0, raio, dano, tipo });
  }
  function raioAlien(origem, dir) {
    let fim = 35; const p = new T.Vector3(); for (let s = 1; s <= 35; s += .5) { p.copy(origem).addScaledVector(dir, s); if (acertaEm(p, 1.3, 2)) { fim = s; break; } }
    const L = fim, feixe = new T.Mesh(new T.CylinderGeometry(.04, .09, L, 8, 1, true), new T.MeshBasicMaterial({ color: '#7dfff0', transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false }));
    feixe.position.copy(origem).addScaledVector(dir, L / 2); feixe.quaternion.setFromUnitVectors(EIXO_Y, dir); lua.add(feixe);
    const ondas = []; for (let k = 0; k < 3; k++) { const o = new T.Mesh(new T.TorusGeometry(.2, .02, 6, 24), new T.MeshBasicMaterial({ color: '#b06bff', transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false })); o.position.copy(origem).addScaledVector(dir, 1 + k * 1.2); o.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), dir); lua.add(o); ondas.push(o); }
    let t = 0; const anima = () => { t += 1 / 60; feixe.material.opacity = Math.max(0, .85 - t * 5); ondas.forEach((o, k) => { o.scale.setScalar(1 + t * 12 + k); o.material.opacity = Math.max(0, .8 - t * 4); });
      if (t < .3 && vivo) requestAnimationFrame(anima); else { lua.remove(feixe); feixe.geometry.dispose(); ondas.forEach(o => { lua.remove(o); o.geometry.dispose(); }); } }; anima();
    for (let k = 0; k < 4; k++) setTimeout(() => tone(1400 - k * 260, .07, k % 2 ? 'sawtooth' : 'sine', .03), k * 35);
  }
  function explosaoLuz() {
    const ag = performance.now(); if (ag - ultEspecial < 8000) { log(`✨ O feitiço de luz recarrega em ${Math.ceil((8000 - (ag - ultEspecial)) / 1000)}s`); return; } ultEspecial = ag;
    const centro = _P.clone().addScaledVector(eu.up, 1); let n = 0; for (const a of aliens) if (!a.preso && a.g.position.distanceTo(centro) < 9) { prende(a); if (avOn() && a.id > 0) pede('prende', { id: a.id }); n++; }
    for (const a of tpl.al) if (!a.preso && !a.foge && a.g.position.distanceTo(centro) < 9) tplAcerta(a.g.position.clone().addScaledVector(upEm(a.g.position), .9), .5);
    if (chefe && chefe.g.position.distanceTo(centro) < 14) acertaEm(chefe.g.position.clone().addScaledVector(castelo.up, 3), 1, 3);
    for (const B of bases) if (!B.aberta && B.nucleo.getWorldPosition(_hp).distanceTo(centro) < 9) acertaEm(_hp.clone(), .5, 3);
    const s = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#fff6a8', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); s.position.copy(centro); lua.add(s);
    let t = 0; const an = () => { t += 1 / 60; s.scale.setScalar(2 + t * 40); s.material.opacity = Math.max(0, 1 - t * 2.2); if (t < .5 && vivo) requestAnimationFrame(an); else lua.remove(s); }; an();
    [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => tone(f, .18, 'triangle', .05), i * 60)); log(n ? `✨ Explosão de luz! ${n} alienígena(s) presos` : '✨ Explosão de luz!');
  }
  function atira() {
    const agora = performance.now(), cd = classe === 'ciborgue' ? 170 : classe === 'alien' ? 380 : classe === 'feiticeiro' ? 300 : classe === 'anjo' ? 420 : classe === 'guardiao' ? 380 : 220;
    if (agora - ultTiro < cd || estado !== 'lua' || tun.on) return; ultTiro = agora;
    if (classe === 'cacador' && (tesPerto() || !(ataque || chefe || tpl.lad))) { cavar(); return; }
    const dir = new T.Vector3(); cam.getWorldDirection(dir); const rt = new T.Vector3().crossVectors(dir, cam.up).normalize();
    const base = cam.position.clone().addScaledVector(dir, .8).addScaledVector(cam.up, -.25);
    if (classe === 'ciborgue') { for (const s of [-1, 1]) disparo(base.clone().addScaledVector(rt, s * .45), dir, 'ciborgue'); [700, 900].forEach((f, i) => setTimeout(() => tone(f, .05, 'square', .03), i * 40)); }
    else if (classe === 'feiticeiro') { disparo(base, dir, 'luz'); tone(1175, .12, 'triangle', .04); setTimeout(() => tone(1568, .1, 'triangle', .03), 60); }
    else if (classe === 'alien') raioAlien(base, dir);
    else if (classe === 'anjo') { for (const s of [-.06, 0, .06]) disparo(base.clone(), dir.clone().addScaledVector(rt, s).normalize(), 'flecha'); [1319, 1568, 2093].forEach((f, i) => setTimeout(() => tone(f, .08, 'sine', .03), i * 40)); }
    else if (classe === 'guardiao') { disparo(base, dir, 'lanca'); tone(660, .08, 'triangle', .04); setTimeout(() => tone(990, .07, 'triangle', .03), 50); }
    else if (classe === 'cacador') { disparo(base, dir, 'terra'); tone(220, .06, 'triangle', .04); }
    else if (classe === 'fazendeiro') { disparo(base, dir, 'tomate'); tone(400, .06, 'sine', .04); }
    else if (classe === 'medico') { disparo(base, dir, 'cura'); tone(1047 + Math.random() * 200, .07, 'sine', .035); }
    else { disparo(base, dir, 'bolha'); tone(900 + Math.random() * 250, .06, 'sine', .035); }
    armaG.position.z = -.55; setTimeout(() => { armaG.position.z = -.6; }, 80);
  }
  function prende(a, quieto) { if (a.preso) return; a.preso = .001; a.bol = new T.Mesh(new T.SphereGeometry(1.25, 20, 14), matBol(.55)); a.bol.position.copy(a.g.position); lua.add(a.bol); if (!quieto) { tone(1250, .1, 'triangle', .05); setTimeout(() => tone(1600, .08, 'triangle', .04), 90); } }
  function leva() { if (invul > 0 || estado !== 'lua') return; invul = .9; vidas--; hudVidas(); const d = hudA.querySelector('.lua-dano'); d.classList.remove('on'); void d.offsetWidth; d.classList.add('on'); tone(140, .25, 'sawtooth', .06);
    if (vidas <= 0) derrota(); else log(`💥 Um alienígena te acertou! Restam ${vidas} ❤️`); }
  function derrota() { estado = 'derrota'; armar(false); legenda('💥 Os alienígenas te acertaram 5 vezes!', 'Voltando para a Terra para recuperar as forças…'); setTimeout(() => { estado = 'lua'; volta(resgateFeito ? { resgate: true } : null); }, 2600); }
  function fimAtaque(quem) { ataque = false; vidas = 5; hudVidas(); proxAtaque = 300; if (!chefe) armar(false); legenda(quem ? `🎉 A turma espantou os alienígenas!` : '🎉 Você espantou os alienígenas!', '❤️ Vidas recuperadas. O próximo ataque vem em 5 minutos.'); setTimeout(() => legenda(''), 3500); tone(880, .2, 'triangle', .05); }
  /* pistas do sorveteiro, no caminho da base até o castelo */
  const ANG_C = Math.acos(D_CAST.y), eixoC = new T.Vector3().crossVectors(EIXO_Y, D_CAST).normalize();
  const dirCaminho = (s, lado) => EIXO_Y.clone().applyAxisAngle(eixoC, ANG_C * s).addScaledVector(eixoC, lado).normalize();
  const PISTAS = [[.3, .05, '🍦', 'Uma casquinha de sorvete caída no chão da Lua! Tem pegadas de três dedos indo para longe…'], [.45, -.05, '🧢', 'O boné do sorveteiro! Alguém derrubou com muita pressa.'],
    [.6, .05, '👣', 'Pegadas de alienígena… e uma trilha de granulado colorido!'], [.75, -.04, '🪧', 'Uma placa em língua alien: “CASTELO DO REI ➜”. Dá para entender pelo desenho!'], [.88, .03, '🔔', 'O sininho do carrinho de sorvete! O castelo do Rei Alien está logo ali.']];
  hist.pistas = Array.isArray(hist.pistas) ? hist.pistas : [];
  const emojiTex = (e, cor = '#ffffff') => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = cor; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill(); x.font = '78px "Segoe UI Emoji","Apple Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, 64, 70); return canvasTex(T, c); };
  const pistas = PISTAS.map(([s, lado, e, txt], i) => { const d = dirCaminho(s, lado), g = new T.Group(); poeNoChao(g, d, eixoC);
    const ped = new T.Mesh(new T.CylinderGeometry(.5, .6, .4, 16), new T.MeshStandardMaterial({ color: '#ffe14a', emissive: '#7a5a00', emissiveIntensity: .4 })); ped.position.y = .2; g.add(ped);
    const sp = new T.Sprite(new T.SpriteMaterial({ map: emojiTex(e), transparent: true })); sp.scale.setScalar(1.3); sp.position.y = 1.3; g.add(sp);
    const feixe = new T.Mesh(new T.CylinderGeometry(.45, .45, 70, 12, 1, true), new T.MeshBasicMaterial({ color: '#ffe14a', transparent: true, opacity: .32, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); feixe.position.y = 35; g.add(feixe);
    lua.add(g); g.visible = false; return { g, sp, feixe, e, txt, i }; });
  /* castelo do Rei Alien */
  const castelo = (() => {
    const g = new T.Group(), up = D_CAST.clone(), centro = chaoPonto(D_CAST.clone()), praBase = EIXO_Y.clone().addScaledVector(up, -EIXO_Y.dot(up)).normalize();
    g.position.copy(centro); orienta(g, up, praBase); lua.add(g);
    const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .6, ...o });
    const pedra = M('#5b3c8f'), escuro = M('#3d2766'), rosa = M('#ff4fb8', { roughness: .4 }), verde = M('#5ef2b4', { emissive: '#1fbf88', emissiveIntensity: 1.2 });
    const add = (geo, mat, x, y, z, pai = g) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pai.add(m); return m; };
    add(new T.CylinderGeometry(23, 24, 1.2, 64), pedra, 0, .2, 0);
    const GATE = Math.PI;
    for (let k = 0; k < 24; k++) { const a = (k + .5) * Math.PI / 12; if (Math.abs(a - GATE) < .3) continue; const w = add(new T.BoxGeometry(5.3, 6, 1.3), escuro, Math.sin(a) * 20, 3.6, Math.cos(a) * 20); w.rotation.y = a;
      const faixa = add(new T.BoxGeometry(5.3, .25, 1.35), verde, Math.sin(a) * 20, 5.4, Math.cos(a) * 20); faixa.rotation.y = a; }
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6, x = Math.sin(a) * 20, z = Math.cos(a) * 20; add(new T.CylinderGeometry(2.2, 2.5, 12, 20), pedra, x, 6.6, z); add(new T.ConeGeometry(2.8, 5, 20), rosa, x, 15, z);
      for (let j = 0; j < 3; j++) add(new T.BoxGeometry(.5, .9, .2), verde, x + Math.sin(a + j * 2.1) * 2.25, 4 + j * 2.6, z + Math.cos(a + j * 2.1) * 2.25).lookAt(g.localToWorld(new T.Vector3(x * 2, 4 + j * 2.6, z * 2))); }
    for (const s of [-1, 1]) add(new T.CylinderGeometry(1.1, 1.3, 9, 16), pedra, Math.sin(GATE + s * .32) * 20, 5.1, Math.cos(GATE + s * .32) * 20);
    const arco = add(new T.BoxGeometry(14, 1.6, 1.6), escuro, 0, 9.4, -20);
    const grade = new T.Group(); g.add(grade); for (let k = 0; k < 9; k++) add(new T.CylinderGeometry(.12, .12, 8.2, 8), M('#8a8f96', { metalness: .8, roughness: .3 }), -4 + k, 4.6, -20, grade);
    add(new T.CylinderGeometry(5, 5.5, 16, 28), pedra, 0, 8.6, 7); add(new T.ConeGeometry(6, 7, 28), rosa, 0, 20, 7);
    const ponta = add(new T.OctahedronGeometry(1.5, 0), verde, 0, 25.5, 7); ponta.scale.y = 2;
    const placaT = canvasTex(T, (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#2a1650'; x.fillRect(0, 0, 512, 128); x.fillStyle = '#5ef2b4'; x.font = 'bold 52px sans-serif'; x.textAlign = 'center'; x.fillText('👑 CASTELO DO REI ALIEN', 256, 82); return c; })());
    const placa = add(new T.PlaneGeometry(9, 2.25), new T.MeshBasicMaterial({ map: placaT }), 0, 11.6, -20.85); placa.rotation.y = Math.PI;
    const luz = new T.PointLight('#5ef2b4', 30, 40, 1.4); luz.position.set(0, 12, 0); g.add(luz);
    /* jaula do sorveteiro */
    const jaula = new T.Group(); jaula.position.set(0, .8, -6); g.add(jaula); const barras = new T.Group(); jaula.add(barras);
    const mj = M('#77ffff', { emissive: '#33ffff', emissiveIntensity: 1.2, metalness: .5 }); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; add(new T.CylinderGeometry(.05, .05, 2.6, 6), mj, Math.sin(a) * 1.2, 1.3, Math.cos(a) * 1.2, barras); }
    add(new T.CylinderGeometry(1.35, 1.35, .15, 24), mj, 0, 2.65, 0, barras); add(new T.CylinderGeometry(1.4, 1.4, .2, 24), escuro, 0, 0, 0, jaula);
    let vend = null; const poeVend = () => { if (vend || !ctx.av) return; try { vend = ctx.av.sorveteiro(); vend.g.position.set(0, .1, 0); vend.g.rotation.y = Math.PI; jaula.add(vend.g); if (ctx.av.chorando && hist.etapa < 3) vend.choro = ctx.av.chorando(vend); } catch (e) { vend = null; } }; if (hist.etapa === 2) poeVend();
    if (hist.etapa >= 3) barras.visible = false;
    const _l = new T.Vector3(), cx = new T.Vector3(), cz = new T.Vector3(); g.updateMatrixWorld(); cx.set(1, 0, 0).transformDirection(g.matrixWorld); cz.set(0, 0, 1).transformDirection(g.matrixWorld);
    const local = p => { _l.copy(p).sub(centro); return { x: _l.dot(cx), z: _l.dot(cz), y: _l.dot(up) }; };
    return { g, up, centro, cx, cz, jaula, barras, grade, local, poeVend, get vend() { return vend; },
      paraMundo(x, y, z) { return centro.clone().addScaledVector(cx, x).addScaledVector(up, y).addScaledVector(cz, z); },
      /* não atravessa as muralhas (a não ser voando bem alto) nem a torre do meio */
      colide() { const L = local(_P); if (Math.abs(L.x) > 30 || Math.abs(L.z) > 30 || L.y > 7) return; const r = Math.hypot(L.x, L.z), a = Math.atan2(L.x, L.z);
        let nx = L.x, nz = L.z; const portao = Math.abs(((a - GATE + Math.PI * 3) % (Math.PI * 2)) - Math.PI) < .33 && !(grade.visible);
        if (r > 19.1 && r < 20.9 && !portao) { const alvoR = r < 20 ? 19.1 : 20.9; nx = L.x / r * alvoR; nz = L.z / r * alvoR; }
        const dk = Math.hypot(L.x, L.z - 7); if (dk < 5.6) { nx = L.x / dk * 5.6; nz = 7 + (L.z - 7) / dk * 5.6; }
        if (nx !== L.x || nz !== L.z) { const p = centro.clone().addScaledVector(cx, nx).addScaledVector(cz, nz).addScaledVector(up, L.y); eu.x = p.x; eu.y = p.y; eu.z = p.z; } } };
  })();
  castelo.grade.visible = !missao();
  function comecaChefe(vida = 12) {
    if (chefe) { chefe.vida = vida; atualizaChefe(); return; }
    chefe = { g: criaAlien(3, true), vida, cd: 2.5, cdM: 12, ang: 0, ferido: 0 }; chefe.g.position.copy(castelo.paraMundo(0, 14, 0));
    hudA.querySelector('.lua-chefe').hidden = false; atualizaChefe(); armar(true); proxAtaque = 300;
    legenda('👑 O Rei Alien apareceu!', 'Prenda ele em 12 bolhas para libertar o sorveteiro!'); setTimeout(() => legenda(''), 4200);
    [392, 523, 659, 784].forEach((f, i) => setTimeout(() => tone(f, .2, 'sawtooth', .04), i * 160));
  }
  function atualizaChefe() { hudA.querySelector('.lua-chefe i').style.width = (chefe ? chefe.vida / 12 * 100 : 0) + '%'; }
  function venceChefe(quem) {
    if (!chefe) { resgateFeito = true; castelo.barras.visible = false; return; }
    const c = chefe; chefe = null; hudA.querySelector('.lua-chefe').hidden = true; c.g.userData.pele.emissiveIntensity = .35;
    const bol = new T.Mesh(new T.SphereGeometry(3.6, 24, 16), matBol(.5)); lua.add(bol); let t = 0;
    const voa = () => { t += 1 / 60; const u = upEm(c.g.position); c.g.position.addScaledVector(u, .06); c.g.rotation.y += .05; bol.position.copy(c.g.position).addScaledVector(u, 3); bol.material.opacity = Math.max(0, .5 - t * .08); if (t < 6 && vivo) requestAnimationFrame(voa); else { descarta(c.g); lua.remove(bol); } }; voa();
    for (const a of aliens) if (!a.preso) prende(a);
    castelo.barras.visible = false; resgateFeito = true; hist.etapa = 3; salvaHist(); armar(false); ataque = false; proxAtaque = 300;
    legenda(quem ? `🎉 ${quem} prendeu o Rei Alien! O sorveteiro está salvo!` : '🎉 Você salvou o sorveteiro!', 'Agora é levar ele de volta para o parque!'); [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .25, 'triangle', .05), i * 150));
    const v = $('[data-l="voltar"]'); v.textContent = '🍦 Levar o sorveteiro para a Terra'; v.classList.add('amarelo');
  }
  function proximoAlvo() { const p = castelo.centro.distanceTo(_P) > 45 && pistas.find(x => !hist.pistas[x.i]); return p ? { pos: p.g.position, nome: `Pista ${p.i + 1} de 5` } : { pos: castelo.centro, nome: 'Castelo do Rei Alien' }; }
  /* ================= classes novas: caçador de tesouros, médico, guardião do templo e fazendeiro ================= */
  let srvOff = 0; const agoraS = () => Date.now() + srvOff;
  const est2 = document.createElement('style'); est2.textContent = `
.lua-tes{background:rgba(70,40,10,.75);border:2px solid #ffcf6a;padding:5px 10px;border-radius:12px;display:flex;align-items:center;gap:6px;max-width:230px}
.lua-tes i{display:inline-block;font-style:normal;font-size:22px;color:#ffcf6a;transition:transform .15s}
.lua-tpl{background:rgba(40,20,90,.75);border:2px solid #c9b8ff;padding:5px 10px;border-radius:12px;max-width:250px}
.lua-mapa{position:absolute;inset:0;display:grid;place-items:center;z-index:6;background:rgba(10,5,20,.45)}
.lua-mapa>div{background:radial-gradient(#fbecc8,#e9cf98);color:#4a2a10;border-radius:18px;padding:12px;box-shadow:0 10px 40px #000a,inset 0 0 30px #b9874a;display:flex;flex-direction:column;align-items:center;gap:8px;font:800 18px Nunito,system-ui,sans-serif;max-width:94vw}
.lua-mapa canvas{width:min(340px,78vw,62vh);height:min(340px,78vw,62vh);border-radius:50%}
.lua-mapa button,.lua-tun button{border:none;border-radius:999px;padding:10px 18px;font:900 17px Nunito,system-ui,sans-serif;background:#8a4dff;color:#fff;cursor:pointer;min-height:44px}
.lua-tun{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:8px;align-items:center;z-index:4;background:rgba(20,10,30,.6);padding:6px 10px;border-radius:999px;font:900 17px Nunito,system-ui,sans-serif;color:#ffe9a0}
.lua-tun button.off{background:#555}`;
  raiz.append(est2);
  hudA.insertAdjacentHTML('beforeend', '<div class="lua-tes" hidden><i>➤</i><span></span></div><div class="lua-tpl" hidden></div>');
  const tesHud = hudA.querySelector('.lua-tes'), tplHud = hudA.querySelector('.lua-tpl');
  const LSC2 = () => { ls.set(LSC, nCristais); montaBarra(); };
  const ganha = (n, txt, sub) => { nCristais += n; LSC2(); legenda(txt, sub); setTimeout(() => legenda(''), 3800); [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => tone(f, .12, 'triangle', .05), i * 80)); };
  const _q = new T.Vector3(), _pv = new T.Vector3(), _ax = new T.Vector3();
  const praBaseDe = up => EIXO_Y.clone().addScaledVector(up, -EIXO_Y.dot(up)).normalize();
  /* um lugar com eixos próprios no chão da esfera (templo e fazenda) */
  function lugar(D) { const up = D.clone(), O = chaoPonto(D.clone()), g = new T.Group(); g.position.copy(O); orienta(g, up, praBaseDe(up)); lua.add(g); g.updateMatrixWorld();
    const ex = new T.Vector3(1, 0, 0).transformDirection(g.matrixWorld), ez = new T.Vector3(0, 0, 1).transformDirection(g.matrixWorld), _l = new T.Vector3();
    return { g, up, O, ex, ez, local(p) { _l.copy(p).sub(O); return { x: _l.dot(ex), y: _l.dot(up), z: _l.dot(ez) }; }, mundo(x, y, z, a = new T.Vector3()) { return a.copy(O).addScaledVector(ex, x).addScaledVector(up, y).addScaledVector(ez, z); } }; }
  const textoTex = (txt, w = 512, h = 128, fundo = '#2a1650', cor = '#ffe9a0') => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = fundo; x.beginPath(); x.roundRect ? x.roundRect(4, 4, w - 8, h - 8, 26) : x.rect(4, 4, w - 8, h - 8); x.fill(); x.lineWidth = 6; x.strokeStyle = cor; x.stroke(); x.fillStyle = cor; x.font = `900 ${Math.round(h * .42)}px Nunito,"Segoe UI Emoji",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2 + 3, w - 30); return canvasTex(T, c); };
  /* placas na beirada do planalto apontando para o templo e a fazenda */
  for (const [D, txt] of [[D_TEMP, '🏛️ Templo'], [D_FAZ, '🌱 Fazenda']]) { const h = new T.Vector3(D.x, 0, D.z).normalize(), g = new T.Group(); g.position.set(h.x * (PLAN - 3), 0, h.z * (PLAN - 3)); g.lookAt(h.x * PLAN * 2, 0, h.z * PLAN * 2); lua.add(g);
    const poste = new T.Mesh(new T.CylinderGeometry(.07, .09, 2.4, 8), new T.MeshStandardMaterial({ color: '#8a5a2a' })); poste.position.y = 1.2; g.add(poste);
    const tx = textoTex(txt + ' ➜', 512, 128, '#fff4d8', '#5a2a10'); for (const s of [1, -1]) { const p = new T.Mesh(new T.PlaneGeometry(2.2, .55), new T.MeshBasicMaterial({ map: tx })); p.position.set(0, 2.15, s * .03); if (s < 0) p.rotation.y = Math.PI; g.add(p); } }

  /* ---------------- 🏛️ Templo da Lua (o Guardião protege o cristal dos alienígenas ladrões) ---------------- */
  const templo = (() => {
    const L = lugar(D_TEMP), g = L.g, M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .45, ...o });
    const marmore = M('#f6f0ff', { roughness: .3 }), lilas = M('#b9a4ff'), ouro = M('#ffd36a', { metalness: .7, roughness: .25, emissive: '#7a5200', emissiveIntensity: .35 });
    const add = (geo, mat, x, y, z, pai = g) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pai.add(m); return m; };
    add(new T.CylinderGeometry(12.5, 13, .6, 48), lilas, 0, -.2, 0); add(new T.CylinderGeometry(10.6, 11, .5, 48), marmore, 0, -.05, 0);
    const COL = [];
    for (let k = 0; k < 10; k++) { const a = (k + .5) / 10 * Math.PI * 2, x = Math.sin(a) * 8, z = Math.cos(a) * 8; COL.push([x, z]);
      add(new T.BoxGeometry(1.4, .4, 1.4), marmore, x, .4, z); add(new T.CylinderGeometry(.5, .58, 6.4, 18), marmore, x, 3.6, z); add(new T.BoxGeometry(1.3, .35, 1.3), ouro, x, 6.95, z);
      for (let j = 0; j < 3; j++) add(new T.TorusGeometry(.53, .05, 6, 18), ouro, x, 1.4 + j * 2.2, z).rotation.x = Math.PI / 2; }
    const anel = add(new T.TorusGeometry(8, .5, 10, 56), marmore, 0, 7.4, 0); anel.rotation.x = Math.PI / 2;
    const anel2 = add(new T.TorusGeometry(8, .18, 8, 56), ouro, 0, 7.95, 0); anel2.rotation.x = Math.PI / 2;
    const cupula = add(new T.SphereGeometry(8.1, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), M('#cbb8ff', { transparent: true, opacity: .32, roughness: .08, metalness: .2, side: T.DoubleSide, depthWrite: false }), 0, 7.6, 0); cupula.castShadow = false;
    add(new T.ConeGeometry(.4, 2, 12), ouro, 0, 16.6, 0);
    const lua2 = add(new T.TorusGeometry(.9, .22, 10, 28, Math.PI * 1.3), ouro, 0, 18.4, 0); lua2.rotation.z = .6;
    /* altar e o Cristal da Lua */
    add(new T.CylinderGeometry(2.3, 2.5, .5, 32), lilas, 0, .25, 0); add(new T.CylinderGeometry(1.5, 1.7, .5, 32), marmore, 0, .75, 0); add(new T.CylinderGeometry(.5, .6, 1.4, 16), ouro, 0, 1.7, 0);
    const cristal = add(new T.OctahedronGeometry(.85, 0), M('#aef0ff', { emissive: '#6fd8ff', emissiveIntensity: 1.6, roughness: .1, metalness: .1, flatShading: true }), 0, 3.6, 0); cristal.scale.y = 1.6;
    const brilhoC = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#bfeaff', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); brilhoC.scale.setScalar(5); brilhoC.position.set(0, 3.6, 0); g.add(brilhoC);
    const feixe = new T.Mesh(new T.CylinderGeometry(.7, .7, 140, 14, 1, true), new T.MeshBasicMaterial({ color: '#c8b4ff', transparent: true, opacity: .16, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); feixe.position.y = 72; g.add(feixe);
    /* braseiros na entrada */
    const chamas = []; for (const s of [-1, 1]) { add(new T.CylinderGeometry(.12, .16, 1.3, 10), ouro, s * 3, .65, -11); add(new T.CylinderGeometry(.5, .25, .4, 14), ouro, s * 3, 1.45, -11);
      const f = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#ffb347', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); f.scale.setScalar(1.6); f.position.set(s * 3, 2, -11); g.add(f); chamas.push(f); }
    const placa = add(new T.PlaneGeometry(7, 1.75), new T.MeshBasicMaterial({ map: textoTex('🏛️ TEMPLO DA LUA', 512, 128, '#3a2470', '#ffe9a0') }), 0, 9.1, -8.2); placa.rotation.y = Math.PI; placa.castShadow = false;
    return { ...L, cristal, brilhoC, feixe, chamas, temCristal: true,
      colide() { const q = L.local(_P); if (Math.abs(q.x) > 16 || Math.abs(q.z) > 16 || q.y > 8) return; let nx = q.x, nz = q.z;
        for (const [cx, cz] of COL) { const d = Math.hypot(nx - cx, nz - cz); if (d < .95) { nx = cx + (nx - cx) / (d || 1) * .95; nz = cz + (nz - cz) / (d || 1) * .95; } }
        const r = Math.hypot(nx, nz); if (r < 2.5 && q.y < 3) { nx = nx / (r || 1) * 2.5; nz = nz / (r || 1) * 2.5; }
        if (nx !== q.x || nz !== q.z) { L.mundo(nx, q.y, nz, _q); eu.x = _q.x; eu.y = _q.y; eu.z = _q.z; } } };
  })();
  /* ladrões do templo: a mesma cena para todo mundo (o servidor decide quando vêm e quem prendeu) */
  const TPL_DUR = 50000, tpl = { lad: null, prox: 0, volta: 0, al: [], pediuR: 0, tick: 0, aviso: '' };
  const tplOn = () => !!(rede && rede.conectado());
  function tplLadroes(lad) { tplLimpa(); tpl.lad = lad; for (const a of lad.a) { const g = criaAlien(.9, false); const saco = new T.Mesh(new T.SphereGeometry(.32, 12, 10), new T.MeshStandardMaterial({ color: '#a8743a', roughness: .9 })); saco.position.set(.42, .9, .15); g.add(saco);
      tpl.al.push({ id: a.id, ang: a.ang, g, preso: 0, bol: null }); if ((lad.presos || []).includes(a.id)) tplPrende(tpl.al[tpl.al.length - 1], true); }
    if (templo.local(_P).y < 40 && _P.distanceTo(templo.O) < 60) { legenda('🏛️ Ladrões no templo!', 'Prenda os alienígenas antes que eles peguem o Cristal da Lua!'); setTimeout(() => legenda(''), 3800); sirene(); armar(true); } }
  function tplLimpa() { for (const a of tpl.al) { descarta(a.g); if (a.bol) lua.remove(a.bol); } tpl.al.length = 0; tpl.lad = null; }
  function tplPrende(a, quieto) { if (a.preso) return; a.preso = .001; a.bol = new T.Mesh(new T.SphereGeometry(1.15, 18, 12), matBol(.55)); a.bol.position.copy(a.g.position); lua.add(a.bol); if (!quieto) { tone(1250, .1, 'triangle', .05); setTimeout(() => tone(1600, .08, 'triangle', .04), 90); } }
  function tplAcerta(p, raio) { if (!tpl.lad) return false; for (const a of tpl.al) { if (a.preso) continue; if (p.distanceTo(_hp.copy(a.g.position).addScaledVector(upEm(a.g.position), .9)) < raio) { tplPrende(a); if (tplOn()) rede.enviar({ t: 'lua_tpl', ev: 'prende', lid: tpl.lad.id, id: a.id }); else if (tpl.al.every(x => x.preso)) tplSalvo(); return true; } } return false; }
  function tplSalvo(quem) { for (const a of tpl.al) tplPrende(a, true); const lad = tpl.lad; tpl.lad = null; setTimeout(() => { if (!tpl.lad) tplLimpa(); }, 4200);
    if (!tplOn()) tpl.prox = Date.now() + 120000;
    if (_P.distanceTo(templo.O) < 50 && lad) ganha(5, quem ? `🏛️ ${quem} salvou o Cristal da Lua! +5 💎` : '🏛️ Você salvou o Cristal da Lua! +5 💎', 'Os ladrões foram presos nas bolhas.'); }
  function tplRoubou(volta) { tpl.volta = volta; templo.temCristal = false; const lad = tpl.lad; tpl.lad = null;
    for (const a of tpl.al) if (!a.preso) a.foge = 1; setTimeout(() => { if (!tpl.lad) tplLimpa(); }, 6000);
    if (lad && _P.distanceTo(templo.O) < 60) { legenda('😢 Os ladrões levaram o Cristal da Lua!', 'Não tem problema: ele volta daqui a 1 minuto.'); setTimeout(() => legenda(''), 4200); tone(200, .4, 'sawtooth', .04); } }
  function tplQuadro(dt, tS) {
    const ag = agoraS(), perto = _P.distanceTo(templo.O) < 32, guarda = classe === 'guardiao' && perto && estado === 'lua';
    if (!templo.temCristal && ag >= tpl.volta) { templo.temCristal = true; if (_P.distanceTo(templo.O) < 60) log('💎 O Cristal da Lua voltou para o altar!'); }
    templo.cristal.visible = templo.brilhoC.visible = templo.feixe.visible = templo.temCristal;
    templo.cristal.rotation.y += dt * .8; templo.cristal.position.y = 3.6 + Math.sin(tS * 1.4) * .15; templo.brilhoC.material.opacity = .7 + Math.sin(tS * 3) * .2;
    templo.chamas.forEach((f, i) => f.scale.setScalar(1.4 + Math.sin(tS * 13 + i * 2) * .2 + Math.random() * .15));
    /* aviso quando chega no templo */
    const av = !perto ? '' : classe === 'guardiao' ? 'g' : 'v'; if (av !== tpl.aviso) { tpl.aviso = av;
      if (av === 'g') { legenda('🛡️ Você é o Guardião do Templo!', 'Alienígenas ladrões vão tentar pegar o Cristal da Lua. Prenda eles!'); setTimeout(() => legenda(''), 5000); }
      else if (av === 'v') { legenda('🏛️ Templo da Lua', 'Um Guardião 🛡️ protege o cristal. (A classe fica na loja do bunker.)'); setTimeout(() => legenda(''), 4500); } }
    /* o guardião no templo chama os ladrões (o servidor decide a hora) */
    if (guarda) { tpl.tick -= dt; if (tpl.tick <= 0) { tpl.tick = 3;
      if (tplOn()) rede.enviar({ t: 'lua_tpl', ev: 'tick' });
      else { const n = Date.now(); if (!tpl.prox) tpl.prox = n + 15000; else if (!tpl.lad && n >= tpl.prox && n >= tpl.volta) { const k = 3 + Math.floor(Math.random() * 2); tplLadroes({ id: 1, t0: n, a: Array.from({ length: k }, (_, j) => ({ id: j + 1, ang: j / k * 6.28 + Math.random() * .8 })), presos: [] }); } } } }
    /* HUD */
    const mostra = !!tpl.lad || guarda; tplHud.hidden = !mostra;
    if (tpl.lad) { const f = tpl.al.filter(a => !a.preso).length, s = Math.max(0, Math.ceil((tpl.lad.t0 + TPL_DUR - ag) / 1000)); tplHud.textContent = `🏛️ Ladrões no templo! Faltam ${f} · ${s}s`; }
    else if (guarda) { const s = Math.max(0, Math.ceil((Math.max(tpl.prox, tpl.volta) - ag) / 1000)); tplHud.textContent = !templo.temCristal ? `🛡️ O cristal volta em ${s}s` : tpl.prox ? `🛡️ Guardando o templo · ladrões em ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '🛡️ Guardando o templo'; }
    /* os ladrões voam até o cristal */
    for (const a of tpl.al) { const g = a.g;
      if (a.preso) { a.preso += dt; const u2 = upEm(g.position).clone(); g.position.addScaledVector(u2, dt * 2.2); g.rotateY(dt * 2); a.bol.position.copy(g.position).addScaledVector(u2, 1); a.bol.material.opacity = Math.max(0, .55 - a.preso * .13); continue; }
      if (a.foge) { a.foge += dt; g.position.addScaledVector(templo.up, dt * 6); g.rotateY(dt * 3); continue; }
      const k = tpl.lad ? Math.max(0, Math.min(1, (ag - tpl.lad.t0) / TPL_DUR)) : 1, e = k * k * (3 - 2 * k), R0 = 32 * (1 - e) + 1.4 * e;
      templo.mundo(Math.sin(a.ang + k * 1.5) * R0, 16 * (1 - e) + 4 * e + Math.sin(tS * 2 + a.ang) * .3, Math.cos(a.ang + k * 1.5) * R0, g.position);
      orienta(g, templo.up, _t.copy(templo.O).sub(g.position));
      if (k >= 1 && tpl.lad) { if (!tplOn()) tplRoubou(Date.now() + 60000); else if (performance.now() - tpl.pediuR > 3000) { tpl.pediuR = performance.now(); rede.enviar({ t: 'lua_tpl', ev: 'roubou', lid: tpl.lad.id }); } } }
  }
  /* 🛡️ escudo do guardião */
  const esc = { t: 0, cd: -1e9, m: new T.Mesh(new T.SphereGeometry(3, 28, 18), new T.MeshStandardMaterial({ color: '#ffe27a', transparent: true, opacity: .22, emissive: '#ffcc33', emissiveIntensity: .6, depthWrite: false, side: T.DoubleSide })) };
  esc.m.visible = false; lua.add(esc.m);
  function escudo() { const ag = performance.now(); if (ag - esc.cd < 14000) { log(`🛡️ O escudo recarrega em ${Math.ceil((14000 - (ag - esc.cd)) / 1000)}s`); return; } esc.cd = ag; esc.t = 7; [523, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .16, 'triangle', .05), i * 70)); log('🛡️ Escudo de luz! Nada te acerta por 7 segundos'); }

  /* ---------------- 🩺 Médico: cura a si mesmo devagarinho e cura a turma toda de uma vez ---------------- */
  const med = { cd: -1e9, regen: 0 };
  function curar() { const ag = performance.now(); if (ag - med.cd < 10000) { log(`💖 A cura recarrega em ${Math.ceil((10000 - (ag - med.cd)) / 1000)}s`); return; } med.cd = ag;
    vidas = 5; hudVidas(); const para = []; for (const u in outros) if (outros[u].A.g.position.distanceTo(_P) < 12) para.push(u);
    if (para.length && rede && rede.conectado()) rede.enviar({ t: 'lua_cura', para });
    brilhoCura(_P); [659, 880, 1175, 1319].forEach((f, i) => setTimeout(() => tone(f, .14, 'sine', .05), i * 70));
    log(para.length ? `💖 Você curou você e ${para.length} amigo(s)!` : '💖 Vidas cheias de novo!'); }
  function brilhoCura(P) { const u = upEm(P), c = P.clone().addScaledVector(u, 1); const f = P.clone().addScaledVector(eu.f, 1.4).addScaledVector(u, .3); poeira(f.x, f.y, f.z, 10, '#ff7ab8', 1.2); poeira(f.x, f.y, f.z, 6, '#7dff9a', 1);
    const s = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#ff9ad0', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); s.position.copy(c); lua.add(s);
    let t = 0; const an = () => { t += 1 / 60; s.scale.setScalar(1 + t * 18); s.material.opacity = Math.max(0, 1 - t * 2); if (t < .5 && vivo) requestAnimationFrame(an); else { lua.remove(s); s.material.dispose(); } }; an(); }
  /* corações em cima dos amigos (só o médico vê) */
  function coracoes(o, n) { if (o.vidN === n) return; o.vidN = n; if (o.vidS) { o.A.g.remove(o.vidS); o.vidS.material.map.dispose(); o.vidS.material.dispose(); o.vidS = null; } if (n == null) return;
    const c = document.createElement('canvas'); c.width = 320; c.height = 64; const x = c.getContext('2d'); x.font = '44px "Segoe UI Emoji","Apple Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText((n <= 2 ? '🆘' : '') + '❤️'.repeat(Math.max(0, n)) + '🤍'.repeat(Math.max(0, 5 - n)), 160, 34);
    o.vidS = new T.Sprite(new T.SpriteMaterial({ map: canvasTex(T, c), transparent: true, depthWrite: false })); o.vidS.scale.set(1.5, .3, 1); o.vidS.position.y = 2.32; o.A.g.add(o.vidS); }

  /* ---------------- 🗺️ Caçador de tesouros: pá, mapa e lanterna; cava no X e desce para túneis com baús ---------------- */
  const LST = 'lua_tes_' + usuario, TES_VOLTA = 600000; let tesCav = ls.get(LST, {}) || {};
  const TES = []; { const r = rng(404); let tent = 0; while (TES.length < 12 && tent++ < 5000) { const d = dirAleatoria(r), th = Math.acos(d.y); if (th > .8 || d.angleTo(D_CAST) < .2 || d.angleTo(D_TEMP) < .12 || d.angleTo(D_FAZ) < .12 || TES.some(q => q.d.angleTo(d) < .08)) continue;
      const pos = chaoPonto(d.clone()), g = new T.Group(); poeNoChao(g, d.clone(), eixoC); lua.add(g);
      const xM = new T.MeshStandardMaterial({ color: '#ff3b3b', emissive: '#c00000', emissiveIntensity: .7 }); for (const s of [1, -1]) { const b = new T.Mesh(new T.BoxGeometry(2.2, .08, .38), xM); b.position.y = .06; b.rotation.y = s * Math.PI / 4; g.add(b); }
      const monte = new T.Mesh(new T.SphereGeometry(.9, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshStandardMaterial({ color: '#c9b39a', roughness: 1 })); monte.scale.y = .35; g.add(monte);
      const brilhoX = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#ffd36a', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); brilhoX.scale.setScalar(2.4); brilhoX.position.y = .8; g.add(brilhoX);
      const buraco = new T.Mesh(new T.CircleGeometry(.9, 24), new T.MeshBasicMaterial({ color: '#241634' })); buraco.rotation.x = -Math.PI / 2; buraco.position.y = .04; g.add(buraco);
      TES.push({ i: TES.length, d, pos, g, marca: [monte, brilhoX, ...g.children.filter(o => o.material === xM)], buraco }); } }
  const tesLivre = q => !(q.i in tesCav) || Date.now() - tesCav[q.i] > TES_VOLTA;
  const tesPerto = () => TES.find(q => tesLivre(q) && q.pos.distanceTo(_P) < 3.6);
  const tun = { on: false, cena: null, q: null, x: 0, z: 0, cel: null, baus: [], saiu: false, luz: true, cav: 0, abertos: 0, spot: null, cris: [], ent: [0, 0] };
  const tunHud = document.createElement('div'); tunHud.className = 'lua-tun'; tunHud.hidden = true; tunHud.innerHTML = '<span class="lua-tunb">💰 0/0</span><button data-t="luz">🔦 Lanterna</button><button data-t="sobe">⬆ Subir</button>'; raiz.append(tunHud);
  tunHud.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); if (b.dataset.t === 'sobe') tunelSai(); else { tun.luz = !tun.luz; b.classList.toggle('off', !tun.luz); tone(tun.luz ? 880 : 440, .05, 'triangle', .04); } });
  tunHud.addEventListener('pointerdown', e => e.stopPropagation());
  function cavar() {
    if (tun.cav > 0 || tun.on || estado !== 'lua') return;
    if (noPlanalto(_P)) { log('🏗️ Aqui é a Base Lunar: não dá para cavar. Siga o mapa 🗺️ até um X vermelho!'); return; }
    const q = tesPerto(); tun.cav = 1.3; [0, 420, 840].forEach(ms => setTimeout(() => { if (!vivo) return; poeira(_P.x, _P.y, _P.z, 14, '#c9a27a', 2); tone(160 + Math.random() * 40, .08, 'triangle', .05); }, ms));
    setTimeout(() => { if (!vivo || tun.on) return; if (q) entraTunel(q); else if (Math.random() < .2) ganha(1, '🪨 Achou um diamante escondido! +1 💎', 'Os tesouros grandes ficam embaixo dos X vermelhos 🗺️'); else log('🪨 Só pedrinhas aqui… procure um X vermelho no mapa 🗺️'); }, 1300);
  }
  let texRochaT = null;
  function texRocha() { if (texRochaT) return texRochaT; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), r = rng(5); x.fillStyle = '#6a4a7a'; x.fillRect(0, 0, 256, 256);
    for (let k = 0; k < 900; k++) { const v = r(); x.fillStyle = v < .5 ? `rgba(40,20,60,${.1 + r() * .25})` : `rgba(220,190,240,${.06 + r() * .14})`; x.beginPath(); x.arc(r() * 256, r() * 256, 2 + r() * 14, 0, 7); x.fill(); }
    texRochaT = canvasTex(T, c); texRochaT.wrapS = texRochaT.wrapT = T.RepeatWrapping; return texRochaT; }
  function montaTunel(q) {
    const r = rng(1000 + q.i * 77 + Math.floor((tesCav[q.i] || 0) / TES_VOLTA) % 5), S = 3, H = 2.8, cel = new Map(), K = (a, b) => a + ',' + b, DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const pode = (a, b, de) => !cel.has(K(a, b)) && DIRS.every(([da, db]) => { const k = K(a + da, b + db); return k === de || !cel.has(k); });
    const anda = (a, b, n, d0) => { const cam = [[a, b]]; let d = d0; for (let s = 0; s < n; s++) { let ok = false; for (let t = 0; t < 14 && !ok; t++) { if (t || r() < .3) d = Math.floor(r() * 4); const na = a + DIRS[d][0], nb = b + DIRS[d][1]; if (pode(na, nb, K(a, b))) { cel.set(K(na, nb), [na, nb]); a = na; b = nb; cam.push([a, b]); ok = true; } } if (!ok) break; } return cam; };
    cel.set(K(0, 0), [0, 0]); const main = anda(0, 0, 13, 3), fim = main[main.length - 1], baus = [[fim, 8]];
    for (let k = 0; k < 2 && main.length > 6; k++) { const p = main[3 + Math.floor(r() * (main.length - 5))], br = anda(p[0], p[1], 3, Math.floor(r() * 4)); if (br.length > 2) baus.push([br[br.length - 1], 3]); }
    const cena = new T.Scene(); cena.background = new T.Color('#0b0714'); cena.fog = new T.Fog('#0b0714', 5, 26); cena.add(new T.AmbientLight('#8a76c0', .55)); cena.add(new T.HemisphereLight('#9a88d0', '#2a1838', .35));
    const tx = texRocha(), mR = new T.MeshStandardMaterial({ map: tx, color: '#c8b2dc', roughness: .95 }), mC = new T.MeshStandardMaterial({ map: tx, color: '#a88f80', roughness: 1 }), mM = new T.MeshStandardMaterial({ color: '#8a5a2a', roughness: .8 });
    const gP = new T.PlaneGeometry(S, S), gW = new T.PlaneGeometry(S, H), add = (geo, mat, x, y, z) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); cena.add(m); return m; };
    for (const [a, b] of cel.values()) { const x = a * S, z = b * S; add(gP, mC, x, 0, z).rotation.x = -Math.PI / 2; add(gP, mR, x, H, z).rotation.x = Math.PI / 2;
      for (const [da, db] of DIRS) if (!cel.has(K(a + da, b + db))) { const w = add(gW, mR, x + da * S / 2, H / 2, z + db * S / 2); w.rotation.y = Math.atan2(-da, -db);
        if (r() < .7) { const cor = CRI_CORES[Math.floor(r() * 6)], mc = new T.MeshStandardMaterial({ color: cor, emissive: cor, emissiveIntensity: 1.3, flatShading: true }), off = (r() - .5) * 1.8, py = .3 + r() * 1.9;
          for (let j = 0; j < 3; j++) { const c = add(new T.OctahedronGeometry(.09 + r() * .1, 0), mc, x + da * (S / 2 - .08) + (db ? off + (r() - .5) * .3 : 0), py + (r() - .5) * .3, z + db * (S / 2 - .08) + (da ? off + (r() - .5) * .3 : 0)); c.scale.y = 1.8; c.rotation.set(r(), r(), r()); tun.cris.push(c); } } }
      if ((Math.abs(a) + Math.abs(b)) % 2 === 0 && (a || b)) { const ax = cel.has(K(a + 1, b)) || cel.has(K(a - 1, b)); for (const s of [-1, 1]) add(new T.BoxGeometry(.18, H, .18), mM, x + (ax ? 0 : s * (S / 2 - .15)), H / 2, z + (ax ? s * (S / 2 - .15) : 0)); add(new T.BoxGeometry(ax ? .2 : S, .2, ax ? S : .2), mM, x, H - .1, z); }
      for (let j = 0; j < 3; j++) { const p = add(new T.DodecahedronGeometry(.1 + r() * .14, 0), mC, x + (r() - .5) * 2.4, .05, z + (r() - .5) * 2.4); p.rotation.set(r(), r(), r()); } }
    /* escada (do lado oposto ao corredor) e a luz que entra pelo buraco */
    const p1 = main[1] || [0, -1], ex = -p1[0], ez = -p1[1], lx = ex * (S / 2 - .3), lz = ez * (S / 2 - .3), ax = !!ex;
    for (const s of [-1, 1]) add(new T.BoxGeometry(.07, H + .6, .07), mM, lx + (ax ? 0 : s * .32), (H + .6) / 2, lz + (ax ? s * .32 : 0));
    for (let k = 0; k < 8; k++) add(new T.BoxGeometry(ax ? .05 : .64, .05, ax ? .64 : .05), mM, lx, .3 + k * .36, lz);
    add(new T.CylinderGeometry(.9, .9, H, 16, 1, true), new T.MeshBasicMaterial({ color: '#fff3c0', transparent: true, opacity: .13, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }), ex * (S / 2 - .6), H / 2, ez * (S / 2 - .6));
    add(new T.CircleGeometry(.9, 20), new T.MeshBasicMaterial({ color: '#cfe6ff' }), ex * (S / 2 - .6), H - .02, ez * (S / 2 - .6)).rotation.x = Math.PI / 2;
    tun.ent = [ex * (S / 2 - .6), ez * (S / 2 - .6)];
    /* baús */
    tun.baus = baus.map(([[a, b], n]) => { const g = new T.Group(); g.position.set(a * S, 0, b * S); cena.add(g); const mB = new T.MeshStandardMaterial({ color: '#9a5a22', roughness: .7 }), mO = new T.MeshStandardMaterial({ color: '#ffcf4a', metalness: .7, roughness: .25, emissive: '#6a4a00', emissiveIntensity: .5 });
      const caixa = new T.Mesh(new T.BoxGeometry(1.1, .6, .75), mB); caixa.position.y = .3; g.add(caixa); for (const s of [-1, 1]) { const f = new T.Mesh(new T.BoxGeometry(.08, .62, .77), mO); f.position.set(s * .38, .3, 0); g.add(f); }
      const tampa = new T.Group(); tampa.position.set(0, .6, .375); g.add(tampa); const tp = new T.Mesh(new T.CylinderGeometry(.375, .375, 1.1, 16, 1, false, 0, Math.PI), mB); tp.rotation.z = Math.PI / 2; tp.position.z = -.375; tampa.add(tp);
      const ouroIn = new T.Mesh(new T.SphereGeometry(.4, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mO); ouroIn.scale.set(1.2, .4, .8); ouroIn.position.y = .55; ouroIn.visible = false; g.add(ouroIn);
      const sp = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#ffd36a', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); sp.scale.setScalar(2.6); sp.position.y = .7; g.add(sp);
      return { g, tampa, ouroIn, sp, n, aberto: false, a: 0 }; });
    tun.spot = new T.SpotLight('#fff2d0', 40, 24, .55, .45, 1.2); cena.add(tun.spot, tun.spot.target);
    tun.cena = cena; tun.cel = cel; tun.S = S; tun.H = H; tun.abertos = 0;
    tun.x = ex * .2; tun.z = ez * .2; eu.yaw = Math.atan2(-p1[0], -p1[1]); eu.pitch = -.05;
    atualizaTunHud();
  }
  function atualizaTunHud() { tunHud.querySelector('.lua-tunb').textContent = `💰 ${tun.abertos}/${tun.baus.length}`; }
  function livreT(x, z) { const S = tun.S, r = .32; for (const [a, b] of [[x - r, z - r], [x + r, z - r], [x - r, z + r], [x + r, z + r]]) if (!tun.cel.has(Math.round(a / S) + ',' + Math.round(b / S))) return false; return true; }
  function entraTunel(q) {
    flash(1, 350); tone(220, .3, 'sine', .05);
    setTimeout(() => { if (!vivo) return; tun.q = q; tun.cris = []; montaTunel(q); tun.on = true; tun.saiu = false; tun.cena.add(cam); cam.up.set(0, 1, 0); astro.visible = false; armar(true); armaG.visible = true;
      $('.lua-mira').hidden = true; barra.hidden = true; tunHud.hidden = false; flash(0, 700);
      legenda('🔦 Túnel do tesouro!', `Ache ${tun.baus.length} baús cheios de diamantes 💰`); setTimeout(() => legenda(''), 4000); }, 380);
  }
  function tunelSai() {
    if (!tun.on) return; flash(1, 300); tone(620, .12, 'triangle', .04);
    setTimeout(() => { if (!vivo) return; const q = tun.q; tesCav[q.i] = Date.now(); ls.set(LST, tesCav);
      lua.add(cam); tun.cena.traverse(o => { o.geometry?.dispose?.(); if (o.material && o.material.map !== texRochaT) o.material.dispose?.(); }); tun.cena = null; tun.on = false; tunHud.hidden = true; $('.lua-mira').hidden = false; barra.hidden = false;
      const up = upEm(q.pos).clone(), lado = new T.Vector3().crossVectors(up, eixoC).normalize(); _q.copy(q.pos).addScaledVector(lado, 2).addScaledVector(up, .3); eu.x = _q.x; eu.y = _q.y; eu.z = _q.z; eu.vy = 0; eu.yawAnt = eu.yaw;
      flash(0, 600); legenda(tun.abertos ? `⬆ De volta à superfície com ${tun.abertos} baú(s) aberto(s)!` : '⬆ De volta à superfície', 'Esse X volta a ter tesouro daqui a 10 minutos'); setTimeout(() => legenda(''), 3500); }, 320);
  }
  function tunelQuadro(dt, tS) {
    const fw = (tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0) - joy.y, ld = (tec.d ? 1 : 0) - (tec.a ? 1 : 0) + joy.x;
    if (!travado && !ehToque) eu.yaw += ((tec.arrowleft ? 1 : 0) - (tec.arrowright ? 1 : 0)) * 2 * dt;
    const fx = -Math.sin(eu.yaw), fz = -Math.cos(eu.yaw), rx = Math.cos(eu.yaw), rz = -Math.sin(eu.yaw), v = 3.2 * dt;
    let mov = false; if (Math.abs(fw) > .05 || Math.abs(ld) > .05) { mov = true; const dx = (fx * fw + rx * ld) * v, dz = (fz * fw + rz * ld) * v; if (livreT(tun.x + dx, tun.z)) tun.x += dx; if (livreT(tun.x, tun.z + dz)) tun.z += dz; eu.passo += dt * 2.4; if (eu.passo > .5) { eu.passo = 0; tone(120, .03, 'sine', .015); } }
    const by = mov ? Math.sin(tS * 9) * .04 : 0, cp = Math.cos(eu.pitch); cam.position.set(tun.x, 1.45 + by, tun.z); cam.up.set(0, 1, 0); cam.lookAt(tun.x + fx * cp, 1.45 + by + Math.sin(eu.pitch), tun.z + fz * cp);
    tun.spot.intensity = tun.luz ? 40 : 0; tun.spot.position.copy(cam.position).addScaledVector(_t.set(rx, 0, rz), .25).y -= .2; tun.spot.target.position.set(tun.x + fx * cp * 4, 1.45 + Math.sin(eu.pitch) * 4, tun.z + fz * cp * 4);
    armaG.visible = true; armaG.rotation.x = 0;
    for (const c of tun.cris) c.rotation.y += dt * .3;
    for (const b of tun.baus) { b.sp.material.opacity = b.aberto ? .25 : .6 + Math.sin(tS * 3) * .3;
      if (b.aberto) { b.a = Math.min(1, b.a + dt * 2); b.tampa.rotation.x = -b.a * 1.9; continue; }
      if (Math.hypot(b.g.position.x - tun.x, b.g.position.z - tun.z) < 1.5) { b.aberto = true; b.ouroIn.visible = true; tun.abertos++; atualizaTunHud();
        nCristais += b.n; LSC2(); legenda(`💰 Baú do tesouro! +${b.n} 💎`, tun.abertos < tun.baus.length ? `Faltam ${tun.baus.length - tun.abertos} baú(s) neste túnel` : 'Você abriu todos! Volte pela escada ⬆'); setTimeout(() => legenda(''), 3200);
        [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => tone(f, .12, 'triangle', .05), i * 80)); } }
    const dE = Math.hypot(tun.x - tun.ent[0], tun.z - tun.ent[1]); if (dE > 2.2) tun.saiu = true; if (tun.saiu && dE < .9) tunelSai();
  }
  /* mapa do tesouro (vale para todo mundo, mas os X só aparecem para o caçador) */
  const mapaEl = document.createElement('div'); mapaEl.className = 'lua-mapa'; mapaEl.hidden = true; mapaEl.innerHTML = '<div><span>🗺️ Mapa do tesouro</span><canvas width="360" height="360"></canvas><button>Fechar</button></div>'; raiz.append(mapaEl);
  mapaEl.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('button') || e.target === mapaEl) mapaEl.hidden = true; }); mapaEl.addEventListener('pointerdown', e => e.stopPropagation());
  let mapaT = 0;
  function noMapa(Q) { _t.copy(Q).sub(_P); const ang = Math.atan2(_t.dot(_r), _t.dot(eu.f)), dist = R_LUA * dirDe(_P).clone().angleTo(dirDe(Q).clone()); return { ang, dist }; }
  function desenhaMapa() { const c = mapaEl.querySelector('canvas'), x = c.getContext('2d'), W = 360, C = W / 2, ESC = 165 / 220;
    x.clearRect(0, 0, W, W); const gr = x.createRadialGradient(C, C, 20, C, C, C); gr.addColorStop(0, '#fbeccb'); gr.addColorStop(1, '#d9b47a'); x.fillStyle = gr; x.beginPath(); x.arc(C, C, C - 2, 0, 7); x.fill();
    x.strokeStyle = 'rgba(110,70,30,.35)'; x.setLineDash([6, 6]); x.lineWidth = 2; for (const rr of [55, 110, 165]) { x.beginPath(); x.arc(C, C, rr, 0, 7); x.stroke(); } x.setLineDash([]);
    const pt = (Q, e, cor, tam = 26, txt) => { const { ang, dist } = noMapa(Q), d = Math.min(165, dist * ESC), px = C + Math.sin(ang) * d, py = C - Math.cos(ang) * d; x.font = `${tam}px "Segoe UI Emoji","Apple Color Emoji",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      if (cor) { x.fillStyle = cor; x.font = `900 ${tam}px Nunito,sans-serif`; } x.fillText(e, px, py); if (txt) { x.fillStyle = '#5a3210'; x.font = '800 12px Nunito,sans-serif'; x.fillText(txt, px, py + tam * .7); } return { px, py, d }; };
    pt(CEN.clone().add(new T.Vector3(0, R_LUA, 0)), '🚀', null, 24, 'Base'); pt(castelo.centro, '👑', null, 24, 'Castelo'); pt(templo.O, '🏛️', null, 24, 'Templo'); pt(fazenda.O, '🌱', null, 24, 'Fazenda');
    if (classe === 'cacador') { let melhor = null; for (const q of TES) { const livre = tesLivre(q), p = pt(q.pos, '✕', livre ? '#d01010' : 'rgba(90,60,40,.4)', livre ? 30 : 22); if (livre && (!melhor || p.d < melhor.d)) melhor = p; }
      if (melhor) { x.strokeStyle = '#d01010'; x.setLineDash([4, 7]); x.lineWidth = 3; x.beginPath(); x.moveTo(C, C); x.lineTo(melhor.px, melhor.py); x.stroke(); x.setLineDash([]); } }
    x.fillStyle = '#2a6aff'; x.beginPath(); x.moveTo(C, C - 14); x.lineTo(C + 10, C + 10); x.lineTo(C, C + 4); x.lineTo(C - 10, C + 10); x.closePath(); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
    x.fillStyle = '#5a3210'; x.font = '900 13px Nunito,sans-serif'; x.fillText('você', C, C + 24);
    x.strokeStyle = '#8a5a2a'; x.lineWidth = 6; x.beginPath(); x.arc(C, C, C - 4, 0, 7); x.stroke(); }
  function tesQuadro(dt) {
    const cac = classe === 'cacador' && !tun.on;
    for (const q of TES) { const livre = tesLivre(q); q.g.visible = cac && q.pos.distanceTo(_P) < 140; for (const m of q.marca) m.visible = livre; q.buraco.visible = !livre; if (livre) q.marca[1].material.opacity = .6 + Math.sin(performance.now() / 300 + q.i) * .3; }
    if (tun.cav > 0) { tun.cav -= dt; armaG.rotation.x = -Math.abs(Math.sin(tun.cav * 7.2)) * .9; } else if (!tun.on) armaG.rotation.x = 0;
    tesHud.hidden = !(cac && estado === 'lua'); if (!tesHud.hidden) { let m = null, md = 1e9; for (const q of TES) if (tesLivre(q)) { const d = q.pos.distanceTo(_P); if (d < md) { md = d; m = q; } }
      if (m) { const { ang, dist } = noMapa(m.pos); tesHud.querySelector('i').style.transform = `rotate(${ang * 180 / Math.PI - 90}deg)`; tesHud.querySelector('span').textContent = dist < 3.6 ? '⛏️ Cave aqui!' : `🗺️ Tesouro · ${Math.round(dist)} m`; }
      else tesHud.querySelector('span').textContent = '🗺️ Os X voltam logo!'; }
    if (!mapaEl.hidden) { mapaT -= dt; if (mapaT <= 0) { mapaT = .2; desenhaMapa(); } }
  }

  /* ---------------- 🌱 Fazenda da Lua: uma estufa onde o teto e as paredes viram chão ---------------- */
  const SEM = [{ id: 'morango', e: '🍓' }, { id: 'cenoura', e: '🥕' }, { id: 'tomate', e: '🍅' }, { id: 'alface', e: '🥬' }, { id: 'milho', e: '🌽' }, { id: 'abobora', e: '🎃' }];
  let semente = 0; const FAZ_DUR = 60000, LSF = 'lua_faz_' + usuario;
  const fazenda = (() => {
    const L = lugar(D_FAZ), g = L.g, HX = 12, HY = 9, HZ = 9, M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .8, ...o });
    const solo = M('#c4566c', { roughness: .95 }), caminho = M('#b4aec8', { roughness: .7 }), metal = M('#eef1f8', { metalness: .35, roughness: .35 }), neon = new T.MeshBasicMaterial({ color: '#ff5fd8' }), verde = M('#49b85a', { roughness: .6 }), verde2 = M('#7fd66a', { roughness: .6 });
    const vidro = M('#d8f4ff', { transparent: true, opacity: .16, roughness: .05, metalness: .1, depthWrite: false, side: T.DoubleSide });
    const add = (geo, mat, x, y, z, pai = g) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); pai.add(m); return m; };
    /* chão e teto (caminho cinza com linhas de luz rosa), paredes de terra com plantas */
    add(new T.PlaneGeometry(HX * 2, HZ * 2), caminho, 0, .01, 0).rotation.x = -Math.PI / 2; add(new T.PlaneGeometry(HX * 2, HZ * 2), caminho, 0, HY - .01, 0).rotation.x = Math.PI / 2;
    for (const y of [.03, HY - .03]) for (const z of [-4, 0, 4]) for (const s of [-1, 1]) add(new T.BoxGeometry(HX - 2.8, .04, .12), neon, s * (HX / 2 + 1.4), y, z);
    for (const s of [-1, 1]) { add(new T.BoxGeometry(.3, HY, HZ * 2), metal, s * (HX + .15), HY / 2, 0); const pa = add(new T.PlaneGeometry(HZ * 2, HY), solo, s * (HX - .02), HY / 2, 0); pa.rotation.y = -s * Math.PI / 2;
      for (const y of [1.6, 4.5, 7.4]) add(new T.BoxGeometry(.06, .1, HZ * 2 - .4), neon, s * (HX - .05), y, 0); }
    add(new T.BoxGeometry(HX * 2 + .6, .3, HZ * 2 + .3), metal, 0, HY + .15, 0);
    /* paredes de vidro na frente (com a porta) e atrás */
    add(new T.PlaneGeometry(HX * 2, HY), vidro, 0, HY / 2, HZ); const PW = 1.7, PH = 3.5;
    for (const s of [-1, 1]) add(new T.PlaneGeometry(HX - PW, HY), vidro, s * (PW + (HX - PW) / 2), HY / 2, -HZ); add(new T.PlaneGeometry(PW * 2, HY - PH), vidro, 0, PH + (HY - PH) / 2, -HZ);
    for (const s of [-1, 1]) add(new T.BoxGeometry(.18, PH, .18), neon, s * PW, PH / 2, -HZ); add(new T.BoxGeometry(PW * 2 + .18, .18, .18), neon, 0, PH, -HZ);
    for (const z of [-HZ, HZ]) { for (const x of [-HX, -HX / 2, HX / 2, HX]) add(new T.BoxGeometry(.16, HY, .16), metal, x, HY / 2, z); add(new T.BoxGeometry(HX * 2, .16, .16), metal, 0, HY, z); }
    const placa = add(new T.PlaneGeometry(7, 1.75), new T.MeshBasicMaterial({ map: textoTex('🌱 FAZENDA DA LUA', 512, 128, '#7a1f4a', '#ffe9f4') }), 0, HY + 1.3, -HZ - .2); placa.rotation.y = Math.PI;
    const feixe = add(new T.CylinderGeometry(.6, .6, 120, 14, 1, true), new T.MeshBasicMaterial({ color: '#ff7ad8', transparent: true, opacity: .14, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }), 0, HY + 60, 0);
    /* camas-elásticas: no meio do chão e do teto */
    const camaM = M('#ff5fb8', { emissive: '#ff2f98', emissiveIntensity: .5 }), molaM = M('#ffe14a', { metalness: .4 });
    for (const [y, s] of [[0, 1], [HY, -1]]) { const c = add(new T.CylinderGeometry(1.25, 1.25, .12, 28), camaM, 0, y + s * .32, 0); const a = add(new T.TorusGeometry(1.3, .1, 8, 28), molaM, 0, y + s * .36, 0); a.rotation.x = Math.PI / 2;
      for (let k = 0; k < 6; k++) add(new T.CylinderGeometry(.05, .05, .32, 6), molaM, Math.cos(k * 1.05) * 1.15, y + s * .16, Math.sin(k * 1.05) * 1.15); }
    /* um robozinho fazendeiro no chão e outro de cabeça para baixo no teto */
    const robo = (y, s) => { const r = new T.Group(); r.position.set(-1.7, y, 5.2); if (s < 0) r.rotation.z = Math.PI; g.add(r); const laranja = M('#ff9e3d', { roughness: .4 }), esc = M('#2a2a3a');
      for (const lx of [-.32, .32]) add(new T.BoxGeometry(.22, .28, .9), esc, lx, .14, 0, r); add(new T.BoxGeometry(.8, .6, .7), laranja, 0, .6, 0, r); const cab = add(new T.BoxGeometry(.62, .46, .5), laranja, 0, 1.15, 0, r);
      add(new T.PlaneGeometry(.46, .3), new T.MeshBasicMaterial({ color: '#16203a' }), 0, 1.16, -.26, r).rotation.y = Math.PI; for (const ex of [-.1, .1]) add(new T.CircleGeometry(.055, 14), new T.MeshBasicMaterial({ color: '#7dfff0' }), ex, 1.18, -.27, r).rotation.y = Math.PI;
      add(new T.CylinderGeometry(.015, .015, .3, 6), esc, 0, 1.52, 0, r); add(new T.SphereGeometry(.06, 8, 6), new T.MeshBasicMaterial({ color: '#ff5fd8' }), 0, 1.7, 0, r); return { r, cab }; };
    const robos = [robo(0, 1), robo(HY, -1)];
    /* plantinhas de enfeite nas beiradas (chão e teto) */
    { const n = 2 * 4 * 22, im = new T.InstancedMesh(new T.SphereGeometry(.28, 8, 6), verde, n), im2 = new T.InstancedMesh(new T.SphereGeometry(.11, 8, 6), M('#ff3b4e', { roughness: .4 }), n), m4 = new T.Matrix4(), q4 = new T.Quaternion(), sc = new T.Vector3(), p = new T.Vector3(), r = rng(8); let k = 0;
      for (const [y, s] of [[0, 1], [HY, -1]]) for (const lin of [HZ - .6, -HZ + .6, 100 + HX - .6, 100 - HX + .6]) for (let j = 0; j < 22; j++) { const lado = lin > 50, t = j / 21, x = lado ? lin - 100 : -HX + .8 + t * (HX * 2 - 1.6), z = lado ? -HZ + 1 + t * (HZ * 2 - 2) : lin; if (!lado && z < 0 && Math.abs(x) < PW + .3) { sc.set(0, 0, 0); } else sc.set(1.2 + r() * .5, .8 + r() * .4, 1.2 + r() * .5);
        p.set(x, y + s * .22, z); m4.compose(p, q4, sc); im.setMatrixAt(k, m4); p.set(x + (r() - .5) * .3, y + s * .45, z + (r() - .5) * .3); m4.compose(p, q4, sc.clone().multiplyScalar(r() < .5 ? 1 : 0)); im2.setMatrixAt(k, m4); k++; }
      g.add(im, im2); }
    /* canteiros: 24 no chão, 24 no teto, 6 em cada parede comprida */
    const camas = [], gCama = new T.BoxGeometry(2.2, .3, 2.2), gBorda = new T.BoxGeometry(2.4, .34, 2.4), bordaM = M('#8a5a3a');
    const NRM = { chao: [0, 1, 0], teto: [0, -1, 0], xp: [-1, 0, 0], xn: [1, 0, 0] }, _uq = new T.Vector3();
    const canteiro = (face, x, y, z) => { const grp = new T.Group(); grp.position.set(x, y, z); grp.quaternion.setFromUnitVectors(EIXO_Y, _uq.set(...NRM[face])); g.add(grp);
      const b = new T.Mesh(gBorda, bordaM); b.position.y = .12; grp.add(b); const c = new T.Mesh(gCama, solo.clone()); c.position.y = .16; grp.add(c); const i = camas.length; c.userData.fi = i; b.userData.fi = i;
      const sp = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthWrite: false })); sp.scale.setScalar(.8); sp.position.y = 1.9; sp.visible = false; grp.add(sp);
      camas.push({ i, face, grp, c, sp, planta: null, tipo: '', icone: '', loc: new T.Vector3(x, y, z) }); };
    for (const [face, y] of [['chao', 0], ['teto', HY]]) for (const z of [-6, -2, 2, 6]) for (const x of [-9.6, -6.8, -4, 4, 6.8, 9.6]) canteiro(face, x, y, z);
    for (const [face, x] of [['xp', HX], ['xn', -HX]]) for (const y of [2.6, 6.3]) for (const z of [-5.5, 0, 5.5]) canteiro(face, x, y, z);
    const texIco = {}; const icoTex = e => texIco[e] || (texIco[e] = emojiTex(e, 'rgba(255,255,255,.9)'));
    let face = 0; const FN = () => [L.up, L.up.clone().negate(), L.ex.clone().negate(), L.ex.clone()];
    const NW = FN();
    return { ...L, HX, HY, HZ, camas, robos, feixe, icoTex, dentro: false, get face() { return face; }, PW, PH,
      up(P, alvo, troca) { const q = L.local(P), den = Math.abs(q.x) < HX && q.y > -.6 && q.y < HY + .2 && Math.abs(q.z) < HZ; this.dentro = den; if (!den) { face = 0; return; }
        if (troca) { const d = [q.y, HY - q.y, HX - q.x, q.x + HX]; let m = 0; for (let k = 1; k < 4; k++) if (d[k] < d[m]) m = k;
          if (m !== face && d[m] < d[face] - .7) { const op = (face >> 1) === (m >> 1); face = m; eu.vy = op ? -eu.vy : 0; eu.chao = false; tone(op ? 520 : 700, .14, 'sine', .04); setTimeout(() => tone(op ? 780 : 900, .12, 'sine', .03), 90); } }
        alvo.copy(NW[face]); },
      alt(P) { const q = L.local(P); return [q.y, HY - q.y, HX - q.x, q.x + HX][face]; },
      colide(prev) { const a0 = L.local(prev), a1 = L.local(_q.set(eu.x, eu.y, eu.z));
        if (!(Math.abs(a1.x) < HX + 2 && a1.y > -2 && a1.y < HY + 2 && Math.abs(a1.z) < HZ + 2)) return;
        const den = q => Math.abs(q.x) < HX && q.y > -.6 && q.y < HY + .2 && Math.abs(q.z) < HZ, porta = q => Math.abs(q.x) < PW - .3 && q.y < PH - .2 && q.z < -HZ + 1.2;
        const i0 = den(a0), i1 = den(a1);
        if (i0 !== i1 && !(porta(a0) && porta(a1) && face === 0)) { eu.x = prev.x; eu.y = prev.y; eu.z = prev.z; if (!i0 && a0.y >= HY - .4) { eu.vy = Math.max(0, eu.vy); eu.chao = true; } return; }
        if (!i1) return; const m = .35, cl = (v, a, b) => Math.max(a, Math.min(b, v)); let { x, y, z } = a1;
        x = face < 2 ? cl(x, -HX + m, HX - m) : cl(x, -HX, HX); if (face >= 2) y = cl(y, m, HY - m); else y = cl(y, -.5, HY + .1);
        z = porta(a1) && face === 0 ? Math.min(z, HZ - m) : cl(z, -HZ + m, HZ - m);
        if (x !== a1.x || y !== a1.y || z !== a1.z) { L.mundo(x, y, z, _q); eu.x = _q.x; eu.y = _q.y; eu.z = _q.z; } },
      camDentro(c) { const q = L.local(c), cl = (v, a) => Math.max(-a, Math.min(a, v)); if (!(Math.abs(q.x) < HX + 3 && Math.abs(q.z) < HZ + 3 && q.y > -3 && q.y < HY + 3)) return; L.mundo(cl(q.x, HX - .25), Math.max(.25, Math.min(HY - .25, q.y)), cl(q.z, HZ - .25), c); } };
  })();
  /* plantas (cada uma cresce em 1 minuto; regada cresce em dobro) */
  const MP = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .55, ...o });
  const MPL = { folha: MP('#3faa4f'), folha2: MP('#7fd66a'), verm: MP('#ff3b4e', { roughness: .35 }), lar: MP('#ff8a2a', { roughness: .4 }), ama: MP('#ffd23a', { roughness: .4 }), caule: MP('#3d7a35') };
  const GPL = { folha: new T.SphereGeometry(.22, 10, 8), bola: new T.SphereGeometry(.14, 12, 10), cone: new T.ConeGeometry(.08, .45, 8), caule: new T.CylinderGeometry(.03, .04, 1, 6) };
  function criaPlanta(id) { const g = new T.Group(), fr = [], add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); g.add(m); return m; };
    if (id === 'alface') { for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; add(GPL.folha, k % 2 ? MPL.folha2 : MPL.folha, Math.cos(a) * .22, .2, Math.sin(a) * .22, 1.2, .5, .8).rotation.y = -a; } fr.push(add(GPL.folha, MPL.folha2, 0, .3, 0, 1.4, 1.1, 1.4)); }
    else if (id === 'cenoura') { for (let k = 0; k < 4; k++) { const c = add(GPL.cone, MPL.folha, Math.cos(k * 1.6) * .08, .45, Math.sin(k * 1.6) * .08, 1, 1.4, 1); c.rotation.set(Math.cos(k * 1.6) * .4, 0, Math.sin(k * 1.6) * .4); } const c = add(GPL.cone, MPL.lar, 0, .1, 0, 2.2, .7, 2.2); c.rotation.x = Math.PI; fr.push(c); }
    else if (id === 'tomate') { add(GPL.caule, MPL.caule, 0, .55, 0, 1, 1.1, 1); for (let k = 0; k < 4; k++) add(GPL.folha, MPL.folha, Math.cos(k * 1.57) * .25, .5 + k * .12, Math.sin(k * 1.57) * .25, 1, .4, .7); for (let k = 0; k < 4; k++) fr.push(add(GPL.bola, MPL.verm, Math.cos(k * 1.57 + .7) * .22, .35 + k * .17, Math.sin(k * 1.57 + .7) * .22)); }
    else if (id === 'morango') { for (let k = 0; k < 5; k++) add(GPL.folha, MPL.folha, Math.cos(k * 1.26) * .25, .14, Math.sin(k * 1.26) * .25, 1, .35, .8); for (let k = 0; k < 4; k++) { const c = add(GPL.cone, MPL.verm, Math.cos(k * 1.57 + .4) * .32, .16, Math.sin(k * 1.57 + .4) * .32, 1.6, .5, 1.6); c.rotation.x = Math.PI; fr.push(c); } }
    else if (id === 'milho') { add(GPL.caule, MPL.caule, 0, .8, 0, 1.3, 1.6, 1.3); for (const s of [-1, 1]) add(GPL.folha, MPL.folha, s * .2, .9, 0, 1.6, .25, .5).rotation.z = s * .5; const c = add(new T.CapsuleGeometry(.09, .3, 4, 10), MPL.ama, .14, 1.05, 0); c.rotation.z = -.3; fr.push(c); }
    else { for (let k = 0; k < 3; k++) add(GPL.folha, MPL.folha, Math.cos(k * 2.1) * .4, .12, Math.sin(k * 2.1) * .4, 1.6, .3, 1.2); fr.push(add(new T.SphereGeometry(.36, 16, 10), MPL.lar, 0, .3, 0, 1, .75, 1)); add(GPL.caule, MPL.caule, 0, .62, 0, 1, .15, 1); }
    g.position.y = .3; return { g, fr }; }
  let fazP = {}; /* canteiro → [tipo, plantou, regou (0 = não), quem] */
  if (!(rede && rede.conectado())) fazP = ls.get(LSF, {}) || {};
  const progresso = v => { const ag = agoraS(), t0 = v[1], tw = v[2]; return (tw ? (tw - t0) + 2 * Math.max(0, ag - tw) : ag - t0) / FAZ_DUR; };
  function fazMostra(i) { const c = fazenda.camas[i], v = fazP[i];
    if (c.planta && (!v || c.tipo !== v[0])) { c.grp.remove(c.planta.g); c.planta = null; c.tipo = ''; }
    if (v && !c.planta) { c.planta = criaPlanta(v[0]); c.tipo = v[0]; c.grp.add(c.planta.g); }
    c.c.material.color.set(v && v[2] ? '#8e3348' : '#c4566c'); }
  const fazSalva = () => { if (!(rede && rede.conectado())) ls.set(LSF, fazP); };
  function fazAcao(i, pisou) { const v = fazP[i], c = fazenda.camas[i], P = c.grp.getWorldPosition(new T.Vector3()), on = rede && rede.conectado();
    if (!v) { if (pisou) return; if (classe !== 'fazendeiro') { log('🌱 Só o Fazendeiro 🧑‍🌾 planta. A classe fica na loja do bunker!'); return; }
      const s = SEM[semente]; fazP[i] = [s.id, agoraS(), 0, usuario]; fazMostra(i); if (on) rede.enviar({ t: 'lua_faz', ev: 'plantar', i, tipo: s.id }); fazSalva(); poeira(P.x, P.y, P.z, 10, '#8e3348', 1.2); tone(500, .08, 'triangle', .04); log(`${s.e} Plantou ${s.id}! Regue 🚿 para crescer mais rápido`); return; }
    const pr = progresso(v);
    if (pr >= .97) { delete fazP[i]; fazMostra(i); if (on) rede.enviar({ t: 'lua_faz', ev: 'colher', i }); fazSalva(); const s = SEM.find(x => x.id === v[0]) || SEM[0]; poeira(P.x, P.y, P.z, 18, '#ffd23a', 2); const n = classe === 'fazendeiro' ? 2 : 1; ganha(n, `${s.e} Colheu! +${n} 💎`, classe === 'fazendeiro' ? 'Plante de novo no canteiro vazio 🌱' : 'Que delícia da Lua!'); return; }
    if (pisou) return;
    if (!v[2] && classe === 'fazendeiro') { v[2] = agoraS(); fazMostra(i); if (on) rede.enviar({ t: 'lua_faz', ev: 'regar', i }); fazSalva(); poeira(P.x, P.y, P.z, 16, '#7fd8ff', 1.4); tone(900, .06, 'sine', .04); setTimeout(() => tone(1100, .06, 'sine', .03), 70); log('🚿 Regou! Agora cresce em dobro'); return; }
    log(`🌱 Crescendo… ${Math.round(Math.min(.99, pr) * 100)}%`); }
  const rayF = new T.Raycaster();
  function fazClique() { if (!fazenda.dentro && fazenda.O.distanceTo(_P) > 20) return false; rayF.setFromCamera(travado || ehToque ? _centro : miraNdc, cam); rayF.far = 8;
    const alvos = []; for (const c of fazenda.camas) { alvos.push(c.c); if (c.planta) alvos.push(c.planta.g); } const h = rayF.intersectObjects(alvos, true)[0]; if (!h) return false;
    const c = fazenda.camas.find(c => c.c === h.object || (c.planta && c.planta.g.getObjectById(h.object.id))); if (!c) return false; fazAcao(c.i, false); return true; }
  function fazQuadro(dt, tS) { if (fazenda.O.distanceTo(_P) > 90) return; const faz = classe === 'fazendeiro';
    for (const c of fazenda.camas) { const v = fazP[c.i]; let ico = '';
      if (v && c.planta) { const pr = Math.min(1, progresso(v)); c.planta.g.scale.setScalar(2.2 * (.2 + .8 * pr)); for (const f of c.planta.fr) f.visible = pr > .55; if (pr >= .97) { ico = '✨'; c.planta.g.rotation.y = Math.sin(tS * 2 + c.i) * .15; } else if (!v[2] && faz) ico = '💧'; }
      else if (!v && faz) ico = '🌱';
      if (ico === '🌱' || ico === '💧') { const F = ['chao', 'teto', 'xp', 'xn'][fazenda.face]; if (!fazenda.dentro || c.face !== F || c.grp.position.distanceTo(fazenda.local(_P)) > 7) ico = ''; }
      if (ico !== c.icone) { c.icone = ico; c.sp.visible = !!ico; if (ico) c.sp.material.map = fazenda.icoTex(ico), c.sp.material.needsUpdate = true; }
      if (ico) c.sp.position.y = 1.9 + Math.sin(tS * 3 + c.i) * .12; }
    fazenda.robos.forEach((r, k) => { r.cab.rotation.y = Math.sin(tS * .8 + k * 2) * .6; });
    /* pisou num canteiro maduro: colhe; pisou na cama-elástica: pula até o outro lado */
    if (fazenda.dentro && eu.chao && estado === 'lua') { const q = fazenda.local(_P), F = ['chao', 'teto', 'xp', 'xn'][fazenda.face];
      const naCama = fazenda.face < 2 && Math.hypot(q.x, q.z) < 1.2;
      if (naCama && !fazenda.semCama) { fazenda.semCama = true; eu.vy = 5.6; eu.chao = false; [440, 660, 990].forEach((f, i) => setTimeout(() => tone(f, .1, 'sine', .05), i * 60)); }
      if (!naCama && Math.hypot(q.x, q.z) > 1.6) fazenda.semCama = false;
      for (const c of fazenda.camas) if (c.face === F && fazP[c.i] && Math.abs(q.x - c.loc.x) < 1.2 && Math.abs(q.y - c.loc.y) < 1.2 && Math.abs(q.z - c.loc.z) < 1.2) { fazAcao(c.i, true); break; } } }
  for (let i = 0; i < fazenda.camas.length; i++) fazMostra(i);
  /* um giro suave do "para cima" (inclusive de cabeça para baixo, sem tremer) */
  function giraUp(dt) { const a = eu.up.angleTo(_up); if (a < 1e-4) return; if (a < .35) { eu.up.lerp(_up, 1 - Math.exp(-dt * 6)).normalize(); return; }
    _ax.crossVectors(eu.up, _up); if (_ax.lengthSq() < 1e-6) _ax.copy(eu.f); _ax.normalize(); eu.up.applyAxisAngle(_ax, Math.min(a, (a * 3.5 + 1.2) * dt)).normalize(); }
  function projF() { _t.copy(eu.f).addScaledVector(_up, -eu.f.dot(_up)); if (_t.lengthSq() < .04) { _t.copy(eu.up).addScaledVector(_up, -eu.up.dot(_up)); if (_t.lengthSq() < .04) _t.set(1, 0, 0).addScaledVector(_up, -_up.x); } eu.f.copy(_t.normalize()); }

  /* ---------------- especial de cada classe (tecla X ou o botão da barra) ---------------- */
  const ESPECIAL = { feiticeiro: ['✨', 'Feitiço', 'Explosão de luz'], medico: ['💖', 'Curar', 'Curar você e a turma'], guardiao: ['🛡️', 'Escudo', 'Escudo de luz'], cacador: ['🗺️', 'Mapa', 'Mapa do tesouro'], fazendeiro: ['🌱', 'Semente', 'Trocar a semente'] };
  function especial() {
    if (classe === 'feiticeiro') explosaoLuz(); else if (classe === 'medico') curar(); else if (classe === 'guardiao') escudo();
    else if (classe === 'cacador') { mapaEl.hidden = !mapaEl.hidden; if (!mapaEl.hidden) { if (document.pointerLockElement) document.exitPointerLock(); mapaT = 0; } tone(700, .06, 'triangle', .04); }
    else if (classe === 'fazendeiro') { semente = (semente + 1) % SEM.length; log(`${SEM[semente].e} Semente de ${SEM[semente].id} na mão`); tone(760, .05, 'triangle', .04); montaBarra(); }
  }
  const DICA_CLASSE = { cacador: ['🗺️ Caçador de tesouros!', 'Abra o mapa 🗺️, ache o X vermelho e cave com a pá ⛏️'], medico: ['🩺 Médico!', 'Suas vidas voltam sozinhas. Toque em 💖 para curar você e os amigos'],
    guardiao: ['🛡️ Guardião!', 'Vá até o Templo da Lua 🏛️ e proteja o cristal dos ladrões'], fazendeiro: ['🧑‍🌾 Fazendeiro!', 'Vá até a Fazenda da Lua 🌱, plante, regue e colha. Lá o teto vira chão!'] };
  function aventura(dt, tS) {
    const on = estado === 'lua'; hudA.hidden = !(on || estado === 'derrota');
    if (!on) return;
    tesQuadro(dt); if (tun.on) return;
    tplQuadro(dt, tS); fazQuadro(dt, tS);
    if (classe === 'medico' && vidas < 5) { med.regen += dt; if (med.regen > 7) { med.regen = 0; vidas++; hudVidas(); tone(1175, .1, 'sine', .04); log('💗 O médico se cuidou: +1 ❤️'); } } else med.regen = 0;
    if (esc.t > 0) { esc.t -= dt; invul = Math.max(invul, .1); esc.m.visible = true; esc.m.position.copy(_P).addScaledVector(eu.up, 1); esc.m.material.opacity = .16 + Math.sin(tS * 8) * .06 + (esc.t < 1.5 ? Math.sin(tS * 30) * .08 : 0); } else esc.m.visible = false;
    tempoLua += dt; invul -= dt;
    if (!ataque && !chefe) proxAtaque -= dt;
    if (avOn()) { const ag = performance.now(); if (((!ataque && !chefe && proxAtaque <= 0) || chefe || ataque) && ag - ultTick > (proxAtaque <= 0 || chefe ? 2000 : 15000)) { ultTick = ag; pede('tick'); } }
    else if (!ataque && !chefe && proxAtaque <= 0) comecaAtaque();
    const pa = Math.max(0, proxAtaque), at = hudA.querySelector('.lua-ataque'); at.textContent = chefe ? '👑 Batalha final!' : ataque ? '👾 Ataque alienígena!' : `👾 Próximo ataque em ${Math.floor(pa / 60)}:${String(Math.floor(pa % 60)).padStart(2, '0')}`;
    if (missao()) castelo.poeVend(); castelo.grade.visible = !missao() && !resgateFeito;
    /* missão: pistas e bússola */
    const mis = missao() && !resgateFeito; hudA.querySelector('.lua-missao').hidden = !mis;
    for (const p of pistas) { p.g.visible = mis || hist.etapa === 2; const achou = !!hist.pistas[p.i]; p.feixe.material.color.set(achou ? '#7dff9a' : '#ffe14a'); p.feixe.scale.y = achou ? .15 : 1; p.sp.position.y = 1.3 + Math.sin(tS * 2 + p.i) * .15;
      if (mis && !achou && p.g.position.distanceTo(_P) < 2.6) { hist.pistas[p.i] = 1; salvaHist(); if (avOn()) pede('pista', { i: p.i }); legenda(`${p.e} Pista ${p.i + 1} de 5`, p.txt); setTimeout(() => legenda(''), 5500); [660, 880, 1100].forEach((f, k) => setTimeout(() => tone(f, .1, 'triangle', .05), k * 90)); } }
    if (mis) { const n = hist.pistas.filter(Boolean).length, alvo = proximoAlvo(); hudA.querySelector('.lua-pistas').textContent = `Pistas: ${n} de 5`;
      const to = alvo.pos.clone().sub(_P), ang = Math.atan2(to.dot(_r), to.dot(eu.f)), dist = R_LUA * dirDe(_P).clone().angleTo(dirDe(alvo.pos).clone());
      hudA.querySelector('.lua-bussola i').style.transform = `rotate(${ang * 180 / Math.PI - 90}deg)`; hudA.querySelector('.lua-bussola span').textContent = `${alvo.nome} · ${Math.round(dist)} m`; }
    /* chegou no pátio do castelo com a missão: batalha final */
    const L = castelo.local(_P);
    if (mis && !chefe && Math.hypot(L.x, L.z) < 17 && L.y < 12) { if (!avOn()) comecaChefe(); else if (performance.now() - (castelo.pediu || 0) > 3000) { castelo.pediu = performance.now(); pede('chefe'); } }
    if (castelo.vend) { const v = castelo.vend; v.g.visible = true; ctx.av.anima(v, tS, resgateFeito ? 'pular' : Math.sin(tS * .8) > .7 ? 'acenar' : 'parado');
      if (v.choro) { if (resgateFeito) { v.choro.alegra(); v.choro = null; } else { v.choro.anima(tS); if (v.cab) v.cab.rotation.x = .18 + Math.sin(tS * 5) * .04; } } }
    /* alienígenas */
    for (let i = aliens.length - 1; i >= 0; i--) { const a = aliens[i], g = a.g;
      if (a.preso) { a.preso += dt; const u2 = upEm(g.position).clone(); g.position.addScaledVector(u2, dt * 2.2); g.rotateY(dt * 2); a.bol.position.copy(g.position).addScaledVector(u2, 1.1); a.bol.material.opacity = Math.max(0, .55 - a.preso * .13);
        if (a.preso > 4) { descarta(g); lua.remove(a.bol); a.bol.material.dispose(); aliens.splice(i, 1); } continue; }
      a.ang += dt * .35; a.fase += dt; const PA = posDe(a.alvo), up = upEm(PA).clone(), base = a.base.addScaledVector(up, -a.base.dot(up)).normalize();
      const w = PA.clone().addScaledVector(base.clone().applyAxisAngle(up, a.ang), a.dist), gp = chaoPonto(dirDe(w).clone()); const u2 = upEm(gp).clone(); gp.addScaledVector(u2, 1.2 + Math.sin(a.fase * 2) * .3);
      if (noPlanalto(gp)) gp.y = Math.max(gp.y, chaoEm(gp.x, gp.z, 99) + 1.2);
      /* não atravessa paredes: se o próximo passo cai dentro de uma construção, sobe por cima dela */
      _np.copy(g.position).lerp(gp, 1 - Math.exp(-dt * 1.3)); if (bloqueado(_np)) { _np.copy(g.position).addScaledVector(upEm(g.position), dt * 3.5); }
      g.position.copy(_np); orienta(g, upEm(g.position).clone(), _t.copy(PA).sub(g.position));
      a.cd -= dt; if (a.cd <= 0 && g.position.distanceTo(PA) < 30) { a.cd = 2.8 + Math.random() * 2.2;
        if (amigoAlien() && PA === _P) { const q = g.position.clone().addScaledVector(upEm(g.position), 1.6); poeira(q.x, q.y, q.z, 10, '#ff7ac8', 1.4); }
        else atiraOrbe(g.position.clone().addScaledVector(upEm(g.position), 1.4), 6.5, null, PA); } }
    if (ataque && !avOn() && !aliens.some(a => !a.preso && !a.amigo) && !aliens.some(a => a.amigo)) fimAtaque();
    /* o rei */
    if (chefe) { const c = chefe; c.ang += dt * .45; c.g.position.lerp(castelo.paraMundo(Math.sin(c.ang) * 8, 4.5 + Math.sin(c.ang * 2.3), -1 + Math.cos(c.ang) * 2.5), 1 - Math.exp(-dt * 1.5));
      let alvoC = _P, dC = _P.distanceTo(castelo.centro); for (const u in outros) { const q = outros[u].A.g.position, d = q.distanceTo(castelo.centro); if (d < dC) { dC = d; alvoC = q; } }
      orienta(c.g, castelo.up, _t.copy(alvoC).sub(c.g.position)); if (c.ferido > 0) { c.ferido -= dt; c.g.userData.pele.emissive.set(c.ferido > 0 ? '#ff2040' : '#3a1070'); }
      c.cd -= dt; if (c.cd <= 0) { c.cd = Math.max(1.2, 2.4 - (12 - c.vida) * .08); const de = c.g.position.clone().addScaledVector(castelo.up, 4.2); for (const s of [-1, 0, 1]) atiraOrbe(de, 7.5, _r.clone().multiplyScalar(s * 1.4), alvoC); }
      c.cdM -= dt; if (c.cdM <= 0 && !avOn()) { c.cdM = 14; criaInimigo(Math.random() * 6); criaInimigo(Math.random() * 6); log('👾 O Rei Alien chamou reforços!'); } }
    /* tiros dos alienígenas */
    const peito = _P.clone().addScaledVector(eu.up, .9);
    for (let i = orbes.length - 1; i >= 0; i--) { const o = orbes[i]; o.t += dt; o.m.position.addScaledVector(o.v, dt);
      if (o.t < 99 && dentroBloco(o.m.position)) { poeira(o.m.position.x, o.m.position.y, o.m.position.z, 8, '#ff3fd0', 1.2); o.t = 99; }
      if (esc.t > 0 && o.t < 99 && o.m.position.distanceTo(peito) < 3.1) { poeira(o.m.position.x, o.m.position.y, o.m.position.z, 8, '#ffe27a', 1.4); o.t = 99; tone(1400, .04, 'triangle', .03); }
      if (o.meu && o.m.position.distanceTo(peito) < .75) { leva(); o.t = 99; }
      if (o.t > 6) { lua.remove(o.m); o.m.material.dispose(); orbes.splice(i, 1); } }
    /* meus tiros (bolhas, luz) */
    for (let i = bolhasT.length - 1; i >= 0; i--) { const b = bolhasT[i]; b.t += dt; b.m.position.addScaledVector(b.v, dt); b.m.rotation.y += dt * 3;
      if (b.tipo === 'luz' || b.tipo === 'flecha' || b.tipo === 'lanca') { let alvo = null, dm = 10; for (const a of aliens.concat(tpl.al)) { if (a.preso || a.foge) continue; const d = a.g.position.distanceTo(b.m.position); if (d < dm) { dm = d; alvo = a; } } if (alvo) b.v.lerp(_t.copy(alvo.g.position).addScaledVector(upEm(alvo.g.position), 1).sub(b.m.position).normalize().multiplyScalar(22), Math.min(1, dt * 3)); }
      if (b.t < 99 && acertaEm(b.m.position, b.raio || 1, b.dano || 1)) b.t = 99;
      if (b.t < 99 && dentroBloco(b.m.position)) b.t = 99;
      if (b.t > 1.6) { lua.remove(b.m); b.m.material.dispose(); if (b.tipo === 'luz' || b.tipo === 'terra' || b.tipo === 'tomate') b.m.geometry.dispose(); if (b.tipo === 'flecha' || b.tipo === 'lanca') b.m.traverse(o => { o.geometry?.dispose?.(); }); bolhasT.splice(i, 1); } }
    /* bases: a torre atira em quem chega perto */
    for (const B of bases) { if (B.aberta) continue; B.nucleo.rotation.y += dt * 1.5; const np = B.nucleo.getWorldPosition(_hp), d = np.distanceTo(_P);
      if (d < 18 && !amigoAlien()) { B.cd -= dt; if (B.cd <= 0) { B.cd = 2.4 + Math.random(); atiraOrbe(B.torre.getWorldPosition(new T.Vector3()), 6.5); } } }
  }

  /* ================= estados ================= */
  let estado = 'viagem', raf = 0, ult = performance.now(), vivo = true, tLuz = 0;
  espaco.add(cam);
  setTimeout(() => flash(0, 1400), 60);
  function entraLua() {
    estado = 'pouso'; legenda('');
    espaco.remove(cam); lua.add(cam); nave.visible = false; cam.up.set(0, 1, 0);
    eu.y = 7; eu.vy = -1.2; eu.yaw = eu.yawAnt = 0; eu.f.set(0, 0, -1); eu.pitch = -.35;
    setTimeout(() => flash(0, 1400), 120);
    setTimeout(() => { legenda('Bem-vindo ao Mooncraft! 🌙', 'Pule, pegue diamantes 💎 e construa sua base'); tone(880, .2, 'triangle', .05); }, 900);
    setTimeout(() => legenda(''), 5200);
  }
  function comecaAndar() {
    if (INT) INT.abre(intO);
    if (rede && rede.conectado()) { rede.enviar({ t: 'lua_ini' }); pede('estado'); atualizaOutros(); rede.enviar({ t: 'lua_faz', ev: 'ini' }); rede.enviar({ t: 'lua_tpl', ev: 'estado' }); }
    estado = 'lua'; $('.lua-topo').hidden = false; barra.hidden = false; $('.lua-mira').hidden = false;
    if (ehToque) { ctl.hidden = false; joyEl.hidden = false; }
    if (!ehToque) { ajuda(true); setTimeout(() => ajuda(false), 14000); } montaBarra();
    const d = $('.lua-dica'); d.hidden = false; d.textContent = ehToque ? 'Arraste para olhar · toque no chão para construir' : 'Arraste com o mouse para olhar · clique coloca · botão direito tira';
    setTimeout(() => { d.style.opacity = 0; }, 7000);
  }
  const _P = new T.Vector3(), _up = new T.Vector3(), _r = new T.Vector3(), _t = new T.Vector3(), camFalsa = new T.PerspectiveCamera();
  function quadroLua(dt, tSeg) {
    if (tun.on) { tunelQuadro(dt, tSeg); aventura(dt, tSeg); return; }
    const e1 = estado === 'lua';
    let movendo = false;
    _P.set(eu.x, eu.y, eu.z); upEm(_P, _up); fazenda.up(_P, _up, e1); giraUp(dt);
    /* para onde olho: gira em volta do "para cima" do lugar onde estou na esfera */
    const dYaw = eu.yaw - eu.yawAnt; eu.yawAnt = eu.yaw; if (dYaw) eu.f.applyAxisAngle(_up, dYaw);
    projF(); _r.crossVectors(eu.f, _up).normalize();
    _pv.set(eu.x, eu.y, eu.z);
    if (e1) {
      const fw = (tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0) - joy.y, lado = (tec.d ? 1 : 0) - (tec.a ? 1 : 0) + joy.x;
      if (!travado && !ehToque) eu.yaw += ((tec.arrowleft ? 1 : 0) - (tec.arrowright ? 1 : 0)) * 2 * dt;
      const plan = noPlanalto(_P), vel = voar ? 7 : eu.chao ? (plan ? 2.6 : 3.8) : 2.8;
      if (Math.abs(fw) > .05 || Math.abs(lado) > .05) { movendo = true;
        const nx = eu.x + (eu.f.x * fw + _r.x * lado) * vel * dt, ny = eu.y + (eu.f.y * fw + _r.y * lado) * vel * dt, nz = eu.z + (eu.f.z * fw + _r.z * lado) * vel * dt;
        if (plan) { const n = Math.max(1, Math.ceil(Math.hypot(nx - eu.x, nz - eu.z) / .08)), sx = (nx - eu.x) / n, sz = (nz - eu.z) / n, preso = bateCorpo(eu.x, eu.z, eu.y);
          for (let i = 0; i < n; i++) { if (preso || !bateCorpo(eu.x + sx, eu.z, eu.y)) eu.x += sx; if (preso || !bateCorpo(eu.x, eu.z + sz, eu.y)) eu.z += sz; }
          eu.y = ny; } else { eu.x = nx; eu.y = ny; eu.z = nz; }
        if (eu.chao && !voar) { eu.passo += dt * 2.2; if (eu.passo > .5) { eu.passo = 0; eu.lado = -eu.lado; if (!plan || !colunas.size || chaoEm(eu.x, eu.z, eu.y) === 0) pegada(_P, _up, eu.f, eu.lado); eu.vy = 1.1; eu.chao = false; eu.tAr = -1; tone(150, .03, 'sine', .015); } } }
      castelo.colide(); templo.colide();
    }
    /* gravidade da Lua (para o centro da esfera), mochila a jato e voo */
    eu.jato = false;
    const sobe = tec[' '] || jatoToque, desce = tec.shift || tec.c || desceToque;
    if (voar && e1) eu.vy = ((sobe ? 1 : 0) - (desce ? 1 : 0)) * 4;
    else {
      eu.tAr += dt;
      if (classe === 'anjo') eu.comb = 1;
      if (e1 && sobe && !eu.chao && eu.tAr > .25 && eu.comb > 0) { eu.jato = true; eu.vy = Math.min(2.8, eu.vy + 5.5 * dt); eu.comb = Math.max(0, eu.comb - dt / 5);
        if (Math.random() < .5) poeira(eu.x, eu.y + .5, eu.z, 1, Math.random() < .5 ? '#ffb347' : '#ffe14a', .6);
        if (Math.floor(tSeg * 12) !== eu.somJ) { eu.somJ = Math.floor(tSeg * 12); tone(90 + Math.random() * 40, .06, 'sawtooth', .012); } }
      eu.vy -= G_LUA * dt;
    }
    eu.x += _up.x * eu.vy * dt; eu.y += _up.y * eu.vy * dt; eu.z += _up.z * eu.vy * dt;
    if (eu.chao) eu.comb = Math.min(1, eu.comb + dt * .5);
    _P.set(eu.x, eu.y, eu.z); upEm(_P, _up);
    fazenda.up(_P, _up, false); const alt = fazenda.dentro ? fazenda.alt(_P) : chaoAlt(_P, _up);
    if (alt <= 0) { if (!eu.chao && eu.vy < -1.6) poeira(eu.x, eu.y, eu.z, 8); eu.x -= _up.x * alt; eu.y -= _up.y * alt; eu.z -= _up.z * alt; eu.vy = voar ? Math.max(0, eu.vy) : 0; eu.chao = true;
      if (estado === 'pouso') { poeira(eu.x, eu.y, eu.z, 30); comecaAndar(); } }
    else if (alt > .02) eu.chao = false;
    fazenda.colide(_pv);
    _P.set(eu.x, eu.y, eu.z);
    if (_P.distanceTo(CEN) > R_LUA + 260) { const d = dirDe(_P).clone(); _P.copy(CEN).addScaledVector(d, R_LUA + 260); eu.x = _P.x; eu.y = _P.y; eu.z = _P.z; eu.vy = Math.min(0, eu.vy); }
    $('.lua-jato i').style.width = Math.round(eu.comb * 100) + '%';
    /* câmera nos olhos, de trás ou girando em volta */
    const U = eu.up, cabeca = _P.clone().addScaledVector(U, ALTURA), olhar = eu.f.clone().multiplyScalar(Math.cos(eu.pitch)).addScaledVector(U, Math.sin(eu.pitch));
    const orb = orbita() && estado !== 'pouso';
    astro.visible = (vista === 3 || orb) && estado !== 'pouso';
    if (astro.visible) { astro.position.copy(_P); orienta(astro, U, eu.f); eu.anda += dt * (movendo && eu.chao ? 9 : 0); animaAstro(EU, movendo, eu.anda, eu.jato || (voar && sobe)); }
    cam.up.copy(U);
    if (orb) { INT.CAM.aplica(camFalsa, _t.set(0, 0, 0), 0, dt); const alvo = _P.clone().addScaledVector(U, 1.1), tras = eu.f.clone().negate().applyAxisAngle(U, INT.CAM.oy);
      cam.position.copy(alvo).addScaledVector(tras, Math.cos(INT.CAM.op) * INT.CAM.dist).addScaledVector(U, Math.sin(INT.CAM.op) * INT.CAM.dist); if (fazenda.dentro) fazenda.camDentro(cam.position); cam.lookAt(alvo); }
    else if (astro.visible) { cam.position.copy(cabeca).addScaledVector(olhar, -3.6).addScaledVector(U, .35); if (fazenda.dentro) fazenda.camDentro(cam.position); else { const ac = chaoAlt(cam.position, U); if (ac < .4) cam.position.addScaledVector(U, .4 - ac); } cam.lookAt(cabeca.clone().add(olhar)); }
    else { cam.position.copy(cabeca); cam.lookAt(cabeca.clone().add(olhar)); }
    /* amigos: andam até onde o servidor disse; e eu conto onde estou */
    if (e1) {
      for (const u in outros) { const o = outros[u], a = o.alvo; if (!a) continue; const g = o.A.g, k = 1 - Math.exp(-dt * 8), ant = g.position.clone();
        g.position.lerp(a.pos, k); o.f = (o.f || a.f.clone()).lerp(a.f, k); orienta(g, upEm(g.position).clone(), o.f);
        const mv = ant.distanceTo(g.position) > .02; o.fase += dt * (mv ? 9 : 0); animaAstro(o.A, mv, o.fase, a.jato); if (o.A.classe !== a.classe) vesteClasse(o.A, a.classe); coracoes(o, classe === 'medico' ? a.vidas : null); }
      if (rede && rede.conectado()) { const agora = performance.now(), p = [+eu.x.toFixed(2), +eu.z.toFixed(2), 0], q = [+eu.y.toFixed(2), +eu.f.x.toFixed(3), +eu.f.y.toFixed(3), +eu.f.z.toFixed(3), (eu.jato || (voar && sobe)) ? 1 : 0, CLASSES[classe] ? CLASSES[classe].num : 0, vidas], ch = p.concat(q).join(',');
        if (ch !== eu.ultCh && agora - (eu.ultEnv || 0) > 120) { eu.ultCh = ch; eu.ultEnv = agora; rede.enviar({ t: 'pos', z: 'l', p, q }); } }
      if (INT) { let pb = null, pd = 3; for (const u in outros) { const d = outros[u].A.g.position.distanceTo(_P); if (d < pd) { pd = d; pb = u; } } if ((pb || '') !== eu.pertoU) { eu.pertoU = pb || ''; INT.perto(pb ? { u: pb, n: outros[pb].n } : null); } }
    }
    terraCeu.rotation.y += dt * .02; nuvCeu.rotation.y += dt * .03;
    /* o sol acompanha a gente: é sempre dia onde a criança está (a não ser no /noite) */
    sol.position.copy(_P).addScaledVector(U, 60).addScaledVector(eu.f, 18).addScaledVector(_r, 32); sol.target.position.copy(_P);
    /* cristais brilham e giram; pega quando chega perto */
    for (const c of cristais) { if (!c.vis || (c.base >= 0 && !bases[c.base].aberta)) continue; if (e1 && c.pos.distanceTo(_P) < 1.9) pegaCristal(c); }
    desenhaDiamantes(tSeg);
    /* portas abrem quando alguém chega perto; arma na mão só em primeira pessoa */
    for (const m of portas) { const d = m.position.distanceTo(_P); const f = m.userData.folha; f.rotation.y += ((d < 1.8 ? -1.4 : 0) - f.rotation.y) * Math.min(1, dt * 6); }
    armaG.visible = arma && !astro.visible; armaG.children.forEach(o => { if (o.userData.gira) o.rotation.y += dt * 3; });
    for (let i = poeiras.length - 1; i >= 0; i--) { const p = poeiras[i]; p.userData.t += dt; p.userData.v.addScaledVector(p.userData.up, -G_LUA * dt); p.position.addScaledVector(p.userData.v, dt); p.material.opacity = Math.max(0, 1 - p.userData.t / 2.2);
      if (p.userData.t > 2.2) { lua.remove(p); p.material.dispose(); poeiras.splice(i, 1); } }
    tLuz += dt; if (luzesSujas || tLuz > .5) { tLuz = 0; luzesSujas = false; atualizaLuzes(); }
    aventura(dt, tSeg);
    /* mostra onde a peça vai */
    fantasma.visible = contorno.visible = marcaTirar.visible = false;
    if (e1 && !arma) { const a = mirando();
      if (a && !a.fora && modo === 'por') { fantasma.visible = contorno.visible = true; fantasma.geometry = geoB[FORMAS[forma][0]]; fantasma.rotation.y = giro * Math.PI / 2; fantasma.position.set(a.pos[0] + .5, a.pos[1] + .5, a.pos[2] + .5); contorno.position.copy(fantasma.position); fantasma.material.color.set(PECAS[hot[slot]].cor === '#ffffff' && PECAS[hot[slot]].tex ? '#ffe14a' : PECAS[hot[slot]].cor); }
      else if (a && modo === 'tirar' && a.tirar) { marcaTirar.visible = true; marcaTirar.position.copy(blocos.get(a.tirar).m.position); } }
  }
  function laco(t) {
    if (!vivo) return; raf = requestAnimationFrame(laco);
    const dt = Math.min(.05, (t - ult) / 1000); ult = t;
    prQ(dt);
    if (estado === 'viagem') { quadroViagem(dt); R.render(espaco, cam); }
    else { quadroLua(dt, t / 1000); if (tun.on && tun.cena) { cam.updateMatrixWorld(); R.render(tun.cena, cam); } else R.render(lua, cam); }
  }
  raf = requestAnimationFrame(laco);
  tone(120, .6, 'sawtooth', .03);

  function volta(res) {
    if (estado === 'saindo') return; estado = 'saindo'; if (document.pointerLockElement) document.exitPointerLock();
    legenda('Voltando para a Terra… 🌍'); flash(1, 900); tone(500, .3, 'triangle', .04);
    setTimeout(() => { destroi(); onSair && onSair(res || null); }, 1000);
  }
  function destroi() {
    vivo = false; document.body.classList.remove('lua-on'); if (INT) INT.fecha(intO); cancelAnimationFrame(raf); removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('resize', tam);
    document.removeEventListener('pointerlockchange', muda); document.removeEventListener('mousemove', mm);
    clearTimeout(guardaT); ls.set(LS, [...blocos.values()].map(b => [b.x, b.y, b.z, PECAS[b.p].id, b.f, b.r]));
    for (const c of [espaco, lua]) { c.background?.dispose?.(); c.traverse(o => { o.geometry?.dispose?.(); [].concat(o.material || []).forEach(m => { m.map?.dispose?.(); m.dispose?.(); }); }); }
    R.dispose(); R.forceContextLoss(); raiz.remove();
  }
  const intO = { balao(u, n, x) { const o = outros[u]; if (!o) return false; INT.balao(T, o.A.g, n, x, 2.05); return true; }, meuBalao(x) { INT.balao(T, astro, 'Você', x, 2.05); }, podeT: () => estado === 'lua' && cmdF.hidden && painel.hidden };
  function sincroniza(lista) {
    const meus = [...blocos.values()].map(b => [b.x, b.y, b.z, PECAS[b.p].id, b.f, b.r]);
    for (const k of [...blocos.keys()]) tiraBloco(k, false);
    for (const v of lista) if (IDX[v[3]] != null) poeBloco(v[0], v[1], v[2], IDX[v[3]], v[4], v[5], false, v[6]);
    compartilhada = true; desfazer.length = 0;
    if (!lista.length && meus.length) { /* a primeira base da Lua de todo mundo é a que estava neste aparelho */
      const fila = meus.slice(0, 1500); const vai = () => { if (!vivo) return; for (const v of fila.splice(0, 20)) { if (poeBloco(v[0], v[1], v[2], IDX[v[3]], v[4], v[5], false)) rede.enviar({ t: 'lua_por', b: v }); } guarda(); if (fila.length) setTimeout(vai, 1000); }; vai();
      log('🌕 Sua base agora é de todo mundo que vier à Lua!'); }
    else if (lista.length) log('👥 Esta é a base da Lua de todo mundo: construam juntos!');
    guarda();
  }
  function recebe(m) {
    if (!vivo) return;
    if (m.t === 'online') { if (estado === 'lua') atualizaOutros(); return; }
    if (m.t === 'pos') { const o = outros[m.u]; if (m.z && m.z !== 'l') { if (o) { lua.remove(o.A.g); log(`🚀 ${o.n} voltou para a Terra`); delete outros[m.u]; const n = Object.keys(outros).length, el = $('.lua-gente'); el.hidden = !n; el.textContent = '👥 ' + (n + 1); } return; } if (!o) { atualizaOutros(); return; } if (m.p) o.alvo = alvoDe(m.p, m.q); return; }
    if (m.t === 'lua_cura') { vidas = 5; hudVidas(); brilhoCura(_P); legenda(`💖 ${nomeDe(m.n, m.de)} cuidou de você!`, 'Vidas cheias de novo'); setTimeout(() => legenda(''), 3200); [880, 1175, 1568].forEach((f, i) => setTimeout(() => tone(f, .12, 'sine', .05), i * 80)); return; }
    if (m.t === 'lua_faz') { if (m.agora) srvOff = m.agora - Date.now();
      if (m.ev === 'tudo') { fazP = m.p && typeof m.p === 'object' ? m.p : {}; for (let i = 0; i < fazenda.camas.length; i++) fazMostra(i); return; }
      if (m.ev === 'p') { const i = +m.i; if (!(i >= 0 && i < fazenda.camas.length)) return; if (m.v) fazP[i] = m.v; else delete fazP[i]; fazMostra(i); return; } return; }
    if (m.t === 'lua_tpl') { if (m.agora) srvOff = m.agora - Date.now();
      if (m.ev === 'estado') { tpl.prox = m.prox || 0; tpl.volta = m.volta || 0; templo.temCristal = agoraS() >= tpl.volta; if (m.lad && (!tpl.lad || tpl.lad.id !== m.lad.id)) tplLadroes(m.lad); return; }
      if (m.ev === 'ladroes') { tplLadroes(m.lad); return; }
      if (m.ev === 'prende') { if (tpl.lad && tpl.lad.id === m.lid) { const a = tpl.al.find(x => x.id === m.id); if (a) tplPrende(a, m.u === (rede && rede.eu)); } return; }
      if (m.ev === 'salvo') { tpl.prox = m.prox || 0; tplSalvo(rede && m.u !== rede.eu ? nomeDe(m.n, m.u) : null); return; }
      if (m.ev === 'roubou') { tpl.prox = m.prox || 0; tplRoubou(m.volta || 0); return; } return; }
    if (m.t === 'lua_mundo') { sincroniza(Array.isArray(m.b) ? m.b : []); return; }
    if (m.t === 'lua_por') { const v = m.b || []; if (IDX[v[3]] != null && poeBloco(v[0], v[1], v[2], IDX[v[3]], v[4], v[5], true, v[6])) tone(700, .03, 'triangle', .015); return; }
    if (m.t === 'lua_tirar') { tiraBloco(m.k); return; }
    if (m.t === 'lua_tirados') { for (const k of m.ks || []) tiraBloco(k, false); guarda(); return; }
    if (m.t === 'hist' && m.h) { const ant = hist.etapa; Object.assign(hist, m.h); hist.pistas = Array.isArray(m.h.pistas) ? m.h.pistas.slice() : [];
      if (m.pista != null && rede && m.u !== rede.eu) { const p = pistas[m.pista]; if (p) { legenda(`${p.e} ${nomeDe(m.n, m.u)} achou a pista ${p.i + 1} de 5!`, p.txt); setTimeout(() => legenda(''), 5500); tone(880, .1, 'triangle', .05); } }
      if (hist.etapa === 2 && ant !== 2 && estado === 'lua') { log('🍦 O sorveteiro foi abduzido! Siga as pistas até o castelo do Rei Alien.'); castelo.poeVend(); }
      if (hist.etapa >= 3) resgateFeito = true;
      return; }
    if (m.t === 'lua_av') { const ag = performance.now();
      const prox = () => { if (m.prox) proxAtaque = Math.max(0, (m.prox - (m.agora || Date.now())) / 1000); };
      if (m.ev === 'estado') { if (m.h) { Object.assign(hist, m.h); hist.pistas = (m.h.pistas || []).slice(); resgateFeito = hist.etapa >= 3; }
        prox(); if (m.ataque) ataqueDoServidor(m.ataque); if (m.chefe) comecaChefe(m.chefe.vida); return; }
      if (m.ev === 'ataque') { prox(); ataqueDoServidor(m.ataque); return; }
      if (m.ev === 'reforco') { for (const a of m.aliens || []) if (!aliens.some(x => x.id === a.id)) criaInimigo(a.ang, a.id, a.alvo, a.dist); log('👾 O Rei Alien chamou reforços!'); return; }
      if (m.ev === 'prende') { const a = aliens.find(x => x.id === m.id); if (a) prende(a, m.u === (rede && rede.eu)); return; }
      if (m.ev === 'fim') { for (const a of aliens) if (!a.preso) prende(a, true); prox(); fimAtaque(m.u && rede && m.u !== rede.eu ? m.n : null); return; }
      if (m.ev === 'chefe') { comecaChefe(m.vida || 12); if (rede && m.u !== rede.eu) log(`👑 ${nomeDe(m.n, m.u)} chegou no castelo: o Rei Alien apareceu!`); return; }
      if (m.ev === 'vida') { if (chefe) { chefe.vida = m.vida; chefe.ferido = .2; atualizaChefe(); } return; }
      if (m.ev === 'vitoria') { prox(); hist.etapa = 3; venceChefe(rede && m.u !== rede.eu ? nomeDe(m.n, m.u) : null); return; }
      return; }
  }
  return { destroi, volta, recebe, _dbg: { R, cena: lua, cam, EU, novas: { templo, fazenda, tpl, TES, tun, cavar, entraTunel, tunelSai, especial, fazAcao, get fazP() { return fazP; }, tesCav, mapaEl, esc, get vidas() { return vidas; }, set vidas(v) { vidas = v; hudVidas(); } }, av: { bases, trocaClasse, explosaoLuz, cristais, comecaAtaque, aliens, atira, prende, leva, castelo, pistas, hist, get chefe() { return chefe; }, get vidas() { return vidas; }, get arma() { return arma; }, set prox(v) { proxAtaque = v; },
    vaiPara(d, alt = 1) { const p = chaoPonto(d.clone().normalize()).addScaledVector(upEm(chaoPonto(d.clone().normalize())), alt); eu.x = p.x; eu.y = p.y; eu.z = p.z; eu.vy = 0; } }, outros, get compartilhada() { return compartilhada; }, get estado() { return estado; }, eu, tec, get voar() { return voar; }, blocos, pula, acao, desfaz, comando, contaGotas, cristais, pegaCristal, get nCristais() { return nCristais; }, get hot() { return hot; },
    setSlot: s => { slot = s; montaBarra(); }, setForma: f => { forma = f; montaBarra(); }, abrePainel, trocaVista, pular: () => { viagem.t0 = performance.now() - (DUR + 1) * 1000; }, irPara: t => { viagem.t0 = performance.now() - t * 1000; } } };
}
