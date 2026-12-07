/* Viagem do gira-gira até a Lua: sobe pela atmosfera, vê a Terra ficar pequena, voa até a Lua,
   pousa e deixa a criança andar com a gravidade da Lua e construir uma base. Carregado pelo index.html. */

const G_LUA = 1.62;
const CSS = `
.lua{position:fixed;inset:0;z-index:9000;background:#000;color:#fff;font-family:inherit;touch-action:none;user-select:none;-webkit-user-select:none}
.lua canvas{display:block;width:100%;height:100%}
.lua-legenda{position:absolute;left:50%;top:14%;transform:translateX(-50%);font-size:clamp(18px,3.2vw,30px);font-weight:900;text-align:center;text-shadow:0 2px 12px #000;transition:opacity .6s;pointer-events:none;max-width:90%}
.lua-legenda small{display:block;font-size:.55em;font-weight:700;opacity:.85;margin-top:4px}
.lua-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .9s}
.lua-topo{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap;pointer-events:none}
.lua-topo>*{pointer-events:auto}
.lua-info{background:rgba(10,14,30,.78);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:7px 12px;font-size:13.5px;line-height:1.35;max-width:330px}
.lua-info b{color:#ffd86b}
.lua-esp{flex:1}
.lua-bt{border:2px solid rgba(255,255,255,.3);background:rgba(10,14,30,.8);color:#fff;font:inherit;font-weight:800;font-size:14px;border-radius:999px;padding:8px 14px;cursor:pointer}
.lua-bt.on{background:#ffd86b;color:#2a1a10;border-color:#ffd86b}
.lua-mira{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;pointer-events:none}
.lua-mira::before,.lua-mira::after{content:'';position:absolute;background:#fff;box-shadow:0 0 3px #000}
.lua-mira::before{left:10px;top:2px;width:2px;height:18px}.lua-mira::after{top:10px;left:2px;height:2px;width:18px}
.lua-barra{position:absolute;left:0;right:0;margin:0 auto;width:max-content;bottom:12px;display:flex;gap:6px;background:rgba(10,14,30,.8);border:1px solid rgba(255,255,255,.2);border-radius:18px;padding:6px;flex-wrap:wrap;justify-content:center;max-width:calc(100% - 20px)}
.lua-p{width:54px;height:54px;border-radius:12px;border:3px solid transparent;background:#222;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;font:inherit;color:#fff;font-size:10px;font-weight:800;gap:2px;position:relative}
.lua-p i{width:26px;height:22px;border-radius:5px;display:block;box-shadow:inset 0 -4px 0 rgba(0,0,0,.25)}
.lua-p.on{border-color:#ffd86b;box-shadow:0 0 12px #ffd86b}
.lua-p kbd{position:absolute;left:3px;top:1px;font-size:9px;opacity:.7;font-family:inherit}
.lua-sep{width:1px;background:rgba(255,255,255,.2);margin:0 2px}
.lua-ctl{position:absolute;right:12px;bottom:84px;display:none;gap:8px;flex-direction:column;align-items:flex-end}
.lua-ctl div{display:flex;gap:8px}
.lua-ctl button{width:58px;height:58px;border-radius:16px;border:2px solid rgba(255,255,255,.35);background:rgba(10,14,30,.75);color:#fff;font-size:20px;font-weight:900;touch-action:none}
.lua-joy{position:absolute;left:18px;bottom:90px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.25);display:none;touch-action:none}
.lua-joy i{position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:rgba(255,255,255,.35)}
@media (pointer:coarse){.lua-ctl,.lua-joy{display:flex}.lua-joy{display:block}.lua-p{width:46px;height:46px}.lua-p kbd{display:none}}
.lua-capacete{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 70%,rgba(120,160,200,.10) 82%,rgba(10,20,40,.55) 100%)}
.lua-dica{position:absolute;left:50%;top:64px;transform:translateX(-50%);background:rgba(10,14,30,.85);border-radius:12px;padding:6px 12px;font-size:13px;pointer-events:none;transition:opacity .4s;text-align:center;max-width:90%}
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
function texTerra(T) {
  const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), N = ruido(7), img = x.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const lat = (j / H - .5) * Math.PI, lon = i / W * Math.PI * 2, cx = Math.cos(lat) * Math.cos(lon), cz = Math.cos(lat) * Math.sin(lon), cy = Math.sin(lat);
    const v = N(cx * 1.6 + 5, cz * 1.6 + cy * 1.3 + 9, 6) + .04, gelo = Math.abs(cy) > .86 + N(cx * 3, cz * 3) * .08; const k = (j * W + i) * 4; let r, g, b;
    if (gelo) { r = 236; g = 242; b = 248; }
    else if (v > .02) { const d = N(cx * 6, cz * 6 + cy * 4, 4), seco = Math.abs(cy) < .4 && d > .1; r = seco ? 186 : 58 + d * 80; g = seco ? 160 : 118 + d * 60; b = seco ? 110 : 54; }
    else { const fundo = Math.min(1, -v * 4); r = 22 - fundo * 10; g = 82 - fundo * 30; b = 160 - fundo * 30; }
    img.data[k] = r; img.data[k + 1] = g; img.data[k + 2] = b; img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
}
function texNuvens(T) {
  const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), N = ruido(31), img = x.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const lat = (j / H - .5) * Math.PI, lon = i / W * Math.PI * 2, cx = Math.cos(lat) * Math.cos(lon), cz = Math.cos(lat) * Math.sin(lon), cy = Math.sin(lat);
    const v = N(cx * 3 + 2, cz * 3 + cy * 4, 5); const a = Math.max(0, Math.min(1, (v - .05) * 3.2)); const k = (j * W + i) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = 255; img.data[k + 3] = a * 235;
  }
  x.putImageData(img, 0, 0); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
}
function texLua(T, tam = 1024) {
  const c = document.createElement('canvas'); c.width = tam; c.height = tam / 2; const x = c.getContext('2d'), N = ruido(91), img = x.createImageData(c.width, c.height);
  for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) {
    const lat = (j / c.height - .5) * Math.PI, lon = i / c.width * Math.PI * 2, cx = Math.cos(lat) * Math.cos(lon), cz = Math.cos(lat) * Math.sin(lon), cy = Math.sin(lat);
    const mar = N(cx * 1.4 + 3, cz * 1.4 + cy, 4) > .08, d = N(cx * 9, cz * 9 + cy * 7, 4); let v = (mar ? 105 : 168) + d * 55; const k = (j * c.width + i) * 4;
    img.data[k] = v; img.data[k + 1] = v; img.data[k + 2] = v * .98; img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  let s = 5; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let k = 0; k < 220; k++) { const cx = r() * c.width, cy = r() * c.height, R = 2 + Math.pow(r(), 3) * 26; const g = x.createRadialGradient(cx - R * .2, cy - R * .2, R * .2, cx, cy, R);
    g.addColorStop(0, 'rgba(60,60,60,.55)'); g.addColorStop(.75, 'rgba(90,90,90,.25)'); g.addColorStop(.9, 'rgba(230,230,230,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill(); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
}
function texChao(T) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), N = ruido(13), img = x.createImageData(512, 512);
  for (let j = 0; j < 512; j++) for (let i = 0; i < 512; i++) { const u = i / 512 * 8, v = j / 512 * 8;
    /* ruído que se repete sem emenda */
    const a = N(u, v, 5), b = N(u - 8, v, 5), cc = N(u, v - 8, 5), d = N(u - 8, v - 8, 5), fx = i / 512, fy = j / 512;
    const n = a * (1 - fx) * (1 - fy) + b * fx * (1 - fy) + cc * (1 - fx) * fy + d * fx * fy; const g = 150 + n * 90 + (Math.random() - .5) * 18; const k = (j * 512 + i) * 4;
    img.data[k] = g; img.data[k + 1] = g; img.data[k + 2] = g * .97; img.data[k + 3] = 255; }
  x.putImageData(img, 0, 0);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(40, 40); t.colorSpace = T.SRGBColorSpace; return t;
}

/* ---------- materiais de construção (peças lisas de base lunar) ---------- */
const PECAS = [
  { id: 'metal', n: 'Metal', cor: '#d5dce4', o: { metalness: .3, roughness: .35 } },
  { id: 'branco', n: 'Módulo', cor: '#f4f4f0', o: { roughness: .55 } },
  { id: 'vidro', n: 'Vidro', cor: '#7fd3ff', o: { roughness: .05, metalness: .1, transparent: true, opacity: .45 } },
  { id: 'solar', n: 'Painel solar', cor: '#1d3f8a', o: { roughness: .25, metalness: .5 }, solar: 1 },
  { id: 'laranja', n: 'Foguete', cor: '#ff7a2e', o: { roughness: .45 } },
  { id: 'luz', n: 'Luz', cor: '#ffe9a6', o: { emissive: '#ffd56a', emissiveIntensity: 1.4 } },
  { id: 'rocha', n: 'Rocha lunar', cor: '#8d8b87', o: { roughness: 1 } },
  { id: 'verde', n: 'Estufa', cor: '#59c96a', o: { roughness: .6 } }
];
const FORMAS = [['cubo', '⬛ Bloco'], ['meio', '▬ Meio'], ['rampa', '◢ Rampa'], ['pilar', '▮ Pilar']];

export function abrirLua(ctx) {
  const { T, tone = () => {}, ehToque = false, onSair, usuario = 'eu' } = ctx;
  if (!document.getElementById('luacss')) { const st = document.createElement('style'); st.id = 'luacss'; st.textContent = CSS; document.head.append(st); }
  const raiz = document.createElement('div'); raiz.className = 'lua'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Viagem à Lua');
  raiz.innerHTML = `<div class="lua-capacete" hidden></div><div class="lua-legenda"></div><div class="lua-mira" hidden></div><div class="lua-dica" hidden></div>
   <div class="lua-topo" hidden><div class="lua-info"></div><span class="lua-esp"></span><button class="lua-bt" data-l="voltar">🌍 Voltar para a Terra</button></div>
   <div class="lua-barra" hidden></div><div class="lua-joy" hidden><i></i></div>
   <div class="lua-ctl" hidden><div><button data-k="pulo">⤒</button></div><div><button data-k="tirar">✖</button><button data-k="por">＋</button></div></div><div class="lua-flash" style="opacity:1"></div>`;
  document.body.append(raiz);
  const $ = s => raiz.querySelector(s);
  const R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  raiz.prepend(R.domElement); const cv = R.domElement;
  const cam = new T.PerspectiveCamera(62, 1, .05, 30000);
  const tam = () => { const w = raiz.clientWidth, h = raiz.clientHeight; R.setSize(w, h, false); cam.aspect = w / Math.max(1, h); cam.updateProjectionMatrix(); };
  addEventListener('resize', tam); tam();
  const legenda = (t, sub) => { const el = $('.lua-legenda'); el.style.opacity = t ? 1 : 0; if (t) el.innerHTML = t + (sub ? `<small>${sub}</small>` : ''); };
  const flash = (v, ms) => { const el = $('.lua-flash'); el.style.transition = `opacity ${ms || 900}ms`; el.style.opacity = v; };

  /* ================= cena do espaço ================= */
  const espaco = new T.Scene(); espaco.background = new T.Color('#000003');
  const estrelas = (n, raio) => { const g = new T.BufferGeometry(), p = new Float32Array(n * 3), cor = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const u = Math.random() * 2 - 1, a = Math.random() * 7, r2 = Math.sqrt(1 - u * u); p[i * 3] = r2 * Math.cos(a) * raio; p[i * 3 + 1] = u * raio; p[i * 3 + 2] = r2 * Math.sin(a) * raio;
      const b = .55 + Math.random() * .45, q = Math.random(); cor[i * 3] = b * (q < .15 ? 1 : .9); cor[i * 3 + 1] = b * .95; cor[i * 3 + 2] = b * (q > .85 ? 1 : .9); }
    g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('color', new T.BufferAttribute(cor, 3));
    return new T.Points(g, new T.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, depthWrite: false })); };
  espaco.add(estrelas(5000, 20000));
  const solE = new T.DirectionalLight('#fff6e8', 3.2); solE.position.set(-1, .35, .6).multiplyScalar(100); espaco.add(solE); espaco.add(new T.AmbientLight('#1a2236', .35));
  const RT = 64, terra = new T.Mesh(new T.SphereGeometry(RT, 96, 64), new T.MeshStandardMaterial({ map: texTerra(T), roughness: .85 }));
  espaco.add(terra);
  const nuvens = new T.Mesh(new T.SphereGeometry(RT * 1.012, 96, 64), new T.MeshStandardMaterial({ map: texNuvens(T), transparent: true, depthWrite: false, roughness: 1 })); espaco.add(nuvens);
  const atmo = new T.Mesh(new T.SphereGeometry(RT * 1.06, 64, 48), new T.ShaderMaterial({ transparent: true, side: T.BackSide, blending: T.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 vN;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec3 vN;varying vec3 vP;void main(){float f=pow(1.-abs(dot(normalize(-vP),vN)),2.2);gl_FragColor=vec4(.35,.65,1.,1.)*f*1.6;}' }));
  espaco.add(atmo);
  const RL = RT * .273, DL = RT * 30, luaE = new T.Mesh(new T.SphereGeometry(RL, 96, 64), new T.MeshStandardMaterial({ map: texLua(T), roughness: 1 }));
  const dirLua = new T.Vector3(.55, .32, -.77).normalize(); luaE.position.copy(dirLua).multiplyScalar(DL); espaco.add(luaE);
  /* a criança vai sentada no gira-gira (ele aparece embaixo da câmera) */
  const nave = new T.Group(); cam.add(nave); espaco.add(cam);
  (() => { const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .5, ...o });
    const d = new T.Mesh(new T.CylinderGeometry(1.08, 1.08, .13, 48), M('#3a9d98')); d.position.set(0, -1.05, -.55); nave.add(d);
    const ei = new T.Mesh(new T.CylinderGeometry(.17, .19, .65, 16), M('#ffd23a')); ei.position.set(0, -.75, -.55); nave.add(ei);
    const luzN = new T.PointLight('#fff2dd', 3, 6, 1.2); luzN.position.set(0, .6, .4); nave.add(luzN);
    for (let i = 0; i < 4; i++) { const a = new T.Group(); a.rotation.y = i * Math.PI / 2; a.position.set(0, -1.05, -.55); nave.add(a);
      const s = new T.Mesh(new T.BoxGeometry(.39, .085, .26), M('#e84a5f')); s.position.set(.7, .2, 0); a.add(s);
      const b = new T.Mesh(new T.BoxGeometry(.45, .04, .04), M('#ffd23a', { metalness: .3 })); b.position.set(.43, .57, -.18); a.add(b); }
    const fogo = new T.Mesh(new T.ConeGeometry(.5, 1.6, 20, 1, true), new T.MeshBasicMaterial({ color: '#ffb347', transparent: true, opacity: .75, blending: T.AdditiveBlending, depthWrite: false }));
    fogo.position.set(0, -1.95, -.55); fogo.rotation.x = Math.PI; nave.add(fogo); nave.userData.fogo = fogo; })();
  nave.scale.setScalar(.55); nave.position.set(0, -.35, -1.1);

  /* ponto de partida: o parque no Brasil, olhando para baixo */
  const parque = new T.Vector3().setFromSphericalCoords(1, Math.PI / 2 + .3, -.9);
  const luzE = new T.Vector3();
  let viagem = { t: 0 };
  const VIAGEM = [
    [0, 'Decolagem!', 'O gira-gira virou foguete 🚀'],
    [4, 'Saindo da atmosfera…', 'O céu azul vai ficando preto'],
    [9, 'Olha a Terra lá embaixo! 🌍', 'Ela é uma bola azul, com nuvens e continentes'],
    [16, 'Rumo à Lua 🌕', 'Ela fica a uns 384 mil km da Terra'],
    [24, 'Preparar para o pouso…', 'Segure firme!']
  ];
  const DUR = 30;
  function quadroViagem(dt) {
    const v = viagem; v.t += dt; const t = v.t;
    terra.rotation.y += dt * .01; nuvens.rotation.y += dt * .016;
    const lab = VIAGEM.filter(x => x[0] <= t).pop(); if (lab && v.lab !== lab[0]) { v.lab = lab[0]; legenda(lab[1], lab[2]); tone(660, .1, 'triangle', .04); }
    /* 0–12 s: sobe para longe da Terra; 12–30 s: vira e voa até a Lua */
    const e = (a, b, x) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
    const alt = RT * (1.03 + 2.6 * Math.pow(e(0, 13, t), 1.4));
    const subida = parque.clone().multiplyScalar(alt);
    const k2 = e(13, DUR, t), ate = luaE.position.clone().add(dirLua.clone().multiplyScalar(-RL * 1.03));
    const meio = subida.clone().lerp(ate, k2 * k2 * (3 - 2 * k2));
    cam.position.copy(meio);
    const olhaTerra = new T.Vector3(0, 0, 0), olhaLua = luaE.position.clone();
    const mira = olhaTerra.clone().lerp(olhaLua, e(11, 17, t));
    if (t < 2.5) mira.copy(cam.position.clone().multiplyScalar(.2)); /* começo: olhando para baixo, para o parque */
    cam.up.copy(cam.position.clone().normalize().lerp(new T.Vector3(0, 1, 0), e(12, 18, t)).normalize());
    cam.lookAt(mira);
    nave.userData.fogo.scale.setScalar(1 + Math.sin(t * 40) * .15); nave.userData.fogo.visible = t < 22;
    nave.position.x = (Math.random() - .5) * (t < 6 ? .02 : .004); nave.position.y = -.35 + (Math.random() - .5) * (t < 6 ? .02 : .004);
    if (t > DUR - 1.2 && !v.flash) { v.flash = 1; flash(1, 1000); }
    if (t > DUR) { entraLua(); }
  }

  /* ================= superfície da Lua ================= */
  const lua = new T.Scene(); lua.background = new T.Color('#000004');
  lua.add(estrelas(4000, 900));
  const sol = new T.DirectionalLight('#fffaf0', 3.4); sol.position.set(-60, 45, 30); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 300 }); sol.shadow.bias = -.0006; lua.add(sol, sol.target);
  lua.add(new T.HemisphereLight('#3a4460', '#151515', .35));
  /* a Terra no céu da Lua */
  const terraCeu = new T.Mesh(new T.SphereGeometry(28, 64, 48), new T.MeshStandardMaterial({ map: terra.material.map, roughness: .9 })); terraCeu.position.set(220, 260, -520); lua.add(terraCeu);
  const nuvCeu = new T.Mesh(new T.SphereGeometry(28.4, 64, 48), new T.MeshStandardMaterial({ map: nuvens.material.map, transparent: true, depthWrite: false })); nuvCeu.position.copy(terraCeu.position); lua.add(nuvCeu);
  const solDisco = new T.Mesh(new T.SphereGeometry(12, 24, 16), new T.MeshBasicMaterial({ color: '#fff8e0' })); solDisco.position.copy(sol.position).normalize().multiplyScalar(800); lua.add(solDisco);
  /* chão com crateras */
  const crateras = []; { let s = 3; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 70; i++) crateras.push([(r() - .5) * 220, (r() - .5) * 220, 2 + Math.pow(r(), 2.2) * 16]); crateras.push([18, -14, 9]); }
  const NL = ruido(77);
  function hTerreno(x, z) {
    let h = NL(x * .02, z * .02, 4) * 3.2 + NL(x * .15, z * .15, 2) * .25;
    for (const [cx, cz, r] of crateras) { const d = Math.hypot(x - cx, z - cz) / r; if (d < 1.35) { h += d < 1 ? -(1 - d * d) * r * .22 : 0; h += Math.exp(-Math.pow((d - 1) / .16, 2)) * r * .09; } }
    if (Math.hypot(x, z) < 6) h *= Math.hypot(x, z) / 6; /* lugar plano do pouso */
    return h;
  }
  const geo = new T.PlaneGeometry(260, 260, 220, 220); geo.rotateX(-Math.PI / 2);
  { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hTerreno(p.getX(i), p.getZ(i))); geo.computeVertexNormals(); }
  const chao = new T.Mesh(geo, new T.MeshStandardMaterial({ map: texChao(T), roughness: 1, color: '#d8d6d2' })); chao.receiveShadow = true; lua.add(chao);
  /* pedrinhas */
  { const pg = new T.DodecahedronGeometry(.3, 0), pm = new T.MeshStandardMaterial({ color: '#8b8985', roughness: 1, flatShading: true }); const n = 260, im = new T.InstancedMesh(pg, pm, n); const m = new T.Matrix4(), q = new T.Quaternion(), sc = new T.Vector3();
    for (let i = 0; i < n; i++) { const x = (Math.random() - .5) * 200, z = (Math.random() - .5) * 200; if (Math.hypot(x, z) < 5) { i--; continue; } const s = .3 + Math.pow(Math.random(), 3) * 3; sc.set(s, s * (.5 + Math.random() * .5), s); q.setFromEuler(new T.Euler(Math.random() * 3, Math.random() * 3, 0)); m.compose(new T.Vector3(x, hTerreno(x, z) + s * .05, z), q, sc); im.setMatrixAt(i, m); }
    im.castShadow = im.receiveShadow = true; lua.add(im); }
  /* o gira-gira pousado e uma bandeira */
  const giraLua = new T.Group(); { const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .5, ...o });
    const d = new T.Mesh(new T.CylinderGeometry(1.08, 1.08, .13, 48), M('#3a9d98')); d.position.y = .3; giraLua.add(d);
    const b = new T.Mesh(new T.CylinderGeometry(.49, .61, .3, 24), M('#e84a5f')); b.position.y = .15; giraLua.add(b);
    const ei = new T.Mesh(new T.CylinderGeometry(.17, .19, .65, 16), M('#ffd23a')); ei.position.y = .6; giraLua.add(ei);
    giraLua.traverse(o => { if (o.isMesh) o.castShadow = true; }); giraLua.position.set(2.5, hTerreno(2.5, 1), 1); lua.add(giraLua);
    const mastro = new T.Mesh(new T.CylinderGeometry(.03, .03, 2.4, 8), M('#ddd', { metalness: .7 })); mastro.position.set(-2, hTerreno(-2, -2) + 1.2, -2); lua.add(mastro);
    const bc = document.createElement('canvas'); bc.width = 256; bc.height = 160; const bx = bc.getContext('2d'); bx.fillStyle = '#7c4dff'; bx.fillRect(0, 0, 256, 160); bx.font = '90px "Segoe UI Emoji",sans-serif'; bx.textAlign = 'center'; bx.textBaseline = 'middle'; bx.fillText('🔎', 128, 84);
    const bt = new T.CanvasTexture(bc); bt.colorSpace = T.SRGBColorSpace; const band = new T.Mesh(new T.PlaneGeometry(1.1, .7), new T.MeshStandardMaterial({ map: bt, side: T.DoubleSide })); band.position.set(-1.45, hTerreno(-2, -2) + 2.05, -2); lua.add(band); }

  /* blocos */
  const blocos = new Map(), grupoB = new T.Group(); lua.add(grupoB);
  const matB = PECAS.map(p => new T.MeshStandardMaterial({ color: p.cor, ...p.o }));
  const geoB = {
    cubo: (() => { const g = new T.BoxGeometry(.98, .98, .98); return g; })(),
    meio: (() => { const g = new T.BoxGeometry(.98, .48, .98); g.translate(0, -.25, 0); return g; })(),
    pilar: (() => { const g = new T.CylinderGeometry(.22, .22, .98, 16); return g; })(),
    rampa: (() => { const s = new T.Shape(); s.moveTo(-.49, -.49); s.lineTo(.49, -.49); s.lineTo(-.49, .49); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: .98, bevelEnabled: false }); g.translate(0, 0, -.49); return g; })()
  };
  const chaveB = (x, y, z) => `${x},${y},${z}`;
  const LS = 'lua_base_' + usuario;
  function poeBloco(x, y, z, p, f, r, salvar = true) {
    const k = chaveB(x, y, z); if (blocos.has(k)) return false;
    const m = new T.Mesh(geoB[f], matB[p]); m.position.set(x + .5, y + .5, z + .5); m.rotation.y = r * Math.PI / 2; m.castShadow = m.receiveShadow = true; m.userData.k = k;
    if (PECAS[p].id === 'luz') { const l = new T.PointLight('#ffd56a', 4, 7, 1.6); l.position.y = .2; m.add(l); }
    grupoB.add(m); blocos.set(k, { x, y, z, p, f, r, m }); if (salvar) guarda(); return true;
  }
  function tiraBloco(k) { const b = blocos.get(k); if (!b) return false; grupoB.remove(b.m); blocos.delete(k); guarda(); return true; }
  let guardaT = 0; function guarda() { clearTimeout(guardaT); guardaT = setTimeout(() => { try { localStorage.setItem(LS, JSON.stringify([...blocos.values()].map(b => [b.x, b.y, b.z, b.p, b.f, b.r]))); } catch (e) {} }, 400); }
  try { (JSON.parse(localStorage.getItem(LS) || '[]')).forEach(([x, y, z, p, f, r]) => poeBloco(x, y, z, p, f, r, false)); } catch (e) {}

  /* fantasma de onde a peça vai cair */
  const fantasma = new T.Mesh(geoB.cubo, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .25, depthWrite: false }));
  const contorno = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.001, 1.001, 1.001)), new T.LineBasicMaterial({ color: '#ffd86b' }));
  fantasma.add(contorno); fantasma.visible = false; lua.add(fantasma);
  const marcaTirar = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.03, 1.03, 1.03)), new T.LineBasicMaterial({ color: '#ff5a5a' })); marcaTirar.visible = false; lua.add(marcaTirar);

  /* pegadas na poeira */
  const pegadas = []; const geoPe = new T.PlaneGeometry(.16, .3); geoPe.rotateX(-Math.PI / 2); const matPe = new T.MeshStandardMaterial({ color: '#6e6c69', roughness: 1, transparent: true, opacity: .8, depthWrite: false });
  function pegada(x, z, yaw, lado) { const m = new T.Mesh(geoPe, matPe); m.position.set(x + Math.cos(yaw) * .12 * lado, hTerreno(x, z) + .02, z - Math.sin(yaw) * .12 * lado); m.rotation.y = yaw; lua.add(m); pegadas.push(m); if (pegadas.length > 400) lua.remove(pegadas.shift()); }
  /* poeira que sobe e cai devagar */
  const poeiras = [];
  function poeira(x, y, z, n = 14) { for (let i = 0; i < n; i++) { const s = new T.Mesh(new T.SphereGeometry(.04, 5, 4), new T.MeshBasicMaterial({ color: '#bdbab4', transparent: true })); s.position.set(x, y, z); s.userData.v = new T.Vector3((Math.random() - .5) * 1.6, Math.random() * 1.6, (Math.random() - .5) * 1.6); s.userData.t = 0; lua.add(s); poeiras.push(s); } }

  /* jogador */
  const eu = { x: 0, z: 3, y: 0, vy: 0, yaw: 0, pitch: -.1, chao: true, passo: 0, lado: 1 };
  eu.y = hTerreno(eu.x, eu.z);
  const ALTURA = 1.35;
  function chaoEm(x, z, pes) {
    let h = hTerreno(x, z); const cx = Math.floor(x), cz = Math.floor(z);
    for (const b of blocos.values()) if (b.x === cx && b.z === cz) { const topo = b.y + (b.f === 'meio' ? .5 : 1); if (topo <= pes + .55 && topo > h) h = topo; }
    return h;
  }
  const bateEm = (x, z, pes) => { const cx = Math.floor(x), cz = Math.floor(z); for (const b of blocos.values()) { if (b.x !== cx || b.z !== cz) continue; const base = b.y, topo = b.y + (b.f === 'meio' ? .5 : 1); if (topo > pes + .55 && base < pes + ALTURA) return true; } return false; };

  /* ================= controles ================= */
  const tec = {}; let peca = 0, forma = 0, giro = 0, modo = 'por', travado = false, joy = { x: 0, y: 0 };
  const barra = $('.lua-barra');
  function montaBarra() {
    barra.innerHTML = PECAS.map((p, i) => `<button class="lua-p ${i === peca && modo === 'por' ? 'on' : ''}" data-p="${i}" title="${p.n}"><kbd>${i + 1}</kbd><i style="background:${p.cor}${p.id === 'vidro' ? ';opacity:.6' : ''}"></i>${p.n.split(' ')[0]}</button>`).join('') +
      '<span class="lua-sep"></span>' + FORMAS.map((f, i) => `<button class="lua-p ${i === forma ? 'on' : ''}" data-f="${i}" title="${f[1]}">${f[1].split(' ')[0]}<span>${f[1].split(' ')[1]}</span></button>`).join('') +
      `<span class="lua-sep"></span><button class="lua-p ${modo === 'tirar' ? 'on' : ''}" data-m="tirar" title="Tirar peça (Q)">✖<span>Tirar</span></button><button class="lua-p" data-m="girar" title="Girar peça (R)">↻<span>Girar</span></button>`;
  }
  barra.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
    if (b.dataset.p) { peca = +b.dataset.p; modo = 'por'; } else if (b.dataset.f) { forma = +b.dataset.f; modo = 'por'; } else if (b.dataset.m === 'tirar') modo = modo === 'tirar' ? 'por' : 'tirar'; else if (b.dataset.m === 'girar') giro = (giro + 1) % 4;
    tone(700, .04, 'triangle', .03); montaBarra(); });
  const info = () => { $('.lua-info').innerHTML = `🌕 <b>Você está na Lua!</b> Aqui a gravidade é 6 vezes mais fraca que na Terra: os pulos são altos e lentos.<br>${ehToque ? 'Arraste para olhar · ＋ coloca · ✖ tira' : 'W A S D andam · mouse olha (clique na tela) · Espaço pula · clique coloca · botão direito tira · 1 a 8 escolhem a peça · R gira'}`; };
  const kd = e => { if (estado !== 'lua') return; const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) { tec[k] = true; e.preventDefault(); }
    if (k === ' ' && !e.repeat) pula();
    if (/^[1-8]$/.test(k)) { peca = +k - 1; modo = 'por'; montaBarra(); }
    if (k === 'r') { giro = (giro + 1) % 4; montaBarra(); }
    if (k === 'q') { modo = modo === 'tirar' ? 'por' : 'tirar'; montaBarra(); }
    if (k === 'f') forma = (forma + 1) % FORMAS.length, montaBarra();
    if (k === 'escape' && !travado) { /* nada */ } };
  const ku = e => { tec[e.key.toLowerCase()] = false; };
  addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
  /* olhar: mouse travado (computador) ou arrastando (toque) */
  cv.addEventListener('click', () => { if (estado === 'lua' && !ehToque && !travado) cv.requestPointerLock?.(); });
  const muda = () => { travado = document.pointerLockElement === cv; };
  document.addEventListener('pointerlockchange', muda);
  const mm = e => { if (estado !== 'lua' || !travado) return; eu.yaw -= e.movementX * .0024; eu.pitch = Math.max(-1.45, Math.min(1.45, eu.pitch - e.movementY * .0024)); };
  document.addEventListener('mousemove', mm);
  cv.addEventListener('mousedown', e => { if (estado !== 'lua' || !travado) return; e.preventDefault(); if (e.button === 2) acao('tirar'); else if (e.button === 0) acao(modo); });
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
  $('.lua-ctl').addEventListener('pointerdown', e => { const b = e.target.closest('[data-k]'); if (!b) return; e.preventDefault(); if (b.dataset.k === 'pulo') pula(); else acao(b.dataset.k); });
  $('[data-l="voltar"]').addEventListener('click', () => volta());

  const ray = new T.Raycaster(); ray.far = 7;
  function mirando() {
    ray.setFromCamera(new T.Vector2(0, 0), cam);
    const h = ray.intersectObjects([...grupoB.children, chao], false)[0]; if (!h) return null;
    if (h.object.userData.k) { const b = blocos.get(h.object.userData.k); const n = h.face.normal.clone().transformDirection(h.object.matrixWorld); const ax = Math.abs(n.x) > Math.abs(n.y) ? (Math.abs(n.x) > Math.abs(n.z) ? 'x' : 'z') : (Math.abs(n.y) > Math.abs(n.z) ? 'y' : 'z');
      const d = { x: 0, y: 0, z: 0 }; d[ax] = Math.sign(n[ax]); return { tirar: h.object.userData.k, pos: [b.x + d.x, b.y + d.y, b.z + d.z] }; }
    const p = h.point; return { pos: [Math.floor(p.x), Math.floor(p.y + .05), Math.floor(p.z)] };
  }
  function acao(m) {
    const a = mirando(); if (!a) { tone(180, .05, 'square', .02); return; }
    if (m === 'tirar') { if (a.tirar && tiraBloco(a.tirar)) { tone(260, .08, 'triangle', .04); const [x, y, z] = a.tirar.split(',').map(Number); poeira(x + .5, y + .5, z + .5, 8); } else tone(180, .05, 'square', .02); return; }
    const [x, y, z] = a.pos;
    /* não deixa colocar uma peça dentro da criança */
    const dentro = Math.floor(eu.x) === x && Math.floor(eu.z) === z && y + 1 > eu.y && y < eu.y + ALTURA;
    if (dentro || blocos.size > 4000) { tone(180, .05, 'square', .02); return; }
    if (poeBloco(x, y, z, peca, FORMAS[forma][0], giro)) tone(520 + peca * 40, .06, 'triangle', .04);
  }
  function pula() { if (estado !== 'lua' || !eu.chao) return; eu.vy = 3.1; eu.chao = false; tone(330, .12, 'sine', .04); poeira(eu.x, eu.y, eu.z, 10); }

  /* ================= estados ================= */
  let estado = 'viagem', raf = 0, ult = performance.now(), vivo = true;
  espaco.add(cam);
  setTimeout(() => flash(0, 1400), 60);
  function entraLua() {
    estado = 'pouso'; legenda('');
    espaco.remove(cam); lua.add(cam); nave.visible = false; cam.up.set(0, 1, 0);
    eu.y = hTerreno(eu.x, eu.z) + 7; eu.vy = -1.2; eu.yaw = Math.PI * .1; eu.pitch = -.35;
    setTimeout(() => flash(0, 1400), 120);
    setTimeout(() => { legenda('Você pousou na Lua! 🌕', 'Pule para sentir a gravidade baixinha'); tone(880, .2, 'triangle', .05); }, 900);
    setTimeout(() => legenda(''), 5200);
  }
  function comecaAndar() {
    estado = 'lua'; $('.lua-topo').hidden = false; barra.hidden = false; $('.lua-mira').hidden = false; $('.lua-capacete').hidden = false;
    if (ehToque) { $('.lua-ctl').hidden = false; joyEl.hidden = false; }
    info(); montaBarra();
    const d = $('.lua-dica'); d.hidden = false; d.textContent = ehToque ? 'Arraste para olhar · toque no chão para construir' : 'Clique na tela para controlar a visão com o mouse (Esc solta)';
    setTimeout(() => { d.style.opacity = 0; }, 7000);
  }
  function quadroLua(dt, tSeg) {
    /* andar com a gravidade da Lua */
    if (estado === 'lua') {
      const fw = (tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0) - joy.y, lado = (tec.d ? 1 : 0) - (tec.a ? 1 : 0) + joy.x;
      if (!travado && !ehToque) eu.yaw += ((tec.arrowleft ? 1 : 0) - (tec.arrowright ? 1 : 0)) * 2 * dt;
      const vel = eu.chao ? 2.6 : 1.8, sx = Math.sin(eu.yaw), cz = Math.cos(eu.yaw);
      let dx = (-sx * fw + cz * lado) * vel * dt, dz = (-cz * fw - sx * lado) * vel * dt;
      if (dx || dz) { const nx = eu.x + dx, nz = eu.z + dz; if (Math.hypot(nx, nz) < 120) { if (!bateEm(nx, eu.z, eu.y)) eu.x = nx; if (!bateEm(eu.x, nz, eu.y)) eu.z = nz; }
        if (eu.chao) { eu.passo += dt * 2.2; if (eu.passo > .5) { eu.passo = 0; eu.lado = -eu.lado; pegada(eu.x, eu.z, eu.yaw, eu.lado); eu.vy = 1.1; eu.chao = false; tone(150, .03, 'sine', .015); } } }
    }
    eu.vy -= G_LUA * dt; eu.y += eu.vy * dt;
    const piso = chaoEm(eu.x, eu.z, eu.y);
    if (eu.y <= piso) { if (!eu.chao && eu.vy < -1.6) poeira(eu.x, piso, eu.z, 8); eu.y = piso; eu.vy = 0; eu.chao = true; if (estado === 'pouso') { poeira(eu.x, piso, eu.z, 30); comecaAndar(); } }
    cam.position.set(eu.x, eu.y + ALTURA, eu.z); cam.rotation.set(eu.pitch, eu.yaw, 0, 'YXZ');
    terraCeu.rotation.y += dt * .02; nuvCeu.rotation.y += dt * .03;
    sol.position.set(eu.x - 60, 45, eu.z + 30); sol.target.position.set(eu.x, 0, eu.z);
    for (let i = poeiras.length - 1; i >= 0; i--) { const p = poeiras[i]; p.userData.t += dt; p.userData.v.y -= G_LUA * dt; p.position.addScaledVector(p.userData.v, dt); p.material.opacity = Math.max(0, 1 - p.userData.t / 2.2);
      if (p.userData.t > 2.2 || p.position.y < hTerreno(p.position.x, p.position.z) - .1) { lua.remove(p); p.geometry.dispose(); p.material.dispose(); poeiras.splice(i, 1); } }
    /* mostra onde a peça vai */
    if (estado === 'lua') { const a = mirando();
      if (a && modo === 'por') { fantasma.visible = true; marcaTirar.visible = false; fantasma.geometry = geoB[FORMAS[forma][0]]; fantasma.rotation.y = giro * Math.PI / 2; fantasma.position.set(a.pos[0] + .5, a.pos[1] + .5, a.pos[2] + .5); fantasma.material.color.set(PECAS[peca].cor); }
      else if (a && modo === 'tirar' && a.tirar) { const b = blocos.get(a.tirar); marcaTirar.visible = true; fantasma.visible = false; marcaTirar.position.copy(b.m.position); }
      else { fantasma.visible = false; marcaTirar.visible = false; } }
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
    vivo = false; cancelAnimationFrame(raf); removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('resize', tam);
    document.removeEventListener('pointerlockchange', muda); document.removeEventListener('mousemove', mm);
    for (const c of [espaco, lua]) c.traverse(o => { o.geometry?.dispose?.(); [].concat(o.material || []).forEach(m => { m.map?.dispose?.(); m.dispose?.(); }); });
    R.dispose(); R.forceContextLoss(); raiz.remove(); clearTimeout(guardaT);
  }
  return { destroi, volta, _dbg: { get estado() { return estado; }, eu, blocos, pula, acao, pular: () => { viagem.t = DUR + 1; }, irPara: t => { viagem.t = t; } } };
}
