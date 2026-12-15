/* Parque das Renas, na Vila do Natal: a montanha-russa de madeira Trenó Relâmpago (puxada por renas), a Roda-Gigante
   (lá de cima dá para ver o Bastiland inteiro) e a Casa dos Espelhos (um labirinto de espelhos de verdade).
   Tudo anda no relógio: os trenós e a roda estão no mesmo lugar para todo mundo. Carregado pelo natal.js. */
const CSS = `
.nt-pas{position:absolute;left:0;right:0;margin:0 auto;width:max-content;bottom:max(16px,env(safe-area-inset-bottom));display:none;gap:8px;align-items:center;z-index:5;background:rgba(10,16,40,.62);border:2px solid rgba(255,255,255,.35);border-radius:999px;padding:6px 8px;color:#fff;font:800 16px Nunito,system-ui,sans-serif;max-width:96vw;flex-wrap:wrap;justify-content:center}
.nt-pas button{border:none;border-radius:999px;padding:10px 16px;min-height:46px;font:900 16px Nunito,system-ui,sans-serif;background:#ffd36a;color:#3a1206;cursor:pointer}
.nt-pas button.v{background:#e8344e;color:#fff}.nt-pas button[disabled]{opacity:.45}
.nt-pas span{padding:0 8px;white-space:nowrap}
.nt.nt-andando .nt-joy,.nt.nt-andando .nt-ctl,.nt.nt-andando .nt-acao{display:none!important}
.nt-vel{position:absolute;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.55) 100%);opacity:0;transition:opacity .2s}
.nt-bino{position:absolute;inset:0;pointer-events:none;z-index:2;display:none}.nt-bino svg{width:100%;height:100%;display:block}
.nt-cron{position:absolute;right:12px;top:58px;z-index:4;background:rgba(60,20,90,.7);color:#fff;border:2px solid #d8b4ff;border-radius:12px;padding:4px 10px;font:900 18px Nunito,system-ui,sans-serif;display:none}`;

export function criaParque(P) {
  const { T, cena, cam, R, add, M, B, halo, tone, sino, dica, legenda, flash, log, raiz, toque, criaRena, rotuloNome, solidos, acoes, eu, euG, euB, camO, usuario, rede, outros, ganha, hemi, luar, LG } = P;
  const somOn = P.somOn || (() => true);
  const st = document.createElement('style'); st.textContent = CSS; raiz.append(st);
  const hud = document.createElement('div'); hud.className = 'nt-pas'; raiz.append(hud);
  const velEl = document.createElement('div'); velEl.className = 'nt-vel'; raiz.append(velEl);
  const binoEl = document.createElement('div'); binoEl.className = 'nt-bino'; raiz.append(binoEl);
  function binoDesenha() { const w = raiz.clientWidth || innerWidth, h = raiz.clientHeight || innerHeight, r = Math.min(h * .46, w * .27), d = r * .78;
    binoEl.innerHTML = `<svg viewBox="0 0 ${w} ${h}"><defs><mask id="ntbm"><rect width="${w}" height="${h}" fill="#fff"/><circle cx="${w / 2 - d}" cy="${h / 2}" r="${r}" fill="#000"/><circle cx="${w / 2 + d}" cy="${h / 2}" r="${r}" fill="#000"/></mask><radialGradient id="ntbg"><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs><rect width="${w}" height="${h}" fill="#000" mask="url(#ntbm)"/><circle cx="${w / 2 - d}" cy="${h / 2}" r="${r}" fill="url(#ntbg)"/><circle cx="${w / 2 + d}" cy="${h / 2}" r="${r}" fill="url(#ntbg)"/></svg>`; }
  const cronEl = document.createElement('div'); cronEl.className = 'nt-cron'; raiz.append(cronEl);
  const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Y = V(0, 1, 0);
  const rng = seed => { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; };
  const r1 = rng(4242);
  const parque = new T.Group(); cena.add(parque);
  const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
  const placa = (txt, w, h, fundo = '#3a0f14', cor = '#ffe9b0', borda = '#e8c77a') => { const W = 1024, H = Math.round(W * h / w); const t = tex(W, H, (x) => { x.fillStyle = fundo; x.fillRect(0, 0, W, H); x.strokeStyle = borda; x.lineWidth = 16; x.strokeRect(10, 10, W - 20, H - 20);
      let fs = H * .6; x.font = `900 ${fs}px Nunito,"Segoe UI Emoji",sans-serif`; const tw = x.measureText(txt).width; if (tw > W - 80) { fs *= (W - 80) / tw; x.font = `900 ${fs}px Nunito,"Segoe UI Emoji",sans-serif`; } x.fillStyle = cor; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, W / 2, H / 2 + 4); });
    return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: .95, roughness: .6, side: T.DoubleSide })); };
  /* letreiro dos brinquedos, no mesmo estilo dos arcos da Ilha do Piquenique (Velhas Lembranças):
     caixa roxa-escura, moldura colorida, texto branco brilhando e lâmpadas piscando em volta, dos dois lados */
  const letreiros = [], lampG = new T.SphereGeometry(.06, 8, 6), _lc = new T.Color();
  function letreiro(txt, w, h, cor = '#ff5fa2') { const g = new T.Group(), W = 1024, H = Math.max(96, Math.round(W * h / w));
    const t = tex(W, H, x => { x.fillStyle = '#1b1030'; x.fillRect(0, 0, W, H); x.strokeStyle = cor; x.lineWidth = Math.max(10, H * .09); x.strokeRect(H * .07, H * .07, W - H * .14, H - H * .14);
      let fs = Math.min(H * .56, 150); x.font = `900 ${fs}px Nunito,"Segoe UI Emoji",sans-serif`; while (x.measureText(txt).width > W - H * .5 && fs > 20) { fs -= 3; x.font = `900 ${fs}px Nunito,"Segoe UI Emoji",sans-serif`; }
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = cor; x.shadowBlur = H * .14; x.fillStyle = '#fff'; x.fillText(txt, W / 2, H / 2 + 3); x.shadowBlur = 0; x.fillText(txt, W / 2, H / 2 + 3); });
    const face = new T.MeshBasicMaterial({ map: t }), lado = M('#2a1840', { roughness: .6 });
    add(new T.BoxGeometry(w, h, .14), [lado, lado, lado, lado, face, face], 0, 0, 0, g);
    const n = Math.max(6, Math.round(w / .36)), lamp = new T.InstancedMesh(lampG, new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), (n + 1) * 4), m4 = new T.Matrix4(); let k = 0;
    for (let i = 0; i <= n; i++) { const x = -w / 2 + i * w / n; for (const y of [h / 2 + .05, -h / 2 - .05]) for (const z of [-.08, .08]) { m4.makeTranslation(x, y, z); lamp.setMatrixAt(k, m4); lamp.setColorAt(k, _lc.set('#ffffff')); k++; } }
    lamp.userData.grupo = Array.from({ length: k }, (_, j) => Math.floor(j / 4) % 4); g.add(lamp); letreiros.push(lamp); return g; }
  function arcoBrinquedo(larg, txt, cor, alt = 4.2) { const g = new T.Group(), c = M(cor, { emissive: cor, emissiveIntensity: .25, roughness: .45 }), esc = M('#2a1840', { roughness: .6 });
    for (const sx of [-1, 1]) { const x = sx * larg / 2; add(new T.CylinderGeometry(.14, .18, alt, 12), c, x, alt / 2, 0, g); add(new T.CylinderGeometry(.2, .23, .18, 12), esc, x, .09, 0, g); add(new T.SphereGeometry(.2, 12, 10), c, x, alt + .1, 0, g); }
    const lt = letreiro(txt, larg + .3, Math.min(1.1, (larg + .3) * .22), cor); lt.position.y = alt - .45; g.add(lt); return g; }
  /* barras de madeira (instanciadas): de um ponto a outro */
  const _q = new T.Quaternion(), _m = new T.Matrix4(), _s = V(), _d = V(), _p = V();
  function barrasMesh(lista, mat, sombra = false) { const im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat, Math.max(1, lista.length));
    lista.forEach(([a, b, w, w2], i) => { _d.subVectors(b, a); const L = _d.length(); _q.setFromUnitVectors(Y, _d.normalize()); _p.addVectors(a, b).multiplyScalar(.5); _s.set(w, L, w2 || w); _m.compose(_p, _q, _s); im.setMatrixAt(i, _m); });
    im.castShadow = sombra; im.receiveShadow = true; return im; }

  /* ================= o caminho até o parque ================= */
  { const cam2 = add(new T.PlaneGeometry(30, 6), M('#c9d2e2', { roughness: .95 }), -38, .03, -2, parque, false); cam2.rotation.x = -Math.PI / 2; cam2.receiveShadow = true;
    const madeira = M('#5a3a22'), ouro = M('#d7a640', { metalness: .7, roughness: .3 });
    for (const s of [-1, 1]) { add(new T.CylinderGeometry(.45, .55, 9, 12), M('#b3141f', { roughness: .5 }), -52, 4.5, -2 + s * 5, parque); add(new T.SphereGeometry(.7, 14, 10), ouro, -52, 9.4, -2 + s * 5, parque); halo('#ffcf7a', 3, -52, 9.4, -2 + s * 5, parque, .8); }
    const pl = letreiro('🦌 PARQUE DAS RENAS', 9, 1.6, '#ff5fa2'); pl.position.set(-52, 8.4, -2); pl.rotation.y = Math.PI / 2; parque.add(pl);
    solidos.push({ x: -52, z: 3, r: .7 }, { x: -52, z: -7, r: .7 });
    /* placas de direção */
    const g = new T.Group(); g.position.set(-47, 0, 4.6); parque.add(g); add(new T.CylinderGeometry(.08, .1, 3, 8), madeira, 0, 1.5, 0, g);
    [['🎢 Trenó Relâmpago ➜', 2.7, -Math.PI / 2 + .9], ['🎡 Roda-Gigante ➜', 2.15, -Math.PI / 2 - .6], ['🪞 Casa dos Espelhos ➜', 1.6, -Math.PI / 2 - .25], ['🏔️ Montanha Encantada ➜', 1.05, -Math.PI / 2 - .1]].forEach(([t, y, r]) => { const p = placa(t, 2.6, .5, '#fff4d8', '#5a2a10', '#8a5a2a'); p.position.set(0, y, 0); p.rotation.y = r; g.add(p); });
    /* postes de luz pelo parque */
    for (const [x, z] of [[-60, -10], [-72, -14], [-60, 30], [-76, -36], [-64, -58], [-96, -12], [-100, 30], [-120, 34], [-118, -40]]) { add(new T.CylinderGeometry(.08, .12, 4, 8), M('#1c1e24', { metalness: .6 }), x, 2, z, parque); add(new T.SphereGeometry(.28, 10, 8), B('#fff1c8'), x, 4.1, z, parque, false); halo('#ffd08a', 2.6, x, 4.1, z, parque, .7); } }

  /* ================= 🎢 Trenó Relâmpago: montanha-russa de madeira ================= */
  const PTS = [[-60, 4, 1.6], [-60, 14, 1.6], [-60, 22, 1.6], [-62, 29, 2.2], [-68, 33, 4.5], [-80, 34, 13], [-92, 34, 22], [-104, 34, 31], [-112, 34, 36], [-118, 33, 37.5], [-124, 30, 37], [-128, 24, 32], [-131, 14, 18], [-133, 4, 4], [-133, -4, 2.5], [-132, -12, 12], [-130, -19, 22], [-126, -25, 21], [-118, -29, 14], [-108, -30, 6], [-98, -28, 3], [-90, -26, 12], [-82, -25, 20], [-74, -23, 13], [-68, -19, 7], [-66, -12, 8], [-70, -4, 13], [-80, 0, 15], [-92, 2, 9], [-104, 4, 3.5], [-112, 10, 3.2], [-110, 18, 6], [-100, 22, 11], [-88, 20, 7], [-80, 14, 4], [-74, 6, 3.5], [-70, -3, 3], [-64, -6, 2.2], [-60, -2, 1.8]];
  const curva = new T.CatmullRomCurve3(PTS.map(([x, z, y]) => V(x, y, z)), true, 'centripetal');
  const LEN = curva.getLength(), DS = .5, N = Math.ceil(LEN / DS), dsR = LEN / N, G = 9.81;
  const PX = new Float32Array(N * 3), TG = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const u = i / N, p = curva.getPointAt(u), t = curva.getTangentAt(u); PX.set([p.x, p.y, p.z], i * 3); TG.set([t.x, t.y, t.z], i * 3); }
  const idxPerto = ([x, z, y]) => { let b = 0, bd = 1e9; for (let i = 0; i < N; i++) { const d = (PX[i * 3] - x) ** 2 + (PX[i * 3 + 1] - y) ** 2 + (PX[i * 3 + 2] - z) ** 2; if (d < bd) { bd = d; b = i; } } return b; };
  const iL0 = idxPerto(PTS[4]), iL1 = idxPerto(PTS[9]), iB = idxPerto(PTS[34]);
  /* física: subida na corrente, depois só a gravidade (com atrito do vento e das rodas) e os freios no fim */
  const VEL = new Float32Array(N); { let v = 2.2; for (let i = 0; i < N; i++) { const s = i * dsR;
      if (i < iL0) v = 5.5; else if (i < iL1) v = 7.5;
      else { const a = i > 0 && i < N - 1 ? (PX[(i + 1) * 3 + 1] - PX[(i - 1) * 3 + 1]) / (2 * dsR) : 0; const ac = -G * a - .0009 * v * v - .012 * G; v = Math.sqrt(Math.max(1.2, v * v + 2 * ac * dsR));
        if (i >= iB) v = Math.min(v, Math.sqrt(1.4 * 1.4 + 2 * 5.2 * Math.max(0, LEN - s - 3))); }
      VEL[i] = v; } }
  const TS = new Float32Array(N + 1); for (let i = 0; i < N; i++) TS[i + 1] = TS[i] + dsR / Math.max(.5, VEL[i]);
  const RIDE = TS[N], PARADA = 6, CICLO = PARADA + RIDE;
  const sDeTempo = tt => { let a = 0, b = N; while (b - a > 1) { const m = (a + b) >> 1; if (TS[m] <= tt) a = m; else b = m; } const f = (tt - TS[a]) / Math.max(1e-6, TS[a + 1] - TS[a]); return (a + Math.min(1, f)) * dsR; };
  /* inclinação das curvas (como nas montanhas-russas de verdade): mais rápido e mais fechado = mais inclinado */
  const ESQ = new Float32Array(N * 3), CIMA = new Float32Array(N * 3); { const bruto = new Float32Array(N), t0 = V(), t1 = V(), esq = V();
    for (let i = 0; i < N; i++) { const a = (i - 2 + N) % N, b = (i + 2) % N; t0.fromArray(TG, a * 3); t1.fromArray(TG, b * 3); const k = t1.sub(t0).divideScalar(4 * dsR); esq.fromArray(TG, i * 3); esq.crossVectors(Y, esq).normalize(); bruto[i] = Math.atan(VEL[i] * VEL[i] * k.dot(esq) / G) * .85; }
    const ban = new Float32Array(N); for (let i = 0; i < N; i++) { let s = 0; for (let k = -14; k <= 14; k++) s += bruto[(i + k + N) % N]; ban[i] = Math.max(-1.05, Math.min(1.05, s / 29)); }
    const t = V(), up = V(), l = V(); for (let i = 0; i < N; i++) { t.fromArray(TG, i * 3); l.crossVectors(Y, t).normalize(); up.copy(Y).addScaledVector(t, -t.y).normalize(); const c = Math.cos(ban[i]), s = Math.sin(ban[i]);
      CIMA.set([up.x * c + l.x * s, up.y * c + l.y * s, up.z * c + l.z * s], i * 3); ESQ.set([l.x * c - up.x * s, l.y * c - up.y * s, l.z * c - up.z * s], i * 3); } }
  /* quadro (posição, frente, cima, lado) em qualquer ponto s da pista */
  function quadro(s, o) { s = ((s % LEN) + LEN) % LEN; const f = s / dsR, i = Math.floor(f) % N, j = (i + 1) % N, k = f - Math.floor(f);
    const L = (A, q) => q.set(A[i * 3] + (A[j * 3] - A[i * 3]) * k, A[i * 3 + 1] + (A[j * 3 + 1] - A[i * 3 + 1]) * k, A[i * 3 + 2] + (A[j * 3 + 2] - A[i * 3 + 2]) * k);
    L(PX, o.p); L(TG, o.f).normalize(); L(CIMA, o.u).normalize(); L(ESQ, o.l).normalize(); o.v = VEL[i] + (VEL[j] - VEL[i]) * k; o.i = i; return o; }
  const novoQ = () => ({ p: V(), f: V(), u: V(), l: V(), v: 0, i: 0 });
  /* trilhos: vigas de madeira laminada com chapa de aço por cima */
  const ponto = (i, la, ve, o) => o.set(PX[i * 3] + ESQ[i * 3] * la + CIMA[i * 3] * ve, PX[i * 3 + 1] + ESQ[i * 3 + 1] * la + CIMA[i * 3 + 1] * ve, PX[i * 3 + 2] + ESQ[i * 3 + 2] * la + CIMA[i * 3 + 2] * ve);
  function fita(perfil, mat, i0 = 0, i1 = N, fecha = true, fp = true) { const n = i1 - i0, np = perfil.length, pos = new Float32Array(n * np * 3), uv = new Float32Array(n * np * 2), idx = [], q = V();
    for (let a = 0; a < n; a++) { const i = (i0 + a) % N; for (let c = 0; c < np; c++) { ponto(i, perfil[c][0], perfil[c][1], q); pos.set([q.x, q.y, q.z], (a * np + c) * 3); uv.set([c / np, a * dsR / 2], (a * np + c) * 2); } }
    const m = fecha ? n : n - 1; for (let a = 0; a < m; a++) { const b = (a + 1) % n; for (let c = 0; c < (fp ? np : np - 1); c++) { const d = (c + 1) % np; idx.push(a * np + c, b * np + c, a * np + d, a * np + d, b * np + c, b * np + d); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const mm = new T.Mesh(g, mat); mm.receiveShadow = true; parque.add(mm); return mm; }
  const texMad = (base, esc) => { const t = tex(64, 512, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(${esc},${.05 + r1() * .12})`; x.fillRect(0, r1() * h, w, 1 + r1() * 3); } for (let i = 0; i < 8; i++) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, i * 64, w, 2); } }); t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
  const madTrilho = new T.MeshStandardMaterial({ color: '#b9946a', map: texMad('#c9a57a', '80,50,20'), roughness: .85 });
  const aco = new T.MeshStandardMaterial({ color: '#c8ccd4', metalness: .85, roughness: .32 });
  for (const s of [-1, 1]) { fita([[s * .62 - .12, -.36], [s * .62 + .12, -.36], [s * .62 + .12, -.03], [s * .62 - .12, -.03]], madTrilho); fita([[s * .62 - .14, -.035], [s * .62 + .14, -.035], [s * .62 + .14, 0], [s * .62 - .14, 0]], aco);
    fita([[s * .62 - .14, -.36], [s * .62 + .14, -.36], [s * .62 + .14, -.33], [s * .62 - .14, -.33]], aco); }
  /* corrente da subida */
  const texCor = tex(32, 256, (x, w, h) => { x.fillStyle = '#1a1a1e'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { x.strokeStyle = i % 2 ? '#7a7e88' : '#4a4e58'; x.lineWidth = 5; x.strokeRect(9, i * 16 + 2, 14, 12); } }); texCor.wrapS = texCor.wrapT = T.RepeatWrapping;
  const matCor = new T.MeshStandardMaterial({ map: texCor, metalness: .6, roughness: .5 }); fita([[-.1, -.08], [.1, -.08], [.1, -.04], [-.1, -.04]], matCor, iL0 - 4, iL1 + 2, false);
  /* dormentes */
  { const lista = [], q = V(), dir = V(); for (let i = 0; i < N; i += 2) { const a = ponto(i, -.85, -.42, V()), b = ponto(i, .85, -.42, V()); lista.push([a, b, .14, .3]); }
    /* passarela de manutenção na subida */
    for (let i = iL0; i < iL1; i += 2) { lista.push([ponto(i, 1.0, -.5, V()), ponto(i, 1.9, -.5, V()), .06, .5]); if (i % 6 === 0) lista.push([ponto(i, 1.9, -.5, V()), ponto(i, 1.9, .55, V()), .07]); }
    const im = barrasMesh(lista, new T.MeshStandardMaterial({ color: '#5a3a22', map: texMad('#6a4528', '30,15,5'), roughness: .9 })); im.castShadow = false; parque.add(im);
    const corr = []; for (let i = iL0; i < iL1 - 6; i += 6) corr.push([ponto(i, 1.9, .55, V()), ponto(i + 6, 1.9, .55, V()), .05]); parque.add(barrasMesh(corr, M('#c8ccd4', { metalness: .6 }))); }
  /* a estrutura de treliça de madeira branca (o "esqueleto" de uma montanha-russa de madeira) */
  const POSTES = []; { const lista = [], nos = []; const horiz = V(), q = V();
    const pertoDeOutro = (i) => { const x = PX[i * 3], y = PX[i * 3 + 1], z = PX[i * 3 + 2]; for (let j = 0; j < N; j += 2) { let ds = Math.abs(j - i); ds = Math.min(ds, N - ds) * dsR; if (ds < 18) continue; if (PX[j * 3 + 1] < y - 1 && Math.hypot(PX[j * 3] - x, PX[j * 3 + 2] - z) < 3.4) return true; } return false; };
    for (let i = 0; i < N; i += 5) { const y = PX[i * 3 + 1]; if (y < 1.3 || pertoDeOutro(i)) { nos.push(null); continue; }
      horiz.set(ESQ[i * 3], 0, ESQ[i * 3 + 2]).normalize(); const no = { L: [], R: [] };
      for (const s of [-1, 1]) { const topo = ponto(i, s * .95, -.45, V()), b = .95 + y * .09, base = V(PX[i * 3] + horiz.x * s * b, 0, PX[i * 3 + 2] + horiz.z * s * b); lista.push([base, topo, .22]); if (POSTES.length < 9999) POSTES.push([base.clone(), topo.clone(), i]);
        const arr = s < 0 ? no.L : no.R; for (let h = 2.6; h < topo.y - .8; h += 2.6) { const k = h / topo.y; arr.push(V(base.x + (topo.x - base.x) * k, h, base.z + (topo.z - base.z) * k)); } arr.push(topo); }
      const n = Math.min(no.L.length, no.R.length); for (let k = 0; k < n; k++) { lista.push([no.L[k], no.R[k], .14]); if (k + 1 < n) { lista.push([no.L[k], no.R[k + 1], .1]); lista.push([no.R[k], no.L[k + 1], .1]); } }
      nos.push(no); }
    for (let a = 0; a < nos.length; a++) { const A = nos[a], Bn = nos[(a + 1) % nos.length]; if (!A || !Bn) continue; for (const lado of ['L', 'R']) { const n = Math.min(A[lado].length, Bn[lado].length) - 1; for (let k = 0; k < n; k++) if (A[lado][k].distanceTo(Bn[lado][k]) < 4.2) lista.push([A[lado][k], Bn[lado][k], .1]); } }
    const mat = new T.MeshStandardMaterial({ color: '#f1ebe0', map: texMad('#f4eee4', '120,100,80'), roughness: .82 }); parque.add(barrasMesh(lista, mat)); }
  if (P.mg) { const q = V(), q2 = V(); for (let i = 0; i < N; i += 2) for (const s of [-1, 1]) { ponto(i, s * 1.02, -.4, q); P.mg.luz(q.x, q.y, q.z, P.mg.QUENTE[(i / 2 | 0) % 4], 2.4); }
    POSTES.forEach(([a, b], k) => { if (k % 2 === 0) P.mg.linha(a, b, .9); }); }
  /* túnel de madeira no começo da subida (o trenó entra nele antes de subir) */
  { const i0 = Math.max(0, iL0 - 18), i1 = iL0 + 16, perfil = [], NA = 12; perfil.push([-2.3, null]); perfil.push([-2.3, 2.3]); for (let k = 1; k < NA; k++) { const a = Math.PI - k / NA * Math.PI; perfil.push([Math.cos(a) * 2.3, 2.3 + Math.sin(a) * 1.25]); } perfil.push([2.3, 2.3]); perfil.push([2.3, null]);
    const mk = (pf, mat, esp) => { const n = i1 - i0 + 1, np = pf.length, pos = new Float32Array(n * np * 3), uv = new Float32Array(n * np * 2), idx = [], q = V();
      for (let a = 0; a < n; a++) { const i = i0 + a; for (let c = 0; c < np; c++) { const [la, ve] = pf[c]; ponto(i, la * esp, ve == null ? 0 : ve * esp, q); if (ve == null) q.y = 0; pos.set([q.x, q.y, q.z], (a * np + c) * 3); uv.set([c / (np - 1) * 4, a * dsR / 1.2], (a * np + c) * 2); } }
      for (let a = 0; a < n - 1; a++) for (let c = 0; c < np - 1; c++) { const A = a * np + c, B = (a + 1) * np + c; idx.push(A, B, A + 1, A + 1, B, B + 1); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const m = new T.Mesh(g, mat); m.receiveShadow = true; m.castShadow = true; parque.add(m); return m; };
    const tabua = tex(256, 256, (x, w, h) => { x.fillStyle = '#7a2a20'; x.fillRect(0, 0, w, h); for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#8a3226' : '#6e241c'; x.fillRect(0, k * 32, w, 30); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, k * 32 + 30, w, 2); } }); tabua.wrapS = tabua.wrapT = T.RepeatWrapping;
    mk(perfil, new T.MeshStandardMaterial({ map: tabua, roughness: .8, side: T.DoubleSide }), 1);
    mk(perfil.slice(1, -1).map(([a, b]) => [a, b + .12]), new T.MeshStandardMaterial({ color: '#f4f7fc', roughness: .9 }), 1.04);
    if (P.mg) { const q = V(); for (let i = i0; i <= i1; i += 2) for (let k = 2; k < NA - 1; k += 2) { const a = Math.PI - k / NA * Math.PI; ponto(i, Math.cos(a) * 2.15, 2.3 + Math.sin(a) * 1.1, q); P.mg.luz(q.x, q.y, q.z, P.mg.QUENTE[(i + k) % 4], 2.2); }
      for (const i of [i0, i1]) for (let k = 0; k <= 24; k++) { const a = Math.PI - k / 24 * Math.PI; ponto(i, Math.cos(a) * 2.5, 2.3 + Math.sin(a) * 1.45, q); P.mg.luz(q.x, q.y, q.z, k % 3 ? '#ffcf7a' : '#ff4a2a', 3); } } }
  /* luzinhas de Natal ao longo dos trilhos */
  const NLZ = Math.floor(N / 3) * 2, luzes = new T.InstancedMesh(new T.SphereGeometry(.075, 6, 5), new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), NLZ), corLz = ['#ff3a3a', '#4aff6a', '#ffd23a', '#ffffff', '#5aa8ff'].map(c => new T.Color(c)), baseLz = [];
  { const q = V(), o = new T.Object3D(); let k = 0; for (let i = 0; i < N && k < NLZ; i += 3) for (const s of [-1, 1]) { ponto(i, s * .8, -.12, q); o.position.copy(q); o.updateMatrix(); luzes.setMatrixAt(k, o.matrix); const c = corLz[(i / 3 | 0) % 5]; baseLz.push(c); luzes.setColorAt(k, c); k++; } parque.add(luzes); }
  /* estação */
  { const tijolo = M('#7a3a2c'), mad = M('#6b4528'), telha = M('#b3141f', { roughness: .6 }), neve = M('#eef3fb');
    add(new T.BoxGeometry(3.4, .5, 26), M('#8d8f98', { roughness: .9 }), -56.6, .25, 13, parque);
    for (const z of [1, 7, 13, 19, 25]) for (const x of [-63, -54.8]) add(new T.CylinderGeometry(.18, .2, 5.2, 10), mad, x, 2.6, z, parque);
    const sh = new T.Shape(); sh.moveTo(-5.2, 0); sh.lineTo(5.2, 0); sh.lineTo(0, 2.6); sh.closePath(); const tg = new T.ExtrudeGeometry(sh, { depth: 26, bevelEnabled: false }); add(tg, telha, -58.9, 5.2, 0, parque);
    const tg2 = new T.ExtrudeGeometry(sh, { depth: 26.2, bevelEnabled: false }); const nv = add(tg2, neve, -58.9, 5.45, -.1, parque); nv.scale.set(.96, .5, 1);
    const pl = letreiro('🎢 TRENÓ RELÂMPAGO', 9, 1.4, '#ffd23a'); pl.position.set(-54.2, 6.6, 13); pl.rotation.y = Math.PI / 2; parque.add(pl);
    { const a = arcoBrinquedo(3.6, '🎢 TRENÓ RELÂMPAGO', '#ffd23a'); a.position.set(-52.8, 0, 13); a.rotation.y = Math.PI / 2; parque.add(a); }
    for (let k = 0; k < 30; k++) halo(['#ff4a3a', '#5aff7a', '#ffd25a'][k % 3], .6, -54.6, 5.25, 0 + k * 26 / 29, parque, .9);
    const lz = new T.PointLight('#ffcf8a', 30, 22, 1.6); lz.position.set(-57, 4.4, 13); parque.add(lz);
    for (const z of [1, 25]) solidos.push({ x: -58.9, z, w: 9, d: .6 }); solidos.push({ x: -60, z: 13, w: 2.2, d: 22 }); }
  /* o trenó: duas renas na frente puxando quatro carrinhos */
  const vermelho = new T.MeshStandardMaterial({ color: '#b3141f', metalness: .35, roughness: .32 }), ouroM = new T.MeshStandardMaterial({ color: '#e0b04a', metalness: .8, roughness: .25 }), escuro = M('#1c1e24', { metalness: .5, roughness: .5 }), estofado = M('#6a0f18', { roughness: .7 });
  function carrinho() { const g = new T.Group();
    add(new T.BoxGeometry(1.5, .25, 2.4), escuro, 0, .05, 0, g); add(new T.BoxGeometry(1.42, .55, 2.2), vermelho, 0, .45, -.05, g);
    for (const s of [-1, 1]) { add(new T.BoxGeometry(.08, .7, 2.2), vermelho, s * .7, .65, -.05, g); add(new T.BoxGeometry(.1, .06, 2.24), ouroM, s * .72, 1.0, -.05, g);
      const cur = new T.CatmullRomCurve3([V(s * .72, .1, -1.25), V(s * .72, .05, 1.0), V(s * .72, .4, 1.45), V(s * .72, .95, 1.35), V(s * .72, .85, 1.08)]); add(new T.TubeGeometry(cur, 24, .045, 6), ouroM, 0, 0, 0, g);
      for (const z of [-.8, .8]) { const r = add(new T.CylinderGeometry(.16, .16, .14, 14), escuro, s * .82, -.12, z, g); r.rotation.z = Math.PI / 2; } }
    const frente = add(new T.BoxGeometry(1.42, .9, .25), vermelho, 0, .8, 1.0, g); frente.rotation.x = -.35;
    add(new T.BoxGeometry(1.2, .14, .7), estofado, 0, .72, -.35, g); add(new T.BoxGeometry(1.2, .75, .14), estofado, 0, 1.05, -.78, g); add(new T.CylinderGeometry(.035, .035, 1.1, 8), ouroM, 0, .98, .12, g).rotation.z = Math.PI / 2;
    return g; }
  function puxador() { const g = new T.Group(); const marrom = new T.MeshStandardMaterial({ color: '#8a5a32', roughness: .55 }), claro = new T.MeshStandardMaterial({ color: '#e9d6b6', roughness: .7 }), chif = new T.MeshStandardMaterial({ color: '#e2c48e', roughness: .5, metalness: .15 }), preto = new T.MeshStandardMaterial({ color: '#141010', roughness: .2 }), branco = new T.MeshStandardMaterial({ color: '#ffffff', roughness: .3, emissive: '#404040' });
    /* a frente do trenó: uma proa vermelha baixinha, com a cabeça da rena esculpida na ponta */
    add(new T.BoxGeometry(1.4, .22, 2.4), escuro, 0, .05, 0, g); add(new T.BoxGeometry(1.4, .5, 1.6), vermelho, 0, .4, -.35, g);
    const proa = add(new T.CylinderGeometry(.7, .7, .5, 20, 1, false, 0, Math.PI), vermelho, 0, .4, .45, g); proa.rotation.set(Math.PI / 2, Math.PI / 2, 0);
    for (const s of [-1, 1]) add(new T.BoxGeometry(.06, .06, 2.2), ouroM, s * .71, .66, -.1, g);
    const pesc = add(new T.CylinderGeometry(.2, .27, .7, 14), marrom, 0, .82, .55, g); pesc.rotation.x = .5;
    const col = add(new T.TorusGeometry(.25, .05, 8, 18), vermelho, 0, .78, .5, g); col.rotation.x = Math.PI / 2 + .5; for (let k = 0; k < 5; k++) { const a = -1 + k * .5; add(new T.SphereGeometry(.05, 10, 8), ouroM, Math.sin(a) * .27, .72 - Math.cos(a) * .05, .5 + Math.cos(a) * .2, g); }
    const cab = new T.Group(); cab.position.set(0, 1.15, .8); g.add(cab);
    const cr = add(new T.SphereGeometry(.3, 22, 16), marrom, 0, 0, 0, cab); cr.scale.set(.95, .9, 1.15);
    const foc = add(new T.SphereGeometry(.2, 18, 14), claro, 0, -.1, .3, cab); foc.scale.set(1, .8, 1.1); add(new T.SphereGeometry(.07, 12, 10), preto, 0, -.04, .52, cab);
    for (const s of [-1, 1]) { add(new T.SphereGeometry(.075, 14, 10), branco, s * .14, .08, .22, cab); add(new T.SphereGeometry(.042, 10, 8), preto, s * .15, .085, .285, cab); add(new T.SphereGeometry(.014, 6, 4), new T.MeshBasicMaterial({ color: '#fff' }), s * .14, .11, .32, cab);
      const ore = add(new T.ConeGeometry(.08, .26, 10), marrom, s * .27, .1, -.02, cab); ore.rotation.z = -s * 1.2; ore.scale.z = .5;
      /* chifres galhados */
      const base = V(s * .13, .22, -.05), pts = [base, V(s * .25, .42, -.1), V(s * .32, .62, -.05), V(s * .36, .8, -.12)]; add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 16, .035, 6), chif, 0, 0, 0, cab);
      for (const [k, d] of [[1, [s * .12, .12, .06]], [2, [s * .14, .1, -.04]]]) { const p0 = pts[k]; add(new T.TubeGeometry(new T.CatmullRomCurve3([p0, V(p0.x + d[0] * .6, p0.y + d[1] * .6, p0.z + d[2]), V(p0.x + d[0], p0.y + d[1] * 1.4, p0.z + d[2])]), 8, .026, 6), chif, 0, 0, 0, cab); } }
    const boca = add(new T.TorusGeometry(.06, .012, 6, 12, Math.PI), preto, 0, -.17, .43, cab); boca.rotation.z = Math.PI;
    g.userData.renas = []; g.userData.cab = cab; return g; }
  const CAR = 2.75, NCARROS = 4, novoTrem = k => { const g = new T.Group(); parque.add(g); const pux = puxador(); g.add(pux); const cs = []; for (let c = 0; c < NCARROS; c++) { const m = carrinho(); g.add(m); cs.push(m); } g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return { k, g, pux, cs, s: 0, v: 0, tau: 0, q: novoQ() }; }, trens = [0, 1].map(novoTrem), trMeu = novoTrem(2); trMeu.g.visible = false;
  const _qa = novoQ(), _mb = new T.Matrix4();
  const poe = (obj, s) => { quadro(s, _qa); _mb.makeBasis(_qa.l, _qa.u, _qa.f); obj.quaternion.setFromRotationMatrix(_mb); obj.position.copy(_qa.p).addScaledVector(_qa.u, .05); return _qa; };
  /* o meu trenó: chega na estação assim que a criança pede, e já sai (sem fila e sem espera) */
  const CHEG = 3.2, PRONTO = 1.2, DCHEG = 12;
  function tickMeu(dt, t) { const pe = passeio; if (!pe || pe.tipo !== 'mr') { trMeu.g.visible = false; return; } trMeu.g.visible = true;
    const tau = (performance.now() - pe.t0) / 1000; let s, v = 0;
    if (tau < CHEG) { const k = tau / CHEG; s = -DCHEG * (1 - k) * (1 - k); v = 2 * DCHEG * (1 - k) / CHEG; pe.fase = 'chega'; }
    else if (tau < CHEG + PRONTO) { s = 0; pe.fase = 'pronto'; }
    else { const tt = tau - CHEG - PRONTO; pe.fase = tt >= RIDE ? 'fim' : 'anda'; s = sDeTempo(Math.min(tt, RIDE - 1e-3)); }
    const q = poe(trMeu.pux, s); const vv = pe.fase === 'anda' ? q.v : v; trMeu.cs.forEach((c, i) => poe(c, s - 2.9 - i * CAR)); trMeu.s = s; trMeu.v = vv; trMeu.pux.userData.cab.rotation.z = Math.sin(t * 3) * .05; }
  const tauDe = k => (((Date.now() / 1000) + k * CICLO / 2) % CICLO + CICLO) % CICLO;
  function tickTrens(dt, t) { for (const tr of trens) { tr.tau = tauDe(tr.k); tr.s = tr.tau < PARADA ? 0 : sDeTempo(tr.tau - PARADA); const q = poe(tr.pux, tr.s); tr.v = tr.tau < PARADA ? 0 : q.v;
      tr.cs.forEach((c, i) => poe(c, tr.s - 2.9 - i * CAR));
      const gal = Math.min(1, tr.v / 8); tr.pux.userData.cab.rotation.z = Math.sin(t * 3 + tr.k) * .06 * (1 - gal * .5); tr.g.visible = !(passeio && passeio.tipo === 'mr'); }
    tickMeu(dt, t); }
  matCor.map.offset.y = 0;

  /* ================= 🎡 Roda-Gigante ================= */
  const RC = V(-88, 34, -70), RR = 30, NG = 24, VOLTA = 90;
  const roda = new T.Group(); roda.position.copy(RC); parque.add(roda); const rotor = new T.Group(); roda.add(rotor);
  { const bco = M('#f4f1ea', { metalness: .3, roughness: .45 }), ver = M('#c4242f', { metalness: .3, roughness: .45 });
    for (const x of [-2.6, 2.6]) { for (const r of [RR, RR - 2.4]) { const tor = add(new T.TorusGeometry(r, .28, 8, 120), bco, x, 0, 0, rotor, false); tor.rotation.y = Math.PI / 2; } }
    const lista = []; for (let k = 0; k < 48; k++) { const a = k / 48 * Math.PI * 2, b = (k + 1) / 48 * Math.PI * 2; for (const x of [-2.6, 2.6]) { lista.push([V(x, Math.sin(a) * RR, Math.cos(a) * RR), V(x, Math.sin(b) * (RR - 2.4), Math.cos(b) * (RR - 2.4)), .14]); } if (k % 2 === 0) lista.push([V(-2.6, Math.sin(a) * RR, Math.cos(a) * RR), V(2.6, Math.sin(a) * RR, Math.cos(a) * RR), .12]); }
    for (let k = 0; k < 32; k++) { const a = k / 32 * Math.PI * 2; for (const x of [-2.6, 2.6]) lista.push([V(x * .55, Math.sin(a) * 2.2, Math.cos(a) * 2.2), V(x, Math.sin(a) * (RR - 2.4), Math.cos(a) * (RR - 2.4)), .07]); }
    rotor.add(barrasMesh(lista, bco));
    const cubo = add(new T.CylinderGeometry(2.4, 2.4, 3.4, 24), ver, 0, 0, 0, rotor, false); cubo.rotation.z = Math.PI / 2; add(new T.CylinderGeometry(.6, .6, 9, 12), M('#9aa0aa', { metalness: .8 }), 0, 0, 0, roda).rotation.z = Math.PI / 2;
    /* lâmpadas nos aros e raios */
    const pts = []; for (const x of [-2.75, 2.75]) { for (let k = 0; k < 144; k++) { const a = k / 144 * Math.PI * 2; pts.push(V(x, Math.sin(a) * RR, Math.cos(a) * RR)); } for (let k = 0; k < 32; k++) { const a = k / 32 * Math.PI * 2; for (let j = 1; j <= 6; j++) { const r = 2.4 + (RR - 4.8) * j / 6; pts.push(V(x * .97, Math.sin(a) * r, Math.cos(a) * r)); } } }
    const im = new T.InstancedMesh(new T.SphereGeometry(.12, 6, 5), new T.MeshBasicMaterial({ color: '#fff', toneMapped: false }), pts.length), o = new T.Object3D(); pts.forEach((p, i) => { o.position.copy(p); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, new T.Color('#ffd27a')); }); rotor.add(im); roda.userData.lamp = { im, pts };
    /* luzinhas de Natal nos aros e nos raios (giram junto com a roda) */
    if (P.mg) { const L2 = [], Q = P.mg.QUENTE; for (const x of [-2.62, 2.62]) { for (const r of [RR + .32, RR - 2.72]) { const n = Math.round(2 * Math.PI * r / .42); for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; L2.push([x, Math.sin(a) * r, Math.cos(a) * r, Q[k % 4], 2.6]); } }
        for (let k = 0; k < 32; k++) { const a = k / 32 * Math.PI * 2; for (let r = 2.6; r < RR - 2.6; r += .55) L2.push([x * .55 + (x - x * .55) * (r - 2.2) / (RR - 4.6), Math.sin(a) * r, Math.cos(a) * r, k % 4 === 0 ? '#ff5a3a' : Q[(r * 2 | 0) % 4], 2.2]); } }
      P.mg.pontosEm(rotor, L2, .34); }
    /* pernas em A dos dois lados */
    const pernas = []; for (const x of [-4.2, 4.2]) { for (const z of [-17, 17]) pernas.push([V(x * 2.3, -RC.y, z), V(x, 0, 0), .55]); for (let h = 6; h < 14; h += 6) { const k = h / RC.y, zz = 17 * (1 - k), xx = x * 2.3 + (x - x * 2.3) * k; pernas.push([V(xx, -RC.y + h, -zz), V(xx, -RC.y + h, zz), .3]); } }
    roda.add(barrasMesh(pernas, M('#2a2e3a', { metalness: .6, roughness: .4 }), true)); if (P.mg) for (const [a, b] of pernas.slice(0, 2).concat(pernas.slice(4, 6))) P.mg.linha(a.clone().add(RC), b.clone().add(RC), .45);
    for (const x of [-9.6, 9.6]) for (const z of [-17, 17]) solidos.push({ x: RC.x + x, z: RC.z + z, r: .8 });
    /* plataforma de embarque e placa */
    add(new T.BoxGeometry(7, .3, 6), M('#6b4528'), RC.x + 6, .15, RC.z, parque);
    const pl = letreiro('🎡 RODA-GIGANTE', 7, 1.3, '#5ff0ff'); pl.position.set(RC.x + 9.6, 3.4, RC.z); pl.rotation.y = Math.PI / 2; parque.add(pl);
    { const a = arcoBrinquedo(3.6, '🎡 RODA-GIGANTE', '#5ff0ff'); a.position.set(RC.x + 13.5, 0, RC.z); a.rotation.y = Math.PI / 2; parque.add(a); } add(new T.BoxGeometry(.2, 3.4, .2), M('#2a2e3a'), RC.x + 9.6, 1.7, RC.z + 3.2, parque); add(new T.BoxGeometry(.2, 3.4, .2), M('#2a2e3a'), RC.x + 9.6, 1.7, RC.z - 3.2, parque);
    }
  /* as cabines (sempre em pé, balançando um pouquinho) */
  const CORES_G = ['#c4242f', '#2f8a3a', '#d7a640', '#2a5ab0', '#f2efe6', '#9a3ab0'];
  const gondolas = []; for (let i = 0; i < NG; i++) { const g = new T.Group(); parque.add(g); const cab = new T.Group(); g.add(cab); const cor = M(CORES_G[i % 6], { metalness: .25, roughness: .4 }), vidro = new T.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: .18, roughness: .05, depthWrite: false, side: T.DoubleSide });
    add(new T.BoxGeometry(2.4, .14, 2.4), M('#3a3e48'), 0, 0, 0, cab, false); for (const [x, z] of [[-1.15, -1.15], [1.15, -1.15], [-1.15, 1.15], [1.15, 1.15]]) add(new T.BoxGeometry(.1, 2.1, .1), cor, x, 1.05, z, cab, false);
    for (const [x, z, ry] of [[0, -1.18, 0], [0, 1.18, 0], [-1.18, 0, Math.PI / 2], [1.18, 0, Math.PI / 2]]) { const p = add(new T.BoxGeometry(2.36, .8, .06), cor, x, .4, z, cab, false); p.rotation.y = ry; const v = add(new T.PlaneGeometry(2.3, 1.2), vidro, x, 1.4, z, cab, false); v.rotation.y = ry; }
    const teto = add(new T.CylinderGeometry(.3, 1.75, .7, 4, 1), cor, 0, 2.45, 0, cab, false); teto.rotation.y = Math.PI / 4; add(new T.SphereGeometry(.16, 10, 8), ouroM, 0, 2.9, 0, cab, false); add(new T.CylinderGeometry(.05, .05, 1.3, 6), M('#9aa0aa', { metalness: .7 }), 0, 3.4, 0, cab, false);
    add(new T.BoxGeometry(1.8, .4, .5), M('#6a0f18'), 0, .5, .7, cab, false); add(new T.BoxGeometry(1.8, .4, .5), M('#6a0f18'), 0, .5, -.7, cab, false);
    const gu = add(new T.TorusGeometry(.2, .06, 6, 16), M('#1f5a32'), 0, .45, 1.22, cab, false);
    gondolas.push({ i, g, cab }); }
  const angRoda = () => (Date.now() / 1000) / VOLTA * Math.PI * 2;
  function tickRoda(dt, t) { const th = angRoda(); rotor.rotation.x = th; for (const G2 of gondolas) { const a = G2.i / NG * Math.PI * 2 - th; G2.g.position.set(RC.x, RC.y + Math.sin(a) * RR - 3.9, RC.z + Math.cos(a) * RR); G2.cab.rotation.x = Math.sin(t * .9 + G2.i) * .025; G2.a = a; }
    const L2 = roda.userData.lamp, c = new T.Color(); if ((t * 30 | 0) % 2 === 0) { for (let k = 0; k < L2.pts.length; k++) { c.set(['#ffcf7a', '#ffb347', '#ff6a3a', '#fff2d8'][k % 4]).multiplyScalar(Math.sin(k * .31 - t * 4) > 0 ? 1.4 : .45); L2.im.setColorAt(k, c); } L2.im.instanceColor.needsUpdate = true; } }
  /* gôndola mais perto do chão agora */
  const gondolaDeBaixo = () => { const th = angRoda(); let i = Math.round((-Math.PI / 2 + th) / (Math.PI * 2) * NG) % NG; return (i + NG) % NG; };

  /* ================= paisagem lá longe (aparece quando se está no alto) ================= */
  const longe = new T.Group(); cena.add(longe); longe.visible = false; const rotulos = [];
  const rotulo = (txt, x, y, z) => { const t = tex(512, 96, (c, w, h) => { c.font = '900 44px Nunito,"Segoe UI Emoji",sans-serif'; const tw = Math.min(w - 8, c.measureText(txt).width + 40); c.fillStyle = 'rgba(15,20,45,.82)'; c.beginPath(); c.roundRect ? c.roundRect((w - tw) / 2, 6, tw, h - 12, 30) : c.rect((w - tw) / 2, 6, tw, h - 12); c.fill(); c.strokeStyle = '#ffe9b0'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#ffe9b0'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, w / 2, h / 2 + 2); });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, sizeAttenuation: false, fog: false })); s.scale.set(.3, .056, 1); s.position.set(x, y, z); s.renderOrder = 10; longe.add(s); rotulos.push(s); return s; };
  const emis = (c, k = 1) => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k, roughness: .8 });
  const ilha = (x, y, z, r) => { const g = new T.Group(); g.position.set(x, y, z); longe.add(g); const rocha = new T.Mesh(new T.ConeGeometry(r, r * 1.7, 9, 2), M('#4a3a5c', { flatShading: true })); rocha.rotation.x = Math.PI; rocha.position.y = -r * .85; g.add(rocha);
    const topo = new T.Mesh(new T.CylinderGeometry(r * 1.02, r, 2, 18), M('#2f5a3a')); g.add(topo); return g; };
  { /* terra além dos morros e o mar ao sul */
    const terra = new T.Mesh(new T.PlaneGeometry(1300, 820), M('#c7d0e2', { roughness: 1 })); terra.rotation.x = -Math.PI / 2; terra.position.set(0, -.4, -195); longe.add(terra);
    const mar = new T.Mesh(new T.PlaneGeometry(1300, 420), new T.MeshStandardMaterial({ color: '#16355e', metalness: .35, roughness: .22, emissive: '#081a33', emissiveIntensity: .6 })); mar.rotation.x = -Math.PI / 2; mar.position.set(0, -1.2, 410); longe.add(mar); longe.userData.mar = mar;
    for (let i = 0; i < 60; i++) { const s = halo('#cfe6ff', 3 + r1() * 5, -400 + r1() * 800, -.8, 230 + r1() * 350, longe, .25); s.material.fog = false; }
    /* cidade Maré-Lume brilhando embaixo d'água */
    for (let i = 0; i < 26; i++) { const a = r1() * 6.28, rr = r1() * 40; halo(['#4af0ff', '#7affc8', '#b47aff'][i % 3], 8 + r1() * 10, 260 + Math.cos(a) * rr, -1, 470 + Math.sin(a) * rr, longe, .5); } rotulo('🌊 Mar da Maré-Lume', 260, 18, 470);
    /* platô do Salão de Jogos e de Velhas Lembranças */
    const plato = new T.Mesh(new T.CylinderGeometry(150, 175, 34, 40), M('#5a4a3a', { flatShading: true, roughness: 1 })); plato.position.set(40, 0, 330); longe.add(plato);
    const grama = new T.Mesh(new T.CylinderGeometry(150, 150, 1, 40), M('#2f5a34')); grama.position.set(40, 17.2, 330); longe.add(grama);
    /* o Salão de Jogos: um prédio grande, todo iluminado */
    const sal = new T.Group(); sal.position.set(110, 17.5, 310); longe.add(sal);
    const corpo = new T.Mesh(new T.BoxGeometry(60, 26, 40), M('#3a2a4a')); corpo.position.y = 13; sal.add(corpo);
    const jan = tex(512, 256, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) if (r1() < .8) { c.fillStyle = ['#ffd27a', '#ff9ad0', '#9ad8ff'][(i + j) % 3]; c.fillRect(14 + i * 41, 22 + j * 58, 26, 36); } });
    for (const [z, ry] of [[20.1, 0], [-20.1, Math.PI]]) { const f = new T.Mesh(new T.PlaneGeometry(60, 26), new T.MeshBasicMaterial({ map: jan, fog: true })); f.position.set(0, 13, z); f.rotation.y = ry; sal.add(f); }
    for (const [x, ry] of [[30.1, Math.PI / 2], [-30.1, -Math.PI / 2]]) { const f = new T.Mesh(new T.PlaneGeometry(40, 26), new T.MeshBasicMaterial({ map: jan })); f.position.set(x, 13, 0); f.rotation.y = ry; sal.add(f); }
    const cup = new T.Mesh(new T.SphereGeometry(18, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), emis('#8a4dff', .5)); cup.position.y = 26; sal.add(cup);
    const neon = placa('🎮 SALÃO DE JOGOS', 40, 6, '#1a0a30', '#ff9ad0', '#ff9ad0'); neon.position.set(-30.3, 33, 0); neon.rotation.y = -Math.PI / 2; neon.scale.setScalar(1); sal.add(neon); const neon2 = neon.clone(); neon2.position.set(0, 33, -20.3); neon2.rotation.y = Math.PI; sal.add(neon2);
    halo('#ff9ad0', 90, 0, 30, 0, sal, .35); rotulo('🎮 Salão de Jogos', 110, 78, 310);
    /* Velhas Lembranças: o lago, a árvore grande, o gira-gira e o balão */
    const vl = new T.Group(); vl.position.set(-30, 17.8, 330); longe.add(vl);
    const lago = new T.Mesh(new T.CircleGeometry(34, 32), new T.MeshStandardMaterial({ color: '#2a5a8a', metalness: .4, roughness: .2 })); lago.rotation.x = -Math.PI / 2; lago.position.set(-30, .2, 30); vl.add(lago);
    const tronco = new T.Mesh(new T.CylinderGeometry(2, 3, 18, 10), M('#5a3a22')); tronco.position.set(10, 9, -10); vl.add(tronco); for (let k = 0; k < 5; k++) { const c = new T.Mesh(new T.SphereGeometry(11 - k, 12, 10), M('#2f6a3a')); c.position.set(10 + (k % 2 ? 5 : -5), 20 + k * 3, -10 + (k % 3 - 1) * 4); vl.add(c); }
    const gira = new T.Mesh(new T.CylinderGeometry(7, 7, 1.4, 24), emis('#ffd25a', .6)); gira.position.set(30, 1, 10); vl.add(gira); halo('#ffd25a', 30, 30, 3, 10, vl, .5);
    const balao = new T.Group(); balao.position.set(0, 58, 0); vl.add(balao); { const b2 = new T.Mesh(new T.SphereGeometry(9, 24, 18), new T.MeshStandardMaterial({ color: '#ff5a7a', emissive: '#ff7a5a', emissiveIntensity: .55 })); b2.scale.y = 1.15; balao.add(b2); const ces = new T.Mesh(new T.BoxGeometry(3, 2.4, 3), M('#8a5a2a')); ces.position.y = -13; balao.add(ces); halo('#ffb070', 30, 0, 0, 0, balao, .5); } longe.userData.balao = balao;
    rotulo('🧺 Velhas Lembranças', -30, 62, 330); rotulo('🎈 o balão', -30, 92, 330);
    /* as ilhas flutuantes dos outros parques (o teleférico do salão vai até elas) */
    const ai = ilha(330, 62, 150, 34); { const cores = ['#ff3b3b', '#ff9a3a', '#ffe14a', '#4adf6a', '#4aa8ff', '#9a5aff']; cores.forEach((c, k) => { const t2 = new T.Mesh(new T.TorusGeometry(26 - k * 1.6, .8, 8, 48, Math.PI), emis(c, .9)); t2.position.y = 1; ai.add(t2); });
      const tenda = new T.Mesh(new T.ConeGeometry(9, 10, 16), emis('#ff78c4', .5)); tenda.position.set(-10, 6, 8); ai.add(tenda); halo('#ff78c4', 40, 0, 10, 0, ai, .45); } rotulo('🌈 Parque Arco-Íris', 330, 112, 150);
    const am = ilha(400, 66, -70, 40); { for (const [x, z, h] of [[0, 0, 46], [-16, 10, 32], [14, -12, 36], [18, 14, 26]]) { const mt = new T.Mesh(new T.ConeGeometry(h * .45, h, 8), M('#6a7a9a', { flatShading: true })); mt.position.set(x, h / 2, z); am.add(mt); const nv = new T.Mesh(new T.ConeGeometry(h * .45 * .32, h * .32, 8), M('#f4f8ff', { flatShading: true })); nv.position.set(x, h * .84, z); am.add(nv); }
      const farol = new T.Mesh(new T.CylinderGeometry(1.6, 2.2, 14, 12), M('#f4f1ea')); farol.position.set(24, 7, -20); am.add(farol); const luzF = new T.Mesh(new T.ConeGeometry(14, 90, 16, 1, true), new T.MeshBasicMaterial({ color: '#ffe9a0', transparent: true, opacity: .12, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); luzF.geometry.translate(0, -45, 0); luzF.rotation.z = Math.PI / 2; const pivo = new T.Group(); pivo.position.set(24, 15, -20); pivo.add(luzF); am.add(pivo); longe.userData.farol = pivo; halo('#ffe9a0', 14, 24, 15, -20, am, .9); }
    rotulo('🏔️ Monte Aurora', 400, 132, -70);
    const av = ilha(320, 54, -290, 36); { for (let k = 0; k < 40; k++) { const p = new T.Mesh(new T.ConeGeometry(2.2, 7, 7), M('#1f4a32')); const a = r1() * 6.28, rr = 8 + r1() * 24; p.position.set(Math.cos(a) * rr, 4.5, Math.sin(a) * rr); av.add(p); }
      const tor = new T.Mesh(new T.CylinderGeometry(3, 3.6, 22, 10), M('#8a7a9a')); tor.position.set(-4, 11, 2); av.add(tor); const dom = new T.Mesh(new T.SphereGeometry(6, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), emis('#c9b8ff', .4)); dom.position.set(12, 1, -8); av.add(dom); halo('#9c87ff', 40, 0, 12, 0, av, .4); }
    rotulo('🦉 Vale Sussurro', 320, 100, -290);
    /* cabos do teleférico do salão até as ilhas e até a Vila */
    const cabos = [], est = V(110, 60, 310); for (const d of [V(330, 70, 150), V(400, 76, -70), V(320, 62, -290), V(-40, 42, 140)]) { const g2 = new T.BufferGeometry().setFromPoints([est, d]); const l = new T.Line(g2, new T.LineBasicMaterial({ color: '#c8d0e8', transparent: true, opacity: .55 })); longe.add(l);
      const cb = []; for (let k = 0; k < 4; k++) { const c = new T.Mesh(new T.BoxGeometry(1.8, 2, 1.8), emis(['#ffd25a', '#ff7ab8', '#7ad8ff'][k % 3], .6)); longe.add(c); cb.push(c); } cabos.push({ a: est, b: d, cb }); } longe.userData.cabos = cabos;
    /* uma torre do teleférico chegando na Vila */
    const torre = new T.Mesh(new T.CylinderGeometry(1, 2, 42, 8), M('#3a3e48')); torre.position.set(-40, 21, 140); longe.add(torre);
    /* serras nevadas ao fundo */
    for (let i = 0; i < 34; i++) { const a = Math.PI * .55 + i / 34 * Math.PI * 1.25, r = 470 + r1() * 90, h = 70 + r1() * 110; const mt = new T.Mesh(new T.ConeGeometry(h * .9, h, 7), M('#4a5672', { flatShading: true })); mt.position.set(Math.cos(a) * r, h / 2 - 8, Math.sin(a) * r); longe.add(mt); const nv = new T.Mesh(new T.ConeGeometry(h * .9 * .35, h * .35, 7), M('#eef3fb', { flatShading: true })); nv.position.set(Math.cos(a) * r, h * .825 - 8, Math.sin(a) * r); longe.add(nv); }
    rotulo('⛰️ Serras Geladas', -420, 120, -260);
    rotulo('🌙 a Lua (Mooncraft)', -180, 236, -420);
    rotulo('🎄 Vila do Natal', 0, 34, 0); }
  function tickLonge(dt, t) { if (P.morros) { const esc = !!(passeio && passeio.tipo === 'mr' && cam.position.y > 9); if (esc !== !!P.morros.userData.esc) { P.morros.userData.esc = esc; P.morros.visible = !esc; } } const alto = cam.position.y > 16 && !(passeio && passeio.tipo === 'mr'); longe.visible = alto; if (!alto) return; for (const s of rotulos) s.visible = false;
    longe.userData.farol.rotation.y = t * .8; longe.userData.balao.position.y = 58 + Math.sin(t * .4) * 3;
    for (const c of longe.userData.cabos) c.cb.forEach((m, k) => { const f = ((t * .012 + k / 4) % 1); m.position.lerpVectors(c.a, c.b, f); m.position.y -= Math.sin(f * Math.PI) * 6; }); }

  /* ================= som: vento, ronco das rodas, corrente e sininhos ================= */
  let AC = null, vento = null, ronco = null;
  function audio() { if (AC || !somOn()) return; try { AC = new (window.AudioContext || window.webkitAudioContext)(); const buf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const mk = (tipo, f, q) => { const s = AC.createBufferSource(); s.buffer = buf; s.loop = true; const fl = AC.createBiquadFilter(); fl.type = tipo; fl.frequency.value = f; fl.Q.value = q; const g = AC.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(AC.destination); s.start(); return { g, fl }; };
      vento = mk('bandpass', 700, .5); ronco = mk('lowpass', 160, 1.2); } catch (e) { AC = null; } }
  const vol = (no, v) => { if (!AC || !no) return; no.g.gain.setTargetAtTime(somOn() ? v : 0, AC.currentTime, .12); };
  raiz.addEventListener('pointerdown', audio, { once: true });

  /* ================= andar nos brinquedos ================= */
  let passeio = null, fogBase = null; const ASSENTOS = [];
  for (let c = 0; c < NCARROS; c++) for (const s of [.34, -.34]) ASSENTOS.push({ c, l: s });
  const meuAssento = () => { const nomes = [usuario, ...Object.keys(outros)].sort(); return Math.max(0, nomes.indexOf(usuario)) % ASSENTOS.length; };
  function mostraHud(html) { hud.innerHTML = html; hud.style.display = html ? 'flex' : 'none'; }
  function comeca(tipo, extra) { audio(); passeio = Object.assign({ tipo, vista: 'dentro', t0: performance.now(), tiro: 0, cineT: 0 }, extra); raiz.classList.add('nt-andando'); fogBase = fogBase ?? cena.fog.density; camO.yaw = 0; camO.pitch = .2; }
  function termina(px, pz, yaw) { flash(1, 260); setTimeout(() => { passeio = null; raiz.classList.remove('nt-andando'); mostraHud(''); velEl.style.opacity = 0; binoEl.style.display = 'none'; gondolas.forEach(G3 => { G3.cab.visible = true; }); expo(0); cam.fov = 62; cam.up.set(0, 1, 0); cam.updateProjectionMatrix();
      if (fogBase != null) cena.fog.density = fogBase; fogBase = null; euB.g.visible = !camO.prim; euG.quaternion.identity(); eu.x = px; eu.z = pz; eu.y = 0; eu.vx = eu.vz = 0; eu.yaw = yaw; camO.yaw = yaw; camO.pitch = .2; camO.dReal = null; vol(vento, 0); vol(ronco, 0); flash(0, 500); }, 260); }
  /* montanha-russa */
  function filaMR() { if (passeio) return; comeca('mr', { t0: performance.now(), ass: 0, fase: 'chega' }); hudMR(); sino(880, .2, .04); dica('🦌 Olha o trenó chegando na estação!', 2600); }
  function hudMR() { mostraHud(`<button data-p="vista">📷 ${({ dentro: 'Dentro', fora: 'Por fora', cinema: 'Câmeras' })[passeio.vista]}</button><span class="nt-vinfo">🎢</span><button class="v" data-p="sair">Descer</button>`); }
  /* roda-gigante */
  function entraRoda() { if (passeio) return; const i = gondolaDeBaixo(); comeca('rg', { g: gondolas[i], th0: angRoda(), mais: false }); flash(1, 200); setTimeout(() => flash(0, 450), 220); camO.yaw = .5; camO.pitch = .3; hudRG(); sino(784, .3, .04);
    dica('🎡 Lá de cima dá para ver o Bastiland inteiro! Arraste para olhar em volta.', 5500); }
  function hudRG() { const pe = passeio; mostraHud(`<button data-p="vista">📷 ${({ dentro: 'Dentro', fora: 'Por fora', cinema: 'De longe' })[pe.vista]}</button><button data-p="bino">🔭 ${pe.bino ? ['', 'Zoom 3x', 'Zoom 6x', 'Zoom 12x'][pe.bino] : 'Binóculo'}</button><span class="nt-vinfo">🎡</span><button data-p="mais">${pe.mais ? '✔ Mais uma volta' : '🔁 Mais uma volta'}</button><button class="v" data-p="sair">Descer</button>`); }
  hud.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !passeio) return; e.stopPropagation(); const k = b.dataset.p; tone(700, .05, 'triangle', .03);
    if (k === 'sair') { if (passeio.tipo === 'fila') { termina(eu.x, eu.z, eu.yaw); return; } if (passeio.tipo === 'mr') { if (passeio.fase !== 'anda') termina(-56.2, 12, Math.PI / 2); return; } if (passeio.tipo === 'torre') { termina(TOR.x + 4.2, TOR.z, Math.PI / 2); return; } if (passeio.tipo === 'rg') { if (Math.sin(passeio.g.a) < -.95) termina(RC.x + 11, RC.z + 1, -Math.PI / 2); else { passeio.desce = true; dica('⬇ Você desce quando a cabine chegar lá embaixo.', 3500); } } return; }
    if (k === 'vista') { const ord = ['dentro', 'fora', 'cinema']; passeio.vista = ord[(ord.indexOf(passeio.vista) + 1) % 3]; passeio.cineT = 0; passeio.tiro = -1; passeio.tipo === 'mr' ? hudMR() : hudRG(); }
    if (k === 'bino') { passeio.bino = ((passeio.bino || 0) + 1) % 4; if (passeio.bino) { passeio.vista = 'dentro'; binoDesenha(); } passeio.tipo === 'torre' ? hudTorre() : hudRG(); }
    if (k === 'mais') { passeio.mais = !passeio.mais; hudRG(); } });
  hud.addEventListener('pointerdown', e => e.stopPropagation());
  acoes.push({ id: 'mr', p: () => ({ x: -56.5, z: 13 }), r: 4.5, txt: '🎢 Andar no Trenó Relâmpago', ok: () => !passeio && !P.dentro(), faz: filaMR },
    { id: 'rg', p: () => ({ x: RC.x + 11, z: RC.z }), r: 4.5, txt: '🎡 Andar na roda-gigante', ok: () => !passeio && !P.dentro(), faz: entraRoda });

  /* torre do sino: sobe a escada e olha a vila lá de cima (girando a cabeça, como no balão) */
  const TOR = P.TOR;
  function entraTorre() { if (passeio || !TOR) return; comeca('torre', {}); flash(1, 200); setTimeout(() => flash(0, 450), 220); camO.yaw = .82; camO.pitch = .4; hudTorre(); sino(988, .3, .04); setTimeout(() => sino(1318, .4, .03), 200);
    dica('🔔 Você está no alto da Torre do Sino! Arraste a tela para olhar em volta.', 5000); }
  function hudTorre() { const pe = passeio; mostraHud(`<button data-p="bino">🔭 ${pe.bino ? ['', 'Zoom 3x', 'Zoom 6x', 'Zoom 12x'][pe.bino] : 'Binóculo'}</button><span class="nt-vinfo">🔔 18 m</span><button class="v" data-p="sair">Descer</button>`); }
  function quadroTorre(dt, t) { const pe = passeio; euB.g.visible = false; eu.x = TOR.x + 3.9; eu.z = TOR.z; eu.y = 0; euG.position.set(TOR.x, 16.5, TOR.z);
    const olho = _l.set(TOR.x + 3.4, 18.3, TOR.z + 3.4); cam.position.copy(olho); cam.up.set(0, 1, 0); const yaw = camO.yaw, pit = Math.max(-1.2, Math.min(1.1, -(camO.pitch - .2) * 1.2));
    cam.lookAt(olho.x + Math.sin(yaw) * Math.cos(pit), olho.y + Math.sin(pit), olho.z + Math.cos(yaw) * Math.cos(pit)); cam.fov = pe.bino ? [66, 22, 11, 5.5][pe.bino] : 68; cam.updateProjectionMatrix();
    binoEl.style.display = pe.bino ? 'block' : 'none'; expo(pe.bino); }
  if (TOR) { acoes.push({ id: 'subir-torre', p: () => ({ x: TOR.x + 4, z: TOR.z }), r: 2.4, txt: '🔔 Subir na Torre do Sino', ok: () => !passeio && !P.dentro(), faz: entraTorre });
    const pl = letreiro('🔔 SUBIR NA TORRE', 2.6, .55, '#7ee07e'); pl.position.set(TOR.x + 3.12, 2.9, TOR.z); pl.rotation.y = Math.PI / 2; parque.add(pl);
    add(new T.BoxGeometry(.12, 2.4, 1.3), M('#3a1a10'), TOR.x + 3.06, 1.2, TOR.z, parque); }
  /* câmera e assento em cada quadro */
  const _qs = novoQ(), _c = V(), _l = V(), _o = V(), _tmp = V(), _mx = new T.Matrix4();
  const CINE_MR = []; for (let k = 0; k < 9; k++) { const s = (k + .4) / 9 * LEN; quadro(s, _qs); const fora = V(_qs.l.x, 0, _qs.l.z).normalize().multiplyScalar(k % 2 ? 13 : -13); CINE_MR.push(V(_qs.p.x + fora.x, Math.max(2, _qs.p.y * .5 + 1.6), _qs.p.z + fora.z)); }
  function olhaLivre(base, cima, lado) { const yo = Math.max(-2.4, Math.min(2.4, camO.yaw)), po = Math.max(-.9, Math.min(.9, camO.pitch - .2)); _o.copy(base).applyAxisAngle(cima, yo); const ld = _tmp.crossVectors(_o, cima).normalize(); _o.applyAxisAngle(ld, -po); return _o; }
  function quadroMR(dt, t) { const pe = passeio, tr = trMeu, A = ASSENTOS[0], info = hud.querySelector('.nt-vinfo');
    if (pe.fase === 'fim') { termina(-56.2, 12, Math.PI / 2); legenda('🎉 Que viagem! Quer ir de novo?'); setTimeout(() => legenda(''), 2600); return; }
    const bt = hud.querySelector('[data-p="sair"]'); if (bt) bt.disabled = pe.fase === 'anda';
    if (pe.fase === 'chega') { /* a criança espera na plataforma e vê o trenó chegando */
      euB.g.visible = true; eu.x = -57.4; eu.z = 13; eu.y = .5; euG.position.set(-57.4, .5, 13); euG.quaternion.setFromAxisAngle(Y, -Math.PI / 2);
      cam.up.set(0, 1, 0); cam.position.set(-52.2, 3.4, 21.5); const fq = quadro(tr.s, novoQ()); cam.lookAt(fq.p.x * .5 - 57.4 * .5, 1.2, fq.p.z * .5 + 13 * .5); cam.fov = 60; cam.updateProjectionMatrix(); velEl.style.opacity = 0;
      if (info) info.textContent = '🦌 O trenó está chegando…'; return; }
    if (!pe.sentou) { pe.sentou = true; flash(1, 160); setTimeout(() => flash(0, 380), 170); sino(1175, .3, .04); dica('🦌 Segure firme! Arraste a tela para olhar em volta.', 3500); }
    const sC = tr.s - 2.9 - A.c * CAR, q = quadro(sC, _qs);
    const sede = _c.copy(q.p).addScaledVector(q.u, P.sentado ? .78 : .3).addScaledVector(q.l, A.l).addScaledVector(q.f, -.4);
    eu.x = sede.x; eu.z = sede.z; eu.y = sede.y; euG.position.copy(sede); _mx.makeBasis(q.l, q.u, q.f); euG.quaternion.setFromRotationMatrix(_mx); euG.rotateY(Math.PI);
    const v = tr.v, kmh = Math.round(v * 3.6), noLift = q.i >= iL0 && q.i < iL1 && pe.fase === 'anda';
    if (info) info.textContent = pe.fase === 'pronto' ? '🚦 Segure firme…' : noLift ? `⛓️ Subindo… ${Math.round(q.p.y)} m` : `💨 ${kmh} km/h`;
    if (pe.vista === 'dentro') { euB.g.visible = false; const olho = _l.copy(sede).addScaledVector(q.u, 1.2); const tremor = Math.min(1, v / 26) * (.025 + .02 * Math.sin(t * 37)); olho.x += (Math.random() - .5) * tremor; olho.y += (Math.random() - .5) * tremor; olho.z += (Math.random() - .5) * tremor;
      cam.position.copy(olho); cam.up.copy(q.u); const dir = olhaLivre(q.f.clone().addScaledVector(q.u, -.08).normalize(), q.u, q.l); cam.lookAt(_tmp.copy(olho).add(dir)); cam.fov = 70 + Math.min(22, v * .8); }
    else if (pe.vista === 'fora') { euB.g.visible = true; cam.up.set(0, 1, 0); const centro = quadro(tr.s - 6, novoQ()); const alvo = _l.copy(centro.p).addScaledVector(centro.f, -9).addScaledVector(Y, 6).addScaledVector(centro.l, 9); if (alvo.y < 2.5) alvo.y = 2.5;
      cam.position.lerp(alvo, pe.tiro < 0 ? 1 : 1 - Math.exp(-dt * 4)); pe.tiro = 1; cam.lookAt(centro.p.x, centro.p.y + 1, centro.p.z); cam.fov = 62 + Math.min(12, v * .4); }
    else { euB.g.visible = true; cam.up.set(0, 1, 0); pe.cineT -= dt; const centro = quadro(tr.s - 6, novoQ()).p; if (pe.cineT <= 0 || pe.tiro < 0) { let b = 0, bd = 1e9; CINE_MR.forEach((c, i) => { const d = c.distanceTo(centro); if (d < bd) { bd = d; b = i; } }); if (b !== pe.cine || pe.tiro < 0) { pe.cine = b; pe.cineT = 3.5; } pe.tiro = 1; }
      cam.position.copy(CINE_MR[pe.cine]); cam.lookAt(centro.x, centro.y + .8, centro.z); const d = cam.position.distanceTo(centro); cam.fov = Math.max(18, Math.min(70, 2 * Math.atan(9 / d) * 180 / Math.PI)); }
    cam.updateProjectionMatrix(); velEl.style.opacity = pe.vista === 'dentro' ? Math.min(.85, Math.max(0, (v - 8) / 20)) : 0;
    /* sons */
    vol(vento, Math.min(.35, (v / 25) ** 2 * .35)); vol(ronco, Math.min(.5, v / 25 * .5)); if (AC && vento) vento.fl.frequency.setTargetAtTime(400 + v * 40, AC.currentTime, .1);
    if (noLift && (t * 2.6 | 0) !== pe.clack) { pe.clack = t * 2.6 | 0; tone(2200, .018, 'square', .02); setTimeout(() => tone(1500, .02, 'square', .015), 40); }
    if (v > 4 && (t * 3 | 0) !== pe.sino) { pe.sino = t * 3 | 0; tone(2637, .07, 'sine', .012); tone(3136, .05, 'sine', .008); }
    if (q.i === iL1 + 8 && !pe.grito) { pe.grito = 1; legenda('😱 Lá vamos nós!'); setTimeout(() => legenda(''), 1800); } }
  function quadroRG(dt, t) { const pe = passeio, G2 = pe.g, gp = G2.g.position, a = G2.a; const volta = ((angRoda() - pe.th0) / (Math.PI * 2));
    const pertoChao = Math.sin(a) < -.97; if (volta > .9 && pertoChao) { if (pe.mais && !pe.desce) { pe.th0 = angRoda(); pe.mais = false; hudRG(); dica('🎡 Mais uma volta!', 2500); } else { termina(RC.x + 11, RC.z + 1, -Math.PI / 2); return; } } else if (pe.desce && pertoChao && volta > .05) { termina(RC.x + 11, RC.z + 1, -Math.PI / 2); return; }
    const piso = _c.copy(gp); eu.x = piso.x + .4; eu.z = piso.z; eu.y = piso.y + .1;
    /* sentado no banco de trás da cabine, de frente para o meio (o banco fica em z -.7, com o tampo em +.73) */
    if (P.sentado) { euG.position.set(piso.x + .35, piso.y + .82, piso.z - .62); euG.quaternion.setFromAxisAngle(Y, Math.PI); }
    else { euG.position.set(piso.x + .5, piso.y + .45, piso.z); euG.quaternion.setFromAxisAngle(Y, Math.PI / 2 + Math.PI); }
    const alt = Math.round(gp.y); const info = hud.querySelector('.nt-vinfo'); if (info) info.textContent = `⬆ ${alt} m`;
    cam.up.set(0, 1, 0);
    if (pe.vista === 'dentro') { euB.g.visible = false; const olho = _l.set(piso.x - .2, piso.y + 1.35, piso.z); cam.position.copy(olho); const yaw = camO.yaw, pit = Math.max(-1.1, Math.min(1.1, -(camO.pitch - .2) * 1.2));
      cam.lookAt(olho.x + Math.sin(yaw) * Math.cos(pit), olho.y + Math.sin(pit), olho.z + Math.cos(yaw) * Math.cos(pit)); cam.fov = pe.bino ? [66, 22, 11, 5.5][pe.bino] : 66; }
    else if (pe.vista === 'fora') { euB.g.visible = true; const ang = t * .12, alvo = _o.set(gp.x + 14 * Math.cos(ang), gp.y + 1 + Math.sin(t * .2) * 2, gp.z + 14 * Math.sin(ang)); cam.position.lerp(alvo, pe.tiro < 0 ? 1 : 1 - Math.exp(-dt * 3)); pe.tiro = 1; cam.lookAt(gp.x, gp.y + 1.2, gp.z); cam.fov = pe.bino ? 24 : 60; }
    else { euB.g.visible = true; cam.position.set(RC.x - 26, 10, RC.z + 78); cam.lookAt(RC.x, RC.y - 2, RC.z); cam.fov = pe.bino ? 22 : 52; }
    cam.updateProjectionMatrix(); binoEl.style.display = pe.bino && pe.vista === 'dentro' ? 'block' : 'none'; G2.cab.visible = !(pe.bino && pe.vista === 'dentro'); expo(pe.bino);
    if ((t * .25 | 0) !== pe.rang && Math.random() < .3) { pe.rang = t * .25 | 0; tone(180 + Math.random() * 40, .3, 'sine', .006); } }
  /* neblina mais fina lá no alto, para ver longe */
  const EXPO0 = R.toneMappingExposure; function expo(b) { R.toneMappingExposure = EXPO0 * (b ? 1.45 : 1); }
  function neblina(dt) { if (!passeio || passeio.tipo === 'fila') return; const k = Math.max(0, Math.min(1, (cam.position.y - 5) / 26)); const alvo = passeio.bino ? .00012 : (fogBase || .0135) * (1 - k) * (1 - k) + .0007 * k; cena.fog.density += (alvo - cena.fog.density) * Math.min(1, dt * 2); }

  /* ================= 🪞 Casa dos Espelhos ================= */
  const CE = { x: -68, z: -44 };
  { const g = new T.Group(); g.position.set(CE.x, 0, CE.z); g.rotation.y = Math.PI / 2; parque.add(g);
    const roxo = M('#3a1a5a', { roughness: .6 }), ouro = ouroM, listra = tex(256, 64, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#e8344e' : '#fff4e6'; c.fillRect(i * 16, 0, 16, h); } });
    add(new T.BoxGeometry(18, 7.5, 12), roxo, 0, 3.75, 0, g); add(new T.BoxGeometry(18.6, .5, 12.6), ouro, 0, 7.6, 0, g);
    for (const x of [-7, 7]) { add(new T.CylinderGeometry(1.4, 1.6, 10, 16), M('#5a2a8a'), x, 5, 5.2, g); const cp = add(new T.SphereGeometry(1.9, 18, 12, 0, Math.PI * 2, 0, Math.PI * .62), M('#e8344e', { roughness: .4 }), x, 10.4, 5.2, g); add(new T.ConeGeometry(.25, 1.6, 8), ouro, x, 12.6, 5.2, g); halo('#ffd27a', 2.2, x, 13.2, 5.2, g, .8); }
    const tolda = add(new T.CylinderGeometry(.7, .7, 12.4, 12, 1, true, 0, Math.PI), new T.MeshStandardMaterial({ map: listra, side: T.DoubleSide, roughness: .6 }), 0, 4.95, 6.1, g); tolda.rotation.z = Math.PI / 2;
    /* painéis prateados de espelho na fachada */
    const prata = tex(128, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e9eef8'); gr.addColorStop(.35, '#8a96b0'); gr.addColorStop(.5, '#f8fbff'); gr.addColorStop(.7, '#7a86a0'); gr.addColorStop(1, '#dfe6f4'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
    for (const x of [-4.6, -2.3, 2.3, 4.6]) { const p = add(new T.PlaneGeometry(1.9, 3.6), new T.MeshStandardMaterial({ map: prata, metalness: .9, roughness: .12, emissive: '#3a3a5a', emissiveIntensity: .4 }), x, 2.6, 6.02, g); add(new T.BoxGeometry(2.1, 3.8, .08), ouro, x, 2.6, 6.0, g); }
    add(new T.BoxGeometry(2.4, 3.2, .1), M('#1a0a2a'), 0, 1.6, 6.03, g);
    const pl = letreiro('🪞 CASA DOS ESPELHOS', 13, 2, '#ff9ad0'); pl.position.set(0, 6.4, 6.16); g.add(pl);
    const bulbos = []; for (let k = 0; k < 40; k++) { const f = k / 40, x = f < .5 ? -6.6 + f * 2 * 13.2 : 6.6 - (f - .5) * 2 * 13.2, y = f < .5 ? 7.5 : 5.3; bulbos.push(halo('#ffd27a', .7, x, y, 6.15, g, .9)); } g.userData.bulbos = bulbos; parque.userData.ce = g;
    solidos.push({ x: CE.x, z: CE.z, w: 12.4, d: 18.4 }); }
  const L = LG.espelhos, CEL = 2.4, NC = 8, NR = 6, W = NC * CEL, D = NR * CEL, H = 3.1;
  L.porta = { x: CE.x + 7.4, z: CE.z, gx: 1, gz: 0 };
  const cx = i => -W / 2 + CEL * (i + .5), cz = j => -D / 2 + CEL * (j + .5);
  L.spawn = { x: cx(0), z: D / 2 - 1.1, yaw: 0 }; L.saiPos = { x: cx(0), z: D / 2 - .7 };
  L.estacao = null; L.fim = { x: cx(NC - 1), z: -D / 2 + .9 };
  L.dica = '🪞 Ache a porta verde de SAÍDA lá no fundo do labirinto! Alguns espelhos são de vidro.';
  acoes.push({ id: 'porta-espelhos', p: () => L.porta, r: 2.6, txt: '🚪 Entrar: Casa dos Espelhos', ok: () => !P.dentro() && !passeio, faz: () => P.entra(L) });
  const espelhos = []; let pool = [], rtTam = 0, cubo = null, fallback = null, cronT0 = 0;
  const VERT = 'uniform mat4 textureMatrix; varying vec4 vUv; varying vec2 vLoc; void main(){ vUv = textureMatrix * vec4(position, 1.0); vLoc = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
  const FRAG = `uniform sampler2D tDiffuse; uniform vec3 tint; uniform float modo; uniform vec2 centro; varying vec4 vUv; varying vec2 vLoc;
    void main(){ vec2 uv = vUv.xy / vUv.w; if (modo > .5) { vec2 d = uv - centro; float yy = vLoc.y * 2. - 1.;
      if (modo < 1.5) d.x *= 1.0 + .95 * (1. - yy * yy); else if (modo < 2.5) { d.x *= .5; d.y *= 1.12; } else { d.x += .045 * sin(vLoc.y * 19.); d.y *= 1. + .25 * sin(vLoc.x * 6.283); } uv = centro + d; }
      vec3 c = texture2D(tDiffuse, uv).rgb * tint; float borda = smoothstep(0., .04, vLoc.x) * smoothstep(0., .04, 1. - vLoc.x) * smoothstep(0., .03, vLoc.y) * smoothstep(0., .03, 1. - vLoc.y);
      gl_FragColor = vec4(c * (.82 + .18 * borda), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;
  L.monta = (Lx) => { const g = new T.Group(); g.position.set(Lx.x, 0, Lx.z); g.visible = false; cena.add(g); Lx.g = g; Lx.sol = [];
    const xad = tex(256, 256, (c, w) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#14101e' : '#e9e4f4'; c.fillRect(i * 64, j * 64, 64, 64); } }); xad.wrapS = xad.wrapT = T.RepeatWrapping; xad.repeat.set(W / 1.6, D / 1.6);
    const chao = add(new T.PlaneGeometry(W, D), new T.MeshStandardMaterial({ map: xad, roughness: .35, metalness: .1 }), 0, .01, 0, g, false); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true;
    const teto = add(new T.PlaneGeometry(W, D), M('#0c0818', { roughness: .9 }), 0, H, 0, g, false); teto.rotation.x = Math.PI / 2;
    const cores = ['#ff4fd8', '#3fe0ff', '#ffe14a', '#7dff8a', '#b47aff'];
    for (let i = 0; i < NC; i++) for (let j = 0; j < NR; j++) { const b = add(new T.SphereGeometry(.09, 8, 6), new T.MeshBasicMaterial({ color: cores[(i + j * 3) % 5], toneMapped: false }), cx(i), H - .05, cz(j), g, false); }
    /* labirinto: cada célula tem paredes; o caminho abre de uma célula para a outra */
    const r = rng(1971), aberto = new Set(), visto = new Set(), K = (a, b, c, d) => a + ',' + b + '|' + c + ',' + d, abre = (a, b, c, d) => { aberto.add(K(a, b, c, d)); aberto.add(K(c, d, a, b)); };
    const pilha = [[0, NR - 1]]; visto.add('0,' + (NR - 1));
    while (pilha.length) { const [i, j] = pilha[pilha.length - 1]; const viz = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [i + a, j + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < NC && b < NR && !visto.has(a + ',' + b));
      if (!viz.length) { pilha.pop(); continue; } const [a, b] = viz[Math.floor(r() * viz.length)]; abre(i, j, a, b); visto.add(a + ',' + b); pilha.push([a, b]); }
    for (let k = 0; k < 2; k++) { const i = Math.floor(r() * (NC - 1)), j = Math.floor(r() * NR); abre(i, j, i + 1, j); }
    const paredes = []; /* [x, z, rotY, interna] */
    for (let i = 0; i < NC; i++) for (let j = 0; j < NR; j++) { if (i < NC - 1 && !aberto.has(K(i, j, i + 1, j))) paredes.push([cx(i) + CEL / 2, cz(j), Math.PI / 2, true]); if (j < NR - 1 && !aberto.has(K(i, j, i, j + 1))) paredes.push([cx(i), cz(j) + CEL / 2, 0, true]); }
    for (let i = 0; i < NC; i++) { paredes.push([cx(i), -D / 2, 0, false, 1]); paredes.push([cx(i), D / 2, 0, false, -1]); } for (let j = 0; j < NR; j++) { paredes.push([-W / 2, cz(j), Math.PI / 2, false, 1]); paredes.push([W / 2, cz(j), Math.PI / 2, false, -1]); }
    const molduraM = M('#1a1424', { metalness: .5, roughness: .4 }), vidroM = new T.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: .1, roughness: .02, metalness: .2, depthWrite: false, side: T.DoubleSide });
    fallback = new T.MeshStandardMaterial({ color: '#c9d2e6', metalness: 1, roughness: .05 });
    const neons = cores.map(c => new T.MeshBasicMaterial({ color: c, toneMapped: false }));
    const geoE = new T.PlaneGeometry(CEL - .14, H - .44);
    paredes.forEach(([x, z, ry, interna, lado], n) => { const ehSaida = !interna && z < 0 && Math.abs(x - cx(NC - 1)) < .1, ehEntrada = !interna && z > 0 && Math.abs(x - cx(0)) < .1;
      const pg = new T.Group(); pg.position.set(x, 0, z); pg.rotation.y = ry; g.add(pg);
      const solid = { x: Lx.x + x, z: Lx.z + z, w: ry ? .26 : CEL + .1, d: ry ? CEL + .1 : .26, int: true }; if (!ehSaida && !ehEntrada) { solidos.push(solid); Lx.sol.push(solid); }
      add(new T.BoxGeometry(.12, H, .14), molduraM, -CEL / 2, H / 2, 0, pg, false);
      add(new T.BoxGeometry(CEL, .06, .1), neons[n % 5], 0, .14, 0, pg, false); add(new T.BoxGeometry(CEL, .06, .1), neons[(n + 2) % 5], 0, H - .14, 0, pg, false);
      if (ehSaida) { const p = placa('🚪 SAÍDA', 2, .5, '#0a3a1a', '#7dff8a', '#7dff8a'); p.position.set(0, 2.4, .06); pg.add(p); const pt = add(new T.PlaneGeometry(1.6, 2.2), new T.MeshBasicMaterial({ color: '#7dff8a', transparent: true, opacity: .25 }), 0, 1.1, .05, pg, false); halo('#7dff8a', 3, 0, 1.2, .3, pg, .6); return; }
      if (ehEntrada) { const p = placa('ENTRADA', 2, .45, '#2a0a3a', '#ffd6f4', '#ff9ad0'); p.position.set(0, 2.5, -.06); p.rotation.y = Math.PI; pg.add(p); return; }
      if (interna && r() < .14) { add(new T.PlaneGeometry(CEL - .14, H - .44), vidroM, 0, H / 2, 0, pg, false); return; }
      const faces = interna ? [1, -1] : [lado]; for (const fs of faces) { const m = new T.Mesh(geoE, fallback); m.position.set(0, H / 2, fs * .075); if (fs < 0) m.rotation.y = Math.PI; pg.add(m);
        const mat = new T.ShaderMaterial({ uniforms: { tDiffuse: { value: null }, textureMatrix: { value: new T.Matrix4() }, tint: { value: new T.Color(.93, .96, 1.0) }, modo: { value: 0 }, centro: { value: new T.Vector2(.5, .5) } }, vertexShader: VERT, fragmentShader: FRAG });
        espelhos.push({ m, mat, rt: null, n: espelhos.length }); } });
    /* espelhos engraçados perto da saída (magrinho, gordinho e ondulado) */
    const eng = espelhos.filter(e => { const w2 = e.m.getWorldPosition(V()); return Math.abs(w2.z - (Lx.z - D / 2)) < .3 && w2.x > Lx.x + cx(NC - 4) - .2 && w2.x < Lx.x + cx(NC - 2) + .2; }).slice(0, 3);
    eng.forEach((e, k) => { e.mat.uniforms.modo.value = k + 1; e.mat.uniforms.tint.value.set(1, .97, .9); const p = placa(['🤸 Magrinho', '🎈 Gordinho', '🌊 Ondulado'][k], 1.6, .4, '#3a1a5a', '#ffe9b0', '#ffd27a'); p.position.copy(e.m.position).add(V(0, 1.55, .02)); e.m.parent.add(p); });
    cubo = new T.WebGLCubeRenderTarget(128); const cc = new T.CubeCamera(.1, 40, cubo); cc.position.set(0, 1.5, 0); g.add(cc); g.userData.cc = cc; fallback.envMap = cubo.texture; fallback.needsUpdate = true;
    return g; };
  const vc = new T.PerspectiveCamera(); vc.layers.enableAll();
  const RP = { pos: V(), cpos: V(), nor: V(), rot: new T.Matrix4(), olhar: V(), alvo: V(), plano: new T.Plane(), clip: new T.Vector4(), qq: new T.Vector4(), frus: new T.Frustum(), pm: new T.Matrix4(), esf: new T.Sphere(V(), 1.9), c4: new T.Vector4() };
  function renderEspelho(e) { const m = e.m, cm = cam; m.updateMatrixWorld(); RP.pos.setFromMatrixPosition(m.matrixWorld); RP.cpos.setFromMatrixPosition(cm.matrixWorld); RP.rot.extractRotation(m.matrixWorld); RP.nor.set(0, 0, 1).applyMatrix4(RP.rot);
    const vista = _tmp.subVectors(RP.pos, RP.cpos); if (vista.dot(RP.nor) > 0) return false; vista.reflect(RP.nor).negate().add(RP.pos);
    RP.rot.extractRotation(cm.matrixWorld); RP.olhar.set(0, 0, -1).applyMatrix4(RP.rot).add(RP.cpos); RP.alvo.subVectors(RP.pos, RP.olhar).reflect(RP.nor).negate().add(RP.pos);
    vc.position.copy(vista); vc.up.set(0, 1, 0).applyMatrix4(RP.rot).reflect(RP.nor); vc.lookAt(RP.alvo); vc.far = cm.far; vc.updateMatrixWorld(); vc.projectionMatrix.copy(cm.projectionMatrix);
    const tm = e.mat.uniforms.textureMatrix.value; tm.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1); tm.multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse).multiply(m.matrixWorld);
    RP.c4.set(0, 0, 0, 1).applyMatrix4(tm); e.mat.uniforms.centro.value.set(RP.c4.x / RP.c4.w, RP.c4.y / RP.c4.w);
    RP.plano.setFromNormalAndCoplanarPoint(RP.nor, RP.pos).applyMatrix4(vc.matrixWorldInverse); RP.clip.set(RP.plano.normal.x, RP.plano.normal.y, RP.plano.normal.z, RP.plano.constant);
    const pe = vc.projectionMatrix.elements; RP.qq.set((Math.sign(RP.clip.x) + pe[8]) / pe[0], (Math.sign(RP.clip.y) + pe[9]) / pe[5], -1, (1 + pe[10]) / pe[14]); RP.clip.multiplyScalar(2 / RP.clip.dot(RP.qq));
    pe[2] = RP.clip.x; pe[6] = RP.clip.y; pe[10] = RP.clip.z + 1 - .003; pe[14] = RP.clip.w;
    m.visible = false; const rtAnt = R.getRenderTarget(), sh = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; R.setRenderTarget(e.rt); R.clear(); R.render(cena, vc); R.setRenderTarget(rtAnt); R.shadowMap.autoUpdate = sh; m.visible = true; return true; }
  function preRender() { if (P.dentro() !== L || !espelhos.length) return; cam.updateMatrixWorld(); const quer = Math.max(256, Math.min(P.leve ? 512 : 1024, Math.round(R.domElement.height * .6 / 64) * 64));
    if (quer !== rtTam) { pool.forEach(rt => rt.dispose()); pool = []; rtTam = quer; for (const e of espelhos) { e.rt = null; e.m.material = fallback; } }
    const MAX = P.leve ? 1 : toque ? 4 : 6; while (pool.length < MAX) pool.push(new T.WebGLRenderTarget(rtTam, rtTam, { samples: 0 }));
    RP.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); RP.frus.setFromProjectionMatrix(RP.pm);
    const cand = []; for (const e of espelhos) { e.m.getWorldPosition(RP.esf.center); const d = RP.esf.center.distanceTo(cam.position); if (d > 10) continue; RP.nor.set(0, 0, 1).applyQuaternion(e.m.getWorldQuaternion(_q)); if (_tmp.subVectors(cam.position, RP.esf.center).dot(RP.nor) <= 0) continue; if (!RP.frus.intersectsSphere(RP.esf)) continue; cand.push([d, e]); }
    cand.sort((a, b) => a[0] - b[0]); const escolhidos = new Set(cand.slice(0, MAX).map(c => c[1]));
    for (const e of espelhos) if (e.rt && !escolhidos.has(e)) { e.rt = null; e.m.material = fallback; }
    const livres = pool.filter(rt => !espelhos.some(e => e.rt === rt));
    for (const e of escolhidos) if (!e.rt) { e.rt = livres.pop(); e.mat.uniforms.tDiffuse.value = e.rt.texture; e.m.material = e.mat; }
    for (const e of escolhidos) renderEspelho(e); }
  L.aoEntrar = () => { L.saindo = false; cena.fog.color.set('#120a22'); cena.fog.density = .028; hemi.color.set('#d8c8ff'); hemi.groundColor.set('#2a1a40'); hemi.intensity = .9; P.luzInt.color.set('#efe4ff'); P.luzInt.intensity = 26;
    L.primAntes = camO.prim; camO.prim = true; euB.g.visible = true; cam.layers.disable(1); cam.fov = 70; cam.updateProjectionMatrix(); cronT0 = performance.now(); cronEl.style.display = 'block';
    const cc = L.g.userData.cc; if (cc) { L.g.updateMatrixWorld(); cc.update(R, cena); } };
  L.aoSair = () => { camO.prim = !!L.primAntes; euB.g.visible = !camO.prim; cam.layers.enable(1); cronEl.style.display = 'none'; for (const e of espelhos) { e.rt = null; e.m.material = fallback; } };
  function saidaEspelhos() { const s = (performance.now() - cronT0) / 1000, rec = +(localStorage.getItem('natal_espelhos_' + usuario) || 0); const novo = !rec || s < rec; if (novo) try { localStorage.setItem('natal_espelhos_' + usuario, s.toFixed(1)); } catch (e) {}
    ganha('doce'); const tempo = `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; P.sai(); sino(1046, .3, .04); setTimeout(() => sino(1318, .4, .04), 160); setTimeout(() => P.fala && P.fala([{ q: '🪞 Casa dos Espelhos', t: `Parabéns! Você achou a porta de <b>SAÍDA</b> do labirinto em <b>${tempo}</b>!${novo ? ' É o seu recorde! 🏆' : ''}<br>Ganhou um doce 🍭` }]), 700); }

  /* avatar visível nos espelhos mesmo quando a câmera está nos olhos */
  euB.g.traverse(o => o.layers.set(1)); cam.layers.enable(1); luar.shadow.camera.layers.enable(1);

  /* ================= laço ================= */
  function tick(dt, t) { for (const lm of letreiros) { const gr = lm.userData.grupo; for (let j = 0; j < gr.length; j++) lm.setColorAt(j, _lc.setHSL((t * .35 + gr[j] / 4) % 1, .95, .62)); lm.instanceColor.needsUpdate = true; } tickTrens(dt, t); tickRoda(dt, t); tickLonge(dt, t); matCor.map.offset.y -= dt * 3.8 / 2;
    if ((t * 20 | 0) % 2 === 0) { const c = new T.Color(); for (let k = 0; k < NLZ; k++) { const on = Math.sin(k * .45 - t * 7) > -.2; c.copy(baseLz[k]).multiplyScalar(on ? 1.25 : .25); luzes.setColorAt(k, c); } luzes.instanceColor.needsUpdate = true; }
    const ce = parque.userData.ce; ce.userData.bulbos.forEach((b, k) => { b.material.opacity = ((k + (t * 8 | 0)) % 3 === 0) ? .95 : .25; });
    if (P.dentro() === L && L.fim && Math.hypot(eu.x - (L.x + L.fim.x), eu.z - (L.z + L.fim.z)) < 1.1 && !L.saindo) { L.saindo = true; saidaEspelhos(); }
    if (P.dentro() === L) { const s = (performance.now() - cronT0) / 1000; cronEl.textContent = `⏱️ ${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; }
    /* ronco dos trenós passando perto de quem está a pé */
    if (!passeio && AC) { let melhor = 0; for (const tr of trens) { const d = tr.pux.position.distanceTo(cam.position); melhor = Math.max(melhor, tr.v / 25 * Math.max(0, 1 - d / 45)); } vol(ronco, melhor * .4); vol(vento, 0); } }
  function quadroPasseio(dt, t) { if (!passeio) return false;
    if (passeio.tipo === 'mr') quadroMR(dt, t); else if (passeio.tipo === 'rg') quadroRG(dt, t); else if (passeio.tipo === 'torre') quadroTorre(dt, t); neblina(dt); return !!passeio && passeio.tipo !== 'fila'; }
  /* fora do mapa redondo da vila, o parque tem a sua área */
  function limite(p) { if (p.x < -46 && p.x > -142 && p.z > -104 && p.z < 42) { p.x = Math.max(-140, p.x); p.z = Math.max(-102, Math.min(40, p.z)); return true; } return false; }
  function trocaCam() { if (!passeio || passeio.tipo === 'fila') return false; hud.querySelector('[data-p="vista"]')?.click(); return true; }
  function destroi() { pool.forEach(rt => rt.dispose()); if (cubo) cubo.dispose(); try { AC && AC.close(); } catch (e) {} }
  return { letreiro, arcoBrinquedo, tick, quadroPasseio, preRender, limite, trocaCam, destroi, ocupado: () => !!passeio && passeio.tipo !== 'fila', get sentado() { return !!passeio && ((passeio.tipo === 'mr' && passeio.fase !== 'chega') || passeio.tipo === 'rg'); }, get passeio() { return passeio; }, _dbg: { entraTorre, trMeu, binoDesenha, TS, iL0, iL1, iB, sDeTempo, trens, gondolas, CICLO, PARADA, LEN, RIDE, VEL, filaMR, entraRoda, espelhos, L, longe, get passeio() { return passeio; } } };
}
