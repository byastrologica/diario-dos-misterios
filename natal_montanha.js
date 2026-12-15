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
  const MX = -58, MZ = -86, S = .7;     /* no Parque das Renas, logo à direita de quem entra pelo portão; S = escala da montanha por fora */
  const AGUA = .22;                    /* altura da água (por fora, na estação) */
  const st = document.createElement('style'); st.textContent = CSS; raiz.append(st);
  const hud = document.createElement('div'); hud.className = 'nt-pas'; raiz.append(hud);
  const legEl = document.createElement('div'); legEl.className = 'nt-me-leg'; raiz.append(legEl);
  const mostraHud = h => { hud.innerHTML = h; hud.style.display = h ? 'flex' : 'none'; };
  let legT = 0;
  const conta = (txt, seg = 3.4) => { legEl.textContent = txt; legEl.classList.add('on'); legT = seg; };

  /* ---------------- texturas de apoio ---------------- */
  const tex = (w, h, desenha, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; desenha(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  const EMI = (c, i = 1) => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: .5 });

  /* ---------------- raiz da montanha ---------------- */
  const G = new T.Group(); G.position.set(MX, 0, MZ); G.scale.setScalar(S); cena.add(G);
  /* o interior fica num grupo próprio, em tamanho real (1 m = 1 m), e só aparece durante o passeio */
  const dentroG = new T.Group(); dentroG.visible = false; dentroG.position.set(MX, 0, MZ); cena.add(dentroG);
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
    piscam.push(t => { farol.material.emissiveIntensity = 1.8 + Math.sin(t * 1.6) * 1; });
  })();


  /* =====================================================================================
     O INTERIOR — refeito a partir do guia visual da Montanha Encantada do Playcenter.
     O barco desliza num canal de 1,6 m; os olhos ficam a 1,05 m da água. Cada cena é uma
     "sala" comprida com figuras nas duas margens, um fundo pintado e luz própria. Entre as
     salas o canal faz curvas no escuro, como no passeio de verdade.
     ===================================================================================== */
  const SALA = 16, PASSO = 10, OLHO = 1.05, AG = .18;   /* comprimento de cada sala, distância entre elas, olhos, água */
  const NOMES = ['entrada', 'fabrica', 'aldeia', 'mina', 'floresta', 'tunel', 'parque', 'banda', 'despedida', 'saida'];
  const TITULO = { entrada: '🚣 O barquinho entra na montanha…', fabrica: '🍫 A fábrica de chocolate', aldeia: '🐑 A aldeia e a fazendinha', mina: '⛏️ A mina dos mineiros',
    floresta: '🌳 A floresta tem olhos…', tunel: '🌀 O túnel giratório!', parque: '🎠 Um parquinho dentro da montanha', banda: '🎺 A bandinha está tocando!', despedida: '👋 Os bonecos se despedem', saida: '☀️ De volta ao sol!' };
  const VEL = { entrada: 1.8, fabrica: 1.3, aldeia: 1.3, mina: 1.3, floresta: 1.3, tunel: 2.1, parque: 1.3, banda: 1.3, despedida: 1.3, saida: 1.9, curva: 3.4 };

  /* ---------- o traçado: salas em zigue-zague, ligadas por curvas de 180° ---------- */
  const salaZ = i => -i * PASSO, salaDir = i => (i % 2 ? -1 : 1);
  const trecho = [];   /* {tipo, i, a, b} em metros ao longo do canal */
  const PTS = [];
  { const add2 = (x, z) => PTS.push(new T.Vector3(x, AG, z));
    add2(-5, 0); add2(-2.5, 0);
    for (let i = 0; i < NOMES.length; i++) { const z = salaZ(i), d = salaDir(i), x0 = d > 0 ? 0 : SALA, x1 = d > 0 ? SALA : 0, comp = NOMES[i] === 'saida' ? SALA + 4 : SALA;
      for (let k = 0; k <= 16; k++) add2(x0 + d * comp * k / 16, z);
      if (i < NOMES.length - 1) { const cx = x1, cz = z - PASSO / 2, r = PASSO / 2; for (let k = 1; k < 12; k++) { const a = k / 12 * Math.PI; add2(cx + d * Math.sin(a) * r, cz + Math.cos(a) * r); } } } }
  const curva = new T.CatmullRomCurve3(PTS, false, 'centripetal');
  const LEN = curva.getLength();
  const pos = u => curva.getPointAt(Math.max(0, Math.min(1, u))), frente = u => curva.getTangentAt(Math.max(0, Math.min(1, u)));
  /* em que sala (ou curva) está um ponto do canal */
  const salaDe = p => { const i = Math.round(-p.z / PASSO); if (i < 0 || i >= NOMES.length) return -1; if (Math.abs(p.z - salaZ(i)) > .6) return -1; return (p.x > -1.5 && p.x < SALA + 1.5) || NOMES[i] === 'saida' ? i : -1; };
  const VS = []; for (let k = 0; k <= 600; k++) { const i = salaDe(pos(k / 600)); VS.push(i < 0 ? VEL.curva : VEL[NOMES[i]]); }
  const velEm = u => { const f = Math.max(0, Math.min(600, u * 600)), k = Math.floor(f), t = f - k; return VS[k] * (1 - t) + VS[Math.min(600, k + 1)] * t; };

  /* ---------- materiais e ajudantes ---------- */
  const cacheM = {};
  const SM = (c, o) => { const k = c + (o ? JSON.stringify(o) : ''); return cacheM[k] || (cacheM[k] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .45 }, o || {}))); };   /* pintura acetinada */
  const LUZ = c => cacheM['L' + c] || (cacheM['L' + c] = new T.MeshBasicMaterial({ color: c, toneMapped: false }));
  const geo = {}; const G0 = (k, f) => geo[k] || (geo[k] = f());
  function mk(g, m, x, y, z, pai, rx = 0, ry = 0, rz = 0) { const o = new T.Mesh(g, typeof m === 'string' ? SM(m) : m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); pai.add(o); return o; }
  const esf = r => G0('e' + r, () => new T.SphereGeometry(r, 18, 14));
  const cil = (r1, r2, h, n = 16) => G0(`c${r1}_${r2}_${h}_${n}`, () => new T.CylinderGeometry(r1, r2, h, n));
  const cx = (w, h, d) => G0(`b${w}_${h}_${d}`, () => new T.BoxGeometry(w, h, d));
  const cap = (r, l) => G0(`k${r}_${l}`, () => new T.CapsuleGeometry(r, l, 6, 12));
  const cone = (r, h, n = 16) => G0(`o${r}_${h}_${n}`, () => new T.ConeGeometry(r, h, n));
  const pinta = (w, h, f, rep) => tex(w, h, f, rep);

  /* olhos grandes e brilhantes (branco, íris, pupila e um pontinho de luz) */
  function olhos(pai, y, z, r = .055, sep = .085, iris = '#3a2414') {
    for (const s of [-1, 1]) { const g = new T.Group(); g.position.set(s * sep, y, z); pai.add(g); mk(esf(r), SM('#ffffff', { roughness: .2 }), 0, 0, 0, g);
      mk(esf(r * .62), SM(iris, { roughness: .2 }), 0, 0, r * .55, g); mk(esf(r * .34), SM('#0c0806', { roughness: .1 }), 0, 0, r * .78, g); mk(esf(r * .16), LUZ('#ffffff'), r * .25, r * .3, r * .92, g); } }

  /* boneco de oficina: corpo, cabeça, braços que mexem. Devolve as partes. */
  function boneco(pai, o = {}) {
    const g = new T.Group(); g.position.set(o.x || 0, o.y || 0, o.z || 0); g.rotation.y = o.ry || 0; g.scale.setScalar(o.e || 1); pai.add(g);
    const roupa = o.roupa || '#c4242f', calca = o.calca || '#1a3d68', pele = o.pele || '#f2c9a4';
    if (!o.saia) for (const s of [-1, 1]) { mk(cap(.085, .38), calca, s * .1, .3, 0, g); mk(cx(.16, .09, .26), o.sapato || '#2a1a12', s * .1, .05, .05, g); }
    else { const sa = mk(cone(.5, .75, 20), o.saia, 0, .38, 0, g, Math.PI); sa.material = SM(o.saia, { side: T.DoubleSide }); }
    mk(cap(.21, .3), roupa, 0, .84, 0, g);
    if (o.jardineira) { mk(cx(.44, .4, .44), o.jardineira, 0, .74, 0, g); }
    if (o.capa) { const c = mk(cone(.42, 1.1, 18), SM(o.capa, { side: T.DoubleSide }), 0, .62, -.02, g); c.material = SM(o.capa, { side: T.DoubleSide }); }
    const cab = new T.Group(); cab.position.set(0, 1.27, 0); g.add(cab);
    mk(esf(.2), SM(o.rosto || pele, { roughness: .5 }), 0, 0, 0, cab); olhos(cab, .04, .155, .05, .075, o.iris);
    mk(esf(.045), SM(o.nariz || '#e89a86'), 0, -.02, .2, cab); const boca = mk(G0('boca', () => new T.TorusGeometry(.055, .012, 6, 14, Math.PI)), '#8a2a2a', 0, -.08, .18, cab, 0, 0, Math.PI);
    if (o.bochecha !== false) for (const s of [-1, 1]) mk(esf(.04), SM('#ff9a9a', { transparent: true, opacity: .55 }), s * .12, -.05, .15, cab);
    if (o.cabelo) mk(G0('cab', () => new T.SphereGeometry(.21, 16, 10, 0, Math.PI * 2, 0, Math.PI * .55)), o.cabelo, 0, .02, -.02, cab, -.2);
    if (o.barba) { mk(G0('bar', () => new T.SphereGeometry(.17, 14, 10, 0, Math.PI * 2, Math.PI * .45, Math.PI * .55)), '#f4f2ec', 0, -.06, .05, cab); }
    const h = o.chapeu;
    if (h === 'cartola') { mk(cil(.25, .25, .04), '#141418', 0, .17, 0, cab); mk(cil(.15, .15, .32), '#141418', 0, .34, 0, cab); mk(cil(.155, .155, .06), '#c4242f', 0, .22, 0, cab); }
    if (h === 'quepe') { mk(cil(.15, .17, .38), '#1a3d68', 0, .32, 0, cab); mk(cx(.24, .03, .12), '#111', 0, .14, .15, cab); mk(esf(.06), LUZ('#ffd23a'), 0, .53, 0, cab); mk(cone(.05, .2, 8), '#f4f2ec', 0, .62, 0, cab); }
    if (h === 'gorro') { mk(cone(.21, .42, 14), o.gorroCor || '#c4242f', 0, .26, -.02, cab, -.15); mk(esf(.06), '#f4f2ec', 0, .47, -.08, cab); }
    if (h === 'cozinheiro') { mk(cil(.17, .15, .3), '#ffffff', 0, .3, 0, cab); mk(esf(.2), '#ffffff', 0, .48, 0, cab); }
    if (h === 'lenco') mk(G0('len', () => new T.SphereGeometry(.215, 16, 10, 0, Math.PI * 2, 0, Math.PI * .5)), o.lenco || '#c4242f', 0, .02, -.02, cab, -.25);
    const bE = new T.Group(), bD = new T.Group(); bE.position.set(-.27, 1.02, 0); bD.position.set(.27, 1.02, 0); g.add(bE, bD);
    for (const b of [bE, bD]) { mk(cap(.07, .34), o.manga || roupa, 0, -.22, 0, b); mk(esf(.075), pele, 0, -.45, 0, b); }
    bE.rotation.z = -.15; bD.rotation.z = .15;
    if (o.item) { const it = o.item(); it.position.set(0, -.48, .05); bD.add(it); }
    return { g, bE, bD, cab };
  }
  const acena = (b, v = 3, f = 0) => anima.push(t => { b.bD.rotation.z = 2.3 + Math.sin(t * v + f) * .45; b.cab.rotation.z = Math.sin(t * 1.2 + f) * .08; });
  const martela = (b, f = 0) => anima.push(t => { const a = Math.sin(t * 3.4 + f); b.bD.rotation.x = -1.6 - a * 1; b.cab.rotation.x = .12 + a * .05; });
  const toca = (b, f = 0) => anima.push(t => { b.bD.rotation.x = -1.3 + Math.sin(t * 6 + f) * .15; b.bE.rotation.x = -1.2 + Math.sin(t * 6 + f + 1) * .15; b.cab.rotation.z = Math.sin(t * 3 + f) * .1; });
  const abraco = (b, f = 0) => anima.push(t => { b.bE.rotation.z = -1.3 - Math.sin(t * 2 + f) * .3; b.bD.rotation.z = 1.3 + Math.sin(t * 2 + f) * .3; b.cab.rotation.y = Math.sin(t * 1.4 + f) * .35; });
  const balanca = (b, f = 0) => anima.push(t => { b.cab.rotation.z = Math.sin(t * 2 + f) * .18; b.bD.rotation.x = Math.sin(t * 2 + f) * .4; b.bE.rotation.x = -Math.sin(t * 2 + f) * .4; });

  /* ---------- as salas ---------- */
  const salas = [], focos = [], spots = [];
  const tetoM = SM('#161c27', { roughness: .9 }), paredeEsc = SM('#0d0f16', { roughness: .95 });
  function sala(i) {
    const nome = NOMES[i], d = salaDir(i), g = new T.Group(); g.position.set(SALA / 2, 0, salaZ(i)); g.rotation.y = d > 0 ? 0 : Math.PI; dentroG.add(g);
    const S2 = { i, nome, g, focos: [], spots: [] }; salas.push(S2);
    /* água do canal, mureta de pedra e as duas margens */
    if (nome !== 'saida') {
      mk(cx(SALA + .6, .02, 1.6), SM('#0e2c38', { roughness: .5, metalness: 0, emissive: '#06222c', emissiveIntensity: .4 }), 0, AG, 0, g);
      for (const s of [-1, 1]) mk(cx(SALA + .6, .32, .26), SM('#b9a98a', { roughness: .8 }), 0, .16, s * .93, g);
      if (nome !== 'tunel') { /* paredes: caixas escuras por fora; o fundo pintado vai por dentro */
        for (const s of [-1, 1]) mk(cx(SALA + 1, 5.4, .1), paredeEsc, 0, 2.7, s * 5, g);
        for (const xe of [-1, 1]) { for (const s of [-1, 1]) mk(cx(.3, 5.4, 3.75), paredeEsc, xe * (SALA / 2 + .35), 2.7, s * 3.17, g); mk(cx(.3, 2.6, 2.6), paredeEsc, xe * (SALA / 2 + .35), 4.1, 0, g); }
        mk(G0('teto', () => new T.PlaneGeometry(SALA + 1, 10.4)), tetoM, 0, nome === 'mina' ? 3.3 : 5.2, 0, g, Math.PI / 2); } }
    return S2;
  }
  const foco = (S2, x, y, z) => S2.focos.push(new T.Vector3(x, y, z));
  const luzS = (S2, cor, i, x, y, z, dist = 9) => S2.spots.push({ p: new T.Vector3(x, y, z), cor: new T.Color(cor), i, dist });
  /* fundo pintado numa das paredes (lado -1 = esquerda, +1 = direita) */
  function fundo(S2, lado, desenha, alt = 5.2, larg = SALA + .6) { const t = pinta(1024, Math.round(1024 * alt / larg), desenha);
    mk(new T.PlaneGeometry(larg, alt), new T.MeshStandardMaterial({ map: t, roughness: .9, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .6 }), 0, alt / 2, lado * 4.88, S2.g, 0, lado < 0 ? 0 : Math.PI); }
  /* chão das margens */
  function chao(S2, desenha, rep = [6, 3]) { const t = pinta(256, 256, desenha, rep); for (const s of [-1, 1]) mk(new T.PlaneGeometry(SALA + .6, 3.9), new T.MeshStandardMaterial({ map: t, roughness: .85, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .12 }), 0, .01, s * 3.03, S2.g, -Math.PI / 2); }

  /* ===== sala 0: a entrada — túnel escuro, cortina de estrelinhas e o letreiro aceso ===== */
  { const S2 = sala(0), g = S2.g;
    chao(S2, x => { x.fillStyle = '#2a2230'; x.fillRect(0, 0, 256, 256); });
    fundo(S2, -1, (x, w, h) => { x.fillStyle = '#0b0d1c'; x.fillRect(0, 0, w, h); for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(255,${200 + Math.random() * 55 | 0},170,${.4 + Math.random() * .6})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    fundo(S2, 1, (x, w, h) => { x.fillStyle = '#0b0d1c'; x.fillRect(0, 0, w, h); for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(200,220,255,${.4 + Math.random() * .6})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    /* cortinas de luzinhas penduradas */
    const N = 220, im = new T.InstancedMesh(esf(.035), LUZ('#ffe0a0'), N), m4 = new T.Matrix4(); for (let k = 0; k < N; k++) { const s = k % 2 ? 1 : -1; m4.makeTranslation(-7 + Math.random() * 14, 1.4 + Math.random() * 3.6, s * (2.2 + Math.random() * 2.4)); im.setMatrixAt(k, m4); } g.add(im);
    /* o portal colorido que abre a montanha */
    const arco = new T.Group(); arco.position.set(-6.6, 0, 0); g.add(arco);
    mk(G0('arcoE', () => new T.TorusGeometry(1.55, .18, 10, 30, Math.PI)), '#c4242f', 0, 1.9, 0, arco, 0, Math.PI / 2);
    for (const s of [-1, 1]) mk(cil(.16, .16, 1.9), '#c4242f', 0, .95, s * 1.55, arco);
    const NB = 26, bl = new T.InstancedMesh(esf(.06), new T.MeshBasicMaterial({ toneMapped: false }), NB), c4 = new T.Color(); for (let k = 0; k < NB; k++) { const a = k / (NB - 1) * Math.PI; m4.makeTranslation(-.2, 1.9 + Math.sin(a) * 1.55, Math.cos(a) * 1.55); bl.setMatrixAt(k, m4); bl.setColorAt(k, c4.set('#fff')); } arco.add(bl);
    anima.push(t => { for (let k = 0; k < NB; k++) bl.setColorAt(k, c4.setHSL((t * .4 + k / 7) % 1, .95, .62)); bl.instanceColor.needsUpdate = true; });
    const lt = pinta(1024, 160, (x, w, h) => { const nome = 'MONTANHA ENCANTADA', cs = ['#ff5252', '#4fc3f7', '#81c784', '#ffb74d', '#ba68c8']; x.font = '900 104px Nunito,system-ui,sans-serif'; x.textBaseline = 'middle'; let X = (w - x.measureText(nome).width) / 2; for (let k = 0; k < nome.length; k++) { x.fillStyle = cs[k % 5]; x.shadowColor = cs[k % 5]; x.shadowBlur = 18; x.fillText(nome[k], X, h / 2); X += x.measureText(nome[k]).width; } });
    mk(new T.PlaneGeometry(4.6, .72), new T.MeshBasicMaterial({ map: lt, transparent: true, toneMapped: false }), .3, 3.9, 0, arco, 0, -Math.PI / 2);
    luzS(S2, '#ffd9a0', 6, -4, 3.5, 0, 10); foco(S2, -6.6, 2.4, 0); }

  /* ===== sala 1: a fábrica de chocolate ===== */
  { const S2 = sala(1), g = S2.g, cobre = SM('#ad633b', { metalness: .55, roughness: .3 }), latao = SM('#d8a848', { metalness: .7, roughness: .25 }), prata = SM('#c9ccd2', { metalness: .8, roughness: .2 }), cacau = '#553021';
    chao(S2, x => { x.fillStyle = '#f8e8ca'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#553021'; for (let k = 0; k < 18; k++) x.fillRect((k * 53) % 240 + 6, (k * 97) % 240 + 6, 8, 8); });
    const listras = (x, w, h) => { for (let k = 0; k < 24; k++) { x.fillStyle = k % 2 ? '#acc9d6' : '#f8e8ca'; x.fillRect(k * w / 24, 0, w / 24 + 1, h); } };
    fundo(S2, -1, listras); fundo(S2, 1, listras);
    /* máquinas: tanques com frisos, sinos, tubos e funis */
    const tanque = (x, z, r, h, m) => { mk(cil(r, r, h, 24), m, x, h / 2, z, g); for (let y = .3; y < h; y += .45) mk(G0('fr' + r, () => new T.TorusGeometry(r + .02, .045, 8, 28)), latao, x, y, z, g, Math.PI / 2); mk(cil(r * .5, r * 1.02, .5, 24), m, x, h + .25, z, g); mk(cil(.1, .1, 1.6), prata, x, h + 1.2, z, g); };
    tanque(-5, -3, .95, 2.4, cobre); tanque(-1.6, -3.4, .8, 2.9, latao); tanque(4.6, -3.2, 1, 2.2, cobre);
    const sino = new T.LatheGeometry([[0, 0], [.75, 0], [.68, .3], [.42, .9], [.34, 1.5], [.12, 1.7], [0, 1.72]].map(([a, b]) => new T.Vector2(a, b)), 24);
    mk(sino, prata, 1.6, 0, -2.6, g); mk(sino, latao, -3.3, 0, -2.2, g).scale.setScalar(.8);
    mk(cil(.12, .12, 4.4), prata, 0, 4.2, -2, g, 0, 0, Math.PI / 2); mk(cil(.12, .12, 9), prata, 0, 4.5, 1.6, g, 0, 0, Math.PI / 2);
    for (const x of [-6.4, 6.6]) { mk(cil(.5, .08, .9, 16), latao, x, 2.5, -2.2, g, Math.PI); mk(cil(.08, .08, 2), prata, x, 1, -2.2, g); }
    /* o grande tambor com flores em volta (margem direita) */
    mk(cil(1.25, 1.25, 1.9, 32), cobre, 3.2, .95, 3, g); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, fx = 3.2 + Math.cos(a) * 1.3, fz = 3 + Math.sin(a) * 1.3;
      for (let p = 0; p < 5; p++) { const b = p / 5 * Math.PI * 2; mk(esf(.07), '#fff6e6', fx + Math.cos(b) * .09, 1.98, fz + Math.sin(b) * .09, g); } mk(esf(.05), ['#e84a5f', '#ffb74d', '#4fc3f7', '#ba68c8'][k % 4], fx, 2.02, fz, g); }
    /* o relógio e as engrenagens no fundo (margem direita, no alto) */
    const rel = new T.Group(); rel.position.set(-1.5, 3.3, 4.75); rel.rotation.y = Math.PI; g.add(rel);
    mk(cil(1.15, 1.15, .14, 40), '#2a2230', 0, 0, 0, rel, Math.PI / 2); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; mk(esf(.09), LUZ('#f8e8ca'), Math.cos(a) * .9, Math.sin(a) * .9, .09, rel); }
    const pont1 = mk(cx(.07, .7, .03), latao, 0, .3, .12, new T.Group(), 0, 0, 0), pv1 = pont1.parent; rel.add(pv1); pv1.position.z = 0;
    const pv2 = new T.Group(); rel.add(pv2); mk(cx(.05, .95, .03), latao, 0, .42, .14, pv2);
    anima.push(t => { pv1.rotation.z = -t * .5; pv2.rotation.z = -t * 3; });
    const roda = (x, y, r, v, m) => { const gg = new T.Group(); gg.position.set(x, y, 4.6); g.add(gg); mk(cil(r, r, .22, 32), m, 0, 0, 0, gg, Math.PI / 2); const nd = Math.round(r * 14); for (let k = 0; k < nd; k++) { const a = k / nd * Math.PI * 2; mk(cx(.16, .18, .22), m, Math.cos(a) * (r + .06), Math.sin(a) * (r + .06), 0, gg, 0, 0, a); } mk(cil(r * .3, r * .3, .3, 16), prata, 0, 0, 0, gg, Math.PI / 2); anima.push(t => { gg.rotation.z = t * v; }); };
    roda(1.4, 3.6, .9, .6, latao); roda(2.9, 2.7, .6, -.9, cobre); roda(-4, 3.8, .7, -.5, cobre); roda(4.5, 4, .5, 1.2, latao);
    /* o coelho: cabeça redonda, focinho claro, orelhas compridas rosadas por dentro (bem perto do barco) */
    const co = new T.Group(); co.position.set(-3.2, 0, 1.75); co.rotation.y = -.5; g.add(co);
    mk(cap(.42, .5), '#7a4a2e', 0, .7, 0, co); const cc = new T.Group(); cc.position.set(0, 1.55, .05); co.add(cc);
    mk(esf(.48), '#8a5636', 0, 0, 0, cc); mk(esf(.26), '#f6e6d2', 0, -.12, .32, cc); mk(esf(.06), '#e85a7a', 0, -.02, .5, cc); olhos(cc, .1, .36, .07, .16);
    for (const s of [-1, 1]) { const o2 = new T.Group(); o2.position.set(s * .2, .4, -.05); o2.rotation.z = -s * .18; cc.add(o2); mk(cap(.13, 1.2), '#8a5636', 0, .7, 0, o2); mk(cap(.075, 1.05), '#ecaba6', 0, .7, .08, o2); }
    anima.push(t => { cc.rotation.z = Math.sin(t * 1.3) * .12; cc.rotation.y = Math.sin(t * .8) * .25; });
    /* operários pequenos martelando entre as máquinas */
    const ferramenta = () => { const gg = new T.Group(); mk(cil(.025, .025, .4), '#6a4426', 0, -.15, 0, gg); mk(cx(.18, .08, .08), '#7a7f88', 0, -.35, 0, gg); return gg; };
    martela(boneco(g, { x: -3.4, z: -1.7, ry: .6, roupa: '#f6f1e2', chapeu: 'cozinheiro', item: ferramenta }));
    martela(boneco(g, { x: .2, z: -1.8, ry: -.3, roupa: '#4a7ab8', chapeu: 'gorro', gorroCor: '#2e7d32', item: ferramenta, e: .9 }), 1);
    martela(boneco(g, { x: 6, z: 1.8, ry: -2.4, roupa: '#f6f1e2', chapeu: 'cozinheiro', item: ferramenta, e: .9 }), 2);
    balanca(boneco(g, { x: 1.2, z: 1.9, ry: Math.PI - .3, roupa: '#c4242f', chapeu: 'gorro', gorroCor: '#d8a848', e: .85 }));
    luzS(S2, '#ffd9a0', 9, -3.5, 3.6, -1.2, 9); luzS(S2, '#ffe3b8', 8, 2, 3.8, 2, 9); luzS(S2, '#ffc890', 7, 5.5, 3.2, -1.5, 8);
    foco(S2, -3.2, 1.6, 1.75); foco(S2, -1.5, 3.3, 4.7); foco(S2, 3.2, 1.8, 3); foco(S2, 4.6, 1.6, -3.2); }

  /* ===== sala 2: a aldeia e a fazendinha ===== */
  { const S2 = sala(2), g = S2.g;
    chao(S2, x => { x.fillStyle = '#4f8a3a'; x.fillRect(0, 0, 256, 256); for (let k = 0; k < 400; k++) { x.fillStyle = Math.random() > .5 ? '#5f9a46' : '#447a32'; x.fillRect(Math.random() * 256, Math.random() * 256, 3, 6); } });
    const vale = (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fc4e8'); gr.addColorStop(.6, '#c9def0'); gr.addColorStop(1, '#8fb88a'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = '#7fa0c8'; for (let k = 0; k < 7; k++) { const bx = k * w / 6 - 60; x.beginPath(); x.moveTo(bx, h * .72); x.lineTo(bx + 90, h * .4 - (k % 2) * 30); x.lineTo(bx + 200, h * .72); x.fill(); } x.fillStyle = '#6a9a5a'; x.fillRect(0, h * .72, w, h * .28); };
    fundo(S2, -1, vale); fundo(S2, 1, vale);
    /* a casa: paredes creme, travessas escuras, janelinhas e balcão */
    const casa = new T.Group(); casa.position.set(-3.6, 0, -3.5); g.add(casa);
    mk(cx(3.4, 2.6, 2), '#f3e6c8', 0, 1.3, 0, casa); for (const x of [-1.6, -.5, .6, 1.6]) mk(cx(.12, 2.6, .05), '#4a2e1a', x, 1.3, 1.02, casa); mk(cx(3.4, .12, .05), '#4a2e1a', 0, 1.35, 1.02, casa);
    for (const x of [-1, 1]) { mk(cx(.5, .55, .06), LUZ('#ffd98a'), x, 1.95, 1.03, casa); mk(cx(.62, .08, .1), '#4a2e1a', x, 1.65, 1.05, casa); }
    mk(cx(1.4, .1, .5), '#6a4426', 0, 1.4, 1.25, casa); for (let k = 0; k < 6; k++) mk(cil(.03, .03, .4), '#6a4426', -.6 + k * .24, 1.6, 1.48, casa);
    const tel = new T.Shape(); tel.moveTo(-2, 0); tel.lineTo(2, 0); tel.lineTo(0, 1.5); tel.closePath(); mk(new T.ExtrudeGeometry(tel, { depth: 2.4, bevelEnabled: false }), '#8a4a2a', 0, 2.6, -1.2, casa);
    /* troncos grossos com folhas emoldurando a cena */
    const arvore = (x, z, h) => { mk(cil(.35, .5, h, 10), '#5a3a22', x, h / 2, z, g); for (let k = 0; k < 5; k++) mk(new T.IcosahedronGeometry(1.1 + (k % 2) * .3, 1), SM('#2f6a32', { flatShading: true }), x + Math.cos(k) * .9, h + (k % 3) * .4, z + Math.sin(k * 1.7) * .9, g); };
    arvore(-7.2, -3.6, 3.6); arvore(6.8, -3.8, 3.4); arvore(-6.9, 3.6, 3.5); arvore(7, 3.7, 3.8);
    /* a moça de saia amarela, a velhinha da maçã e os cordeiros (margem esquerda) */
    const maca = () => { const gg = new T.Group(); mk(esf(.09), '#d81b2a', 0, -.05, .05, gg); return gg; };
    const velha = boneco(g, { x: -1.2, z: -2.1, ry: .4, roupa: '#1c1a24', capa: '#141018', pele: '#e8c8a8', chapeu: 'lenco', lenco: '#2a1f36', item: maca }); anima.push(t => { velha.bD.rotation.x = -1.1 + Math.sin(t * 1.5) * .25; velha.cab.rotation.y = Math.sin(t) * .2; });
    const moca = boneco(g, { x: .6, z: -2.4, ry: -.2, roupa: '#2a4fa8', manga: '#4a7ad8', saia: '#ffd23a', cabelo: '#1a120c', pele: '#f8dcc4' }); acena(moca, 2.2);
    const ovelha = (x, z, ry, e = 1) => { const o = new T.Group(); o.position.set(x, 0, z); o.rotation.y = ry; o.scale.setScalar(e); g.add(o); for (let k = 0; k < 7; k++) mk(esf(.26), '#f6f4ee', -.25 + (k % 3) * .25, .55 + (k > 3 ? .1 : 0), -.12 + (k % 2) * .24, o);
      const c = new T.Group(); c.position.set(.48, .62, 0); o.add(c); mk(esf(.17), '#2a2420', 0, 0, 0, c).scale.set(1.2, 1, .9); { const ol = new T.Group(); ol.position.set(.12, .05, 0); ol.rotation.y = Math.PI / 2; c.add(ol); olhos(ol, 0, .05, .04, .09); } for (const s of [-1, 1]) mk(cil(.04, .04, .4), '#2a2420', s * .2, .2, s * .12, o);
      anima.push(t => { c.rotation.z = Math.sin(t * 2 + x) * .15; }); return o; };
    ovelha(-.2, -1.45, .4, .9); ovelha(1.6, -1.5, -.3, .8);
    /* o ganso branco de suspensórios vermelhos */
    const ganso = new T.Group(); ganso.position.set(3.4, 0, -1.9); ganso.rotation.y = -.6; g.add(ganso);
    mk(esf(.36), '#ffffff', 0, .6, 0, ganso).scale.set(1, .85, 1.25); mk(cap(.09, .5), '#ffffff', 0, 1.1, .25, ganso, .3); const cg = new T.Group(); cg.position.set(0, 1.45, .38); ganso.add(cg); mk(esf(.16), '#ffffff', 0, 0, 0, cg); mk(cone(.07, .26, 10), '#ff9a2a', 0, -.02, .2, cg, Math.PI / 2); olhos(cg, .05, .1, .035, .07);
    for (const s of [-1, 1]) mk(cx(.06, .62, .04), '#d81b2a', s * .14, .72, .3, ganso, -.25); mk(cx(.44, .14, .5), '#1a3d68', 0, .45, .05, ganso);
    anima.push(t => { cg.rotation.x = Math.sin(t * 2.4) * .2; ganso.rotation.z = Math.sin(t * 2.4) * .05; });
    /* margem direita: a vaca de perfil diante da parede de vigas, os animaizinhos e uma figurinha baixa */
    const est = new T.Group(); est.position.set(-1.8, 0, 4.2); g.add(est); mk(cx(4.6, 2.4, .3), '#f3e6c8', 0, 1.2, 0, est); for (const x of [-2.1, -.7, .7, 2.1]) mk(cx(.14, 2.4, .1), '#4a2e1a', x, 1.2, -.18, est); mk(cx(4.6, .14, .1), '#4a2e1a', 0, 1.6, -.18, est);
    const vaca = new T.Group(); vaca.position.set(-1.8, 0, 2.9); vaca.rotation.y = Math.PI; g.add(vaca);
    const manchas = pinta(256, 128, x => { x.fillStyle = '#f6f2ea'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#7a4a2a'; for (let k = 0; k < 9; k++) { x.beginPath(); x.ellipse(Math.random() * 256, Math.random() * 128, 20 + Math.random() * 20, 14 + Math.random() * 14, Math.random() * 3, 0, 7); x.fill(); } });
    mk(cap(.42, 1.1), new T.MeshStandardMaterial({ map: manchas, roughness: .6 }), 0, 1, 0, vaca, 0, 0, Math.PI / 2); for (const [x, z] of [[-.5, -.22], [-.5, .22], [.5, -.22], [.5, .22]]) mk(cil(.08, .07, .75), '#f6f2ea', x, .38, z, vaca);
    const cv = new T.Group(); cv.position.set(1, 1.25, 0); vaca.add(cv); mk(esf(.3), '#f6f2ea', 0, 0, 0, cv).scale.set(1.25, 1, .9); mk(esf(.2), '#f2b8b0', .32, -.1, 0, cv).scale.set(.8, .9, 1.1); for (const s of [-1, 1]) mk(cone(.05, .22, 8), '#e8dcc0', -.05, .28, s * .17, cv, 0, 0, -s * .3);
    { const ol = new T.Group(); ol.position.set(.2, .08, 0); ol.rotation.y = Math.PI / 2; cv.add(ol); olhos(ol, 0, .15, .05, .17); }
    anima.push(t => { cv.rotation.z = Math.sin(t * 1.1) * .1; cv.rotation.y = Math.sin(t * .7) * .2; });
    balanca(boneco(g, { x: .4, z: 2.2, ry: Math.PI + .3, e: .7, roupa: '#c4242f', manga: '#ffffff', calca: '#ffd23a', chapeu: 'gorro', gorroCor: '#ffd23a' }));
    for (let k = 0; k < 3; k++) ovelha(2.6 + k * 1.2, 2.2 + (k % 2) * .5, Math.PI + .4 * k, .55);
    luzS(S2, '#fff0d0', 8, -2, 3.6, -1.5, 9); luzS(S2, '#ffe6c0', 8, -1, 3.6, 2.2, 9); luzS(S2, '#fff3dc', 6, 4, 3.4, -.6, 8);
    foco(S2, -.4, 1.2, -2.2); foco(S2, -1.8, 1.2, 2.9); foco(S2, 3.4, 1, -1.9); foco(S2, -3.6, 1.8, -3.4); }

  /* ===== sala 3: a mina ===== */
  { const S2 = sala(3), g = S2.g, rochaV = SM('#7a3a24', { roughness: .95, flatShading: true });
    chao(S2, x => { x.fillStyle = '#6a3a26'; x.fillRect(0, 0, 256, 256); for (let k = 0; k < 60; k++) { x.fillStyle = Math.random() > .5 ? '#7a4a30' : '#5a2e1e'; x.beginPath(); x.arc(Math.random() * 256, Math.random() * 256, 3 + Math.random() * 7, 0, 7); x.fill(); } });
    const pared = (x, w, h) => { x.fillStyle = '#5a2a1a'; x.fillRect(0, 0, w, h); for (let k = 0; k < 300; k++) { x.fillStyle = `hsl(${12 + Math.random() * 12},${40 + Math.random() * 20}%,${18 + Math.random() * 16}%)`; x.beginPath(); x.ellipse(Math.random() * w, Math.random() * h, 10 + Math.random() * 30, 8 + Math.random() * 20, Math.random() * 3, 0, 7); x.fill(); } };
    fundo(S2, -1, pared, 3.3); fundo(S2, 1, pared, 3.3);
    /* pedras soltas e rocha avermelhada saliente nas paredes */
    for (let k = 0; k < 26; k++) { const s = k % 2 ? 1 : -1, r = .3 + (k % 5) * .18; mk(new T.IcosahedronGeometry(r, 0), rochaV, -7.5 + k * .6, r * .6, s * (4 + (k % 3) * .25), g, k, k * 2, 0); }
    for (let k = 0; k < 9; k++) { const s = k % 2 ? 1 : -1; mk(new T.IcosahedronGeometry(.9, 0), rochaV, -7 + k * 1.8, 3.1, s * 4.3, g, k, k, k); }
    /* a saliência no alto, à esquerda, com um mineiro erguendo a picareta sobre um buraco escuro */
    mk(cx(3.4, .5, 1.6), rochaV, -2.5, 2.05, -4, g); mk(cil(.75, .75, .05, 24), '#050304', -1.6, 1.25, -4.86, g, Math.PI / 2);
    const picareta = () => { const gg = new T.Group(); mk(cil(.03, .03, .6), '#6a4426', 0, -.2, 0, gg); mk(cx(.5, .06, .06), '#9aa0a8', 0, -.48, 0, gg); return gg; };
    const cores = [['#2e7d32', '#c4242f'], ['#ffd23a', '#2a4fa8'], ['#2a4fa8', '#c4242f'], ['#2e7d32', '#2a4fa8'], ['#ffd23a', '#c4242f'], ['#2a4fa8', '#2e7d32'], ['#c4242f', '#ffd23a']];
    const anao = (x, y, z, ry, k) => boneco(g, { x, y, z, ry, e: .72, roupa: cores[k][0], calca: '#5a3a22', chapeu: 'gorro', gorroCor: cores[k][1], barba: true, item: picareta });
    martela(anao(-2.4, 2.3, -4.1, .3, 0));
    /* trilhos na diagonal, na margem direita, com vagonetes */
    const tri = new T.Group(); tri.position.set(-.5, .02, 3.1); tri.rotation.y = -.35; g.add(tri); for (const s of [-1, 1]) mk(cx(13, .06, .08), '#9aa0a8', 0, .06, s * .35, tri); for (let k = 0; k < 20; k++) mk(cx(.18, .06, 1), '#5a3a22', -6.2 + k * .65, .02, 0, tri);
    const vagonete = (x, k) => { const v = new T.Group(); v.position.set(x, 0, 0); tri.add(v); mk(cx(1.1, .55, .8), '#6a4a30', 0, .42, 0, v); for (const [a, b] of [[-.35, -.42], [.35, -.42], [-.35, .42], [.35, .42]]) mk(cil(.12, .12, .06, 12), '#dcd6c8', a, .14, b, v, Math.PI / 2);
      for (let j = 0; j < 3; j++) mk(new T.OctahedronGeometry(.13), LUZ(['#4fc3f7', '#ff5fa2', '#ffd23a'][j]), -.3 + j * .3, .78, 0, v); const a = anao(.1, .2, 0, Math.PI / 2, k); a.g.position.set(-.2, .2, 0); v.add(a.g); martela(a, k); return v; };
    vagonete(-3.5, 1); vagonete(1.3, 2);
    martela(anao(-5.8, 0, 2.1, Math.PI * .8, 3), 1.4); martela(anao(4, 0, 2.2, Math.PI * 1.1, 4), .7); balanca(anao(-5.4, 0, -2.1, .5, 5), 2); martela(anao(4.8, 0, -2.2, -.3, 6), 2.4);
    /* lanternas amarelas no paredão e pedras preciosas */
    for (let k = 0; k < 7; k++) { mk(esf(.09), LUZ('#ffcf5a'), -6.5 + k * 2.1, 2.5, 4.55, g); mk(new T.OctahedronGeometry(.16), LUZ(['#4fc3f7', '#ff5fa2', '#7ee07e', '#ba68c8'][k % 4]), -6 + k * 2, 1.4 + (k % 3) * .4, -4.6, g, k, k, 0); }
    luzS(S2, '#ffb060', 8, -2.5, 2.9, -2.5, 8); luzS(S2, '#ffa040', 8, 0, 2.9, 2.2, 8); luzS(S2, '#ffc070', 6, 4.6, 2.8, -1, 7);
    foco(S2, -2.4, 2.6, -4); foco(S2, -.5, 1, 3.1); foco(S2, 4, .8, 2.2); }

  /* ===== sala 4: a floresta tinha olhos (sapos, lua, moinho, árvores com rosto e bichos) ===== */
  { const S2 = sala(4), g = S2.g;
    chao(S2, x => { x.fillStyle = '#23331f'; x.fillRect(0, 0, 256, 256); for (let k = 0; k < 200; k++) { x.fillStyle = Math.random() > .5 ? '#2e4428' : '#1a2618'; x.fillRect(Math.random() * 256, Math.random() * 256, 4, 4); } });
    const noite = (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1638'); gr.addColorStop(1, '#1f3a5a'); x.fillStyle = gr; x.fillRect(0, 0, w, h); for (let k = 0; k < 300; k++) { x.fillStyle = `rgba(255,255,230,${Math.random()})`; x.fillRect(Math.random() * w, Math.random() * h * .7, 2, 2); }
      x.fillStyle = '#142414'; for (let k = 0; k < 14; k++) { const bx = k * w / 13 - 30; x.beginPath(); x.moveTo(bx, h); x.lineTo(bx + 40, h * .55 - (k % 3) * 20); x.lineTo(bx + 80, h); x.fill(); } };
    fundo(S2, -1, noite); fundo(S2, 1, noite);
    /* a lua crescente e os dois sapos no balanço */
    const lua = new T.Shape(); lua.absarc(0, 0, .9, 0, Math.PI * 2); const furo = new T.Path(); furo.absarc(.38, .2, .78, 0, Math.PI * 2, true); lua.holes.push(furo);
    mk(new T.ShapeGeometry(lua, 32), LUZ('#fff8d6'), -5.2, 3.7, -4.8, g);
    const bal = new T.Group(); bal.position.set(-5.4, 3.6, -2.6); g.add(bal); mk(cx(1.6, .12, .12), '#4a3020', 0, 0, 0, bal);
    const pend = new T.Group(); bal.add(pend); for (const s of [-1, 1]) mk(cil(.012, .012, 1.9), '#cfc6a8', s * .55, -.95, 0, pend); mk(cx(1.3, .08, .4), '#8a5a30', 0, -1.9, 0, pend);
    const sapo = x => { const s = new T.Group(); s.position.set(x, -1.86, 0); pend.add(s); mk(esf(.24), '#4caf50', 0, .2, 0, s).scale.set(1, .85, 1); const c = mk(esf(.2), '#5cbf60', 0, .46, .05, s); c.scale.set(1.2, .8, 1); for (const k of [-1, 1]) { const o = new T.Group(); o.position.set(k * .11, .58, .1); s.add(o); mk(esf(.08), '#5cbf60', 0, 0, 0, o); mk(esf(.05), '#fff', 0, .02, .05, o); mk(esf(.028), '#111', 0, .02, .09, o); }
      mk(G0('bocaS', () => new T.TorusGeometry(.12, .015, 6, 16, Math.PI)), '#1a3a12', 0, .42, .2, s, 0, 0, Math.PI); return s; };
    sapo(-.3); sapo(.3); anima.push(t => { pend.rotation.z = Math.sin(t * 1.5) * .35; });
    for (let k = 0; k < 4; k++) { const cs = new T.Group(); cs.position.set(-6.8 + k * 1.1, 0, -4 + (k % 2) * .4); g.add(cs); mk(cx(.8, .9 + (k % 2) * .3, .7), '#f4a6c8', 0, .5, 0, cs); mk(cone(.62, .5, 4), '#d86a9a', 0, 1.2 + (k % 2) * .3, 0, cs, 0, Math.PI / 4); mk(cx(.2, .22, .04), LUZ('#ffe08a'), 0, .6, .36, cs); }
    /* o moinho: chalé com telhado de telha, janelinha acesa, vigas sobre reboco e base de pedra; a roda ao lado */
    const mo = new T.Group(); mo.position.set(1.8, 0, 3.6); mo.rotation.y = Math.PI; g.add(mo);
    mk(cx(2.6, .8, 2), '#8a8478', 0, .4, 0, mo); mk(cx(2.6, 1.8, 2), '#efe3c8', 0, 1.7, 0, mo); for (const x of [-1.2, 0, 1.2]) mk(cx(.12, 1.8, .05), '#4a2e1a', x, 1.7, 1.02, mo);
    const tl = new T.Shape(); tl.moveTo(-1.6, 0); tl.lineTo(1.6, 0); tl.lineTo(0, 1.6); tl.closePath(); mk(new T.ExtrudeGeometry(tl, { depth: 2.3, bevelEnabled: false }), '#b4552e', 0, 2.6, -1.15, mo); mk(cx(.4, .45, .05), LUZ('#ffcf7a'), 0, 3.15, 1.17, mo);
    const rd = new T.Group(); rd.position.set(1.7, 1.4, .3); mo.add(rd); mk(G0('rodaM', () => new T.TorusGeometry(1.25, .08, 8, 30)), '#5a3a22', 0, 0, 0, rd, 0, Math.PI / 2); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; mk(cx(.06, .42, 2.4), '#7a5030', 0, Math.sin(a) * 1.1, Math.cos(a) * 1.1, rd, a); } anima.push(t => { rd.rotation.x = t * .8; });
    /* árvores com rosto: olhos que brilham, nariz largo, dentes grandes e espirais coloridas */
    const arvR = (x, z, ry, h = 3.4) => { const a = new T.Group(); a.position.set(x, 0, z); a.rotation.y = ry; g.add(a); mk(cil(.55, .75, h, 14), '#6a4428', 0, h / 2, 0, a);
      for (let k = 0; k < 3; k++) mk(G0('esp' + k, () => new T.TorusGeometry(.66 - k * .04, .05, 6, 20)), ['#e84a5f', '#ffd23a', '#4fc3f7'][k], 0, .5 + k * .45, 0, a, Math.PI / 2 + .2);
      for (const s of [-1, 1]) { mk(esf(.17), LUZ('#ffe46a'), s * .24, h * .72, .55, a); mk(esf(.08), '#1a0e06', s * .24, h * .72, .7, a); }
      mk(esf(.16), '#8a5a38', 0, h * .62, .66, a); mk(cx(.6, .16, .1), '#ffffff', 0, h * .5, .66, a); mk(cx(.62, .04, .12), '#3a1a0a', 0, h * .5, .66, a);
      for (let k = 0; k < 5; k++) mk(new T.IcosahedronGeometry(.6 + (k % 2) * .2, 0), SM('#2a5a2a', { flatShading: true }), Math.cos(k * 1.3) * .7, h + .2 + (k % 2) * .3, Math.sin(k * 1.3) * .5 - .1, a);
      return a; };
    const a1 = arvR(-1, -3.2, .2), a2 = arvR(4.6, -3.5, -.3, 3.8), a3 = arvR(-3.6, 3.4, Math.PI + .3), a4 = arvR(6.4, 3.3, Math.PI - .2, 3.2);
    anima.push(t => { a1.rotation.z = Math.sin(t * .9) * .03; a3.rotation.z = Math.sin(t * .8 + 1) * .03; });
    /* o tigre de perfil, a ave branca de asas abertas e o leão de juba cheia */
    const listra = pinta(256, 64, x => { x.fillStyle = '#f08a24'; x.fillRect(0, 0, 256, 64); x.fillStyle = '#1a1008'; for (let k = 0; k < 12; k++) x.fillRect(k * 22, 0, 8, 64); });
    const tigre = new T.Group(); tigre.position.set(-.3, 0, 2.1); tigre.rotation.y = Math.PI; g.add(tigre); mk(cap(.32, 1), new T.MeshStandardMaterial({ map: listra, roughness: .6 }), 0, .7, 0, tigre, 0, 0, Math.PI / 2);
    for (const [x, z] of [[-.5, -.2], [-.5, .2], [.5, -.2], [.5, .2]]) mk(cil(.08, .08, .5), '#f08a24', x, .25, z, tigre);
    const ct = new T.Group(); ct.position.set(.85, .95, 0); tigre.add(ct); mk(esf(.3), '#f08a24', 0, 0, 0, ct); mk(esf(.15), '#fff4e0', .2, -.08, 0, ct); { const ol = new T.Group(); ol.position.set(.1, .08, 0); ol.rotation.y = Math.PI / 2; ct.add(ol); olhos(ol, 0, .2, .055, .13, '#7a9a2a'); }
    for (const s of [-1, 1]) mk(cone(.09, .16, 8), '#f08a24', -.05, .28, s * .15, ct); const cauda = mk(cil(.04, .03, .8), '#f08a24', -.95, .95, 0, tigre, 0, 0, .9);
    anima.push(t => { ct.rotation.x = Math.sin(t * 1.4) * .15; cauda.rotation.x = Math.sin(t * 3) * .4; });
    const ave = new T.Group(); ave.position.set(2, 1.3, -2.2); g.add(ave); mk(cil(.25, .3, 1.3, 10), '#5a3a22', 0, -.65, 0, ave); mk(esf(.26), '#ffffff', 0, .25, 0, ave).scale.set(1, 1.2, .9); const ca = new T.Group(); ca.position.set(0, .62, .08); ave.add(ca); mk(esf(.15), '#ffffff', 0, 0, 0, ca); mk(cone(.06, .24, 8), '#ffd23a', 0, -.03, .2, ca, Math.PI / 2); olhos(ca, .04, .1, .035, .07);
    const asas = []; for (const s of [-1, 1]) { const w = new T.Group(); w.position.set(s * .2, .3, 0); ave.add(w); const p = mk(new T.CircleGeometry(.55, 16, 0, Math.PI), SM('#ffffff', { side: T.DoubleSide }), s * .5, 0, 0, w, 0, 0, s < 0 ? Math.PI / 2 : -Math.PI / 2); asas.push(w); }
    anima.push(t => { asas[0].rotation.z = Math.sin(t * 3) * .3; asas[1].rotation.z = -Math.sin(t * 3) * .3; });
    const leao = new T.Group(); leao.position.set(6.3, 0, -1.9); leao.rotation.y = -.5; g.add(leao); mk(cap(.34, .9), '#d8a050', 0, .7, 0, leao, 0, 0, Math.PI / 2); for (const [x, z] of [[-.45, -.2], [-.45, .2], [.45, -.2], [.45, .2]]) mk(cil(.09, .09, .5), '#d8a050', x, .25, z, leao);
    const cl = new T.Group(); cl.position.set(.85, 1, 0); leao.add(cl); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; mk(esf(.2), '#8a4a1a', 0, Math.sin(a) * .32, Math.cos(a) * .32, cl); } mk(esf(.27), '#e8b060', .08, 0, 0, cl); { const ol = new T.Group(); ol.position.set(.15, .06, 0); ol.rotation.y = Math.PI / 2; cl.add(ol); olhos(ol, 0, .2, .05, .12); }
    anima.push(t => { cl.rotation.z = Math.sin(t * 1.1) * .12; });
    luzS(S2, '#a8c0ff', 6, -5, 3.4, -2, 8); luzS(S2, '#ffcf8a', 8, 1.6, 3.4, 2.4, 9); luzS(S2, '#ffe0a0', 6, 5, 3, -1.5, 8);
    foco(S2, -5.4, 2, -2.6); foco(S2, 1.8, 1.8, 3.6); foco(S2, -.3, 1, 2.1); foco(S2, 2, 1.6, -2.2); foco(S2, 6.3, 1, -1.9); }

  /* ===== sala 5: o túnel giratório ===== */
  { const S2 = sala(5), g = S2.g;
    const est = pinta(512, 256, (x, w, h) => { const cs = ['#e84a5f', '#ffd23a', '#4fc3f7', '#7ee07e', '#ba68c8', '#ff8a3a']; for (let k = 0; k < 24; k++) { x.fillStyle = cs[k % 6]; x.beginPath(); x.moveTo(k * w / 12 - w, 0); x.lineTo(k * w / 12 - w + w / 24, 0); x.lineTo(k * w / 12 + w / 24, h); x.lineTo(k * w / 12, h); x.fill(); } }, [3, 2]);
    const tub = new T.Group(); g.add(tub); tub.position.y = 1.2;
    mk(new T.CylinderGeometry(2.6, 2.6, SALA + 1, 40, 1, true), new T.MeshStandardMaterial({ map: est, side: T.BackSide, roughness: .6, emissive: '#ffffff', emissiveMap: est, emissiveIntensity: .35 }), 0, 0, 0, tub, 0, 0, Math.PI / 2);
    for (let k = 0; k < 9; k++) mk(G0('anelT', () => new T.TorusGeometry(2.55, .05, 6, 40)), LUZ(['#ffffff', '#ffd23a', '#ff5fa2'][k % 3]), -8 + k * 2, 0, 0, tub, 0, Math.PI / 2);
    anima.push((t, dt) => { tub.rotation.x += dt * 1.1; });
    /* a passarela por onde o barco passa (parada, o mundo é que gira) */
    luzS(S2, '#ffffff', 5, 0, 2.6, 0, 9); foco(S2, 6, 1.2, 0); }

  /* ===== sala 6: um parquinho dentro do parque ===== */
  { const S2 = sala(6), g = S2.g;
    chao(S2, x => { for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { x.fillStyle = (i + j) % 2 ? '#2a1f3a' : '#3a2a52'; x.fillRect(i * 32, j * 32, 32, 32); } });
    const ceu = (x, w, h) => { x.fillStyle = '#120d24'; x.fillRect(0, 0, w, h); for (let k = 0; k < 60; k++) { x.fillStyle = ['#ff5fa2', '#ffd23a', '#4fc3f7', '#7ee07e'][k % 4]; x.beginPath(); x.arc(Math.random() * w, Math.random() * h * .8, 3, 0, 7); x.fill(); } };
    fundo(S2, -1, ceu); fundo(S2, 1, ceu);
    /* o palhaço: cartola preta, rosto branco, mangas amarelas, jardineira xadrez, braços abertos */
    const xadrez = pinta(64, 64, x => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { x.fillStyle = (i + j) % 2 ? '#c4242f' : '#2a4fa8'; x.fillRect(i * 16, j * 16, 16, 16); } }, [2, 2]);
    const pal = boneco(g, { x: -5.4, z: -1.8, ry: .5, e: 1.2, roupa: '#ffd23a', manga: '#ffd23a', rosto: '#ffffff', nariz: '#ff2a2a', chapeu: 'cartola', calca: '#2a4fa8' });
    mk(cx(.44, .42, .44), new T.MeshStandardMaterial({ map: xadrez, roughness: .6 }), 0, .72, 0, pal.g); abraco(pal);
    /* as xícaras grandes girando */
    const xc = new T.Group(); xc.position.set(-1.4, 0, -3); g.add(xc); mk(cil(2, 2, .2, 30), '#5ad0e0', 0, .1, 0, xc);
    const xicaraG = new T.LatheGeometry([[0, 0], [.55, .02], [.68, .3], [.72, .7], [.68, .72]].map(([a, b]) => new T.Vector2(a, b)), 24);
    const xs = []; for (let k = 0; k < 3; k++) { const c = new T.Group(); const a = k / 3 * Math.PI * 2; c.position.set(Math.cos(a) * 1.1, .2, Math.sin(a) * 1.1); xc.add(c); mk(xicaraG, SM(['#f4f1ea', '#ffd0e0', '#d0f0ff'][k], { side: T.DoubleSide }), 0, 0, 0, c);
      for (let f = 0; f < 6; f++) { const b = f / 6 * Math.PI * 2; mk(esf(.07), '#2e7d32', Math.cos(b) * .7, .45, Math.sin(b) * .7, c); } mk(G0('asa', () => new T.TorusGeometry(.18, .05, 6, 12)), '#f4f1ea', .78, .4, 0, c); xs.push(c); }
    anima.push(t => { xc.rotation.y = t * .5; xs.forEach((c, k) => { c.rotation.y = -t * 1.6 + k; }); });
    /* a tenda listrada com bandeirolas */
    const tend = pinta(256, 64, x => { for (let k = 0; k < 16; k++) { x.fillStyle = k % 2 ? '#c4242f' : '#ffffff'; x.fillRect(k * 16, 0, 16, 64); } }, [1, 1]);
    mk(new T.CylinderGeometry(1.6, 1.6, 1.8, 24, 1, true), new T.MeshStandardMaterial({ map: tend, side: T.DoubleSide, roughness: .7 }), -4.6, .9, 3.6, g); mk(new T.ConeGeometry(1.8, 1.4, 24), new T.MeshStandardMaterial({ map: tend, roughness: .7 }), -4.6, 2.5, 3.6, g);
    for (let k = 0; k < 12; k++) { const tri = new T.Shape(); tri.moveTo(-.14, 0); tri.lineTo(.14, 0); tri.lineTo(0, -.3); mk(new T.ShapeGeometry(tri), SM(['#ff5fa2', '#ffd23a', '#4fc3f7', '#7ee07e'][k % 4], { side: T.DoubleSide }), -7.5 + k * .55, 3.9 - Math.sin(k / 11 * Math.PI) * .4, 3.2, g); }
    /* o carrossel de lâmpadas douradas */
    const car = new T.Group(); car.position.set(1.6, 0, 3.2); g.add(car); mk(cil(1.5, 1.5, .25, 28), '#f4f1ea', 0, .25, 0, car); mk(cil(.12, .12, 2.4), '#d8a848', 0, 1.4, 0, car); mk(cone(1.7, .9, 28), '#c4242f', 0, 2.9, 0, car);
    const lb = new T.InstancedMesh(esf(.05), LUZ('#ffd98a'), 40), m4 = new T.Matrix4(); for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2; m4.makeTranslation(Math.cos(a) * 1.68, 2.45, Math.sin(a) * 1.68); lb.setMatrixAt(k, m4); } car.add(lb);
    const cav = []; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, c = new T.Group(); c.position.set(Math.cos(a) * 1.1, .9, Math.sin(a) * 1.1); c.rotation.y = -a; car.add(c); mk(cil(.025, .025, 2), '#d8a848', 0, .55, 0, c); mk(cap(.14, .5), ['#f4f1ea', '#ffd0e0', '#d0f0ff'][k % 3], 0, 0, 0, c, 0, 0, Math.PI / 2); mk(esf(.13), ['#f4f1ea', '#ffd0e0', '#d0f0ff'][k % 3], .32, .15, 0, c); cav.push(c); }
    anima.push(t => { car.rotation.y = t * .7; cav.forEach((c, k) => { c.position.y = .9 + Math.sin(t * 2.4 + k) * .18; }); });
    /* a pequena roda-gigante de raios cor-de-rosa iluminados */
    const rg = new T.Group(); rg.position.set(4.4, 2.1, -3.6); g.add(rg); for (const s of [-1, 1]) mk(cil(.06, .08, 2.6), '#d4d5c8', s * .9, -.9, 0, rg, 0, 0, s * .35);
    const rot = new T.Group(); rg.add(rot); mk(G0('rgA', () => new T.TorusGeometry(1.5, .04, 6, 36)), LUZ('#ff8fd0'), 0, 0, 0, rot); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; const r2 = mk(cx(.04, 1.5, .04), LUZ('#ff5fa2'), Math.cos(a) * .75, Math.sin(a) * .75, 0, rot, 0, 0, a + Math.PI / 2);
      const gd = new T.Group(); gd.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0); rot.add(gd); mk(cx(.3, .26, .26), ['#ffd23a', '#4fc3f7', '#7ee07e', '#ff8a3a'][k % 4], 0, -.2, 0, gd); }
    anima.push(t => { rot.rotation.z = t * .45; rot.children.forEach(c => { if (c.isGroup) c.rotation.z = -rot.rotation.z; }); });
    luzS(S2, '#ffd0f0', 7, -4, 3.6, -1, 9); luzS(S2, '#ffe0a0', 7, 1.5, 3.6, 2, 9); luzS(S2, '#ffc0e0', 6, 4.4, 3.6, -2, 8);
    foco(S2, -5.4, 1.6, -1.8); foco(S2, -1.4, .8, -3); foco(S2, 1.6, 1.4, 3.2); foco(S2, 4.4, 2, -3.6); }

  /* ===== sala 7: o palco da banda e as fachadas geométricas ===== */
  { const S2 = sala(7), g = S2.g;
    chao(S2, x => { x.fillStyle = '#1a3d68'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#8dc2d3'; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(i * 64 + 32, j * 64); x.lineTo(i * 64 + 64, j * 64 + 32); x.lineTo(i * 64 + 32, j * 64 + 64); x.lineTo(i * 64, j * 64 + 32); x.fill(); } });
    fundo(S2, -1, (x, w, h) => { x.fillStyle = '#161c27'; x.fillRect(0, 0, w, h); for (let k = 0; k < 30; k++) { x.fillStyle = 'rgba(212,213,200,.8)'; x.fillRect(k * w / 30 + 6, 0, 5, h); } });
    fundo(S2, 1, (x, w, h) => { x.fillStyle = '#f1d3a1'; x.fillRect(0, 0, w, h); });
    /* degraus brilhantes com os músicos de casaca vermelha, calça azul e quepe alto */
    for (let k = 0; k < 3; k++) mk(cx(9, .45, 1), SM(['#d4d5c8', '#e7c870', '#d4d5c8'][k], { metalness: .6, roughness: .25 }), -1, .22 + k * .45, -2 - k * .9, g);
    for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) mk(cx(.06, .04, 1), LUZ('#ffffff'), -5.3 + j * 4.2, .46 + k * .45, -2 - k * .9, g);
    const trompete = () => { const gg = new T.Group(); mk(cone(.08, .4, 12, true), SM('#e7b850', { metalness: .8, roughness: .2 }), 0, -.1, .2, gg, -Math.PI / 2); return gg; };
    for (let k = 0; k < 3; k++) for (let j = 0; j < 4; j++) { const m = boneco(g, { x: -4.4 + j * 2.2 + (k % 2) * .5, y: .45 + k * .45, z: -1.85 - k * .9, ry: .35, e: .85, roupa: '#a03229', calca: '#1a3d68', chapeu: 'quepe', item: j % 2 ? trompete : null }); toca(m, k + j); }
    /* cachos de bolinhas penduradas */
    for (let k = 0; k < 22; k++) { const x = -7 + k * .65, len = .5 + ((k * 37) % 10) / 6; mk(cil(.008, .008, len), '#cfc6a8', x, 5.2 - len / 2, -3 + (k % 3) * .4, g); mk(esf(.12), SM(['#ffffff', '#4a7ad8', '#e7b850'][k % 3], { metalness: .5, roughness: .25 }), x, 5.2 - len, -3 + (k % 3) * .4, g); }
    /* margem oposta: fachadas planas de brinquedo — a torre vermelha com círculo azul, triângulo branco e arco */
    const fach = new T.Group(); fach.position.set(0, 0, 4.4); fach.rotation.y = Math.PI; g.add(fach);
    mk(cx(1.8, 3.2, .3), '#c4242f', -2, 1.6, 0, fach); mk(cil(.55, .55, .1, 28), '#1a3d68', -2, 2.3, .18, fach, Math.PI / 2); mk(cone(1, 1, 3), '#ffffff', -2, 3.7, 0, fach); mk(cil(.5, .5, .05, 20, ), '#161c27', -2, .7, .18, fach, Math.PI / 2);
    const formas = [[cx(1.1, 1.1, .2), '#e7b850'], [cil(.55, .55, .2, 24), '#1a3d68'], [new T.OctahedronGeometry(.6), '#c4242f'], [cx(1, 1, .2), '#8dc2d3']];
    for (let k = 0; k < 8; k++) { const [gg, c] = formas[k % 4]; const o = mk(gg, c, -6.6 + k * 1.7 + (k > 1 ? 1.3 : 0), 1.2 + (k % 2) * 1.6, 0, fach, k % 4 === 1 ? Math.PI / 2 : 0, 0, k % 4 === 3 ? Math.PI / 4 : 0); }
    const est = new T.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? .25 : .6, a = k / 10 * Math.PI * 2 + Math.PI / 2; k ? est.lineTo(Math.cos(a) * r, Math.sin(a) * r) : est.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    for (const x of [1.5, 4.5]) { const s = mk(new T.ExtrudeGeometry(est, { depth: .15, bevelEnabled: false }), LUZ('#ffd23a'), x, 3.6, 0, fach); anima.push(t => { s.rotation.z = t * .6 + x; }); }
    /* lâmpadas no contorno das fachadas */
    const lp = new T.InstancedMesh(esf(.05), new T.MeshBasicMaterial({ toneMapped: false }), 30), m4 = new T.Matrix4(), c4 = new T.Color(); for (let k = 0; k < 30; k++) { m4.makeTranslation(-7.5 + k * .52, 4.3, -.2); lp.setMatrixAt(k, m4); lp.setColorAt(k, c4.set('#fff')); } fach.add(lp);
    anima.push(t => { for (let k = 0; k < 30; k++) lp.setColorAt(k, c4.setHSL((t * .5 + k / 8) % 1, .9, .6)); lp.instanceColor.needsUpdate = true; });
    luzS(S2, '#ffd8c0', 9, -1, 3.8, -1.5, 9); luzS(S2, '#fff0d0', 7, 0, 3.6, 2.6, 9);
    foco(S2, -2, 1.4, -2.6); foco(S2, 2, 2, 4.2); foco(S2, -4.4, 1.2, -1.9); }

  /* ===== sala 8: a despedida e a boca gigante ===== */
  { const S2 = sala(8), g = S2.g;
    chao(S2, x => { x.fillStyle = '#e8e0d0'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#c4b8a0'; for (let k = 0; k < 8; k++) x.fillRect(0, k * 32, 256, 2); });
    const vit = (x, w, h) => { x.fillStyle = '#2a1f36'; x.fillRect(0, 0, w, h); };
    fundo(S2, -1, vit); fundo(S2, 1, vit);
    /* vitrines com bonecos acenando */
    const vitrine = (x, z, lado) => { const v = new T.Group(); v.position.set(x, 0, z); v.rotation.y = lado < 0 ? 0 : Math.PI; g.add(v); mk(cx(2.2, 2.4, .9), '#3a2a50', 0, 1.2, -.45, v); mk(cx(2, 2, .05), SM('#fff0d8', { emissive: '#fff0d8', emissiveIntensity: .4 }), 0, 1.3, -.88, v);
      for (const s of [-1, 1]) mk(cx(.12, 2.5, .12), SM('#e7b850', { metalness: .7, roughness: .3 }), s * 1.1, 1.25, 0, v); mk(cx(2.3, .12, .12), SM('#e7b850', { metalness: .7, roughness: .3 }), 0, 2.45, 0, v);
      return v; };
    const cor2 = ['#c4242f', '#2a4fa8', '#2e7d32', '#ffd23a', '#ba68c8'];
    [[-6, -3.6, -1], [-2.8, -3.6, -1], [3.4, -3.6, -1], [-5.2, 3.6, 1], [5.6, 3.6, 1]].forEach(([x, z, l], k) => { const v = vitrine(x, z, l); for (let j = 0; j < 2; j++) { const b = boneco(v, { x: -.45 + j * .9, z: -.4, e: .7, roupa: cor2[(k + j) % 5], chapeu: ['gorro', 'cartola', 'lenco', 'quepe'][(k + j) % 4], gorroCor: cor2[(k + j + 2) % 5] }); acena(b, 2.5 + j, k + j); } });
    /* relógios */
    for (const [x, z] of [[-.4, -4.7], [2.2, 4.7]]) { const r = new T.Group(); r.position.set(x, 3.2, z); r.rotation.y = z > 0 ? Math.PI : 0; g.add(r); mk(cil(.5, .5, .1, 28), '#f8e8ca', 0, 0, 0, r, Math.PI / 2); mk(G0('relA', () => new T.TorusGeometry(.5, .05, 6, 28)), SM('#e7b850', { metalness: .7 }), 0, 0, .05, r); const pp = new T.Group(); r.add(pp); mk(cx(.04, .4, .02), '#222', 0, .18, .07, pp); anima.push(t => { pp.rotation.z = -t; }); }
    /* a casa de telhado bem inclinado e o boneco de neve de botões coloridos (margem direita) */
    const ca = new T.Group(); ca.position.set(-1.6, 0, 3.8); ca.rotation.y = Math.PI; g.add(ca); mk(cx(1.6, 1.4, 1.2), '#f4a6c8', 0, .7, 0, ca); const tr = new T.Shape(); tr.moveTo(-1, 0); tr.lineTo(1, 0); tr.lineTo(0, 2); tr.closePath(); mk(new T.ExtrudeGeometry(tr, { depth: 1.4, bevelEnabled: false }), '#7a3aa8', 0, 1.4, -.7, ca); mk(cx(.35, .4, .05), LUZ('#ffe08a'), 0, .8, .62, ca);
    const bn = new T.Group(); bn.position.set(1.4, 0, 2.3); g.add(bn); mk(esf(.55), '#f6f9ff', 0, .55, 0, bn); mk(esf(.4), '#f6f9ff', 0, 1.35, 0, bn); const bc = new T.Group(); bc.position.set(0, 1.95, 0); bn.add(bc); mk(esf(.3), '#f6f9ff', 0, 0, 0, bc); mk(cone(.06, .3, 10), '#ff8a1a', 0, 0, -.32, bc, -Math.PI / 2); for (const s of [-1, 1]) mk(esf(.04), '#111', s * .1, .08, -.25, bc);
    for (let k = 0; k < 4; k++) mk(esf(.07), ['#e84a5f', '#4fc3f7', '#ffd23a', '#7ee07e'][k], 0, .55 + k * .3, -.5 + (k > 1 ? .15 : 0), bn); mk(cil(.2, .2, .3), '#141418', 0, .25, 0, bc); mk(cil(.3, .3, .03), '#141418', 0, .12, 0, bc);
    anima.push(t => { bc.rotation.y = Math.PI + Math.sin(t * 1.3) * .4; });
    /* os cozinheiros de chapéu alto e o bolo de vários andares (margem esquerda) */
    const bolo = new T.Group(); bolo.position.set(.6, 0, -2.2); g.add(bolo); mk(cil(.4, .4, .7), '#6a4a3a', 0, .35, 0, bolo); for (let k = 0; k < 4; k++) { mk(cil(.75 - k * .15, .75 - k * .15, .4, 28), ['#ffd0e0', '#f8e8ca', '#d0f0ff', '#ffd0e0'][k], 0, .9 + k * .4, 0, bolo); mk(G0('cob' + k, () => new T.TorusGeometry(.75 - k * .15, .05, 6, 28)), '#ffffff', 0, 1.1 + k * .4, 0, bolo, Math.PI / 2); }
    mk(cil(.03, .03, .2), '#ffffff', 0, 2.6, 0, bolo); mk(esf(.05), LUZ('#ffcf5a'), 0, 2.74, 0, bolo);
    for (const s of [-1, 1]) { const c = boneco(g, { x: .6 + s * 1.3, z: -2.3, ry: -s * .6, roupa: '#ffffff', calca: '#2a2a2a', chapeu: 'cozinheiro' }); acena(c, 2.6, s); }
    /* o arco preto com bonecos acenando sobre a faixa "VOLTE LOGO" */
    const ar = new T.Group(); ar.position.set(5.6, 0, 0); g.add(ar); for (const s of [-1, 1]) mk(cx(.4, 3.4, .4), '#0e0c12', 0, 1.7, s * 1.6, ar); mk(cx(.5, .5, 3.6), '#0e0c12', 0, 3.4, 0, ar);
    const fx = pinta(512, 96, (x, w, h) => { x.fillStyle = '#f8f0dc'; x.fillRect(0, 0, w, h); x.fillStyle = '#c4242f'; x.font = '900 60px Nunito,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('VOLTE LOGO', w / 2, h / 2 + 3); });
    mk(new T.PlaneGeometry(3.2, .6), new T.MeshBasicMaterial({ map: fx, toneMapped: false }), -.27, 2.85, 0, ar, 0, -Math.PI / 2);
    for (let k = 0; k < 4; k++) { const b = boneco(ar, { x: 0, y: 3.65, z: -1.2 + k * .8, ry: -Math.PI / 2, e: .55, roupa: cor2[k], chapeu: ['gorro', 'cartola', 'quepe', 'lenco'][k] }); acena(b, 3, k); }
    /* a boca gigante: gengiva vinho em arco, quatro dentes curtos e duas presas */
    const bo = new T.Group(); bo.position.set(SALA / 2 + .1, 0, 0); g.add(bo);
    mk(G0('geng', () => new T.TorusGeometry(1.55, .45, 12, 30, Math.PI)), SM('#6a1f3a', { roughness: .5 }), 0, 1.35, 0, bo, 0, Math.PI / 2);
    for (const s of [-1, 1]) mk(cx(.5, 1.4, .9), '#6a1f3a', 0, .7, s * 1.6, bo);
    for (let k = 0; k < 4; k++) mk(cx(.18, .38, .32), '#fbf6ea', -.15, 2.55, -.54 + k * .36, bo);
    for (const s of [-1, 1]) mk(cone(.18, .9, 10), '#fbf6ea', -.15, 2.25, s * 1.05, bo, Math.PI);
    for (const s of [-1, 1]) { mk(esf(.3), '#ffffff', -.1, 3.6, s * .7, bo); mk(esf(.16), '#1a0e06', -.3, 3.6, s * .7, bo); }
    luzS(S2, '#fff0d0', 8, -4, 3.6, -1, 9); luzS(S2, '#ffe0c0', 8, 1, 3.6, 1.5, 9); luzS(S2, '#ff9ac0', 6, 6.5, 3, 0, 8);
    foco(S2, -4, 1.4, -3.4); foco(S2, .6, 1.6, -2.2); foco(S2, 1.4, 1.3, 2.3); foco(S2, 5.6, 3, 0); foco(S2, 8, 2, 0); }

  /* ===== sala 9: de volta ao sol — a bacia com os jatos de água ===== */
  { const S2 = sala(9), g = S2.g; g.position.x = SALA / 2 - 2;
    const bacia = mk(new T.PlaneGeometry(SALA + 6, 9), SM('#2f8f9a', { roughness: .2, emissive: '#0a3a40', emissiveIntensity: .3 }), 0, AG - .02, 0, g, -Math.PI / 2);
    for (const s of [-1, 1]) mk(cx(SALA + 6, .3, .25), '#e0d6c0', 0, .15, s * .95, g);
    for (let k = 0; k < 12; k++) mk(new T.IcosahedronGeometry(1.3 + (k % 3) * .6, 0), SM('#a08a68', { flatShading: true }), -10 + k * 1.9, .5 + (k % 2) * .8, -5.2 - (k % 3) * .6, g, k, k, 0);
    for (let k = 0; k < 8; k++) { mk(cil(.15, .2, 1.6), '#5a3a22', -9 + k * 2.6, .8, 5.6, g); mk(cone(1.3, 3, 9), SM('#1f5a32', { flatShading: true }), -9 + k * 2.6, 3, 5.6, g); }
    /* os jatos finos e inclinados dos dois lados */
    const NJ = 14, gotas = new T.InstancedMesh(esf(.05), SM('#e8fbff', { transparent: true, opacity: .85, emissive: '#bfefff', emissiveIntensity: .4 }), NJ * 2 * 10), m4 = new T.Matrix4(); g.add(gotas);
    anima.push(t => { let n = 0; for (let j = 0; j < NJ; j++) for (const s of [-1, 1]) { const x0 = -9 + j * 1.4; for (let k = 0; k < 10; k++) { const f = ((t * .9 + k / 10 + j * .13) % 1); m4.makeTranslation(x0 + f * .6, AG + Math.sin(f * Math.PI) * 1.6, s * (2.6 - f * 1.5)); gotas.setMatrixAt(n++, m4); } } gotas.instanceMatrix.needsUpdate = true; });
    foco(S2, 0, 1, -3); foco(S2, 6, 1, 3); }

  /* ================= o encanto: cada cena cheia de doces gigantes, flores que brilham, luzinhas e um céu colorido ================= */
  (function encanto() {
    const CORES = { entrada: ['#ff4fa3', '#ffd23a', '#5ad1ff', '#b46bff'], fabrica: ['#ff5fa8', '#ffd23a', '#6fdcff', '#ff8a3a'], aldeia: ['#ff7aa8', '#ffe066', '#8be37a', '#7ab8ff'],
      mina: ['#ff4f6a', '#ffb03a', '#5ae0ff', '#c46bff'], floresta: ['#7aff9a', '#ff6fd1', '#5ae0ff', '#ffe066'], tunel: ['#ff4fa3', '#5ad1ff', '#ffd23a', '#b46bff'],
      parque: ['#ff4f8a', '#ffd23a', '#4fd8ff', '#a66bff'], banda: ['#ff5a5a', '#ffd23a', '#5ab0ff', '#7aff9a'], despedida: ['#ff9ac0', '#9ad8ff', '#ffe08a', '#c79aff'], saida: ['#ff7aa8', '#ffe066', '#7ab8ff', '#b46bff'] };
    const QTD = { entrada: { pir: 8, ben: 3, cog: 16, flor: 60, doce: 44, vaga: 50, estrela: 18 },
      fabrica: { pir: 14, ben: 8, cog: 4, flor: 36, doce: 64, estrela: 16 },
      aldeia: { pir: 9, ben: 3, cog: 6, flor: 120, doce: 34, estrela: 14, vaga: 24 },
      mina: { cristal: 70, cog: 10, doce: 30, flor: 12 },
      floresta: { pir: 6, cog: 34, flor: 100, doce: 24, vaga: 70, estrela: 12 },
      tunel: {},
      parque: { pir: 14, ben: 5, flor: 44, doce: 56, balao: 20, estrela: 14 },
      banda: { pir: 9, ben: 3, flor: 34, doce: 44, balao: 24, estrela: 16, presente: 8 },
      despedida: { pir: 9, ben: 8, flor: 34, doce: 54, presente: 16, estrela: 18 },
      saida: { pir: 7, flor: 90, ben: 2 } };
    if (P.leve) for (const k in QTD) for (const j in QTD[k]) QTD[k][j] = Math.round(QTD[k][j] * .55);   /* no celular, um pouco menos */
    const M4 = () => new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V1 = new T.Vector3(), V2 = new T.Vector3();
    const mat = (x, y, z, rx, ry, rz, sx, sy = sx, sz = sx) => M4().compose(V1.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), V2.set(sx, sy, sz));
    function inst(geo2, m, lista, pai, cores, solto) { if (!lista.length) return null; const im = new T.InstancedMesh(geo2, m, lista.length);
      lista.forEach((mm, k) => { im.setMatrixAt(k, mm); if (cores) im.setColorAt(k, cores[k]); }); if (solto) im.frustumCulled = false; pai.add(im); return im; }
    const BRILHO = () => new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
    const C = c => new T.Color(c);

    /* geometrias únicas */
    const gDisco = G0('disco', () => { const q = new T.CylinderGeometry(1, 1, .14, 40); q.rotateX(Math.PI / 2); return q; });
    const gPau = G0('pau', () => { const q = new T.CylinderGeometry(.045, .045, 1, 8); q.translate(0, .5, 0); return q; });
    const gBen = G0('ben', () => { const p2 = []; for (let k = 0; k <= 10; k++) p2.push(new T.Vector3(0, k * .1, 0)); for (let k = 1; k <= 12; k++) { const a = k / 12 * Math.PI; p2.push(new T.Vector3(.22 - Math.cos(a) * .22, 1 + Math.sin(a) * .22, 0)); } return new T.TubeGeometry(new T.CatmullRomCurve3(p2), 60, .065, 10); });
    const gChap = G0('chap', () => new T.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2));
    const gHaste = G0('haste', () => { const q = new T.CylinderGeometry(.5, .7, 1, 8); q.translate(0, .5, 0); return q; });
    const gTulipa = G0('tulipa', () => { const q = new T.ConeGeometry(1, 1.3, 7, 1, true); q.rotateX(Math.PI); q.translate(0, .65, 0); return q; });
    const gMiolo = G0('miolo', () => new T.SphereGeometry(1, 10, 8));
    const gEstrela = G0('estrela', () => { const s = new T.Shape(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + Math.PI / 2, r = k % 2 ? .45 : 1; k ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const q = new T.ExtrudeGeometry(s, { depth: .25, bevelEnabled: false }); q.translate(0, 0, -.125); return q; });
    const gFio = G0('fio', () => { const q = new T.CylinderGeometry(.008, .008, 1, 4); q.translate(0, .5, 0); return q; });
    const gBola = G0('bola', () => new T.SphereGeometry(1, 16, 12));
    const gCaixa = G0('caixa', () => new T.BoxGeometry(1, 1, 1));
    const gCristal = G0('cristal', () => new T.OctahedronGeometry(1, 0));

    /* texturas */
    const TX = {};
    const texPir = (a, b) => TX['p' + a + b] || (TX['p' + a + b] = pinta(256, 256, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.translate(w / 2, h / 2); x.lineCap = 'round';
      x.strokeStyle = b; x.lineWidth = 17; x.beginPath(); for (let t = 0; t < 30; t += .05) x.lineTo(Math.cos(t) * t * 4.1, Math.sin(t) * t * 4.1); x.stroke();
      x.strokeStyle = '#ffffff'; x.lineWidth = 5; x.beginPath(); for (let t = .4; t < 29; t += .05) x.lineTo(Math.cos(t) * (t * 4.1 + 10), Math.sin(t) * (t * 4.1 + 10)); x.stroke(); x.setTransform(1, 0, 0, 1, 0, 0);
      const gr = x.createRadialGradient(w * .34, h * .3, 4, w * .34, h * .3, w * .5); gr.addColorStop(0, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }));
    const texBen = pinta(64, 64, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8243a'; x.beginPath(); x.moveTo(0, 0); x.lineTo(w * .45, 0); x.lineTo(w, h * .55); x.lineTo(w, h); x.lineTo(w * .55, h); x.lineTo(0, h * .45); x.fill(); x.fillStyle = '#e8243a'; x.beginPath(); x.moveTo(0, h * .9); x.lineTo(w * .1, h); x.lineTo(0, h); x.fill(); }, [14, 1]);
    const texPinta = pinta(128, 64, (x, w, h) => { x.fillStyle = '#c8c8c8'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; for (let k = 0; k < 14; k++) { x.beginPath(); x.arc((k * 37) % w, 8 + (k * 23) % (h * .55), 4 + k % 3 * 2, 0, 7); x.fill(); } });
    const texBrilho = pinta(256, 64, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); for (let k = 0; k < 90; k++) { const px = Math.random() * w, py = Math.random() * h, r = 1 + Math.random() * 2.2; const gr = x.createRadialGradient(px, py, 0, px, py, r * 3); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(px - r * 3, py - r * 3, r * 6, r * 6); } }, [6, 1]);
    const mBrilhoAgua = new T.MeshBasicMaterial({ map: texBrilho, color: '#a8ecff', transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: .75, toneMapped: false });
    anima.push((t, dt) => { texBrilho.offset.x -= dt * .05; texBrilho.offset.y = Math.sin(t * .4) * .1; });
    const mPau = SM('#fbf6ee', { roughness: .35 }), mBen = new T.MeshStandardMaterial({ map: texBen, roughness: .28, emissive: '#ffffff', emissiveMap: texBen, emissiveIntensity: .35 });
    const mHaste = SM('#3da35a', { roughness: .6 }), mCaule = SM('#f6eedc', { roughness: .6 });

    function ceu(pal, rnd) { return pinta(1024, 512, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#22104a'); gr.addColorStop(.5, '#311664'); gr.addColorStop(1, '#162a6e'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 12; k++) { const px = rnd() * w, py = rnd() * h, r = 90 + rnd() * 200, c = C(pal[k % 4]); const g2 = x.createRadialGradient(px, py, 0, px, py, r);
        g2.addColorStop(0, `rgba(${c.r * 255 | 0},${c.g * 255 | 0},${c.b * 255 | 0},.42)`); g2.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g2; x.fillRect(px - r, py - r, r * 2, r * 2); }
      for (let k = 0; k < 7; k++) { const px = rnd() * w, py = rnd() * h; x.strokeStyle = pal[k % 4]; x.globalAlpha = .45; x.lineWidth = 7; x.beginPath(); for (let t = 0; t < 14; t += .08) x.lineTo(px + Math.cos(t) * t * 6, py + Math.sin(t) * t * 6); x.stroke(); }
      x.globalAlpha = 1;
      for (let k = 0; k < 700; k++) { x.fillStyle = `rgba(255,255,255,${.3 + rnd() * .7})`; const s = rnd() < .9 ? 1.5 : 3; x.fillRect(rnd() * w, rnd() * h, s, s); }
      for (let k = 0; k < 40; k++) { const px = rnd() * w, py = rnd() * h, r = 6 + rnd() * 12; x.fillStyle = 'rgba(255,255,240,.95)'; x.beginPath(); x.moveTo(px, py - r); x.lineTo(px + r * .18, py - r * .18); x.lineTo(px + r, py); x.lineTo(px + r * .18, py + r * .18); x.lineTo(px, py + r); x.lineTo(px - r * .18, py + r * .18); x.lineTo(px - r, py); x.lineTo(px - r * .18, py - r * .18); x.fill(); }
      x.globalCompositeOperation = 'source-over'; }); }
    function bandeirinhas(pal) { return pinta(1024, 80, (x, w, h) => { x.clearRect(0, 0, w, h);
      for (let fila = 0; fila < 2; fila++) { const y0 = 6 + fila * 34; x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 2; x.beginPath();
        for (let px = 0; px <= w; px += 4) x.lineTo(px, y0 + Math.sin(px / w * Math.PI * 6 + fila) * 6); x.stroke();
        for (let k = 0; k < 40; k++) { const px = k * w / 40 + fila * 12, yy = y0 + Math.sin(px / w * Math.PI * 6 + fila) * 6; x.fillStyle = pal[(k + fila) % 4]; x.beginPath(); x.moveTo(px, yy); x.lineTo(px + 22, yy); x.lineTo(px + 11, yy + 26); x.fill();
          x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.arc(px + 11, yy + 9, 3, 0, 7); x.fill(); } } }); }

    const _c = new T.Box3(), _a = new T.Vector3(), _z = new T.Vector3();
    for (const S2 of salas) {
      const nome = S2.nome, q = QTD[nome], pal = CORES[nome], g = S2.g; if (!q) continue;
      let semente = 7919 * (S2.i + 3); const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
      const teto = nome === 'mina' ? 3.3 : 5.2, comParede = nome !== 'tunel' && nome !== 'saida';
      const X0 = nome === 'saida' ? -10 : -7.5, X1 = nome === 'saida' ? 11 : 7.5, ZMAX = nome === 'saida' ? 4.3 : 4.65;
      /* o que já existe na cena: nada de doce em cima dos bonecos */
      g.updateWorldMatrix(true, true); const obst = [];
      g.traverse(o => { if (!o.isMesh || o.isInstancedMesh) return; const b = new T.Box3().setFromObject(o); const sz = b.getSize(_a); if (Math.max(sz.x, sz.z) > 6.5 || (sz.y < .05 && b.max.y < .12)) return; obst.push(b); });
      const ocup = [];
      const livre = (x, z, r, y0, y1, chao2 = true) => { if (chao2) for (const o of ocup) if (Math.hypot(o.x - x, o.z - z) < o.r + r) return false;
        _a.set(x - r, y0, z - r); _z.set(x + r, y1, z + r); g.localToWorld(_a); g.localToWorld(_z); _c.makeEmpty(); _c.expandByPoint(_a); _c.expandByPoint(_z);
        for (const b of obst) if (b.intersectsBox(_c)) return false; return true; };
      const acha = (z0, z1, r, y0, y1, chao2 = true) => { for (let k = 0; k < 40; k++) { const x = X0 + rnd() * (X1 - X0), s = rnd() < .5 ? -1 : 1, z = s * (z0 + rnd() * (z1 - z0));
        if (livre(x, z, r, y0, y1, chao2)) { if (chao2) ocup.push({ x, z, r }); return { x, z, s }; } } return null; };
      const cor = k => C(pal[k % 4]);

      /* céu pintado no teto, bandeirinhas no alto das paredes e brilhinhos na água */
      if (comParede && nome !== 'mina') mk(G0('ceuP', () => new T.PlaneGeometry(SALA + 1, 10.4)), new T.MeshBasicMaterial({ map: ceu(pal, rnd), color: '#e6e6e6' }), 0, teto - .03, 0, g, Math.PI / 2);
      if (comParede) { const bt = bandeirinhas(pal); for (const s of [-1, 1]) mk(G0('band', () => new T.PlaneGeometry(SALA + .6, 1.1)), new T.MeshBasicMaterial({ map: bt, transparent: true, toneMapped: false, side: T.DoubleSide }), 0, teto - .62, s * 4.83, g, 0, s < 0 ? 0 : Math.PI); }
      /* as paredes do fim da sala também ganham o céu colorido, e a passagem vira um portal de luzinhas */
      if (comParede) { const mf = new T.MeshBasicMaterial({ map: ceu(pal, rnd), color: '#d8d8d8' });
        for (const xe of [-1, 1]) { const xp = xe * (SALA / 2 + .18), ry = xe < 0 ? Math.PI / 2 : -Math.PI / 2;
          for (const s of [-1, 1]) mk(G0('fimL' + teto, () => new T.PlaneGeometry(3.75, teto)), mf, xp, teto / 2, s * 3.17, g, 0, ry);
          mk(G0('fimT' + teto, () => new T.PlaneGeometry(2.6, teto - 2.78)), mf, xp, (teto + 2.78) / 2, 0, g, 0, ry); } }
      if (nome !== 'saida') mk(G0('brA', () => new T.PlaneGeometry(SALA + .6, 1.5)), mBrilhoAgua, 0, AG + .015, 0, g, -Math.PI / 2);

      /* luzinhas: na mureta do canal e penduradas em guirlanda nas paredes (piscam em roda) */
      const lp = []; const lc = [];
      for (const s of [-1, 1]) for (let x = -8; x <= 8.01; x += .36) { lp.push(mat(x, .35, s * .93, 0, 0, 0, .05)); lc.push(cor(lp.length)); }
      if (comParede) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const xa = -8 + k * 16 / 3; for (let j = 0; j <= 16; j++) { const f = j / 16, x = xa + f * 16 / 3; lp.push(mat(x, teto - .5 - Math.sin(f * Math.PI) * .55, s * 4.7, 0, 0, 0, .065)); lc.push(cor(lp.length)); } }
      if (comParede) for (const xe of [-1, 1]) { const xp = xe * (SALA / 2 + .12);
        for (const s of [-1, 1]) for (let y = .45; y < 2.7; y += .3) { lp.push(mat(xp, y, s * 1.33, 0, 0, 0, .06)); lc.push(cor(lp.length)); }
        for (let z = -1.33; z <= 1.34; z += .3) { lp.push(mat(xp, 2.75, z, 0, 0, 0, .06)); lc.push(cor(lp.length)); } }
      const lamp = inst(esf(1), BRILHO(), lp, g, lc);
      if (lamp) { let passo = 0, ac = 0; anima.push((t, dt) => { if (!g.visible) return; ac += dt; if (ac < .28) return; ac = 0; passo++; const c3 = new T.Color();
        for (let k = 0; k < lp.length; k++) { lamp.setColorAt(k, (k + passo) % 5 === 0 ? c3.set('#ffffff') : c3.set(pal[(k + (passo >> 1)) % 4])); } lamp.instanceColor.needsUpdate = true; }); }

      /* pirulitos gigantes no fundo, virados para o barco */
      if (q.pir) { const pares = [[pal[0], '#ffffff'], [pal[2], pal[1]]]; const discos = [[], []], paus = [];
        for (let k = 0; k < q.pir; k++) { const r = .38 + rnd() * .42, hp = 1.4 + rnd() * 2.2; const p = acha(3.3, ZMAX - r * .3, r * .7, 0, hp + r); if (!p) continue;
          paus.push(mat(p.x, 0, p.z, 0, 0, 0, 1, hp, 1)); discos[k % 2].push(mat(p.x, hp + r * .85, p.z, rnd() * .3 - .15, (rnd() - .5) * 1.1, rnd() * 6, r)); }
        pares.forEach((pp, k) => { const tx = texPir(pp[0], pp[1]); inst(gDisco, new T.MeshStandardMaterial({ map: tx, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: .55, roughness: .25 }), discos[k], g); });
        inst(gPau, mPau, paus, g); }

      /* bengalas doces */
      if (q.ben) { const L = []; for (let k = 0; k < q.ben; k++) { const e = 1 + rnd() * 1.3; const p = acha(1.7, ZMAX - .3, .3, 0, e * 1.45); if (!p) continue; L.push(mat(p.x, 0, p.z, 0, rnd() * 6.28, (rnd() - .5) * .15, e)); } inst(gBen, mBen, L, g); }

      /* cogumelos que brilham */
      if (q.cog) { const hs = [], cs = [], cc = []; for (let k = 0; k < q.cog; k++) { const e = rnd() < .3 ? .9 + rnd() * .9 : .25 + rnd() * .4; const p = acha(1.25, ZMAX - .2, .3 * e + .05, 0, e * 1.1); if (!p) continue;
          hs.push(mat(p.x, 0, p.z, 0, 0, 0, .18 * e, .8 * e, .18 * e)); cs.push(mat(p.x, .78 * e, p.z, (rnd() - .5) * .2, rnd() * 6, (rnd() - .5) * .2, .42 * e, .3 * e, .42 * e)); cc.push(cor(k)); }
        inst(gHaste, mCaule, hs, g); inst(gChap, new T.MeshBasicMaterial({ map: texPinta, toneMapped: false }), cs, g, cc); }

      /* flores: baixinhas na beira e gigantes perto da parede */
      if (q.flor) { const hs = [], ts = [], tc = [], mi = []; for (let k = 0; k < q.flor; k++) { const gig = rnd() < .22, h2 = gig ? 1.1 + rnd() * .9 : .25 + rnd() * .45, cab = gig ? .28 + rnd() * .14 : .09 + rnd() * .05;
          const p = gig ? acha(2.6, ZMAX - .2, cab, 0, h2 + cab) : acha(1.2, ZMAX - .1, cab * .8, 0, h2 + cab); if (!p) continue;
          const inc = (rnd() - .5) * .25; hs.push(mat(p.x, 0, p.z, inc, 0, 0, gig ? .07 : .03, h2, gig ? .07 : .03)); ts.push(mat(p.x, h2 * Math.cos(inc) - cab * .2, p.z + Math.sin(inc) * h2, 0, rnd() * 6, 0, cab)); tc.push(cor(k + (gig ? 1 : 0)));
          mi.push(mat(p.x, h2 * Math.cos(inc) + cab * .45, p.z + Math.sin(inc) * h2, 0, 0, 0, cab * .35)); }
        inst(gHaste, mHaste, hs, g); inst(gTulipa, new T.MeshBasicMaterial({ toneMapped: false, side: T.DoubleSide }), ts, g, tc); inst(gMiolo, LUZ('#fff3a0'), mi, g); }

      /* balas e jujubas na beira do canal */
      if (q.doce) { const L = [], cc = []; for (let k = 0; k < q.doce; k++) { const e = .09 + rnd() * .1; const p = acha(1.14, 2.4, e, 0, e); if (!p) continue; L.push(mat(p.x, 0, p.z, 0, rnd() * 6, 0, e, e * 1.2, e)); cc.push(cor(k)); }
        inst(gChap, new T.MeshStandardMaterial({ roughness: .15, emissive: '#2a2a2a' }), L, g, cc); }

      /* cristais coloridos (na mina): no chão, nas paredes e pendurados no teto */
      if (q.cristal) { const L = [], cc = []; for (let k = 0; k < q.cristal; k++) { const e = .12 + rnd() * .22, alto = e * (2.2 + rnd() * 1.6); let p;
          if (k % 3 === 2) { p = acha(1.4, ZMAX, e, teto - alto * 2, teto, false); if (!p) continue; L.push(mat(p.x, teto - alto * .9, p.z, Math.PI + (rnd() - .5) * .4, rnd() * 6, (rnd() - .5) * .4, e, alto, e)); }
          else { p = acha(1.3, ZMAX, e, 0, alto * 2); if (!p) continue; L.push(mat(p.x, alto * .7, p.z, (rnd() - .5) * .5, rnd() * 6, (rnd() - .5) * .5, e, alto, e)); }
          cc.push(cor(k)); }
        inst(gCristal, new T.MeshBasicMaterial({ toneMapped: false, transparent: true, opacity: .88 }), L, g, cc); }

      /* presentes empilhados */
      if (q.presente) { const L = [], cc = [], fitas = []; for (let k = 0; k < q.presente; k++) { const e = .35 + rnd() * .35; const p = acha(2.2, ZMAX - .3, e * .75, 0, e * 2); if (!p) continue; const ry = rnd() * 1.5;
          L.push(mat(p.x, e / 2, p.z, 0, ry, 0, e)); cc.push(cor(k)); fitas.push(mat(p.x, e / 2, p.z, 0, ry, 0, e * 1.02, e * 1.02, e * .16), mat(p.x, e / 2, p.z, 0, ry, 0, e * .16, e * 1.02, e * 1.02));
          if (rnd() < .5) { const e2 = e * .6; L.push(mat(p.x, e + e2 / 2, p.z, 0, ry + .5, 0, e2)); cc.push(cor(k + 1)); fitas.push(mat(p.x, e + e2 / 2, p.z, 0, ry + .5, 0, e2 * 1.02, e2 * 1.02, e2 * .16)); } }
        inst(gCaixa, new T.MeshStandardMaterial({ roughness: .4, emissive: '#222222' }), L, g, cc); inst(gCaixa, SM('#ffe07a', { metalness: .5, roughness: .3, emissive: '#5a4400' }), fitas, g); }

      /* estrelas penduradas no céu, girando devagar */
      if (q.estrela && comParede) { const L = [], fios = [], cc = [], dados = []; for (let k = 0; k < q.estrela; k++) { const e = .16 + rnd() * .24, y = teto - .9 - rnd() * 1.1, x = X0 + rnd() * (X1 - X0), z = (rnd() * 2 - 1) * 4.2;
          if (!livre(x, z, e, y - e, teto, false)) continue; dados.push({ x, y, z, e, f: rnd() * 6 }); L.push(mat(x, y, z, 0, 0, 0, e)); fios.push(mat(x, y + e, z, 0, 0, 0, 1, teto - y - e, 1)); cc.push(cor(k)); }
        const im = inst(gEstrela, BRILHO(), L, g, cc, true); inst(gFio, LUZ('#fff6d8'), fios, g);
        if (im) anima.push(t => { if (!g.visible) return; dados.forEach((d, k) => im.setMatrixAt(k, mat(d.x, d.y + Math.sin(t * .9 + d.f) * .06, d.z, 0, t * .7 + d.f, 0, d.e))); im.instanceMatrix.needsUpdate = true; }); }

      /* balões flutuando */
      if (q.balao) { const dados = [], cc = []; for (let k = 0; k < q.balao; k++) { const e = .2 + rnd() * .14, y = 2.2 + rnd() * (teto - 3.2); const p = acha(1.6, ZMAX - .3, e, y - 1, y + e, false); if (!p) continue; dados.push({ x: p.x, y, z: p.z, e, f: rnd() * 6 }); cc.push(cor(k)); }
        const bl = inst(gBola, new T.MeshStandardMaterial({ roughness: .18, metalness: .1, emissive: '#303030' }), dados.map(d => mat(d.x, d.y, d.z, 0, 0, 0, d.e, d.e * 1.18, d.e)), g, cc, true);
        const fi = inst(gFio, LUZ('#ffffff'), dados.map(d => mat(d.x, d.y - 1.1, d.z, 0, 0, 0, 1, 1, 1)), g, null, true);
        if (bl) anima.push(t => { if (!g.visible) return; dados.forEach((d, k) => { const yy = d.y + Math.sin(t * 1.3 + d.f) * .12, xx = d.x + Math.sin(t * .7 + d.f) * .06; bl.setMatrixAt(k, mat(xx, yy, d.z, 0, 0, Math.sin(t + d.f) * .1, d.e, d.e * 1.18, d.e)); fi.setMatrixAt(k, mat(xx, yy - d.e * 1.15 - 1, d.z, 0, 0, 0, 1, 1, 1)); }); bl.instanceMatrix.needsUpdate = fi.instanceMatrix.needsUpdate = true; }); }

      /* vaga-lumes */
      if (q.vaga) { const dados = []; for (let k = 0; k < q.vaga; k++) dados.push({ x: X0 + rnd() * (X1 - X0), y: .5 + rnd() * 2.6, z: (rnd() < .5 ? -1 : 1) * (1.3 + rnd() * 3.2), f: rnd() * 6, v: .4 + rnd() * .6 });
        const vg = inst(esf(1), LUZ('#d8ff7a'), dados.map(d => mat(d.x, d.y, d.z, 0, 0, 0, .035)), g, null, true);
        anima.push(t => { if (!g.visible) return; dados.forEach((d, k) => { const pisca = .02 + .025 * (Math.sin(t * 3 * d.v + d.f) * .5 + .5); vg.setMatrixAt(k, mat(d.x + Math.sin(t * d.v + d.f) * .5, d.y + Math.sin(t * d.v * 1.3 + d.f) * .3, d.z + Math.cos(t * d.v * .8 + d.f) * .3, 0, 0, 0, pisca)); }); vg.instanceMatrix.needsUpdate = true; }); }
    }
  })();

  /* posições das luzes e dos focos, já no sistema do interior */
  for (const s2 of salas) { s2.g.updateMatrix(); for (const p of s2.focos) { p.applyMatrix4(s2.g.matrix); focos.push({ p, i: s2.i }); } for (const sp of s2.spots) { sp.p.applyMatrix4(s2.g.matrix); spots.push(Object.assign(sp, { sala: s2.i })); } }

  /* a água escura nas curvas entre as salas (no escuro, refletindo a luz que vem das portas) */
  { const N = 900, posA = [], idx = []; const q = new T.Vector3(), tg = new T.Vector3(); for (let i = 0; i <= N; i++) { const u = i / N; curva.getPointAt(u, q); curva.getTangentAt(u, tg); for (const s of [-1, 1]) posA.push(q.x - tg.z * .82 * s, AG - .035, q.z + tg.x * .82 * s); }
    for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } const gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(posA, 3)); gg.setIndex(idx); gg.computeVertexNormals();
    dentroG.add(new T.Mesh(gg, SM('#0a2028', { roughness: .3, side: T.DoubleSide }))); }

  /* só 4 lâmpadas de verdade lá dentro: elas vão para as cenas mais perto do barco (mais leve no celular) */
  const POOL = [0, 1, 2, 3].map(() => { const l = new T.PointLight('#ffffff', 0, 9, 1.2); dentroG.add(l); return l; });

  /* ================= o barco-tronco ================= */
  const barco = new T.Group(); dentroG.add(barco);
  (function montaBarco() {
    const casco = SM('#6a4024', { roughness: .85 });
    const veios = new T.MeshStandardMaterial({ roughness: .8, map: tex(128, 128, (x, w, h) => { x.fillStyle = '#c08a50'; x.fillRect(0, 0, w, h);
      for (let i = 6; i > 0; i--) { x.strokeStyle = i % 2 ? '#8a5a30' : '#d8a868'; x.lineWidth = 5; x.beginPath(); x.ellipse(w / 2, h / 2, i * 9, i * 7, .3, 0, 7); x.stroke(); }
      x.strokeStyle = '#6a4324'; x.lineWidth = 3; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(w / 2, h / 2); const a = i / 7 * 6.28; x.lineTo(w / 2 + Math.cos(a) * 60, h / 2 + Math.sin(a) * 60); x.stroke(); } x.fillStyle = '#3a2414'; x.fillRect(0, h * .82, w, 8); }) });
    mk(cx(1.05, .7, 4.2), casco, 0, AG + .2, 0, barco); mk(cx(.85, .42, 3.9), SM('#3c2415'), 0, AG + .46, 0, barco);
    for (const s of [-1, 1]) mk(cx(.1, .55, 4.2), SM('#4f3018'), s * .54, AG + .38, 0, barco);
    mk(G0('proa', () => new T.CircleGeometry(.55, 20)), veios, 0, AG + .3, 2.11, barco).scale.set(1, 1.05, 1); mk(G0('proa', () => new T.CircleGeometry(.55, 20)), veios, 0, AG + .3, -2.11, barco, 0, Math.PI);
    const barra = mk(G0('barra', () => new T.TorusGeometry(.42, .04, 8, 18, Math.PI)), SM('#c8c2b2', { metalness: .8, roughness: .25 }), 0, AG + .6, .5, barco, 0, Math.PI / 2, Math.PI / 2);
    for (let i = 0; i < 5; i++) mk(cx(.8, .1, .42), SM('#4a2e1a'), 0, AG + .46, 1.5 - i * .75, barco);
  })();

  /* ================= o passeio ================= */
  let passeio = null, musica = null, salaAtual = -2;
  const EXPO0 = R.toneMappingExposure;
  const _p = new T.Vector3(), _q = new T.Vector3(), _o = new T.Vector3(), _f = new T.Vector3();
  const CEU = new T.Color('#8fc3ea'), ESCURO = new T.Color('#05060b');
  const amb = { fundo: null, fogCor: null, fogD: null, hemi: null, luar: null };

  function tocaMusica() {
    if (!somOn()) return;
    try { if (!musica) { musica = new Audio('montanha-encantada.mp3'); musica.loop = true; musica.preload = 'auto'; }
      musica.volume = 0; musica.currentTime = 0; const pr = musica.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {}
  }
  function paraMusica() { if (musica) { try { musica.pause(); } catch (e) {} } }

  function embarca() {
    if (passeio) return;
    flash(1, 260);
    setTimeout(() => {
      passeio = { u: 0, vista: 'dentro' }; salaAtual = -2;
      tapados.length = 0; for (const o of cena.children) { if (o === dentroG || o === euG || o.isLight || o.isCamera || o === cam) continue; if (o.visible) tapados.push(o); }
      for (const o of tapados) o.visible = false; dentroG.visible = true;
      amb.fundo = cena.background; amb.fogCor = cena.fog.color.getHex(); amb.fogD = cena.fog.density; amb.hemi = P.hemi ? P.hemi.intensity : null; amb.luar = P.luar ? P.luar.intensity : null;
      cena.background = new T.Color('#05060b'); cena.fog.color.set('#05060b'); cena.fog.density = .035;
      raiz.classList.add('nt-andando'); hudMostra(); tocaMusica(); flash(0, 600);
      tone(523, .18, 'sine', .05); setTimeout(() => tone(784, .3, 'sine', .05), 180);
    }, 280);
  }
  function hudMostra() { mostraHud(`<button data-m="vista">📷 ${({ dentro: 'Dentro do barco', fora: 'De fora' })[passeio.vista]}</button><span class="nt-vinfo">🏔️</span><button class="v" data-m="sair">Descer</button>`); }
  function termina() {
    if (!passeio || passeio.fim) return; passeio.fim = 1;
    flash(1, 300);
    setTimeout(() => {
      passeio = null; dentroG.visible = false; for (const o of tapados) o.visible = true; raiz.classList.remove('nt-andando'); mostraHud(''); legEl.classList.remove('on');
      paraMusica(); POOL.forEach(l => { l.intensity = 0; });
      if (amb.fundo !== null) cena.background = amb.fundo; if (amb.fogCor !== null) { cena.fog.color.setHex(amb.fogCor); cena.fog.density = amb.fogD; }
      if (amb.hemi != null && P.hemi) P.hemi.intensity = amb.hemi; if (amb.luar != null && P.luar) P.luar.intensity = amb.luar;
      R.toneMappingExposure = EXPO0; cam.fov = 62; cam.near = .1; cam.up.set(0, 1, 0); cam.updateProjectionMatrix();
      euG.scale.setScalar(1); euB.g.visible = !camO.prim;
      eu.x = MX + EMB.x * S; eu.z = MZ + EMB.z * S + 2.2; eu.y = 0; eu.yaw = 0; camO.yaw = eu.yaw;
      flash(0, 420); legenda('🎉 Que passeio! Quer entrar de novo?'); setTimeout(() => legenda(''), 2800);
    }, 320);
  }

  /* desenha o quadro do passeio; devolve true quando está passeando */
  function quadroPasseio(dt, t) {
    if (!passeio) return false;
    const pe = passeio;
    if (!pe.fim) pe.u += velEm(pe.u) * Math.min(dt, .1) / LEN;
    if (pe.u >= .995) { termina(); return true; }
    const p = pos(pe.u), f = frente(pe.u), si = salaDe(p);
    /* o barco e a criança sentada nele */
    barco.position.set(p.x, Math.sin(t * 1.6) * .025, p.z); barco.rotation.y = Math.atan2(f.x, f.z); barco.rotation.z = Math.sin(t * 1.1) * .01;
    dentroG.updateMatrixWorld(); const mundo = _p.set(p.x, 0, p.z).applyMatrix4(dentroG.matrixWorld);
    euG.scale.setScalar(1); euG.position.set(mundo.x, AG + (P.sentado ? .44 : .2), mundo.z); euG.rotation.y = barco.rotation.y;   /* sentado olhando para a frente, para as cenas */
    /* troca de sala: nome da cena e o clima (escuro lá dentro, claro na saída) */
    if (si !== salaAtual && si >= 0) { salaAtual = si; conta(TITULO[NOMES[si]], 3.6); tone(1046, .07, 'sine', .03); }
    salas.forEach(s2 => { s2.g.visible = Math.abs(s2.i - (salaAtual < 0 ? 0 : salaAtual)) <= 1; });
    const fora = salaAtual === 9;
    const k = Math.min(1, dt * 1.5);
    if (P.hemi) P.hemi.intensity += ((fora ? 1.3 : 1) - P.hemi.intensity) * k;
    if (P.luar) P.luar.intensity += ((fora ? 1.2 : 0) - P.luar.intensity) * k;
    cena.fog.density += ((fora ? .008 : .026) - cena.fog.density) * k; cena.fog.color.lerp(fora ? CEU : ESCURO, k);
    if (cena.background && cena.background.isColor) cena.background.lerp(fora ? CEU : ESCURO, k);
    R.toneMappingExposure += ((fora ? EXPO0 : EXPO0 * 1.05) - R.toneMappingExposure) * k;
    /* as 4 lâmpadas vão para as cenas mais perto do barco */
    const perto = spots.map(s => ({ s, d: Math.hypot(s.p.x - p.x, s.p.z - p.z) })).filter(o => o.d < 14).sort((a, b) => a.d - b.d);
    POOL.forEach((l, i) => { const o = perto[i]; const alvo = o ? o.s.i * Math.max(0, Math.min(1, (14 - o.d) / 6)) : 0; if (o) { l.position.copy(o.s.p); l.color.copy(o.s.cor); l.distance = o.s.dist + 3; } l.intensity += (alvo - l.intensity) * Math.min(1, dt * 4); });
    /* câmera */
    barco.visible = pe.vista !== 'dentro';
    if (pe.vista === 'dentro') {
      euB.g.visible = false;
      const olho = _q.set(p.x + f.x * .4, AG + OLHO, p.z + f.z * .4).applyMatrix4(dentroG.matrixWorld);
      cam.position.copy(olho);
      /* olha para a frente, ao longo do canal, e vira um pouco para a cena que está passando */
      const pf = pos(Math.min(1, pe.u + 6 / LEN)); let ax = pf.x, ay = AG + OLHO * .9, az = pf.z, mk2 = 0;
      for (const fo of focos) { if (fo.i !== salaAtual) continue; const dx = fo.p.x - p.x, dz = fo.p.z - p.z, ad = dx * f.x + dz * f.z; if (ad < .5 || ad > 9) continue; const peso = Math.max(0, 1 - Math.abs(ad - 3.5) / 5); if (peso > mk2) { mk2 = peso; ax = pf.x + (fo.p.x - pf.x) * .55 * peso; az = pf.z + (fo.p.z - pf.z) * .55 * peso; ay = AG + OLHO * .9 + (fo.p.y - AG - OLHO) * .35 * peso; } }
      const al = _f.set(ax, ay, az).applyMatrix4(dentroG.matrixWorld);
      const yaw = Math.atan2(al.x - olho.x, al.z - olho.z) + camO.yaw * .8, d2 = Math.hypot(al.x - olho.x, al.z - olho.z), pit = Math.atan2(al.y - olho.y, d2) + Math.max(-.6, Math.min(.6, (camO.pitch - .2) * .8));
      cam.up.set(0, 1, 0); cam.lookAt(olho.x + Math.sin(yaw) * Math.cos(pit) * 6, olho.y + Math.sin(pit) * 6, olho.z + Math.cos(yaw) * Math.cos(pit) * 6);
      cam.fov = cam.aspect < 1 ? 84 : 65; cam.near = .05;
    } else {
      euB.g.visible = true;
      const pa = pos(Math.max(0, pe.u - 4.5 / LEN)); const al = _o.set(pa.x, AG + 2.3, pa.z).applyMatrix4(dentroG.matrixWorld);
      if (!pe.camFora) { cam.position.copy(al); pe.camFora = 1; } else cam.position.lerp(al, 1 - Math.exp(-dt * 4));
      cam.up.set(0, 1, 0); cam.lookAt(_q.set(p.x + f.x * 2, AG + .9, p.z + f.z * 2).applyMatrix4(dentroG.matrixWorld)); cam.fov = 62; cam.near = .05;
    }
    cam.updateProjectionMatrix();
    /* a música: mais alta dentro, mais baixa no sol */
    if (musica) { const alvoV = somOn() ? (fora ? .4 : .7) : 0; musica.volume = Math.max(0, Math.min(1, musica.volume + (alvoV - musica.volume) * Math.min(1, dt * 1.2))); }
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
    passeio.vista = passeio.vista === 'dentro' ? 'fora' : 'dentro'; passeio.camFora = 0; hudMostra(); });

  acoes.push({ id: 'montanha', p: () => ({ x: MX + EMB.x * S, z: MZ + EMB.z * S }), r: 2.8,
    txt: '🏔️ Entrar na Montanha Encantada', ok: () => !passeio && !P.dentro(), faz: embarca });

  function limite(p) { return false; }
  function trocaCam() { if (!passeio) return false; passeio.vista = passeio.vista === 'dentro' ? 'fora' : 'dentro'; passeio.camFora = 0; hudMostra(); return true; }
  function destroi() { paraMusica(); musica = null; try { st.remove(); hud.remove(); legEl.remove(); } catch (e) {} }

  return { tick, quadroPasseio, trocaCam, limite, destroi,
    ocupado: () => !!passeio,
    get sentado() { return !!passeio; },
    get passeio() { return passeio; },
    _dbg: { tapados, embarca, termina, curva, LEN, G, dentroG, salas, salaDe, NOMES, get musica() { return musica; }, get passeio() { return passeio; }, barco, anima } };
}
