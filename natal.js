import { criaMontanha } from './natal_montanha.js';
import { criaParque } from './natal_parque.js';
import { criaMagia } from './natal_magia.js';
/* Vila do Natal: uma vila de tijolos numa noite de neve, com trem a vapor, árvore gigante, fábrica de brinquedos,
   torre do sino, estábulo das renas, lago congelado e a fortaleza de gelo do Ranzinza.
   História: o Ranzinza (um bichinho de neve peludo e emburrado) sequestrou o Papai Noel. As crianças seguem as pistas
   pela vila (cada pista tem uma parte fácil para os pequenos e um enigma para os grandes) e salvam o Natal.
   Zona da sala: 'n' (todo mundo na mesma vila). Carregado pelo index.html (vaiNatal). */

const CSS = `
.nt{position:fixed;inset:0;z-index:9000;background:#0b1428;color:#fff;font-family:inherit;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden}
.nt canvas{display:block;width:100%;height:100%}
.nt-flash{position:absolute;inset:0;background:#000;opacity:1;pointer-events:none;transition:opacity 1.2s}
.nt-topo{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none;z-index:3}
.nt-topo>*{pointer-events:auto}
.nt-marca{background:linear-gradient(135deg,rgba(120,20,30,.92),rgba(60,10,20,.92));border:2px solid #e8c77a;border-radius:16px;padding:6px 12px;font-weight:900;font-size:15px;display:flex;gap:8px;align-items:center;box-shadow:0 4px 18px rgba(0,0,0,.5)}
.nt-marca small{font-weight:800;background:rgba(255,255,255,.15);border-radius:999px;padding:2px 8px}
.nt-esp{flex:1}
.nt-bt{border:2px solid #e8c77a;background:linear-gradient(135deg,#1d3a2a,#0f2418);color:#fff6e0;font:inherit;font-weight:900;font-size:14px;border-radius:999px;padding:8px 14px;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.4)}
.nt-bt.v{background:linear-gradient(135deg,#9b1b2a,#5a0f18)}
.nt-bt.off{opacity:.55;filter:grayscale(1)}
@media (max-width:720px),(pointer:coarse) and (max-height:520px){.nt-bt em{display:none}.nt-bt{padding:8px 11px}}
.nt-obj{position:absolute;left:10px;top:60px;background:rgba(10,18,40,.6);border:2px solid rgba(232,199,122,.8);border-radius:12px;padding:4px 10px;font-weight:800;font-size:13px;display:flex;gap:7px;align-items:center;pointer-events:none;max-width:min(330px,42vw);line-height:1.25;z-index:3}
@media (max-height:520px){.nt-obj{top:54px;font-size:12px;padding:3px 8px}}
.nt-placar{position:absolute;right:10px;top:60px;background:rgba(10,18,40,.65);border:2px solid rgba(232,199,122,.8);border-radius:12px;padding:5px 10px;font-weight:800;font-size:13px;line-height:1.45;pointer-events:none;z-index:3}.nt-placar[hidden]{display:none}
.nt-obj i{font-style:normal;font-size:17px;color:#ffd77a;display:inline-block;transition:transform .15s}
.nt-acao{position:absolute;left:50%;bottom:120px;transform:translateX(-50%);font:inherit;font-size:19px;font-weight:900;color:#3a1206;background:linear-gradient(135deg,#ffe7a8,#f2b84b);border:3px solid #fff;border-radius:999px;padding:11px 22px;box-shadow:0 6px 24px rgba(0,0,0,.45);cursor:pointer;white-space:nowrap;z-index:4;animation:ntPulsa 1s infinite alternate}
.nt-acao kbd{font-family:inherit;background:rgba(58,18,6,.15);border-radius:6px;padding:0 6px;margin-right:6px}
@keyframes ntPulsa{to{transform:translateX(-50%) scale(1.06)}}
.nt-fala{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);width:min(680px,94vw);background:linear-gradient(160deg,#fff8ea,#f3e3c3);color:#2a1408;border:4px solid #b88a3a;border-radius:22px;padding:14px 18px 12px;box-shadow:0 12px 40px rgba(0,0,0,.55);z-index:6}
.nt-fala b.q{display:inline-block;background:#9b1b2a;color:#fff;border-radius:999px;padding:3px 12px;font-size:14px;margin-bottom:6px}
.nt-fala p{margin:0 0 10px;font-size:18px;font-weight:700;line-height:1.4}
.nt-fala div{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}
.nt-fala button{font:inherit;font-weight:900;font-size:16px;border:none;border-radius:999px;padding:9px 18px;background:#1d3a2a;color:#fff;cursor:pointer}
.nt-fala button.s{background:#9b1b2a}
.nt-painel{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(5,10,25,.62);z-index:7}
.nt-painel>section{background:linear-gradient(160deg,#fff8ea,#efdcb8);color:#2a1408;border:4px solid #b88a3a;border-radius:26px;padding:16px 18px;width:min(560px,94vw);max-height:90vh;overflow:auto;text-align:center;box-shadow:0 14px 50px rgba(0,0,0,.6)}
.nt-painel h2{margin:0 0 4px;font-size:22px}.nt-painel p{margin:4px 0 10px;font-weight:700}
.nt-painel .enig{background:rgba(155,27,42,.1);border:2px dashed #9b1b2a;border-radius:14px;padding:8px 10px;font-style:italic;font-weight:800;margin:8px 0}
.nt-grade{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:10px 0}
.nt-grade button{font:inherit;font-size:34px;width:74px;height:74px;border-radius:18px;border:4px solid #fff;background:#f6ead0;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.25);position:relative}
.nt-grade button.sel{outline:4px solid #ffb400;transform:translateY(-4px)}
.nt-grade button.ok{opacity:.25;pointer-events:none}
.nt-grade button i{position:absolute;right:4px;bottom:4px;width:16px;height:16px;border-radius:50%;border:2px solid #fff}
.nt-sacos{display:flex;gap:12px;justify-content:center;margin:12px 0}
.nt-sacos button{font:inherit;font-weight:900;font-size:15px;color:#fff;width:110px;height:92px;border-radius:22px 22px 30px 30px;border:4px solid #fff;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3)}
.nt-sacos button b{display:block;font-size:30px}
.nt-sinos{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:min(340px,80vw);margin:10px auto}
.nt-sinos button{height:110px;border-radius:24px 24px 40px 40px;border:4px solid #fff;font-size:44px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3);transition:filter .1s,transform .1s}
.nt-sinos button.on{filter:brightness(1.7) saturate(1.3);transform:scale(1.07)}
.nt-letras{display:flex;gap:8px;justify-content:center;margin:12px 0;flex-wrap:wrap}
.nt-letras button,.nt-letras span{font:inherit;font-weight:900;font-size:30px;width:58px;height:66px;border-radius:14px;border:3px solid #fff;background:#bfe6ff;color:#123;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(0,0,0,.25)}
.nt-letras span{background:#fff;border:3px dashed #8ab;cursor:default}
.nt-acoes{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:8px}
.nt-acoes button{font:inherit;font-weight:900;font-size:16px;border:none;border-radius:999px;padding:10px 18px;background:#1d3a2a;color:#fff;cursor:pointer}
.nt-acoes button.v{background:#9b1b2a}.nt-acoes button.c{background:#7a6a50}
.nt-caderno ol{text-align:left;margin:6px 0;padding-left:24px;font-weight:700;line-height:1.45}
.nt-caderno li.f{opacity:.45}
.nt-joy{position:absolute;left:22px;bottom:22px;width:128px;height:128px;border-radius:50%;background:rgba(255,255,255,.12);border:3px solid rgba(255,255,255,.4);display:none;z-index:3}
.nt-joy i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff2c8,#e8b44b);box-shadow:0 3px 10px rgba(0,0,0,.4)}
.nt-ctl{position:absolute;right:18px;bottom:22px;display:none;flex-direction:column;gap:12px;z-index:3}
.nt-ctl button{width:72px;height:72px;border-radius:50%;border:3px solid rgba(255,255,255,.75);font-size:30px;background:rgba(20,40,80,.65);color:#fff;cursor:pointer}
@media (pointer:coarse){.nt-joy,.nt-ctl{display:block}.nt-ctl{display:flex}.nt-acao{bottom:170px}}
.nt-log{position:absolute;left:12px;bottom:160px;display:flex;flex-direction:column;gap:4px;pointer-events:none;z-index:2;max-width:60vw}
.nt-log div{background:rgba(10,18,40,.75);border-radius:10px;padding:4px 10px;font-size:13px;font-weight:700;animation:ntSome 6s forwards}
@keyframes ntSome{0%,80%{opacity:1}100%{opacity:0}}
.nt-dica{position:absolute;left:50%;top:104px;transform:translateX(-50%);background:rgba(155,27,42,.9);border:2px solid #e8c77a;border-radius:14px;padding:7px 14px;font-weight:800;font-size:15px;pointer-events:none;opacity:0;transition:opacity .5s;z-index:5;max-width:90vw;text-align:center}
.nt-leg{position:absolute;left:50%;bottom:16%;transform:translateX(-50%);font-size:clamp(20px,3.4vw,34px);font-weight:900;text-align:center;text-shadow:0 3px 14px #000;pointer-events:none;transition:opacity .8s;opacity:0;z-index:5;width:90%}
.nt-pula{position:absolute;right:16px;bottom:16px;z-index:8}
.nt-fogos{position:absolute;inset:0;pointer-events:none;z-index:5}
.nt-colc{font-size:12px;margin-left:4px;letter-spacing:.5px}
.nt-ganha{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);z-index:9;pointer-events:none;text-align:center;animation:ntGanha 2.3s forwards}
.nt-ganha b{display:block;font-size:96px;filter:drop-shadow(0 6px 18px rgba(255,210,90,.9))}.nt-ganha span{font-weight:900;font-size:24px;text-shadow:0 3px 10px #000}
@keyframes ntGanha{0%{opacity:0;transform:translate(-50%,-50%) scale(.2)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.25)}25%{transform:translate(-50%,-50%) scale(1)}75%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-160%) scale(.5)}}
.nt-mem button{transition:transform .2s}.nt-mem button.vira{background:#fff}.nt-mem button.par{background:#d8f5d0;border-color:#7ad07a}
.nt-pedido{display:flex;align-items:center;justify-content:center;gap:10px;margin:6px 0}.nt-cli{font-size:54px}
.nt-balao{background:#fff;border:3px solid #b88a3a;border-radius:18px;padding:8px 14px;font-weight:900;font-size:20px}.nt-balao b{font-size:34px;display:inline-block}.nt-balao b.ok{opacity:.35}
.nt-seq{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:10px 0}.nt-seq b{font-size:40px;width:58px;height:62px;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:14px;border:3px solid #e6cf9a}.nt-seq b.q{border-style:dashed;color:#9b1b2a;font-family:sans-serif}
.nt-cesta{font-size:30px;min-height:40px}
.nt-arv{position:relative;width:200px;height:190px;margin:4px auto;background:linear-gradient(#0000,#0000);}
.nt-arv:before{content:'';position:absolute;left:50%;top:18px;transform:translateX(-50%);border-left:92px solid transparent;border-right:92px solid transparent;border-bottom:160px solid #1f6a3a}
.nt-arv span{position:absolute;font-size:28px;left:calc(50% + (var(--i) - 2.5) * 0px);top:0}
.nt-arv span:nth-child(1){left:62px;top:52px}.nt-arv span:nth-child(2){left:108px;top:72px}.nt-arv span:nth-child(3){left:44px;top:108px}.nt-arv span:nth-child(4){left:92px;top:118px}.nt-arv span:nth-child(5){left:136px;top:124px}.nt-arv span:nth-child(6){left:80px;top:28px}
.nt-arv em{position:absolute;left:50%;top:-8px;transform:translateX(-50%);font-size:38px;font-style:normal}
.nt-livro{background:#fff6e0;border:3px solid #d7a640;border-radius:14px;padding:12px;margin:8px 0;font-weight:800}.nt-livro b{display:block;font-size:34px;color:#9b1b2a;margin:6px 0}
.nt-grade button i.bx{position:absolute;right:2px;bottom:0;width:auto;height:auto;border:none;font-style:normal;font-size:22px}
`;

/* ---------- utilidades ---------- */
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
function texDe(T, w, h, f, cor = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (cor) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }
const repete = (t, a = 1, b = 1) => { t.wrapS = t.wrapT = 1000; t.repeat.set(a, b); return t; }; /* 1000 = RepeatWrapping */

/* caixa com UV em metros (a textura se repete a cada tw x th metros, sem esticar) */
function caixaUV(T, w, h, d, tw, th) { const g = new T.BoxGeometry(w, h, d), uv = g.attributes.uv, faces = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * faces[f][0] / tw, uv.getY(i) * faces[f][1] / th); } return g; }

export function abrirNatal(ctx) {
  const { T, tone = () => {}, onSair, usuario = 'eu' } = ctx;
  const rede = ctx.rede || null, INT = ctx.int || null, toque = matchMedia('(pointer:coarse)').matches;
  if (!document.getElementById('nt-css')) { const st = document.createElement('style'); st.id = 'nt-css'; st.textContent = CSS; document.head.append(st); }
  let NT_AC = null;
  const raiz = document.createElement('div'); raiz.className = 'nt'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Vila do Natal');
  raiz.innerHTML = `<canvas></canvas>
   <div class="nt-topo"><div class="nt-marca">🎄 Vila do Natal <small class="nt-est">⭐ 0/12</small> <small class="nt-colc" hidden></small></div><span class="nt-esp"></span>
    <button class="nt-bt" data-b="caderno" aria-label="Caderno de pistas">📓<em> Pistas</em></button><button class="nt-bt" data-b="cam" aria-label="Trocar câmera">📷</button><button class="nt-bt" data-b="som" aria-label="Ligar ou desligar o som">🔔</button><button class="nt-bt" data-b="ajuda" aria-label="Ajuda">❓</button><button class="nt-bt v" data-b="sair" aria-label="Voltar para a estação">🚂<em> Voltar</em></button></div>
   <div class="nt-obj" hidden><i>➤</i><span></span></div><div class="nt-placar" hidden></div><div class="nt-dica"></div><div class="nt-leg"></div><div class="nt-log"></div>
   <button class="nt-acao" hidden></button>
   <div class="nt-joy"><i></i></div><div class="nt-ctl"><button data-b="neve" aria-label="Jogar bola de neve">❄️</button><button data-b="pula" aria-label="Pular">⤴️</button></div>
   <canvas class="nt-fogos"></canvas><div class="nt-flash"></div>`;
  document.body.append(raiz);
  const $ = s => raiz.querySelector(s);
  const cv = raiz.querySelector('canvas');
  /* modo leve (celular e tablet): sem sombras, sem o brilho borrado, só 4 lâmpadas de verdade e coisas pequenas somem de longe.
     Dá para forçar com localStorage natal_qual = 'leve' ou 'bonito'. */
  const LEVE = (() => { try { const q = localStorage.getItem('natal_qual'); if (q) return q === 'leve'; } catch (e) {} return toque; })();
  const R = new T.WebGLRenderer({ canvas: cv, antialias: !LEVE, powerPreference: 'high-performance' });
  const prQ = globalThis.prAuto ? globalThis.prAuto(R, LEVE ? 1 : 1.75) : (R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)), () => {});
  R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.3;
  R.shadowMap.enabled = !LEVE; R.shadowMap.type = T.PCFSoftShadowMap;
  const cena = new T.Scene(); cena.fog = new T.FogExp2('#4a5f96', .0095);
  const cam = new T.PerspectiveCamera(62, 1, .1, 900);
  const tam = () => { const w = raiz.clientWidth, h = raiz.clientHeight; R.setSize(w, h, false); cam.aspect = w / Math.max(1, h); cam.updateProjectionMatrix(); fogosCv.width = w; fogosCv.height = h; };
  const fogosCv = $('.nt-fogos'); const ro = new ResizeObserver(tam); ro.observe(raiz);
  const ls = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const LSK = 'natal_' + usuario; const S = Object.assign({ etapa: 0, estrelas: [], renas: [], letras: [], lanternas: [] }, ls.get(LSK, {}));
  const salva = () => ls.set(LSK, S);
  const log = txt => { const el = document.createElement('div'); el.textContent = txt; const L = $('.nt-log'); L.append(el); while (L.children.length > 5) L.firstChild.remove(); setTimeout(() => el.remove(), 6200); };
  let dicaT = 0; const dica = (t, ms = 4200) => { const el = $('.nt-dica'); el.textContent = t; el.style.opacity = 1; clearTimeout(dicaT); dicaT = setTimeout(() => { el.style.opacity = 0; }, ms); };
  const legenda = t => { const el = $('.nt-leg'); el.innerHTML = t || ''; el.style.opacity = t ? 1 : 0; };
  const flash = (v, ms = 1200) => { const el = $('.nt-flash'); el.style.transition = `opacity ${ms}ms`; el.style.opacity = v; };
  const sino = (f, d = .5, v = .05) => { tone(f, d, 'sine', v); tone(f * 2.01, d * .6, 'sine', v * .35); };
  const musiquinha = notas => notas.forEach(([f, t, d], i) => setTimeout(() => sino(f, d || .35, .045), t));

  /* ---------- materiais e texturas ---------- */
  const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .8, ...o });
  const B = (c, o = {}) => new T.MeshBasicMaterial({ color: c, ...o });
  const add = (geo, mat, x = 0, y = 0, z = 0, pai = cena, sombra = true) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); if (sombra) { m.castShadow = true; m.receiveShadow = true; } pai.add(m); return m; };
  const r0 = rng(7);
  const ruidoNeve = (x, w, h, base, n = 9000) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = 200 + r0() * 55 | 0; x.fillStyle = `rgba(${v - 8},${v - 2},${v + 10},${.1 + r0() * .25})`; x.fillRect(r0() * w, r0() * h, 1 + r0() * 3, 1 + r0() * 3); } for (let i = 0; i < 260; i++) { x.fillStyle = 'rgba(255,255,255,.95)'; x.fillRect(r0() * w, r0() * h, 1.2, 1.2); } };
  const texNeve = repete(texDe(T, 512, 512, (x, w, h) => ruidoNeve(x, w, h, '#e9eef8')), 70, 70);
  const texRua = repete(texDe(T, 256, 512, (x, w, h) => { ruidoNeve(x, w, h, '#c9d2e2', 4000); x.fillStyle = 'rgba(90,100,125,.22)'; for (const cx of [.3, .7]) { x.fillRect(cx * w - 10, 0, 20, h); } for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(120,110,100,${.05 + r0() * .1})`; x.fillRect(r0() * w, r0() * h, 30 + r0() * 60, 8 + r0() * 18); } }), 1, 1);
  const texTijolo = (base, esc) => texDe(T, 256, 256, (x, w, h) => { x.fillStyle = esc; x.fillRect(0, 0, w, h); for (let l = 0; l < 16; l++) for (let c = 0; c < 8; c++) { const o = l % 2 ? 16 : 0, v = r0() * 30 - 15; const cor = new T.Color(base); cor.offsetHSL(0, 0, v / 300); x.fillStyle = '#' + cor.getHexString(); x.fillRect(c * 32 + o + 1, l * 16 + 1, 30, 14); } });
  /* fachada: tijolo + janelas acesas (com cortina e enfeite); a emissão só nas janelas */
  function fachada(base, esc, est) { const fz = (x, w, h, emis) => { if (!emis) { x.drawImage(texTijolo(base, esc).image, 0, 0, w, h); x.drawImage(texTijolo(base, esc).image, w / 2, 0, w / 2, h / 2); } else { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); }
      for (const jx of [.27, .73]) { const cx = jx * w, top = h * .22, ww = w * .2, hh = h * .5;
        if (!emis) { x.fillStyle = '#efe6d2'; x.fillRect(cx - ww / 2 - 7, top - 7, ww + 14, hh + 14); x.beginPath(); x.arc(cx, top, ww / 2 + 7, Math.PI, 0); x.fill(); x.fillStyle = '#d8c9a8'; x.fillRect(cx - ww / 2 - 12, top + hh + 4, ww + 24, 10); }
        const g = x.createLinearGradient(0, top - ww / 2, 0, top + hh); g.addColorStop(0, emis ? '#ffcf7a' : '#ffd890'); g.addColorStop(1, emis ? '#ff9a3a' : '#e88a3a'); x.fillStyle = g; x.fillRect(cx - ww / 2, top, ww, hh); x.beginPath(); x.arc(cx, top, ww / 2, Math.PI, 0); x.fill();
        if (!emis) { x.fillStyle = est === 1 ? '#7a1b22' : '#1f4a32'; x.fillRect(cx - ww / 2, top - 4, ww * .22, hh + 4); x.fillRect(cx + ww / 2 - ww * .22, top - 4, ww * .22, hh + 4); x.strokeStyle = '#3a2a1a'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, top - ww / 2); x.lineTo(cx, top + hh); x.moveTo(cx - ww / 2, top + hh * .45); x.lineTo(cx + ww / 2, top + hh * .45); x.stroke();
          x.fillStyle = '#2f6b3a'; x.beginPath(); x.arc(cx, top + hh + 2, 9, 0, 7); x.fill(); x.fillStyle = '#c4242f'; x.beginPath(); x.arc(cx, top + hh + 2, 3, 0, 7); x.fill(); }
        else { x.fillStyle = '#000'; x.fillRect(cx - ww / 2, top - 4, ww * .22, hh + 4); x.fillRect(cx + ww / 2 - ww * .22, top - 4, ww * .22, hh + 4); x.fillRect(cx - 2, top - ww / 2, 4, hh + ww / 2); x.fillRect(cx - ww / 2, top + hh * .45 - 2, ww, 4); } } };
    const map = texDe(T, 256, 256, (x, w, h) => fz(x, w, h, false)), em = texDe(T, 256, 256, (x, w, h) => fz(x, w, h, true));
    repete(map); repete(em); return new T.MeshStandardMaterial({ map, emissiveMap: em, emissive: '#ffffff', emissiveIntensity: 1.25, roughness: .85 }); }
  const fachadas = [fachada('#b8362c', '#6a1e18', 0), fachada('#2f7a46', '#1c4a2a', 1), fachada('#efe7d8', '#b8ae9c', 0), fachada('#c43a2e', '#6a2018', 1)];
  const telhado = M('#e9eff9', { roughness: .65 }), beiral = M('#2b2622'), pedra = M('#8d8f98', { roughness: .9 }), pedraEsc = M('#5d6170'), madeira = M('#6b4528'), dourado = M('#d7a640', { metalness: .75, roughness: .3 }), ferro = M('#1c1e24', { metalness: .6, roughness: .45 });
  const brilhoT = texDe(T, 64, 64, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }, false);
  const halo = (cor, s, x, y, z, pai = cena, op = .8) => { const sp = new T.Sprite(new T.SpriteMaterial({ map: brilhoT, color: cor, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false })); sp.scale.set(s, s, 1); sp.position.set(x, y, z); pai.add(sp); return sp; };
  const placa = (txt, w, h, cor = '#ffe9b0', fundo = '#3a0f14', pai = cena, fs = 64) => { const t = texDe(T, 1024, Math.round(1024 * h / w), (x, W, H) => { x.fillStyle = fundo; x.fillRect(0, 0, W, H); x.strokeStyle = '#e8c77a'; x.lineWidth = 14; x.strokeRect(10, 10, W - 20, H - 20); x.font = `900 ${fs * W / 512}px Georgia,"Times New Roman",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = cor; x.shadowBlur = 24; x.fillStyle = cor; x.fillText(txt, W / 2, H / 2 + 4); });
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: .9, roughness: .6 })); pai.add(m); return m; };
  const solidos = []; /* {x,z,w,d} caixas e {x,z,r} círculos */
  /* a magia: brilho das luzes, luzinhas, duendes e Papai Noel realistas */
  const MGP = { leve: LEVE, T, R, cena, cam, raiz, tone, solidos, placa: (txt, w, h, fundo) => placa(txt, w, h, '#ffe9b0', fundo, new T.Group()), rotuloNome: (a, b) => rotuloNome(a, b) }; const MG = criaMagia(MGP); let semDu = 0;

  /* ---------- céu, lua, luzes ---------- */
  const ceuT = texDe(T, 1024, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0c1a44'); g.addColorStop(.38, '#24448a'); g.addColorStop(.48, '#4a6aae'); g.addColorStop(.56, '#6a86c0'); g.addColorStop(1, '#6a86c0'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { const y = r0() * h * .48, a = .3 + r0() * .7; x.fillStyle = `rgba(255,255,255,${a * (1 - y / (h * .5))})`; const s = r0() < .06 ? 2 : 1; x.fillRect(r0() * w, y, s, s); } });
  const ceu = new T.Mesh(new T.SphereGeometry(600, 48, 24), new T.MeshBasicMaterial({ map: ceuT, side: T.BackSide, fog: false, depthWrite: false })); cena.add(ceu);
  const luaC = halo('#dfe8ff', 60, -180, 210, -420, cena, .9); luaC.material.fog = false; const luaD = new T.Mesh(new T.CircleGeometry(15, 40), new T.MeshBasicMaterial({ color: '#f4f6ff', fog: false })); luaD.position.set(-180, 210, -421); luaD.lookAt(0, 0, 0); cena.add(luaD);
  const hemi = new T.HemisphereLight('#c8d6ff', '#5a5470', 1.35); cena.add(hemi);
  const luar = new T.DirectionalLight('#dfe6ff', 1.7); luar.position.set(-30, 50, -40); luar.castShadow = true; luar.shadow.mapSize.set(2048, 2048);
  Object.assign(luar.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 140 }); luar.shadow.bias = -.0006; cena.add(luar); cena.add(luar.target);

  /* ---------- chão, ruas, morros e pinheiros ---------- */
  const chao = add(new T.PlaneGeometry(420, 420), M('#ffffff', { map: texNeve, roughness: .92 }), 0, 0, 0, cena, false); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true;
  const rua = (x, z, w, d, rot = 0) => { const t = texRua.clone(); t.needsUpdate = true; t.repeat.set(1, d / 6); const m = add(new T.PlaneGeometry(w, d), M('#ffffff', { map: t, roughness: .95 }), x, .02, z, cena, false); m.rotation.x = -Math.PI / 2; m.rotation.z = rot; m.receiveShadow = true; return m; };
  rua(0, 22, 9, 40); rua(0, -8, 9, 30); rua(14, 0, 9, 22, Math.PI / 2); rua(-14, 0, 9, 22, Math.PI / 2);
  { const p = add(new T.CircleGeometry(15, 48), M('#ffffff', { map: (() => { const t = texRua.clone(); t.needsUpdate = true; t.repeat.set(3, 3); return t; })(), roughness: .95 }), 0, .025, 0, cena, false); p.rotation.x = -Math.PI / 2; p.receiveShadow = true; }
  /* morros em volta (fecham a vila) */
  const morroM = M('#e4ebf7', { roughness: .95, flatShading: true }); const morros = new T.Group(); cena.add(morros);
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, oeste = Math.cos(a) < -.35 && Math.sin(a) < .55, r = 118 + r0() * 30 + (oeste ? 52 : 0), s = 22 + r0() * 26, baixo = Math.sin(a) > .25 && Math.cos(a) > -.3 ? .38 : 1; let rr2 = r; if (Math.sin(a) > .2) rr2 = Math.max(r, (80 + s * 1.6) / Math.sin(a)); { const mx = -58, mz = -86; for (let k = 0; k < 40 && Math.hypot(Math.cos(a) * rr2 - mx, Math.sin(a) * rr2 - mz) < s * 1.6 + 34; k++) rr2 += 4; } const m = add(new T.IcosahedronGeometry(1, 2), morroM, Math.cos(a) * rr2, -s * .25, Math.sin(a) * rr2, cena, false); m.scale.set(s * 1.6, s * (.5 + r0() * .5) * baixo, s * 1.3); m.rotation.y = r0() * 6; morros.attach(m); }
  /* pinheiros nevados (instanciados) */
  const pinGeo = new T.ConeGeometry(1, 2.6, 9), neveGeo = new T.ConeGeometry(.62, 1.1, 9), troncoGeo = new T.CylinderGeometry(.14, .2, .8, 6);
  const pinM = M('#1b3b2c', { roughness: .9 }), neveM = M('#eef3fb', { roughness: .8 }), troncoM = M('#4a3020');
  const pinheiros = []; { const rr = rng(21); for (let i = 0; i < 340; i++) { const a = rr() * Math.PI * 2, r = 62 + rr() * 62, x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 34 && Math.abs(x) < 120 && z < 60) continue; if (Math.hypot(x - 57, z + 14) < 16) continue; if (x < -44 && z > -106 && z < 44) continue; pinheiros.push([x, z, .9 + rr() * 1.6, rr() * 6]); }
    for (const [x, z] of [[-30, 32], [-36, 26], [24, 34], [34, 30], [44, -30], [12, -40], [-14, -42], [50, 6]]) pinheiros.push([x, z, 1.2 + rr() * .6, rr() * 6]); }
  const nP = pinheiros.length, iPin = new T.InstancedMesh(pinGeo, pinM, nP * 3), iNev = new T.InstancedMesh(neveGeo, neveM, nP * 3), iTr = new T.InstancedMesh(troncoGeo, troncoM, nP);
  { const o = new T.Object3D(); pinheiros.forEach(([x, z, s, ry], i) => { o.rotation.set(0, ry, 0); o.position.set(x, .4 * s, z); o.scale.setScalar(s); o.updateMatrix(); iTr.setMatrixAt(i, o.matrix);
      for (let k = 0; k < 3; k++) { const kk = 1 - k * .24; o.position.set(x, s * (1.5 + k * 1.15), z); o.scale.set(s * kk * 1.25, s * kk, s * kk * 1.25); o.updateMatrix(); iPin.setMatrixAt(i * 3 + k, o.matrix); o.position.y += s * .78 * kk; o.scale.set(s * kk * 1.05, s * kk * .85, s * kk * 1.05); o.updateMatrix(); iNev.setMatrixAt(i * 3 + k, o.matrix); } });
    for (const m of [iPin, iNev, iTr]) { m.castShadow = true; m.receiveShadow = true; cena.add(m); }
    pinheiros.filter(([x, z]) => Math.hypot(x, z) < 82 || Math.abs(x) < 50 && z > 30).slice(0, 60).forEach(([x, z, s]) => MG.pinheiro(x, z, s)); }

  /* ---------- prédios ---------- */
  function predio(x, z, w, d, h, est = 0, giro = 0) { const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = giro; cena.add(g);
    const corpo = add(caixaUV(T, w, h, d, 4, 3.3), fachadas[est % fachadas.length], 0, h / 2, 0, g); corpo.material = [fachadas[est % 4], fachadas[est % 4], pedraEsc, pedraEsc, fachadas[est % 4], fachadas[est % 4]];
    add(new T.BoxGeometry(w + .5, .3, d + .5), beiral, 0, h + .15, 0, g); add(new T.BoxGeometry(w + .2, .5, d + .2), pedra, 0, .25, 0, g);
    const rh = Math.min(w, d) * .42, sh = new T.Shape(); sh.moveTo(-d / 2 - .4, 0); sh.lineTo(d / 2 + .4, 0); sh.lineTo(0, rh); sh.closePath();
    const tg = new T.ExtrudeGeometry(sh, { depth: w + .6, bevelEnabled: false }); tg.translate(0, 0, -(w + .6) / 2); tg.rotateY(Math.PI / 2); add(tg, telhado, 0, h + .3, 0, g);
    const ch = add(new T.BoxGeometry(.8, 1.8, .8), texTijoloM, w * .28, h + rh * .7, d * .1, g); add(new T.BoxGeometry(.95, .18, .95), telhado, w * .28, h + rh * .7 + .95, d * .1, g);
    g.userData.chamine = new T.Vector3(x + Math.cos(giro) * w * .28 + Math.sin(giro) * d * .1, h + rh * .7 + 1.1, z - Math.sin(giro) * w * .28 + Math.cos(giro) * d * .1);
    /* porta e lampião na frente (lado +z) */
    add(new T.BoxGeometry(1.3, 2.2, .12), M('#3a1a12'), 0, 1.1, d / 2 + .06, g); add(new T.BoxGeometry(1.6, .25, .2), beiral, 0, 2.3, d / 2 + .1, g);
    const guirl = add(new T.TorusGeometry(.32, .09, 8, 18), M('#1f5a32'), 0, 1.5, d / 2 + .16, g); add(new T.SphereGeometry(.07, 8, 6), M('#c4242f'), 0, 1.2, d / 2 + .2, g);
    halo('#ffb860', 1.6, .95, 2.1, d / 2 + .3, g, .7);
    const giroA = Math.abs(Math.sin(giro)) > .5; solidos.push({ x, z, w: giroA ? d + .4 : w + .4, d: giroA ? w + .4 : d + .4 }); MG.casa(g, w, d, h); return g; }
  const texTijoloM = M('#ffffff', { map: repete(texTijolo('#7a3a2c', '#4a2a22'), 1, 1) });
  const chamines = [];
  /* praça: anel de casas em volta */
  const casas = [[-20, -14, 10, 8, 9, 0, 0], [-31, -15, 9, 8, 7, 1, 0], [20, -14, 10, 8, 10, 2, 0], [-20, 13, 9, 8, 8, 3, Math.PI], [20, 13, 9, 8, 9, 1, Math.PI], [-31, 13, 9, 7, 7, 2, Math.PI],
    [31, 13, 8, 7, 8, 0, Math.PI], [-11, -26, 8, 8, 9, 3, 0], [11, -26, 8, 8, 8, 2, 0], [-12, 31, 8, 8, 7, 1, Math.PI], [12, 31, 7, 7, 8, 0, Math.PI]];
  const casasG = casas.map(c => { const g = predio(...c); chamines.push(g.userData.chamine); return g; });

  /* ---------- a árvore gigante da praça ---------- */
  const arvore = new T.Group(); cena.add(arvore);
  const agulhas = texDe(T, 256, 256, (x, w, h) => { x.fillStyle = '#16341f'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 30 + r0() * 50 | 0; x.strokeStyle = `rgb(${v * .4 | 0},${v + 20},${v * .55 | 0})`; x.lineWidth = 1.5; const px = r0() * w, py = r0() * h; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r0() - .5) * 10, py + 6 + r0() * 8); x.stroke(); } });
  repete(agulhas, 3, 2);
  const arvM = M('#ffffff', { map: agulhas, roughness: .9 }); add(new T.CylinderGeometry(.6, .9, 3, 10), M('#3c2616'), 0, 1.5, 0, arvore);
  const NIV = 7; for (let k = 0; k < NIV; k++) { const f = k / NIV, r = 6.2 * (1 - f * .82), hh = 4.2 - f * 1.4, y = 2.4 + k * 2.05; add(new T.ConeGeometry(r, hh, 22, 1, true), arvM, 0, y + hh / 2, 0, arvore); const nv = add(new T.ConeGeometry(r * .97, hh * .35, 22, 1, true), M('#eef3fb', { transparent: true, opacity: .55 }), 0, y + hh * .9, 0, arvore, false); }
  /* luzinhas piscando */
  const NB = 520, bulbos = new T.InstancedMesh(new T.SphereGeometry(.09, 8, 6), B('#ffffff', { toneMapped: false }), NB), corB = ['#ffcf5a', '#ffb347', '#ff6a3a', '#ffd9a0', '#ffc060', '#fff3cf'], baseB = [];
  { const o = new T.Object3D(), c = new T.Color(); for (let i = 0; i < NB; i++) { const f = Math.pow(r0(), .8), y = 2.6 + f * 14, r = 6.0 * (1 - (y - 2.4) / 16.5) * (.86 + .1 * ((y * 2) % 1)) + .1, a = r0() * Math.PI * 2; o.position.set(Math.cos(a) * r, y, Math.sin(a) * r); o.updateMatrix(); bulbos.setMatrixAt(i, o.matrix); c.set(corB[i % corB.length]); baseB.push(c.clone()); bulbos.setColorAt(i, c); } arvore.add(bulbos); }
  /* festão dourado em espiral e estrela */
  { const pts = []; for (let i = 0; i <= 260; i++) { const k = i / 260, y = 2.8 + k * 13.5, r = 5.3 * (1 - (y - 2.4) / 16.5) * (.86 + .1 * ((y * 2) % 1)) + .15, a = k * Math.PI * 2 * 6.5; pts.push(new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)); } add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 400, .07, 6), M('#e8c060', { metalness: .8, roughness: .25, emissive: '#6a4a10', emissiveIntensity: .5 }), 0, 0, 0, arvore, false); }
  const est = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .45 : 1.05, a = i / 10 * Math.PI * 2 + Math.PI / 2; i ? est.lineTo(Math.cos(a) * r, Math.sin(a) * r) : est.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const estrela = add(new T.ExtrudeGeometry(est, { depth: .25, bevelEnabled: true, bevelSize: .06, bevelThickness: .06 }), M('#ffd84a', { emissive: '#ffc020', emissiveIntensity: 1.4, metalness: .6, roughness: .3 }), 0, 17.9, 0, arvore, false);
  halo('#ffd76a', 6, 0, 18, 0, arvore, .85); MG.arvoreLuzes(arvore);
  const luzArv = new T.PointLight('#ffb35a', 60, 30, 1.6); luzArv.position.set(0, 7, 0); arvore.add(luzArv);
  /* presentes embaixo */
  { const cs = ['#a3162a', '#1f5a32', '#d8b04a', '#2a4a8a', '#f2efe6']; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + r0() * .2, r = 3.6 + r0() * 1.6, s = .5 + r0() * .5; const p = add(new T.BoxGeometry(s, s * .8, s), M(cs[i % 5], { roughness: .5 }), Math.cos(a) * r, s * .4, Math.sin(a) * r, arvore); p.rotation.y = r0() * 3;
      add(new T.BoxGeometry(s + .02, s * .8 + .02, .1), M('#f2d27a', { metalness: .5, roughness: .4 }), 0, 0, 0, p, false); add(new T.BoxGeometry(.1, s * .8 + .02, s + .02), M('#f2d27a', { metalness: .5, roughness: .4 }), 0, 0, 0, p, false); } }
  solidos.push({ x: 0, z: 0, r: 5.2 });

  /* ---------- postes de luz ---------- */
  const postes = [[-5.5, 8], [5.5, 8], [-5.5, 22], [5.5, 22], [-5.5, 36], [5.5, 36], [-5.5, -10], [5.5, -10], [-5.5, -20], [5.5, -20], [10, -5.5], [20, -5.5], [10, 5.5], [20, 5.5], [-10, -5.5], [-20, -5.5], [-10, 5.5], [-20, 5.5]];
  for (const [x, z] of postes) { add(new T.CylinderGeometry(.08, .13, 4.2, 8), ferro, x, 2.1, z); add(new T.BoxGeometry(.42, .55, .42), ferro, x, 4.45, z); add(new T.BoxGeometry(.32, .42, .32), B('#ffd9a0', { toneMapped: false }), x, 4.45, z, cena, false); add(new T.ConeGeometry(.36, .3, 4), ferro, x, 4.9, z).rotation.y = Math.PI / 4; halo('#ffbf6a', 2.4, x, 4.45, z, cena, .75); solidos.push({ x, z, r: .3 }); MG.poste(x, z); }
  for (const [x, z] of postes) { if (x === 5.5) MG.varal(new T.Vector3(-5.5, 4.6, z), new T.Vector3(5.5, 4.6, z), 1.1); if (z === 5.5) MG.varal(new T.Vector3(x, 4.6, -5.5), new T.Vector3(x, 4.6, 5.5), 1.1); }
  for (const [a, b] of [[[5.5, 8], [5.5, 22]], [[5.5, 22], [5.5, 36]], [[-5.5, 8], [-5.5, 22]], [[-5.5, 22], [-5.5, 36]], [[5.5, -10], [5.5, -20]], [[-5.5, -10], [-5.5, -20]], [[10, 5.5], [20, 5.5]], [[10, -5.5], [20, -5.5]], [[-10, 5.5], [-20, 5.5]], [[-10, -5.5], [-20, -5.5]], [[5.5, 8], [10, 5.5]], [[-5.5, 8], [-10, 5.5]], [[5.5, -10], [10, -5.5]], [[-5.5, -10], [-10, -5.5]]]) MG.varal(new T.Vector3(a[0], 4.6, a[1]), new T.Vector3(b[0], 4.6, b[1]), .9);

  /* ---------- estação e trem a vapor ---------- */
  const ZT = 50; /* trilhos ao longo de x */
  const trilhos = new T.Group(); cena.add(trilhos);
  for (const dz of [-.72, .72]) add(new T.BoxGeometry(400, .12, .1), ferro, 0, .1, ZT + dz, trilhos);
  { const dorm = new T.InstancedMesh(new T.BoxGeometry(.3, .1, 2.2), madeira, 260), o = new T.Object3D(); for (let i = 0; i < 260; i++) { o.position.set(-200 + i * 1.55, .05, ZT); o.updateMatrix(); dorm.setMatrixAt(i, o.matrix); } dorm.receiveShadow = true; trilhos.add(dorm); }
  /* plataforma e prédio da estação */
  add(new T.BoxGeometry(44, .12, 5), pedra, 0, .06, ZT - 3.6); add(new T.BoxGeometry(44, .03, .3), M('#e8c77a'), 0, .13, ZT - 1.25);
  const estacao = predio(-17, ZT - 9.5, 16, 7, 7, 1, Math.PI); chamines.push(estacao.userData.chamine);
  { const p = placa('ESTAÇÃO', 6, 1.2, '#ffe9b0', '#2a0c10', estacao); p.position.set(0, 5.6, 3.62); }
  const relogio = texDe(T, 256, 256, (x, w) => { x.fillStyle = '#f7f0dc'; x.beginPath(); x.arc(w / 2, w / 2, w / 2 - 6, 0, 7); x.fill(); x.strokeStyle = '#2a1a10'; x.lineWidth = 8; x.stroke(); x.fillStyle = '#2a1a10'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.fillRect(w / 2 + Math.cos(a) * 100 - 4, w / 2 + Math.sin(a) * 100 - 4, 8, 8); } x.lineWidth = 9; x.beginPath(); x.moveTo(w / 2, w / 2); x.lineTo(w / 2, 40); x.moveTo(w / 2, w / 2); x.lineTo(w / 2 + 55, w / 2 + 20); x.stroke(); });
  { const r = add(new T.CircleGeometry(.9, 32), new T.MeshStandardMaterial({ map: relogio, emissiveMap: relogio, emissive: '#fff', emissiveIntensity: .7 }), 0, 9.3, 3.55, estacao, false); add(new T.BoxGeometry(2.4, 2.4, .5), pedra, 0, 9.3, 3.2, estacao); }
  /* toldo da plataforma */
  for (let i = -3; i <= 3; i++) add(new T.CylinderGeometry(.1, .1, 3.6, 8), ferro, i * 6, 2.3, ZT - 2.2);
  add(new T.BoxGeometry(40, .2, 4.6), M('#3a1a14'), 0, 4.2, ZT - 3.4); add(new T.BoxGeometry(40, .25, 4.8), telhado, 0, 4.4, ZT - 3.4);
  solidos.push({ x: 0, z: ZT + .5, w: 400, d: 2.6 });
  const tetos = [{ x: 0, z: ZT - 3.4, w: 40.4, d: 5.4 }];
  /* trem */
  const trem = new T.Group(); cena.add(trem); trem.position.set(0, 0, ZT);
  const corTrem = M('#1a1d24', { metalness: .55, roughness: .38 }), corVag = M('#20352a', { metalness: .3, roughness: .45 }), friso = M('#c9a24a', { metalness: .8, roughness: .3 }), roda = M('#7a1418', { metalness: .4, roughness: .5 });
  const loco = new T.Group(); trem.add(loco); loco.position.x = 13;
  { const caldeira = add(new T.CylinderGeometry(1.15, 1.15, 7.2, 28), corTrem, 1.2, 2.25, 0, loco); caldeira.rotation.z = Math.PI / 2;
    for (const x of [-1.6, .6, 2.8]) { const a = add(new T.TorusGeometry(1.17, .05, 6, 28), friso, x, 2.25, 0, loco, false); a.rotation.y = Math.PI / 2; }
    add(new T.CylinderGeometry(1.2, 1.2, .3, 28), friso, 4.85, 2.25, 0, loco).rotation.z = Math.PI / 2;
    add(new T.CylinderGeometry(.42, .32, 1.6, 16), corTrem, 3.8, 4.0, 0, loco); add(new T.CylinderGeometry(.55, .42, .4, 16), corTrem, 3.8, 4.9, 0, loco);
    add(new T.SphereGeometry(.5, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), friso, 1.5, 3.35, 0, loco); add(new T.SphereGeometry(.42, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), friso, -.3, 3.35, 0, loco);
    add(new T.BoxGeometry(3, 3.4, 2.7), corTrem, -3.6, 2.8, 0, loco); add(new T.BoxGeometry(3.4, .25, 3), friso, -3.6, 4.6, 0, loco);
    for (const s of [-1, 1]) add(new T.PlaneGeometry(1.1, 1), B('#ffcf7a', { toneMapped: false }), -3.4, 3.4, s * 1.36, loco, false).rotation.y = s > 0 ? 0 : Math.PI;
    add(new T.BoxGeometry(9.5, .5, 2.4), corTrem, .3, .95, 0, loco);
    const farol = add(new T.CylinderGeometry(.42, .42, .6, 18), friso, 5.35, 3.5, 0, loco); farol.rotation.z = Math.PI / 2; add(new T.CircleGeometry(.36, 20), B('#fff8d8', { toneMapped: false }), 5.66, 3.5, 0, loco, false).rotation.y = Math.PI / 2;
    halo('#fff2c0', 5, 5.9, 3.5, 0, loco, .9);
    const limpa = new T.Shape(); limpa.moveTo(0, 0); limpa.lineTo(1.4, 0); limpa.lineTo(0, 1.1); limpa.closePath(); const lg = new T.ExtrudeGeometry(limpa, { depth: 2.2, bevelEnabled: false }); lg.translate(0, 0, -1.1); add(lg, M('#7a1418', { metalness: .4 }), 5.1, .15, 0, loco);
    for (const x of [-2.6, -.6, 1.4]) for (const s of [-1, 1]) { const w = add(new T.CylinderGeometry(.85, .85, .2, 22), roda, x, .85, s * 1.15, loco); w.rotation.x = Math.PI / 2; }
    for (const x of [3.5, 4.4]) for (const s of [-1, 1]) { const w = add(new T.CylinderGeometry(.45, .45, .18, 16), roda, x, .5, s * 1.15, loco); w.rotation.x = Math.PI / 2; }
    for (const s of [-1, 1]) add(new T.BoxGeometry(4.2, .12, .12), friso, -.6, .85, s * 1.27, loco); }
  const vagoes = []; for (let i = 0; i < 4; i++) { const v = new T.Group(); v.position.x = 3 - i * 11; trem.add(v); vagoes.push(v);
    add(new T.BoxGeometry(10, 3, 2.8), i === 0 ? corTrem : corVag, 0, 2.2, 0, v); add(new T.CylinderGeometry(1.55, 1.55, 10, 20, 1, false, 0, Math.PI), M('#2a2a30', { roughness: .5 }), 0, 3.7, 0, v).rotation.set(0, 0, Math.PI / 2);
    const nevT = add(new T.CylinderGeometry(1.6, 1.6, 9.8, 20, 1, false, Math.PI * .1, Math.PI * .8), telhado, 0, 3.78, 0, v); nevT.rotation.set(0, 0, Math.PI / 2);
    if (i > 0) for (const s of [-1, 1]) { add(new T.PlaneGeometry(8.6, 1.05), B('#d89a48', { toneMapped: false }), 0, 2.75, s * 1.41, v, false).rotation.y = s > 0 ? 0 : Math.PI; for (let k = 0; k < 7; k++) add(new T.BoxGeometry(.12, 1.1, .04), corVag, -3.6 + k * 1.2, 2.75, s * 1.43, v, false); }
    add(new T.BoxGeometry(10.05, .12, 2.85), friso, 0, 1.55, 0, v, false); add(new T.BoxGeometry(10.05, .12, 2.85), friso, 0, 3.25, 0, v, false);
    for (const x of [-3.6, 3.6]) for (const s of [-1, 1]) { const w = add(new T.CylinderGeometry(.45, .45, .2, 16), roda, x, .55, s * 1.15, v); w.rotation.x = Math.PI / 2; } }
  
  /* fumaça/vapor */
  const fumT = texDe(T, 128, 128, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(235,238,245,.9)'); g.addColorStop(.6, 'rgba(210,215,228,.35)'); g.addColorStop(1, 'rgba(200,205,220,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }, false);
  const fumacas = []; const fumaca = (x, y, z, s = 1.2, vx = 0, vy = 1.2, vida = 4) => { let f = fumacas.find(q => q.v <= 0); if (!f) { if (fumacas.length > 140) return; const sp = new T.Sprite(new T.SpriteMaterial({ map: fumT, transparent: true, depthWrite: false, opacity: 0 })); cena.add(sp); f = { sp }; fumacas.push(f); }
    Object.assign(f, { v: vida, vida, vx, vy, s }); f.sp.position.set(x, y, z); f.sp.visible = true; };

  /* ---------- fábrica de brinquedos ---------- */
  const FAB = { x: 30, z: -30 };
  const fab = predio(FAB.x, FAB.z, 20, 12, 11, 0, 0); chamines.push(fab.userData.chamine);
  for (const dx of [-6, 0, 6]) { add(new T.CylinderGeometry(.7, .85, 6, 14), texTijoloM, dx, 14, -2, fab); chamines.push(new T.Vector3(FAB.x + dx, 17.3, FAB.z - 2)); }
  { const p = placa('FÁBRICA DE BRINQUEDOS', 11, 1.5, '#ffe9b0', '#3a0f14', fab, 52); p.position.set(0, 8.4, 6.12); add(new T.BoxGeometry(4, 4, .3), M('#4a1a10'), 0, 2, 6.05, fab); halo('#ffb860', 6, 0, 2.2, 6.4, fab, .55); const lz = new T.PointLight('#ffb05a', 18, 14, 1.8); lz.position.set(0, 3, 8); fab.add(lz); }
  /* ---------- torre do sino ---------- */
  const TOR = { x: -32, z: -30 };
  const torre = new T.Group(); torre.position.set(TOR.x, 0, TOR.z); cena.add(torre);
  add(caixaUV(T, 6, 16, 6, 2, 2), M('#ffffff', { map: repete(texTijolo('#7d7a80', '#4e4c55'), 1, 1), roughness: .9 }), 0, 8, 0, torre);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(new T.BoxGeometry(1, 5, 1), pedra, sx * 2.5, 18.5, sz * 2.5, torre);
  add(new T.BoxGeometry(6.6, .5, 6.6), pedra, 0, 16.2, 0, torre); add(new T.BoxGeometry(6.6, .5, 6.6), pedra, 0, 21.2, 0, torre);
  add(new T.ConeGeometry(4.9, 7, 4), telhado, 0, 25, 0, torre).rotation.y = Math.PI / 4; add(new T.ConeGeometry(.3, 1.6, 8), dourado, 0, 29.2, 0, torre);
  const sinosT = []; const corSino = ['#ff5a5a', '#ffd23a', '#4ad07a', '#4aa8ff'];
  [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]].forEach(([x, z], i) => { const s = new T.Group(); s.position.set(x, 19.8, z); torre.add(s); add(new T.CylinderGeometry(.35, .85, 1.3, 20, 1, true), M('#d9a43c', { metalness: .85, roughness: .25, side: T.DoubleSide, emissive: corSino[i], emissiveIntensity: .05 }), 0, -.65, 0, s); sinosT.push(s); });
  { const r = add(new T.CircleGeometry(1.5, 32), new T.MeshStandardMaterial({ map: relogio, emissiveMap: relogio, emissive: '#fff', emissiveIntensity: .8 }), 0, 13, 3.03, torre, false); halo('#fff0c8', 5, 0, 13, 3.2, torre, .35); }
  add(new T.BoxGeometry(1.6, 2.6, .2), M('#3a1a10'), 0, 1.3, 3.05, torre); solidos.push({ x: TOR.x, z: TOR.z, w: 6.4, d: 6.4 });
  { const W3 = (x, y, z) => new T.Vector3(TOR.x + x, y, TOR.z + z), Q = MG.QUENTE; for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { MG.linha(W3(sx * 3.08, .3, sz * 3.08), W3(sx * 3.08, 15.9, sz * 3.08), .3); MG.linha(W3(sx * 3.05, 16.1, sz * 3.05), W3(sx * 3.05, 21.3, sz * 3.05), .3); MG.linha(W3(sx * 3.5, 21.55, sz * 3.5), W3(0, 28.4, 0), .3, MG.QUENTE, 2.8); }
    for (const y of [16.5, 21.5]) for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) MG.linha(W3(a[0] * 3.35, y, a[1] * 3.35), W3(b[0] * 3.35, y, b[1] * 3.35), .28, ['#ff3a2a', '#ffcf7a', '#3aff6a', '#ffcf7a']); }
  /* ---------- estábulo das renas ---------- */
  const EST = { x: -40, z: 22 };
  const estab = new T.Group(); estab.position.set(EST.x, 0, EST.z); estab.rotation.y = Math.PI / 2; cena.add(estab);
  const tabua = repete(texDe(T, 256, 256, (x, w, h) => { x.fillStyle = '#7a1e1a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? 'rgba(0,0,0,.12)' : 'rgba(255,255,255,.04)'; x.fillRect(i * 16, 0, 2, h); } for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(0,0,0,${r0() * .12})`; x.fillRect(r0() * w, r0() * h, 1, 6 + r0() * 14); } }), 4, 1);
  add(new T.BoxGeometry(22, 5, .3), M('#ffffff', { map: tabua }), 0, 2.5, -5, estab); for (const s of [-1, 1]) add(new T.BoxGeometry(.3, 5, 10), M('#ffffff', { map: tabua }), s * 11, 2.5, 0, estab);
  { const sh = new T.Shape(); sh.moveTo(-6.2, 0); sh.lineTo(6.2, 0); sh.lineTo(0, 3.4); sh.closePath(); const g = new T.ExtrudeGeometry(sh, { depth: 23, bevelEnabled: false }); g.translate(0, 0, -11.5); g.rotateY(Math.PI / 2); add(g, telhado, 0, 5, -.5, estab); }
  for (let i = 0; i <= 8; i++) add(new T.BoxGeometry(.18, 1.4, 3), M('#e8dcc4'), -10.6 + i * 2.65, .7, -3.4, estab);
  add(new T.BoxGeometry(22, .15, .15), M('#e8dcc4'), 0, 1.4, -1.9, estab);
  for (let i = 0; i < 8; i++) { const pl = placa(['Corredora', 'Dançarina', 'Empinadora', 'Raposa', 'Cometa', 'Cupido', 'Trovão', 'Relâmpago'][i], 2.2, .45, '#ffe9b0', '#2a1a10', estab, 70); pl.position.set(-9.3 + i * 2.65, 2.3, -4.8); }
  halo('#ffb860', 10, 0, 4, 0, estab, .25); { const lz = new T.PointLight('#ffb05a', 14, 16, 1.8); lz.position.set(0, 4, 1); estab.add(lz); }
  { const pl = placa('ESTÁBULO', 4.5, 1, '#ffe9b0', '#2a1a10', estab); pl.position.set(0, 6.3, -4.6); }
  solidos.push({ x: EST.x + 5, z: EST.z, w: 1, d: 23 }, { x: EST.x, z: EST.z - 11, w: 10.5, d: 1 }, { x: EST.x, z: EST.z + 11, w: 10.5, d: 1 });
  /* ---------- lago congelado ---------- */
  const LAGO = { x: 40, z: 14, r: 13 };
  { const gelo = add(new T.CircleGeometry(LAGO.r, 64), new T.MeshStandardMaterial({ color: '#a9d6f2', roughness: .08, metalness: .35, envMapIntensity: 1 }), LAGO.x, .04, LAGO.z, cena, false); gelo.rotation.x = -Math.PI / 2; gelo.receiveShadow = true; LAGO.malha = gelo;
    const riscos = texDe(T, 512, 512, (x, w) => { x.clearRect(0, 0, w, w); x.strokeStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 70; i++) { x.lineWidth = .5 + r0() * 1.5; x.beginPath(); const a = r0() * 6.28, rr = 60 + r0() * 180; x.arc(w / 2, w / 2, rr, a, a + .4 + r0() * 1.2); x.stroke(); } }, false);
    const rs = add(new T.CircleGeometry(LAGO.r, 64), new T.MeshBasicMaterial({ map: riscos, transparent: true, depthWrite: false }), LAGO.x, .05, LAGO.z, cena, false); rs.rotation.x = -Math.PI / 2;
    const borda = add(new T.TorusGeometry(LAGO.r + .3, .45, 8, 64), M('#eef3fb'), LAGO.x, 0, LAGO.z, cena, false); borda.rotation.x = Math.PI / 2; }
  /* ---------- fortaleza de gelo do Ranzinza (ao norte) ---------- */
  const FORT = { x: 0, z: -66 };
  const geloM = new T.MeshPhysicalMaterial({ color: '#9fdcff', roughness: .12, metalness: .05, transmission: .25, thickness: 2, transparent: true, opacity: .92, emissive: '#2a6aa0', emissiveIntensity: .35 });
  const fort = new T.Group(); fort.position.set(FORT.x, 0, FORT.z); cena.add(fort);
  { const rr = rng(33); for (let i = 0; i < 34; i++) { const a = Math.PI * .62 + i / 33 * Math.PI * 1.76, r = 15 + rr() * 2, h = 4 + rr() * 9; const c = add(new T.ConeGeometry(1.6 + rr() * 1.8, h, 6), geloM, Math.cos(a) * r, h / 2, Math.sin(a) * r, fort); c.rotation.set((rr() - .5) * .3, rr() * 3, (rr() - .5) * .3); }
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; if (Math.abs(Math.sin(a) - 1) < .06 && Math.cos(a) > -.2 && Math.cos(a) < .2) continue; } }
  for (const s of [-1, 1]) { const p = add(new T.ConeGeometry(2.4, 15, 6), geloM, s * 3.6, 7.5, 15, fort); }
  const portaGelo = add(new T.BoxGeometry(5.4, 7, 1.2), new T.MeshPhysicalMaterial({ color: '#c8ecff', roughness: .2, transmission: .15, thickness: 1, emissive: '#3a8ac0', emissiveIntensity: .45 }), 0, 3.5, 15, fort);
  { const p = placa('A M I G O ?', 3.6, .8, '#bff0ff', '#0d2a44', fort, 70); p.position.set(0, 7.6, 15.7); }
  const muros = []; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, x = Math.cos(a) * 15.5, z = Math.sin(a) * 15.5; if (z > 12 && Math.abs(x) < 3.2) continue; muros.push({ x: FORT.x + x, z: FORT.z + z, r: 2.2 }); }
  solidos.push(...muros); const SOL_PORTA = { x: FORT.x, z: FORT.z + 15, w: 5.4, d: 1.6 }; solidos.push(SOL_PORTA);
  /* trono, gaiola de gelo, lanternas */
  add(new T.BoxGeometry(3, 1.2, 2), geloM, -6, .6, -6, fort); add(new T.BoxGeometry(3, 4, .6), geloM, -6, 2.6, -7, fort);
  const gaiola = new T.Group(); gaiola.position.set(4, 0, -4); fort.add(gaiola); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(new T.CylinderGeometry(.12, .12, 3.6, 6), geloM, Math.cos(a) * 1.6, 1.8, Math.sin(a) * 1.6, gaiola); }
  add(new T.CylinderGeometry(1.8, 1.8, .3, 20), geloM, 0, 3.6, 0, gaiola); add(new T.CylinderGeometry(1.8, 1.8, .3, 20), geloM, 0, .15, 0, gaiola);
  const LANT = [[-9, 4], [0, 8], [9, 4]].map(([x, z], i) => { const g = new T.Group(); g.position.set(x, 0, z); fort.add(g); add(new T.CylinderGeometry(.3, .4, 1.4, 8), pedraEsc, 0, .7, 0, g); add(new T.BoxGeometry(.6, .7, .6), ferro, 0, 1.75, 0, g);
    const vid = add(new T.BoxGeometry(.48, .58, .48), B('#334455', { toneMapped: false }), 0, 1.75, 0, g, false); const h = halo('#ffb04a', 3, 0, 1.75, 0, g, 0); return { g, vid, h, x: FORT.x + x, z: FORT.z + z, i }; });
  solidos.push({ x: FORT.x + 4, z: FORT.z - 4, r: 2 }, { x: FORT.x - 6, z: FORT.z - 6.5, w: 3.2, d: 2.4 });

  /* ---------- personagens (originais) ---------- */
  function rosto(g, y, z, pele = '#f2c7a0', esc = .14) { add(new T.SphereGeometry(.36, 20, 16), M(pele, { roughness: .6 }), 0, y, 0, g); for (const s of [-1, 1]) { add(new T.SphereGeometry(.07, 10, 8), M('#ffffff', { roughness: .2 }), s * .13, y + .05, z, g); add(new T.SphereGeometry(.04, 8, 6), M('#1a1410'), s * .13, y + .05, z + .045, g); } add(new T.SphereGeometry(.06, 8, 6), M('#e89a80'), 0, y - .04, z + .03, g); }
  /* Papai Noel e duendes realistas (natal_magia.js) */
  function criaNoel() { return MG.criaNoel(); }
  function criaDuende(cor = '#2f7a3a') { return MG.criaDuende(cor, ++semDu); }
  /* Ranzinza: bola de pelo azul-lilás, olhos enormes, sobrancelhas bravas, chifrinhos de gelo e cachecol */
  function criaRanzinza() { const g = new T.Group(); const pelo = M('#c3cdf6', { roughness: 1, emissive: '#3a4a90', emissiveIntensity: .25 }), peloEsc = M('#9fb0ea', { roughness: 1, emissive: '#2a3a80', emissiveIntensity: .2 });
    const corpoG = new T.IcosahedronGeometry(.95, 5), p = corpoG.attributes.position, v = new T.Vector3(), rr = rng(9); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + (Math.sin(v.x * 17) * Math.sin(v.y * 19) * Math.sin(v.z * 15)) * .07 + rr() * .05; v.multiplyScalar(k); p.setXYZ(i, v.x, v.y, v.z); } corpoG.computeVertexNormals();
    const corpo = add(corpoG, pelo, 0, 1.05, 0, g); corpo.scale.set(1, 1.12, .95);
    for (let i = 0; i < 60; i++) { const a = rr() * Math.PI * 2, b = rr() * Math.PI * .9 - Math.PI * .45, r = .9; if (Math.cos(a) > .55 && Math.abs(b) < .5 && Math.sin(a) > -.2) continue; add(new T.SphereGeometry(.17 + rr() * .1, 10, 8), i % 3 ? pelo : peloEsc, Math.sin(a) * Math.cos(b) * r, 1.05 + Math.sin(b) * r * 1.12, Math.cos(a) * Math.cos(b) * r * .95, g); }
    { const tf = add(new T.ConeGeometry(.18, .45, 8), pelo, 0, 2.25, .05, g); tf.rotation.x = -.3; }
    for (const s of [-1, 1]) { add(new T.SphereGeometry(.26, 18, 14), M('#ffffff', { roughness: .15 }), s * .3, 1.38, .76, g); add(new T.SphereGeometry(.13, 12, 10), M('#1b1f3a', { roughness: .1 }), s * .29, 1.36, .97, g); add(new T.SphereGeometry(.04, 8, 6), B('#ffffff'), s * .26, 1.42, 1.08, g);
      const sob = add(new T.BoxGeometry(.36, .08, .1), M('#3c3f7a'), s * .3, 1.66, .82, g); sob.rotation.z = s * .35; g.userData['sob' + s] = sob;
      add(new T.ConeGeometry(.1, .42, 6), geloM, s * .42, 2.12, .1, g).rotation.z = -s * .3;
      const pe = add(new T.SphereGeometry(.3, 14, 10), peloEsc, s * .38, .12, .15, g); pe.scale.set(1, .45, 1.4);
      const br = add(new T.CapsuleGeometry(.12, .4, 4, 8), pelo, s * .95, 1.0, .1, g); br.rotation.z = s * .9; }
    const boca = add(new T.TorusGeometry(.16, .035, 6, 16, Math.PI), M('#2a1a3a'), 0, .94, .9, g); g.userData.boca = boca;
    const cach = add(new T.TorusGeometry(.72, .13, 10, 28), M('#2a4a8a'), 0, .62, 0, g); cach.rotation.x = Math.PI / 2; add(new T.BoxGeometry(.22, .6, .1), M('#2a4a8a'), .4, .35, .72, g).rotation.z = .2;
    return g; }
  function criaRena(i) { const g = new T.Group(); const pel = M(['#7a5232', '#6a452a', '#8a5e3a'][i % 3], { roughness: .9 }), claro = M('#e9dcc4');
    const c = add(new T.CapsuleGeometry(.42, 1.2, 6, 12), pel, 0, 1.25, 0, g); c.rotation.z = Math.PI / 2; add(new T.SphereGeometry(.36, 12, 10), claro, .55, 1.15, 0, g).scale.set(1, 1.1, .9);
    for (const [x, z] of [[-.55, -.22], [-.55, .22], [.5, -.22], [.5, .22]]) add(new T.CylinderGeometry(.08, .06, 1.05, 8), pel, x, .55, z, g);
    const pesc = add(new T.CylinderGeometry(.16, .22, .8, 10), pel, .85, 1.7, 0, g); pesc.rotation.z = -.6; const cab = new T.Group(); cab.position.set(1.12, 2.08, 0); g.add(cab); g.userData.cab = cab;
    add(new T.CapsuleGeometry(.18, .35, 4, 10), pel, .12, 0, 0, cab).rotation.z = Math.PI / 2 + .3; add(new T.SphereGeometry(.07, 8, 6), M('#1c1612'), .42, -.1, 0, cab);
    for (const s of [-1, 1]) { add(new T.SphereGeometry(.045, 8, 6), M('#1c1612'), .14, .08, s * .15, cab); const ch = add(new T.CylinderGeometry(.025, .035, .6, 6), M('#d8c8a8'), -.08, .35, s * .14, cab); ch.rotation.x = s * .4; const ch2 = add(new T.CylinderGeometry(.02, .02, .3, 6), M('#d8c8a8'), .02, .5, s * .26, cab); ch2.rotation.set(s * .9, 0, .6); }
    return g; }
  function rotuloNome(txt, cor = '#ffe9b0') { const t = texDe(T, 512, 96, (x, w, h) => { x.font = '900 46px Nunito,sans-serif'; const tw = Math.min(w - 8, x.measureText(txt).width + 36); x.fillStyle = 'rgba(15,20,45,.78)'; x.beginPath(); x.roundRect((w - tw) / 2, 8, tw, h - 16, 30); x.fill(); x.fillStyle = cor; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2 + 2); });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); s.scale.set(2.2, .41, 1); return s; }
  /* elenco */
  const pipo = criaDuende('#2f7a3a'); pipo.position.set(4.5, 0, ZT - 4.5); pipo.rotation.y = Math.PI * .85; cena.add(pipo); { const r = rotuloNome('Pipo, o duende'); r.position.y = 2.6; pipo.add(r); }
  const duendes = []; [[-8, 4, '#2f5a8a'], [8, -3, '#7a3a8a'], [26, -22, '#2f7a3a'], [-27, -23, '#8a6a2a'], [-34, 16, '#2f7a3a'], [34, 6, '#8a2a3a']].forEach(([x, z, c]) => { const d = criaDuende(c); d.position.set(x, 0, z); d.rotation.y = r0() * 6; cena.add(d); d.visible = false; duendes.push(d); });
  const noel = criaNoel(); noel.position.set(4, 0, -4); fort.add(noel); noel.rotation.y = -.6;
  const ranz = criaRanzinza(); ranz.position.set(-6, 1.2, -6); fort.add(ranz); ranz.rotation.y = .3; { const lz = new T.PointLight('#cfe6ff', 10, 8, 1.6); lz.position.set(-4, 4, -2); fort.add(lz); }
  const renas = []; for (let i = 0; i < 8; i++) { const r = criaRena(i); r.position.set(-9.3 + i * 2.65, 0, -2.6); r.rotation.y = -Math.PI / 2; estab.add(r); r.visible = i < 7; renas.push(r); }
  const relamp = criaRena(7); relamp.position.set(LAGO.x - 6, 0, LAGO.z - 9); relamp.rotation.y = 2.2; cena.add(relamp);
  /* trenó (aparece no final) */
  const treno = new T.Group(); treno.visible = false; cena.add(treno);
  { add(new T.BoxGeometry(2.6, .9, 1.6), M('#a3162a', { metalness: .3, roughness: .4 }), 0, 1.2, 0, treno); add(new T.BoxGeometry(.6, 1.6, 1.6), M('#a3162a', { metalness: .3, roughness: .4 }), -1.1, 1.6, 0, treno);
    for (const s of [-1, 1]) { const pts = [new T.Vector3(-1.6, .4, 0), new T.Vector3(1.2, .3, 0), new T.Vector3(1.7, .8, 0), new T.Vector3(1.5, 1.2, 0)]; add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 30, .07, 6), dourado, 0, 0, s * .7, treno); add(new T.BoxGeometry(2.7, .1, .1), dourado, 0, .95, s * .82, treno); }
    const sacoN = add(new T.SphereGeometry(.7, 14, 10), M('#7a5a3a'), -.4, 2.0, 0, treno); }
  const renasTreno = []; for (let i = 0; i < 8; i++) { const r = criaRena(i); r.scale.setScalar(.8); treno.add(r); r.position.set(3 + Math.floor(i / 2) * 2.1, 0, (i % 2 ? 1 : -1) * .7); renasTreno.push(r); }
  const noelT = criaNoel(); noelT.scale.setScalar(.8); noelT.position.set(.2, 1.1, 0); noelT.rotation.y = Math.PI / 2; treno.add(noelT);

  /* ---------- estrelas douradas escondidas ---------- */
  const ESTRELAS = [[-24, 4], [24, -4], [-44, -18], [46, -12], [-10, 44], [16, 44], [0, -40], [-36, 36], [52, 26], [33, -42], [-18, -38], [12, 22]];
  const estGeo = new T.ExtrudeGeometry(est, { depth: .12, bevelEnabled: true, bevelSize: .04, bevelThickness: .04 }); estGeo.center(); estGeo.scale(.35, .35, .35);
  const estM = M('#ffd84a', { emissive: '#ffb000', emissiveIntensity: 1.3, metalness: .7, roughness: .3 });
  const estrelas = ESTRELAS.map(([x, z], i) => { const g = new T.Group(); g.position.set(x, 1.1, z); cena.add(g); add(estGeo, estM, 0, 0, 0, g, false); halo('#ffd76a', 1.6, 0, 0, 0, g, .7); g.visible = !S.estrelas.includes(i); return { g, i, x, z }; });

  /* ---------- pegadas que mostram o caminho ---------- */
  const pegT = texDe(T, 64, 64, (x, w) => { x.clearRect(0, 0, w, w); const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(w / 2, w * .58, w * .26, w * .34, 0, 0, 7); x.fill(); for (const [a, b] of [[.3, .2], [.5, .14], [.7, .2]]) { x.beginPath(); x.arc(a * w, b * w + 4, 6, 0, 7); x.fill(); } }, false);
  const NPEG = 140, pegadas = new T.InstancedMesh(new T.PlaneGeometry(.75, .75).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: pegT, color: '#ffffff', transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }), NPEG); pegadas.renderOrder = 2; let pegCor = new T.Color('#7a3aff');
  pegadas.count = 0; cena.add(pegadas);
  function marcaCaminho(pts, cor) { const o = new T.Object3D(); let n = 0; for (let s = 0; s < pts.length - 1; s++) { const [ax, az] = pts[s], [bx, bz] = pts[s + 1], L = Math.hypot(bx - ax, bz - az), ang = Math.atan2(bx - ax, bz - az); for (let d = 0; d < L && n < NPEG; d += 1.3) { const k = d / L, lado = (n % 2 ? 1 : -1) * .22; o.position.set(ax + (bx - ax) * k + Math.cos(ang) * lado, .07, az + (bz - az) * k - Math.sin(ang) * lado); o.rotation.set(0, ang, 0); o.updateMatrix(); pegadas.setMatrixAt(n++, o.matrix); } }
    pegadas.count = n; pegadas.instanceMatrix.needsUpdate = true; pegCor = new T.Color(cor).offsetHSL(0, .2, -.18); for (let i = 0; i < n; i++) pegadas.setColorAt(i, pegCor); if (pegadas.instanceColor) pegadas.instanceColor.needsUpdate = true; }
  function pegadasBrilham(t) { if (!pegadas.count || !pegadas.instanceColor) return; const c = new T.Color(), n = pegadas.count, onda = (t * 9) % (n + 12); for (let i = 0; i < n; i++) { const d = Math.abs(i - onda); c.copy(pegCor).lerp(new T.Color('#ffffff'), d < 3 ? (1 - d / 3) * .7 : 0); pegadas.setColorAt(i, c); } pegadas.instanceColor.needsUpdate = true; }
  /* coluna de luz no próximo objetivo */
  const farolObj = new T.Mesh(new T.CylinderGeometry(1.2, 1.2, 40, 24, 1, true), new T.MeshBasicMaterial({ color: '#ffd77a', transparent: true, opacity: .12, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); farolObj.position.y = 20; cena.add(farolObj);

  /* ---------- letras no gelo ---------- */
  const LETRAS = ['A', 'M', 'I', 'G', 'O'], letrasG = LETRAS.map((L, i) => { const a = i / 5 * Math.PI * 2 + .5, r = 4 + (i % 2) * 5; const g = new T.Group(); g.position.set(LAGO.x + Math.cos(a) * r, 1.2, LAGO.z + Math.sin(a) * r); cena.add(g);
    const t = texDe(T, 128, 128, (x, w) => { x.fillStyle = '#bfefff'; x.beginPath(); x.arc(w / 2, w / 2, w / 2 - 4, 0, 7); x.fill(); x.lineWidth = 6; x.strokeStyle = '#ffffff'; x.stroke(); x.fillStyle = '#0d2a44'; x.font = '900 80px Georgia,serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(L, w / 2, w / 2 + 4); });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, toneMapped: false })); s.scale.set(1.1, 1.1, 1); g.add(s); halo('#9fe6ff', 2.6, 0, 0, 0, g, .6); g.visible = false; return { g, L, i }; });

  /* ---------- eu (avatar) e os amigos ---------- */
  const monta = u => { let Bv = null; try { Bv = ctx.av && ctx.av.monta ? ctx.av.monta(u) : null; } catch (e) { Bv = null; }
    if (!Bv) { const g = new T.Group(); add(new T.CapsuleGeometry(.25, .6, 4, 10), M('#c4242f'), 0, .6, 0, g); const cb = add(new T.SphereGeometry(.24, 14, 10), M('#f2c79c'), 0, 1.25, 0, g); Bv = { g, cab: cb, fake: true }; }
    const bb = new T.Box3().setFromObject(Bv.g), h = bb.max.y - bb.min.y || 1; Bv.g.scale.setScalar(1.25 / h); Bv.g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    /* gorro de inverno e cachecol por cima do avatar */
    return Bv; };
  const euB = monta(usuario); const euG = new T.Group(); euG.add(euB.g); cena.add(euG);
  const eu = { x: 2, z: ZT - 5, y: 0, vy: 0, vx: 0, vz: 0, yaw: 0, modo: 'parado' };
  const camO = { yaw: 0, pitch: .2, dist: 8, prim: false };
  const outros = {};
  const nomeDe = (n, u) => rede ? rede.nome(n, u) : (n || u);

  /* ---------- colisão ---------- */
  function empurra(p, raio = .4) { for (const s of solidos) { if (s.r != null) { const dx = p.x - s.x, dz = p.z - s.z, d = Math.hypot(dx, dz), m = s.r + raio; if (d < m && d > 1e-4) { p.x = s.x + dx / d * m; p.z = s.z + dz / d * m; } }
      else { const hx = s.w / 2 + raio, hz = s.d / 2 + raio, dx = p.x - s.x, dz = p.z - s.z; if (Math.abs(dx) < hx && Math.abs(dz) < hz) { const px = hx - Math.abs(dx), pz = hz - Math.abs(dz); if (px < pz) p.x = s.x + Math.sign(dx || 1) * hx; else p.z = s.z + Math.sign(dz || 1) * hz; } } }
    if (dentro) { const L = dentro, mx = L.w / 2 - .5, mz = L.d / 2 - .5; p.x = Math.max(L.x - mx, Math.min(L.x + mx, p.x)); p.z = Math.max(L.z - mz, Math.min(L.z + mz, p.z)); return; }
    if (PQ && PQ.limite(p)) return;
    const d = Math.hypot(p.x, p.z); if (d > 92) { p.x *= 92 / d; p.z *= 92 / d; } if (p.z > ZT - 1.4) p.z = ZT - 1.4; }
  const noGelo = (x, z) => dentro ? dentro.piso === 'gelo' : Math.hypot(x - LAGO.x, z - LAGO.z) < LAGO.r;

  /* ---------- história ---------- */
  const PISTAS = [
    { t: 'Falar com o Pipo na estação', alvo: () => pipo.position },
    { t: 'Seguir as pegadas roxas até a Fábrica de Brinquedos', alvo: () => ({ x: FAB.x, z: FAB.z + 8 }), pista: 'Um tufo de pelo azul-lilás preso na porta da fábrica. Quem será?' },
    { t: 'Ir até a Torre do Sino', alvo: () => ({ x: TOR.x, z: TOR.z + 4.5 }), pista: 'Bilhete: "Onde o tempo canta doze vezes, os sinos guardam o segredo."' },
    { t: 'Dar cenoura às renas do Estábulo', alvo: () => ({ x: EST.x + 2, z: EST.z }), pista: 'Os sinos disseram: "Conte quem puxa o trenó... falta alguém!"' },
    { t: 'Achar a rena Relâmpago e as letras no Lago Congelado', alvo: () => ({ x: LAGO.x, z: LAGO.z }), pista: 'Faltava a Relâmpago! Pegadas de casco vão para o lago.' },
    { t: 'Abrir a Fortaleza de Gelo com a palavra secreta', alvo: () => ({ x: FORT.x, z: FORT.z + 18 }), pista: 'A palavra do gelo é AMIGO. A porta da fortaleza pede essa palavra!' },
    { t: 'Acender as 3 lanternas para derreter a gaiola', alvo: () => { const l = LANT.find(q => !S.lanternas.includes(q.i)); return l ? { x: l.x, z: l.z } : { x: FORT.x + 4, z: FORT.z + 0 }; }, pista: 'O Papai Noel está preso numa gaiola de gelo! Luz quentinha derrete gelo.' },
    { t: 'Conversar com o Ranzinza', alvo: () => ({ x: FORT.x - 6, z: FORT.z - 3 }), pista: 'A gaiola derreteu! O Ranzinza está emburrado no trono.' },
    { t: 'Natal salvo! Procure as 12 estrelas douradas escondidas', alvo: () => { const e = estrelas.find(q => q.g.visible); return e ? null : null; }, pista: 'O Ranzinza só queria um amigo. Agora ele vem para a festa!' }];
  const objEl = $('.nt-obj');
  function atualizaObjetivo() { if (dentro) { objInt(); return; } const P = PISTAS[Math.min(S.etapa, PISTAS.length - 1)]; objEl.hidden = false; objEl.querySelector('span').textContent = (S.etapa >= 8 ? '⭐ ' : '🔎 ') + P.t;
    if (S.etapa === 1) marcaCaminho([[2, 36], [2, 8], [12, 3], [25, 3], [28, -8], [30, -22]], '#9a5aff'); else if (S.etapa === 4) marcaCaminho([[-34, 22], [-20, 18], [8, 14], [26, 14]], '#ffd29a'); else if (S.etapa === 5) marcaCaminho([[0, -14], [0, -30], [0, -46]], '#9fe6ff'); else pegadas.count = 0;
    letrasG.forEach(l => { l.g.visible = S.etapa === 4 && !S.letras.includes(l.L); }); relamp.visible = S.etapa >= 4; if (S.etapa >= 5) { relamp.visible = false; renas[7].visible = true; }
    portaGelo.visible = S.etapa < 6; const iS = solidos.indexOf(SOL_PORTA); if (S.etapa >= 6 && iS >= 0) solidos.splice(iS, 1);
    gaiola.visible = S.etapa < 7; LANT.forEach(l => { const on = S.lanternas.includes(l.i) || S.etapa >= 7; l.vid.material.color.set(on ? '#ffcf6a' : '#334455'); l.h.material.opacity = on ? .9 : 0; });
    if (S.etapa >= 8) { noel.visible = false; ranz.parent !== cena && fimPosicoes(); } $('.nt-est').textContent = `⭐ ${S.estrelas.length}/12`; }
  function fimPosicoes() { /* depois do final: Noel, Ranzinza e o trenó na praça */ cena.attach(ranz); ranz.position.set(7, 0, 7); ranz.rotation.y = -.8; ranz.scale.setScalar(1); const n2 = criaNoel(); n2.position.set(-7, 0, 7); n2.rotation.y = .8; cena.add(n2); treno.visible = true; treno.position.set(0, 0, -18); treno.rotation.y = 0; noel.visible = false; }

  /* ---------- falas ---------- */
  let falando = null;
  function fala(linhas, fim) { const el = document.createElement('div'); el.className = 'nt-fala'; raiz.append(el); let i = 0; falando = el;
    const mostra = () => { const L = linhas[i]; const ult = i === linhas.length - 1; el.innerHTML = `<b class="q">${L.q}</b><p>${L.t}</p><div>${L.op ? L.op.map((o, k) => `<button data-k="${k}" class="${k ? '' : 's'}">${o}</button>`).join('') : `<button class="s" data-k="n">${ult ? 'Vamos!' : 'Continuar ▶'}</button>`}</div>`; sino(784, .15, .025); };
    el.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; if (b.dataset.k !== 'n') { el.remove(); falando = null; fim && fim(+b.dataset.k); return; } i++; if (i >= linhas.length) { el.remove(); falando = null; fim && fim(-1); } else mostra(); }); mostra(); }
  const avanca = (et, msg) => { S.etapa = Math.max(S.etapa, et); salva(); atualizaObjetivo(); if (msg) { log('📓 Nova pista: ' + msg); } musiquinha([[659, 0], [784, 140], [1047, 280, .6]]); };

  /* ---------- quebra-cabeças ---------- */
  let painel = null;
  function abrePainel(html, onClick) { fechaPainel(); const p = document.createElement('div'); p.className = 'nt-painel'; p.innerHTML = `<section>${html}</section>`; raiz.append(p); painel = p; p.addEventListener('click', e => { e.stopPropagation(); onClick && onClick(e); }); return p; }
  function fechaPainel() { if (painel) { painel.remove(); painel = null; } }
  /* 1: separar os brinquedos pela cor da fita */
  function jogoFabrica() { const SAC = [['#c4242f', 'Vermelho'], ['#2f8a3a', 'Verde'], ['#2a5ab0', 'Azul']]; const BR = ['🧸', '🚂', '🪀', '⚽', '🎨', '🪁'].map((e, i) => ({ e, c: i % 3 })).sort(() => Math.random() - .5); let sel = -1, feitos = 0;
    const desenha = () => abrePainel(`<h2>🏭 A esteira parou!</h2><p>Toque num brinquedo e depois no saco da <b>mesma cor da fitinha</b>.</p>
      <div class="nt-grade">${BR.map((b, i) => `<button data-i="${i}" class="${b.ok ? 'ok' : ''} ${sel === i ? 'sel' : ''}">${b.e}<i style="background:${SAC[b.c][0]}"></i></button>`).join('')}</div>
      <div class="nt-sacos">${SAC.map(([c, n], k) => `<button data-s="${k}" style="background:${c}"><b>🎁</b>${n}</button>`).join('')}</div><div class="nt-acoes"><button class="c" data-f="1">Fechar</button></div>`, e => {
        const b = e.target.closest('button'); if (!b) return; if (b.dataset.f) { fechaPainel(); return; }
        if (b.dataset.i != null) { sel = +b.dataset.i; sino(660, .1, .03); desenha(); return; }
        if (b.dataset.s != null && sel >= 0) { const it = BR[sel]; if (it.c === +b.dataset.s) { it.ok = true; feitos++; sel = -1; sino(880, .2, .04); if (feitos === BR.length) { fechaPainel(); fala([{ q: '🏭 Fábrica', t: 'A esteira voltou a andar! Embaixo dela tinha um <b>tufo de pelo azul-lilás</b> e um bilhete.' }, { q: '📜 Bilhete', t: '"Onde o tempo canta doze vezes, os sinos guardam o segredo."' }, { q: 'Pipo (pelo rádio)', t: 'O tempo canta... é o <b>relógio da Torre do Sino</b>! Corre lá!' }], () => avanca(2, PISTAS[2].pista)); return; } desenha(); } else { tone(180, .15, 'square', .02); dica('Ops! Olhe a cor da fitinha do brinquedo.'); } } });
    desenha(); }
  /* 2: sinos (repetir a música) */
  function jogoSinos() { const NOTAS = [523, 659, 784, 1047], EMO = ['🔔', '🔔', '🔔', '🔔']; let rodada = 0, seq = [], pos = 0, ocupado = false; const TAM = [3, 4, 5];
    const nova = () => { seq = Array.from({ length: TAM[rodada] }, () => Math.floor(Math.random() * 4)); pos = 0; toca(); };
    const acende = (k, d = 420) => { const b = painel && painel.querySelector(`[data-k="${k}"]`); if (b) { b.classList.add('on'); setTimeout(() => b.classList.remove('on'), d - 80); } sino(NOTAS[k], .45, .06); const s = sinosT[k]; s.userData.bal = 1; };
    const toca = () => { ocupado = true; seq.forEach((k, i) => setTimeout(() => acende(k), 700 + i * 560)); setTimeout(() => { ocupado = false; }, 700 + seq.length * 560); };
    abrePainel(`<h2>🔔 Os sinos da torre</h2><p>Escute os sinos e <b>toque na mesma ordem</b>. <span class="rd">Rodada 1 de 3</span></p><div class="nt-sinos">${NOTAS.map((_, k) => `<button data-k="${k}" style="background:${corSino[k]}">${EMO[k]}</button>`).join('')}</div><div class="nt-acoes"><button data-r="1">🔁 Ouvir de novo</button><button class="c" data-f="1">Fechar</button></div>`, e => {
      const b = e.target.closest('button'); if (!b) return; if (b.dataset.f) { fechaPainel(); return; } if (b.dataset.r) { if (!ocupado) toca(); return; } if (ocupado || b.dataset.k == null) return;
      const k = +b.dataset.k; acende(k, 300); if (k !== seq[pos]) { ocupado = true; tone(160, .3, 'square', .03); dica('Quase! Escute de novo...'); setTimeout(() => { pos = 0; toca(); }, 900); return; }
      pos++; if (pos === seq.length) { rodada++; if (rodada >= TAM.length) { ocupado = true; setTimeout(() => { fechaPainel(); musiquinha([[784, 0], [784, 180], [784, 360, .5], [784, 700], [784, 880], [784, 1060, .5], [784, 1400], [988, 1580], [659, 1760], [698, 1940], [784, 2120, .8]]);
        fala([{ q: '🔔 Torre do Sino', t: 'Os sinos tocaram juntos e caiu um papel lá de cima!' }, { q: '📜 Bilhete', t: '"Conte quem puxa o trenó... <b>falta alguém</b>!"' }, { q: 'Pipo (pelo rádio)', t: 'Quem puxa o trenó são as <b>renas</b>! Vá ao <b>Estábulo</b> e leve cenouras para elas.' }], () => avanca(3, PISTAS[3].pista)); }, 500); }
        else { painel.querySelector('.rd').textContent = `Rodada ${rodada + 1} de 3`; ocupado = true; setTimeout(nova, 800); } } });
    nova(); }
  /* 4: montar a palavra com as letras do gelo */
  function jogoPalavra() { const emb = ['G', 'O', 'A', 'I', 'M']; let resp = []; const ajuda = { n: 0 };
    const desenha = () => abrePainel(`<h2>❄️ As letras do gelo</h2><p>O que <b>todo mundo</b> precisa ter no Natal? Toque nas letras na ordem certa.</p><div class="enig">Dica para os grandes: "Não se compra na loja, não cabe no saco do Papai Noel, e quanto mais a gente dá, mais a gente tem."</div>
      <div class="nt-letras">${LETRAS.map((_, i) => `<span>${resp[i] || ''}</span>`).join('')}</div><div class="nt-letras">${emb.map((L, i) => `<button data-l="${i}" ${resp.includes(i + L) ? 'style="visibility:hidden"' : ''}>${L}</button>`).join('')}</div>
      <div class="nt-acoes"><button data-a="1">💡 Ajuda</button><button class="c" data-z="1">Apagar</button><button class="c" data-f="1">Fechar</button></div>`, e => {
        const b = e.target.closest('button'); if (!b) return; if (b.dataset.f) { fechaPainel(); return; } if (b.dataset.z) { resp = []; desenha(); return; }
        if (b.dataset.a) { const prox = LETRAS[resp.length]; if (!prox) return; const i = emb.findIndex((L, k) => L === prox && !resp.includes(k + L)); if (i >= 0) { resp.push(i + emb[i]); sino(700, .12, .03); } desenha(); verifica(); return; }
        if (b.dataset.l != null) { const i = +b.dataset.l; resp.push(i + emb[i]); sino(620 + resp.length * 60, .12, .03); desenha(); verifica(); } });
    const verifica = () => { if (resp.length < 5) return; const w = resp.map(s => s.slice(-1)).join(''); if (w === 'AMIGO') { fechaPainel(); musiquinha([[523, 0], [659, 150], [784, 300], [1047, 450, .7]]);
        fala([{ q: '❄️ Lago Congelado', t: 'A palavra é <b>AMIGO</b>!' }, { q: 'Relâmpago, a rena', t: '(a Relâmpago balança a cabeça feliz e corre de volta para o estábulo)' }, { q: 'Pipo (pelo rádio)', t: 'A porta da <b>Fortaleza de Gelo</b>, lá no norte, tem um "AMIGO?" escrito! Vamos!' }], () => { S.letras = LETRAS.slice(); avanca(5, PISTAS[5].pista); }); }
      else { tone(170, .3, 'square', .03); dica('Hmm, não é essa palavra. Tente outra ordem!'); setTimeout(() => { resp = []; desenha(); }, 700); } };
    desenha(); }

  /* ---------- interações por perto ---------- */
  const acoes = [
    { id: 'pipo', p: () => pipo.position, r: 3, txt: 'Falar com o Pipo', ok: () => true, faz: () => { if (S.etapa === 0) fala([{ q: 'Pipo, o duende', t: 'Que bom que vocês chegaram! Aconteceu uma coisa <b>terrível</b>...' }, { q: 'Pipo, o duende', t: 'O <b>Papai Noel sumiu</b>! Sem ele não tem Natal!' }, { q: 'Pipo, o duende', t: 'Achamos umas <b>pegadas roxas e peludas</b> na neve. Sigam as pegadas brilhantes e procurem pistas!' }, { q: 'Pipo, o duende', t: 'Anotem tudo no caderno 📓. Eu fico aqui no rádio ajudando!' }], () => avanca(1, 'Pegadas roxas e peludas na neve...'));
        else fala([{ q: 'Pipo, o duende', t: S.etapa >= 8 ? 'Vocês salvaram o Natal! Agora procurem as 12 estrelas douradas escondidas pela vila!' : 'Força, detetives! Olhe no topo da tela o que fazer agora.' }]); } },
    { id: 'fab', p: () => ({ x: FAB.x, z: FAB.z + 7.5 }), r: 3.5, txt: 'Consertar a esteira da fábrica', ok: () => S.etapa === 1, faz: jogoFabrica },
    { id: 'torre', p: () => ({ x: TOR.x, z: TOR.z + 4 }), r: 3.5, txt: 'Tocar os sinos da torre', ok: () => S.etapa === 2, faz: jogoSinos },
    ...renas.slice(0, 7).map((r, i) => ({ id: 'rena' + i, p: () => { const w = new T.Vector3(); r.getWorldPosition(w); return w; }, r: 2.4, txt: 'Dar uma cenoura 🥕', ok: () => S.etapa === 3 && !S.renas.includes(i), faz: () => { S.renas.push(i); salva(); r.userData.feliz = 2; sino(880, .15, .04); log(`🥕 Renas alimentadas: ${S.renas.length}/7`);
      if (S.renas.length >= 7) setTimeout(() => fala([{ q: '🦌 Estábulo', t: 'Sete renas comeram... mas a baia da <b>Relâmpago</b> está vazia!' }, { q: 'Pipo (pelo rádio)', t: 'Tem pegadas de casco indo para o <b>Lago Congelado</b>. Ela deve ter fugido de medo!' }], () => avanca(4, PISTAS[4].pista)), 600); } })),
    { id: 'relamp', p: () => relamp.position, r: 3, txt: 'Fazer carinho na Relâmpago', ok: () => S.etapa === 4, faz: () => fala([{ q: 'Relâmpago, a rena', t: '(ela está tremendo de medo... e olha para umas <b>letras brilhando no gelo</b>)' }, { q: 'Pipo (pelo rádio)', t: 'Patine pelo lago e junte as 5 letras! Elas formam uma palavra secreta.' }]) },
    { id: 'palavra', p: () => ({ x: LAGO.x, z: LAGO.z }), r: LAGO.r + 1, txt: 'Montar a palavra secreta', ok: () => S.etapa === 4 && S.letras.length >= 5, faz: jogoPalavra },
    { id: 'porta', p: () => ({ x: FORT.x, z: FORT.z + 17 }), r: 3.5, txt: 'Dizer a palavra secreta', ok: () => S.etapa === 5, faz: () => abrePainel(`<h2>🧊 A porta de gelo</h2><p>Na porta está escrito: <b>AMIGO?</b></p><div class="nt-acoes"><button data-p="AMIGO">❄️ AMIGO!</button><button class="c" data-f="1">Fechar</button></div>`, e => { const b = e.target.closest('button'); if (!b) return; fechaPainel(); if (b.dataset.p) { derretePorta(); } }) },
    ...LANT.map(l => ({ id: 'lant' + l.i, p: () => ({ x: l.x, z: l.z }), r: 2.4, txt: 'Acender a lanterna 🔥', ok: () => S.etapa === 6 && !S.lanternas.includes(l.i), faz: () => { S.lanternas.push(l.i); salva(); atualizaObjetivo(); sino(988, .3, .05); log(`🔥 Lanternas acesas: ${S.lanternas.length}/3`); if (S.lanternas.length >= 3) setTimeout(derreteGaiola, 700); } })),
    { id: 'ranz', p: () => { const w = new T.Vector3(); ranz.getWorldPosition(w); return w; }, r: 3.4, txt: 'Conversar com o Ranzinza', ok: () => S.etapa === 7, faz: conversaRanzinza },
    { id: 'noel', p: () => { const w = new T.Vector3(); noel.getWorldPosition(w); return w; }, r: 3, txt: 'Falar com o Papai Noel', ok: () => S.etapa === 7, faz: () => fala([{ q: '🎅 Papai Noel', t: 'Ho ho ho! Obrigado, crianças! Mas não fiquem bravas com o Ranzinza... conversem com ele. Acho que ele está triste.' }]) },
  ];
  /* ---------- lugares por dentro: lojas, escola, correio, pista, casinhas e a casa do Papai Noel ---------- */
  S.col = Object.assign({ meia: 0, gorro: 0, presente: 0, biscoito: 0, doce: 0, cachecol: 0 }, S.col || {});
  const ITENS = { meia: ['🧦', 'meia de Natal', 'meias de Natal', 'uma'], gorro: ['🎅', 'gorro', 'gorros', 'um'], presente: ['🎁', 'presente', 'presentes', 'um'], biscoito: ['🍪', 'biscoito', 'biscoitos', 'um'], doce: ['🍭', 'pirulito', 'pirulitos', 'um'], cachecol: ['🧣', 'cachecol', 'cachecóis', 'um'] };
  const colEl = $('.nt-colc');
  const mostraCol = () => { const t = Object.keys(ITENS).filter(k => S.col[k] > 0).map(k => ITENS[k][0] + S.col[k]).join(' '); colEl.textContent = t; colEl.hidden = !t; };
  function ganha(k, n = 1) { S.col[k] = (S.col[k] || 0) + n; salva(); mostraCol(); const el = document.createElement('div'); el.className = 'nt-ganha'; el.innerHTML = `<b>${ITENS[k][0]}</b><span>+${n} ${ITENS[k][n > 1 ? 2 : 1]}!</span>`; raiz.append(el); setTimeout(() => el.remove(), 2300);
    musiquinha([[784, 0], [988, 110], [1175, 220], [1568, 330, .6]]); log(`${ITENS[k][0]} Você ganhou ${n > 1 ? n + ' ' + ITENS[k][2] : ITENS[k][3] + ' ' + ITENS[k][1]}!`); }
  const meuNome = () => { let n = usuario; try { if (rede) n = nomeDe(null, usuario) || usuario; } catch (e) {} return String(n).charAt(0).toUpperCase() + String(n).slice(1); };
  const errou = () => { tone(170, .25, 'square', .025); };
  const acerto = (k = 0) => sino(660 + k * 110, .25, .04);

  /* texturas de dentro */
  const texParede = (c1, c2, bol) => repete(texDe(T, 256, 256, (x, w, h) => { x.fillStyle = c1; x.fillRect(0, 0, w, h); x.fillStyle = c2; for (let i = 0; i < 4; i++) x.fillRect(i * 64 + 22, 0, 20, h); if (bol) { x.fillStyle = bol; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(i * 64 + 52, j * 64 + (i % 2) * 32 + 16, 5, 0, 7); x.fill(); } } }));
  const texTabuas = c => repete(texDe(T, 256, 256, (x, w, h) => { const base = new T.Color(c); for (let i = 0; i < 8; i++) { const k = base.clone(); k.offsetHSL(0, 0, (r0() - .5) * .08); x.fillStyle = '#' + k.getHexString(); x.fillRect(0, i * 32, w, 32); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, i * 32, w, 2); const o = r0() * w; x.fillRect(o, i * 32, 2, 32); for (let j = 0; j < 6; j++) { x.fillStyle = `rgba(60,30,10,${.05 + r0() * .08})`; x.fillRect(r0() * w, i * 32 + 4 + r0() * 24, 20 + r0() * 50, 1); } } }));
  const texXadrez = (a, b) => repete(texDe(T, 128, 128, (x, w) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? a : b; x.fillRect(i * 32, j * 32, 32, 32); } }));
  const texGelo = repete(texDe(T, 512, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#d8f0ff'); g.addColorStop(1, '#a9d8f5'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 1.5; for (let i = 0; i < 90; i++) { x.beginPath(); const px = r0() * w, py = r0() * h; x.moveTo(px, py); x.bezierCurveTo(px + r0() * 80 - 40, py + r0() * 40, px + r0() * 120 - 60, py + r0() * 40, px + r0() * 160 - 80, py + r0() * 60 - 30); x.stroke(); } }));
  const texJanela = texDe(T, 256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b1636'); g.addColorStop(1, '#30508a'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.arc(r0() * w, r0() * h, 1 + r0() * 2.5, 0, 7); x.fill(); } x.fillStyle = '#eef3fb'; x.beginPath(); x.moveTo(0, h); x.quadraticCurveTo(w * .3, h * .72, w * .6, h * .86); x.quadraticCurveTo(w * .85, h * .78, w, h * .84); x.lineTo(w, h); x.fill(); x.strokeStyle = '#3a2416'; x.lineWidth = 16; x.strokeRect(0, 0, w, h); x.lineWidth = 8; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); });
  const texQuadro = texDe(T, 512, 256, (x, w, h) => { x.fillStyle = '#1f3a2c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a5a2a'; x.lineWidth = 18; x.strokeRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.88)'; x.font = '900 64px Nunito,sans-serif'; x.textAlign = 'center'; x.fillText('A B C  1 2 3', w / 2, 100); x.font = '900 52px Nunito,sans-serif'; x.fillText('🔴🟢🔴🟢 ?', w / 2, 190); });
  const pisoM = {}, paredeM = {};
  const placaA = (txt, w, h, cor, fundo, pai) => { const W = 1024, H = Math.round(1024 * h / w); const t = texDe(T, W, H, (x) => { x.fillStyle = fundo; x.fillRect(0, 0, W, H); x.strokeStyle = '#e8c77a'; x.lineWidth = 12; x.strokeRect(8, 8, W - 16, H - 16); let fs = H * .62; x.font = `900 ${fs}px Nunito,Georgia,sans-serif`; const tw = x.measureText(txt).width; if (tw > W - 70) { fs *= (W - 70) / tw; x.font = `900 ${fs}px Nunito,Georgia,sans-serif`; } x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = cor; x.shadowBlur = 16; x.fillStyle = cor; x.fillText(txt, W / 2, H / 2 + 3); });
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: .9, roughness: .6 })); pai.add(m); return m; };
  const brilhoB = c => B(c, { toneMapped: false });

  /* luz quente única (fica na cena sempre; só acende dentro) */
  const luzInt = new T.PointLight('#ffd29a', 0, 34, 1.3); luzInt.position.set(0, -50, 0); cena.add(luzInt);
  const INT0 = { x: 320, z: 320 };
  let dentro = null, escondidos = [], fogAntes = null; const colet = [];

  const LUGARES = [
    { k: 'brinq', casa: 0, nome: 'Loja de Brinquedos', ic: '🧸', w: 16, d: 12, h: 6, par: ['#f9e0e8', '#f4cad8', '#ffffff'], piso: '#b5804e', host: ['Seu Pião', '#2f5a8a'] },
    { k: 'lanche', casa: 1, nome: 'Lanchonete', ic: '☕', w: 14, d: 12, h: 5.5, par: ['#fff1d6', '#f6dfb0', '#d9534f'], piso: 'xadrez', host: ['Dona Canela', '#8a3a2a'] },
    { k: 'super', casa: 2, nome: 'Supermercado', ic: '🛒', w: 18, d: 14, h: 6, par: ['#e6f4ea', '#d2ead9'], piso: 'claro', host: ['Dona Ameixa', '#6a3a8a'] },
    { k: 'escola', casa: 3, nome: 'Escola de Duendes', ic: '✏️', w: 16, d: 12, h: 6, par: ['#fff6c8', '#f7e9a6', '#7ab8e8'], piso: '#9a6a3e', host: ['Professora Pinha', '#2f7a3a'] },
    { k: 'correio', casa: 4, nome: 'Correio dos Trenós', ic: '✉️', w: 18, d: 13, h: 6.5, par: ['#e3ecfa', '#cfdcf2', '#c4242f'], piso: '#8a5a36', host: ['Carteiro Selinho', '#2a4a9a'] },
    { k: 'c1', casa: 5, nome: 'Casinha do Bolota', ic: '🏠', w: 12, d: 10, h: 5, par: ['#e9f5e0', '#d6ebc8', '#c4242f'], piso: '#a5703f', host: ['Bolota', '#2f7a3a'], casinha: 1 },
    { k: 'c2', casa: 6, nome: 'Casinha da Fofa', ic: '🏠', w: 12, d: 10, h: 5, par: ['#fde6ef', '#f7d0e0', '#ffffff'], piso: '#b07a48', host: ['Fofa', '#a03a6a'], casinha: 2 },
    { k: 'c3', casa: 7, nome: 'Casinha do Tico', ic: '🏠', w: 12, d: 10, h: 5, par: ['#e2eefc', '#cddff6', '#ffd24a'], piso: '#946238', host: ['Tico', '#2f5a8a'], casinha: 3 },
    { k: 'c4', casa: 8, nome: 'Casinha da Nina', ic: '🏠', w: 12, d: 10, h: 5, par: ['#fff0d8', '#f6dcb2', '#2f7a3a'], piso: '#b98450', host: ['Nina', '#8a6a2a'], casinha: 4 },
    { k: 'pista', casa: 9, nome: 'Pista de Patinação', ic: '⛸️', w: 26, d: 20, h: 8, par: ['#dceefc', '#c6e2f8', '#ffffff'], piso: 'gelo', host: ['Treinador Gelinho', '#2a6a9a'] },
    { k: 'c5', casa: 10, nome: 'Casinha do Zuzu', ic: '🏠', w: 12, d: 10, h: 5, par: ['#efe4fb', '#ddccf4', '#ffd24a'], piso: '#a06a3a', host: ['Zuzu', '#6a3a8a'], casinha: 5 },
    { k: 'noel', nome: 'Casa do Papai Noel', ic: '🎅', w: 22, d: 16, h: 8, par: ['#7a1b22', '#6a141b', '#d7a640'], piso: '#6b4528', host: ['Tilim', '#2f7a3a'] },
    { k: 'escrit', nome: 'Escritório do Papai Noel', ic: '📚', w: 16, d: 12, h: 7, par: ['#3a5a3a', '#335233', '#d7a640'], piso: '#5a3a22', pai: 'noel' },
    { k: 'espelhos', nome: 'Casa dos Espelhos', ic: '🪞', w: 19.2, d: 14.4, h: 3.1, par: ['#120a22', '#120a22'], piso: 'xadrez' }];
  const LG = {}; LUGARES.forEach((L, i) => { L.i = i; L.x = INT0.x + i * 60; L.z = INT0.z; LG[L.k] = L; });

  /* a casa majestosa do Papai Noel, ao leste da praça */
  const NOEL_C = { x: 57, z: -14 };
  { const g = predio(NOEL_C.x, NOEL_C.z, 18, 12, 13, 1, -Math.PI / 2); chamines.push(g.userData.chamine);
    const verm = M('#9b1b2a', { roughness: .7 });
    for (const s of [-1, 1]) { const tw = new T.Group(); tw.position.set(s * 9.6, 0, 3); g.add(tw); add(new T.CylinderGeometry(2, 2.2, 15, 16), verm, 0, 7.5, 0, tw); add(new T.ConeGeometry(2.6, 4.4, 16), telhado, 0, 17.2, 0, tw); add(new T.SphereGeometry(.35, 10, 8), dourado, 0, 19.6, 0, tw); halo('#ffd27a', 2.4, 0, 19.6, 0, tw, .7); solidos.push({ x: NOEL_C.x - 3, z: NOEL_C.z + s * 9.6, r: 2.3 }); }
    for (const s of [-1, 1]) { add(new T.CylinderGeometry(.28, .28, 4.6, 12), M('#f2efe6'), s * 1.6, 2.3, 6.9, g); add(new T.CylinderGeometry(.3, .3, 4.6, 12, 1, true), M('#c4242f'), s * 1.6, 2.3, 6.9, g).scale.set(1.02, 1, 1.02); }
    add(new T.BoxGeometry(4.6, .4, 1.6), beiral, 0, 4.8, 6.6, g); add(new T.BoxGeometry(2, 3, .14), M('#5a1a10'), 0, 1.5, 6.08, g);
    const p = placaA('CASA DO PAPAI NOEL', 9, 1.4, '#ffe9b0', '#5a0f18', g); p.position.set(0, 6.4, 6.14);
    halo('#ffb860', 7, 0, 2.4, 7, g, .5); const lz = new T.PointLight('#ffb05a', 16, 14, 1.8); lz.position.set(0, 3, 9); g.add(lz);
    LG.noel.porta = { x: NOEL_C.x - 8.6, z: NOEL_C.z, gx: -1, gz: 0 }; }

  /* placas penduradas e portas de entrada das casas da praça */
  casasG.forEach((g, ci) => { const L = LUGARES.find(q => q.casa === ci); if (!L) return; const c = casas[ci], d = c[3], gr = c[6], sx = Math.sin(gr), sz = Math.cos(gr);
    const pl = placaA(L.ic + ' ' + L.nome.toUpperCase(), Math.min(c[2] - .6, 7.2), 1, '#ffe9b0', L.casinha ? '#1f4a32' : '#3a0f14', g); pl.position.set(0, 3.2, d / 2 + .2);
    L.porta = { x: c[0] + sx * (d / 2 + 1.3), z: c[1] + sz * (d / 2 + 1.3), gx: sx, gz: sz }; });

  /* ---------- Parque das Renas: montanha-russa, roda-gigante e casa dos espelhos ---------- */
  let PQ = null, MT = null;
  /* ---------- montar uma sala (só na primeira visita) ---------- */
  function montaSala(L) { if (L.g) return L.g; if (L.monta) return L.monta(L); const g = new T.Group(); g.position.set(L.x, 0, L.z); g.visible = false; cena.add(g); L.g = g; L.sol = [];
    const { w, d, h } = L, at = (x, z) => ({ x: L.x + x, z: L.z + z }); L.at = at;
    const solido = (x, z, ww, dd) => { const s = { x: L.x + x, z: L.z + z, w: ww, d: dd, int: true }; solidos.push(s); L.sol.push(s); };
    const solidoR = (x, z, r) => { const s = { x: L.x + x, z: L.z + z, r, int: true }; solidos.push(s); L.sol.push(s); };
    L.solido = solido; L.solidoR = solidoR;
    /* chão */
    let pm; if (L.piso === 'gelo') pm = M('#ffffff', { map: repete(texGelo.clone(), w / 8, d / 8), roughness: .15, metalness: .1 }); else if (L.piso === 'xadrez') pm = M('#ffffff', { map: repete(texXadrez('#c4242f', '#fff4e6').clone(), w / 3, d / 3), roughness: .5 }); else if (L.piso === 'claro') pm = M('#ffffff', { map: repete(texXadrez('#e8e8ee', '#ffffff').clone(), w / 2.5, d / 2.5), roughness: .4 });
    else { pm = pisoM[L.piso] || (pisoM[L.piso] = M('#ffffff', { map: texTabuas(L.piso), roughness: .75 })); pm = pm.clone(); pm.map = pm.map.clone(); pm.map.needsUpdate = true; pm.map.repeat.set(w / 4, d / 4); }
    for (const tx of [pm.map]) if (tx) tx.needsUpdate = true;
    const chaoI = add(new T.PlaneGeometry(w, d), pm, 0, 0, 0, g, false); chaoI.rotation.x = -Math.PI / 2; chaoI.receiveShadow = true;
    /* paredes, teto, rodapé */
    const pk = L.par.join(); const pt = paredeM[pk] || (paredeM[pk] = texParede(L.par[0], L.par[1], L.par[2]));
    const mkP = (len) => { const m = M('#ffffff', { map: pt.clone(), roughness: .9 }); m.map.needsUpdate = true; m.map.repeat.set(len / 3, h / 3); return m; };
    add(new T.BoxGeometry(w + .6, h, .3), mkP(w), 0, h / 2, -d / 2 - .15, g, false); add(new T.BoxGeometry(w + .6, h, .3), mkP(w), 0, h / 2, d / 2 + .15, g, false);
    add(new T.BoxGeometry(.3, h, d), mkP(d), -w / 2 - .15, h / 2, 0, g, false); add(new T.BoxGeometry(.3, h, d), mkP(d), w / 2 + .15, h / 2, 0, g, false);
    add(new T.BoxGeometry(w + .6, .3, d + .6), M(L.k === 'noel' || L.k === 'escrit' ? '#3a2416' : '#f6efe2', { roughness: .9 }), 0, h + .15, 0, g, false);
    const rod = M('#5a3a22'); add(new T.BoxGeometry(w, .3, .08), rod, 0, .15, -d / 2 + .04, g, false); add(new T.BoxGeometry(w, .3, .08), rod, 0, .15, d / 2 - .04, g, false); add(new T.BoxGeometry(.08, .3, d), rod, -w / 2 + .04, .15, 0, g, false); add(new T.BoxGeometry(.08, .3, d), rod, w / 2 - .04, .15, 0, g, false);
    /* vigas no teto */
    for (let x = -w / 2 + 2; x < w / 2; x += 4) add(new T.BoxGeometry(.3, .35, d), madeira, x, h - .18, 0, g, false);
    /* janelas com neve lá fora */
    const jm = new T.MeshBasicMaterial({ map: texJanela, toneMapped: false });
    for (const jx of [-w * .3, w * .3]) { const j = add(new T.PlaneGeometry(2.2, 2.2), jm, jx, h * .52, -d / 2 + .02, g, false); add(new T.BoxGeometry(2.6, .14, .3), madeira, jx, h * .52 - 1.15, -d / 2 + .12, g, false); }
    /* guirlanda com luzinhas em volta */
    const gm = M('#1f5a32', { roughness: .9 });
    for (const [ax, az, len, rot] of [[0, -d / 2 + .25, w, 0], [-w / 2 + .25, 0, d, Math.PI / 2], [w / 2 - .25, 0, d, Math.PI / 2]]) { const gg = add(new T.CylinderGeometry(.16, .16, len, 8), gm, ax, h - .6, az, g, false); gg.rotation.z = Math.PI / 2; gg.rotation.y = rot;
      for (let k = 0; k < len / 1.2; k++) { const u = -len / 2 + .6 + k * 1.2; add(new T.SphereGeometry(.08, 8, 6), brilhoB(corL[k % 5]), ax + (rot ? 0 : u), h - .78, az + (rot ? u : 0), g, false); } }
    /* porta de saída (parede +z) */
    add(new T.BoxGeometry(1.8, 2.8, .14), M('#4a2414'), 0, 1.4, d / 2 - .05, g, false); add(new T.SphereGeometry(.09, 8, 6), dourado, .6, 1.3, d / 2 - .16, g, false);
    const ps = placaA(L.pai ? '⬅ SALA' : '🚪 VILA', 1.8, .5, '#ffe9b0', '#1f4a32', g); ps.position.set(0, 3.15, d / 2 - .14); ps.rotation.y = Math.PI;
    add(new T.TorusGeometry(.4, .11, 8, 18), M('#1f5a32'), 0, 2.2, d / 2 - .2, g, false);
    /* tapete */
    if (L.piso !== 'gelo') { const tp = add(new T.CircleGeometry(Math.min(w, d) * .15, 32), M(L.par[2] || '#c4242f', { roughness: 1 }), 0, .02, d * .12, g, false); tp.rotation.x = -Math.PI / 2; tp.scale.x = 1.4; }
    /* anfitrião */
    if (L.host) { const du = criaDuende(L.host[1]); const r = rotuloNome(L.host[0]); r.position.y = 2.2; du.add(r); g.add(du); L.du = du; du.position.set(0, 0, -d / 2 + 2.2); }
    MOVEIS[L.k] ? MOVEIS[L.k](L, g) : moveisCasinha(L, g);
    return g; }

  /* ---------- móveis de cada lugar ---------- */
  const cores = ['#c4242f', '#2f8a3a', '#2a5ab0', '#e0a020', '#8a3aa0', '#e86a20'];
  function balcao(L, g, x, z, w, cor = '#7a4a2a', tampo = '#e8d8b8') { add(new T.BoxGeometry(w, 1.05, 1), M(cor), x, .52, z, g); add(new T.BoxGeometry(w + .2, .1, 1.2), M(tampo, { roughness: .4 }), x, 1.1, z, g); L.solido(x, z, w + .3, 1.3); }
  function estante(L, g, x, z, w, h, rot, itens) { const e = new T.Group(); e.position.set(x, 0, z); e.rotation.y = rot; g.add(e); const mad = M('#6b4528'); add(new T.BoxGeometry(w, h, .6), M('#5a3a22'), 0, h / 2, -.1, e);
    for (let y = .5; y < h; y += 1.1) { add(new T.BoxGeometry(w, .08, .7), mad, 0, y, 0, e, false); if (itens) itens(e, y, w); }
    const giroA = Math.abs(Math.sin(rot)) > .5; L.solido(x, z, giroA ? .9 : w + .2, giroA ? w + .2 : .9); return e; }
  const caixinhas = (e, y, w) => { for (let x = -w / 2 + .35; x < w / 2 - .2; x += .5) { const hh = .3 + r0() * .45; add(new T.BoxGeometry(.38, hh, .38), M(cores[(r0() * 6) | 0], { roughness: .6 }), x, y + .05 + hh / 2, 0, e, false); } };
  const MOVEIS = {
    brinq(L, g) { balcao(L, g, 0, -L.d / 2 + 3.4, 5, '#9b1b2a');
      estante(L, g, -L.w / 2 + .5, -1, 7, 3.6, Math.PI / 2, (e, y, w) => { for (let x = -w / 2 + .5; x < w / 2; x += .9) { const k = (r0() * 3) | 0; if (k === 0) { add(new T.SphereGeometry(.22, 12, 10), M(cores[(r0() * 6) | 0], { roughness: .3 }), x, y + .27, 0, e, false); } else if (k === 1) { add(new T.BoxGeometry(.5, .4, .4), M(cores[(r0() * 6) | 0]), x, y + .24, 0, e, false); add(new T.SphereGeometry(.1, 8, 6), dourado, x, y + .5, 0, e, false); } else { const u = add(new T.SphereGeometry(.2, 12, 10), M('#a8743a'), x, y + .25, 0, e, false); add(new T.SphereGeometry(.13, 10, 8), M('#a8743a'), x, y + .55, 0, e, false); } } });
      estante(L, g, L.w / 2 - .5, -1, 7, 3.6, -Math.PI / 2, caixinhas);
      /* trenzinho de brinquedo rodando no chão */
      const tr = new T.Group(); g.add(tr); L.trem = tr; const tl = add(new T.TorusGeometry(1.8, .06, 6, 40), M('#3a3a44'), 3.5, .05, 1.5, g, false); tl.rotation.x = Math.PI / 2;
      for (let i = 0; i < 4; i++) { const v = new T.Group(); tr.add(v); add(new T.BoxGeometry(.5, .35, .32), M(i ? cores[i] : '#c4242f'), 0, .25, 0, v); if (!i) add(new T.CylinderGeometry(.08, .1, .3, 8), ferro, .15, .55, 0, v); v.userData.i = i; }
      L.solidoR(3.5, 1.5, 2.1);
      /* piões e ursinhos */
      L.pioes = [-4.5, -2.2].map(x => { const p = add(new T.ConeGeometry(.35, .5, 12), M(x < 0 ? '#e0a020' : '#2a5ab0', { roughness: .3 }), x, .3, 3.2, g); p.rotation.x = Math.PI; return p; });
      for (const [x, z] of [[-5.5, 4.6], [5.6, 4.4]]) { const u = new T.Group(); u.position.set(x, 0, z); g.add(u); add(new T.SphereGeometry(.55, 14, 12), M('#a8743a', { roughness: 1 }), 0, .55, 0, u); add(new T.SphereGeometry(.38, 14, 12), M('#a8743a', { roughness: 1 }), 0, 1.3, 0, u); for (const s of [-1, 1]) add(new T.SphereGeometry(.14, 10, 8), M('#a8743a'), s * .28, 1.6, 0, u); L.solidoR(x, z, .7); }
      L.estacao = { x: 0, z: -L.d / 2 + 4.6, txt: '🧸 Jogo da memória com o Seu Pião', faz: () => jogoMemoria(L) }; },
    lanche(L, g) { balcao(L, g, 0, -L.d / 2 + 3.2, 6, '#c4242f', '#f6efe2');
      for (let i = 0; i < 5; i++) { const x = -2.4 + i * 1.2; add(new T.CylinderGeometry(.18, .14, .3, 10), M('#ffffff'), x, 1.3, -L.d / 2 + 3.1, g, false); add(new T.CylinderGeometry(.16, .16, .03, 10), M('#5a2a10'), x, 1.44, -L.d / 2 + 3.1, g, false); }
      add(new T.BoxGeometry(3, 1.4, .1), M('#2a1a12'), 0, 3.6, -L.d / 2 + .1, g, false);
      const cardapio = placaA('☕ 🍪 🧁 🥛 🍩', 3, 1, '#ffe9b0', '#2a1a12', g); cardapio.position.set(0, 3.6, -L.d / 2 + .17);
      for (const [x, z] of [[-4, 1], [4, 1], [-4, 4], [4, 4]]) { add(new T.CylinderGeometry(.9, .9, .08, 20), M('#ffffff'), x, .95, z, g); add(new T.CylinderGeometry(.08, .08, .9, 8), ferro, x, .47, z, g); for (const s of [-1, 1]) { add(new T.CylinderGeometry(.35, .35, .1, 14), M('#c4242f'), x + s * 1.3, .55, z, g); add(new T.CylinderGeometry(.05, .05, .5, 6), ferro, x + s * 1.3, .27, z, g); }
        add(new T.CylinderGeometry(.14, .11, .25, 10), M('#ffffff'), x, 1.12, z, g, false); L.solidoR(x, z, 1); }
      L.vapor = [-2.4, 0, 2.4].map(x => halo('#ffffff', .6, x, 1.7, -L.d / 2 + 3.1, g, .35));
      L.estacao = { x: 0, z: -L.d / 2 + 4.4, txt: '☕ Atender os pedidos com a Dona Canela', faz: () => jogoPedido(L) }; },
    super(L, g) { for (const x of [-5, 0, 5]) { const e = estante(L, g, x, -1, 3, 2.8, 0, caixinhas); const e2 = new T.Group(); e2.position.set(0, 0, -.8); e.add(e2); for (let y = .5; y < 2.8; y += 1.1) caixinhas(e2, y, 3); L.solido(x, -1.4, 3.2, 1.8); }
      estante(L, g, 0, -L.d / 2 + .6, 10, 3.2, 0, (e, y, w) => { for (let x = -w / 2 + .4; x < w / 2; x += .55) add(new T.SphereGeometry(.2, 10, 8), M(['#c4242f', '#e0c020', '#e86a20', '#2f8a3a'][(r0() * 4) | 0], { roughness: .5 }), x, y + .25, 0, e, false); });
      balcao(L, g, -5.5, 4, 2.6, '#2a5ab0'); add(new T.BoxGeometry(.6, .5, .4), M('#222'), -5.5, 1.4, 4, g, false);
      for (const [x, z] of [[3, 4.4], [5, 4.6]]) { const c = new T.Group(); c.position.set(x, 0, z); c.rotation.y = .4; g.add(c); add(new T.BoxGeometry(1, .6, .7), M('#c0c6d0', { metalness: .6, roughness: .3, wireframe: false }), 0, .8, 0, c); for (const [a, b] of [[-.4, -.3], [.4, -.3], [-.4, .3], [.4, .3]]) add(new T.SphereGeometry(.08, 6, 6), ferro, a, .1, b, c, false); add(new T.CylinderGeometry(.03, .03, .8, 6), ferro, .5, 1, 0, c).rotation.x = Math.PI / 2; L.solidoR(x, z, .7); }
      L.du.position.set(-5.5, 0, 5.3); L.estacao = { x: -5.5, z: 2.8, txt: '🛒 Fazer as compras da Dona Ameixa', faz: () => jogoMercado(L) }; },
    escola(L, g) { const q = add(new T.PlaneGeometry(6, 3), new T.MeshStandardMaterial({ map: texQuadro, roughness: .9 }), 0, 3, -L.d / 2 + .05, g, false);
      add(new T.BoxGeometry(2, .9, 1), M('#7a4a2a'), -4, .45, -L.d / 2 + 2, g); L.solido(-4, -L.d / 2 + 2, 2.2, 1.2); add(new T.SphereGeometry(.18, 10, 8), M('#c4242f'), -4.5, 1, -L.d / 2 + 2, g, false);
      L.alunos = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const x = -3.6 + c * 3.6, z = -.6 + r * 2.8; add(new T.BoxGeometry(1.4, .1, .9), M('#c89a5a'), x, .8, z, g); for (const s of [-1, 1]) add(new T.BoxGeometry(.08, .8, .8), M('#7a4a2a'), x + s * .6, .4, z, g, false); L.solido(x, z, 1.6, 1.1);
        if ((r + c) % 2 === 0) { const al = criaDuende(cores[(r * 3 + c) % 6]); al.scale.setScalar(.7); al.position.set(x, 0, z + .8); al.rotation.y = Math.PI; g.add(al); L.alunos.push(al); } }
      for (let i = 0; i < 6; i++) { const lt = add(new T.BoxGeometry(.6, .6, .6), M(cores[i], { roughness: .5 }), L.w / 2 - .7, .3 + (i % 3) * .6, -2 + ((i / 3) | 0) * .7, g); }
      L.solido(L.w / 2 - .7, -1.6, .8, 1.6);
      L.du.position.set(1.5, 0, -L.d / 2 + 1.8); L.estacao = { x: 1.5, z: -L.d / 2 + 3, txt: '✏️ Aula de sequências com a Professora Pinha', faz: () => jogoPadrao(L) }; },
    correio(L, g) { balcao(L, g, 0, -L.d / 2 + 3, 6, '#2a4a9a');
      for (let i = 0; i < 3; i++) { const t = trenoMini(['#c4242f', '#2f8a3a', '#2a5ab0'][i]); t.position.set(-5 + i * 5, 0, 1.2); g.add(t); L.solido(-5 + i * 5, 1.2, 2.6, 1.4); }
      for (let i = 0; i < 8; i++) { const s = add(new T.SphereGeometry(.45, 10, 8), M('#c8a870', { roughness: 1 }), -L.w / 2 + 1 + (i % 2) * .9, .4, -3 + i * .6, g); s.scale.y = .8; }
      L.solido(-L.w / 2 + 1.4, -1, 2, 5.4);
      estante(L, g, L.w / 2 - .5, -1, 6, 3.4, -Math.PI / 2, (e, y, w) => { for (let x = -w / 2 + .3; x < w / 2; x += .35) add(new T.BoxGeometry(.28, .2, .02), M('#fff8ea'), x, y + .15, .1, e, false); });
      /* cartinhas voando na esteira */
      L.cartas = []; const es = add(new T.BoxGeometry(6, .12, .8), M('#333844'), 0, 1.6, -L.d / 2 + 1.2, g, false); for (let i = 0; i < 6; i++) { const c = add(new T.BoxGeometry(.5, .04, .34), M('#fff8ea'), 0, 1.7, -L.d / 2 + 1.2, g, false); add(new T.BoxGeometry(.1, .05, .1), M('#c4242f'), .15, .02, 0, c, false); L.cartas.push(c); }
      L.estacao = { x: 0, z: -L.d / 2 + 4.2, txt: '✉️ Separar as cartinhas com o Carteiro Selinho', faz: () => jogoCorreio(L) }; },
    pista(L, g) { /* arquibancada e borda */ const bm = M('#ffffff', { roughness: .6 });
      for (const [x, z, w, d] of [[0, -L.d / 2 + .6, L.w - 1, .3], [-L.w / 2 + .6, 0, .3, L.d - 1], [L.w / 2 - .6, 0, .3, L.d - 1]]) add(new T.BoxGeometry(w, .9, d), bm, x, .45, z, g);
      for (let i = 0; i < 3; i++) add(new T.BoxGeometry(L.w - 2, .4, .9), M(cores[i * 2]), 0, 1.4 + i * .5, -L.d / 2 + .1 - i * 0, g, false);
      add(new T.BoxGeometry(.2, 3, 6), M('#2a5ab0'), -L.w / 2 + .3, 2.5, 0, g, false);
      L.patin = []; for (let i = 0; i < 3; i++) { const p = criaDuende(cores[i + 2]); g.add(p); L.patin.push(p); }
      for (let i = 0; i < 6; i++) { const b = add(new T.SphereGeometry(.4, 12, 10), brilhoB(corL2[i % 3]), -L.w / 2 + 3 + i * 4, L.h - 1, (i % 2 ? -3 : 3), g, false); }
      L.du.position.set(-L.w / 2 + 3, 0, L.d / 2 - 3); L.estacao = { x: -L.w / 2 + 3, z: L.d / 2 - 1.8, txt: '⛸️ Corrida dos flocos de neve!', faz: () => jogoFlocos(L) }; },
    noel(L, g) { /* lareira grande com meias */ const lx = 0, lz = -L.d / 2 + .9; add(new T.BoxGeometry(6, 4.4, 1.6), texTijoloM, lx, 2.2, lz, g); add(new T.BoxGeometry(6.6, .3, 2), M('#f2efe6'), lx, 4.5, lz + .1, g);
      add(new T.BoxGeometry(2.8, 2, .3), M('#120806'), lx, 1, lz + .72, g, false); L.fogo = [0, 1, 2].map(i => add(new T.ConeGeometry(.4 - i * .08, 1.2 - i * .2, 8), brilhoB(['#ff7a1a', '#ffb02a', '#ffe07a'][i]), lx - .6 + i * .6, .6, lz + .5, g, false)); halo('#ff9a3a', 4, lx, 1, lz + 1.2, g, .55); L.solido(lx, lz, 6.6, 2);
      L.meiasG = new T.Group(); L.meiasG.position.set(lx, 4.2, lz + 1.05); g.add(L.meiasG);
      /* árvore enorme para enfeitar */
      const av = new T.Group(); av.position.set(-L.w / 2 + 3.6, 0, -1.5); g.add(av); L.arv = av; const vm = M('#1f5a32', { roughness: .9 });
      for (let i = 0; i < 4; i++) add(new T.ConeGeometry(2.4 - i * .5, 2, 14), vm, 0, 1.6 + i * 1.3, 0, av); add(new T.CylinderGeometry(.3, .35, 1, 8), madeira, 0, .5, 0, av); L.solidoR(av.position.x, av.position.z, 2.4);
      L.enfeites = new T.Group(); av.add(L.enfeites);
      /* poltrona do Noel e mesinha do leite */
      const pt = new T.Group(); pt.position.set(4.6, 0, -2.6); pt.rotation.y = -.6; g.add(pt); add(new T.BoxGeometry(2, .8, 1.8), M('#9b1b2a'), 0, .5, 0, pt); add(new T.BoxGeometry(2, 1.8, .4), M('#9b1b2a'), 0, 1.3, -.7, pt); for (const s of [-1, 1]) add(new T.BoxGeometry(.4, 1.1, 1.8), M('#7a1418'), s * .9, .7, 0, pt); L.solidoR(4.6, -2.6, 1.3);
      add(new T.CylinderGeometry(.7, .7, .08, 16), madeira, 2.4, .9, -.6, g); add(new T.CylinderGeometry(.08, .08, .9, 8), madeira, 2.4, .45, -.6, g); L.leite = new T.Group(); L.leite.position.set(2.4, .95, -.6); g.add(L.leite); add(new T.CylinderGeometry(.12, .1, .3, 10), M('#ffffff'), 0, .15, 0, L.leite, false); add(new T.CylinderGeometry(.3, .3, .03, 14), M('#e8e2d8'), .3, .02, .1, L.leite, false); L.solidoR(2.4, -.6, .8);
      if (S.etapa >= 8) { const n = criaNoel(); n.position.set(4.6, .35, -2.4); n.rotation.y = -.6; g.add(n); L.noelP = n; L.du.position.set(-1.6, 0, 1); } else L.du.position.set(-1.6, 0, -L.d / 2 + 2.6);
      /* porta do escritório (parede leste) */
      add(new T.BoxGeometry(.14, 2.8, 1.8), M('#4a2414'), L.w / 2 - .05, 1.4, 3, g, false); const pl = placaA('📚 ESCRITÓRIO', 2.4, .55, '#ffe9b0', '#3a0f14', g); pl.position.set(L.w / 2 - .12, 3.2, 3); pl.rotation.y = -Math.PI / 2;
      for (const [x, z] of [[-L.w / 2 + 1, L.d / 2 - 2], [L.w / 2 - 1, -L.d / 2 + 1.5]]) { add(new T.CylinderGeometry(.18, .18, 2.4, 10), M('#f2efe6'), x, 1.2, z, g); add(new T.ConeGeometry(.3, .5, 10), brilhoB('#ffd27a'), x, 2.6, z, g, false); }
      L.estacoes = [{ x: -L.w / 2 + 3.6, z: 1.6, txt: '🎄 Enfeitar a árvore do Papai Noel', faz: () => jogoArvore(L) },
        { x: 2.4, z: .6, txt: '🥛 Deixar leite e biscoito para o Noel', faz: () => deixaLeite(L) },
        { x: L.w / 2 - 1.4, z: 3, txt: '📚 Entrar no escritório do Papai Noel', faz: () => entra(LG.escrit) },
        { x: L.du.position.x, z: L.du.position.z + 1.2, txt: S.etapa >= 8 ? '🎅 Falar com o Papai Noel' : '💬 Falar com o Tilim', faz: () => falaTilim(L) }];
      atualizaMeias(); },
    escrit(L, g) { /* paredes de livros (instanciados) */ const livro = new T.BoxGeometry(.14, .5, .4), nL = 420, iL = new T.InstancedMesh(livro, M('#ffffff', { roughness: .8 }), nL); const o = new T.Object3D(), c = new T.Color(); let k = 0;
      const prat = (x0, z0, rot, w) => { const e = estante(L, g, x0, z0, w, 4.6, rot); for (let y = .5; y < 4.4 && k < nL; y += 1.1) for (let u = -w / 2 + .15; u < w / 2 - .1 && k < nL; u += .17) { if (r0() < .1) continue; const hh = .38 + r0() * .2; o.position.set(x0 + Math.cos(rot) * u, y + .05 + hh / 2, z0 - Math.sin(rot) * u); o.rotation.set(0, rot, (r0() - .5) * .1); o.scale.set(1, hh / .5, 1); o.updateMatrix(); iL.setMatrixAt(k, o.matrix); c.set(['#7a1b22', '#1f4a32', '#2a3a7a', '#6b4528', '#c49a3a', '#4a2a5a'][(r0() * 6) | 0]); iL.setColorAt(k, c); k++; } };
      prat(-L.w / 2 + .5, -.5, Math.PI / 2, 9); prat(L.w / 2 - .5, -.5, -Math.PI / 2, 9); prat(-4.5, -L.d / 2 + .5, 0, 5); prat(4.5, -L.d / 2 + .5, 0, 5); iL.count = k; iL.castShadow = true; g.add(iL); iL.instanceMatrix.needsUpdate = true;
      /* mesa com o Livro da Lista, globo e pena */
      add(new T.BoxGeometry(3.4, .14, 1.6), madeira, 0, 1.1, -1.6, g); for (const [a, b] of [[-1.5, -.6], [1.5, -.6], [-1.5, .6], [1.5, .6]]) add(new T.BoxGeometry(.14, 1.1, .14), madeira, a, .55, -1.6 + b, g, false); L.solido(0, -1.6, 3.6, 1.8);
      L.livro = new T.Group(); L.livro.position.set(0, 1.2, -1.5); g.add(L.livro); add(new T.BoxGeometry(1.2, .14, .8), M('#7a1b22'), 0, .07, 0, L.livro); add(new T.BoxGeometry(1.1, .06, .72), M('#fff6e0'), 0, .16, 0, L.livro, false); L.livroH = halo('#ffd76a', 2.4, 0, .4, 0, L.livro, .6);
      L.globo = add(new T.SphereGeometry(.4, 16, 12), M('#3a7ab8', { roughness: .4 }), 1.2, 1.6, -1.9, g); add(new T.CylinderGeometry(.06, .1, .3, 8), dourado, 1.2, 1.2, -1.9, g, false);
      add(new T.CylinderGeometry(.02, .04, .5, 6), M('#ffffff'), -1.1, 1.4, -1.4, g, false).rotation.z = .5;
      const pol = new T.Group(); pol.position.set(0, 0, -3); g.add(pol); add(new T.BoxGeometry(1.4, .7, 1.2), M('#9b1b2a'), 0, .45, 0, pol); add(new T.BoxGeometry(1.4, 1.8, .3), M('#9b1b2a'), 0, 1.2, -.5, pol);
      L.estacoes = [{ x: 0, z: -.2, txt: '📖 Abrir o Livro da Lista dos Bonzinhos', faz: () => abreLivro(L) }, { x: -L.w / 2 + 1.6, z: 2.5, txt: '📚 Ler uma historinha', faz: () => historinha() }]; }
  };
  const corL2 = ['#ff4a4a', '#ffd24a', '#4ac8ff']; const corL = ['#ff4a4a', '#ffd24a', '#4aff8a', '#4ac8ff', '#ff8af0'];
  function trenoMini(cor) { const t = new T.Group(); const m = M(cor, { roughness: .4 }); add(new T.BoxGeometry(2.2, .7, 1.1), m, 0, .7, 0, t); add(new T.BoxGeometry(.3, 1.2, 1.1), m, -1, 1, 0, t); for (const s of [-1, 1]) { add(new T.BoxGeometry(2.6, .08, .08), dourado, 0, .15, s * .45, t, false); add(new T.TorusGeometry(.25, .04, 6, 12, Math.PI), dourado, 1.3, .4, s * .45, t, false).rotation.z = -Math.PI / 2; } const sac = add(new T.SphereGeometry(.45, 10, 8), M('#c8a870', { roughness: 1 }), -.3, 1.3, 0, t); return t; }
  function moveisCasinha(L, g) { const rr = rng(L.casinha * 31 + 5), cm = M(L.par[2] === '#ffffff' ? '#c4242f' : L.par[2]);
    /* cama, mesinha, lareira pequena, poltrona, arvorezinha, baú */
    const cama = new T.Group(); cama.position.set(-L.w / 2 + 1.4, 0, -L.d / 2 + 1.8); g.add(cama); add(new T.BoxGeometry(2, .5, 3), madeira, 0, .3, 0, cama); add(new T.BoxGeometry(1.9, .25, 2.9), M('#ffffff'), 0, .65, 0, cama); add(new T.BoxGeometry(1.9, .1, 2), cm, 0, .8, .45, cama, false); add(new T.BoxGeometry(1.2, .25, .5), M('#fff8ea'), 0, .85, -1.1, cama, false); L.solido(cama.position.x, cama.position.z, 2.2, 3.2);
    add(new T.BoxGeometry(3, 2.6, 1), texTijoloM, L.w / 2 - 2.4, 1.3, -L.d / 2 + .6, g); add(new T.BoxGeometry(1.4, 1, .2), M('#120806'), L.w / 2 - 2.4, .6, -L.d / 2 + 1.05, g, false); L.fogo = [add(new T.ConeGeometry(.3, .7, 8), brilhoB('#ff9a2a'), L.w / 2 - 2.4, .4, -L.d / 2 + 1, g, false)]; halo('#ff9a3a', 2.4, L.w / 2 - 2.4, .6, -L.d / 2 + 1.4, g, .5); L.solido(L.w / 2 - 2.4, -L.d / 2 + .6, 3.2, 1.2);
    add(new T.CylinderGeometry(.8, .8, .08, 16), madeira, 1, .8, 0, g); add(new T.CylinderGeometry(.08, .08, .8, 6), madeira, 1, .4, 0, g); L.solidoR(1, 0, .9);
    const av = new T.Group(); av.position.set(-L.w / 2 + 1.2, 0, 2.6); g.add(av); for (let i = 0; i < 3; i++) add(new T.ConeGeometry(.9 - i * .22, 1, 10), M('#1f5a32'), 0, .9 + i * .6, 0, av); add(new T.OctahedronGeometry(.2), brilhoB('#ffd24a'), 0, 2.4, 0, av, false); for (let i = 0; i < 6; i++) add(new T.SphereGeometry(.08, 6, 6), brilhoB(corL[i % 5]), Math.cos(i) * .6, 1 + (i % 3) * .5, Math.sin(i) * .6, av, false); L.solidoR(av.position.x, av.position.z, 1);
    const bau = add(new T.BoxGeometry(1.4, .8, .8), M('#7a4a2a'), L.w / 2 - 1, .4, 2.2, g); add(new T.BoxGeometry(1.45, .08, .85), dourado, L.w / 2 - 1, .6, 2.2, g, false); L.solido(L.w / 2 - 1, 2.2, 1.5, 1);
    const pol = new T.Group(); pol.position.set(2.6, 0, -2.2); pol.rotation.y = -.5 + rr(); g.add(pol); add(new T.BoxGeometry(1.2, .6, 1.1), cm, 0, .4, 0, pol); add(new T.BoxGeometry(1.2, 1.2, .25), cm, 0, .9, -.45, pol); L.solidoR(2.6, -2.2, .8);
    for (let i = 0; i < 3; i++) { const q = add(new T.PlaneGeometry(.9, .7), M(cores[(rr() * 6) | 0]), -2 + i * 2.2, 3.2, -L.d / 2 + .02, g, false); }
    L.du.position.set(-1, 0, -1.2);
    /* lugares onde as meias podem se esconder */
    L.esconde = [[-L.w / 2 + 1.4, -L.d / 2 + 3.8], [L.w / 2 - 2.4, -L.d / 2 + 1.8], [1, 1.2], [-L.w / 2 + 2.6, 2.6], [L.w / 2 - 1, 3.1], [3.6, -2.2], [-3, .6], [L.w / 2 - .8, -.6], [-1.6, -L.d / 2 + .9], [-L.w / 2 + .8, -.4]];
    L.estacao = { x: L.du.position.x, z: L.du.position.z + 1.1, txt: `💬 Falar com ${L.host[0]}`, faz: () => falaCasinha(L) }; }

  /* ---------- coletáveis 3D (meias, flocos, cartas) ---------- */
  function meiaMesh(cor) { const m = new T.Group(), c = M(cor, { roughness: .8 }); add(new T.BoxGeometry(.26, .5, .16), c, 0, .25, 0, m, false); add(new T.BoxGeometry(.36, .18, .16), c, .06, -.02, 0, m, false); add(new T.BoxGeometry(.3, .14, .2), M('#ffffff'), 0, .52, 0, m, false); return m; }
  function flocoMesh() { const m = new T.Group(), b = brilhoB('#e8f6ff'); for (let i = 0; i < 3; i++) add(new T.BoxGeometry(.06, .6, .06), b, 0, 0, 0, m, false).rotation.z = i * Math.PI / 3; return m; }
  function cartaMesh() { const m = new T.Group(); add(new T.BoxGeometry(.5, .34, .04), M('#fff8ea'), 0, 0, 0, m, false); add(new T.CircleGeometry(.07, 10), brilhoB('#c4242f'), 0, 0, .025, m, false); return m; }
  function poeColet(L, tipo, x, z, y, aoPegar) { const m = tipo === 'meia' ? meiaMesh(cores[(Math.random() * 6) | 0]) : tipo === 'floco' ? flocoMesh() : cartaMesh(); m.position.set(x, y, z); L.g.add(m); const h = halo(tipo === 'floco' ? '#bfe6ff' : '#ffe08a', 1.5, 0, .2, 0, m, .7); const c = { m, x: L.x + x, z: L.z + z, y, tipo, L, aoPegar, f: Math.random() * 6 }; colet.push(c); return c; }
  function limpaColet(L) { for (let i = colet.length - 1; i >= 0; i--) if (!L || colet[i].L === L) { colet[i].L.g.remove(colet[i].m); colet.splice(i, 1); } }
  const quantosColet = (L, tipo) => colet.filter(c => c.L === L && c.tipo === tipo).length;

  /* casinhas: achar as 3 meias escondidas */
  function escondeMeias(L) { limpaColet(L); L.achadas = 0; const pos = L.esconde.slice().sort(() => Math.random() - .5).slice(0, 3);
    pos.forEach(([x, z]) => poeColet(L, 'meia', x, z, .5, () => { L.achadas++; ganha('meia'); objInt(); if (L.achadas === 3) setTimeout(() => fala([{ q: L.host[0], t: `Você achou as minhas <b>3 meias</b>! Agora posso pendurar na lareira. Obrigado, ${meuNome()}! 🧦🧦🧦` }]), 700); })); }
  function falaCasinha(L) { const falta = quantosColet(L, 'meia');
    if (falta) fala([{ q: L.host[0], t: `Oi, ${meuNome()}! Bem-vindo à minha casinha! 🏠` }, { q: L.host[0], t: `O vento abriu a janela e as minhas <b>meias de Natal</b> voaram pela casa! Ainda faltam <b>${falta}</b>. Você me ajuda a achar? Procure as que brilham! ✨` }]);
    else fala([{ q: L.host[0], t: 'Obrigado pela ajuda! Quer brincar de novo? Vou esconder as meias outra vez! 🙈', op: ['🙈 Esconde!', 'Agora não'] }], k => { if (k === 0) { escondeMeias(L); objInt(); dica('🔎 Procure as 3 meias brilhando pela casa!'); } }); }

  /* pista: corrida dos flocos */
  function jogoFlocos(L) { if (quantosColet(L, 'floco')) { dica('❄️ Pegue os flocos brilhando no gelo!'); return; }
    fala([{ q: 'Treinador Gelinho', t: 'Vamos patinar! Deslize pelo gelo e pegue os <b>8 flocos de neve</b> brilhantes! ⛸️❄️' }], () => { L.flocos = 0; L.tIni = t; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.random() * .4, rx = (L.w / 2 - 3) * (.4 + Math.random() * .6), rz = (L.d / 2 - 3) * (.4 + Math.random() * .6);
        poeColet(L, 'floco', Math.cos(a) * rx, Math.sin(a) * rz, 1, () => { L.flocos++; acerto(L.flocos % 6); objInt(); if (L.flocos === 8) { const s = Math.round(t - L.tIni); setTimeout(() => { ganha('cachecol'); fala([{ q: 'Treinador Gelinho', t: `Uau! Você pegou todos em <b>${s} segundo${s === 1 ? '' : 's'}</b>! Ganhou um cachecol quentinho! 🧣` }]); fogosT = 3; }, 400); } }); } objInt(); }); }

  /* escritório: cartas voaram da mesa */
  function espalhaCartas(L) { limpaColet(L); L.cartasAch = 0; const spots = [[-5.5, 3.5], [5.6, 3.8], [-6, -4.3], [6, -4.2], [-2.6, 4.2], [3, 1.6], [-3.6, -1.2]].sort(() => Math.random() - .5).slice(0, 5);
    spots.forEach(([x, z]) => poeColet(L, 'carta', x, z, .5, () => { L.cartasAch++; acerto(L.cartasAch); objInt(); if (L.cartasAch === 5) dica('✉️ Todas as cartas! Agora abra o Livro da Lista na mesa 📖', 5000); })); }
  function abreLivro(L) { if (quantosColet(L, 'carta')) { fala([{ q: 'Tilim', t: `Opa! Ainda tem <b>${quantosColet(L, 'carta')} cartinhas</b> no chão. O Papai Noel precisa delas para abrir o livro! Procure as que brilham ✨` }]); return; }
    const nm = meuNome(); musiquinha([[523, 0], [659, 150], [784, 300], [1047, 450, .8]]);
    abrePainel(`<h2>📖 Lista dos Bonzinhos</h2><div class="nt-livro"><p>✨ Este ano, na lista dos bonzinhos ✨</p><b>${nm.replace(/[<>&]/g, '')}</b><p>ajudou o Papai Noel e todos os duendes!</p><div style="font-size:34px">⭐🎅⭐</div></div><div class="nt-acoes"><button class="v" data-f="1">Oba! 🎉</button></div>`, e => { if (e.target.closest('[data-f]')) { fechaPainel(); if (!L.livroDado) { L.livroDado = 1; ganha('gorro'); } espalhaCartas(L); objInt(); } }); }
  const HIST = [['O floquinho medroso', 'Era uma vez um floco de neve que tinha medo de cair do céu. Seus amigos disseram: "Vem com a gente!" Ele pulou, rodopiou e pousou bem no nariz de uma rena. A rena riu tanto que espirrou! E o floquinho nunca mais teve medo. ❄️🦌'],
    ['A rena que não sabia voar', 'A renazinha Pipoca tentava voar e só pulava. Um dia, ela ajudou um passarinho com frio e ficou tão feliz que... flutuou! Ela descobriu que o segredo de voar é um coração quentinho. 🦌💛'],
    ['O biscoito fujão', 'Na cozinha do Papai Noel, um biscoito de gengibre saiu correndo da bandeja! Os duendes procuraram por toda parte. Sabe onde ele estava? Dentro da meia, esperando a manhã de Natal! 🍪🧦'],
    ['O presente mais bonito', 'O Papai Noel perguntou aos duendes: qual é o presente mais bonito? Um disse "um trenzinho", outro "uma boneca". O mais pequeno disse: "um abraço!". E todo mundo se abraçou. 🤗🎁']];
  function historinha() { const [ti, tx] = HIST[(Math.random() * HIST.length) | 0]; abrePainel(`<h2>📚 ${ti}</h2><div class="nt-livro" style="text-align:left"><p>${tx}</p></div><div class="nt-acoes"><button data-o="1">📚 Outra!</button><button class="c" data-f="1">Fechar</button></div>`, e => { if (e.target.closest('[data-f]')) fechaPainel(); else if (e.target.closest('[data-o]')) historinha(); }); }

  /* casa do Noel: árvore, leite e meias na lareira */
  function atualizaMeias() { const L = LG.noel; if (!L.meiasG) return; L.meiasG.clear(); const n = Math.min(10, Math.max(3, S.col.meia)); for (let i = 0; i < n; i++) { const m = meiaMesh(cores[i % 6]); m.rotation.z = Math.PI; m.scale.setScalar(1.6); m.position.set(-2.7 + i * (5.4 / Math.max(1, n - 1)), -.1, 0); L.meiasG.add(m); } }
  function decoraArvore3D(L, lista) { L.enfeites.clear(); const CO = { '🔴': '#e03030', '🟡': '#f0c020', '🔵': '#3070e0', '🟣': '#9a40d0', '⭐': '#ffd24a', '🔔': '#d7a640' }; const P = [[1.4, 1.3, .3], [-1.2, 1.5, 1.4], [.4, 2.8, 1.5], [-1, 2.9, -.8], [.8, 4, -.2], [-.5, 4.3, 1]];
    lista.forEach((e, i) => { const [x, y, a] = P[i]; add(new T.SphereGeometry(.24, 12, 10), brilhoB(CO[e] || '#ffffff'), Math.cos(a) * (2.1 - y * .3), y, Math.sin(a) * (2.1 - y * .3) + .3, L.enfeites, false); });
    if (lista.length >= 6) { add(new T.OctahedronGeometry(.45), brilhoB('#ffd24a'), 0, 6.4, 0, L.enfeites, false); halo('#ffd24a', 3, 0, 6.4, 0, L.enfeites, .8); } }
  function jogoArvore(L) { const OR = ['🔴', '🟡', '🔵', '🟣', '⭐', '🔔']; let lista = [];
    const desenha = () => abrePainel(`<h2>🎄 Enfeitar a árvore</h2><p>Toque nos enfeites para pendurar! Faltam <b>${6 - lista.length}</b>.</p>
      <div class="nt-arv">${[0, 1, 2, 3, 4, 5].map(i => `<span style="--i:${i}">${lista[i] || '◌'}</span>`).join('')}<em>${lista.length >= 6 ? '⭐' : ''}</em></div>
      <div class="nt-grade">${OR.map(o => `<button data-o="${o}">${o}</button>`).join('')}</div><div class="nt-acoes"><button class="c" data-f="1">Fechar</button></div>`, e => {
        const b = e.target.closest('button'); if (!b) return; if (b.dataset.f) { fechaPainel(); return; } if (b.dataset.o && lista.length < 6) { lista.push(b.dataset.o); acerto(lista.length); decoraArvore3D(L, lista);
          if (lista.length === 6) { desenha(); setTimeout(() => { fechaPainel(); ganha('presente'); fala([{ q: 'Tilim', t: 'Que árvore linda! O Papai Noel vai adorar! Aqui, um presente para você! 🎁' }]); }, 1100); } else desenha(); } });
    desenha(); }
  function deixaLeite(L) { if (S.col.biscoito < 1) { fala([{ q: 'Tilim', t: 'O Papai Noel adora <b>leite com biscoito</b> 🥛🍪! Você ainda não tem biscoito... Ganhe um na <b>Lanchonete</b> da praça e volte aqui!' }]); return; }
    S.col.biscoito--; salva(); mostraCol(); const b = add(new T.CylinderGeometry(.12, .12, .04, 12), M('#b0703a'), .3, .06, .1, L.leite, false); setTimeout(() => L.leite.remove(b), 4000);
    flash(.9, 500); setTimeout(() => { flash(0, 900); sino(1568, .6, .05); ganha('presente'); fala([{ q: 'Tilim', t: 'Psiu! Enquanto você piscava, o Papai Noel passou, comeu o biscoito e deixou um <b>presente</b>! Ho ho ho! 🎅🎁' }]); }, 600); }
  function falaTilim(L) { if (L.noelP) fala([{ q: 'Papai Noel', t: `Ho ho ho! ${meuNome()}! Obrigado por me salvar! 🎅` }, { q: 'Papai Noel', t: 'Fique à vontade na minha casa! Enfeite a árvore, deixe um biscoitinho... e espie o meu escritório! 📚' }]);
    else fala([{ q: 'Tilim', t: `Olá, ${meuNome()}! Eu sou o Tilim, o ajudante da Casa do Papai Noel. 🎄` }, { q: 'Tilim', t: S.etapa < 8 ? 'O Papai Noel sumiu! Enquanto procuramos, você pode <b>enfeitar a árvore</b> e deixar <b>leite com biscoito</b>. Ele vai adorar quando voltar!' : 'Enfeite a árvore, deixe biscoitos e visite o escritório! 📚' }]); }

  /* ---------- jogos de painel ---------- */
  function jogoMemoria(L) { const BR = ['🧸', '🚂', '🪀', '⚽', '🪁', '🎨', '🤖', '🦄'].sort(() => Math.random() - .5).slice(0, 4); const C = BR.concat(BR).sort(() => Math.random() - .5).map(e => ({ e, ok: 0 })); let ab = [], trava = false, jog = 0;
    const desenha = () => abrePainel(`<h2>🧸 Jogo da memória</h2><p>Ache os pares de brinquedos iguais!</p><div class="nt-grade nt-mem">${C.map((c, i) => `<button data-i="${i}" class="${c.ok ? 'par' : ''} ${ab.includes(i) || c.ok ? 'vira' : ''}">${ab.includes(i) || c.ok ? c.e : '🎁'}</button>`).join('')}</div><div class="nt-acoes"><button class="c" data-f="1">Fechar</button></div>`, e => {
      const b = e.target.closest('button'); if (!b) return; if (b.dataset.f) { fechaPainel(); return; } const i = +b.dataset.i; if (isNaN(i) || trava || C[i].ok || ab.includes(i)) return; ab.push(i); tone(500 + ab.length * 100, .08, 'triangle', .03); desenha();
      if (ab.length === 2) { jog++; const [a, c] = ab; if (C[a].e === C[c].e) { C[a].ok = C[c].ok = 1; ab = []; acerto(C.filter(q => q.ok).length / 2); setTimeout(desenha, 250); if (C.every(q => q.ok)) setTimeout(() => { fechaPainel(); ganha('presente'); fala([{ q: 'Seu Pião', t: 'Que memória de duende! Achou todos os pares! Leve este presente! 🎁' }]); }, 700); }
        else { trava = true; setTimeout(() => { ab = []; trava = false; desenha(); }, 900); } } });
    desenha(); }
  function jogoPedido(L) { const MENU = ['☕', '🍪', '🧁', '🥛', '🍩', '🍫']; let ronda = 0, ped = [], bandeja = [];
    const novo = () => { const n = ronda + 1; ped = MENU.slice().sort(() => Math.random() - .5).slice(0, n); bandeja = []; };
    const desenha = (msg = '') => abrePainel(`<h2>☕ Lanchonete — cliente ${ronda + 1} de 3</h2><div class="nt-pedido"><span class="nt-cli">${['🧝', '🦌', '⛄'][ronda]}</span><div class="nt-balao">Eu quero: ${ped.map(p => `<b class="${bandeja.includes(p) ? 'ok' : ''}">${p}</b>`).join(' ')}</div></div><p>${msg || 'Toque nas comidas que o cliente pediu!'}</p>
      <div class="nt-grade">${MENU.map(m => `<button data-m="${m}" class="${bandeja.includes(m) ? 'sel' : ''}">${m}</button>`).join('')}</div><div class="nt-acoes"><button class="c" data-f="1">Fechar</button></div>`, e => {
        const b = e.target.closest('button'); if (!b) return; if (b.dataset.f) { fechaPainel(); return; } const m = b.dataset.m; if (!m || bandeja.includes(m)) return;
        if (!ped.includes(m)) { errou(); desenha('Hmm, isso não está no pedido! 🤔'); return; } bandeja.push(m); acerto(bandeja.length);
        if (bandeja.length === ped.length) { desenha('😋 Hummm! Obrigado!'); setTimeout(() => { ronda++; if (ronda >= 3) { fechaPainel(); ganha('biscoito', 2); fala([{ q: 'Dona Canela', t: 'Você é um ótimo garçom! Leve 2 biscoitos fresquinhos! 🍪🍪 (O Papai Noel adora biscoito...)' }]); } else { novo(); desenha(); } }, 900); } else desenha(); });
    novo(); desenha(); }
  function jogoMercado(L) { const PR = ['🍎', '🍌', '🥕', '🥚', '🧀', '🍞', '🍊', '🥛']; let ronda = 0, alvo, n, cesta = 0, opc;
    const novo = () => { opc = PR.slice().sort(() => Math.random() - .5).slice(0, 6); alvo = opc[(Math.random() * 6) | 0]; n = 1 + ronda + ((Math.random() * 2) | 0); cesta = 0; };
    const desenha = (msg = '') => abrePainel(`<h2>🛒 Lista de compras ${ronda + 1} de 3</h2><div class="nt-balao" style="font-size:26px">Pegue <b style="font-size:40px">${n}</b> ${alvo}<br>${'⚪'.repeat(n - cesta)}${'🟢'.repeat(cesta)}</div><p>${msg || 'Conte direitinho!'}</p>
      <div class="nt-grade">${opc.map(p => `<button data-p="${p}">${p}</button>`).join('')}</div><div class="nt-cesta">🧺 ${alvo.repeat(cesta)}</div><div class="nt-acoes"><button class="c" data-f="1">Fechar</button></div>`, e => {
        const b = e.target.closest('button'); if (!b) return; if (b.dataset.f) { fechaPainel(); return; } const p = b.dataset.p; if (!p) return; if (p !== alvo) { errou(); desenha(`Esse é outro! Procure o ${alvo}`); return; }
        cesta++; acerto(cesta); if (cesta >= n) { desenha(`${['Um', 'Dois', 'Três', 'Quatro'][n - 1]}! Muito bem! 🎉`); setTimeout(() => { ronda++; if (ronda >= 3) { fechaPainel(); ganha('doce'); fala([{ q: 'Dona Ameixa', t: 'Você contou tudo certinho! Tome um pirulito de presente! 🍭' }]); } else { novo(); desenha(); } }, 1000); } else desenha(`${cesta}...`); });
    novo(); desenha(); }
  function jogoPadrao(L) { const GR = [['🔴', '🟢'], ['⭐', '🌙'], ['🎅', '🦌', '⛄'], ['🍪', '🥛'], ['🔔', '🎁', '🔔']]; let ronda = 0, seq, resp, opc;
    const novo = () => { const g = GR[(Math.random() * GR.length) | 0].slice(), u = [...new Set(g)]; const len = g.length === 2 ? 5 : 5; seq = []; for (let i = 0; i < len; i++) seq.push(g[i % g.length]); resp = g[len % g.length]; opc = [...new Set(u.concat(['🎄', '❄️', '🍬'].sort(() => Math.random() - .5)))].slice(0, 3); if (!opc.includes(resp)) opc[2] = resp; opc.sort(() => Math.random() - .5); };
    const desenha = (msg = '') => abrePainel(`<h2>✏️ Aula ${ronda + 1} de 4: o que vem depois?</h2><div class="nt-seq">${seq.map(s => `<b>${s}</b>`).join('')}<b class="q">?</b></div><p>${msg || 'Olhe a sequência e escolha!'}</p><div class="nt-grade">${opc.map(o => `<button data-o="${o}">${o}</button>`).join('')}</div><div class="nt-acoes"><button class="c" data-f="1">Fechar</button></div>`, e => {
      const b = e.target.closest('button'); if (!b) return; if (b.dataset.f) { fechaPainel(); return; } const o = b.dataset.o; if (!o) return; if (o !== resp) { errou(); desenha('Quase! Fale a sequência em voz alta e tente de novo 😊'); return; }
      acerto(ronda + 1); seq.push(resp); desenha('⭐ Isso mesmo!'); setTimeout(() => { ronda++; if (ronda >= 4) { fechaPainel(); ganha('gorro'); (L.alunos || []).forEach(a => a.userData.feliz = 2); fala([{ q: 'Professora Pinha', t: 'Parabéns! Você é um duende-aprendiz! Aqui está o seu <b>gorro de duende</b>! 🎅' }]); } else { novo(); desenha(); } }, 1000); });
    novo(); desenha(); }
  function jogoCorreio(L) { const AN = [['🐻', '#c4242f', 'vermelho'], ['🐧', '#2f8a3a', 'verde'], ['🦊', '#2a5ab0', 'azul']]; const C = [0, 1, 2, 0, 1, 2].sort(() => Math.random() - .5).map(a => ({ a, ok: 0 })); let sel = -1;
    const desenha = (msg = '') => abrePainel(`<h2>✉️ Cartinhas para os trenós</h2><p>${msg || 'Toque numa cartinha e depois no trenó com o <b>mesmo bichinho</b>!'}</p>
      <div class="nt-grade">${C.map((c, i) => `<button data-i="${i}" class="${c.ok ? 'ok' : ''} ${sel === i ? 'sel' : ''}">✉️<i class="bx">${AN[c.a][0]}</i></button>`).join('')}</div>
      <div class="nt-sacos">${AN.map(([b, c], k) => `<button data-s="${k}" style="background:${c}"><b>🛷</b>${b}</button>`).join('')}</div><div class="nt-acoes"><button class="c" data-f="1">Fechar</button></div>`, e => {
        const b = e.target.closest('button'); if (!b) return; if (b.dataset.f) { fechaPainel(); return; } if (b.dataset.i != null) { sel = +b.dataset.i; tone(600, .06, 'triangle', .03); desenha(); return; }
        if (b.dataset.s != null) { if (sel < 0) { desenha('Primeiro escolha uma cartinha ✉️'); return; } if (C[sel].a === +b.dataset.s) { C[sel].ok = 1; sel = -1; acerto(C.filter(c => c.ok).length); if (C.every(c => c.ok)) { desenha('🛷 Todas no trenó certo!'); setTimeout(() => { fechaPainel(); ganha('presente'); fala([{ q: 'Carteiro Selinho', t: 'As cartinhas vão chegar rapidinho! Obrigado, carteiro-ajudante! 🎁' }]); }, 800); } else desenha('Isso! Próxima cartinha!'); } else { errou(); desenha('Esse trenó é de outro bichinho! 🤔'); } } });
    desenha(); }

  /* ---------- entrar e sair ---------- */
  function objInt() { if (!dentro) return; const L = dentro; let t2 = `${L.ic} ${L.nome}`;
    if (L.casinha) { const f = quantosColet(L, 'meia'); t2 += f ? ` — ache as meias: ${3 - f}/3 🧦` : ' — todas as meias achadas! 🧦'; }
    else if (L.k === 'pista' && quantosColet(L, 'floco')) t2 += ` — flocos: ${L.flocos}/8 ❄️`;
    else if (L.k === 'escrit') { const f = quantosColet(L, 'carta'); t2 += f ? ` — cartas no chão: ${5 - f}/5 ✉️` : ' — abra o Livro da Lista 📖'; }
    objEl.hidden = false; objEl.querySelector('span').textContent = t2; objEl.querySelector('i').style.transform = 'none'; }
  function entra(L) { if (estado !== 'vila' || L === dentro) return; const de = dentro; flash(1, 220); fechaPainel();
    setTimeout(() => { montaSala(L); if (de) de.g.visible = false; else { escondidos = []; for (const c of cena.children) if (c.visible && !c.isLight && c !== euG && !LUGARES.some(q => q.g === c) && !Object.values(outros).some(o => o.g === c)) { c.visible = false; escondidos.push(c); }
        fogAntes = { cor: cena.fog.color.getHex(), d: cena.fog.density, hemi: hemi.intensity, hc: hemi.color.getHex(), hg: hemi.groundColor.getHex(), luar: luar.intensity }; cena.fog.color.set('#2a1a10'); cena.fog.density = .008; hemi.color.set('#ffe2c0'); hemi.groundColor.set('#6a4a30'); hemi.intensity = 1.05; luar.intensity = 0; }
      L.g.visible = true; dentro = L; luzInt.position.set(L.x, L.h - 1, L.z); luzInt.intensity = L.k === 'pista' ? 70 : 45; luzInt.distance = Math.max(L.w, L.d) * 1.6; luzInt.color.set(L.k === 'pista' ? '#e8f4ff' : '#ffd29a');
      eu.x = L.x + (L.spawn ? L.spawn.x : 0); eu.z = L.z + (L.spawn ? L.spawn.z : L.d / 2 - (L.k === 'pista' ? 3 : 2.6)); eu.y = 0; eu.vx = eu.vz = 0; eu.yaw = 0; camO.yaw = 0; camO.dReal = null;
      if (L.casinha && !quantosColet(L, 'meia') && !L.jaVeio) { L.jaVeio = 1; escondeMeias(L); }
      if (L.k === 'escrit' && !L.jaVeio) { L.jaVeio = 1; espalhaCartas(L); }
      if (L.k === 'noel') atualizaMeias();
      cam.fov = cam.aspect < .9 ? 74 : 64; cam.updateProjectionMatrix(); objInt(); flash(0, 500); sino(880, .3, .04); sino(1320, .4, .03);
      const DICA = { brinq: '🧸 Fale com o Seu Pião no balcão para jogar!', lanche: '☕ A Dona Canela precisa de ajuda com os pedidos!', super: '🛒 A Dona Ameixa tem uma lista de compras!', escola: '✏️ A aula vai começar! Fale com a Professora Pinha.', correio: '✉️ Ajude o Carteiro Selinho com as cartinhas!', pista: '⛸️ O gelo escorrega! Fale com o Treinador Gelinho.', noel: '🎄 Que casa linda! Explore e fale com o Tilim.', escrit: '✉️ Cartinhas caíram no chão! Pegue as que brilham.' };
      dica(L.casinha ? `🧦 Procure as meias de Natal que brilham pela casa!` : L.dica || DICA[L.k], 5000); legenda(`${L.ic} ${L.nome}`); setTimeout(() => legenda(''), 2200); if (L.aoEntrar) L.aoEntrar(); }, 240); }
  function sai() { const L = dentro; if (!L) return; if (L.pai) { const P = LG[L.pai]; flash(1, 220); setTimeout(() => { L.g.visible = false; P.g.visible = true; dentro = P; luzInt.position.set(P.x, P.h - 1, P.z); luzInt.distance = Math.max(P.w, P.d) * 1.6; eu.x = P.x + P.w / 2 - 1.6; eu.z = P.z + 3; eu.yaw = Math.PI / 2; camO.yaw = Math.PI / 2; camO.dReal = null; objInt(); flash(0, 500); }, 240); return; }
    flash(1, 220); fechaPainel(); setTimeout(() => { if (L.aoSair) L.aoSair(); L.g.visible = false; dentro = null; for (const c of escondidos) c.visible = true; escondidos = []; if (fogAntes) { cena.fog.color.setHex(fogAntes.cor); cena.fog.density = fogAntes.d; hemi.intensity = fogAntes.hemi; hemi.color.setHex(fogAntes.hc); hemi.groundColor.setHex(fogAntes.hg); luar.intensity = fogAntes.luar; } luzInt.intensity = 0; cam.fov = 62; cam.updateProjectionMatrix();
      const p = L.porta; eu.x = p.x + p.gx * 1.8; eu.z = p.z + p.gz * 1.8; eu.y = 0; eu.vx = eu.vz = 0; eu.yaw = Math.atan2(-p.gx, -p.gz); camO.yaw = eu.yaw; camO.dReal = null; atualizaObjetivo(); flash(0, 500); }, 240); }

  /* ações: portas de fora, porta de saída e balcões de dentro */
  for (const L of LUGARES) { if (L.porta) acoes.push({ id: 'porta-' + L.k, p: () => L.porta, r: 2.4, txt: `🚪 Entrar: ${L.nome}`, ok: () => !dentro, faz: () => entra(L) });
    acoes.push({ id: 'sai-' + L.k, p: () => L.saiPos ? { x: L.x + L.saiPos.x, z: L.z + L.saiPos.z } : { x: L.x, z: L.z + L.d / 2 - .8 }, r: 1.6, txt: L.pai ? '⬅ Voltar para a sala' : '🚪 Voltar para a vila', ok: () => dentro === L, faz: sai });
    acoes.push({ id: 'est-' + L.k, p: () => L.estacao ? { x: L.x + L.estacao.x, z: L.z + L.estacao.z } : { x: 1e9, z: 1e9 }, r: 2.4, get txt() { return L.estacao ? L.estacao.txt : ''; }, ok: () => dentro === L && !!L.estacao, faz: () => L.estacao.faz() });
    for (let k = 0; k < 4; k++) acoes.push({ id: `est${k}-` + L.k, p: () => L.estacoes && L.estacoes[k] ? { x: L.x + L.estacoes[k].x, z: L.z + L.estacoes[k].z } : { x: 1e9, z: 1e9 }, r: 2.2, get txt() { return L.estacoes && L.estacoes[k] ? L.estacoes[k].txt : ''; }, ok: () => dentro === L && !!(L.estacoes && L.estacoes[k]), faz: () => L.estacoes[k].faz() }); }

  /* animação de dentro (chamada pelo laço) */
  function tickInt(dt) { for (const u in outros) { const o = outros[u], px = o.g.position.x; o.g.visible = dentro ? Math.abs(px - dentro.x) < dentro.w / 2 + 1 && Math.abs(o.g.position.z - dentro.z) < dentro.d / 2 + 1 : px < 200; }
    if (!dentro) return; const L = dentro;
    if (L.du) { L.du.position.y = Math.abs(Math.sin(t * 2.6)) * .08; const dx = eu.x - (L.x + L.du.position.x), dz = eu.z - (L.z + L.du.position.z); L.du.rotation.y = Math.atan2(dx, dz); }
    if (L.trem) L.trem.children.forEach(v => { const a = t * .8 - v.userData.i * .24; v.position.set(3.5 + Math.cos(a) * 1.8, 0, 1.5 + Math.sin(a) * 1.8); v.rotation.y = -a; });
    if (L.pioes) L.pioes.forEach((p, i) => { p.rotation.y = t * 9; p.rotation.z = Math.sin(t * 2 + i) * .15; });
    if (L.vapor) L.vapor.forEach((v, i) => { const k = (t * .6 + i / 3) % 1; v.position.y = 1.6 + k * .8; v.material.opacity = Math.sin(k * Math.PI) * .4; });
    if (L.fogo) L.fogo.forEach((f, i) => { f.scale.set(1 + Math.sin(t * 13 + i) * .12, 1 + Math.sin(t * 9 + i * 2) * .22, 1); });
    if (L.alunos) L.alunos.forEach((a, i) => { const fz = a.userData.feliz > 0; if (fz) a.userData.feliz -= dt; a.position.y = fz ? Math.abs(Math.sin(t * 9 + i)) * .3 : Math.abs(Math.sin(t * 2 + i)) * .03; });
    if (L.cartas) L.cartas.forEach((c, i) => { c.position.x = ((t * .9 + i) % 6) - 3; });
    if (L.patin) L.patin.forEach((p, i) => { const a = t * (.5 + i * .12) + i * 2, rx = L.w / 2 - 3 - i, rz = L.d / 2 - 3.5 - i * .6; p.position.set(Math.cos(a) * rx, 0, Math.sin(a) * rz); p.rotation.y = -a + Math.PI; p.rotation.z = Math.sin(t * 3 + i) * .12; });
    if (L.globo) L.globo.rotation.y = t * .4; if (L.livroH) L.livroH.scale.setScalar(2.4 + Math.sin(t * 3) * .3);
    if (L.noelP) L.noelP.rotation.y = -.6 + Math.sin(t * .7) * .2;
    for (let i = colet.length - 1; i >= 0; i--) { const c = colet[i]; if (c.L !== L) continue; c.m.rotation.y = t * 2 + c.f; c.m.position.y = c.y + Math.sin(t * 3 + c.f) * .12;
      if (Math.hypot(c.x - eu.x, c.z - eu.z) < 1.25) { L.g.remove(c.m); colet.splice(i, 1); c.aoPegar && c.aoPegar(); } } }
  mostraCol();
  Object.assign(MGP, { vira: (x, z) => { const y = Math.atan2(x - eu.x, z - eu.z); eu.yaw = y + Math.PI; camO.yaw = eu.yaw; }, acoes, eu, dentro: () => dentro, ocupado: () => !!painel || !!(PQ && PQ.ocupado && PQ.ocupado()) || !!(MT && MT.ocupado()), meuNome, ia: ctx.ia || null, fumaca }); MG.pista(LAGO); MG.criaNPCs(); MG.criaCriancas(100);
  PQ = criaParque({ leve: LEVE, mg: MG, TOR, morros, fala: l => fala(l), sentado: !!(ctx.av && ctx.av.sentado), T, cena, cam, R, add, M, B, halo, tone, sino, dica, legenda, flash, log, raiz, toque, criaRena, rotuloNome, solidos, acoes, eu, euG, euB, camO, usuario, rede, outros, ganha, hemi, luar, LG, luzInt, somOn: ctx.somOn, dentro: () => dentro, sai: () => sai(), entra: L => entra(L) });
  /* o som da vila começa ligado; o 🔔 do topo desliga */
  if (ctx.somSet) ctx.somSet(true); mostraSom();
  raiz.addEventListener('pointerdown', acordaAudio, { passive: true });
  document.addEventListener('keydown', acordaAudio, { passive: true, once: true });
  MT = criaMontanha({ leve: LEVE, luar, letreiro: PQ.letreiro, arco: PQ.arcoBrinquedo, T, cena, cam, R, add, M, B, halo, tone, dica, legenda, flash, raiz, acoes, eu, euG, euB, camO, solidos, hemi, sentado: !!(ctx.av && ctx.av.sentado), somOn: ctx.somOn, dentro: () => dentro });
  MG.montaLuzes(); try { MG.geloEspelho(LAGO, LAGO.malha); } catch (e) {}

  function derretePorta() { const t0 = performance.now(); musiquinha([[523, 0], [784, 200], [1047, 400, .8]]); const f = () => { const k = (performance.now() - t0) / 1600; portaGelo.scale.y = Math.max(.01, 1 - k); portaGelo.position.y = 3.5 * portaGelo.scale.y; if (Math.random() < .5) fumaca(FORT.x + (Math.random() - .5) * 5, 1 + Math.random() * 3, FORT.z + 15, 1.6, 0, .8, 2); if (k < 1) requestAnimationFrame(f); else { fala([{ q: '🧊 Fortaleza de Gelo', t: 'A porta derreteu! Lá dentro... o <b>Papai Noel</b> está preso numa gaiola de gelo!' }, { q: 'Pipo (pelo rádio)', t: 'Acendam as <b>3 lanternas</b> em volta: o calorzinho derrete a gaiola!' }], () => avanca(6, PISTAS[6].pista)); } }; f(); }
  function derreteGaiola() { const t0 = performance.now(); const f = () => { const k = (performance.now() - t0) / 1800; gaiola.scale.setScalar(Math.max(.01, 1 - k)); if (Math.random() < .6) fumaca(FORT.x + 4 + (Math.random() - .5) * 3, 1 + Math.random() * 3, FORT.z - 4, 1.4, 0, 1, 2); if (k < 1) requestAnimationFrame(f); else {
      fala([{ q: '🎅 Papai Noel', t: 'Ho ho ho! Vocês me salvaram! Obrigado, pequenos detetives!' }, { q: '🎅 Papai Noel', t: 'Mas o Ranzinza está ali no trono, emburrado... vamos conversar com ele?' }], () => avanca(7, PISTAS[7].pista)); } }; f(); }
  function conversaRanzinza() { fala([{ q: 'Ranzinza', t: 'Hunf! Vão embora! Eu peguei o Papai Noel sim! E daí?!' }, { q: 'Ranzinza', t: 'Todo ano tem festa na vila... e <b>ninguém me chama</b>. Eu moro sozinho aqui no gelo.' }, { q: 'Ranzinza', t: 'Eu achei que se o Natal acabasse, ninguém ia ficar feliz sem mim...', op: ['🎉 Vem para a festa com a gente!', '😠 Isso foi muito feio!'] }], k => {
      if (k === 1) { fala([{ q: 'Ranzinza', t: '(o Ranzinza abaixa a cabeça)... É. Foi feio mesmo. Desculpa.', op: ['🤗 A gente desculpa! Vem para a festa?'] }], () => final()); return; } final(); }); }

  /* ---------- final ---------- */
  let finalT = -1;
  function final() { ranz.userData.feliz = 1; ranz.userData.boca.rotation.z = Math.PI; ranz.userData.boca.position.y = 1.02; for (const s of [-1, 1]) ranz.userData['sob' + s].rotation.z = -s * .25; musiquinha([[784, 0], [784, 180], [784, 360, .5], [784, 700], [784, 880], [784, 1060, .5], [784, 1400], [988, 1580], [659, 1760], [698, 1940], [784, 2120, .8]]);
    flash(1, 900); setTimeout(() => { S.etapa = 8; salva(); fimPosicoes(); atualizaObjetivo(); eu.x = 0; eu.z = 16; eu.yaw = Math.PI; camO.yaw = 0; finalT = 0; flash(0, 1500); legenda('🎄 O Natal está salvo! 🎄'); setTimeout(() => legenda(''), 5000); fogosT = 9; }, 1000); }
  /* fogos de artifício (2D por cima da cena) */
  let fogosT = 0; const fx = fogosCv.getContext('2d'), parts = [];
  function fogos(dt) { fx.clearRect(0, 0, fogosCv.width, fogosCv.height); if (fogosT > 0) { fogosT -= dt; if (Math.random() < dt * 2.5) { const cx = fogosCv.width * (.15 + Math.random() * .7), cy = fogosCv.height * (.1 + Math.random() * .3), cor = `hsl(${Math.random() * 360},100%,65%)`; for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28, v = 60 + Math.random() * 160; parts.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, v: 1.6, cor }); } tone(120 + Math.random() * 60, .3, 'sawtooth', .015); } }
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.v -= dt; if (p.v <= 0) { parts.splice(i, 1); continue; } p.vy += 90 * dt; p.x += p.vx * dt; p.y += p.vy * dt; fx.globalAlpha = Math.min(1, p.v); fx.fillStyle = p.cor; fx.fillRect(p.x, p.y, 3, 3); } fx.globalAlpha = 1; }

  /* ---------- neve caindo ---------- */
  const NN = 5000, neveG = new T.BufferGeometry(), np = new Float32Array(NN * 3), nv = new Float32Array(NN); for (let i = 0; i < NN; i++) { np[i * 3] = (Math.random() - .5) * 70; np[i * 3 + 1] = Math.random() * 30; np[i * 3 + 2] = (Math.random() - .5) * 70; nv[i] = .6 + Math.random() * .9; }
  neveG.setAttribute('position', new T.BufferAttribute(np, 3));
  const flocoT = texDe(T, 32, 32, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }, false);
  const neve = new T.Points(neveG, new T.PointsMaterial({ map: flocoT, size: .16, transparent: true, depthWrite: false, opacity: .9, color: '#ffffff' })); neve.frustumCulled = false; cena.add(neve);

  /* ---------- bolas de neve ---------- */
  const bolas = []; const bolaGeo = new T.SphereGeometry(.14, 10, 8), bolaM = M('#ffffff', { roughness: .7 });
  function jogaBola(x, y, z, yaw, deOutro) { const m = new T.Mesh(bolaGeo, bolaM); m.position.set(x, y, z); cena.add(m); bolas.push({ m, vx: -Math.sin(yaw) * 13, vy: 4.2, vz: -Math.cos(yaw) * 13, v: 2.4, deOutro }); tone(300, .06, 'triangle', .02); }
  let bolaMarca = '', ultBola = 0;
  const lancaBola = () => { const ag = performance.now(); if (ag - ultBola < 450 || painel || falando) return; ultBola = ag; jogaBola(eu.x - Math.sin(eu.yaw) * .4, eu.y + 1.3, eu.z - Math.cos(eu.yaw) * .4, eu.yaw); bolaMarca = 'sb' + (ag % 100000 | 0); };

  /* ---------- controles ---------- */
  const tec = {}; let joy = { x: 0, y: 0 }, pulaT = false;
  const kd = e => { if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return; const k = e.key.toLowerCase(); tec[k] = true; if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
    if (k === 'e' || k === 'enter') { if (falando) { falando.querySelector('button')?.click(); return; } if (acaoPerto && !painel) acaoPerto.faz(); }
    if (k === 'q' || k === 'f') lancaBola(); if (k === 'escape') { if (painel) fechaPainel(); } if (k === 'c') trocaCam(); };
  const ku = e => { tec[e.key.toLowerCase()] = false; };
  document.addEventListener('keydown', kd, true); document.addEventListener('keyup', ku);
  /* ---------- som: ligado ao entrar na vila, com botão para desligar ---------- */
  function somOn() { return !!(ctx.somOn ? ctx.somOn() : true); }
  function mostraSom() { const b = raiz.querySelector('[data-b="som"]'); if (!b) return; const on = somOn(); b.textContent = on ? '🔔' : '🔕'; b.classList.toggle('off', !on); b.setAttribute('aria-label', on ? 'Som ligado (toque para desligar)' : 'Som desligado (toque para ligar)'); }
  function poeSom(v) { if (ctx.somSet) ctx.somSet(v); mostraSom(); if (v) { acordaAudio(); tone(880, .09, 'triangle', .05); } dica(v ? '🔔 Som ligado' : '🔕 Som desligado', 1600); }
  function acordaAudio() { try { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; NT_AC = NT_AC || new A(); if (NT_AC.state === 'suspended') NT_AC.resume(); } catch (e) {} }
  const trocaCam = () => { if (MT && MT.trocaCam()) return; if (PQ && PQ.trocaCam()) return; if (dentro && dentro.k === 'espelhos') return; camO.prim = !camO.prim; euB.g.visible = !camO.prim; };
  let arr = null; cv.addEventListener('pointerdown', e => { arr = { id: e.pointerId, x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!arr || e.pointerId !== arr.id) return; camO.yaw -= (e.clientX - arr.x) * .006; camO.pitch = Math.max(-.4, Math.min(1.1, camO.pitch + (e.clientY - arr.y) * .004)); arr.x = e.clientX; arr.y = e.clientY; });
  const solta = () => { arr = null; }; cv.addEventListener('pointerup', solta); cv.addEventListener('pointercancel', solta);
  cv.addEventListener('wheel', e => { camO.dist = Math.max(3, Math.min(12, camO.dist + e.deltaY * .005)); }, { passive: true });
  { const jz = $('.nt-joy'), ji = jz.querySelector('i'); let jid = null; const mv = e => { const r = jz.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.min(1, Math.hypot(dx, dy) / (r.width / 2)), a = Math.atan2(dy, dx); joy = { x: Math.cos(a) * d, y: Math.sin(a) * d }; ji.style.transform = `translate(${joy.x * 38}px,${joy.y * 38}px)`; };
    jz.addEventListener('pointerdown', e => { e.stopPropagation(); jid = e.pointerId; jz.setPointerCapture(jid); mv(e); }); jz.addEventListener('pointermove', e => { if (e.pointerId === jid) mv(e); });
    const fim = () => { jid = null; joy = { x: 0, y: 0 }; ji.style.transform = ''; }; jz.addEventListener('pointerup', fim); jz.addEventListener('pointercancel', fim); }
  const acaoBt = $('.nt-acao'); acaoBt.addEventListener('click', e => { e.stopPropagation(); if (acaoPerto && !painel && !falando) acaoPerto.faz(); });
  raiz.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (!b) return; const k = b.dataset.b;
    if (k === 'sair') sair(); else if (k === 'cam') trocaCam(); else if (k === 'som') poeSom(!somOn()); else if (k === 'neve') lancaBola(); else if (k === 'pula') pulaT = true;
    else if (k === 'ajuda') abrePainel(`<h2>❓ Como jogar</h2><p style="text-align:left">${toque ? '🕹️ Bolinha à esquerda: andar. Arraste a tela: girar a câmera.<br>❄️ jogar bola de neve · ⤴️ pular' : '⌨️ Setas ou W A S D: andar · Espaço: pular<br>🖱️ Arraste a tela: girar a câmera · Rodinha: perto/longe<br>E: falar e usar · Q: bola de neve · C: câmera'}<br><br>🔎 O que fazer agora aparece no topo, e a <b>coluna de luz dourada</b> mostra onde ir.<br>📓 No caderno ficam as pistas que você achou.<br>⭐ Tem 12 estrelas douradas escondidas pela vila!<br>🚪 Entre nas lojas, na escola, na pista e nas casinhas: cada lugar tem um joguinho que dá presentes! 🧦🎅🎁</p><div class="nt-acoes"><button data-f="1">Entendi!</button></div>`, e => { if (e.target.closest('[data-f]')) fechaPainel(); });
    else if (k === 'caderno') { const L = PISTAS.slice(1, 9).map((P, i) => `<li class="${S.etapa > i + 1 ? '' : 'f'}">${S.etapa > i + 1 ? (P.pista || P.t) : '???'}</li>`).join(''); abrePainel(`<h2>📓 Caderno do detetive</h2><div class="nt-caderno"><ol>${L}</ol></div><p>⭐ Estrelas douradas: <b>${S.estrelas.length} de 12</b></p><p>🎒 Seus presentes: <b>${Object.keys(ITENS).map(k => ITENS[k][0] + ' ' + S.col[k]).join(' · ')}</b></p><p style="font-size:13px">Entre nas lojas e casinhas: lá tem joguinhos que dão presentes!</p><div class="nt-acoes"><button data-f="1">Fechar</button>${S.etapa >= 8 ? '<button class="v" data-z="1">🔁 Jogar a história de novo</button>' : ''}</div>`, e => { if (e.target.closest('[data-f]')) fechaPainel(); if (e.target.closest('[data-z]')) { S.etapa = 0; S.renas = []; S.letras = []; S.lanternas = []; salva(); fechaPainel(); location.reload(); } }); } });

  /* ---------- rede ---------- */
  function atualizaOutros() { if (!rede) return; const vivos = new Set();
    for (const p of rede.online()) { if (p.u === rede.eu || p.z !== 'n') continue; vivos.add(p.u); let o = outros[p.u];
      if (!o) { const Bv = monta(p.u), g = new T.Group(); g.add(Bv.g); const rt = rotuloNome(nomeDe(p.n, p.u), '#bff0ff'); rt.position.y = 1.75; g.add(rt); cena.add(g); o = outros[p.u] = { B: Bv, g, n: nomeDe(p.n, p.u), fase: 0, sb: '' }; if (p.p) { g.position.set(p.p[0], p.p[2] || 0, p.p[1]); } log(`👋 ${o.n} chegou na vila!`); }
      if (p.p) o.alvo = { x: p.p[0], z: p.p[1], y: p.p[2] || 0, yaw: +(p.q && p.q[0]) || 0, modo: +(p.q && p.q[1]) || 0 }; }
    for (const u in outros) if (!vivos.has(u)) { cena.remove(outros[u].g); log(`🚂 ${outros[u].n} voltou para a estação`); delete outros[u]; } mostraPlacar(); }
  function mostraPlacar() { const el = $('.nt-placar'); if (!el) return; const tot = Object.values(S.col || {}).reduce((a, b) => a + (+b || 0), 0), lin = [`<b>Você</b> ⭐${S.estrelas.length} 🎁${tot}`];
    for (const u in outros) lin.push(`<b>${String(outros[u].n).replace(/[<>&]/g, '')}</b> ⭐${outros[u].est || 0} 🎁${outros[u].pres || 0}`); el.innerHTML = lin.join('<br>'); el.hidden = lin.length < 2; }
  function recebe(m) { if (!m) return; if (m.t === 'online') { atualizaOutros(); return; }
    if (m.t === 'pos' && m.z === 'n') { let o = outros[m.u]; if (!o) { atualizaOutros(); o = outros[m.u]; if (!o) return; } if (m.p && m.q) { o.alvo = { x: m.p[0], z: m.p[1], y: m.p[2] || 0, yaw: +m.q[0] || 0, modo: +m.q[1] || 0 }; o.est = +m.q[3] || 0; o.pres = +m.q[4] || 0; mostraPlacar();
        if (typeof m.q[5] === 'string' && m.q[5].startsWith('sb') && m.q[5] !== o.sb) { if (o.sb) jogaBola(o.g.position.x - Math.sin(o.alvo.yaw) * .4, o.g.position.y + 1.3, o.g.position.z - Math.cos(o.alvo.yaw) * .4, o.alvo.yaw, true); o.sb = m.q[5]; } } } }
  const intO = { balao(u, n, x) { const o = outros[u]; if (!o) return false; INT.balao(T, o.g, n, x, 2.2); return true; }, oculto: false };
  if (INT) try { INT.abre(intO); } catch (e) {}
  let ultEnv = 0, ultCh = '';

  /* ---------- chegada de trem ---------- */
  let estado = 'trem', tremT = 0; const TREM_DUR = 9;
  $('.nt-flash').style.opacity = 1; requestAnimationFrame(() => flash(0, 1600));
  const pulaBt = document.createElement('button'); pulaBt.className = 'nt-bt nt-pula'; pulaBt.textContent = 'Pular ⏭'; raiz.append(pulaBt); pulaBt.addEventListener('click', e => { e.stopPropagation(); chega(); });
  setTimeout(() => { tone(392, .7, 'sawtooth', .02); tone(494, .7, 'sawtooth', .015); setTimeout(() => { tone(392, 1.2, 'sawtooth', .02); tone(494, 1.2, 'sawtooth', .015); }, 800); }, 600);
  legenda('Todos a bordo! Próxima parada...');
  function chega() { if (estado !== 'trem') return; estado = 'vila'; pulaBt.remove(); trem.position.x = 0; legenda(''); flash(1, 300); setTimeout(() => flash(0, 900), 320);
    eu.x = 2; eu.z = ZT - 9; eu.yaw = 0; camO.yaw = 0; camO.dReal = null; atualizaObjetivo(); if (S.etapa >= 8) fimPosicoes(); if (rede && rede.conectado()) atualizaOutros(); dica(toque ? '🕹️ Use a bolinha para andar e arraste a tela para olhar.' : '⌨️ Setas para andar · arraste para olhar · E para falar', 6000);
    if (S.etapa === 0) setTimeout(() => { if (S.etapa === 0) dica('👉 O Pipo, o duende, está esperando você na plataforma!'); }, 6500); }

  /* ---------- laço ---------- */
  let raf = 0, tAnt = performance.now(), t = 0, acaoPerto = null; const _v = new T.Vector3(), _w = new T.Vector3();
  /* ---------- modo leve: lâmpadas "de mentira" e coisas pequenas que somem de longe ---------- */
  const LV = { pool: [], virt: [], malhas: [], tCol: 0, tCul: 0, v: new T.Vector3(), c: new T.Vector3(), cand: [] };
  function modoLeve(dt) {
    LV.tCol -= dt; LV.tCul -= dt;
    if (LV.tCol <= 0) { LV.tCol = 3; LV.malhas.length = 0;
      while (LV.pool.length < 4) { const l = new T.PointLight('#ffffff', 0, 10, 1.5); l.userData.lvPool = 1; l.userData.src = null; cena.add(l); LV.pool.push(l); }
      cena.traverse(o => {
        if (o.isPointLight && !o.userData.lvPool && !o.userData.lvVirt) {
          /* a lâmpada original continua existindo (o jogo mexe nela), mas não entra na conta do desenho: uma das 4 do "pool" faz o papel dela */
          o.userData.lvVirt = 1; o.userData.lvVis = o.visible; Object.defineProperty(o, 'visible', { get: () => false, set: v => { o.userData.lvVis = v; }, configurable: true }); LV.virt.push(o); }
        else if (o.isMesh && !o.isSkinnedMesh) LV.malhas.push(o); }); }
    /* as 4 lâmpadas vão para as luzes acesas mais fortes perto da câmera */
    const cp = cam.position, cand = LV.cand; cand.length = 0;
    for (const l of LV.virt) { if (!l.userData.lvVis || !(l.intensity > 0)) continue; let p = l.parent, ok = true; while (p) { if (!p.visible) { ok = false; break; } p = p.parent; } if (!ok) continue;
      const w = new T.Vector3().setFromMatrixPosition(l.matrixWorld), d = w.distanceTo(cp); if (l.distance > 0 && d > l.distance + 20) continue; cand.push({ l, w, s: l.intensity / (1 + d * d * .03) }); }
    cand.sort((a, b) => b.s - a.s); const top = cand.slice(0, 4), usadas = new Set();
    for (const pl of LV.pool) { const o = top.find(c => c.l === pl.userData.src); if (o) usadas.add(o); else pl.userData.src = null; }
    for (const pl of LV.pool) { if (!pl.userData.src) { const o = top.find(c => !usadas.has(c)); if (o) { usadas.add(o); pl.userData.src = o.l; pl.intensity = 0; } } }
    for (const pl of LV.pool) { const o = top.find(c => c.l === pl.userData.src); const alvo = o ? o.l.intensity : 0;
      if (o) { pl.position.copy(o.w); pl.color.copy(o.l.color); pl.distance = o.l.distance; pl.decay = o.l.decay; } pl.intensity += (alvo - pl.intensity) * Math.min(1, dt * 6); }
    /* o que é pequeno e está longe não é desenhado (volta sozinho quando chega perto) */
    if (LV.tCul <= 0) { LV.tCul = .25;
      for (const m of LV.malhas) { let bs; if (m.isInstancedMesh) { if (!m.boundingSphere) m.computeBoundingSphere(); bs = m.boundingSphere; } else { const g = m.geometry; if (!g) continue; if (!g.boundingSphere) g.computeBoundingSphere(); bs = g.boundingSphere; }
        if (!bs || !(bs.radius >= 0)) continue; LV.c.copy(bs.center).applyMatrix4(m.matrixWorld); const r = bs.radius * m.matrixWorld.getMaxScaleOnAxis(), d = LV.c.distanceTo(cp);
        const longe = r < 30 && (d - r > 120 || d > r * 45 + 8);
        if (longe) { if (m.userData.lvM === undefined) { m.userData.lvM = m.layers.mask; m.layers.mask = 0; } } else if (m.userData.lvM !== undefined) { m.layers.mask = m.userData.lvM; delete m.userData.lvM; } } }
  }
  function laco(agora) { raf = requestAnimationFrame(laco); const dt = Math.min(.05, (agora - tAnt) / 1000); tAnt = agora; t += dt;
    if (LEVE) modoLeve(dt);
    /* luzinhas da árvore piscando */
    { const c = new T.Color(); for (let k = 0; k < 24; k++) { const i = Math.random() * NB | 0; c.copy(baseB[i]).multiplyScalar(.35 + Math.random() * 1.2); bulbos.setColorAt(i, c); } bulbos.instanceColor.needsUpdate = true; estrela.rotation.y = Math.sin(t * .6) * .4; }
    /* fumaça das chaminés e do trem */
    if (Math.random() < dt * 6) { const c = chamines[Math.random() * chamines.length | 0]; fumaca(c.x, c.y, c.z, 1.6, .4, .9, 5); }
    for (const f of fumacas) { if (f.v <= 0) continue; f.v -= dt; const k = 1 - f.v / f.vida; f.sp.position.x += f.vx * dt; f.sp.position.y += f.vy * dt; f.sp.scale.setScalar(f.s * (1 + k * 2.5)); f.sp.material.opacity = Math.sin(k * Math.PI) * .55; if (f.v <= 0) f.sp.visible = false; }
    /* neve caindo em volta da câmera */
    { const P = neveG.attributes.position.array, cx = cam.position.x, cz = cam.position.z; for (let i = 0; i < NN; i++) { let y = P[i * 3 + 1] - nv[i] * dt * 1.4; P[i * 3] += Math.sin(t * .7 + i) * dt * .25; if (y < 0) y += 30; P[i * 3 + 1] = y; let x = P[i * 3] - cx, z = P[i * 3 + 2] - cz; if (x > 35) P[i * 3] -= 70; if (x < -35) P[i * 3] += 70; if (z > 35) P[i * 3 + 2] -= 70; if (z < -35) P[i * 3 + 2] += 70; } neveG.attributes.position.needsUpdate = true; }
    /* sinos balançando, renas, duendes, Ranzinza */
    sinosT.forEach((s, i) => { s.userData.bal = (s.userData.bal || 0) * Math.exp(-dt * 2); s.rotation.x = Math.sin(t * 9 + i) * .5 * s.userData.bal; });
    renas.forEach((r, i) => { const c = r.userData.cab; c.rotation.z = Math.sin(t * 1.3 + i) * .1 - (r.userData.feliz > 0 ? Math.abs(Math.sin(t * 10)) * .3 : 0); if (r.userData.feliz > 0) r.userData.feliz -= dt; });
    relamp.userData.cab.rotation.z = Math.sin(t * 7) * .06; relamp.position.y = Math.abs(Math.sin(t * 9)) * .03;
    duendes.forEach((d, i) => { d.position.y = Math.abs(Math.sin(t * 3 + i)) * .12; d.rotation.y += Math.sin(t * .4 + i) * dt * .4; });
    pipo.position.y = Math.abs(Math.sin(t * 2.2)) * .06; pipo.userData.chapeu.rotation.z = Math.sin(t * 2.2) * .12;
    if (S.etapa >= 8) { ranz.position.y = Math.abs(Math.sin(t * 4)) * .35; ranz.rotation.y = -.8 + Math.sin(t * 2) * .5; } else ranz.scale.y = 1 + Math.sin(t * 1.6) * .03;
    noel.rotation.y = -.6 + Math.sin(t * .5) * .2;
    estrelas.forEach(e => { if (e.g.visible) { e.g.rotation.y = t * 1.6; e.g.position.y = 1.1 + Math.sin(t * 2 + e.i) * .15; } });
    letrasG.forEach(l => { if (l.g.visible) l.g.position.y = 1.2 + Math.sin(t * 2.4 + l.i) * .2; });
    LANT.forEach(l => { if (l.h.material.opacity > 0) l.h.scale.setScalar(3 + Math.sin(t * 9 + l.i) * .3); });
    farolObj.material.opacity = .09 + Math.sin(t * 2) * .03;
    if (treno.visible) { const a = t * .25; treno.position.set(Math.cos(a) * 22, 9 + Math.sin(t * .8) * 1.5, Math.sin(a) * 22); treno.rotation.y = -a; renasTreno.forEach((r, i) => { r.position.y = Math.sin(t * 6 + i) * .15; }); if (Math.random() < dt * 20) fumaca(treno.position.x, treno.position.y, treno.position.z, .5, 0, -.2, 1.5); }

    if (estado === 'trem') { tremT += dt; const k = Math.min(1, tremT / TREM_DUR), e = 1 - Math.pow(1 - k, 3); trem.position.x = -130 * (1 - e);
      const lx = trem.position.x + 13; if (Math.random() < dt * (18 - 14 * k)) fumaca(lx + 3.8, 5.3, ZT, 2, -2 * (1 - k), 2.2, 4);
      cam.position.set(lx + 13 - k * 18, 2.6 + (1 - k) * 2.5, ZT + 11 + k * 3); cam.lookAt(lx - 3 - k * 7, 2.4, ZT - 1); if (k >= 1) setTimeout(chega, 600); if (k > .6) legenda('Próxima parada: <b>Vila do Natal</b>!');
      luar.position.set(cam.position.x - 30, 50, cam.position.z - 40); luar.target.position.set(cam.position.x, 0, cam.position.z);
      prQ(dt); MG.render(); fogos(dt); return; }
    if (Math.random() < dt * 1.2) fumaca(trem.position.x + 16.8, 5.3, ZT, 1.6, 0, 1.4, 4);

    /* brinquedos do parque (andam no relógio) e o passeio de quem está num deles */
    PQ.tick(dt, t); MT.tick(dt, t); const passeando = PQ.quadroPasseio(dt, t) || MT.quadroPasseio(dt, t);
    /* andar */
    const parado = !!painel || passeando || MG.conversando();
    let ix = ((tec.d || tec.arrowright) ? 1 : 0) - ((tec.a || tec.arrowleft) ? 1 : 0) + joy.x, iz = ((tec.s || tec.arrowdown) ? 1 : 0) - ((tec.w || tec.arrowup) ? 1 : 0) + joy.y;
    if (parado) ix = iz = 0; const im = Math.min(1, Math.hypot(ix, iz)), gelo = noGelo(eu.x, eu.z), vmax = (tec.shift ? 6.2 : 4.4);
    const cy = Math.cos(camO.yaw), sy = Math.sin(camO.yaw), wx = ix * cy + iz * sy, wz = -ix * sy + iz * cy;
    const ax = im > .05 ? wx / Math.hypot(wx, wz) * im * vmax : 0, az = im > .05 ? wz / Math.hypot(wx, wz) * im * vmax : 0, kk = gelo ? 1.2 : 12;
    eu.vx += (ax - eu.vx) * Math.min(1, dt * kk); eu.vz += (az - eu.vz) * Math.min(1, dt * kk);
    if (passeando) eu.vx = eu.vz = eu.vy = 0; else { eu.x += eu.vx * dt; eu.z += eu.vz * dt; empurra(eu); } const vel = Math.hypot(eu.vx, eu.vz);
    if (vel > .3 && im > .05) { const alvoY = Math.atan2(-eu.vx, -eu.vz); let d = alvoY - eu.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); eu.yaw += d * Math.min(1, dt * 10); }
    if ((tec[' '] || pulaT) && eu.y <= 0 && !parado) { eu.vy = 5.2; tone(520, .08, 'triangle', .02); } pulaT = false; if (!passeando) { eu.vy -= 14 * dt; eu.y = Math.max(0, eu.y + eu.vy * dt); if (eu.y <= 0) eu.vy = 0; }
    eu.modo = eu.y > .05 ? 'pular' : vel > .5 ? (gelo ? 'patinar' : 'andar') : 'parado';
    if (vel > .5 && !gelo) { passo += dt * vel; if (passo > 1.4) { passo = 0; tone(90 + Math.random() * 30, .05, 'triangle', .008); } }
    if (!passeando) { euG.position.set(eu.x, eu.y, eu.z); euG.rotation.y = eu.yaw + Math.PI; } if (!euB.fake && ctx.av && ctx.av.anima) ctx.av.anima(euB, t, eu.modo === 'patinar' ? 'dancar' : eu.modo === 'pular' ? 'pular' : eu.modo); if (passeando && (PQ.sentado || MT.sentado) && ctx.av && ctx.av.sentado) ctx.av.sentado(euB, t);
    if (!passeando) { if (eu.modo === 'patinar') euG.rotation.z = Math.sin(t * 3) * .12; else euG.rotation.z = 0; }
    /* câmera em 3ª pessoa (ou 1ª) */
    if (!passeando) { if (!arr && vel > 1.2 && !camO.prim) { let d = eu.yaw - camO.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); camO.yaw += d * dt * .8; }
    if (camO.prim) { cam.position.set(eu.x, eu.y + 1.45, eu.z); _v.set(eu.x - Math.sin(camO.yaw) * 5, eu.y + 1.45 - (camO.pitch - .2) * 4, eu.z - Math.cos(camO.yaw) * 5); cam.lookAt(_v); eu.yaw = camO.yaw; }
    else { const cp = Math.cos(camO.pitch); let D = camO.dist;
      /* a câmera não entra nas casas: encurta até o primeiro prédio no caminho */
      for (let k = 1; k <= 14; k++) { const dd = D * k / 14, px = eu.x + Math.sin(camO.yaw) * dd * cp, pz = eu.z + Math.cos(camO.yaw) * dd * cp, py = eu.y + 1.3 + Math.sin(camO.pitch) * dd;
        if (tetos.some(q => Math.abs(px - q.x) < q.w / 2 && Math.abs(pz - q.z) < q.d / 2) || solidos.some(q => q.int ? false : q.r == null ? (Math.abs(px - q.x) < q.w / 2 + .3 && Math.abs(pz - q.z) < q.d / 2 + .3 && py < 12) : q.r > 1 && Math.hypot(px - q.x, pz - q.z) < q.r + .2 && py < 8)) { D = Math.max(1.2, D * (k - 1) / 14); break; } }
      camO.dReal = camO.dReal == null ? D : camO.dReal + (D - camO.dReal) * Math.min(1, dt * (D < camO.dReal ? 14 : 3)); D = camO.dReal;
      cam.position.set(eu.x + Math.sin(camO.yaw) * D * cp, eu.y + 1.3 + Math.sin(camO.pitch) * D, eu.z + Math.cos(camO.yaw) * D * cp); if (cam.position.y < .4) cam.position.y = .4; if (dentro) { const L = dentro; cam.position.x = Math.max(L.x - L.w / 2 + .3, Math.min(L.x + L.w / 2 - .3, cam.position.x)); cam.position.z = Math.max(L.z - L.d / 2 + .3, Math.min(L.z + L.d / 2 - .3, cam.position.z)); cam.position.y = Math.min(L.h - .4, cam.position.y + .45); } cam.lookAt(eu.x, eu.y + (dentro ? 2.3 : 1.4 + 2.2 * Math.min(1, D / camO.dist)), eu.z); } }
    luar.position.set(eu.x - 30, 50, eu.z - 40); luar.target.position.set(eu.x, 0, eu.z);
    /* estrelas douradas */
    for (const e of estrelas) if (e.g.visible && Math.hypot(e.x - eu.x, e.z - eu.z) < 1.4) { e.g.visible = false; S.estrelas.push(e.i); salva(); $('.nt-est').textContent = `⭐ ${S.estrelas.length}/12`; musiquinha([[1047, 0], [1319, 90], [1568, 180, .5]]); log(`⭐ Estrela dourada! ${S.estrelas.length}/12`); if (S.estrelas.length === 12) { fogosT = 8; legenda('⭐ Você achou todas as estrelas! ⭐'); setTimeout(() => legenda(''), 4500); } }
    /* letras no gelo */
    if (S.etapa === 4) for (const l of letrasG) if (l.g.visible && Math.hypot(l.g.position.x - eu.x, l.g.position.z - eu.z) < 1.5) { l.g.visible = false; S.letras.push(l.L); salva(); sino(700 + S.letras.length * 90, .3, .05); log(`❄️ Letra ${l.L}! (${S.letras.length}/5)`); if (S.letras.length === 5) dica('Juntou as 5 letras! Toque em "Montar a palavra secreta".', 6000); }
    /* bolas de neve */
    for (let i = bolas.length - 1; i >= 0; i--) { const b = bolas[i]; b.v -= dt; b.vy -= 12 * dt; b.m.position.x += b.vx * dt; b.m.position.y += b.vy * dt; b.m.position.z += b.vz * dt;
      let bate = b.m.position.y < .1 || b.v <= 0; if (!b.deOutro) for (const u in outros) { if (outros[u].g.position.distanceTo(_w.set(b.m.position.x, b.m.position.y - .7, b.m.position.z)) < .7) { bate = true; log(`❄️ Acertou ${outros[u].n}!`); } }
      else if (Math.hypot(b.m.position.x - eu.x, b.m.position.z - eu.z) < .5 && Math.abs(b.m.position.y - eu.y - 1) < .8) { bate = true; dica('❄️ Bola de neve em você! Revide!', 1800); }
      if (bate) { for (let k = 0; k < 3; k++) fumaca(b.m.position.x, Math.max(.2, b.m.position.y), b.m.position.z, .4, (Math.random() - .5), .5, .6); cena.remove(b.m); bolas.splice(i, 1); } }
    /* amigos */
    for (const u in outros) { const o = outros[u]; if (!o.alvo) continue; const g = o.g, k = 1 - Math.exp(-dt * 8); const dx = o.alvo.x - g.position.x, dz = o.alvo.z - g.position.z; g.position.x += dx * k; g.position.z += dz * k; g.position.y += (o.alvo.y - g.position.y) * k; let d = o.alvo.yaw - (g.rotation.y - Math.PI); d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * k;
      o.fase += dt; const md = ['parado', 'andar', 'pular', 'dancar'][o.alvo.modo] || 'parado'; if (!o.B.fake && ctx.av && ctx.av.anima) ctx.av.anima(o.B, o.fase, Math.hypot(dx, dz) > .05 && md === 'parado' ? 'andar' : md); }
    /* interação mais perto */
    let melhor = null, md = 1e9; if (!parado) for (const a of acoes) { if (!a.ok()) continue; const p = a.p(), d = Math.hypot(p.x - eu.x, p.z - eu.z); if (d < a.r && d < md) { md = d; melhor = a; } }
    if (melhor !== acaoPerto) { acaoPerto = melhor; acaoBt.hidden = !melhor; if (melhor) acaoBt.innerHTML = (toque ? '' : '<kbd>E</kbd>') + melhor.txt; }
    if (parado) acaoBt.hidden = true; else if (acaoPerto) acaoBt.hidden = false;
    /* seta e coluna de luz até o objetivo */
    const P = PISTAS[Math.min(S.etapa, PISTAS.length - 1)], al = P.alvo(); if (al && S.etapa < 8 && !dentro) { farolObj.visible = true; farolObj.position.x = al.x; farolObj.position.z = al.z; const ang = Math.atan2(al.x - eu.x, al.z - eu.z) - Math.atan2(eu.x - cam.position.x, eu.z - cam.position.z); objEl.querySelector('i').style.transform = `rotate(${-ang * 180 / Math.PI - 90 + 180}deg)`; }
    else { farolObj.visible = false; objEl.querySelector('i').style.transform = 'none'; }
    tickInt(dt);
    /* rede */
    if (rede && rede.conectado()) { const ag = performance.now(), p = [+eu.x.toFixed(2), +eu.z.toFixed(2), +eu.y.toFixed(2)], q = [+eu.yaw.toFixed(2), { parado: 0, andar: 1, pular: 2, patinar: 3 }[eu.modo] || 0, S.etapa, S.estrelas.length, Object.values(S.col || {}).reduce((a, b) => a + (+b || 0), 0), bolaMarca, 0, 'natal'], ck = p.concat(q).join(',');
      if (ck !== ultCh && ag - ultEnv > 110) { rede.enviar({ t: 'pos', z: 'n', p, q }); ultCh = ck; ultEnv = ag; } }
    if (finalT >= 0) finalT += dt;
    MG.tick(dt, t); pegadasBrilham(t); if (!passeando) MG.camConversa(cam, dt); prQ(dt); PQ.preRender(); MG.render(); fogos(dt); }
  let passo = 0;
  raf = requestAnimationFrame(laco);

  function sair() { destroi(); onSair && onSair({ etapa: S.etapa }); }
  function destroi() { try { MT && MT.destroi(); PQ && PQ.destroi(); MG.destroi(); } catch (e) {} cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener('keydown', kd, true); document.removeEventListener('keyup', ku); if (INT) try { INT.fecha(intO); } catch (e) {}
    cena.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); R.dispose(); try { R.forceContextLoss(); } catch (e) {} raiz.remove(); }
  return { recebe, destroi, _dbg: { get MT() { return MT; }, MG, get PQ() { return PQ; }, S, eu, camO, cena, cam, R, outros, acoes, chega, entra, sai, LG, get dentro() { return dentro; }, colet, ganha, get estado() { return estado; }, atualizaObjetivo, final, jogoFabrica, jogoSinos, jogoPalavra, get acaoPerto() { return acaoPerto; }, fala, abrePainel, fechaPainel, salva, trem, solidos } };
}
