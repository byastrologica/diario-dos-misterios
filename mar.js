/* Fundo do Mar do Bastiland: o submarino amarelo sai do píer do parque e mergulha até a Vila Bolha.
   Turma original: Dona Tita (tartaruga, escola de pilotagem), Chef Morsa (lanchonete Concha Dourada),
   Professora Lontra (inventora) e Faísca (cavalo-marinho de luz). Tudo é falado em voz alta (para quem ainda não lê). */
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
.mar-radar{position:absolute;left:10px;top:62px;width:132px;height:132px;border-radius:50%;border:3px solid rgba(255,255,255,.75);box-shadow:0 4px 16px rgba(0,0,0,.35);pointer-events:none}
.mar-dlg{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);width:min(640px,94vw);display:flex;gap:12px;align-items:center;background:linear-gradient(135deg,rgba(255,255,255,.97),rgba(230,250,255,.97));color:#142d59;border:4px solid #ffcf28;border-radius:24px;padding:10px 14px;box-shadow:0 10px 30px rgba(0,0,0,.4);cursor:pointer;z-index:5}
.mar-dlg .ret{flex:none;width:74px;height:74px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:46px;background:radial-gradient(circle at 35% 30%,#fff,#bdf0ff);border:3px solid #49d6ce}
.mar-dlg .tx{flex:1;font-size:clamp(16px,2.4vw,20px);font-weight:800;line-height:1.35}
.mar-dlg .tx small{display:block;font-size:14px;color:#219ebc;font-weight:900;margin-bottom:2px}
.mar-dlg .nx{flex:none;font-size:30px;width:52px;height:52px;border-radius:50%;border:none;background:#ffcf28;color:#142d59;font-weight:900;cursor:pointer}
.mar-falar{position:absolute;left:50%;bottom:150px;transform:translateX(-50%);font:inherit;font-size:22px;font-weight:900;color:#142d59;background:linear-gradient(135deg,#ffe34f,#ffb21f);border:3px solid #fff;border-radius:999px;padding:12px 22px;box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer;animation:marPulsa 1s infinite alternate}
@keyframes marPulsa{to{transform:translateX(-50%) scale(1.08)}}
.mar-ctl{position:absolute;right:14px;bottom:24px;display:none;gap:10px;flex-direction:column;align-items:flex-end}
.mar-ctl div{display:flex;gap:10px}
.mar-ctl button{width:66px;height:66px;border-radius:20px;border:3px solid rgba(255,255,255,.8);background:linear-gradient(135deg,rgba(33,158,188,.9),rgba(73,214,206,.9));color:#fff;font-size:28px;font-weight:900;touch-action:none}
.mar-ctl button.on{background:linear-gradient(135deg,#ffe34f,#ffb21f)}
.mar-joy{position:absolute;left:22px;bottom:28px;width:136px;height:136px;border-radius:50%;background:rgba(255,255,255,.16);border:3px solid rgba(255,255,255,.6);display:none;touch-action:none}
.mar-joy i{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;background:linear-gradient(135deg,#ffe34f,#ffb21f);box-shadow:0 2px 8px rgba(0,0,0,.3)}
@media (max-width:700px){.mar em{display:none}.mar-missao{left:132px;right:8px;transform:none;top:60px;font-size:14px;padding:5px 8px}.mar-missao b{font-size:26px}.mar-missao i{display:none}.mar-bt{padding:7px 10px;font-size:14px}.mar-legenda{top:30%}}
.mar em{font-style:normal}
@media (pointer:coarse){.mar .mar-painel{bottom:176px;height:60px;font-size:13px;gap:18px;width:auto;padding:0 18px;border-radius:20px;border-bottom:3px solid #c99a3a}.mar-ctl{display:flex}.mar-joy{display:block}.mar-radar{width:110px;height:110px}.mar-dlg{bottom:180px}.mar-falar{bottom:190px}}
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
.mar-bordo{position:absolute;right:14px;bottom:24px;display:flex;flex-direction:column;gap:10px;align-items:flex-end}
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
`;

const COR_SUB = ['#ffcf28', '#ff87ac', '#49d6ce', '#79c64a', '#b77be8', '#ff7a3d'];
const SUP = 70;            /* altura da superfície da água */
const C = 4, N = 120, ORI = -N * C / 2;   /* terreno em colunas (voxel) de 4 x 4 */
const LUG = { vila: { x: 0, z: 0 }, agua: { x: 115, z: -95 }, alga: { x: -125, z: -10 }, nau: { x: 35, z: 140 } };
const DOCA = { x: 0, z: 36 };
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
  document.body.classList.add('lua-on', 'mar-on');
  if (!document.getElementById('marcss')) { const st = document.createElement('style'); st.id = 'marcss'; st.textContent = CSS; document.head.append(st); }
  const raiz = document.createElement('div'); raiz.className = 'mar'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Fundo do Mar');
  raiz.innerHTML = `<div class="mar-cabine" hidden></div><div class="mar-painel" hidden><div>Profundidade<b class="mp-prof">0 m</b></div><div>Velocidade<b class="mp-vel">0</b></div><div>🪙<b class="mp-moe">0</b></div></div>
   <div class="mar-legenda"></div><canvas class="mar-radar" width="264" height="264" hidden></canvas>
   <div class="mar-topo" hidden><div class="mar-marca">🌊<em> Fundo do Mar</em> <span class="mm-moe">🪙 0</span><span class="mm-col" hidden></span></div><span class="mar-esp"></span>
     <button class="mar-bt am" data-b="ajuda" aria-label="Ajuda">❓</button><button class="mar-bt" data-b="som" aria-label="Voz">🔊</button><button class="mar-bt" data-b="cor" aria-label="Cor do submarino">🎨</button><button class="mar-bt" data-b="vista" aria-label="Ver de dentro ou de fora do submarino">📷</button><button class="mar-bt" data-b="peri" aria-label="Periscópio">🔭<em> Periscópio</em></button><button class="mar-bt" data-b="sair" aria-label="Voltar ao parque">🏝️<em> Voltar ao parque</em></button></div>
   <div class="mar-missao" hidden></div><div class="mar-log"></div><div class="mar-dica" style="opacity:0"></div>
   <button class="mar-falar" hidden>💬 Conversar</button><button class="mar-embarca" hidden></button>
   <div class="mar-bordo" hidden><button data-b="lugar">🔄 Trocar de lugar</button><button class="sai" data-b="desembarca">🚪 Sair do submarino</button></div><div class="mar-olha" style="opacity:0"></div>
   <div class="mar-peri" hidden><canvas width="512" height="512"></canvas><i class="cruz"></i><p>🔭 O parque lá em cima! Arraste para girar.</p><div><button class="mar-bt" data-b="perizoom">🔍 Aproximar</button><button class="mar-bt am" data-b="perifecha">✖ Fechar</button></div></div>
   <div class="mar-joy" hidden><i></i></div>
   <div class="mar-ctl" hidden><div><button data-k="luz" aria-label="Farol" hidden>🔦</button><button data-k="sobe" aria-label="Subir">⬆️</button></div><div><button data-k="buzina" aria-label="Buzina de bolhas">🫧</button><button data-k="desce" aria-label="Descer">⬇️</button></div></div>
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
  const S = Object.assign({ m: 0, anel: 0, conchas: [], perolas: [], moedas: [], cor: -1, farol: false, faisca: false, voz: true }, ls.get(LS, {}));
  const salva = () => ls.set(LS, S);
  /* voz: tudo que aparece escrito também é falado */
  const fala = txt => { if (S.voz && ctx.fala) try { ctx.fala(semEmoji(txt)); } catch (e) {} };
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
  const cAreia = new T.Color('#eed49b'), cCampo = new T.Color('#8fd15a'), cAlga = new T.Color('#4f8f55'), cNau = new T.Color('#8b7a5c'), cRocha = new T.Color('#8a7aa8'), cPraca = new T.Color('#f6e7bf'), cPraca2 = new T.Color('#e7cf98'), tmp = new T.Color();
  const terreno = new T.InstancedMesh(new T.BoxGeometry(C, 1, C), caustica(new T.MeshLambertMaterial({ color: '#ffffff' }), 1.2), N * N);
  { const m4 = new T.Matrix4(); let k = 0;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const x = ORI + i * C + C / 2, z = ORI + j * C + C / 2, h = Math.round(hBase(x, z)); alt[i * N + j] = h;
      const fundo = -60, hh = h - fundo; m4.makeScale(1, hh, 1); m4.setPosition(x, fundo + hh / 2, z); terreno.setMatrixAt(k, m4);
      tmp.copy(cAreia); const r = Math.hypot(x, z);
      tmp.lerp(cCampo, (1 - sst(40, 75, dl(x, z, LUG.agua))) * .75); tmp.lerp(cAlga, (1 - sst(40, 72, dl(x, z, LUG.alga))) * .8); tmp.lerp(cNau, (1 - sst(28, 58, dl(x, z, LUG.nau))) * .85);
      tmp.lerp(cRocha, sst(178, 215, r));
      if (r < 15) tmp.copy(((i + j) & 1) ? cPraca : cPraca2);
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
  const ocupado = [[0, 0, 16], [DOCA.x, DOCA.z, 9], [PERS.chef.x, PERS.chef.z + 12, 13], [PERS.tita.x, PERS.tita.z - 6, 12], [PERS.lontra.x, PERS.lontra.z - 5, 10], [-20, 24, 7], [22, 20, 7], [-46, 30, 7], [46, 6, 7], [-10, -48, 7], [LUG.nau.x, LUG.nau.z, 24]];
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
        _m4.compose(_v.set(cx + o[0] + Math.sin(t + o[3]) * .5, cy + o[1] + Math.sin(t * 1.3 + o[3]) * .4, cz + o[2]), _q, _s.set(1, 1, 1)); peixes.setMatrixAt(k++, _m4); } });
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
  const rotulo = (txt, cor = '#142d59') => { const t = canvasTex(512, 96, (x, w, h) => { x.font = '900 46px Nunito,system-ui,"Segoe UI Emoji",sans-serif'; const lw = Math.min(w - 8, x.measureText(txt).width + 44); x.fillStyle = 'rgba(255,255,255,.92)'; rr(x, (w - lw) / 2, 8, lw, h - 16, 36); x.fill(); x.fillStyle = cor; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2 + 2); });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.scale.set(5.6, 1.05, 1); s.renderOrder = 10; return s; };
  const emojiSprite = (e, tamanho = 1.6) => { const t = canvasTex(128, 128, (x) => { x.font = '96px "Segoe UI Emoji","Apple Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, 64, 72); });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.scale.set(tamanho, tamanho, 1); s.renderOrder = 11; return s; };
  const npc = {}; for (const [id, f] of [['tita', criaTita], ['chef', criaChef], ['lontra', criaLontra]]) {
    const P = PERS[id], g = f(), y = id === 'chef' ? .5 : 2.5; g.position.set(P.x, y, P.z); cena.add(g);
    const nm = rotulo(P.ic + ' ' + P.n); nm.position.y = id === 'chef' ? 4.4 : 3.3; g.add(nm); nm.scale.multiplyScalar(1 / g.scale.x);
    const marca = emojiSprite('❗', 1.3); marca.position.y = nm.position.y + .9; marca.scale.multiplyScalar(1 / g.scale.x); g.add(marca);
    npc[id] = { id, g, y, P, marca, olha: 0 }; }

  /* ================= construções da Vila Bolha ================= */
  const solidos = []; /* {x, z, r, h}: o submarino não atravessa */
  const placa = (l1, l2, cor = '#ffcf28', w = 6, h = 2.3) => { const t = canvasTex(512, 200, (x, W, H) => { x.fillStyle = cor; rr(x, 6, 6, W - 12, H - 12, 34); x.fill(); x.lineWidth = 8; x.strokeStyle = '#142d59'; x.stroke(); x.fillStyle = '#142d59'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = '900 54px Nunito,system-ui,"Segoe UI Emoji",sans-serif'; x.fillText(l1, W / 2, l2 ? 76 : H / 2); if (l2) { x.font = '800 36px Nunito,system-ui,sans-serif'; x.fillText(l2, W / 2, 142); } });
    return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, side: T.DoubleSide })); };
  /* estação de chegada: plataforma, arcos e o tubo de vidro que sobe até o píer */
  { const g = new T.Group(); g.position.set(DOCA.x, 0, DOCA.z); cena.add(g);
    add(new T.CylinderGeometry(7, 7.5, .8, 32), caustica(M('#cfd8e3', { metalness: .3 })), 0, .4, 0, g); add(new T.TorusGeometry(7, .25, 8, 40), M('#ffcf28', { emissive: '#7a5a00', emissiveIntensity: .4 }), 0, .85, 0, g).rotation.x = Math.PI / 2;
    for (const a of [0, 1, 2]) { const ar = add(new T.TorusGeometry(5, .35, 10, 30, Math.PI), M('#ffcf28', { metalness: .4, roughness: .35 }), 0, .8, 0, g); ar.rotation.y = a * Math.PI / 3; }
    const tubo = add(new T.CylinderGeometry(2.4, 2.4, SUP - 8, 24, 1, true), new T.MeshStandardMaterial({ color: '#bff3ff', transparent: true, opacity: .22, roughness: .05, metalness: .1, side: T.DoubleSide, depthWrite: false }), 0, (SUP - 8) / 2 + 8, 0, g);
    for (let y = 10; y < SUP; y += 8) add(new T.TorusGeometry(2.5, .14, 6, 24), M('#ffcf28', { metalness: .5 }), 0, y, 0, g).rotation.x = Math.PI / 2;
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; add(new T.SphereGeometry(.28, 10, 8), new T.MeshBasicMaterial({ color: i % 2 ? '#ffe34f' : '#7ff5ea' }), Math.cos(a) * 6.6, 1, Math.sin(a) * 6.6, g); }
    const p = placa('🫧 Estação Vila Bolha', 'Submarinos', '#7ff5ea', 7, 2.6); p.position.set(0, 10.5, -3.2); p.rotation.y = Math.PI; g.add(p); }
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
    const p = placa('🍔 Concha Dourada', 'Lanchonete do Chef Morsa', '#ffcf28', 8, 3); p.position.set(0, 6, -7.4); p.rotation.y = Math.PI; g.add(p);
    for (const [x, z] of [[-9, -7], [9, -7], [-10, 0]]) { add(new T.CylinderGeometry(1.1, 1.1, .2, 16), M('#ffffff'), x, 1.6, z, g); add(new T.CylinderGeometry(.15, .15, 1.6, 8), M('#cccccc'), x, .8, z, g);
      add(new T.SphereGeometry(1.8, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M('#ff87ac'), x, 3.6, z, g); add(new T.CylinderGeometry(.08, .08, 2, 6), M('#ffffff'), x, 2.6, z, g); }
    solidos.push({ x: L.x, z: L.z + 12, r: 7, h: 14 }); }
  /* escola de pilotagem: prédio com telhado de casco de tartaruga e arco de largada */
  { const L = PERS.tita, g = new T.Group(); g.position.set(L.x, 0, L.z - 9); cena.add(g);
    add(new T.BoxGeometry(12, 6, 9), caustica(M('#cdeffd')), 0, 3, 0, g); for (let i = -2; i <= 2; i++) add(new T.BoxGeometry(1.4, 1.4, .2), M('#219ebc', { emissive: '#0d5f73', emissiveIntensity: .4 }), i * 2.3, 3.6, 4.55, g);
    const teto = add(new T.SphereGeometry(7.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M('#3f9b4a'), 0, 6, 0, g); teto.scale.set(1, .55, .8);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(new T.CylinderGeometry(1.1, 1.1, .3, 6), M('#58b85a'), Math.cos(a) * 3.6, 8.4, Math.sin(a) * 2.6, g).rotation.x = .3; }
    add(new T.BoxGeometry(2.4, 3.4, .3), M('#2c5d8a'), 0, 1.7, 4.6, g);
    const p = placa('🐢 Escola de Pilotagem', 'da Dona Tita', '#79c64a', 8, 3); p.position.set(0, 11.5, 2); g.add(p);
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
    const p = placa('🔧 Oficina da Lontra', 'Invenções', '#ff9f43', 7, 2.6); p.position.set(0, 3, 5.2); g.add(p);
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
    while (moedaPos.length < 50) { const a = r2() * 7, r = 25 + Math.sqrt(r2()) * 175, x = Math.cos(a) * r, z = Math.sin(a) * r; if (livre(x, z, 3)) moedaPos.push([x, chao(x, z) + 2 + r2() * 4, z]); } }
  const moedas = new T.InstancedMesh(new T.CylinderGeometry(.7, .7, .18, 20), new T.MeshStandardMaterial({ color: '#ffcf28', metalness: .8, roughness: .25, emissive: '#7a5a00', emissiveIntensity: .45 }), moedaPos.length); cena.add(moedas);
  function animaMoedas(t) { moedaPos.forEach(([x, y, z], i) => { const tem = !S.moedas.includes(i); _e.set(Math.PI / 2, t * 2 + i, 0); _q.setFromEuler(_e); _m4.compose(_v.set(x, y + Math.sin(t * 2 + i) * .2, z), _q, _s.setScalar(tem ? 1 : 0)); moedas.setMatrixAt(i, _m4); }); moedas.instanceMatrix.needsUpdate = true; }

  /* ================= o submarino ================= */
  const corSub = () => COR_SUB[S.cor >= 0 ? S.cor : 0];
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
  /* quem está em cada submarino: trip[u] = { piloto, lugar, ly, lp, n } para quem é passageiro */
  const trip = {}; let bordo = null, entrarDepois = null; const olhar = { y: 0, p: -.05, solto: 0 };
  const euU = rede ? rede.eu : 'eu';
  const avs = {};
  function avatarDe(u) { if (avs[u]) return avs[u]; let B = null;
    try { B = ctx.av && ctx.av.monta ? ctx.av.monta(u) : null; } catch (e) { B = null; }
    if (!B) { const g = new T.Group(); const corpo = add(new T.CapsuleGeometry(.2, .35, 4, 10), M('#ff87ac'), 0, .35, 0, g); const cabeca = add(new T.SphereGeometry(.2, 14, 10), M('#f2c79c'), 0, .82, 0, g); B = { g, cab: cabeca, fake: true }; }
    B.g.scale.setScalar(AV_ESC); cab.add(B.g); avs[u] = B; return B; }
  function tripulacao() { const P = bordo ? bordo.piloto : euU, L = [];
    const ol = P === euU ? olhar.y : (outros[P] && outros[P].alvo ? outros[P].alvo.ol || 0 : 0); L.push({ u: P, lugar: 0, ly: ol, n: P === euU ? 'Você' : (outros[P] ? outros[P].n : P) });
    for (const u in trip) { const t = trip[u]; if (t.piloto === P && u !== euU) L.push({ u, lugar: t.lugar, ly: t.ly, n: t.n }); }
    if (bordo) L.push({ u: euU, lugar: bordo.lugar, ly: olhar.y, n: 'Você' });
    return { P, L }; }
  const ocupados = P => { const o = new Set([0]); for (const u in trip) if (trip[u].piloto === P && u !== euU) o.add(trip[u].lugar); return o; };
  const meusPassageiros = () => Object.keys(trip).filter(u => trip[u].piloto === euU);

  /* ================= amigos no mar ================= */
  const outros = {};
  const nomeDe = (n, u) => rede ? rede.nome(n, u) : (n || u);
  function atualizaOutros() { if (!rede) return; const vivos = new Set();
    const vivosT = new Set();
    for (const p of rede.online()) { if (p.u === rede.eu || p.z !== 'm') continue;
      if (p.q && typeof p.q[7] === 'string' && p.q[7]) { vivosT.add(p.u); poeTrip(p.u, p.q, p.n); continue; }
      vivos.add(p.u); let o = outros[p.u];
      if (!o) { const g = criaSub(COR_SUB[0]), n = nomeDe(p.n, p.u), nm = rotulo('🧒 ' + n); nm.position.y = 3; g.add(nm); cena.add(g); o = outros[p.u] = { g, n, alvo: null, cor: -1 }; log(`🫧 ${n} chegou no fundo do mar!`); }
      if (p.p && p.q && !o.alvo) { o.alvo = { x: p.p[0], z: p.p[1], y: +p.q[0] || 5, yaw: +p.q[1] || 0, cor: +p.q[2] || 0, luz: +p.q[3], fa: +p.q[4], ol: +p.q[6] || 0 }; o.g.position.set(o.alvo.x, o.alvo.y, o.alvo.z); } }
    for (const u in outros) if (!vivos.has(u)) { const o = outros[u]; cena.remove(o.g); if (o.fa) cena.remove(o.fa); if (!vivosT.has(u)) log(`🏝️ ${o.n} voltou para o parque`); delete outros[u]; }
    for (const u in trip) if (!vivosT.has(u)) tiraTrip(u, true); }
  function poeTrip(u, q, n) { const antes = trip[u], nome = nomeDe(n, u), t = { piloto: q[7], lugar: Math.max(1, Math.min(3, Math.round(+q[6] || 1))), ly: +q[1] || 0, lp: +q[2] || 0, n: nome };
    if (outros[u]) { const o = outros[u]; cena.remove(o.g); if (o.fa) cena.remove(o.fa); delete outros[u]; }
    trip[u] = t;
    if (!antes || antes.piloto !== t.piloto) { if (t.piloto === euU) { log(`🪑 ${nome} entrou no seu submarino!`); fala(`${nome} entrou no seu submarino!`); tone(660, .1, 'triangle', .04); }
      else if (bordo && t.piloto === bordo.piloto) log(`🪑 ${nome} entrou no submarino também!`); }
    /* dois no mesmo banco: quem chegou depois (pela ordem do nome) troca */
    if (bordo && t.piloto === bordo.piloto && t.lugar === bordo.lugar && u < euU) { const oc = ocupados(bordo.piloto); const livre = [1, 2, 3].find(i => !oc.has(i)); if (livre) { bordo.lugar = livre; dica('Esse banco já estava ocupado: você foi para outro lugar!'); } else desembarca('O submarino ficou cheio!'); } }
  function tiraTrip(u, saiu) { const t = trip[u]; if (!t) return; delete trip[u]; if (avs[u]) { avs[u].g.visible = false; }
    if (t.piloto === euU) log(`🚪 ${t.n} saiu do seu submarino`); }
  function animaOutros(dt, t) { const k = 1 - Math.exp(-dt * 7);
    for (const u in outros) { const o = outros[u], a = o.alvo; if (!a) continue; const g = o.g; g.position.x += (a.x - g.position.x) * k; g.position.y += (a.y - g.position.y) * k; g.position.z += (a.z - g.position.z) * k;
      let d = a.yaw - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * k; g.userData.hel.rotation.z += dt * 8;
      if (o.cor !== a.cor) { o.cor = a.cor; g.userData.pinta(COR_SUB[a.cor] || COR_SUB[0]); }
      g.userData.farol.intensity = a.luz ? 60 : 0; g.userData.cone.visible = !!a.luz;
      if (a.fa && !o.fa) { o.fa = criaFaisca(); o.fa.scale.setScalar(.85); o.fa.position.copy(g.position); cena.add(o.fa); }
      if (o.fa) { const alvo = _v.set(g.position.x + Math.cos(g.rotation.y) * 3.2, g.position.y + 1 + Math.sin(t * 2) * .4, g.position.z - Math.sin(g.rotation.y) * 3.2); o.fa.position.lerp(alvo, k * .6); o.fa.rotation.y = g.rotation.y; o.fa.userData.anima(t); }
      if (Math.random() < dt * 3) bolha(g.position.x + Math.sin(g.rotation.y) * 2.5, g.position.y, g.position.z + Math.cos(g.rotation.y) * 2.5, 1); } }

  /* ================= conversas e missões ================= */
  const QUEM = { tita: ['🐢', 'Dona Tita'], chef: ['🦭', 'Chef Morsa'], lontra: ['🦦', 'Professora Lontra'], faisca: ['✨', 'Faísca'], radio: ['📻', 'Rádio do submarino'] };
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
  function conversa(linhas, fim) { if (dlg.fim) { const g = dlg.fim; dlg.fim = null; g(); salva(); } dlg.fila = linhas.slice(); dlg.fim = fim || null; proxima(); }
  function proxima() { clearTimeout(dlg.tm); const el = $('.mar-dlg'); const l = dlg.fila.shift();
    if (!l) { el.hidden = true; dlg.at = null; const f = dlg.fim; dlg.fim = null; if (f) { f(); salva(); missao(); } return; }
    dlg.at = l; const [ic, n] = QUEM[l[0]]; el.querySelector('.ret').textContent = ic; el.querySelector('.tx').innerHTML = `<small>${n}</small>${l[1]}`; el.hidden = false; fala(l[1]); if (l[2]) l[2]();
    if (npc[l[0]]) npc[l[0]].fala = 1.2;
    dlg.tm = setTimeout(proxima, Math.max(3400, l[1].length * 78 + 1300)); }
  $('.mar-dlg').addEventListener('click', e => { e.stopPropagation(); tone(700, .05, 'triangle', .03); proxima(); });
  const ditos = new Set();
  function alvo() { /* para onde a seta aponta */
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
  function missao() { const a = alvo(), el = $('.mar-missao');
    if (estado !== 'mar') el.hidden = true;
    else if (S.m >= 9) { el.hidden = false; el.innerHTML = `<b>🪙</b><span>Explore e ache moedas! ${S.moedas.length} de ${moedaPos.length}</span><i>🔊</i>`; }
    else if (a) { el.hidden = false; el.innerHTML = `<b>${a.ic}</b><span>${a.t}</span><i>🔊</i>`; } else el.hidden = true;
    for (const id in npc) npc[id].marca.visible = DLG[S.m] && DLG[S.m].npc === id;
    $('.mm-moe').textContent = '🪙 ' + S.moedas.length; $('.mp-moe').textContent = S.moedas.length;
    const col = $('.mm-col'); if (S.m === 3) { col.hidden = false; col.textContent = '🐚 ' + S.conchas.length + '/5'; } else if (S.m === 6) { col.hidden = false; col.textContent = '⚪ ' + S.perolas.length + '/3'; } else col.hidden = true;
    aneis.forEach((r, i) => { const vis = S.m === 1 && i >= S.anel; r.m.visible = vis; r.m.material.emissiveIntensity = i === S.anel ? .9 : 0; r.m.material.opacity = i === S.anel ? .95 : .4; });
    conchas.forEach(c => { c.g.visible = !S.conchas.includes(c.i) && S.m <= 3; c.c.visible = S.m === 3; });
    perolas.forEach(c => { c.p.visible = !S.perolas.includes(c.i); c.c.visible = S.m === 6 && c.p.visible; });
    lanche.visible = S.m === 5; }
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

  /* ================= controles ================= */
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
  function buzina() { tone(392, .12, 'square', .04); setTimeout(() => tone(523, .18, 'square', .04), 130); const f = frente(eu.yaw, new T.Vector3()); bolha(eu.x + f.x * 2.2, eu.y + 1.6, eu.z + f.z * 2.2, 25, 1.2, 1.4); if (rede && rede.conectado()) rede.enviar({ t: 'pos', z: 'm', p: [eu.x, eu.z, 0], q: [eu.y, eu.yaw, Math.max(0, S.cor), farolOn ? 1 : 0, faisca ? 1 : 0, 'bz' + (Date.now() % 1000)] }); }
  function aplicaVista() { $('.mar-cabine').hidden = true; $('.mar-painel').hidden = !vista; lanche.visible = !vista && S.m === 5; cam.near = vista ? .03 : .1; cam.updateProjectionMatrix(); olhar.solto = 0;
    if (vista) { const el = $('.mar-olha'); el.textContent = toque ? '👆 Arraste a tela para olhar em volta e pelas janelas' : '🖱️ Arraste a tela (ou use as setas) para olhar em volta'; el.style.opacity = 1; setTimeout(() => { el.style.opacity = 0; }, 4500); } }
  function trocaVista() { vista = vista ? 0 : 1; aplicaVista(); }
  const escH = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* ================= entrar no submarino de um amigo ================= */
  function mostraBordo() { const b = !!bordo; $('.mar-bordo').hidden = !b || estado !== 'mar'; for (const k of ['.mar-joy', '.mar-ctl']) $(k).hidden = b || estado !== 'mar'; $('[data-b="cor"]').hidden = b; if (b) { joy = { x: 0, y: 0 }; sobeT = desceT = false; } }
  function abreAssentos(P) { const o = outros[P]; if (!o) { dica('Esse submarino já foi embora.'); return; } raiz.querySelector('.mar-assentos')?.remove();
    const nomes = {}; for (const u in trip) if (trip[u].piloto === P && u !== euU) nomes[trip[u].lugar] = trip[u].n;
    const d = document.createElement('div'); d.className = 'mar-assentos';
    d.innerHTML = `<div><h2>🪑 Submarino de ${escH(o.n)}</h2><p>Cabem 4: 1 pilota e 3 passeiam. Escolha o seu banco!</p><div class="planta">${LUGARES.map((L, i) => { const meu = bordo && bordo.piloto === P && bordo.lugar === i, quem = i === 0 ? o.n : nomes[i];
      return `<button data-l="${i}" class="${meu ? 'eu' : ''}" ${i === 0 || (quem && !meu) ? 'disabled' : ''}><b>${i === 0 ? '🧑‍✈️' : meu ? '😀' : quem ? '🙂' : '🪑'}</b>${i === 0 ? 'Piloto: ' + escH(o.n) : meu ? 'Você' : quem ? escH(quem) : 'Livre'}</button>`; }).join('')}</div><button class="fim">Voltar</button></div>`;
    raiz.append(d); fala(`Escolha o seu banco no submarino de ${o.n}`);
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.classList.contains('fim')) { d.remove(); return; }
      const l = +b.dataset.l; d.remove(); if (ocupados(P).has(l)) { dica('Alguém acabou de sentar aí!'); abreAssentos(P); return; } embarca(P, l); }); }
  function embarca(P, l) { const o = outros[P]; if (!o) return; const troca = bordo && bordo.piloto === P; bordo = { piloto: P, lugar: l }; vista = 1; aplicaVista(); mostraBordo(); ultCh = '';
    if (!troca) { olhar.y = 0; olhar.p = -.05; log(`🪑 Você entrou no submarino de ${o.n}!`); fala(`Você sentou no submarino de ${o.n}! Arraste a tela para olhar em volta.`); } else fala('Trocou de lugar!');
    tone(660, .08, 'triangle', .04); setTimeout(() => tone(880, .12, 'triangle', .04), 90); }
  function desembarca(msg) { if (!bordo) return; const o = outros[bordo.piloto]; bordo = null;
    if (o) { const g = o.g.position, yaw = o.g.rotation.y; eu.x = g.x + Math.cos(yaw) * 5; eu.z = g.z - Math.sin(yaw) * 5; eu.y = g.y; eu.yaw = yaw; }
    eu.v = eu.vr = eu.vy = 0; vista = 0; aplicaVista(); mostraBordo(); ultCh = ''; for (const u in avs) avs[u].g.visible = false;
    if (msg) { dica(msg); fala(msg); } else log('🚪 Você voltou para o seu submarino'); tone(440, .1, 'triangle', .04); }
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
    else if (k === 'lugar') { if (bordo) abreAssentos(bordo.piloto); } else if (k === 'desembarca') desembarca(); else if (k === 'pula') { viagem.t0 = performance.now() - DUR * 1000; }
    else if (k === 'som') { S.voz = !S.voz; salva(); b.textContent = S.voz ? '🔊' : '🔇'; if (!S.voz) calaVoz(); else fala('Voz ligada'); }
    else if (k === 'cor') escolheCor(false);
    else if (k === 'ajuda') fala(toque ? 'Mexa a bolinha amarela para pilotar. As setas sobem e descem. Siga a seta amarela para achar a próxima aventura!' : 'Use as setas para pilotar. Espaço sobe, Shift desce. Siga a seta amarela para achar a próxima aventura!'); });
  $('[data-b="som"]').textContent = S.voz ? '🔊' : '🔇';
  const falarBt = $('.mar-falar'); falarBt.addEventListener('click', e => { e.stopPropagation(); if (perto) falaCom(perto); });
  let perto = null;
  function falaCom(id) { if (dlg.at) return; if (id === 'bau') { if (S.m === 8) abreBau(); return; } const d = DLG[S.m];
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
  const ROT = [[0, 'Mergulhar! 🌊', 'O submarino está descendo para o fundo do mar'], [5, 'Olha os peixinhos! 🐠', 'Um cardume está passando'], [10, 'Águas-vivas! 🎐', 'Elas brilham e pulsam'], [15, '📡 O radar achou uma cidade!', ''], [19, 'Vila Bolha à vista! 🫧', 'Preparar para chegar na estação']];
  const P0 = new T.Vector3(55, SUP - 3, 118), P1 = new T.Vector3(40, 40, 70), P2 = new T.Vector3(DOCA.x, 6, DOCA.z - 16);
  /* o cardume e as águas-vivas passam bem no caminho da descida */
  CARD[3].x = 68; CARD[3].z = 100; CARD[3].y = 50; CARD[3].r = 9;
  let estado = 'cor';
  function comeca() { estado = 'viagem'; viagem.t0 = performance.now(); $('[data-b="pula"]').hidden = false; flash(0, 1400); }
  function quadroViagem(dt, t) { const v = viagem; v.t = (performance.now() - v.t0) / 1000; const k = Math.min(1, v.t / DUR), e = k * k * (3 - 2 * k);
    const lab = ROT.filter(x => x[0] <= v.t).pop(); if (lab && v.lab !== lab[0]) { v.lab = lab[0]; legenda(lab[1], lab[2]); tone(660, .1, 'triangle', .04); if (lab[0] === 15) { tone(1200, .08, 'sine', .05); setTimeout(() => tone(1200, .08, 'sine', .05), 300); } }
    const a = P0.clone().lerp(P1, e), b = P1.clone().lerp(P2, e), p = a.lerp(b, e); const ant = new T.Vector3(eu.x, eu.y, eu.z); eu.x = p.x; eu.y = p.y; eu.z = p.z;
    const d = p.clone().sub(ant); if (d.lengthSq() > 1e-6 && k < .97) eu.yaw = Math.atan2(-d.x, -d.z);
    subG.position.set(eu.x, eu.y, eu.z); subG.rotation.set(-Math.min(.3, d.y * 3), eu.yaw, Math.sin(t * .8) * .05); subG.userData.hel.rotation.z += dt * 10;
    if (Math.random() < dt * 12) bolha(eu.x + Math.sin(eu.yaw) * 2.6, eu.y, eu.z + Math.cos(eu.yaw) * 2.6, 2);
    const ang = eu.yaw + 1.1 + v.t * .05; cam.position.set(eu.x + Math.sin(ang) * 10, eu.y + 2.5, eu.z + Math.cos(ang) * 10); cam.lookAt(eu.x, eu.y, eu.z);
    if (v.t >= DUR) chega(); }
  function chega() { estado = 'mar'; legenda(''); $('[data-b="pula"]').hidden = true; for (const s of ['.mar-topo', '.mar-radar', '.mar-joy', '.mar-ctl']) $(s).hidden = false;
    $('[data-k="luz"]').hidden = !S.farol; if (S.farol) ligaFarol(false);
    eu.x = DOCA.x; eu.z = DOCA.z - 16; eu.y = 6; eu.yaw = 0; $('.mar-missao').hidden = false; missao();
    if (rede && rede.conectado()) atualizaOutros(); if (INT) INT.abre(intO); mostraBordo();
    if (ctx.junto) entrarDepois = { u: ctx.junto, ate: performance.now() + 6000 };
    if (S.m === 0) conversa([['radio', 'Chegamos na Vila Bolha! Siga a seta amarela para conhecer a Dona Tita.']]);
    else if (S.m >= 9) conversa([['faisca', 'Oba, você voltou! Vamos procurar moedas?']]);
    else { const a = alvo(); conversa([['radio', 'Bem-vindo de volta à Vila Bolha! ' + (a ? a.t + '.' : '')]]); } }

  /* ================= laço do mar ================= */
  const seta = new T.Group(); { const m = new T.MeshStandardMaterial({ color: '#ffe34f', emissive: '#ffb21f', emissiveIntensity: .8 }); const c = add(new T.ConeGeometry(.55, 1.2, 14), m, 0, 0, -.9, seta); c.rotation.x = -Math.PI / 2; const h = add(new T.CylinderGeometry(.2, .2, 1, 10), m, 0, 0, .1, seta); h.rotation.x = Math.PI / 2; seta.renderOrder = 5; cena.add(seta); }
  const radar = $('.mar-radar'), rx = radar.getContext('2d'); let tRadar = 0;
  function desenhaRadar(t) { const W = 264, c = W / 2, esc = 1.15; rx.clearRect(0, 0, W, W); rx.save(); rx.beginPath(); rx.arc(c, c, c - 2, 0, 7); rx.clip();
    rx.fillStyle = 'rgba(15,60,100,.82)'; rx.fillRect(0, 0, W, W); rx.strokeStyle = 'rgba(127,255,212,.35)'; rx.lineWidth = 2; for (const r of [40, 80, 120]) { rx.beginPath(); rx.arc(c, c, r, 0, 7); rx.stroke(); }
    const sw = (t * 1.8) % (Math.PI * 2); rx.fillStyle = 'rgba(127,255,212,.18)'; rx.beginPath(); rx.moveTo(c, c); rx.arc(c, c, c, sw - .5, sw); rx.fill();
    const pos = (x, z) => { const dx = x - eu.x, dz = z - eu.z, cs = Math.cos(eu.yaw), sn = Math.sin(eu.yaw); let a = (dx * cs - dz * sn) * esc, b = (dx * sn + dz * cs) * esc; const l = Math.hypot(a, b), mx = c - 18; if (l > mx) { a *= mx / l; b *= mx / l; } return [c + a, c + b]; };
    rx.textAlign = 'center'; rx.textBaseline = 'middle'; const emo = (e, x, z, s = 26) => { const [a, b] = pos(x, z); rx.font = s + 'px "Segoe UI Emoji",sans-serif'; rx.fillText(e, a, b); };
    emo('🏠', 0, 0, 22); emo('🎐', LUG.agua.x, LUG.agua.z, 24); emo('🌿', LUG.alga.x, LUG.alga.z, 24); emo('⚓', LUG.nau.x, LUG.nau.z, 24); for (const id in npc) emo(PERS[id].ic, npc[id].g.position.x, npc[id].g.position.z, 22);
    for (const u in outros) { const g = outros[u].g, [a, b] = pos(g.position.x, g.position.z); rx.fillStyle = '#ff87ac'; rx.beginPath(); rx.arc(a, b, 7, 0, 7); rx.fill(); }
    const al = alvo(); if (al) { const [a, b] = pos(al.p.x, al.p.z), r = 12 + Math.sin(t * 6) * 4; rx.strokeStyle = '#ffe34f'; rx.lineWidth = 5; rx.beginPath(); rx.arc(a, b, r, 0, 7); rx.stroke(); }
    rx.restore(); rx.fillStyle = corSub(); rx.strokeStyle = '#142d59'; rx.lineWidth = 3; rx.beginPath(); rx.moveTo(c, c - 14); rx.lineTo(c + 10, c + 10); rx.lineTo(c, c + 4); rx.lineTo(c - 10, c + 10); rx.closePath(); rx.fill(); rx.stroke(); }
  let ultEnv = 0, ultCh = '', tFa = 0, embPerto = null; const embBt = $('.mar-embarca');
  embBt.addEventListener('click', e => { e.stopPropagation(); if (embPerto) abreAssentos(embPerto); });
  function animaCabine(t) { if (!cab.visible) return; const { L } = tripulacao(), usados = new Set();
    for (const m of L) { if (m.u === euU) continue; const B = avatarDe(m.u), Lg = LUGARES[m.lugar] || LUGARES[1]; usados.add(m.u); B.g.visible = true; B.g.position.set(Lg.x, Lg.y, Lg.z); B.g.rotation.y = Math.PI;
      if (!B.fake && ctx.av && ctx.av.sentado) try { ctx.av.sentado(B, t + m.lugar); } catch (e) {}
      if (B.cab) B.cab.rotation.y = Math.max(-1.3, Math.min(1.3, m.ly || 0)); }
    for (const u in avs) if (!usados.has(u)) avs[u].g.visible = false;
    cab.userData.volante.rotation.z = bordo ? Math.sin(t * .7) * .2 : -eu.vr * .5; }
  function quadroMar(dt, t) {
    /* passageiro: o submarino é do amigo; as setas e o arrastar só viram a cabeça */
    const sh = (tec.a || tec.arrowleft ? 1 : 0) - (tec.d || tec.arrowright ? 1 : 0), sv = (tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0);
    if (peri.aberto) { peri.y += sh * dt * 1.2 * peri.fov / 40; peri.p = Math.max(-.35, Math.min(.45, peri.p + sv * dt * .8)); }
    if (bordo) { const o = outros[bordo.piloto];
      if (!o || !o.alvo) desembarca('O piloto saiu do fundo do mar. Agora você pilota o seu!');
      else { const g = o.g; eu.x = g.position.x; eu.y = g.position.y; eu.z = g.position.z; eu.yaw = g.rotation.y; eu.v = 0; eu.vr = 0; frente(eu.yaw);
        if (!peri.aberto && (sh || sv)) { olhar.y = Math.max(-2.5, Math.min(2.5, olhar.y + sh * dt * 1.8)); olhar.p = Math.max(-.85, Math.min(.75, olhar.p + sv * dt * 1.2)); } } }
    if (!bordo) {
    /* pilotar (com o periscópio aberto o submarino fica parado) */
    const pf = peri.aberto ? 0 : 1, fw = pf * ((tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0) - joy.y), vira = pf * ((tec.a || tec.arrowleft ? 1 : 0) - (tec.d || tec.arrowright ? 1 : 0) - joy.x);
    const up = pf * ((tec[' '] || sobeT ? 1 : 0) - (tec.shift || tec.c || desceT ? 1 : 0)), VMAX = 13;
    eu.v += (Math.max(-.5, Math.min(1, fw)) * VMAX - eu.v) * Math.min(1, dt * 1.5); eu.vr += (Math.max(-1, Math.min(1, vira)) * 1.5 - eu.vr) * Math.min(1, dt * 4); eu.vy += (up * 7 - eu.vy) * Math.min(1, dt * 2.5);
    eu.yaw += eu.vr * dt; frente(eu.yaw); let nx = eu.x + fwd.x * eu.v * dt, nz = eu.z + fwd.z * eu.v * dt;
    for (const s of solidos) { const dx = nx - s.x, dz = nz - s.z, d = Math.hypot(dx, dz), r = s.r + 1.6; if (d < r && eu.y < s.h + 1) { nx = s.x + dx / (d || 1) * r; nz = s.z + dz / (d || 1) * r; eu.v *= .9; } }
    const rr2 = Math.hypot(nx, nz); if (rr2 > 225) { nx *= 225 / rr2; nz *= 225 / rr2; }
    eu.x = nx; eu.z = nz; eu.y += eu.vy * dt; const ch = chaoR(eu.x, eu.z, 1.6) + 1.7; if (eu.y < ch) { eu.y += (ch - eu.y) * Math.min(1, dt * 10); if (eu.y < ch - 1.5) eu.y = ch - 1.5; eu.vy = Math.max(0, eu.vy); } if (eu.y > SUP - 3) { eu.y = SUP - 3; eu.vy = Math.min(0, eu.vy); }
    eu.roll += (-eu.vr * .3 - eu.roll) * Math.min(1, dt * 3); eu.pitch += (eu.vy * .05 - eu.pitch) * Math.min(1, dt * 3);
    subG.position.set(eu.x, eu.y + Math.sin(t * 1.4) * .08, eu.z); subG.rotation.set(eu.pitch, eu.yaw, eu.roll, 'YXZ'); subG.userData.hel.rotation.z += dt * (2 + Math.abs(eu.v) * 1.4);
    if (Math.abs(eu.v) > 2 && Math.random() < dt * Math.abs(eu.v) * .9) bolha(eu.x - fwd.x * 2.6, eu.y + .05, eu.z - fwd.z * 2.6, 1, .3);
    }
    /* câmera */
    if (INT && INT.CAM.on) { const k = INT.CAM.k; camO.y += ((k.arrowleft ? 1 : 0) - (k.arrowright ? 1 : 0)) * dt * 1.6; camO.p = Math.max(-.15, Math.min(1.25, camO.p + ((k.arrowup ? 1 : 0) - (k.arrowdown ? 1 : 0)) * dt)); camO.solto = 2; }
    camO.solto -= dt; if (camO.solto < 0) { camO.y *= Math.exp(-dt * 1.2); camO.p += (.3 - camO.p) * Math.min(1, dt * .8); }
    const casa = bordo && outros[bordo.piloto] ? outros[bordo.piloto].g : subG;
    cab.position.copy(casa.position); cab.quaternion.copy(casa.quaternion); cab.visible = !!vista; subG.visible = !vista && !bordo;
    for (const u in outros) outros[u].g.visible = !(vista && bordo && u === bordo.piloto);
    if (vista) { if (!bordo) { olhar.solto -= dt; if (olhar.solto < 0) { olhar.y *= Math.exp(-dt * 1.5); olhar.p += (-.05 - olhar.p) * Math.min(1, dt * 1.5); } }
      cab.updateMatrixWorld(true); const L = LUGARES[bordo ? bordo.lugar : 0], cy = Math.cos(olhar.p);
      cam.position.set(L.x, L.y + OLHO, L.z - .02); cab.localToWorld(cam.position);
      _v.set(-Math.sin(olhar.y) * cy, Math.sin(olhar.p), -Math.cos(olhar.y) * cy).applyQuaternion(cab.quaternion).add(cam.position); cam.lookAt(_v);
      $('.mp-prof').textContent = Math.max(0, Math.round(SUP - eu.y)) + ' m'; $('.mp-vel').textContent = Math.round(Math.abs(eu.v)); }
    else { const ay = eu.yaw + camO.y, dist = camO.dist * (cam.aspect < .9 ? 1.5 : 1), des = _v.set(eu.x + Math.sin(ay) * dist * Math.cos(camO.p), eu.y + 1.4 + dist * Math.sin(camO.p), eu.z + Math.cos(ay) * dist * Math.cos(camO.p));
      for (let k = 1; k <= 6; k++) { const f = k / 6, px = eu.x + (des.x - eu.x) * f, pz = eu.z + (des.z - eu.z) * f, py = eu.y + 1.4 + (des.y - eu.y - 1.4) * f, g = chao(px, pz) + 1.2; if (g > py) des.y += (g - py) / f; }
      cam.position.lerp(des, 1 - Math.exp(-dt * 4)); const cc = chao(cam.position.x, cam.position.z) + 1; if (cam.position.y < cc) cam.position.y = cc; if (cam.position.y > SUP - 1) cam.position.y = SUP - 1;
      cam.lookAt(eu.x + fwd.x * 2, eu.y + 1, eu.z + fwd.z * 2); }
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
    if (S.m === 8 && Math.hypot(bau.g.position.x - eu.x, bau.g.position.z - eu.z) < 10) pb = 'bau';
    { let eb = null, ed = 9; if (!bordo && !dlg.at && !meusPassageiros().length) for (const u in outros) { const o = outros[u]; if (!o.alvo) continue; const d = o.g.position.distanceTo(P); if (d < ed && ocupados(u).size < 4) { ed = d; eb = u; } }
      if (eb !== embPerto) { embPerto = eb; embBt.hidden = !eb; if (eb) embBt.textContent = `🪑 Entrar no submarino de ${outros[eb].n}`; } }
    if (entrarDepois) { const o = outros[entrarDepois.u]; if (o && o.alvo) { const g = o.g.position, yaw = o.g.rotation.y; eu.x = g.x + Math.cos(yaw) * 5; eu.z = g.z - Math.sin(yaw) * 5; eu.y = g.y; eu.yaw = yaw; const u = entrarDepois.u; entrarDepois = null; abreAssentos(u); }
      else if (performance.now() > entrarDepois.ate) { entrarDepois = null; dica('Seu amigo já saiu do mar. Pilote o seu submarino!'); } }
    if (pb !== perto) { perto = pb; falarBt.hidden = !pb; if (pb) falarBt.textContent = pb === 'bau' ? '🧰 Abrir o baú' : `💬 Conversar com ${QUEM[pb][1]}`; }
    if (pb && !dlg.at) { const d = DLG[S.m]; if ((d && d.npc === pb && !ditos.has(S.m)) || (pb === 'bau' && S.m === 8)) falaCom(pb); }
    falarBt.hidden = !perto || !!dlg.at;
    /* argolas, conchas, pérolas, moedas */
    if (S.m === 1) { const r = aneis[S.anel]; r.m.rotation.z += dt; if (r.pos.distanceTo(P) < 3.6) passaAnel(); }
    if (S.m === 3) for (const c of conchas) if (c.g.visible && c.pos.distanceTo(P) < 3.8) pegaConcha(c);
    if (S.m === 6) for (const c of perolas) if (c.p.visible && c.pos.distanceTo(P) < 4.2) pegaPerola(c);
    conchas.forEach(c => { c.g.rotation.y += dt * 1.5; c.g.position.y = chao(c.pos.x, c.pos.z) + 1.6 + Math.sin(t * 2 + c.i) * .2; });
    perolas.forEach(c => { c.tp.rotation.x = -.5 - Math.abs(Math.sin(t * 1.2 + c.i)) * .6; });
    moedaPos.forEach(([x, y, z], i) => { if (!S.moedas.includes(i) && Math.abs(x - eu.x) < 3.4 && Math.abs(z - eu.z) < 3.4 && Math.abs(y - eu.y) < 3.4) { S.moedas.push(i); salva(); tone(1320, .06, 'square', .03); setTimeout(() => tone(1760, .1, 'square', .03), 70); bolha(x, y, z, 8, 1); missao();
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
    if (rede && rede.conectado()) { const ag = performance.now(), p = [+eu.x.toFixed(2), +eu.z.toFixed(2), 0], ol = Math.round(olhar.y * 20) / 20,
        q = bordo ? [+eu.y.toFixed(2), ol, Math.round(olhar.p * 20) / 20, 0, 0, '', bordo.lugar, bordo.piloto] : [+eu.y.toFixed(2), +eu.yaw.toFixed(3), Math.max(0, S.cor), farolOn ? 1 : 0, faisca ? 1 : 0, '', vista ? ol : 0], ck = p.concat(q).join(',');
      if (ck !== ultCh && ag - ultEnv > 120) { ultCh = ck; ultEnv = ag; rede.enviar({ t: 'pos', z: 'm', p, q }); } }
    if (INT) { let ub = null, ud = 8; for (const u in outros) { const d = outros[u].g.position.distanceTo(P); if (d < ud) { ud = d; ub = u; } } if ((ub || '') !== (eu.pertoU || '')) { eu.pertoU = ub || ''; INT.perto(ub ? { u: ub, n: outros[ub].n } : null); } }
    animaOutros(dt, t);
    tRadar -= dt; if (tRadar < 0) { tRadar = .08; desenhaRadar(t); }
  }
  /* cor da água: mais escura no fundo e perto do navio */
  const corAgua = new T.Color();
  function agua(y, x, z) { const k = Math.max(0, Math.min(1, (SUP - 10 - y) / 75)); corAgua.copy(corRaso).lerp(corFundo, k); const n = 1 - sst(25, 70, Math.hypot(x - LUG.nau.x, z - LUG.nau.z)); corAgua.lerp(corNau, n * .75);
    cena.background.copy(corAgua); cena.fog.color.copy(corAgua); cena.fog.far = 175 - n * 70; }
  let vivo = true, raf = 0, ult = performance.now();
  function laco(tm) { if (!vivo) return; raf = requestAnimationFrame(laco); const dt = Math.min(.05, (tm - ult) / 1000); ult = tm; const t = tm / 1000; U.uT.value = t;
    if (estado === 'viagem') quadroViagem(dt, t); else if (estado === 'mar') quadroMar(dt, t);
    else if (estado === 'cor') { subG.position.set(P0.x, P0.y, P0.z); subG.rotation.set(0, t * .5, 0); subG.userData.hel.rotation.z += dt * 3; cam.position.set(P0.x + 7, P0.y + 1.5, P0.z + 7); cam.lookAt(P0.x, P0.y + .3, P0.z); }
    agua(cam.position.y, cam.position.x, cam.position.z);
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
  function destroi() { if (!vivo) return; vivo = false; clearTimeout(dlg.tm); clearTimeout(dicaT); calaVoz(); document.body.classList.remove('lua-on', 'mar-on'); if (INT) INT.fecha(intO); cancelAnimationFrame(raf);
    removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('resize', tam); removeEventListener('pointermove', pm); removeEventListener('pointerup', fimArr); removeEventListener('pointercancel', fimArr);
    salva(); cena.traverse(o => { o.geometry?.dispose?.(); [].concat(o.material || []).forEach(m => { m.map?.dispose?.(); m.dispose?.(); }); }); R.dispose(); R.forceContextLoss(); raiz.remove(); }
  const intO = { balao(u, n, x) { const o = outros[u]; if (!o) return false; INT.balao(T, o.g, n, x, 3.4); return true; }, meuBalao(x) { INT.balao(T, subG, 'Você', x, 3.4); }, podeT: () => estado === 'mar' };
  function recebe(m) { if (!vivo) return;
    if (m.t === 'online') { if (estado === 'mar') atualizaOutros(); return; }
    if (m.t === 'pos' && m.z !== 'm') { if (trip[m.u]) tiraTrip(m.u); if (outros[m.u]) atualizaOutros(); return; }
    if (m.t === 'pos' && m.z === 'm') { if (m.q && typeof m.q[7] === 'string' && m.q[7]) { poeTrip(m.u, m.q, (rede.online().find(x => x.u === m.u) || {}).n); return; }
      if (trip[m.u]) tiraTrip(m.u);
      const o = outros[m.u]; if (!o) { atualizaOutros(); return; } if (m.p && m.q) { o.alvo = { x: m.p[0], z: m.p[1], y: +m.q[0] || 5, yaw: +m.q[1] || 0, cor: +m.q[2] || 0, luz: +m.q[3], fa: +m.q[4], ol: +m.q[6] || 0 };
        if (typeof m.q[5] === 'string' && m.q[5].startsWith('bz') && m.q[5] !== o.bz) { o.bz = m.q[5]; const g = o.g; bolha(g.position.x, g.position.y + 1.6, g.position.z, 20, 1.2, 1.4); if (g.position.distanceTo(_p.set(eu.x, eu.y, eu.z)) < 40) { tone(392, .12, 'square', .03); setTimeout(() => tone(523, .18, 'square', .03), 130); } } } return; } }

  missao(); flash(0, 1200);
  if (ctx.junto) { if (S.cor < 0) S.cor = 0; subG.userData.pinta(corSub()); setTimeout(() => { flash(0, 900); chega(); }, 300); }
  else if (S.cor < 0) escolheCor(true); else setTimeout(comeca, 400);
  return { destroi, volta, recebe, _dbg: { S, eu, tec, npc, aneis, conchas, perolas, bau, moedaPos, get estado() { return estado; }, get perto() { return perto; }, pular: () => { viagem.t0 = performance.now() - DUR * 1000; }, conversa, proxima, missao, falaCom, outros, cena, cam, trip, cab, get bordo() { return bordo; }, embarca, desembarca, abreAssentos, abrePeri, fechaPeri, peri, olhar, get vista() { return vista; }, trocaVista } };
}
