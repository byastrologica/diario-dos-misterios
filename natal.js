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
@media (max-width:720px),(pointer:coarse) and (max-height:520px){.nt-bt em{display:none}.nt-bt{padding:8px 11px}}
.nt-obj{position:absolute;left:10px;top:60px;background:rgba(10,18,40,.6);border:2px solid rgba(232,199,122,.8);border-radius:12px;padding:4px 10px;font-weight:800;font-size:13px;display:flex;gap:7px;align-items:center;pointer-events:none;max-width:min(330px,42vw);line-height:1.25;z-index:3}
@media (max-height:520px){.nt-obj{top:54px;font-size:12px;padding:3px 8px}}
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
  const raiz = document.createElement('div'); raiz.className = 'nt'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Vila do Natal');
  raiz.innerHTML = `<canvas></canvas>
   <div class="nt-topo"><div class="nt-marca">🎄 Vila do Natal <small class="nt-est">⭐ 0/12</small></div><span class="nt-esp"></span>
    <button class="nt-bt" data-b="caderno" aria-label="Caderno de pistas">📓<em> Pistas</em></button><button class="nt-bt" data-b="cam" aria-label="Trocar câmera">📷</button><button class="nt-bt" data-b="ajuda" aria-label="Ajuda">❓</button><button class="nt-bt v" data-b="sair" aria-label="Voltar para a estação">🚂<em> Voltar</em></button></div>
   <div class="nt-obj" hidden><i>➤</i><span></span></div><div class="nt-dica"></div><div class="nt-leg"></div><div class="nt-log"></div>
   <button class="nt-acao" hidden></button>
   <div class="nt-joy"><i></i></div><div class="nt-ctl"><button data-b="neve" aria-label="Jogar bola de neve">❄️</button><button data-b="pula" aria-label="Pular">⤴️</button></div>
   <canvas class="nt-fogos"></canvas><div class="nt-flash"></div>`;
  document.body.append(raiz);
  const $ = s => raiz.querySelector(s);
  const cv = raiz.querySelector('canvas');
  const R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  const prQ = globalThis.prAuto ? globalThis.prAuto(R, 1.75) : (R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)), () => {});
  R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  const cena = new T.Scene(); cena.fog = new T.FogExp2('#24365e', .0135);
  const cam = new T.PerspectiveCamera(55, 1, .1, 900);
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
  const fachadas = [fachada('#8e3b2c', '#5a2a22', 0), fachada('#6d3a2e', '#3e2620', 1), fachada('#9a5a3a', '#5c3a28', 0), fachada('#5e4a3e', '#3a2e28', 1)];
  const telhado = M('#e9eff9', { roughness: .65 }), beiral = M('#2b2622'), pedra = M('#8d8f98', { roughness: .9 }), pedraEsc = M('#5d6170'), madeira = M('#6b4528'), dourado = M('#d7a640', { metalness: .75, roughness: .3 }), ferro = M('#1c1e24', { metalness: .6, roughness: .45 });
  const brilhoT = texDe(T, 64, 64, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }, false);
  const halo = (cor, s, x, y, z, pai = cena, op = .8) => { const sp = new T.Sprite(new T.SpriteMaterial({ map: brilhoT, color: cor, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false })); sp.scale.set(s, s, 1); sp.position.set(x, y, z); pai.add(sp); return sp; };
  const placa = (txt, w, h, cor = '#ffe9b0', fundo = '#3a0f14', pai = cena, fs = 64) => { const t = texDe(T, 1024, Math.round(1024 * h / w), (x, W, H) => { x.fillStyle = fundo; x.fillRect(0, 0, W, H); x.strokeStyle = '#e8c77a'; x.lineWidth = 14; x.strokeRect(10, 10, W - 20, H - 20); x.font = `900 ${fs * W / 512}px Georgia,"Times New Roman",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = cor; x.shadowBlur = 24; x.fillStyle = cor; x.fillText(txt, W / 2, H / 2 + 4); });
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: .9, roughness: .6 })); pai.add(m); return m; };

  /* ---------- céu, lua, luzes ---------- */
  const ceuT = texDe(T, 1024, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#050a1c'); g.addColorStop(.42, '#122450'); g.addColorStop(.5, '#2a4378'); g.addColorStop(.56, '#3c5487'); g.addColorStop(1, '#3c5487'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { const y = r0() * h * .48, a = .3 + r0() * .7; x.fillStyle = `rgba(255,255,255,${a * (1 - y / (h * .5))})`; const s = r0() < .06 ? 2 : 1; x.fillRect(r0() * w, y, s, s); } });
  const ceu = new T.Mesh(new T.SphereGeometry(600, 48, 24), new T.MeshBasicMaterial({ map: ceuT, side: T.BackSide, fog: false, depthWrite: false })); cena.add(ceu);
  const luaC = halo('#dfe8ff', 60, -180, 210, -420, cena, .9); luaC.material.fog = false; const luaD = new T.Mesh(new T.CircleGeometry(15, 40), new T.MeshBasicMaterial({ color: '#f4f6ff', fog: false })); luaD.position.set(-180, 210, -421); luaD.lookAt(0, 0, 0); cena.add(luaD);
  cena.add(new T.HemisphereLight('#8aa3e0', '#1c2238', .75));
  const luar = new T.DirectionalLight('#b9cbff', 1.35); luar.position.set(-30, 50, -40); luar.castShadow = true; luar.shadow.mapSize.set(2048, 2048);
  Object.assign(luar.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 140 }); luar.shadow.bias = -.0006; cena.add(luar); cena.add(luar.target);

  /* ---------- chão, ruas, morros e pinheiros ---------- */
  const chao = add(new T.PlaneGeometry(420, 420), M('#ffffff', { map: texNeve, roughness: .92 }), 0, 0, 0, cena, false); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true;
  const rua = (x, z, w, d, rot = 0) => { const t = texRua.clone(); t.needsUpdate = true; t.repeat.set(1, d / 6); const m = add(new T.PlaneGeometry(w, d), M('#ffffff', { map: t, roughness: .95 }), x, .02, z, cena, false); m.rotation.x = -Math.PI / 2; m.rotation.z = rot; m.receiveShadow = true; return m; };
  rua(0, 22, 9, 40); rua(0, -8, 9, 30); rua(14, 0, 9, 22, Math.PI / 2); rua(-14, 0, 9, 22, Math.PI / 2);
  { const p = add(new T.CircleGeometry(15, 48), M('#ffffff', { map: (() => { const t = texRua.clone(); t.needsUpdate = true; t.repeat.set(3, 3); return t; })(), roughness: .95 }), 0, .025, 0, cena, false); p.rotation.x = -Math.PI / 2; p.receiveShadow = true; }
  /* morros em volta (fecham a vila) */
  const morroM = M('#e4ebf7', { roughness: .95, flatShading: true });
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, r = 118 + r0() * 30, s = 22 + r0() * 26; const m = add(new T.IcosahedronGeometry(1, 2), morroM, Math.cos(a) * r, -s * .25, Math.sin(a) * r, cena, false); m.scale.set(s * 1.6, s * (.5 + r0() * .5), s * 1.3); m.rotation.y = r0() * 6; }
  /* pinheiros nevados (instanciados) */
  const pinGeo = new T.ConeGeometry(1, 2.6, 9), neveGeo = new T.ConeGeometry(.62, 1.1, 9), troncoGeo = new T.CylinderGeometry(.14, .2, .8, 6);
  const pinM = M('#1b3b2c', { roughness: .9 }), neveM = M('#eef3fb', { roughness: .8 }), troncoM = M('#4a3020');
  const pinheiros = []; { const rr = rng(21); for (let i = 0; i < 340; i++) { const a = rr() * Math.PI * 2, r = 62 + rr() * 62, x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 34 && Math.abs(x) < 120 && z < 60) continue; pinheiros.push([x, z, .9 + rr() * 1.6, rr() * 6]); }
    for (const [x, z] of [[-30, 32], [-36, 26], [24, 34], [34, 30], [-44, -6], [44, -30], [-40, -34], [12, -40], [-14, -42], [50, 6]]) pinheiros.push([x, z, 1.2 + rr() * .6, rr() * 6]); }
  const nP = pinheiros.length, iPin = new T.InstancedMesh(pinGeo, pinM, nP * 3), iNev = new T.InstancedMesh(neveGeo, neveM, nP * 3), iTr = new T.InstancedMesh(troncoGeo, troncoM, nP);
  { const o = new T.Object3D(); pinheiros.forEach(([x, z, s, ry], i) => { o.rotation.set(0, ry, 0); o.position.set(x, .4 * s, z); o.scale.setScalar(s); o.updateMatrix(); iTr.setMatrixAt(i, o.matrix);
      for (let k = 0; k < 3; k++) { const kk = 1 - k * .24; o.position.set(x, s * (1.5 + k * 1.15), z); o.scale.set(s * kk * 1.25, s * kk, s * kk * 1.25); o.updateMatrix(); iPin.setMatrixAt(i * 3 + k, o.matrix); o.position.y += s * .78 * kk; o.scale.set(s * kk * 1.05, s * kk * .85, s * kk * 1.05); o.updateMatrix(); iNev.setMatrixAt(i * 3 + k, o.matrix); } });
    for (const m of [iPin, iNev, iTr]) { m.castShadow = true; m.receiveShadow = true; cena.add(m); } }

  /* ---------- prédios ---------- */
  const solidos = []; /* {x,z,w,d} caixas e {x,z,r} círculos */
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
    const giroA = Math.abs(Math.sin(giro)) > .5; solidos.push({ x, z, w: giroA ? d + .4 : w + .4, d: giroA ? w + .4 : d + .4 }); return g; }
  const texTijoloM = M('#ffffff', { map: repete(texTijolo('#7a3a2c', '#4a2a22'), 1, 1) });
  const chamines = [];
  /* praça: anel de casas em volta */
  const casas = [[-20, -14, 10, 8, 9, 0, 0], [-31, -15, 9, 8, 7, 1, 0], [20, -14, 10, 8, 10, 2, 0], [-20, 13, 9, 8, 8, 3, Math.PI], [20, 13, 9, 8, 9, 1, Math.PI], [-31, 13, 9, 7, 7, 2, Math.PI],
    [31, 13, 8, 7, 8, 0, Math.PI], [-11, -26, 8, 8, 9, 3, 0], [11, -26, 8, 8, 8, 2, 0], [-12, 31, 8, 8, 7, 1, Math.PI], [12, 31, 7, 7, 8, 0, Math.PI]];
  for (const c of casas) chamines.push(predio(...c).userData.chamine);

  /* ---------- a árvore gigante da praça ---------- */
  const arvore = new T.Group(); cena.add(arvore);
  const agulhas = texDe(T, 256, 256, (x, w, h) => { x.fillStyle = '#16341f'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 30 + r0() * 50 | 0; x.strokeStyle = `rgb(${v * .4 | 0},${v + 20},${v * .55 | 0})`; x.lineWidth = 1.5; const px = r0() * w, py = r0() * h; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r0() - .5) * 10, py + 6 + r0() * 8); x.stroke(); } });
  repete(agulhas, 3, 2);
  const arvM = M('#ffffff', { map: agulhas, roughness: .9 }); add(new T.CylinderGeometry(.6, .9, 3, 10), M('#3c2616'), 0, 1.5, 0, arvore);
  const NIV = 7; for (let k = 0; k < NIV; k++) { const f = k / NIV, r = 6.2 * (1 - f * .82), hh = 4.2 - f * 1.4, y = 2.4 + k * 2.05; add(new T.ConeGeometry(r, hh, 22, 1, true), arvM, 0, y + hh / 2, 0, arvore); const nv = add(new T.ConeGeometry(r * .97, hh * .35, 22, 1, true), M('#eef3fb', { transparent: true, opacity: .55 }), 0, y + hh * .9, 0, arvore, false); }
  /* luzinhas piscando */
  const NB = 520, bulbos = new T.InstancedMesh(new T.SphereGeometry(.09, 8, 6), B('#ffffff', { toneMapped: false }), NB), corB = ['#ffcf5a', '#ff4a3a', '#5ad1ff', '#7dff8a', '#ff8ad8', '#fff3cf'], baseB = [];
  { const o = new T.Object3D(), c = new T.Color(); for (let i = 0; i < NB; i++) { const f = Math.pow(r0(), .8), y = 2.6 + f * 14, r = 6.0 * (1 - (y - 2.4) / 16.5) * (.86 + .1 * ((y * 2) % 1)) + .1, a = r0() * Math.PI * 2; o.position.set(Math.cos(a) * r, y, Math.sin(a) * r); o.updateMatrix(); bulbos.setMatrixAt(i, o.matrix); c.set(corB[i % corB.length]); baseB.push(c.clone()); bulbos.setColorAt(i, c); } arvore.add(bulbos); }
  /* festão dourado em espiral e estrela */
  { const pts = []; for (let i = 0; i <= 260; i++) { const k = i / 260, y = 2.8 + k * 13.5, r = 5.3 * (1 - (y - 2.4) / 16.5) * (.86 + .1 * ((y * 2) % 1)) + .15, a = k * Math.PI * 2 * 6.5; pts.push(new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)); } add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 400, .07, 6), M('#e8c060', { metalness: .8, roughness: .25, emissive: '#6a4a10', emissiveIntensity: .5 }), 0, 0, 0, arvore, false); }
  const est = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .45 : 1.05, a = i / 10 * Math.PI * 2 + Math.PI / 2; i ? est.lineTo(Math.cos(a) * r, Math.sin(a) * r) : est.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const estrela = add(new T.ExtrudeGeometry(est, { depth: .25, bevelEnabled: true, bevelSize: .06, bevelThickness: .06 }), M('#ffd84a', { emissive: '#ffc020', emissiveIntensity: 1.4, metalness: .6, roughness: .3 }), 0, 17.9, 0, arvore, false);
  halo('#ffd76a', 6, 0, 18, 0, arvore, .85);
  const luzArv = new T.PointLight('#ffb35a', 60, 30, 1.6); luzArv.position.set(0, 7, 0); arvore.add(luzArv);
  /* presentes embaixo */
  { const cs = ['#a3162a', '#1f5a32', '#d8b04a', '#2a4a8a', '#f2efe6']; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + r0() * .2, r = 3.6 + r0() * 1.6, s = .5 + r0() * .5; const p = add(new T.BoxGeometry(s, s * .8, s), M(cs[i % 5], { roughness: .5 }), Math.cos(a) * r, s * .4, Math.sin(a) * r, arvore); p.rotation.y = r0() * 3;
      add(new T.BoxGeometry(s + .02, s * .8 + .02, .1), M('#f2d27a', { metalness: .5, roughness: .4 }), 0, 0, 0, p, false); add(new T.BoxGeometry(.1, s * .8 + .02, s + .02), M('#f2d27a', { metalness: .5, roughness: .4 }), 0, 0, 0, p, false); } }
  solidos.push({ x: 0, z: 0, r: 5.2 });

  /* ---------- postes de luz ---------- */
  const postes = [[-5.5, 8], [5.5, 8], [-5.5, 22], [5.5, 22], [-5.5, 36], [5.5, 36], [-5.5, -10], [5.5, -10], [-5.5, -20], [5.5, -20], [10, -5.5], [20, -5.5], [10, 5.5], [20, 5.5], [-10, -5.5], [-20, -5.5], [-10, 5.5], [-20, 5.5]];
  for (const [x, z] of postes) { add(new T.CylinderGeometry(.08, .13, 4.2, 8), ferro, x, 2.1, z); add(new T.BoxGeometry(.42, .55, .42), ferro, x, 4.45, z); add(new T.BoxGeometry(.32, .42, .32), B('#ffd9a0', { toneMapped: false }), x, 4.45, z, cena, false); add(new T.ConeGeometry(.36, .3, 4), ferro, x, 4.9, z).rotation.y = Math.PI / 4; halo('#ffbf6a', 2.4, x, 4.45, z, cena, .75); solidos.push({ x, z, r: .3 }); }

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
    const feixe = new T.Mesh(new T.ConeGeometry(4, 26, 24, 1, true), new T.MeshBasicMaterial({ color: '#fff3c8', transparent: true, opacity: .07, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); feixe.rotation.z = Math.PI / 2; feixe.position.set(18.8, 3.5, 0); loco.add(feixe);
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
  halo('#ffbd6a', 26, -14, 2.8, 0, trem, .25);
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
  { const gelo = add(new T.CircleGeometry(LAGO.r, 64), new T.MeshStandardMaterial({ color: '#a9d6f2', roughness: .08, metalness: .35, envMapIntensity: 1 }), LAGO.x, .04, LAGO.z, cena, false); gelo.rotation.x = -Math.PI / 2; gelo.receiveShadow = true;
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
  function criaNoel() { const g = new T.Group(); const verm = M('#b3141f', { roughness: .7 }), pelo = M('#f6f3ec', { roughness: .95 });
    add(new T.CylinderGeometry(.55, .75, 1.3, 20), verm, 0, .95, 0, g); add(new T.TorusGeometry(.62, .1, 8, 24), pelo, 0, .35, 0, g).rotation.x = Math.PI / 2; add(new T.CylinderGeometry(.6, .6, .16, 20), M('#1c1612'), 0, 1.05, 0, g); add(new T.BoxGeometry(.22, .2, .05), dourado, 0, 1.05, .6, g);
    rosto(g, 1.95, .33); add(new T.SphereGeometry(.34, 18, 14), pelo, 0, 1.68, .16, g).scale.set(1, 1.2, .8); add(new T.SphereGeometry(.12, 10, 8), pelo, -.1, 1.88, .3, g); add(new T.SphereGeometry(.12, 10, 8), pelo, .1, 1.88, .3, g);
    add(new T.ConeGeometry(.36, .7, 18), verm, 0, 2.45, -.05, g).rotation.x = -.35; add(new T.TorusGeometry(.33, .08, 8, 20), pelo, 0, 2.18, 0, g).rotation.x = Math.PI / 2; add(new T.SphereGeometry(.12, 10, 8), pelo, 0, 2.72, -.3, g);
    for (const s of [-1, 1]) { const b = add(new T.CylinderGeometry(.13, .15, .8, 10), verm, s * .68, 1.2, 0, g); b.rotation.z = s * .4; add(new T.SphereGeometry(.13, 10, 8), M('#1c1612'), s * .82, .85, 0, g); add(new T.BoxGeometry(.26, .2, .4), M('#1c1612'), s * .22, .12, .05, g); }
    return g; }
  function criaDuende(cor = '#2f7a3a') { const g = new T.Group(); add(new T.CylinderGeometry(.28, .4, .7, 14), M(cor), 0, .55, 0, g); add(new T.CylinderGeometry(.42, .42, .1, 14), M('#7a1418'), 0, .3, 0, g);
    rosto(g, 1.15, .32, '#e6a882'); for (const s of [-1, 1]) { const o = add(new T.ConeGeometry(.08, .3, 8), M('#e6a882'), s * .38, 1.2, 0, g); o.rotation.z = -s * 1.2; add(new T.CylinderGeometry(.07, .07, .35, 8), M('#7a1418'), s * .14, .1, 0, g); }
    const ch = new T.Group(); ch.position.y = 1.36; g.add(ch); add(new T.TorusGeometry(.33, .07, 8, 20), M('#f2efe6'), 0, .04, 0, ch).rotation.x = Math.PI / 2; const cn = add(new T.ConeGeometry(.33, .8, 16), M('#b3141f'), 0, .42, -.08, ch); cn.rotation.x = -.45; add(new T.SphereGeometry(.09, 8, 6), M('#f2efe6'), 0, .72, -.36, ch); g.userData.chapeu = ch; return g; }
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
  const duendes = []; [[-8, 4, '#2f5a8a'], [8, -3, '#7a3a8a'], [26, -22, '#2f7a3a'], [-27, -23, '#8a6a2a'], [-34, 16, '#2f7a3a'], [34, 6, '#8a2a3a']].forEach(([x, z, c]) => { const d = criaDuende(c); d.position.set(x, 0, z); d.rotation.y = r0() * 6; cena.add(d); duendes.push(d); });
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
  const NPEG = 140, pegadas = new T.InstancedMesh(new T.PlaneGeometry(.55, .55).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: pegT, color: '#b48cff', transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }), NPEG);
  pegadas.count = 0; cena.add(pegadas);
  function marcaCaminho(pts, cor) { const o = new T.Object3D(); let n = 0; for (let s = 0; s < pts.length - 1; s++) { const [ax, az] = pts[s], [bx, bz] = pts[s + 1], L = Math.hypot(bx - ax, bz - az), ang = Math.atan2(bx - ax, bz - az); for (let d = 0; d < L && n < NPEG; d += 1.3) { const k = d / L, lado = (n % 2 ? 1 : -1) * .22; o.position.set(ax + (bx - ax) * k + Math.cos(ang) * lado, .04, az + (bz - az) * k - Math.sin(ang) * lado); o.rotation.set(0, ang, 0); o.updateMatrix(); pegadas.setMatrixAt(n++, o.matrix); } }
    pegadas.count = n; pegadas.instanceMatrix.needsUpdate = true; pegadas.material.color.set(cor); }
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
  const camO = { yaw: 0, pitch: .32, dist: 6.2, prim: false };
  const outros = {};
  const nomeDe = (n, u) => rede ? rede.nome(n, u) : (n || u);

  /* ---------- colisão ---------- */
  function empurra(p, raio = .4) { for (const s of solidos) { if (s.r != null) { const dx = p.x - s.x, dz = p.z - s.z, d = Math.hypot(dx, dz), m = s.r + raio; if (d < m && d > 1e-4) { p.x = s.x + dx / d * m; p.z = s.z + dz / d * m; } }
      else { const hx = s.w / 2 + raio, hz = s.d / 2 + raio, dx = p.x - s.x, dz = p.z - s.z; if (Math.abs(dx) < hx && Math.abs(dz) < hz) { const px = hx - Math.abs(dx), pz = hz - Math.abs(dz); if (px < pz) p.x = s.x + Math.sign(dx || 1) * hx; else p.z = s.z + Math.sign(dz || 1) * hz; } } }
    const d = Math.hypot(p.x, p.z); if (d > 92) { p.x *= 92 / d; p.z *= 92 / d; } if (p.z > ZT - 1.4) p.z = ZT - 1.4; }
  const noGelo = (x, z) => Math.hypot(x - LAGO.x, z - LAGO.z) < LAGO.r;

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
  function atualizaObjetivo() { const P = PISTAS[Math.min(S.etapa, PISTAS.length - 1)]; objEl.hidden = false; objEl.querySelector('span').textContent = (S.etapa >= 8 ? '⭐ ' : '🔎 ') + P.t;
    if (S.etapa === 1) marcaCaminho([[2, 36], [2, 8], [12, 6], [24, -6], [30, -20]], '#b48cff'); else if (S.etapa === 4) marcaCaminho([[-34, 22], [-20, 18], [8, 14], [26, 14]], '#ffd29a'); else if (S.etapa === 5) marcaCaminho([[0, -14], [0, -30], [0, -46]], '#9fe6ff'); else pegadas.count = 0;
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
  const trocaCam = () => { camO.prim = !camO.prim; euB.g.visible = !camO.prim; };
  let arr = null; cv.addEventListener('pointerdown', e => { arr = { id: e.pointerId, x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!arr || e.pointerId !== arr.id) return; camO.yaw -= (e.clientX - arr.x) * .006; camO.pitch = Math.max(-.4, Math.min(1.1, camO.pitch + (e.clientY - arr.y) * .004)); arr.x = e.clientX; arr.y = e.clientY; });
  const solta = () => { arr = null; }; cv.addEventListener('pointerup', solta); cv.addEventListener('pointercancel', solta);
  cv.addEventListener('wheel', e => { camO.dist = Math.max(3, Math.min(12, camO.dist + e.deltaY * .005)); }, { passive: true });
  { const jz = $('.nt-joy'), ji = jz.querySelector('i'); let jid = null; const mv = e => { const r = jz.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.min(1, Math.hypot(dx, dy) / (r.width / 2)), a = Math.atan2(dy, dx); joy = { x: Math.cos(a) * d, y: Math.sin(a) * d }; ji.style.transform = `translate(${joy.x * 38}px,${joy.y * 38}px)`; };
    jz.addEventListener('pointerdown', e => { e.stopPropagation(); jid = e.pointerId; jz.setPointerCapture(jid); mv(e); }); jz.addEventListener('pointermove', e => { if (e.pointerId === jid) mv(e); });
    const fim = () => { jid = null; joy = { x: 0, y: 0 }; ji.style.transform = ''; }; jz.addEventListener('pointerup', fim); jz.addEventListener('pointercancel', fim); }
  const acaoBt = $('.nt-acao'); acaoBt.addEventListener('click', e => { e.stopPropagation(); if (acaoPerto && !painel && !falando) acaoPerto.faz(); });
  raiz.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (!b) return; const k = b.dataset.b;
    if (k === 'sair') sair(); else if (k === 'cam') trocaCam(); else if (k === 'neve') lancaBola(); else if (k === 'pula') pulaT = true;
    else if (k === 'ajuda') abrePainel(`<h2>❓ Como jogar</h2><p style="text-align:left">${toque ? '🕹️ Bolinha à esquerda: andar. Arraste a tela: girar a câmera.<br>❄️ jogar bola de neve · ⤴️ pular' : '⌨️ Setas ou W A S D: andar · Espaço: pular<br>🖱️ Arraste a tela: girar a câmera · Rodinha: perto/longe<br>E: falar e usar · Q: bola de neve · C: câmera'}<br><br>🔎 O que fazer agora aparece no topo, e a <b>coluna de luz dourada</b> mostra onde ir.<br>📓 No caderno ficam as pistas que você achou.<br>⭐ Tem 12 estrelas douradas escondidas pela vila!</p><div class="nt-acoes"><button data-f="1">Entendi!</button></div>`, e => { if (e.target.closest('[data-f]')) fechaPainel(); });
    else if (k === 'caderno') { const L = PISTAS.slice(1, 9).map((P, i) => `<li class="${S.etapa > i + 1 ? '' : 'f'}">${S.etapa > i + 1 ? (P.pista || P.t) : '???'}</li>`).join(''); abrePainel(`<h2>📓 Caderno do detetive</h2><div class="nt-caderno"><ol>${L}</ol></div><p>⭐ Estrelas douradas: <b>${S.estrelas.length} de 12</b></p><div class="nt-acoes"><button data-f="1">Fechar</button>${S.etapa >= 8 ? '<button class="v" data-z="1">🔁 Jogar a história de novo</button>' : ''}</div>`, e => { if (e.target.closest('[data-f]')) fechaPainel(); if (e.target.closest('[data-z]')) { S.etapa = 0; S.renas = []; S.letras = []; S.lanternas = []; salva(); fechaPainel(); location.reload(); } }); } });

  /* ---------- rede ---------- */
  function atualizaOutros() { if (!rede) return; const vivos = new Set();
    for (const p of rede.online()) { if (p.u === rede.eu || p.z !== 'n') continue; vivos.add(p.u); let o = outros[p.u];
      if (!o) { const Bv = monta(p.u), g = new T.Group(); g.add(Bv.g); const rt = rotuloNome(nomeDe(p.n, p.u), '#bff0ff'); rt.position.y = 1.75; g.add(rt); cena.add(g); o = outros[p.u] = { B: Bv, g, n: nomeDe(p.n, p.u), fase: 0, sb: '' }; if (p.p) { g.position.set(p.p[0], p.p[2] || 0, p.p[1]); } log(`👋 ${o.n} chegou na vila!`); }
      if (p.p) o.alvo = { x: p.p[0], z: p.p[1], y: p.p[2] || 0, yaw: +(p.q && p.q[0]) || 0, modo: +(p.q && p.q[1]) || 0 }; }
    for (const u in outros) if (!vivos.has(u)) { cena.remove(outros[u].g); log(`🚂 ${outros[u].n} voltou para a estação`); delete outros[u]; } }
  function recebe(m) { if (!m) return; if (m.t === 'online') { atualizaOutros(); return; }
    if (m.t === 'pos' && m.z === 'n') { let o = outros[m.u]; if (!o) { atualizaOutros(); o = outros[m.u]; if (!o) return; } if (m.p && m.q) { o.alvo = { x: m.p[0], z: m.p[1], y: m.p[2] || 0, yaw: +m.q[0] || 0, modo: +m.q[1] || 0 };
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
    eu.x = 2; eu.z = ZT - 5; eu.yaw = 0; camO.yaw = 0; atualizaObjetivo(); if (S.etapa >= 8) fimPosicoes(); if (rede && rede.conectado()) atualizaOutros(); dica(toque ? '🕹️ Use a bolinha para andar e arraste a tela para olhar.' : '⌨️ Setas para andar · arraste para olhar · E para falar', 6000);
    if (S.etapa === 0) setTimeout(() => { if (S.etapa === 0) dica('👉 O Pipo, o duende, está esperando você na plataforma!'); }, 6500); }

  /* ---------- laço ---------- */
  let raf = 0, tAnt = performance.now(), t = 0, acaoPerto = null; const _v = new T.Vector3(), _w = new T.Vector3();
  function laco(agora) { raf = requestAnimationFrame(laco); const dt = Math.min(.05, (agora - tAnt) / 1000); tAnt = agora; t += dt;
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
      prQ(dt); R.render(cena, cam); fogos(dt); return; }
    if (Math.random() < dt * 1.2) fumaca(trem.position.x + 16.8, 5.3, ZT, 1.6, 0, 1.4, 4);

    /* andar */
    const parado = !!(painel || falando);
    let ix = ((tec.d || tec.arrowright) ? 1 : 0) - ((tec.a || tec.arrowleft) ? 1 : 0) + joy.x, iz = ((tec.s || tec.arrowdown) ? 1 : 0) - ((tec.w || tec.arrowup) ? 1 : 0) + joy.y;
    if (parado) ix = iz = 0; const im = Math.min(1, Math.hypot(ix, iz)), gelo = noGelo(eu.x, eu.z), vmax = (tec.shift ? 6.2 : 4.4);
    const cy = Math.cos(camO.yaw), sy = Math.sin(camO.yaw), wx = ix * cy + iz * sy, wz = -ix * sy + iz * cy;
    const ax = im > .05 ? wx / Math.hypot(wx, wz) * im * vmax : 0, az = im > .05 ? wz / Math.hypot(wx, wz) * im * vmax : 0, kk = gelo ? 1.2 : 12;
    eu.vx += (ax - eu.vx) * Math.min(1, dt * kk); eu.vz += (az - eu.vz) * Math.min(1, dt * kk);
    eu.x += eu.vx * dt; eu.z += eu.vz * dt; empurra(eu); const vel = Math.hypot(eu.vx, eu.vz);
    if (vel > .3 && im > .05) { const alvoY = Math.atan2(-eu.vx, -eu.vz); let d = alvoY - eu.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); eu.yaw += d * Math.min(1, dt * 10); }
    if ((tec[' '] || pulaT) && eu.y <= 0 && !parado) { eu.vy = 5.2; tone(520, .08, 'triangle', .02); } pulaT = false; eu.vy -= 14 * dt; eu.y = Math.max(0, eu.y + eu.vy * dt); if (eu.y <= 0) eu.vy = 0;
    eu.modo = eu.y > .05 ? 'pular' : vel > .5 ? (gelo ? 'patinar' : 'andar') : 'parado';
    if (vel > .5 && !gelo) { passo += dt * vel; if (passo > 1.4) { passo = 0; tone(90 + Math.random() * 30, .05, 'triangle', .008); } }
    euG.position.set(eu.x, eu.y, eu.z); euG.rotation.y = eu.yaw + Math.PI; if (!euB.fake && ctx.av && ctx.av.anima) ctx.av.anima(euB, t, eu.modo === 'patinar' ? 'dancar' : eu.modo === 'pular' ? 'pular' : eu.modo);
    if (eu.modo === 'patinar') euG.rotation.z = Math.sin(t * 3) * .12; else euG.rotation.z = 0;
    /* câmera em 3ª pessoa (ou 1ª) */
    if (!arr && vel > 1.2 && !camO.prim) { let d = eu.yaw - camO.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); camO.yaw += d * dt * .8; }
    if (camO.prim) { cam.position.set(eu.x, eu.y + 1.45, eu.z); _v.set(eu.x - Math.sin(camO.yaw) * 5, eu.y + 1.45 - (camO.pitch - .32) * 4, eu.z - Math.cos(camO.yaw) * 5); cam.lookAt(_v); eu.yaw = camO.yaw; }
    else { const cp = Math.cos(camO.pitch); let D = camO.dist;
      /* a câmera não entra nas casas: encurta até o primeiro prédio no caminho */
      for (let k = 1; k <= 14; k++) { const dd = D * k / 14, px = eu.x + Math.sin(camO.yaw) * dd * cp, pz = eu.z + Math.cos(camO.yaw) * dd * cp, py = eu.y + 1.3 + Math.sin(camO.pitch) * dd;
        if (solidos.some(q => q.r == null ? (Math.abs(px - q.x) < q.w / 2 + .3 && Math.abs(pz - q.z) < q.d / 2 + .3 && py < 12) : q.r > 1 && Math.hypot(px - q.x, pz - q.z) < q.r + .2 && py < 8)) { D = Math.max(1.2, D * (k - 1) / 14); break; } }
      camO.dReal = camO.dReal == null ? D : camO.dReal + (D - camO.dReal) * Math.min(1, dt * (D < camO.dReal ? 14 : 3)); D = camO.dReal;
      cam.position.set(eu.x + Math.sin(camO.yaw) * D * cp, eu.y + 1.3 + Math.sin(camO.pitch) * D, eu.z + Math.cos(camO.yaw) * D * cp); if (cam.position.y < .4) cam.position.y = .4; cam.lookAt(eu.x, eu.y + 1.25, eu.z); }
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
    const P = PISTAS[Math.min(S.etapa, PISTAS.length - 1)], al = P.alvo(); if (al && S.etapa < 8) { farolObj.visible = true; farolObj.position.x = al.x; farolObj.position.z = al.z; const ang = Math.atan2(al.x - eu.x, al.z - eu.z) - Math.atan2(eu.x - cam.position.x, eu.z - cam.position.z); objEl.querySelector('i').style.transform = `rotate(${-ang * 180 / Math.PI - 90 + 180}deg)`; }
    else { farolObj.visible = false; objEl.querySelector('i').style.transform = 'none'; }
    /* rede */
    if (rede && rede.conectado()) { const ag = performance.now(), p = [+eu.x.toFixed(2), +eu.z.toFixed(2), +eu.y.toFixed(2)], q = [+eu.yaw.toFixed(2), { parado: 0, andar: 1, pular: 2, patinar: 3 }[eu.modo] || 0, S.etapa, 0, 0, bolaMarca, 0, 'natal'], ck = p.concat(q).join(',');
      if (ck !== ultCh && ag - ultEnv > 110) { rede.enviar({ t: 'pos', z: 'n', p, q }); ultCh = ck; ultEnv = ag; } }
    if (finalT >= 0) finalT += dt;
    prQ(dt); R.render(cena, cam); fogos(dt); }
  let passo = 0;
  raf = requestAnimationFrame(laco);

  function sair() { destroi(); onSair && onSair({ etapa: S.etapa }); }
  function destroi() { cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener('keydown', kd, true); document.removeEventListener('keyup', ku); if (INT) try { INT.fecha(intO); } catch (e) {}
    cena.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); R.dispose(); try { R.forceContextLoss(); } catch (e) {} raiz.remove(); }
  return { recebe, destroi, _dbg: { S, eu, camO, cena, cam, R, outros, acoes, chega, get estado() { return estado; }, atualizaObjetivo, final, jogoFabrica, jogoSinos, jogoPalavra, get acaoPerto() { return acaoPerto; }, fala, abrePainel, fechaPainel, salva, trem, solidos } };
}
