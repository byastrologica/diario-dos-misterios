/* Mooncraft: o gira-gira vira foguete, sobe pela atmosfera, a Terra fica pequena, voa até a Lua,
   pousa e a criança anda com a gravidade da Lua, coleta cristais e constrói o que quiser.
   Carregado pelo index.html (vaiLua). */

const G_LUA = 1.62;
const CSS = `
.lua{position:fixed;inset:0;z-index:9000;background:#000;color:#fff;font-family:inherit;touch-action:none;user-select:none;-webkit-user-select:none}
.lua canvas{display:block;width:100%;height:100%}
.lua-legenda{position:absolute;left:50%;top:14%;transform:translateX(-50%);font-size:clamp(18px,3.2vw,30px);font-weight:900;text-align:center;text-shadow:0 2px 12px #000;transition:opacity .6s;pointer-events:none;max-width:90%}
.lua-legenda small{display:block;font-size:.55em;font-weight:700;opacity:.9;margin-top:4px}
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
.lua-mira::before{left:10px;top:2px;width:2px;height:18px}.lua-mira::after{top:10px;left:2px;height:2px;width:18px}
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
const IDX = Object.fromEntries(PECAS.map((p, i) => [p.id, i]));
const FORMAS = [['cubo', '⬛', 'Bloco'], ['meio', '▬', 'Meio'], ['rampa', '◢', 'Rampa'], ['escada', '▟', 'Escada'], ['pilar', '▮', 'Pilar'], ['cupula', '◓', 'Cúpula'], ['placa', '▯', 'Parede']];
const HOT_PADRAO = ['vermelho', 'laranja', 'amarelo', 'verde', 'azul', 'roxo', 'rosa', 'branco', 'luz'];
const N_CRISTAIS = 40;

export function abrirLua(ctx) {
  const { T, tone = () => {}, ehToque = false, onSair, usuario = 'eu' } = ctx;
  const rede = ctx.rede || null, INT = ctx.int || null; /* rede: falar com o servidor do salão; INT: balões, chamar atenção e câmera */
  document.body.classList.add('lua-on');
  if (!document.getElementById('luacss')) { const st = document.createElement('style'); st.id = 'luacss'; st.textContent = CSS; document.head.append(st); }
  const raiz = document.createElement('div'); raiz.className = 'lua'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Mooncraft: viagem à Lua');
  raiz.innerHTML = `<div class="lua-legenda"></div><div class="lua-mira" hidden></div><div class="lua-dica" hidden></div>
   <div class="lua-topo" hidden><div class="lua-marca">🌙 Mooncraft <span class="lua-cri">💎 0</span><span class="lua-cri lua-gente" hidden></span><span class="lua-jato" title="Mochila a jato"><i></i></span></div>
     <button class="lua-bt amarelo" data-l="ajuda">❓</button><span class="lua-esp"></span><button class="lua-bt" data-l="vista">👁 Câmera</button><button class="lua-bt" data-l="voltar">🌍 Voltar para a Terra</button>
     <div class="lua-info" hidden style="flex-basis:100%;max-width:400px"></div></div>
   <div class="lua-barra" hidden></div><div class="lua-painel" hidden></div><div class="lua-joy" hidden><i></i></div><div class="lua-log"></div>
   <form class="lua-cmd" hidden><input autocomplete="off" spellcheck="false" placeholder="Comando… (/ajuda)"></form>
   <div class="lua-ctl" hidden><div><button data-k="desfaz" aria-label="Desfazer">↶</button><button data-k="pulo" aria-label="Pular / mochila a jato">⤒</button></div><div><button data-k="desce" aria-label="Descer" hidden>⤓</button><button data-k="tirar" aria-label="Tirar peça">✖</button><button data-k="por" aria-label="Colocar peça">＋</button></div></div>
   <div class="lua-flash" style="opacity:1"></div>`;
  document.body.append(raiz);
  const $ = s => raiz.querySelector(s);
  const R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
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
    const v = viagem; v.t += dt; const t = v.t;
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
    cam.up.copy(cam.position.clone().normalize().lerp(new T.Vector3(0, 1, 0), e(12, 18, t)).normalize());
    cam.lookAt(mira);
    nave.userData.fogo.scale.setScalar(1 + Math.sin(t * 40) * .15); nave.userData.fogo.visible = t < 22;
    nave.position.x = (Math.random() - .5) * (t < 6 ? .02 : .004); nave.position.y = -.35 + (Math.random() - .5) * (t < 6 ? .02 : .004);
    if (t > DUR - 1.2 && !v.flash) { v.flash = 1; flash(1, 1000); }
    if (t > DUR) entraLua();
  }

  /* ================= superfície da Lua ================= */
  const lua = new T.Scene();
  const ceuDia = texCeu(T, { seed: 3 }); let ceuNoite = null; lua.background = ceuDia;
  lua.add(estrelas(1500, 900, 2));
  const sol = new T.DirectionalLight('#fff4e0', 3); sol.position.set(-60, 45, 30); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 300 }); sol.shadow.bias = -.0006; lua.add(sol, sol.target);
  const hemi = new T.HemisphereLight('#bcd3ff', '#f0c8ff', 1.25); lua.add(hemi);
  /* a Terra no céu da Lua */
  const terraCeu = new T.Mesh(new T.SphereGeometry(28, 64, 48), new T.MeshStandardMaterial({ map: terra.material.map, emissiveMap: terra.material.map, emissive: '#ffffff', emissiveIntensity: .35, roughness: .9 }));
  terraCeu.position.set(220, 260, -520); lua.add(terraCeu);
  const nuvCeu = new T.Mesh(new T.SphereGeometry(28.4, 64, 48), new T.MeshStandardMaterial({ map: nuvens.material.map, transparent: true, depthWrite: false })); nuvCeu.position.copy(terraCeu.position); lua.add(nuvCeu);
  const halo = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#7fc8ff', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); halo.scale.setScalar(95); halo.position.copy(terraCeu.position); lua.add(halo);
  const solDisco = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: '#fff2c0', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); solDisco.scale.setScalar(120); solDisco.position.copy(sol.position).normalize().multiplyScalar(800); lua.add(solDisco);
  /* chão com crateras */
  const crateras = []; { const r = rng(3); for (let i = 0; i < 70; i++) crateras.push([(r() - .5) * 220, (r() - .5) * 220, 2 + Math.pow(r(), 2.2) * 16]); crateras.push([18, -14, 9]); }
  const NL = ruido(77);
  function hTerreno(x, z) {
    let h = NL(x * .02, z * .02, 4) * 3.2 + NL(x * .15, z * .15, 2) * .25;
    for (const [cx, cz, r] of crateras) { const d = Math.hypot(x - cx, z - cz) / r; if (d < 1.35) { h += d < 1 ? -(1 - d * d) * r * .22 : 0; h += Math.exp(-Math.pow((d - 1) / .16, 2)) * r * .09; } }
    if (Math.hypot(x, z) < 6) h *= Math.hypot(x, z) / 6; /* lugar plano do pouso */
    return h;
  }
  const geo = new T.PlaneGeometry(260, 260, 220, 220); geo.rotateX(-Math.PI / 2);
  { const p = geo.attributes.position, cor = new Float32Array(p.count * 3), NC = ruido(55), base = new T.Color('#fbf3e8'), tmp = new T.Color();
    const tintas = ['#d8c6ff', '#ffcfbd', '#bff0e2', '#fff0a8', '#c3d8ff'].map(c => new T.Color(c));
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = hTerreno(x, z); p.setY(i, y);
      const m = NC(x * .012 + 3, z * .012 - 5, 2), n = NC(x * .05, z * .05, 3);
      const k = Math.max(0, Math.min(1, .4 + n * 1.6)); tmp.copy(base).lerp(tintas[Math.min(4, Math.max(0, Math.floor((m + .5) * 5)))], k);
      if (y < -.4) tmp.lerp(new T.Color('#b9a8e8'), Math.min(.45, -y * .08));
      cor[i * 3] = tmp.r; cor[i * 3 + 1] = tmp.g; cor[i * 3 + 2] = tmp.b; }
    geo.setAttribute('color', new T.BufferAttribute(cor, 3)); geo.computeVertexNormals(); }
  const chao = new T.Mesh(geo, new T.MeshStandardMaterial({ map: texChao(T), vertexColors: true, roughness: .95 })); chao.receiveShadow = true; lua.add(chao);
  /* pedrinhas coloridas */
  { const pg = new T.DodecahedronGeometry(.3, 0), pm = new T.MeshStandardMaterial({ color: '#ffffff', roughness: .9, flatShading: true }); const n = 260, im = new T.InstancedMesh(pg, pm, n); const m = new T.Matrix4(), q = new T.Quaternion(), sc = new T.Vector3();
    const tons = ['#e0d6ca', '#cbb8f2', '#f0c2b0', '#b8e2d6', '#f2e6b0', '#b8ccf5'].map(c => new T.Color(c));
    for (let i = 0; i < n; i++) { const x = (Math.random() - .5) * 200, z = (Math.random() - .5) * 200; if (Math.hypot(x, z) < 5) { i--; continue; } const s = .3 + Math.pow(Math.random(), 3) * 3; sc.set(s, s * (.5 + Math.random() * .5), s); q.setFromEuler(new T.Euler(Math.random() * 3, Math.random() * 3, 0)); m.compose(new T.Vector3(x, hTerreno(x, z) + s * .05, z), q, sc); im.setMatrixAt(i, m); im.setColorAt(i, tons[i % tons.length]); }
    im.castShadow = im.receiveShadow = true; lua.add(im); }
  /* o gira-gira pousado e uma bandeira */
  { const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .5, ...o }); const giraLua = new T.Group();
    const d = new T.Mesh(new T.CylinderGeometry(1.08, 1.08, .13, 48), M('#2ec4b6')); d.position.y = .3; giraLua.add(d);
    const b = new T.Mesh(new T.CylinderGeometry(.49, .61, .3, 24), M('#ff3b5c')); b.position.y = .15; giraLua.add(b);
    const ei = new T.Mesh(new T.CylinderGeometry(.17, .19, .65, 16), M('#ffd23a')); ei.position.y = .6; giraLua.add(ei);
    giraLua.traverse(o => { if (o.isMesh) o.castShadow = true; }); giraLua.position.set(2.5, hTerreno(2.5, 1), 1); lua.add(giraLua);
    const mastro = new T.Mesh(new T.CylinderGeometry(.03, .03, 2.4, 8), M('#eee', { metalness: .6 })); mastro.position.set(-2, hTerreno(-2, -2) + 1.2, -2); lua.add(mastro);
    const bc = document.createElement('canvas'); bc.width = 256; bc.height = 160; const bx = bc.getContext('2d'); const bg = bx.createLinearGradient(0, 0, 256, 160); bg.addColorStop(0, '#ff4fa3'); bg.addColorStop(.5, '#8a4dff'); bg.addColorStop(1, '#2f9bff');
    bx.fillStyle = bg; bx.fillRect(0, 0, 256, 160); bx.font = '90px "Segoe UI Emoji",sans-serif'; bx.textAlign = 'center'; bx.textBaseline = 'middle'; bx.fillText('🔎', 128, 84);
    const band = new T.Mesh(new T.PlaneGeometry(1.1, .7), new T.MeshStandardMaterial({ map: canvasTex(T, bc), side: T.DoubleSide })); band.position.set(-1.45, hTerreno(-2, -2) + 2.05, -2); lua.add(band); }

  /* ---------- cristais para coletar (liberam peças especiais) ---------- */
  const LSC = 'lua_cristais_' + usuario, LSCC = 'lua_cris_col_' + usuario;
  let nCristais = +ls.get(LSC, 0) || 0; let colhidos = new Set(ls.get(LSCC, [])); if (colhidos.size >= N_CRISTAIS) colhidos = new Set();
  const CRI_CORES = ['#ff4fd8', '#3fe0ff', '#ffe14a', '#7dff5a', '#a66bff', '#ff8a3d'];
  const cristais = []; { const r = rng(21), geoC = new T.OctahedronGeometry(.22, 0); geoC.scale(1, 2, 1);
    for (let i = 0; i < N_CRISTAIS; i++) { const a = r() * Math.PI * 2, d = 9 + r() * 80, x = Math.cos(a) * d, z = Math.sin(a) * d, c = CRI_CORES[i % CRI_CORES.length];
      const g = new T.Group(), mat = new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .75, roughness: .15, metalness: .1, flatShading: true });
      for (let k = 0; k < 3; k++) { const m = new T.Mesh(geoC, mat); m.position.set((k - 1) * .2, .4 + (k === 1 ? .15 : 0), (k % 2) * .12); m.rotation.z = (k - 1) * .35; m.scale.setScalar(k === 1 ? 1.25 : .85); m.castShadow = true; g.add(m); }
      const sp = new T.Sprite(new T.SpriteMaterial({ map: brilho, color: c, blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: .8 })); sp.scale.setScalar(2.2); sp.position.y = .55; g.add(sp);
      g.position.set(x, hTerreno(x, z), z); g.visible = !colhidos.has(i); g.userData = { i, c, fase: r() * 6 }; lua.add(g); cristais.push(g); } }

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
      default: return 1;
    }
  }
  const chaveB = (x, y, z) => `${x},${y},${z}`, chaveC = (x, z) => `${x},${z}`;
  const LS = 'lua_base2_' + usuario;
  let luzesSujas = true;
  let compartilhada = false;
  const online = () => !!(rede && rede.conectado() && compartilhada);
  function poeBloco(x, y, z, p, f, r, salvar = true, dono = usuario) {
    const k = chaveB(x, y, z); if (blocos.has(k) || !geoB[f] || !matB[p]) return false;
    const m = new T.Mesh(geoB[f], matB[p]); m.position.set(x + .5, y + .5, z + .5); m.rotation.y = r * Math.PI / 2; m.castShadow = m.receiveShadow = true; m.userData.k = k;
    grupoB.add(m); const b = { x, y, z, p, f, r, m, u: dono }; blocos.set(k, b);
    const ck = chaveC(x, z); if (!colunas.has(ck)) colunas.set(ck, []); colunas.get(ck).push(b);
    if (PECAS[p].luz) luzesSujas = true; if (salvar) guarda(); return true;
  }
  function tiraBloco(k, salvar = true) { const b = blocos.get(k); if (!b) return null; grupoB.remove(b.m); blocos.delete(k);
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
  function pegada(x, z, yaw, lado) { const m = new T.Mesh(geoPe, matPe); m.position.set(x + Math.cos(yaw) * .12 * lado, hTerreno(x, z) + .02, z - Math.sin(yaw) * .12 * lado); m.rotation.y = yaw; lua.add(m); pegadas.push(m); if (pegadas.length > 400) lua.remove(pegadas.shift()); }
  const poeiras = [], geoPo = new T.SphereGeometry(.045, 6, 4);
  function poeira(x, y, z, n = 14, cor = '#e8e0f5', forca = 1.6) { for (let i = 0; i < n; i++) { const s = new T.Mesh(geoPo, new T.MeshBasicMaterial({ color: cor, transparent: true })); s.position.set(x, y, z); s.userData.v = new T.Vector3((Math.random() - .5) * forca, Math.random() * forca, (Math.random() - .5) * forca); s.userData.t = 0; lua.add(s); poeiras.push(s); } }

  /* ---------- astronautas: o meu (câmera de fora) e o de cada amigo na Lua ---------- */
  const corDe = u => new T.Color().setHSL((([...String(u)].reduce((a, c) => a + c.charCodeAt(0), 0) * 47) % 360) / 360, .85, .55);
  function criaAstro(cor) {
    const g = new T.Group(), pernas = [], bracos = [];
    const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .5, ...o }); const branco = M('#ffffff'), cA = M(cor), visor = M('#ffb21f', { metalness: .6, roughness: .15, emissive: '#8a4a00', emissiveIntensity: .45 });
    const corpo = new T.Mesh(new T.CapsuleGeometry(.24, .36, 6, 14), branco); corpo.position.y = .88; g.add(corpo);
    const cinto = new T.Mesh(new T.CylinderGeometry(.252, .252, .08, 18), cA); cinto.position.y = .72; g.add(cinto);
    const cab = new T.Mesh(new T.SphereGeometry(.24, 22, 16), branco); cab.position.y = 1.34; g.add(cab);
    const vis = new T.Mesh(new T.SphereGeometry(.2, 22, 14, Math.PI * 1.15, Math.PI * .7, Math.PI * .28, Math.PI * .4), visor); vis.scale.setScalar(1.12); vis.position.y = 1.34; g.add(vis);
    const moch = new T.Mesh(new T.BoxGeometry(.38, .44, .2), cA); moch.position.set(0, .98, .28); g.add(moch);
    const chamas = new T.Group(); for (const sx of [-.1, .1]) { const f = new T.Mesh(new T.ConeGeometry(.07, .4, 12, 1, true), new T.MeshBasicMaterial({ color: '#ffb347', transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false })); f.rotation.x = Math.PI; f.position.set(sx, .58, .3); chamas.add(f); }
    chamas.visible = false; g.add(chamas);
    for (const sx of [-1, 1]) { const piv = new T.Group(); piv.position.set(sx * .12, .55, 0); const p = new T.Mesh(new T.CapsuleGeometry(.09, .3, 4, 10), branco); p.position.y = -.25; piv.add(p); const bota = new T.Mesh(new T.BoxGeometry(.17, .1, .24), cA); bota.position.set(0, -.5, -.03); piv.add(bota); g.add(piv); pernas.push(piv);
      const pb = new T.Group(); pb.position.set(sx * .33, 1.08, 0); const br = new T.Mesh(new T.CapsuleGeometry(.075, .3, 4, 10), branco); br.position.y = -.2; pb.add(br); pb.rotation.z = sx * .18; g.add(pb); bracos.push(pb); }
    g.traverse(o => { if (o.isMesh) o.castShadow = true; }); lua.add(g); return { g, pernas, bracos, chamas };
  }
  function animaAstro(A, movendo, fase, jato) { const ang = movendo ? Math.sin(fase) * .6 : 0; A.pernas[0].rotation.x = ang; A.pernas[1].rotation.x = -ang; A.bracos[0].rotation.x = -ang * .7; A.bracos[1].rotation.x = ang * .7; A.chamas.visible = !!jato; if (jato) A.chamas.scale.setScalar(.8 + Math.random() * .4); }
  const EU = criaAstro(corDe(usuario)), astro = EU.g, pernas = EU.pernas, bracos = EU.bracos, chamas = EU.chamas; astro.visible = false;
  function rotulo(txt) { const c = document.createElement('canvas'); c.width = 320; c.height = 72; const x = c.getContext('2d'); x.font = '800 34px system-ui,sans-serif'; const w = Math.min(300, x.measureText(txt).width + 36);
    x.fillStyle = 'rgba(40,20,110,.85)'; x.beginPath(); x.roundRect ? x.roundRect((320 - w) / 2, 8, w, 56, 28) : x.rect((320 - w) / 2, 8, w, 56); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 160, 37);
    const s = new T.Sprite(new T.SpriteMaterial({ map: canvasTex(T, c), transparent: true, depthWrite: false })); s.scale.set(1.4, .32, 1); return s; }
  /* amigos na Lua */
  const outros = {};
  function atualizaOutros() {
    if (!rede) return; const vivos = new Set();
    for (const p of rede.online()) { if (p.u === rede.eu || p.z !== 'l') continue; vivos.add(p.u); let o = outros[p.u];
      if (!o) { const A = criaAstro(corDe(p.u)), n = rede.nome(p.n, p.u), nm = rotulo(n); nm.position.y = 1.95; A.g.add(nm); o = outros[p.u] = { A, n, alvo: null, fase: 0 }; if (p.p) { A.g.position.set(p.p[0], p.q ? +p.q[0] || 0 : hTerreno(p.p[0], p.p[1]), p.p[1]); } log(`👩‍🚀 ${n} chegou na Lua!`); }
      if (p.p && !o.alvo) o.alvo = { x: p.p[0], z: p.p[1], yaw: p.p[2], y: p.q ? +p.q[0] || 0 : hTerreno(p.p[0], p.p[1]), jato: p.q ? p.q[2] : 0 }; }
    for (const u in outros) if (!vivos.has(u)) { const o = outros[u]; lua.remove(o.A.g); log(`🚀 ${o.n} voltou para a Terra`); delete outros[u]; }
    const n = Object.keys(outros).length, el = $('.lua-gente'); el.hidden = !n; el.textContent = '👥 ' + (n + 1);
  }

  /* ---------- jogador ---------- */
  const eu = { x: 0, z: 3, y: 0, vy: 0, yaw: 0, pitch: -.1, chao: true, passo: 0, lado: 1, tAr: 0, comb: 1, jato: false, anda: 0 };
  eu.y = hTerreno(eu.x, eu.z);
  const ALTURA = 1.35, SUBIDA = .6;
  function chaoEm(x, z, pes) {
    let h = hTerreno(x, z); const col = colunas.get(chaveC(Math.floor(x), Math.floor(z))); if (!col) return h;
    for (const b of col) { const t = alturaEm(b, x, z); if (t < 0) continue; const topo = b.y + t; if (topo <= pes + SUBIDA && topo > h) h = topo; }
    return h;
  }
  const bateEm = (x, z, pes) => { const col = colunas.get(chaveC(Math.floor(x), Math.floor(z))); if (!col) return false;
    for (const b of col) { const t = alturaEm(b, x, z); if (t < 0) continue; if (b.y + t > pes + SUBIDA && b.y < pes + ALTURA) return true; } return false; };

  /* ================= controles ================= */
  const tec = {}; let slot = 0, forma = 0, giro = 0, modo = 'por', travado = false, joy = { x: 0, y: 0 }, vista = 1, voar = false, noite = false, jatoToque = false, desceToque = false;
  let hot = ls.get('lua_hot_' + usuario, HOT_PADRAO).map(id => IDX[id] ?? 0); if (hot.length !== 9) hot = HOT_PADRAO.map(id => IDX[id]);
  const liberada = i => !PECAS[i].custo || nCristais >= PECAS[i].custo;
  const desfazer = [];
  const barra = $('.lua-barra'), painel = $('.lua-painel');
  const amostra = p => p.tex ? `background:url(${matB[IDX[p.id]].map.image.toDataURL()}) center/cover` : `background:${p.cor}${p.id === 'vidro' ? ';opacity:.6' : ''}${p.luz ? `;box-shadow:0 0 10px ${p.luz},0 0 0 2px #fff` : ''}`;
  function montaBarra() {
    const F = FORMAS[forma];
    barra.innerHTML = hot.map((pi, i) => { const p = PECAS[pi]; return `<button class="lua-p ${i === slot && modo === 'por' ? 'on' : ''}" data-s="${i}" title="${p.n}"><kbd>${i + 1}</kbd><i style="${amostra(p)}"></i>${p.n.split(' ')[0]}</button>`; }).join('') +
      `<span class="lua-sep"></span><button class="lua-p" data-m="forma" title="Trocar forma (F)"><b>${F[1]}</b>${F[2]}</button><button class="lua-p" data-m="girar" title="Girar peça (R)"><b>↻</b>Girar</button>` +
      `<button class="lua-p ${modo === 'tirar' ? 'on' : ''}" data-m="tirar" title="Tirar peça (Q)"><b>✖</b>Tirar</button><button class="lua-p" data-m="desfaz" title="Desfazer (Z)"><b>↶</b>Voltar</button><button class="lua-p" data-m="painel" title="Caixa de peças (E)"><b>🎨</b>Peças</button>`;
    $('.lua-cri').textContent = '💎 ' + nCristais;
  }
  function montaPainel() {
    painel.innerHTML = `<h3>🎨 Caixa de peças</h3><p>Escolha uma peça para colocar no espaço <b>${slot + 1}</b> da barra. Pegue 💎 cristais pela Lua para liberar as peças com cadeado!</p>
      <div class="lua-grade">${PECAS.map((p, i) => liberada(i) ? `<button class="lua-p ${hot[slot] === i ? 'on' : ''}" data-pp="${i}" title="${p.n}"><i style="${amostra(p)}"></i>${p.n}</button>` : `<button class="lua-p" disabled title="Precisa de ${p.custo} cristais"><b>🔒</b>💎 ${p.custo}</button>`).join('')}</div>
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
    tone(700, .04, 'triangle', .03); montaBarra(); });
  const AJUDA_PC = '<b>Andar:</b> W A S D · <b>olhar:</b> mouse (clique na tela) · <b>Espaço</b> pula — segure no ar para a <b>mochila a jato</b><br><b>Clique</b> coloca · <b>botão direito</b> tira · <b>rodinha</b> ou <b>1–9</b> trocam a peça · <b>E</b> caixa de peças · <b>F</b> forma · <b>R</b> gira · <b>G</b> copia a peça que você mira · <b>Z</b> desfaz · <b>V</b> câmera · <b>/</b> comandos';
  const AJUDA_TOQUE = '<b>Joystick</b> anda · <b>arraste</b> para olhar · <b>toque</b> coloca · <b>✖</b> tira · segure <b>⤒</b> no ar para a <b>mochila a jato</b> · <b>🎨</b> abre a caixa de peças · <b>↶</b> desfaz';
  const ajuda = v => { const el = $('.lua-info'); el.hidden = !v; if (v) el.innerHTML = `🌙 <b>Você está na Lua!</b> A gravidade aqui é 6 vezes mais fraca: os pulos são altos e lentos. Junte 💎 cristais coloridos para liberar peças especiais.<br>${ehToque ? AJUDA_TOQUE : AJUDA_PC}`; };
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
    if (c === 'ajuda' || c === 'help') log('Comandos: /voar /andar /base /dia /noite /camera /peca <nome> /limpar');
    else if (c === 'voar') { voar = true; eu.vy = 0; $('[data-k="desce"]').hidden = false; log('🕊️ Modo voo: Espaço sobe, Shift desce. /andar volta ao normal'); }
    else if (c === 'andar') { voar = false; $('[data-k="desce"]').hidden = true; log('🚶 Andando com a gravidade da Lua'); }
    else if (c === 'base') { eu.x = 0; eu.z = 3; eu.y = chaoEm(0, 3, 99); eu.vy = 0; log('📍 De volta ao lugar do pouso'); }
    else if (c === 'noite' || c === 'dia') { noite = c === 'noite'; if (noite && !ceuNoite) ceuNoite = texCeu(T, { seed: 3, noite: true }); lua.background = noite ? ceuNoite : ceuDia;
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
    if (/^[1-9]$/.test(k)) { slot = +k - 1; modo = 'por'; montaBarra(); if (!painel.hidden) montaPainel(); }
    if (k === 'r') girar();
    if (k === 'q') { modo = modo === 'tirar' ? 'por' : 'tirar'; montaBarra(); }
    if (k === 'f') { forma = (forma + 1) % FORMAS.length; montaBarra(); }
    if (k === 'e') abrePainel(painel.hidden);
    if (k === 'g') contaGotas();
    if (k === 'z') desfaz();
    if (k === 'v') trocaVista();
    if (k === '/' || k === 'enter') { e.preventDefault(); abreCmd(k === '/' ? '/' : ''); } };
  const ku = e => { tec[e.key.toLowerCase()] = false; };
  addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
  /* olhar: mouse travado (computador) ou arrastando (toque) */
  cv.addEventListener('click', () => { if (estado === 'lua' && !ehToque && !travado && painel.hidden && cmdF.hidden) cv.requestPointerLock?.(); });
  const muda = () => { travado = document.pointerLockElement === cv; };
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
    if (k === 'pulo') { pula(); jatoToque = true; } else if (k === 'desce') desceToque = true; else if (k === 'desfaz') desfaz(); else acao(k); });
  const soltaCtl = () => { jatoToque = false; desceToque = false; }; ctl.addEventListener('pointerup', soltaCtl); ctl.addEventListener('pointercancel', soltaCtl); ctl.addEventListener('pointerleave', soltaCtl);
  $('[data-l="voltar"]').addEventListener('click', () => volta());

  const ray = new T.Raycaster();
  function mirando() {
    ray.setFromCamera(new T.Vector2(0, 0), cam); ray.far = vista === 3 || orbita() ? 10.5 : 7;
    const h = ray.intersectObjects([...grupoB.children, chao], false)[0]; if (!h) return null;
    if (h.object.userData.k) { const b = blocos.get(h.object.userData.k); const n = h.face.normal.clone().transformDirection(h.object.matrixWorld); const ax = Math.abs(n.x) > Math.abs(n.y) ? (Math.abs(n.x) > Math.abs(n.z) ? 'x' : 'z') : (Math.abs(n.y) > Math.abs(n.z) ? 'y' : 'z');
      const d = { x: 0, y: 0, z: 0 }; d[ax] = Math.sign(n[ax]); return { tirar: h.object.userData.k, pos: [b.x + d.x, b.y + d.y, b.z + d.z] }; }
    const p = h.point; return { pos: [Math.floor(p.x), Math.floor(p.y + .05), Math.floor(p.z)] };
  }
  function acao(m) {
    if (estado !== 'lua') return;
    const a = mirando(); if (!a) { tone(180, .05, 'square', .02); return; }
    if (m === 'tirar') { const b = a.tirar && tiraBloco(a.tirar); if (b) { if (online()) rede.enviar({ t: 'lua_tirar', k: a.tirar }); desfazer.push({ op: 'tirou', d: [b.x, b.y, b.z, b.p, b.f, b.r] }); tone(260, .08, 'triangle', .04); poeira(b.x + .5, b.y + .5, b.z + .5, 12, PECAS[b.p].cor === '#ffffff' && PECAS[b.p].tex ? '#ffd21f' : PECAS[b.p].cor, 2.2); } else tone(180, .05, 'square', .02); return; }
    const [x, y, z] = a.pos, p = hot[slot];
    /* não deixa colocar uma peça dentro da criança */
    const dentro = Math.floor(eu.x) === x && Math.floor(eu.z) === z && y + 1 > eu.y && y < eu.y + ALTURA;
    if (dentro || blocos.size >= 4000 || !liberada(p)) { tone(180, .05, 'square', .02); if (blocos.size >= 4000) log('A base está cheia! (4000 peças)'); return; }
    if (poeBloco(x, y, z, p, FORMAS[forma][0], giro)) { if (online()) rede.enviar({ t: 'lua_por', b: [x, y, z, PECAS[p].id, FORMAS[forma][0], giro] }); desfazer.push({ op: 'pos', k: chaveB(x, y, z) }); if (desfazer.length > 300) desfazer.shift(); tone(520 + (p % 9) * 45, .06, 'triangle', .04); }
  }
  function desfaz() { const u = desfazer.pop(); if (!u) { log('Nada para desfazer'); return; }
    if (u.op === 'pos') { if (tiraBloco(u.k) && online()) rede.enviar({ t: 'lua_tirar', k: u.k }); }
    else if (poeBloco(...u.d) && online()) { const [x, y, z, p, f, r] = u.d; rede.enviar({ t: 'lua_por', b: [x, y, z, PECAS[p].id, f, r] }); }
    tone(440, .06, 'sine', .04); }
  function contaGotas() { const a = mirando(); if (!a || !a.tirar) return; const b = blocos.get(a.tirar); if (!liberada(b.p)) return;
    let i = hot.indexOf(b.p); if (i < 0) { hot[slot] = b.p; i = slot; ls.set('lua_hot_' + usuario, hot.map(i => PECAS[i].id)); }
    slot = i; forma = FORMAS.findIndex(f => f[0] === b.f); giro = b.r; modo = 'por'; montaBarra(); log('🎯 Copiou: ' + PECAS[b.p].n + ' · ' + FORMAS[forma][2]); tone(900, .05, 'triangle', .04); }
  function pula() { if (estado !== 'lua' || voar || !eu.chao) return; eu.vy = 3.1; eu.chao = false; eu.tAr = 0; tone(330, .12, 'sine', .04); poeira(eu.x, eu.y, eu.z, 10); }
  function pegaCristal(g) {
    g.visible = false; colhidos.add(g.userData.i); nCristais++; ls.set(LSC, nCristais); ls.set(LSCC, [...colhidos]);
    [880, 1109, 1319, 1760].forEach((f, i) => setTimeout(() => tone(f, .09, 'triangle', .05), i * 70));
    poeira(g.position.x, g.position.y + .5, g.position.z, 24, g.userData.c, 2.6);
    const nova = PECAS.find(p => p.custo === nCristais);
    if (nova) { legenda(`Peça nova liberada: ${nova.n}! ✨`, 'Abra a caixa de peças 🎨 para usar'); setTimeout(() => legenda(''), 3500); }
    else log(`💎 Cristal! Você tem ${nCristais}`);
    if (colhidos.size >= N_CRISTAIS) { colhidos = new Set(); ls.set(LSCC, []); setTimeout(() => { cristais.forEach(c => { c.visible = true; }); log('✨ Novos cristais brotaram pela Lua!'); }, 4000); }
    montaBarra();
  }

  /* ================= estados ================= */
  let estado = 'viagem', raf = 0, ult = performance.now(), vivo = true, tLuz = 0;
  espaco.add(cam);
  setTimeout(() => flash(0, 1400), 60);
  function entraLua() {
    estado = 'pouso'; legenda('');
    espaco.remove(cam); lua.add(cam); nave.visible = false; cam.up.set(0, 1, 0);
    eu.y = hTerreno(eu.x, eu.z) + 7; eu.vy = -1.2; eu.yaw = Math.PI * .1; eu.pitch = -.35;
    setTimeout(() => flash(0, 1400), 120);
    setTimeout(() => { legenda('Bem-vindo ao Mooncraft! 🌙', 'Pule, pegue cristais 💎 e construa sua base'); tone(880, .2, 'triangle', .05); }, 900);
    setTimeout(() => legenda(''), 5200);
  }
  function comecaAndar() {
    if (INT) INT.abre(intO);
    if (rede && rede.conectado()) { rede.enviar({ t: 'lua_ini' }); atualizaOutros(); }
    estado = 'lua'; $('.lua-topo').hidden = false; barra.hidden = false; $('.lua-mira').hidden = false;
    if (ehToque) { ctl.hidden = false; joyEl.hidden = false; }
    ajuda(true); setTimeout(() => ajuda(false), 14000); montaBarra();
    const d = $('.lua-dica'); d.hidden = false; d.textContent = ehToque ? 'Arraste para olhar · toque no chão para construir' : 'Clique na tela para olhar com o mouse (Esc solta)';
    setTimeout(() => { d.style.opacity = 0; }, 7000);
  }
  function quadroLua(dt, tSeg) {
    const e1 = estado === 'lua';
    let movendo = false;
    if (e1) {
      const fw = (tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0) - joy.y, lado = (tec.d ? 1 : 0) - (tec.a ? 1 : 0) + joy.x;
      if (!travado && !ehToque) eu.yaw += ((tec.arrowleft ? 1 : 0) - (tec.arrowright ? 1 : 0)) * 2 * dt;
      const vel = voar ? 4.5 : eu.chao ? 2.6 : 2, sx = Math.sin(eu.yaw), cz = Math.cos(eu.yaw);
      const dx = (-sx * fw + cz * lado) * vel * dt, dz = (-cz * fw - sx * lado) * vel * dt;
      if (dx || dz) { movendo = true; const nx = eu.x + dx, nz = eu.z + dz; if (Math.hypot(nx, nz) < 120) { if (!bateEm(nx, eu.z, eu.y)) eu.x = nx; if (!bateEm(eu.x, nz, eu.y)) eu.z = nz; }
        if (eu.chao && !voar) { eu.passo += dt * 2.2; if (eu.passo > .5) { eu.passo = 0; eu.lado = -eu.lado; if (eu.y - hTerreno(eu.x, eu.z) < .05) pegada(eu.x, eu.z, eu.yaw, eu.lado); eu.vy = 1.1; eu.chao = false; eu.tAr = -1; tone(150, .03, 'sine', .015); } } }
    }
    /* gravidade da Lua, mochila a jato e voo */
    eu.jato = false;
    const sobe = tec[' '] || jatoToque, desce = tec.shift || tec.c || desceToque;
    if (voar && e1) { eu.vy = ((sobe ? 1 : 0) - (desce ? 1 : 0)) * 3.2; eu.y += eu.vy * dt; }
    else {
      eu.tAr += dt;
      if (e1 && sobe && !eu.chao && eu.tAr > .25 && eu.comb > 0) { eu.jato = true; eu.vy = Math.min(2.6, eu.vy + 5.5 * dt); eu.comb = Math.max(0, eu.comb - dt / 5);
        if (Math.random() < .5) poeira(eu.x + (Math.random() - .5) * .2, eu.y + .5, eu.z + (Math.random() - .5) * .2, 1, Math.random() < .5 ? '#ffb347' : '#ffe14a', .6);
        if (Math.floor(tSeg * 12) !== eu.somJ) { eu.somJ = Math.floor(tSeg * 12); tone(90 + Math.random() * 40, .06, 'sawtooth', .012); } }
      eu.vy -= G_LUA * dt; eu.y += eu.vy * dt;
    }
    if (eu.chao) eu.comb = Math.min(1, eu.comb + dt * .5);
    const piso = chaoEm(eu.x, eu.z, eu.y);
    if (eu.y <= piso) { if (!eu.chao && eu.vy < -1.6) poeira(eu.x, piso, eu.z, 8); eu.y = piso; eu.vy = Math.max(0, eu.vy); if (!voar) eu.vy = 0; eu.chao = true; if (estado === 'pouso') { poeira(eu.x, piso, eu.z, 30); comecaAndar(); } }
    else if (eu.y - piso > .02) eu.chao = false;
    if (eu.y > 200) { eu.y = 200; eu.vy = Math.min(0, eu.vy); }
    $('.lua-jato i').style.width = Math.round(eu.comb * 100) + '%';
    /* câmera nos olhos ou de fora */
    const cabeca = new T.Vector3(eu.x, eu.y + ALTURA, eu.z);
    const orb = orbita() && estado !== 'pouso';
    astro.visible = (vista === 3 || orb) && estado !== 'pouso';
    if (astro.visible) {
      astro.position.set(eu.x, eu.y, eu.z); astro.rotation.y = eu.yaw; eu.anda += dt * (movendo && eu.chao ? 9 : 0);
      animaAstro(EU, movendo, eu.anda, eu.jato || (voar && sobe));
    }
    if (orb) INT.CAM.aplica(cam, new T.Vector3(eu.x, eu.y + 1.1, eu.z), eu.yaw, dt);
    else if (astro.visible) {
      const f = new T.Vector3(-Math.sin(eu.yaw) * Math.cos(eu.pitch), Math.sin(eu.pitch), -Math.cos(eu.yaw) * Math.cos(eu.pitch));
      cam.position.copy(cabeca).addScaledVector(f, -3.6); cam.position.y += .35;
      cam.position.y = Math.max(cam.position.y, hTerreno(cam.position.x, cam.position.z) + .4);
      cam.rotation.set(eu.pitch, eu.yaw, 0, 'YXZ');
    } else { cam.position.copy(cabeca); cam.rotation.set(eu.pitch, eu.yaw, 0, 'YXZ'); }
    /* amigos: andam até onde o servidor disse; e eu conto onde estou */
    if (e1) {
      for (const u in outros) { const o = outros[u], a = o.alvo; if (!a) continue; const g = o.A.g, k = 1 - Math.exp(-dt * 8), dx = a.x - g.position.x, dz = a.z - g.position.z;
        g.position.x += dx * k; g.position.z += dz * k; g.position.y += (a.y - g.position.y) * k; let dr = ((a.yaw - g.rotation.y) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI; g.rotation.y += dr * Math.min(1, dt * 8);
        const mv = Math.hypot(dx, dz) > .03; o.fase += dt * (mv ? 9 : 0); animaAstro(o.A, mv, o.fase, a.jato); }
      if (rede && rede.conectado()) { const agora = performance.now(), p = [eu.x, eu.z, eu.yaw].map(v => +v.toFixed(2)), q = [+eu.y.toFixed(2), +eu.pitch.toFixed(2), (eu.jato || (voar && sobe)) ? 1 : 0], ch = p.concat(q).join(',');
        if (ch !== eu.ultCh && agora - (eu.ultEnv || 0) > 120) { eu.ultCh = ch; eu.ultEnv = agora; rede.enviar({ t: 'pos', z: 'l', p, q }); } }
      if (INT) { let pb = null, pd = 3; for (const u in outros) { const g = outros[u].A.g, d = Math.hypot(g.position.x - eu.x, g.position.z - eu.z); if (d < pd) { pd = d; pb = u; } } if ((pb || '') !== eu.pertoU) { eu.pertoU = pb || ''; INT.perto(pb ? { u: pb, n: outros[pb].n } : null); } }
    }
    terraCeu.rotation.y += dt * .02; nuvCeu.rotation.y += dt * .03;
    sol.position.set(eu.x - 60, 45, eu.z + 30); sol.target.position.set(eu.x, 0, eu.z);
    /* cristais brilham e giram; pega quando chega perto */
    for (const g of cristais) { if (!g.visible) continue; const u = g.userData; g.rotation.y += dt * .8; g.children[3].material.opacity = .55 + Math.sin(tSeg * 3 + u.fase) * .3;
      if (e1 && Math.hypot(g.position.x - eu.x, g.position.z - eu.z) < 1.3 && Math.abs(g.position.y - eu.y) < 2.2) pegaCristal(g); }
    for (let i = poeiras.length - 1; i >= 0; i--) { const p = poeiras[i]; p.userData.t += dt; p.userData.v.y -= G_LUA * dt; p.position.addScaledVector(p.userData.v, dt); p.material.opacity = Math.max(0, 1 - p.userData.t / 2.2);
      if (p.userData.t > 2.2 || p.position.y < hTerreno(p.position.x, p.position.z) - .1) { lua.remove(p); p.material.dispose(); poeiras.splice(i, 1); } }
    tLuz += dt; if (luzesSujas || tLuz > .5) { tLuz = 0; luzesSujas = false; atualizaLuzes(); }
    /* mostra onde a peça vai */
    fantasma.visible = contorno.visible = marcaTirar.visible = false;
    if (e1) { const a = mirando();
      if (a && modo === 'por') { fantasma.visible = contorno.visible = true; fantasma.geometry = geoB[FORMAS[forma][0]]; fantasma.rotation.y = giro * Math.PI / 2; fantasma.position.set(a.pos[0] + .5, a.pos[1] + .5, a.pos[2] + .5); contorno.position.copy(fantasma.position); fantasma.material.color.set(PECAS[hot[slot]].cor === '#ffffff' && PECAS[hot[slot]].tex ? '#ffe14a' : PECAS[hot[slot]].cor); }
      else if (a && modo === 'tirar' && a.tirar) { marcaTirar.visible = true; marcaTirar.position.copy(blocos.get(a.tirar).m.position); } }
  }
  function laco(t) {
    if (!vivo) return; raf = requestAnimationFrame(laco);
    const dt = Math.min(.05, (t - ult) / 1000); ult = t;
    if (estado === 'viagem') { quadroViagem(dt); R.render(espaco, cam); }
    else { quadroLua(dt, t / 1000); R.render(lua, cam); }
  }
  raf = requestAnimationFrame(laco);
  tone(120, .6, 'sawtooth', .03);

  function volta() {
    if (estado === 'saindo') return; estado = 'saindo'; if (document.pointerLockElement) document.exitPointerLock();
    legenda('Voltando para a Terra… 🌍'); flash(1, 900); tone(500, .3, 'triangle', .04);
    setTimeout(() => { destroi(); onSair && onSair(); }, 1000);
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
    if (m.t === 'pos') { const o = outros[m.u]; if (!o) { atualizaOutros(); return; } if (m.p) o.alvo = { x: m.p[0], z: m.p[1], yaw: m.p[2], y: m.q ? +m.q[0] || 0 : hTerreno(m.p[0], m.p[1]), jato: m.q ? m.q[2] : 0 }; return; }
    if (m.t === 'lua_mundo') { sincroniza(Array.isArray(m.b) ? m.b : []); return; }
    if (m.t === 'lua_por') { const v = m.b || []; if (IDX[v[3]] != null && poeBloco(v[0], v[1], v[2], IDX[v[3]], v[4], v[5], true, v[6])) tone(700, .03, 'triangle', .015); return; }
    if (m.t === 'lua_tirar') { tiraBloco(m.k); return; }
    if (m.t === 'lua_tirados') { for (const k of m.ks || []) tiraBloco(k, false); guarda(); return; }
  }
  return { destroi, volta, recebe, _dbg: { outros, get compartilhada() { return compartilhada; }, get estado() { return estado; }, eu, tec, get voar() { return voar; }, blocos, pula, acao, desfaz, comando, contaGotas, cristais, pegaCristal, get nCristais() { return nCristais; }, get hot() { return hot; },
    setSlot: s => { slot = s; montaBarra(); }, setForma: f => { forma = f; montaBarra(); }, abrePainel, trocaVista, pular: () => { viagem.t = DUR + 1; }, irPara: t => { viagem.t = t; } } };
}
