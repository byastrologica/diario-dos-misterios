/* Montanha Encantada — recriação livre do passeio de barco que existia no Playcenter nos anos 80.
   Fica na Vila do Natal, a leste da praça. O barco-tronco entra na montanha, passa pela fábrica de
   chocolate, pela aldeia, pela mina, pela floresta de rostos, pelo túnel giratório, pela bandinha e
   sai pela boca gigante. Todos os bonecos e cenários são criações nossas.
   Carregado por natal.js (criaMontanha). */

const CSS = `
.nt-me-leg{position:absolute;left:50%;transform:translateX(-50%);bottom:84px;z-index:5;background:rgba(12,8,26,.74);border:2px solid rgba(255,214,120,.5);color:#ffeec4;font:800 15px Nunito,system-ui,sans-serif;padding:7px 15px;border-radius:999px;opacity:0;transition:opacity .4s;pointer-events:none;max-width:90vw;text-align:center}
.nt-me-leg.on{opacity:1}
`;

export function criaMontanha(P) {
  const { T, cena, cam, R, add, M, B, halo, tone, dica, legenda, flash, raiz, acoes, eu, euG, euB, camO, solidos } = P;
  const somOn = P.somOn || (() => true);
  const MX = -58, MZ = -86, S = .7;     /* no Parque das Renas, logo à direita de quem entra pelo portão; S = escala da montanha */
  const AGUA = .22;                    /* altura da água */
  const OLHO = 1.05;                   /* altura dos olhos sobre a água */
  const DUR = 95;                      /* o passeio inteiro, em segundos (a música tem 1:18) */

  const st = document.createElement('style'); st.textContent = CSS; raiz.append(st);
  const hud = document.createElement('div'); hud.className = 'nt-pas'; raiz.append(hud);
  const legEl = document.createElement('div'); legEl.className = 'nt-me-leg'; raiz.append(legEl);
  const mostraHud = h => { hud.innerHTML = h; hud.style.display = h ? 'flex' : 'none'; };
  let legT = 0;
  const conta = (txt, seg = 3.4) => { legEl.textContent = txt; legEl.classList.add('on'); legT = seg; };

  /* ---------------- o caminho do barco ---------------- */
  /* coordenadas locais: a montanha ocupa x -22..18, z -16..22; a estação fica ao sul, em z 27 */
  const PTS = [[0, 27.2], [0, 24.5], [6, 21.5], [12, 19], [15.5, 17],
    [16, 15.5], [10, 15.5], [3, 15.5], [-5, 15.5], [-12, 15.5], [-16, 15.5],
    [-18.6, 13], [-18.6, 9.5], [-16, 6.5], [-9, 6.5], [-2, 6.5], [5, 6.5], [12, 6.5], [16, 6.5],
    [18.6, 3.5], [18.6, .5], [16, -2.5], [9, -2.5], [2, -2.5], [-5, -2.5], [-12, -2.5], [-16, -2.5],
    [-18.6, -5.5], [-18.6, -8.5], [-16, -11.5], [-9, -11.5], [-2, -11.5], [5, -11.5], [12, -11.5], [16, -11.5],
    [18.6, -14.5], [18.6, -17.5], [16, -20.5], [9, -20.5], [2, -20.5], [-6, -20.5], [-13, -20.5],
    [-17.5, -21.5], [-22, -22.5], [-27, -23], [-32, -23]];
  const curva = new T.CatmullRomCurve3(PTS.map(([x, z]) => new T.Vector3(x, AGUA, z)), false, 'catmullrom', .5);
  const LEN = curva.getLength();
  const VEL = LEN / DUR;
  const pos = u => curva.getPointAt(Math.max(0, Math.min(1, u)));
  const frente = u => curva.getTangentAt(Math.max(0, Math.min(1, u)));
  /* onde cada cena entra, medido no próprio traçado */
  const uDe = (x, z) => { let m = 0, md = 1e9; for (let i = 0; i <= 400; i++) { const q = pos(i / 400), d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < md) { md = d; m = i / 400; } } return m; };
  const U = { entra: uDe(0, 22), fabrica: uDe(-7, 15.5), aldeia: uDe(-7, 6.5), mina: uDe(8, 6.5), tunel: uDe(11, -2.5),
    floresta: uDe(-8, -2.5), parque: uDe(-7, -11.5), banda: uDe(8, -11.5), despedida: uDe(-2, -20.5), boca: uDe(-17, -21.5), fora: uDe(-25, -22.8) };

  /* ---------------- texturas de apoio ---------------- */
  const tex = (w, h, desenha, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; desenha(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  const EMI = (c, i = 1) => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: .5 });

  /* ---------------- raiz da montanha ---------------- */
  const G = new T.Group(); G.position.set(MX, 0, MZ); G.scale.setScalar(S); cena.add(G);
  const dentroG = new T.Group(); dentroG.visible = false; G.add(dentroG);
  const foraG = new T.Group(); foraG.scale.y = 1.8; G.add(foraG);   /* a rocha e o mato: somem enquanto o barco está lá dentro */   /* o interior só liga no passeio */
  const anima = [];                                                         /* funções (t, dt) dos bonecos */
  const luzes = [];                                                         /* {luz, u0, u1} acende perto da cena */

  /* ---------------- a montanha por fora ---------------- */
  const rocha = [M('#9a7d55', { roughness: .95, flatShading: true }), M('#8a6f4c', { roughness: .95, flatShading: true }), M('#6f5a3e', { roughness: 1, flatShading: true })];
  function pico(x, z, r, h, m, giro) { const g = new T.Mesh(new T.ConeGeometry(r, h, 7 + (r | 0) % 3, 2), rocha[m]); g.material = rocha[m]; g.position.set(x, h / 2 - .6, z); g.rotation.y = giro; g.castShadow = g.receiveShadow = true;
    const pg = g.geometry.attributes.position; for (let i = 0; i < pg.count; i++) { const y = pg.getY(i); if (y < h / 2 - .1) { pg.setX(i, pg.getX(i) * (1 + Math.sin(i * 2.7) * .16)); pg.setZ(i, pg.getZ(i) * (1 + Math.cos(i * 1.9) * .16)); pg.setY(i, y + Math.sin(i * 4.1) * .5); } } pg.needsUpdate = true; g.geometry.computeVertexNormals(); foraG.add(g); return g; }
  const neveTopo = M('#f6f9ff', { roughness: .85, flatShading: true });
  /* três volumes desiguais, como diz o guia, e mais alguns menores para quebrar a silhueta */
  pico(-4, 2, 19, 17, 0, .3); pico(9, -6, 14, 12.5, 1, 1.1); pico(-12, -6, 12, 9.5, 2, 2.2);
  for (const [x, z, r, h] of [[-4, 2, 19, 17], [9, -6, 14, 12.5], [-12, -6, 12, 9.5]]) { const k = .3; const c = add(new T.ConeGeometry(r * k * 1.05, h * k, 8), neveTopo, x, h - .6 - h * k / 2 + .05, z, foraG); c.rotation.y = x; }
  pico(6, 12, 9, 7, 1, .7); pico(-15, 10, 7.5, 6, 2, 1.8); pico(14, 6, 7, 5.5, 0, 2.6); pico(-6, -14, 8, 6.5, 1, .4); pico(11, -13, 6, 5, 2, 1.2);
  /* vegetação rente à base */
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, r = 27 + Math.sin(i * 3.3) * 2.6, x = Math.cos(a) * r, z = Math.sin(a) * r * .95 - 1;
    if (z > 16 && Math.abs(x) < 12) continue;
    const h = 2 + (i % 4) * .7; add(new T.ConeGeometry(.9 + (i % 3) * .2, h, 6), M(i % 2 ? '#20492f' : '#2a5a38'), x, h / 2, z, foraG); add(new T.CylinderGeometry(.14, .16, .5), M('#4a3322'), x, .25, z, foraG); }
  /* a bacia da saída, depois da boca */
  (function () { const sa = new T.Mesh(new T.CircleGeometry(8, 30), new T.MeshStandardMaterial({ color: '#2f6f86', roughness: .18, metalness: .35 }));
    sa.rotation.x = -Math.PI / 2; sa.position.set(-27, AGUA, -23); G.add(sa); })();
  /* a bacia de água na frente, com as guias baixas */
  const aguaMat = new T.MeshStandardMaterial({ color: '#2f6f86', roughness: .18, metalness: .35, transparent: true, opacity: .92 });
  const bacia = add(new T.PlaneGeometry(4.6, 6.5), aguaMat, 0, AGUA, 24.3, G, false); bacia.rotation.x = -Math.PI / 2;
  const guia = M('#cbbfa2');
  for (const s of [-1, 1]) add(new T.BoxGeometry(.5, .6, 6.5), guia, s * 2.55, AGUA + .1, 24.3, G);

  /* ---------------- a estação ---------------- */
  const EST = { x: 0, z: 31 };
  add(new T.BoxGeometry(15, .4, 7), M('#b9a37e'), EST.x, .2, EST.z, G);
  for (const x of [-6.5, -2.2, 2.2, 6.5]) add(new T.CylinderGeometry(.22, .22, 4.4), M('#f6f1e2'), x, 2.2, EST.z + 1.4, G);
  const telh = add(new T.BoxGeometry(16.5, .5, 8.4), M('#6a3a22'), EST.x, 4.6, EST.z + 1, G); telh.rotation.x = -.06;
  add(new T.BoxGeometry(15.4, 1.5, .3), M('#fff6e0'), EST.x, 4.1, EST.z - 3, G);
  const letreiro = add(new T.PlaneGeometry(13.6, 1.25), new T.MeshBasicMaterial({ map: tex(1024, 96, (x, w, h) => { x.fillStyle = '#fff6e0'; x.fillRect(0, 0, w, h); x.font = '900 62px Nunito,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const nome = 'MONTANHA ENCANTADA', cs = ['#c62828', '#1565c0', '#2e7d32', '#ef6c00', '#6a1b9a'];
    const lg = x.measureText(nome).width; let X = (w - lg) / 2; for (let i = 0; i < nome.length; i++) { x.fillStyle = cs[i % 5]; const c = nome[i]; x.textAlign = 'left'; x.fillText(c, X, h / 2 + 4); X += x.measureText(c).width; } }), transparent: true }), EST.x, 4.12, EST.z - 3.17, G);
  /* corrimãos da fila */
  for (const s of [-1, 1]) { for (let i = 1; i <= 5; i++) add(new T.CylinderGeometry(.06, .06, 1), M('#d8cdb4'), s * i * 1.3, .9, EST.z + 3.4, G); const b = add(new T.BoxGeometry(5.4, .1, .1), M('#d8cdb4'), s * 3.95, 1.35, EST.z + 3.4, G); b.castShadow = false; }
  /* plataforma de embarque, bem na beira da água */
  add(new T.BoxGeometry(5.5, .3, 2.4), M('#8a6a44'), EST.x, .45, EST.z - 4.6, G);
  halo('#ffd98a', 3.2, EST.x, 1.6, EST.z - 4.6, G, .5);

  /* coisas da vila (árvores, enfeites) que ficaram dentro da montanha: somem enquanto o passeio corre */
  const tapados = [];
  

  /* a montanha fecha a passagem: a criança não entra a pé */
  /* a rocha é sólida; o túnel de entrada também (a criança entra de barco, não a pé) */
  for (const [x, z, r] of [[-4, 2, 17], [9, -6, 12], [-12, -6, 10], [6, 12, 8], [-15, 10, 6.5], [14, 6, 6], [-6, -14, 7], [11, -13, 5]]) solidos.push({ x: MX + x * S, z: MZ + z * S, r: r * S });
  solidos.push({ x: MX, z: MZ + 22 * S, w: 7 * S, d: 8 * S });
  /* onde embarcar: um círculo dourado no chão, na frente da estação, com uma placa */
  const EMB = { x: 0, z: EST.z + 6.2 };
  const anel = add(new T.RingGeometry(1.5, 1.95, 40), new T.MeshBasicMaterial({ color: '#ffd36a', transparent: true, opacity: .85, toneMapped: false, side: T.DoubleSide }), EMB.x, .06, EMB.z, G, false); anel.rotation.x = -Math.PI / 2;
  const miolo = add(new T.CircleGeometry(1.5, 40), new T.MeshBasicMaterial({ color: '#ffe9b0', transparent: true, opacity: .22, toneMapped: false }), EMB.x, .05, EMB.z, G, false); miolo.rotation.x = -Math.PI / 2;
  /* ================= a entrada majestosa ================= */
  const LET = P.letreiro, piscam = [];
  (function portal() { const cr = M('#f3e6c8', { roughness: .6 }), vermelho = M('#c4242f', { roughness: .45 }), ouro = M('#e7b850', { metalness: .8, roughness: .28 }), azul = M('#2a4fa8', { roughness: .5 });
    const Z = EST.z + 10.5, TX = 8.2;
    for (const sx of [-1, 1]) solidos.push({ x: MX + sx * TX * S, z: MZ + Z * S, r: 1.9 * S }, { x: MX + sx * (TX - 1.45) * S, z: MZ + Z * S, r: .8 * S });
    /* duas torres de castelo, com telhado vermelho pontudo, faixas douradas, janelinhas acesas e bandeiras */
    for (const sx of [-1, 1]) { const x = sx * TX; add(new T.CylinderGeometry(1.45, 1.65, 11, 18), cr, x, 5.5, Z, G, true);
      for (const y of [1, 5.2, 9.6]) add(new T.TorusGeometry(1.52, .11, 8, 24), ouro, x, y, Z, G).rotation.x = Math.PI / 2;
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; add(new T.BoxGeometry(.6, .6, .6), cr, x + Math.cos(a) * 1.45, 11.3, Z + Math.sin(a) * 1.45, G); }
      add(new T.ConeGeometry(1.9, 4.6, 18), vermelho, x, 13.6, Z, G, true); add(new T.SphereGeometry(.28, 12, 10), ouro, x, 16, Z, G);
      add(new T.CylinderGeometry(.05, .05, 2, 6), ouro, x, 17, Z, G); const ban = add(new T.PlaneGeometry(1.3, .7), M(sx < 0 ? '#2a4fa8' : '#2e7d32', { side: T.DoubleSide }), x + .68, 17.6, Z, G); piscam.push(t => { ban.rotation.y = Math.sin(t * 3 + x) * .35; });
      for (const y of [3.2, 7.4]) add(new T.BoxGeometry(.55, 1.1, .1), EMI('#ffcf7a', 1.6), x, y, Z + 1.6, G); }
    /* o grande arco entre as torres, com lâmpadas que piscam por dentro */
    const arco = add(new T.TorusGeometry(TX - 1.45, .55, 12, 40, Math.PI), vermelho, 0, 6.2, Z, G, true);
    add(new T.TorusGeometry(TX - 2.05, .14, 8, 40, Math.PI), ouro, 0, 6.2, Z + .3, G);
    for (const sx of [-1, 1]) add(new T.BoxGeometry(1.1, 6.2, 1.1), vermelho, sx * (TX - 1.45), 3.1, Z, G, true);
    const NB = 34, bl = new T.InstancedMesh(new T.SphereGeometry(.13, 8, 6), new T.MeshBasicMaterial({ color: '#fff', toneMapped: false }), NB * 2), m4 = new T.Matrix4(), cl = new T.Color();
    for (let k = 0; k < NB; k++) { const a = k / (NB - 1) * Math.PI; for (const dz of [-.62, .62]) { m4.makeTranslation(Math.cos(a) * (TX - 1.45), 6.2 + Math.sin(a) * (TX - 1.45), Z + dz); bl.setMatrixAt(k * 2 + (dz > 0 ? 1 : 0), m4); bl.setColorAt(k * 2 + (dz > 0 ? 1 : 0), cl.set('#fff')); } }
    G.add(bl); piscam.push(t => { for (let k = 0; k < NB * 2; k++) bl.setColorAt(k, cl.setHSL((t * .35 + ((k >> 1) % 4) / 4) % 1, .95, .62)); bl.instanceColor.needsUpdate = true; });
    /* o letreiro, no estilo dos brinquedos do parque */
    if (LET) { const lt = LET('🏔️ MONTANHA ENCANTADA', 15, 2.3, '#ffd23a'); lt.position.set(0, 14.6, Z); G.add(lt); }
    /* estrela dourada no alto do arco */
    const est = new T.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? .55 : 1.3, a = k / 10 * Math.PI * 2 + Math.PI / 2; k ? est.lineTo(Math.cos(a) * r, Math.sin(a) * r) : est.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const st = add(new T.ExtrudeGeometry(est, { depth: .25, bevelEnabled: false }), EMI('#ffd23a', 1.8), 0, 17.2, Z - .12, G); piscam.push(t => { st.rotation.y = Math.sin(t * .8) * .5; });
    /* bandeirolas das torres até o telhado da estação */
    const corB = ['#c4242f', '#ffd23a', '#2e7d32', '#2a4fa8', '#ff8fd0'];
    for (const sx of [-1, 1]) { const a = new T.Vector3(sx * TX, 10.6, Z), b = new T.Vector3(sx * 6.5, 4.8, EST.z + 4.4); for (let k = 0; k < 9; k++) { const f = (k + .5) / 9, p = a.clone().lerp(b, f); p.y -= Math.sin(f * Math.PI) * .9;
        const tri = new T.Shape(); tri.moveTo(-.3, 0); tri.lineTo(.3, 0); tri.lineTo(0, -.6); add(new T.ShapeGeometry(tri), M(corB[k % 5], { side: T.DoubleSide }), p.x, p.y, p.z, G).rotation.y = Math.PI / 2; } }
    /* tapete vermelho com bordas douradas, do arco até o círculo de embarque */
    const tap = add(new T.PlaneGeometry(3.6, Z - EMB.z + 2), M('#a3162a', { roughness: .9 }), 0, .04, (Z + EMB.z) / 2 + 1, G, false); tap.rotation.x = -Math.PI / 2;
    for (const sx of [-1, 1]) { const b = add(new T.PlaneGeometry(.25, Z - EMB.z + 2), M('#e7b850'), sx * 1.9, .05, (Z + EMB.z) / 2 + 1, G, false); b.rotation.x = -Math.PI / 2; }
    /* placa de embarque */
    if (LET) { const pl = LET('🚣 EMBARQUE AQUI', 3.4, .75, '#7ee07e'); pl.position.set(EMB.x + 3.2, 2.4, EMB.z); pl.rotation.y = -.35; G.add(pl); add(new T.CylinderGeometry(.12, .14, 2.2, 8), M('#2a1840'), EMB.x + 3.2, 1.1, EMB.z, G); }
  })();
  const brilhaAnel = t => { anel.material.opacity = .55 + Math.sin(t * 3) * .3; for (const f of piscam) f(t); };

  /* ---------------- placas no caminho e um farol no alto, para achar de longe ---------------- */
  (function achaOCaminho() {
    const txt = tex(512, 128, (x, w, h) => { x.fillStyle = '#f6ecd2'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#7a3b16'; x.font = '900 40px Nunito,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('MONTANHA ENCANTADA', w / 2, 44, w - 24); x.font = '900 40px Nunito,system-ui,sans-serif'; x.fillText('passeio de barco  ➜', w / 2, 95); });
    /* caminho iluminado de lampiões, do portão do parque até a estação */
    const CAM = [[-53, -3], [-53, -22], [-54, -40], [-57, -55]]; const lampM = EMI('#ffd98a', 2.4), posteM = M('#2a2a30', { metalness: .5, roughness: .4 });
    for (let k = 0; k < CAM.length - 1; k++) { const [ax, az] = CAM[k], [bx, bz] = CAM[k + 1], n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 6)); for (let i = 0; i < n; i++) { const f = i / n, x0 = ax + (bx - ax) * f, z0 = az + (bz - az) * f, nx = -(bz - az), nz = bx - ax, nl = Math.hypot(nx, nz) || 1;
        for (const s of [-1, 1]) { const px = x0 + nx / nl * 1.8 * s, pz = z0 + nz / nl * 1.8 * s; const lp = new T.Group(); lp.position.set(px, 0, pz); cena.add(lp); add(new T.CylinderGeometry(.06, .08, 1.5, 8), posteM, 0, .75, 0, lp); add(new T.SphereGeometry(.17, 12, 8), lampM, 0, 1.6, 0, lp); halo('#ffd98a', 1.4, 0, 1.6, 0, lp, .4); } } }
    /* o arco do caminho e as placas, no estilo dos brinquedos do parque */
    if (P.arco) { const ar = P.arco(5.4, '🏔️ MONTANHA ENCANTADA', '#ffd23a', 4.6); ar.position.set(-53.5, 0, -30); cena.add(ar); }
    for (const [px, pz, ry] of [[-26, 5.5, Math.PI / 2], [-50.5, -40, 0]]) {
      const g = new T.Group(); g.position.set(px, 0, pz); g.rotation.y = ry; cena.add(g);
      add(new T.CylinderGeometry(.14, .16, 2.6, 10), M('#2a1840'), 0, 1.3, 0, g);
      if (LET) { const pl = LET('🏔️ MONTANHA ENCANTADA ➜', 4.6, 1, '#ffd23a'); pl.position.y = 3.05; g.add(pl); }
    }
    /* o farol: uma luzinha alta em cima da montanha */
    const farol = add(new T.SphereGeometry(.7, 14, 10), EMI('#ffe9b0', 2.6), 0, 19.5, 0, foraG);
    halo('#ffd98a', 14, 0, 19.5, 0, foraG, .7);
    anima.push(t => { farol.material.emissiveIntensity = 1.8 + Math.sin(t * 1.6) * 1; });
  })();

  /* ---------------- o interior: água, chão e paredes ---------------- */
  const canal = add(new T.PlaneGeometry(52, 58), new T.MeshStandardMaterial({ color: '#10212e', roughness: .12, metalness: .5 }), -1, AGUA, -1, dentroG, false); canal.rotation.x = -Math.PI / 2;
  const pisoR = add(new T.PlaneGeometry(56, 62), M('#2b2117', { roughness: 1 }), -1, -.4, -1, dentroG, false); pisoR.rotation.x = -Math.PI / 2;
  /* paredes de rocha em volta, e um teto escuro */
  const pared = M('#6e5236', { roughness: .95, flatShading: true, emissive: '#2a1a0e', emissiveIntensity: .6 });
  /* paredes: norte com o vão da entrada, leste com o vão da boca */
  for (const [x, z, w, d] of [[-15, 24.5, 20, 2], [13.5, 24.5, 17, 2], [0, -26, 52, 2], [21.5, -3, 2, 54],
    [-23.5, 2, 2, 44], [-23.5, -27.5, 2, 5]]) add(new T.BoxGeometry(w, 13, d), pared, x, 6, z, dentroG);
  const teto = add(new T.PlaneGeometry(50, 54), new T.MeshBasicMaterial({ map: tex(1024, 1024, (x, w, h) => { x.fillStyle = '#141638'; x.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const r = Math.random(); x.fillStyle = r > .9 ? '#ffe9b0' : '#dfe6ff'; x.globalAlpha = .4 + Math.random() * .6; x.beginPath(); x.arc(Math.random() * w, Math.random() * h, r > .97 ? 3 : 1.4, 0, 7); x.fill(); } }), toneMapped: true }), -1, 9.5, -1, dentroG, false); teto.rotation.x = Math.PI / 2;
  /* divisórias entre os corredores, para cada cena ter o seu fundo */
  /* o fundo de cada faixa separa uma cena da outra */
  for (const [z, x0, x1] of [[22.7, -22, -1.5], [13.7, -14.2, 22], [4.6, -24, 14.2], [-4.3, -14.2, 22], [-13.4, -24, 14.2]])
    add(new T.BoxGeometry(x1 - x0, 9, .5), pared, (x0 + x1) / 2, 4.5, z, dentroG);
  

  /* o túnel da entrada, para o vão não deixar ver a vila */
  for (const [x, z, w, d] of [[12.5, 25, 17, 1.4], [3.5, 18.5, 7, 1.4]]) add(new T.BoxGeometry(w, 9, d), pared, x, 4.5, z, dentroG);
  add(new T.BoxGeometry(17, 1.2, 8, 1), pared, 8.5, 8.6, 21.5, dentroG);

  /* só 4 lâmpadas de verdade lá dentro: elas vão para as cenas mais perto do barco (mais leve no celular) */
  const POOL = [0, 1, 2, 3].map(() => { const l = new T.PointLight('#ffffff', 0, 16, 1); dentroG.add(l); return l; });
  /* lampiões ao longo do canal, como num passeio de verdade: o caminho nunca fica no escuro */
  /* luzinhas no alto das paredes (longe da câmera): marcam o caminho sem ofuscar */
  { const N2 = 70, lm = new T.InstancedMesh(new T.SphereGeometry(.09, 8, 6), new T.MeshBasicMaterial({ color: '#ffcf7a', toneMapped: false }), N2 * 2), m4 = new T.Matrix4(), q = new T.Vector3(), tg = new T.Vector3(); let k = 0;
    for (let i = 0; i < N2; i++) { const u = .04 + i / N2 * .88; curva.getPointAt(u, q); curva.getTangentAt(u, tg); for (const s2 of [-1, 1]) { m4.makeTranslation(q.x - tg.z * 3.2 * s2, 4.2 + (i % 2) * .25, q.z + tg.x * 3.2 * s2); lm.setMatrixAt(k++, m4); } }
    lm.count = k; dentroG.add(lm); }
  /* ---------------- bonecos ---------------- */
  /* um boneco simples: corpo, cabeça, dois braços. Devolve as partes que se mexem. */
  function boneco(x, z, o = {}) {
    const g = new T.Group(); g.position.set(x, o.y || 0, z); g.rotation.y = o.ry || 0; const e = o.e || 1; g.scale.setScalar(e);
    const cor = o.cor || '#d94f4f', pele = o.pele || '#f3cfa8';
    add(new T.CylinderGeometry(.22, .3, .8, 10), M(cor), 0, .4, 0, g);
    add(new T.SphereGeometry(.26, 14, 10), M(pele), 0, 1, 0, g);
    if (o.barba) add(new T.SphereGeometry(.2, 10, 8), M('#f2f2ee'), 0, .86, .16, g);
    if (o.gorro) { add(new T.ConeGeometry(.26, .42, 10), M(o.gorro), 0, 1.3, 0, g); add(new T.SphereGeometry(.08, 8, 6), M('#fff'), 0, 1.5, 0, g); }
    if (o.chapeu) { add(new T.CylinderGeometry(.3, .3, .05, 12), M(o.chapeu), 0, 1.2, 0, g); add(new T.CylinderGeometry(.19, .19, .36, 12), M(o.chapeu), 0, 1.38, 0, g); }
    if (o.quepe) { add(new T.CylinderGeometry(.18, .2, .36, 10), M(o.quepe), 0, 1.35, 0, g); add(new T.BoxGeometry(.3, .04, .16), M('#1a1a1a'), 0, 1.18, .2, g); }
    if (o.saia) { const s = add(new T.ConeGeometry(.52, .7, 14, 1, true), M(o.saia, { side: T.DoubleSide }), 0, .36, 0, g); s.rotation.x = Math.PI; }
    if (o.capa) { const c = add(new T.ConeGeometry(.42, 1.1, 12, 1, true), M(o.capa, { side: T.DoubleSide }), 0, .56, 0, g); c.rotation.x = Math.PI; }
    const bE = new T.Group(), bD = new T.Group(); bE.position.set(-.26, .78, 0); bD.position.set(.26, .78, 0); g.add(bE, bD);
    add(new T.CapsuleGeometry(.075, .42, 4, 8), M(o.braco || cor), 0, -.26, 0, bE); add(new T.CapsuleGeometry(.075, .42, 4, 8), M(o.braco || cor), 0, -.26, 0, bD);
    const ol = o.olhos !== false; if (ol) for (const s of [-1, 1]) add(new T.SphereGeometry(.045, 8, 6), new T.MeshBasicMaterial({ color: '#241a14' }), s * .1, 1.04, .22, g);
    if (o.item) { const it = add(o.item.g, o.item.m, 0, -.52, .06, bD); }
    dentroG.add(g); return { g, bE, bD };
  }
  /* acena, martela ou fica parado */
  const movAcena = (b, f = 1, fase = 0) => anima.push(t => { b.bD.rotation.z = -2.1 + Math.sin(t * 3.2 * f + fase) * .55; b.bD.rotation.x = .2; b.g.rotation.y += 0; });
  const movBate = (b, fase = 0) => anima.push(t => { const a = Math.sin(t * 2.4 + fase); b.bD.rotation.x = -1.5 - a * 1.1; b.bE.rotation.x = -.5 - a * .4; });
  const movBalanca = (b, fase = 0, amp = .22) => anima.push(t => { b.g.rotation.z = Math.sin(t * 1.7 + fase) * amp; b.bE.rotation.x = Math.sin(t * 1.7 + fase) * .5; b.bD.rotation.x = -Math.sin(t * 1.7 + fase) * .5; });

  /* uma luz de cena, que só acende quando o barco se aproxima */
  const FAIXAS = [15.5, 6.5, -2.5, -11.5, -20.5];   /* o z de cada corredor do canal */
  function luzCena(cor, inten, x, y, z, dist) { const l = { position: new T.Vector3(x, y, z), intensity: 0, color: new T.Color(cor), distance: dist || 16 };
    let faixa = FAIXAS[0]; for (const f of FAIXAS) if (f < z && (faixa >= z || f > faixa)) faixa = f;
    luzes.push({ l, i: inten, faixa }); return l; }

  /* ================= cena 1: a fábrica de chocolate ================= */
  (function fabrica() {
    const z0 = 21.4, y0 = 0;
    /* parede listrada de azul e branco, ao fundo */
    const par = add(new T.PlaneGeometry(21, 8), new T.MeshStandardMaterial({ map: tex(256, 128, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#acc9d6' : '#f8e8ca'; x.fillRect(i * w / 16, 0, w / 16, h); } }, [3, 1]), roughness: .9 }), -11, 4, z0 + .9, dentroG, false);
    /* o relógio gigante */
    const rel = add(new T.CylinderGeometry(2.1, 2.1, .3, 24), M('#2a2016'), -2, 5.2, z0 + 1.2, dentroG); rel.rotation.x = Math.PI / 2;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(new T.CylinderGeometry(.15, .15, .1, 10), EMI('#f8e8ca', .7), -2 + Math.sin(a) * 1.6, 5.2 + Math.cos(a) * 1.6, z0 + 1, dentroG).rotation.x = Math.PI / 2; }
    const pont = new T.Group(); pont.position.set(-2, 5.2, z0 + .95); dentroG.add(pont);
    const p1 = add(new T.BoxGeometry(.14, 1.5, .1), M('#d8a848'), 0, .7, 0, pont), p2 = add(new T.BoxGeometry(.12, 1.05, .1), M('#f8e8ca'), 0, .5, .06, pont);
    anima.push(t => { p1.parent.rotation.z = -t * .5; p2.rotation.z = 0; });
    /* engrenagens */
    const eng = [];
    for (const [x, y, r, c] of [[2.6, 5.6, 1.5, '#ad633b'], [4.8, 4.4, 1.05, '#d8a848'], [-6.4, 5.4, 1.2, '#ad633b']]) {
      const g = new T.Group(); g.position.set(x, y, z0 + 1); dentroG.add(g);
      add(new T.CylinderGeometry(r, r, .35, 20), M(c, { metalness: .5, roughness: .4 }), 0, 0, 0, g).rotation.x = Math.PI / 2;
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; add(new T.BoxGeometry(.3, .4, .34), M(c, { metalness: .5, roughness: .4 }), Math.cos(a) * r, Math.sin(a) * r, 0, g).rotation.z = a; }
      eng.push({ g, v: (r > 1.2 ? .5 : -.9) }); }
    anima.push(t => eng.forEach(e => e.g.rotation.z = t * e.v));
    /* tanques de cobre e latão, com frisos e funis */
    for (const [x, r, h, c] of [[-8.5, 1.5, 3.4, '#ad633b'], [-4.6, 1.15, 2.6, '#d8a848'], [1.2, 1.7, 3.8, '#ad633b'], [5.6, 1.25, 2.9, '#c9873f'], [9.4, 1.4, 3.2, '#d8a848']]) {
      add(new T.CylinderGeometry(r, r, h, 18), M(c, { metalness: .65, roughness: .3 }), x, h / 2, z0 - 1.6, dentroG);
      for (let i = 1; i < 4; i++) add(new T.TorusGeometry(r + .04, .09, 8, 20), M('#f1d3a1', { metalness: .6, roughness: .35 }), x, h * i / 4, z0 - 1.6, dentroG).rotation.x = Math.PI / 2;
      add(new T.ConeGeometry(r * .8, .9, 14), M('#d4d5c8', { metalness: .7, roughness: .3 }), x, h + .35, z0 - 1.6, dentroG);
      add(new T.CylinderGeometry(.16, .16, 2.4), M('#8a8a84', { metalness: .6, roughness: .4 }), x + r + .4, h * .6, z0 - 1.6, dentroG); }
    /* tubos horizontais ligando tudo */
    for (const y of [3.9, 2.4]) add(new T.CylinderGeometry(.2, .2, 20), M('#9a9a92', { metalness: .6, roughness: .4 }), 0, y, z0 - .3, dentroG).rotation.z = Math.PI / 2;
    /* o tambor com as flores */
    const tam = add(new T.CylinderGeometry(2.2, 2.2, 2.6, 22), M('#553021', { roughness: .5 }), -11.5, 1.4, z0 - 2.2, dentroG); tam.rotation.z = Math.PI / 2;
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const fx = -11.5 + Math.sin(a) * 0, fy = 1.4 + Math.cos(a) * 2.26, fz = z0 - 2.2 + Math.sin(a) * 2.26;
      for (let k = 0; k < 5; k++) { const b = k / 5 * Math.PI * 2; add(new T.SphereGeometry(.17, 8, 6), M('#f8e8ca'), fx + Math.cos(b) * .22, fy + Math.sin(b) * .22, fz, dentroG); }
      add(new T.SphereGeometry(.13, 8, 6), EMI(['#ecaba6', '#d8a848', '#acc9d6'][i % 3], .8), fx, fy, fz + .06, dentroG); }
    anima.push(t => { tam.rotation.x = t * .35; });
    /* o coelho de orelhas compridas, bem na beira */
    const co = new T.Group(); co.position.set(-13.2, 0, 17.2); co.rotation.y = .5; dentroG.add(co);
    add(new T.SphereGeometry(1.25, 18, 14), M('#553021'), 0, 2.4, 0, co);
    add(new T.SphereGeometry(.55, 14, 10), M('#f8e8ca'), 0, 2.1, 1.05, co);
    add(new T.SphereGeometry(.2, 10, 8), M('#ecaba6'), 0, 2.26, 1.5, co);
    for (const s of [-1, 1]) for (const o of [0, 1]) add(new T.SphereGeometry(.17, 10, 8), new T.MeshBasicMaterial({ color: o ? '#fff' : '#241a14' }), s * .45, 2.72, 1.05 + o * .12, co).scale.set(1, 1, .5);
    add(new T.CylinderGeometry(1.1, 1.3, 2.4, 14), M('#553021'), 0, 1.1, 0, co);
    const orelhas = [];
    for (const s of [-1, 1]) { const o = new T.Group(); o.position.set(s * .5, 3.4, 0); co.add(o);
      add(new T.CapsuleGeometry(.34, 2.5, 6, 12), M('#553021'), 0, 1.5, 0, o); add(new T.CapsuleGeometry(.2, 2.2, 6, 12), M('#ecaba6'), 0, 1.5, .18, o); o.rotation.z = -s * .16; orelhas.push({ o, s }); }
    anima.push(t => orelhas.forEach(({ o, s }) => { o.rotation.z = -s * (.16 + Math.sin(t * 1.4 + s) * .1); o.rotation.x = Math.sin(t * 1.1 + s) * .08; }));
    /* operários */
    for (let i = 0; i < 4; i++) { const b = boneco(-7 + i * 4.6, z0 - 3.2, { cor: ['#2e7d32', '#1565c0', '#ef6c00', '#6a1b9a'][i], e: .9, ry: Math.PI, gorro: '#f8e8ca' }); i % 2 ? movAcena(b, 1, i) : movBate(b, i); }
    luzCena('#ffd9a0', 62, -4, 6.6, z0 - 1.2, 26, 0, 1);
    luzCena('#ffb46a', 30, -12, 3.4, 19.6, 16, 0, 1);
  })();

  /* ================= cena 2: a aldeia e a fazendinha ================= */
  (function aldeia() {
    const z0 = 11.4;
    const fundo = add(new T.PlaneGeometry(18, 7), new T.MeshBasicMaterial({ map: tex(256, 96, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9fc4e8'); g.addColorStop(.6, '#7fa7cf'); g.addColorStop(1, '#5d7fa6'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#50708f'; for (let i = 0; i < 6; i++) { const bx = i * 46 - 10; x.beginPath(); x.moveTo(bx, h); x.lineTo(bx + 30, h - 34 - (i % 3) * 12); x.lineTo(bx + 62, h); x.fill(); } }), toneMapped: false }), -5, 3.5, z0 + 1.6, dentroG, false);
    add(new T.PlaneGeometry(22, 5), M('#3f7a38'), -10, 0, z0 - 1.1, dentroG, false).rotation.x = -Math.PI / 2;
    /* duas casinhas de vigas */
    function casa(x, z, w, c) { const g = new T.Group(); g.position.set(x, 0, z); dentroG.add(g);
      add(new T.BoxGeometry(w, 2.8, 3.4), M(c), 0, 1.4, 0, g);
      for (const vx of [-w / 2 + .3, 0, w / 2 - .3]) add(new T.BoxGeometry(.22, 2.8, .22), M('#5a3a22'), vx, 1.4, 1.72, g);
      add(new T.BoxGeometry(w + .2, .2, 3.6), M('#5a3a22'), 0, 1.9, 1.72, g);
      const t1 = add(new T.BoxGeometry(w * .78, .22, 3.9), M('#8a4a30'), 0, 3.3, .85, g); t1.rotation.x = -.62;
      const t2 = add(new T.BoxGeometry(w * .78, .22, 3.9), M('#8a4a30'), 0, 3.3, -.85, g); t2.rotation.x = .62;
      add(new T.BoxGeometry(.8, 1, .1), EMI('#ffd98a', .7), -w / 4, 1.3, 1.76, g);
      add(new T.BoxGeometry(.8, 1.4, .12), M('#5a3a22'), w / 4, .7, 1.76, g); return g; }
    casa(-16, z0, 5.5, '#f8e8ca'); casa(-6.5, z0 + .6, 6.5, '#f1d3a1');
    /* cordeiros, ganso e vaca */
    function cordeiro(x, z, e = 1) { const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(e); dentroG.add(g);
      add(new T.SphereGeometry(.5, 12, 10), M('#f6f3ea'), 0, .72, 0, g).scale.set(1.3, 1, 1);
      add(new T.SphereGeometry(.26, 10, 8), M('#4a4a48'), .62, .9, 0, g);
      for (const [sx, sz] of [[-.3, -.26], [-.3, .26], [.3, -.26], [.3, .26]]) add(new T.CylinderGeometry(.08, .08, .45), M('#4a4a48'), sx, .22, sz, g);
      anima.push(t => { g.children[1].rotation.z = Math.sin(t * 1.3 + x) * .2; }); return g; }
    cordeiro(-13.4, z0 - 2.4); cordeiro(-11.3, z0 - 2.1, .85);
    const ganso = new T.Group(); ganso.position.set(-3.4, 0, z0 - 2.2); dentroG.add(ganso);
    add(new T.SphereGeometry(.42, 12, 10), M('#fbfbf6'), 0, .62, 0, ganso).scale.set(1.3, 1, 1);
    add(new T.CylinderGeometry(.13, .16, .8), M('#fbfbf6'), -.3, 1.1, 0, ganso);
    add(new T.SphereGeometry(.2, 10, 8), M('#fbfbf6'), -.34, 1.5, 0, ganso);
    add(new T.ConeGeometry(.1, .3, 8), M('#e8a33a'), -.52, 1.48, 0, ganso).rotation.z = Math.PI / 2;
    add(new T.BoxGeometry(.5, .12, .5), M('#c62828'), 0, .85, 0, ganso);
    anima.push(t => { ganso.rotation.y = Math.sin(t * .8) * .5; });
    const vaca = new T.Group(); vaca.position.set(-18.5, 0, z0 - 2.6); vaca.rotation.y = .6; dentroG.add(vaca);
    add(new T.BoxGeometry(2.2, 1.1, 1), M('#f6f3ea'), 0, 1.1, 0, vaca);
    for (const [bx, bz, br] of [[.5, .5, .32], [-.4, -.5, .26], [.2, -.5, .2]]) add(new T.SphereGeometry(br, 8, 6), M('#6a4a2a'), bx, 1.2, bz * .99, vaca).scale.set(1.4, 1, .2);
    add(new T.SphereGeometry(.45, 12, 10), M('#f6f3ea'), 1.3, 1.5, 0, vaca);
    for (const s of [-1, 1]) add(new T.ConeGeometry(.08, .3, 6), M('#e8dcc0'), 1.3, 1.9, s * .22, vaca);
    for (const [sx, sz] of [[-.7, -.35], [-.7, .35], [.7, -.35], [.7, .35]]) add(new T.CylinderGeometry(.13, .13, 1.1), M('#f6f3ea'), sx, .55, sz, vaca);
    /* a moça da saia amarela e a velhinha da maçã (personagens nossos) */
    const moca = boneco(-9.6, z0 - 2.4, { cor: '#1565c0', saia: '#f2c53d', e: 1.15, ry: Math.PI - .3, braco: '#f3cfa8' }); movAcena(moca, 1, .4);
    const velha = boneco(-20.2, z0 - 2.2, { cor: '#3a2a4a', capa: '#2a1f38', e: 1.1, ry: Math.PI + .5, braco: '#3a2a4a', item: { g: new T.SphereGeometry(.2, 10, 8), m: M('#c62828') } });
    anima.push(t => { velha.bD.rotation.x = -1.1 + Math.sin(t * 1.1) * .3; velha.g.rotation.y = Math.PI + .5 + Math.sin(t * .7) * .25; });
    luzCena('#ffe3b0', 56, -11, 5.6, z0 + .6, 22, 0, 1);
  })();

  /* ================= cena 3: a mina ================= */
  (function mina() {
    const z0 = 12.3, X0 = 7;
    add(new T.BoxGeometry(16, 6, 2.6), M('#7a3b2c', { roughness: 1, flatShading: true }), X0 + 2, 3, z0 - .3, dentroG);
    const tetoM = add(new T.BoxGeometry(16, 1.2, 4.4), M('#5e2c20', { roughness: 1, flatShading: true }), X0 + 2, 5.4, z0 - 2, dentroG); tetoM.rotation.z = .04;
    add(new T.PlaneGeometry(16, 4.2), M('#6a3328'), X0 + 2, .02, z0 - 2, dentroG, false).rotation.x = -Math.PI / 2;
    /* pedras soltas */
    for (let i = 0; i < 16; i++) { const r = .18 + (i % 4) * .12; add(new T.DodecahedronGeometry(r, 0), M(i % 2 ? '#8a4536' : '#6e3528'), X0 - 4 + (i * 1.37) % 16, r * .7, z0 - 4.2 + ((i * 2.9) % 3.4), dentroG); }
    /* trilhos em diagonal */
    const tr = new T.Group(); tr.position.set(X0 + 4, .05, z0 - 2.2); tr.rotation.y = -.42; dentroG.add(tr);
    for (const s of [-.55, .55]) add(new T.BoxGeometry(17, .12, .18), M('#8a7a6a', { metalness: .5, roughness: .5 }), 0, .14, s, tr);
    for (let i = -8; i <= 8; i++) add(new T.BoxGeometry(.3, .12, 1.5), M('#4a3526'), i, .05, 0, tr);
    /* vagonetes */
    function vagonete(x) { const v = new T.Group(); v.position.set(x, .3, 0); tr.add(v);
      add(new T.BoxGeometry(1.5, .9, 1.2), M('#5a4a3a', { metalness: .4, roughness: .6 }), 0, .45, 0, v);
      add(new T.BoxGeometry(1.3, .3, 1), M('#8a6a3a'), 0, .95, 0, v);
      for (const [sx, sz] of [[-.5, -.6], [.5, -.6], [-.5, .6], [.5, .6]]) add(new T.CylinderGeometry(.22, .22, .12, 12), M('#c8bba8'), sx, .1, sz, v).rotation.x = Math.PI / 2;
      return v; }
    vagonete(-3); vagonete(3.2);
    /* mineiros em alturas diferentes */
    const mi = [[X0 - 2.4, z0 - 3.4, 0], [X0 + 1.4, z0 - 1.2, 1.6], [X0 + 6.5, z0 - 3.2, 0], [X0 + 9.5, z0 - 1.5, 2.6], [X0 + 3.6, z0 - 3.8, 0]];
    mi.forEach(([x, z, y], i) => { const b = boneco(x, z, { y, cor: ['#2e7d32', '#1565c0', '#d8a848', '#2e7d32', '#1565c0'][i], gorro: i % 2 ? '#c62828' : '#1a4a8a', barba: 1, e: .95, ry: Math.PI - .4 + i,
      item: i % 2 ? { g: new T.BoxGeometry(.1, 1.1, .1), m: M('#6a4a2a') } : null });
      i % 2 ? movBate(b, i * .8) : movAcena(b, .9, i); });
    /* saliências e aberturas escuras na parede */
    for (const [x, y] of [[X0 - 1, 3.4], [X0 + 7.5, 4]]) { add(new T.CircleGeometry(1.1, 16), new T.MeshBasicMaterial({ color: '#160b07' }), x, y, z0 - .34, dentroG); add(new T.TorusGeometry(1.15, .16, 8, 18), M('#8a4536'), x, y, z0 - .3, dentroG); }
    for (let i = 0; i < 7; i++) halo('#ffc24a', 1.5, X0 - 3 + i * 2.4, 2.2 + (i % 3) * 1.1, z0 - .6, dentroG, .55);
    luzCena('#ffa64a', 50, X0 + 2, 5, z0 + .6, 20, 0, 1);
  })();

  /* ================= cena 4: a floresta que tinha olhos ================= */
  (function floresta() {
    const z0 = 2.6;
    /* céu noturno com estrelas e a lua crescente */
    const ceu = add(new T.PlaneGeometry(34, 8.4), new T.MeshBasicMaterial({ map: tex(512, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b1440'); g.addColorStop(1, '#1b2a5e'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { const r = (i % 3) * .4 + .7; x.globalAlpha = .4 + (i % 5) * .12; x.beginPath(); x.arc((i * 73) % w, (i * 37) % h, r, 0, 7); x.fill(); } x.globalAlpha = 1; }), toneMapped: false }), -3, 4.2, z0 + 1.9, dentroG, false);
    const lua = new T.Group(); lua.position.set(-14, 5.6, z0 + 1.5); dentroG.add(lua);
    add(new T.CircleGeometry(1.5, 28), new T.MeshBasicMaterial({ color: '#fff6d8' }), 0, 0, 0, lua);
    add(new T.CircleGeometry(1.25, 28), new T.MeshBasicMaterial({ color: '#0e1748' }), .62, .2, .02, lua);
    halo('#fff2c0', 6, -14, 5.6, z0 + 1.4, dentroG, .5);
    /* os dois sapos no balanço */
    const bal = new T.Group(); bal.position.set(-11.4, 5.4, z0 - .6); dentroG.add(bal);
    for (const s of [-1, 1]) add(new T.CylinderGeometry(.03, .03, 3), M('#2a2a22'), s * .85, -1.5, 0, bal);
    add(new T.BoxGeometry(2.3, .16, .6), M('#8a5a2a'), 0, -3, 0, bal);
    for (const s of [-1, 1]) { const sp = new T.Group(); sp.position.set(s * .62, -2.72, 0); bal.add(sp);
      add(new T.SphereGeometry(.46, 14, 10), M('#4caf50'), 0, 0, 0, sp).scale.set(1, .85, .9);
      for (const o of [-1, 1]) { add(new T.SphereGeometry(.17, 10, 8), M('#8bc34a'), o * .22, .38, 0, sp); add(new T.SphereGeometry(.1, 8, 6), EMI('#fff6c0', 1.2), o * .22, .4, .12, sp); }
      add(new T.TorusGeometry(.22, .04, 6, 14, Math.PI), M('#2e6b32'), 0, .02, .44, sp).rotation.set(Math.PI, 0, Math.PI);
      for (const o of [-1, 1]) add(new T.CapsuleGeometry(.08, .3, 4, 8), M('#4caf50'), o * .3, -.42, .12, sp).rotation.x = .9; }
    anima.push(t => { bal.rotation.x = Math.sin(t * 1.1) * .22; });
    /* casinhas cor-de-rosa lá embaixo */
    for (let i = 0; i < 4; i++) { add(new T.BoxGeometry(1.2, 1, 1), M('#e79ab4'), -17 + i * 2, .5, z0 + 1, dentroG); add(new T.ConeGeometry(.95, .7, 4), M('#b0617f'), -17 + i * 2, 1.35, z0 + 1, dentroG).rotation.y = .78; add(new T.BoxGeometry(.3, .3, .06), EMI('#ffe9a0', .9), -17 + i * 2, .6, z0 + 1.52, dentroG); }
    /* o moinho */
    const mo = new T.Group(); mo.position.set(-5.5, 0, z0 + .4); dentroG.add(mo);
    add(new T.BoxGeometry(3.6, 1.2, 3), M('#7a7066', { roughness: 1 }), 0, .6, 0, mo);
    add(new T.BoxGeometry(3.4, 2.6, 2.8), M('#f1e4cc'), 0, 2.5, 0, mo);
    for (const vx of [-1.3, 0, 1.3]) add(new T.BoxGeometry(.2, 2.6, .2), M('#5a3a22'), vx, 2.5, 1.42, mo);
    const tA = add(new T.BoxGeometry(2.6, .2, 3.2), M('#b85a3a'), 0, 4.4, .8, mo); tA.rotation.x = -.7;
    const tB = add(new T.BoxGeometry(2.6, .2, 3.2), M('#b85a3a'), 0, 4.4, -.8, mo); tB.rotation.x = .7;
    add(new T.BoxGeometry(.7, .8, .1), EMI('#ffd98a', 1), 0, 4.2, 1.1, mo);
    const roda = new T.Group(); roda.position.set(2.1, 1.9, 1.2); mo.add(roda);
    add(new T.TorusGeometry(1.5, .1, 8, 24), M('#6a4a2a'), 0, 0, 0, roda);
    add(new T.TorusGeometry(1.5, .1, 8, 24), M('#6a4a2a'), 0, 0, .5, roda);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; add(new T.BoxGeometry(.5, .1, .6), M('#8a6a3a'), Math.cos(a) * 1.4, Math.sin(a) * 1.4, .25, roda).rotation.z = a; }
    anima.push(t => { roda.rotation.z = -t * .7; });
    /* as árvores com rosto */
    const olhosT = [];
    function arvore(x, z, h, cor, esp) { const g = new T.Group(); g.position.set(x, 0, z); dentroG.add(g);
      const tro = add(new T.CylinderGeometry(.85, 1.15, h, 12), M(cor, { roughness: 1 }), 0, h / 2, 0, g);
      /* espirais coloridas no corpo */
      for (let i = 0; i < 5; i++) { const y = .9 + i * (h - 2) / 5; const tt = add(new T.TorusGeometry(.95 + Math.sin(i) * .08, .09, 6, 18), M(esp[i % esp.length]), 0, y, 0, g); tt.rotation.x = Math.PI / 2 + .12; }
      for (const s of [-1, 1]) { const o = add(new T.SphereGeometry(.3, 12, 10), EMI('#fffbe0', 1.5), s * .36, h - .9, .78, g); add(new T.SphereGeometry(.13, 8, 6), new T.MeshBasicMaterial({ color: '#14100a' }), s * .36, h - .9, 1.02, g); olhosT.push(o); }
      add(new T.SphereGeometry(.26, 10, 8), M(cor), 0, h - 1.5, .92, g).scale.set(1.5, .8, 1);
      /* boca enorme com dentes */
      const bo = add(new T.SphereGeometry(.62, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new T.MeshStandardMaterial({ color: '#2a1410', roughness: 1 }), 0, h - 2.2, .82, g); bo.scale.set(1.25, .9, .7);
      for (let i = 0; i < 5; i++) add(new T.BoxGeometry(.19, .26, .12), M('#fdf6e0'), -.5 + i * .25, h - 2.26, 1.12, g);
      /* folhagem caindo sobre a testa */
      for (let i = 0; i < 7; i++) { const a = (i / 7 - .5) * 2.1; add(new T.SphereGeometry(.55, 8, 6), M('#1f4d2c'), Math.sin(a) * 1.1, h - .1 + Math.cos(a) * .25, .5 + Math.cos(a) * .4, g).scale.set(1.3, .6, 1); }
      return g; }
    arvore(-19, z0 - 1.2, 5.4, '#6b4a2e', ['#c0392b', '#f2c53d']);
    arvore(1.5, z0 - .2, 6.2, '#5e4028', ['#2e86ab', '#f2c53d']);
    arvore(8.5, z0 - 1.4, 5, '#70502f', ['#8e44ad', '#e67e22']);
    arvore(14.5, z0 + .2, 5.8, '#5e4028', ['#27ae60', '#f2c53d']);
    anima.push(t => { const b = 1.1 + Math.sin(t * 2.4) * .6; olhosT.forEach((o, i) => { o.material.emissiveIntensity = b + Math.sin(t * 3 + i) * .3; }); });
    /* o tigre, o leão e a ave branca */
    function bicho(x, z, cor, juba, listras) { const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = -.5; dentroG.add(g);
      add(new T.BoxGeometry(2.2, 1, 1), M(cor), 0, 1.05, 0, g);
      if (listras) for (let i = 0; i < 5; i++) add(new T.BoxGeometry(.14, 1.02, 1.02), M('#2a1a12'), -.8 + i * .4, 1.05, 0, g);
      add(new T.SphereGeometry(.52, 14, 10), M(cor), 1.2, 1.5, 0, g);
      if (juba) add(new T.SphereGeometry(.85, 14, 10), M('#b06a22'), 1.1, 1.5, 0, g).scale.set(.7, 1, 1);
      for (const s of [-1, 1]) add(new T.SphereGeometry(.09, 8, 6), new T.MeshBasicMaterial({ color: '#1a1008' }), 1.5, 1.6, s * .2, g);
      for (const [sx, sz] of [[-.7, -.33], [-.7, .33], [.7, -.33], [.7, .33]]) add(new T.CylinderGeometry(.16, .16, 1), M(cor), sx, .5, sz, g);
      anima.push(t => { g.children[2].rotation.y = Math.sin(t * .9 + x) * .35; }); return g; }
    bicho(-15.5, z0 - 2, '#e08a2e', 0, 1); bicho(5.5, z0 - 2.2, '#d9a441', 1, 0);
    const ave = new T.Group(); ave.position.set(-9.5, 1.2, z0 - 2); dentroG.add(ave);
    add(new T.SphereGeometry(.55, 12, 10), M('#fbfbf6'), 0, 0, 0, ave).scale.set(1.3, 1, 1);
    add(new T.SphereGeometry(.26, 10, 8), M('#fbfbf6'), .6, .4, 0, ave);
    add(new T.ConeGeometry(.12, .4, 8), M('#e8b33a'), .95, .38, 0, ave).rotation.z = -Math.PI / 2;
    const asas = [];
    for (const s of [-1, 1]) { const a = add(new T.BoxGeometry(1.1, .08, .7), M('#fbfbf6'), 0, .1, s * .5, ave); asas.push({ a, s }); }
    anima.push(t => asas.forEach(({ a, s }) => { a.rotation.x = s * (.3 + Math.sin(t * 2.6) * .5); }));
    luzCena('#7a86d8', 40, -8, 5.4, z0 + 1, 22, 0, 1);
    luzCena('#ffb060', 24, 8, 3, z0 + .8, 16, 0, 1);
  })();

  /* ================= cena 5: o túnel giratório ================= */
  const tunel = (function () {
    const g = new T.Group(); dentroG.add(g);
    const p0 = pos(U.tunel + .004), p1 = pos(U.tunel + .048);
    g.position.set((p0.x + p1.x) / 2, AGUA + .1, (p0.z + p1.z) / 2);
    g.rotation.y = Math.atan2(p1.x - p0.x, p1.z - p0.z) + Math.PI / 2;
    const cil = add(new T.CylinderGeometry(3.3, 3.3, 11, 28, 1, true), new T.MeshStandardMaterial({ side: T.BackSide, roughness: .7,
      map: tex(256, 256, (x, w, h) => { for (let i = 0; i < 10; i++) { x.fillStyle = ['#5a2a7a', '#f2c53d', '#2e86ab', '#e8554f'][i % 4]; x.save(); x.translate(w / 2, h / 2); x.rotate(.6); x.fillRect(-w, -h + i * h / 5, w * 2, h / 10); x.restore(); } }, [1, 3]) }), 0, 0, 0, g, false);
    cil.rotation.z = Math.PI / 2;
    anima.push(t => { cil.rotation.y = t * 1.5; });
    luzCena('#c48aff', 25, g.position.x, 2.4, g.position.z, 10, 0, 1);
    return g;
  })();

  /* ================= cena 6: o parque dentro do parque e a bandinha ================= */
  (function parque() {
    const z0 = -10;
    /* fachadas geométricas na margem de lá */
    const fach = add(new T.PlaneGeometry(26, 7), new T.MeshBasicMaterial({ map: tex(512, 160, (x, w, h) => { x.fillStyle = '#1a2340'; x.fillRect(0, 0, w, h);
      const cs = ['#e8344e', '#f2c53d', '#2e86ab', '#f1f0e6'];
      for (let i = 0; i < 9; i++) { const bx = i * 58 + 6; x.fillStyle = cs[i % 4]; x.fillRect(bx, 40 + (i % 3) * 18, 46, h); x.fillStyle = cs[(i + 2) % 4]; x.beginPath(); x.arc(bx + 23, 70 + (i % 3) * 18, 15, 0, 7); x.fill();
        x.fillStyle = cs[(i + 1) % 4]; x.beginPath(); x.moveTo(bx + 23, 10 + (i % 3) * 18); x.lineTo(bx + 46, 40 + (i % 3) * 18); x.lineTo(bx, 40 + (i % 3) * 18); x.fill(); } }), toneMapped: false }), -4, 3.8, z0 + 4.3, dentroG, false);
    /* carrossel */
    const car = new T.Group(); car.position.set(-13.5, 0, z0 + 2.2); dentroG.add(car);
    add(new T.CylinderGeometry(2.6, 2.6, .3, 20), M('#f1d3a1'), 0, .2, 0, car);
    const topo = add(new T.ConeGeometry(2.9, 1.5, 20), M('#e8344e'), 0, 3.3, 0, car);
    add(new T.CylinderGeometry(.22, .22, 3, 10), M('#d8a848', { metalness: .6, roughness: .3 }), 0, 1.8, 0, car);
    const gira = new T.Group(); gira.position.y = 0; car.add(gira);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, x = Math.cos(a) * 1.9, z = Math.sin(a) * 1.9;
      add(new T.CylinderGeometry(.06, .06, 2.4), M('#d8a848', { metalness: .7, roughness: .2 }), x, 1.6, z, gira);
      const cv = add(new T.BoxGeometry(.8, .6, .35), M(['#f1f0e6', '#8dc2d3'][i % 2]), x, 1, z, gira);
      add(new T.SphereGeometry(.26, 10, 8), M(['#f1f0e6', '#8dc2d3'][i % 2]), x + .3, 1.35, z, gira);
      halo('#ffd98a', .8, x, 2.75, z, gira, .8); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; add(new T.SphereGeometry(.1, 8, 6), EMI('#ffd98a', 2.2), Math.cos(a) * 2.75, 2.62, Math.sin(a) * 2.75, car); }
    anima.push(t => { gira.rotation.y = t * .6; });
    /* a roda-gigante pequena, de raios cor-de-rosa */
    const rg = new T.Group(); rg.position.set(-19, 3.4, z0 + 2.4); dentroG.add(rg);
    const aro = new T.Group(); rg.add(aro);
    for (const r of [3, 2.9]) add(new T.TorusGeometry(r, .09, 8, 30), EMI('#ff7fb0', 1.4), 0, 0, r === 3 ? .35 : -.35, aro);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(new T.BoxGeometry(.07, 3, .07), EMI('#ff9ec4', 1.1), Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0, aro).rotation.z = a + Math.PI / 2;
      add(new T.BoxGeometry(.45, .4, .5), M(['#f2c53d', '#2e86ab', '#f1f0e6'][i % 3]), Math.cos(a) * 3, Math.sin(a) * 3 - .3, 0, aro); }
    for (const s of [-1, 1]) add(new T.CylinderGeometry(.1, .14, 7), M('#5a4a3a'), s * 1.6, -3.4, 0, rg).rotation.z = -s * .4;
    anima.push(t => { aro.rotation.z = t * .35; });
    /* xícaras e tenda listrada */
    for (let i = 0; i < 3; i++) { const x = -8 + i * 2.2, z = z0 + 2.2 + (i % 2) * .7;
      add(new T.CylinderGeometry(.85, .62, .95, 16), M(['#8e44ad', '#e8554f', '#2e86ab'][i]), x, .5, z, dentroG);
      add(new T.TorusGeometry(.26, .07, 6, 14), M('#f1f0e6'), x + .9, .6, z, dentroG);
      add(new T.CylinderGeometry(.88, .88, .08, 16), M('#f1f0e6'), x, 1, z, dentroG); }
    const tenda = add(new T.ConeGeometry(2.6, 2.4, 14), new T.MeshStandardMaterial({ map: tex(128, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#e8344e' : '#f1f0e6'; x.fillRect(i * w / 8, 0, w / 8, h); } }, [2, 1]), roughness: .85 }), -3.5, 2.6, z0 + 3.1, dentroG);
    add(new T.CylinderGeometry(2.4, 2.4, 1.6, 14, 1, true), M('#f1f0e6', { side: T.DoubleSide }), -3.5, .8, z0 + 3.1, dentroG);
    /* bandeirolas */
    for (let i = 0; i < 22; i++) { const x = -20 + i * 1.3, y = 5.6 - Math.sin(i / 21 * Math.PI) * 1.1;
      add(new T.ConeGeometry(.2, .42, 3), M(['#e8344e', '#f2c53d', '#2e86ab', '#f1f0e6'][i % 4]), x, y, z0 + 3.9, dentroG).rotation.x = Math.PI; }
    /* o palhaço de cartola */
    const pal = boneco(-16.2, z0 + 1.4, { cor: '#f2c53d', pele: '#f6f1ea', chapeu: '#1a1a1a', e: 1.3, ry: .3, braco: '#f2c53d' });
    add(new T.SphereGeometry(.12, 8, 6), M('#e8344e'), 0, 1.02, .24, pal.g);
    anima.push(t => { pal.bE.rotation.z = 1.9 + Math.sin(t * 2.2) * .5; pal.bD.rotation.z = -1.9 - Math.sin(t * 2.2 + 1) * .5; pal.g.position.y = Math.abs(Math.sin(t * 2.2)) * .12; });
    /* a bandinha, em degraus */
    const pal2 = new T.Group(); pal2.position.set(7, 0, z0 + 3.6); pal2.rotation.y = -.25; dentroG.add(pal2);
    for (let d = 0; d < 3; d++) { add(new T.BoxGeometry(9, .5 + d * .5, 1.5), M('#d4d5c8', { metalness: .5, roughness: .35 }), 0, (.5 + d * .5) / 2, -d * .95, pal2);
      for (let i = 0; i < 3; i++) { const b = boneco(-2.8 + i * 2.8, -d * .95, { y: .5 + d * .5, cor: '#a03229', quepe: '#1a3d68', e: .95, ry: Math.PI, braco: '#1a3d68' });
        pal2.add(b.g); b.g.position.set(-2.8 + i * 2.8, .5 + d * .5, -d * .95);
        const fase = d + i * .7; anima.push(t => { b.bE.rotation.x = -1.3 + Math.sin(t * 4 + fase) * .4; b.bD.rotation.x = -1.3 - Math.sin(t * 4 + fase) * .4; b.g.rotation.y = Math.PI + Math.sin(t * 2 + fase) * .12; });
        /* instrumento dourado */
        add(new T.CylinderGeometry(.12, .22, .5, 10), M('#d8a848', { metalness: .8, roughness: .2 }), -2.8 + i * 2.8, 1.1 + .5 + d * .5, -d * .95 + .45, pal2).rotation.x = 1.2; } }
    /* piso de losangos e as bolas penduradas */
    add(new T.PlaneGeometry(10, 6), new T.MeshStandardMaterial({ map: tex(128, 128, (x, w, h) => { x.fillStyle = '#1a3d68'; x.fillRect(0, 0, w, h); x.fillStyle = '#d4d5c8'; x.save(); x.translate(w / 2, h / 2); x.rotate(.785); x.fillRect(-w / 3, -h / 3, w / 1.5, h / 1.5); x.restore(); }, [4, 3]), roughness: .6 }), 7, .02, z0 + 2.4, dentroG, false).rotation.x = -Math.PI / 2;
    for (let i = 0; i < 18; i++) { const x = 1 + (i * 1.37) % 12, z = z0 + 1.6 + ((i * 2.3) % 2.6), y = 6.4 - (i % 5) * .55;
      add(new T.CylinderGeometry(.015, .015, 1.4), M('#2a2a2a'), x, y + .8, z, dentroG);
      add(new T.SphereGeometry(.22, 10, 8), EMI(['#f1f0e6', '#8dc2d3', '#d8a848'][i % 3], .9), x, y, z, dentroG); }
    luzCena('#ffd27a', 46, -6, 6.2, z0 + 3.4, 26, 0, 1);
    luzCena('#ff8fb8', 30, -19, 3.6, z0 + 3, 14, 0, 1);
  })();

  /* ================= cena 7: a despedida e a boca gigante ================= */
  (function despedida() {
    const z0 = -15.1;
    /* vitrines com bonecos acenando */
    for (let i = 0; i < 4; i++) { const x = -14 + i * 4.4;
      add(new T.BoxGeometry(3.8, 3.4, 1.6), M('#2a2236'), x, 1.7, z0 + .4, dentroG);
      add(new T.BoxGeometry(3.4, 3, .1), EMI(['#f8e8ca', '#d8e8f0', '#f6d8e2', '#e6f0d8'][i], .5), x, 1.8, z0 - .46, dentroG);
      const b = boneco(x - .6, z0 - .9, { cor: ['#2e7d32', '#1565c0', '#c62828', '#6a1b9a'][i], gorro: i % 2 ? '#f1f0e6' : null, e: 1.05, ry: Math.PI }); movAcena(b, 1, i * .9);
      if (i === 0) { /* o bolo de andares e os cozinheiros */
        for (let k = 0; k < 3; k++) add(new T.CylinderGeometry(.9 - k * .25, .9 - k * .25, .5, 16), M(k % 2 ? '#f8e8ca' : '#ecaba6'), x + 1.2, .3 + k * .5, z0 - 1, dentroG);
        add(new T.SphereGeometry(.14, 8, 6), M('#c62828'), x + 1.2, 1.9, z0 - 1, dentroG);
        const co = boneco(x + 2.4, z0 - 1.1, { cor: '#f1f0e6', e: 1, ry: Math.PI - .4 }); add(new T.CylinderGeometry(.26, .24, .5, 12), M('#fbfbf6'), 0, 1.3, 0, co.g); movAcena(co, 1.2, 2); }
      if (i === 2) { /* o boneco de neve */
        const n = new T.Group(); n.position.set(x + 1.4, 0, z0 - 1.1); dentroG.add(n);
        add(new T.SphereGeometry(.7, 14, 10), M('#fbfbf6'), 0, .7, 0, n); add(new T.SphereGeometry(.5, 14, 10), M('#fbfbf6'), 0, 1.6, 0, n); add(new T.SphereGeometry(.36, 14, 10), M('#fbfbf6'), 0, 2.25, 0, n);
        add(new T.ConeGeometry(.09, .38, 8), M('#ef6c00'), 0, 2.26, .36, n).rotation.x = Math.PI / 2;
        for (const s of [-1, 1]) add(new T.SphereGeometry(.05, 8, 6), new T.MeshBasicMaterial({ color: '#241a14' }), s * .12, 2.36, .3, n);
        for (let k = 0; k < 3; k++) add(new T.SphereGeometry(.08, 8, 6), M(['#e8344e', '#2e86ab', '#f2c53d'][k]), 0, 1.45 + k * .3, .46, n);
        add(new T.CylinderGeometry(.4, .4, .06, 14), M('#1a1a1a'), 0, 2.56, 0, n); add(new T.CylinderGeometry(.26, .26, .34, 14), M('#1a1a1a'), 0, 2.74, 0, n); } }
    luzCena('#ffe0a8', 54, -2, 4.6, z0 - 1.8, 24, 0, 1);
    /* o arco com a faixa "VOLTE LOGO" */
    const arco = new T.Group(); arco.position.set(4.5, 0, z0 - .4); dentroG.add(arco);
    for (const s of [-1, 1]) add(new T.BoxGeometry(.5, 5, .5), M('#1a1410'), s * 4, 2.5, 0, arco);
    add(new T.BoxGeometry(9, .6, .5), M('#1a1410'), 0, 5, 0, arco);
    add(new T.PlaneGeometry(7.6, 1.5), new T.MeshBasicMaterial({ map: tex(512, 112, (x, w, h) => { x.fillStyle = '#fff6e0'; x.fillRect(0, 0, w, h); x.fillStyle = '#c62828'; x.font = '900 70px Nunito,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('VOLTE LOGO!', w / 2, h / 2 + 4); }), transparent: true }), 0, 4.1, -.32, arco);
    /* a boca gigante, na saída */
    const pb = pos(U.boca + .018), pf = pos(U.boca + .05);
    const boca = new T.Group(); boca.position.set(pb.x, 0, pb.z); boca.rotation.y = Math.atan2(pf.x - pb.x, pf.z - pb.z); G.add(boca);
    const gengiva = M('#6b2350', { roughness: .75 });
    const arc = add(new T.TorusGeometry(3.1, 1.15, 12, 26, Math.PI), gengiva, 0, 1.1, 0, boca); arc.rotation.y = Math.PI / 2;
    add(new T.BoxGeometry(.9, 1.3, 8.6), gengiva, -3.1, 1, 0, boca); add(new T.BoxGeometry(.9, 1.3, 8.6), gengiva, 3.1, 1, 0, boca);
    add(new T.CircleGeometry(2.6, 24), new T.MeshBasicMaterial({ color: '#09060c' }), 0, 1.5, 0, boca).rotation.y = Math.PI / 2;
    for (let i = 0; i < 4; i++) { const x = -1.7 + i * 1.13; const d = add(new T.ConeGeometry(.52, 1.5, 4), M('#fdf6e0'), x, 3.1, 0, boca); d.rotation.x = Math.PI; d.rotation.y = .78; }
    for (const s of [-1, 1]) { const p = add(new T.ConeGeometry(.52, 3, 10), M('#fdf6e0'), s * 2.55, 2.4, 0, boca); p.rotation.x = Math.PI; }
    luzCena('#ff8fd0', 26, pb.x, 3.4, pb.z, 11, 0, 1);
    /* lá fora: a bacia com os chafarizes */
    const ps = pos(.83);
    for (let i = 0; i < 10; i++) { const u2 = .808 + i * .004, p2 = pos(u2), tg = frente(u2), nx = -tg.z, nz = tg.x;
      for (const s of [-1, 1]) { const j = add(new T.ConeGeometry(.1, 2.4 + (i % 3) * .7, 7, 1, true), new T.MeshBasicMaterial({ color: '#dff2ff', transparent: true, opacity: .5 }), p2.x + nx * s * 3.2, AGUA + 1.2, p2.z + nz * s * 3.2, G, false);
        j.rotation.z = -s * .4 * Math.sign(nx || 1); anima.push(t => { j.scale.y = 1 + Math.sin(t * 3 + i) * .18; }); } }
  })();

  /* ================= o barco-tronco ================= */
  const barco = new T.Group(); G.add(barco);
  (function montaBarco() {
    const casco = M('#7a4a28', { roughness: .85 });
    const veios = new T.MeshStandardMaterial({ roughness: .8, map: tex(128, 128, (x, w, h) => { x.fillStyle = '#b07a44'; x.fillRect(0, 0, w, h);
      for (let i = 6; i > 0; i--) { x.strokeStyle = i % 2 ? '#8a5a30' : '#c89a5e'; x.lineWidth = 5; x.beginPath(); x.ellipse(w / 2, h / 2, i * 9, i * 7, .3, 0, 7); x.stroke(); }
      x.strokeStyle = '#6a4324'; x.lineWidth = 3; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(w / 2, h / 2); const a = i / 7 * 6.28; x.lineTo(w / 2 + Math.cos(a) * 60, h / 2 + Math.sin(a) * 60); x.stroke(); } }) });
    const corpo = add(new T.BoxGeometry(1.5, .95, 4.2), casco, 0, AGUA + .3, 0, barco);
    add(new T.BoxGeometry(1.26, .5, 3.9), M('#3c2415'), 0, AGUA + .62, 0, barco);
    for (const s of [-1, 1]) add(new T.BoxGeometry(.14, .7, 4.2), M('#5f3a20'), s * .76, AGUA + .5, 0, barco);
    const proa = add(new T.CircleGeometry(.74, 18), veios, 0, AGUA + .35, 2.12, barco); proa.scale.set(1, 1.12, 1);
    const popa = add(new T.CircleGeometry(.74, 18), veios, 0, AGUA + .35, -2.12, barco); popa.rotation.y = Math.PI; popa.scale.set(1, 1.12, 1);
    add(new T.BoxGeometry(1.56, .18, 4.26), M('#3a2516'), 0, AGUA - .05, 0, barco);
    /* a barra de apoio */
    const barra = add(new T.TorusGeometry(.62, .05, 8, 18, Math.PI), M('#c8c2b2', { metalness: .8, roughness: .25 }), 0, AGUA + .75, .55, barco); barra.rotation.y = Math.PI / 2; barra.rotation.z = Math.PI / 2;
    /* cinco lugares em fila */
    for (let i = 0; i < 5; i++) add(new T.BoxGeometry(1.2, .12, .5), M('#4a2e1a'), 0, AGUA + .58, 1.5 - i * .8, barco);
  })();

  /* ================= o canal livre ================= */
  /* nada de cenário em cima do caminho do barco: o que encosta no canal é empurrado para o lado,
     para a criança ver as cenas passando ao lado e nunca atravessar bonecos ou paredes */
  (function desobstrui() { const amostras = []; for (let i = 0; i <= 500; i++) { const u = i / 500; amostras.push([curva.getPointAt(u), curva.getTangentAt(u)]); }
    const LIVRE = 1.55, bb = new T.Box3(), c = new T.Vector3();
    const invade = () => { for (const [p] of amostras) { const dx = Math.max(bb.min.x - p.x, 0, p.x - bb.max.x), dz = Math.max(bb.min.z - p.z, 0, p.z - bb.max.z); if (Math.hypot(dx, dz) < LIVRE) return p; } return null; };
    const perto = p => { let m = null, md = 1e9; for (const a of amostras) { const d = (a[0].x - p.x) ** 2 + (a[0].z - p.z) ** 2; if (d < md) { md = d; m = a; } } return m; };
    dentroG.updateMatrixWorld(true); const inv = new T.Matrix4().copy(dentroG.matrixWorld).invert();
    for (const o of [...dentroG.children]) { if (o.isLight || o.isInstancedMesh || o === canal || o === pisoR || o === teto) continue;
      bb.setFromObject(o).applyMatrix4(inv); if (bb.isEmpty()) continue; const sz = bb.getSize(c);
      if (sz.x > 12 || sz.z > 12) continue;            /* paredes e divisórias ficam onde estão */
      if (bb.max.y < AGUA + .35 || bb.min.y > AGUA + 2.9) continue;   /* o que está no alto ou debaixo d'água não atrapalha */
      for (let it = 0; it < 14; it++) { const hit = invade(); if (!hit) break; const [p, tg] = perto(hit); bb.getCenter(c);
        let nx = -tg.z, nz = tg.x; if ((c.x - p.x) * nx + (c.z - p.z) * nz < 0) { nx = -nx; nz = -nz; }
        o.position.x += nx * .45; o.position.z += nz * .45; o.updateMatrixWorld(true); bb.setFromObject(o).applyMatrix4(inv); } } })();

  /* ================= o passeio ================= */
  let passeio = null, fogBase = null, hemiBase = null, musica = null;
  const EXPO0 = R.toneMappingExposure;
  const _p = new T.Vector3(), _q = new T.Vector3(), _o = new T.Vector3();

  function tocaMusica() {
    if (!somOn()) return;
    try { if (!musica) { musica = new Audio('montanha-encantada.mp3'); musica.loop = true; musica.preload = 'auto'; }
      musica.volume = 0; musica.currentTime = 0; const pr = musica.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {}
  }
  function paraMusica() { if (musica) { try { musica.pause(); } catch (e) {} } }

  function embarca() {
    if (passeio) return;
    passeio = { u: 0, t0: performance.now(), vista: 'dentro', fim: 0 };
    tapados.length = 0; for (const o of cena.children) { if (o === G || o.isLight || o.isCamera || o === cam) continue; if (o.visible) tapados.push(o); }
    dentroG.visible = true;
    fogBase = fogBase ?? cena.fog.density; hemiBase = hemiBase ?? (P.hemi ? P.hemi.intensity : null);
    raiz.classList.add('nt-andando');
    hudMostra(); flash(1, 240); setTimeout(() => flash(0, 500), 260);
    tone(523, .18, 'sine', .05); setTimeout(() => tone(784, .3, 'sine', .05), 180);
    tocaMusica();
    conta('🚣 O barquinho entra na montanha...', 4);
  }
  function hudMostra() { mostraHud(`<button data-m="vista">📷 ${({ dentro: 'Dentro do barco', fora: 'De fora' })[passeio.vista]}</button><span class="nt-vinfo">🏔️</span><button class="v" data-m="sair">Descer</button>`); }
  function termina() {
    flash(1, 260);
    setTimeout(() => {
      passeio = null; dentroG.visible = false; foraG.visible = true; for (const o of tapados) o.visible = true; raiz.classList.remove('nt-andando'); mostraHud(''); legEl.classList.remove('on');
      paraMusica(); luzes.forEach(z => z.l.intensity = 0); POOL.forEach(l => { l.intensity = 0; });
      if (fogBase != null) cena.fog.density = fogBase;
      if (hemiBase != null && P.hemi) P.hemi.intensity = hemiBase;
      R.toneMappingExposure = EXPO0; cam.fov = 62; cam.near = .1; cam.up.set(0, 1, 0); cam.updateProjectionMatrix();
      euB.g.visible = !camO.prim;
      eu.x = MX + EMB.x * S; eu.z = MZ + EMB.z * S + 2.2; eu.y = 0; eu.yaw = 0; euG.scale.setScalar(1);
      camO.yaw = eu.yaw; flash(0, 420);
      legenda('🎉 Que passeio! Quer entrar de novo?'); setTimeout(() => legenda(''), 2800);
    }, 300);
  }

  /* desenha o quadro do passeio; devolve true quando está passeando */
  function quadroPasseio(dt, t) {
    if (!passeio) return false;
    const pe = passeio;
    pe.u += (VEL * dt) / LEN;
    if (pe.u >= .995) { termina(); return true; }
    const p = pos(pe.u), f = frente(pe.u);
    /* o barco anda pelo canal */
    barco.position.set(p.x, 0, p.z);
    barco.rotation.y = Math.atan2(f.x, f.z);
    barco.position.y = Math.sin(t * 1.6) * .03;
    barco.rotation.z = Math.sin(t * 1.1) * .012;
    /* a criança vai sentada no barco */
    const mundo = _p.set(p.x, 0, p.z).applyMatrix4(G.matrixWorld);
    euG.scale.setScalar(S); euG.position.set(mundo.x, (AGUA + (P.sentado ? .62 : .35)) * S, mundo.z);
    euG.rotation.y = barco.rotation.y + Math.PI;
    /* neblina e luz: dentro da montanha fica escuro */
    const dentroMont = pe.u > U.entra && pe.u < U.fora;
    if (foraG.visible === dentroMont) { foraG.visible = !dentroMont; for (const o of tapados) o.visible = !dentroMont; }
    cena.fog.density += ((dentroMont ? .0016 : (fogBase || .0095)) - cena.fog.density) * Math.min(1, dt * 2);
    if (P.hemi) P.hemi.intensity += ((dentroMont ? 1.25 : hemiBase) - P.hemi.intensity) * Math.min(1, dt * 2);
    R.toneMappingExposure += ((dentroMont ? EXPO0 * .92 : EXPO0) - R.toneMappingExposure) * Math.min(1, dt * 2);
    /* as luzes das cenas acendem conforme o barco chega perto */
    for (const z of luzes) { const d = Math.hypot(z.l.position.x - p.x, z.l.position.z - p.z),
        naFaixa = Math.max(0, Math.min(1, (4.6 - Math.abs(p.z - z.faixa)) / 2)),
        k = Math.max(0, Math.min(1, (20 - d) / 9)) * naFaixa; z.k = k; z.l.intensity += (z.i * k - z.l.intensity) * Math.min(1, dt * 2.2); }
    { const top = luzes.filter(z => z.l.intensity > .5).sort((a, b) => b.l.intensity - a.l.intensity); POOL.forEach((l, i) => { const z = top[i]; if (!z) { l.intensity = 0; return; } l.position.copy(z.l.position); l.color.copy(z.l.color); l.distance = z.l.distance * S * 1.3; l.intensity = z.l.intensity * S * .9; }); }
    /* câmera */
    barco.visible = pe.vista !== 'dentro';
    if (pe.vista === 'dentro') {
      euB.g.visible = false;
      const pc = pos(pe.u);
      const olho = _q.set(0, AGUA + OLHO, 0).add(pc).applyMatrix4(G.matrixWorld);
      cam.position.copy(olho);
      /* a câmera vira um pouco para a cena mais perto, como quem olha o show passar */
      const pf = pos(Math.min(1, pe.u + 3.6 / LEN)); let alvoX = pf.x, alvoZ = pf.z, mk = 0;
      for (const z of luzes) { /* só conta a cena que está à frente ou ao lado, nunca a que já passou */
        const dx = z.l.position.x - p.x, dz = z.l.position.z - p.z; if (dx * f.x + dz * f.z < -3) continue;
        const kk = (z.k || 0); if (kk > mk) { mk = kk; alvoX = pf.x + (z.l.position.x - pf.x) * .4 * kk; alvoZ = pf.z + (z.l.position.z - pf.z) * .4 * kk; } }
      const yaw = Math.atan2(alvoX - p.x, alvoZ - p.z) + camO.yaw * .9, pit = Math.max(-.8, Math.min(.8, camO.pitch - .2));
      cam.lookAt(olho.x + Math.sin(yaw) * Math.cos(pit) * 6, olho.y + Math.sin(pit) * 6, olho.z + Math.cos(yaw) * Math.cos(pit) * 6);
      cam.fov = 70; cam.near = .05;
    } else {
      euB.g.visible = true;
      const pa = pos(Math.max(0, pe.u - 4.2 / LEN)); const al = _o.set(pa.x, AGUA + 2.5, pa.z).applyMatrix4(G.matrixWorld);
      cam.position.lerp(al, 1 - Math.exp(-dt * 3));
      const alvo = _q.set(p.x, AGUA + .9, p.z).applyMatrix4(G.matrixWorld);
      cam.lookAt(alvo); cam.fov = 58;
    }
    cam.updateProjectionMatrix();
    /* as legendas de cada cena */
    const fala = [[U.fabrica, '🍫 A fábrica de chocolate!'], [U.aldeia, '🐑 A aldeia e a fazendinha'], [U.mina, '⛏️ A mina dos sete mineiros'],
      [U.tunel, '🌀 O túnel giratório!'], [U.floresta, '🌳 Cuidado: a floresta tem olhos...'], [U.parque, '🎠 Um parquinho dentro da montanha'],
      [U.banda, '🎺 A bandinha está tocando!'], [U.despedida, '👋 Os bonecos estão se despedindo'], [U.boca, '😮 A boca gigante!'], [U.fora, '☀️ De volta ao sol!']];
    fala.sort((a, b) => a[0] - b[0]);
    for (const [u0, txt] of fala) if (pe.u >= u0 && !(pe['f' + u0])) { pe['f' + u0] = 1; conta(txt); tone(1046, .07, 'sine', .03); }
    /* a música sobe e desce de volume */
    if (musica) { const alvoV = somOn() ? (dentroMont ? .62 : .34) : 0; musica.volume = Math.max(0, Math.min(1, musica.volume + (alvoV - musica.volume) * Math.min(1, dt * 1.2))); }
    return true;
  }

  /* ---------------- o relógio dos bonecos ---------------- */
  function tick(dt, t) {
    if (legT > 0) { legT -= dt; if (legT <= 0) legEl.classList.remove('on'); }
    brilhaAnel(t); if (!passeio) return;
    for (const f of anima) f(t, dt);
  }

  hud.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b || !passeio) return;
    if (b.dataset.m === 'sair') { termina(); return; }
    passeio.vista = passeio.vista === 'dentro' ? 'fora' : 'dentro'; hudMostra(); });

  acoes.push({ id: 'montanha', p: () => ({ x: MX + EMB.x * S, z: MZ + EMB.z * S }), r: 2.8,
    txt: '🏔️ Entrar na Montanha Encantada', ok: () => !passeio && !P.dentro(), faz: embarca });

  function limite(p) { return false; }
  function trocaCam() { if (!passeio) return false; passeio.vista = passeio.vista === 'dentro' ? 'fora' : 'dentro'; hudMostra(); return true; }
  function destroi() { paraMusica(); musica = null; try { st.remove(); hud.remove(); legEl.remove(); } catch (e) {} }

  return { tick, quadroPasseio, trocaCam, limite, destroi,
    ocupado: () => !!passeio,
    get sentado() { return !!passeio; },
    get passeio() { return passeio; },
    _dbg: { tapados, embarca, termina, curva, LEN, VEL, U, G, dentroG, get musica() { return musica; }, get passeio() { return passeio; }, barco, luzes, anima } };
}
