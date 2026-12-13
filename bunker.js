/* Bunker secreto embaixo da toalha do piquenique: TV com câmeras do espaço vigiando alienígenas
   e um quadro de investigação em que todas as pistas levam ao gira-gira. Aberto pelo index.html. */
const CSS = `.bk{position:fixed;inset:0;z-index:9000;background:#000;color:#fff;font-family:inherit;touch-action:none;user-select:none}
.bk canvas{display:block;width:100%;height:100%}
.bk-topo{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:center;pointer-events:none}.bk-topo>*{pointer-events:auto}
.bk-tit{background:rgba(20,30,20,.85);border:2px solid #7dff9a;border-radius:14px;padding:6px 12px;font-weight:900;color:#b9ffc8;font-family:ui-monospace,monospace}
.bk-esp{flex:1}.bk-bt{border:2px solid #fff;background:linear-gradient(135deg,#ff7a2e,#ff3f6d);color:#fff;font:inherit;font-weight:900;font-size:15px;border-radius:999px;padding:9px 16px;cursor:pointer}
.bk-dica{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);background:rgba(10,14,10,.9);border:2px solid #7dff9a;border-radius:16px;padding:10px 16px;max-width:min(560px,90vw);text-align:center;font-weight:700;line-height:1.35;transition:opacity .4s}
.bk-dica b{color:#ffe14a}
.bk-joy{position:absolute;left:18px;bottom:96px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,.12);border:3px solid rgba(255,255,255,.5);display:none}
.bk-joy i{position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:50%;background:#7dff9a}
@media (pointer:coarse){.bk-joy{display:block}}
.bk-loja{position:absolute;inset:0;display:grid;place-items:center;background:rgba(10,5,25,.6);z-index:5}
.bk-lj{font-family:Nunito,system-ui,sans-serif;background:#fff8ec;color:#3a2050;border-radius:22px;padding:16px;width:min(680px,94vw);max-height:calc(100svh - 24px);overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:8px;font-weight:700}.bk-lj h3,.bk-lj p,.bk-ljb{grid-column:1/-1}@media (max-width:520px){.bk-lj{grid-template-columns:1fr}}
.bk-lj h3{margin:0;display:flex;justify-content:space-between;gap:8px;align-items:center}.bk-lj h3 span{background:#2a1650;color:#7dfff0;border-radius:999px;padding:4px 10px;font-size:14px}.bk-lj p{margin:0;font-size:13px;color:#6a5070}
.bk-cl{display:flex;align-items:center;gap:10px;border:3px solid var(--c);border-radius:16px;padding:8px 10px;background:#fff}.bk-cl>b{font-size:34px}.bk-cl>div{flex:1;display:flex;flex-direction:column}.bk-cl small{color:#7a6070;font-size:12px}
.bk-lj button{border:none;border-radius:999px;padding:8px 14px;font:inherit;font-weight:900;background:#8a4dff;color:#fff;cursor:pointer}.bk-lj button:disabled{background:#cfc4d8;cursor:default}
.bk-ljb{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}.bk-ljb button{background:#fff;color:#3a2050;border:2px solid #d8c4ae}
@media (pointer:coarse) and (max-height:520px){
 .bk-joy{left:max(14px,env(safe-area-inset-left));bottom:14px}
 .bk-dica{bottom:12px;font-size:13px;padding:7px 12px;max-width:min(460px,56vw)}
 .bk-lj{width:min(640px,94vw);max-height:calc(100svh - 16px);overflow:auto;padding:10px 12px;gap:6px;display:grid;grid-template-columns:1fr 1fr}
 .bk-lj h3,.bk-lj p,.bk-ljb{grid-column:1/-1}.bk-lj p{font-size:12px}
 .bk-cl{padding:6px 8px;gap:8px}.bk-cl>b{font-size:26px}.bk-cl small{font-size:11px}
 .bk-ljb{position:sticky;bottom:-10px;background:#fff8ec;padding:6px 0}.bk-ljb button{min-height:42px}
}`;

export function abrirBunker({ T, tone = () => {}, ehToque = false, onSair, usuario = 'eu' }) {
  if (!document.getElementById('bkcss')) { const s = document.createElement('style'); s.id = 'bkcss'; s.textContent = CSS; document.head.append(s); }
  const raiz = document.createElement('div'); raiz.className = 'bk'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Bunker secreto');
  raiz.innerHTML = `<div class="bk-topo"><span class="bk-tit">🕵️ BUNKER SECRETO</span><span class="bk-esp"></span><button class="bk-bt" data-loja hidden style="background:linear-gradient(135deg,#ff4fd8,#8a4dff)">🛒 Loja de classes</button><button class="bk-bt" data-s>⬆ Sair pela escada</button></div>
    <div class="bk-dica">Psiu! Você achou o <b>bunker secreto</b> embaixo da toalha. ${ehToque ? 'Use o joystick para andar e arraste para olhar.' : 'Ande com W A S D ou as setas e arraste o mouse para olhar.'} Vá até a <b>TV</b> e o <b>quadro</b>.</div><div class="bk-joy"><i></i></div>`;
  document.body.append(raiz);
  const $ = s => raiz.querySelector(s);
  const R = new T.WebGLRenderer({ antialias: true }); const prQ = globalThis.prAuto ? globalThis.prAuto(R, 1.75) : (R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)), () => {}); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping;
  raiz.prepend(R.domElement); const cv = R.domElement;
  const cam = new T.PerspectiveCamera(70, 1, .05, 60); cam.rotation.order = 'YXZ';
  const tam = () => { R.setSize(raiz.clientWidth, raiz.clientHeight, false); cam.aspect = raiz.clientWidth / Math.max(1, raiz.clientHeight); cam.updateProjectionMatrix(); }; addEventListener('resize', tam); tam();
  const cena = new T.Scene(); cena.background = new T.Color('#0c0f0c'); cena.fog = new T.Fog('#0c0f0c', 8, 18);
  cena.add(new T.HemisphereLight('#d8ffe0', '#2a2018', .9));
  const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .8, ...o });
  const caixa = (w, h, d, m, x, y, z, p = cena) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; };
  const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
  /* sala: 10 x 7, pé-direito 3 */
  const W = 10, D = 7, H = 3;
  const concreto = tex(256, 256, (x, w) => { x.fillStyle = '#6d726a'; x.fillRect(0, 0, w, w); for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? 0 : 255},${Math.random() < .5 ? 0 : 255},0,.05)`; x.fillRect(Math.random() * w, Math.random() * w, 2, 2); } x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
  concreto.wrapS = concreto.wrapT = T.RepeatWrapping; concreto.repeat.set(3, 1);
  const parede = M('#ffffff', { map: concreto });
  caixa(W, .1, D, M('#4a4036'), 0, -.05, 0); caixa(W, .1, D, M('#3a3d38'), 0, H + .05, 0);
  caixa(W, H, .1, parede, 0, H / 2, -D / 2); caixa(W, H, .1, parede, 0, H / 2, D / 2); caixa(.1, H, D, parede, -W / 2, H / 2, 0); caixa(.1, H, D, parede, W / 2, H / 2, 0);
  /* tapete, mesa e cadeira */
  caixa(4, .02, 2.6, M('#7a2b2b'), 0, .01, -1);
  const madeira = M('#7a5232', { roughness: .6 });
  caixa(2.4, .08, 1.1, madeira, -1.2, .78, -2.4); [[-2.3, -2.9], [-.1, -2.9], [-2.3, -1.9], [-.1, -1.9]].forEach(([a, b]) => caixa(.07, .76, .07, madeira, a, .38, b));
  caixa(.5, .06, .5, M('#2f4f2f'), -1.2, .48, -1.5); caixa(.5, .55, .06, M('#2f4f2f'), -1.2, .76, -1.27);
  /* coisas na mesa: rádio, lanterna, mapa da Lua, xícara */
  caixa(.5, .25, .22, M('#3b3b3b'), -2, .95, -2.6); caixa(.5, .02, .4, M('#e8e0c8', { map: tex(128, 96, (x, w, h) => { x.fillStyle = '#e8e0c8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#555'; x.beginPath(); x.arc(64, 48, 36, 0, 7); x.stroke(); x.fillStyle = 'red'; x.font = '20px sans-serif'; x.fillText('✕', 70, 40); }) }), -.6, .83, -2.3);
  const xic = new T.Mesh(new T.CylinderGeometry(.05, .04, .1, 12), M('#eeeeee')); xic.position.set(-1.5, .87, -2.1); cena.add(xic);
  /* luzes do teto que piscam um pouco */
  const lamp = new T.PointLight('#fff1c8', 8, 12, 1.6); lamp.position.set(0, 2.7, 0); cena.add(lamp);
  const lampM = new T.Mesh(new T.CylinderGeometry(.25, .3, .12, 16), M('#fff3c8', { emissive: '#fff0b0', emissiveIntensity: 1.2 })); lampM.position.set(0, 2.92, 0); cena.add(lampM);
  const alerta = new T.PointLight('#ff2a2a', 0, 7, 1.5); alerta.position.set(3.5, 2.6, -3); cena.add(alerta);
  const giroM = new T.Mesh(new T.SphereGeometry(.12, 12, 8), M('#ff3030', { emissive: '#ff0000', emissiveIntensity: 1 })); giroM.position.copy(alerta.position); cena.add(giroM);
  /* TV grande com 4 câmeras do espaço */
  const tvC = document.createElement('canvas'); tvC.width = 1024; tvC.height = 576; const tvX = tvC.getContext('2d');
  const tvT = new T.CanvasTexture(tvC); tvT.colorSpace = T.SRGBColorSpace;
  caixa(3.6, 2.05, .12, M('#151515', { roughness: .3 }), 1.6, 1.65, -3.42);
  const tela = new T.Mesh(new T.PlaneGeometry(3.4, 1.9), new T.MeshBasicMaterial({ map: tvT })); tela.position.set(1.6, 1.65, -3.35); cena.add(tela);
  const luzTV = new T.PointLight('#7dd8ff', 3, 6, 1.5); luzTV.position.set(1.6, 1.6, -2.4); cena.add(luzTV);
  const estrelas = Array.from({ length: 140 }, () => [Math.random(), Math.random(), Math.random()]);
  function alien(x, cx, cy, s, cor, t) {
    x.save(); x.translate(cx, cy); x.scale(s, s);
    x.fillStyle = cor; x.beginPath(); x.ellipse(0, 18, 14, 20, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(0, -8, 20, 17, 0, 0, 7); x.fill();
    x.strokeStyle = cor; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -24); x.lineTo(Math.sin(t * 3) * 4, -36); x.stroke(); x.fillStyle = '#ffef5a'; x.beginPath(); x.arc(Math.sin(t * 3) * 4, -38, 4, 0, 7); x.fill();
    x.fillStyle = '#111'; [-8, 0, 8].forEach((ex, i) => { x.beginPath(); x.ellipse(ex, -9 - (i === 1 ? 3 : 0), i === 1 ? 4.5 : 3.5, i === 1 ? 6 : 5, 0, 0, 7); x.fill(); });
    x.restore();
  }
  function desenhaTV(t) {
    const x = tvX, w = 512, h = 288;
    const cams = [['CAM 1 · LUA, LADO ESCURO', '#5ef2b4'], ['CAM 2 · ÓRBITA', '#b06bff'], ['CAM 3 · CASTELO ???', '#ff6fd8'], ['CAM 4 · GIRA-GIRA', '#ffd23a']];
    cams.forEach(([nome, cor], i) => {
      const ox = (i % 2) * w, oy = Math.floor(i / 2) * h;
      x.save(); x.beginPath(); x.rect(ox, oy, w, h); x.clip();
      x.fillStyle = '#050816'; x.fillRect(ox, oy, w, h);
      for (const [a, b, c] of estrelas) { x.fillStyle = `rgba(255,255,255,${.3 + c * .7})`; x.fillRect(ox + ((a * w + t * 8 * (i + 1)) % w), oy + b * h, 2, 2); }
      if (i === 0) { x.fillStyle = '#9a96a8'; x.beginPath(); x.arc(ox + 140, oy + 330, 220, 0, 7); x.fill(); alien(x, ox + 260 + Math.sin(t * .7) * 120, oy + 140, 1.6, cor, t); alien(x, ox + 380 + Math.sin(t * .5 + 2) * 60, oy + 170, 1.1, cor, t + 1); }
      if (i === 1) { const px = ox + 256 + Math.sin(t * .8) * 170, py = oy + 130 + Math.sin(t * 1.3) * 40; x.fillStyle = '#c9d4e6'; x.beginPath(); x.ellipse(px, py, 70, 18, 0, 0, 7); x.fill(); x.fillStyle = cor; x.beginPath(); x.ellipse(px, py - 12, 30, 20, 0, Math.PI, 0); x.fill(); for (let k = 0; k < 6; k++) { x.fillStyle = (Math.floor(t * 6) + k) % 2 ? '#7ff' : '#f7f'; x.beginPath(); x.arc(px - 50 + k * 20, py + 4, 4, 0, 7); x.fill(); } }
      if (i === 2) { x.fillStyle = '#3a2a60'; for (const [tx, th] of [[150, 120], [220, 170], [300, 140], [360, 110]]) { x.fillRect(ox + tx, oy + h - th, 46, th); x.fillStyle = '#ff6fd8'; x.beginPath(); x.moveTo(ox + tx - 6, oy + h - th); x.lineTo(ox + tx + 23, oy + h - th - 50); x.lineTo(ox + tx + 52, oy + h - th); x.fill(); x.fillStyle = '#3a2a60'; } alien(x, ox + 255, oy + 150 + Math.sin(t * 2) * 6, 1.3, '#b06bff', t); x.fillStyle = '#ffe14a'; x.font = 'bold 30px sans-serif'; x.fillText('👑', ox + 238, oy + 118 + Math.sin(t * 2) * 6); }
      if (i === 3) { x.fillStyle = '#3c8f3c'; x.fillRect(ox, oy + 200, w, 88); x.fillStyle = '#2ec4b6'; x.beginPath(); x.ellipse(ox + 256, oy + 210, 110, 24, 0, 0, 7); x.fill(); x.fillStyle = '#ffd23a'; x.fillRect(ox + 248, oy + 150, 16, 60); x.save(); x.translate(ox + 256, oy + 120 + Math.sin(t * 2) * 8); x.fillStyle = cor; x.font = 'bold 54px sans-serif'; x.textAlign = 'center'; x.fillText('?!', 0, 0); x.restore(); }
      /* chiado, linhas e REC */
      x.fillStyle = 'rgba(255,255,255,.06)'; for (let k = 0; k < h; k += 4) x.fillRect(ox, oy + k, w, 1);
      for (let k = 0; k < 90; k++) { x.fillStyle = `rgba(255,255,255,${Math.random() * .25})`; x.fillRect(ox + Math.random() * w, oy + Math.random() * h, 2, 2); }
      x.fillStyle = '#fff'; x.font = 'bold 20px ui-monospace,monospace'; x.fillText(nome, ox + 14, oy + 28);
      if (Math.floor(t * 2) % 2) { x.fillStyle = '#ff2a2a'; x.beginPath(); x.arc(ox + w - 64, oy + 21, 7, 0, 7); x.fill(); x.fillStyle = '#fff'; x.fillText('REC', ox + w - 52, oy + 28); }
      x.restore(); x.strokeStyle = '#000'; x.lineWidth = 6; x.strokeRect(ox, oy, w, h);
    });
    tvT.needsUpdate = true;
  }
  /* quadro de investigação: fotos P&B de alienígenas, alfinetes e linhas vermelhas até a foto do gira-gira */
  const quadroT = tex(1024, 700, (x, w, h) => {
    x.fillStyle = '#b8864f'; x.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { x.fillStyle = `rgba(${90 + Math.random() * 60},${55 + Math.random() * 40},20,.35)`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    x.strokeStyle = '#5a3a1a'; x.lineWidth = 22; x.strokeRect(0, 0, w, h);
    const fotos = [[150, 140, -.12], [420, 110, .08], [770, 135, -.06], [130, 520, .1], [450, 560, -.08], [800, 520, .12], [890, 330, -.05], [110, 330, .07]];
    const centro = [512, 340];
    function foto(cx, cy, ang, fn, cw = 150, ch = 130, legenda = '') { x.save(); x.translate(cx, cy); x.rotate(ang); x.fillStyle = '#f4f1ea'; x.fillRect(-cw / 2 - 10, -ch / 2 - 10, cw + 20, ch + 40); x.save(); x.beginPath(); x.rect(-cw / 2, -ch / 2, cw, ch); x.clip(); fn(cw, ch); x.restore(); if (legenda) { x.fillStyle = '#222'; x.font = 'bold 17px "Comic Sans MS",cursive'; x.textAlign = 'center'; x.fillText(legenda, 0, ch / 2 + 22); } x.restore(); }
    /* linhas vermelhas primeiro (por baixo das fotos) */
    x.strokeStyle = '#d0141c'; x.lineWidth = 4; for (const [fx, fy] of fotos) { x.beginPath(); x.moveTo(fx, fy - 40); x.quadraticCurveTo((fx + centro[0]) / 2, (fy + centro[1]) / 2 + 20, centro[0], centro[1] - 60); x.stroke(); }
    const pb = (cw, ch, s, i) => { x.fillStyle = ['#3a3a3a', '#555', '#2b2b2b'][i % 3]; x.fillRect(-cw / 2, -ch / 2, cw, ch); for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(255,255,255,${Math.random() * .12})`; x.fillRect(-cw / 2 + Math.random() * cw, -ch / 2 + Math.random() * ch, 2, 2); } alien(x, 0, 0, s, i % 2 ? '#d8d8d8' : '#aaaaaa', i); };
    const nomes = ['VISTO 1', 'NAVE!', 'VISTO 3', '3 OLHOS', 'PEGADA', 'RAIO VERDE', 'LUA ?', 'DE NOITE'];
    fotos.forEach(([fx, fy, a], i) => foto(fx, fy, a, (cw, ch) => pb(cw, ch, 1.6, i), 150, 120, nomes[i]));
    /* foto do centro: o gira-gira (P&B) com círculo vermelho */
    foto(centro[0], centro[1], .02, (cw, ch) => { x.fillStyle = '#6a6a6a'; x.fillRect(-cw / 2, -ch / 2, cw, ch); x.fillStyle = '#9a9a9a'; x.beginPath(); x.ellipse(0, 30, 90, 22, 0, 0, 7); x.fill(); x.fillStyle = '#cfcfcf'; x.fillRect(-8, -40, 16, 70); x.fillStyle = '#444'; for (const sx of [-60, -20, 20, 60]) x.fillRect(sx - 12, 18, 24, 8); }, 210, 170, 'O GIRA-GIRA!!!');
    x.strokeStyle = '#d0141c'; x.lineWidth = 6; x.beginPath(); x.ellipse(centro[0], centro[1] + 5, 150, 125, 0, 0, 7); x.stroke();
    x.fillStyle = '#d0141c'; x.font = 'bold 34px "Comic Sans MS",cursive'; x.textAlign = 'center'; x.fillText('TODAS AS PISTAS LEVAM AQUI!', centro[0], 60);
    /* alfinetes */
    for (const [fx, fy] of fotos.concat([[centro[0], centro[1] - 60]])) { x.fillStyle = '#e2141c'; x.beginPath(); x.arc(fx, fy - 40, 11, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.arc(fx - 3, fy - 44, 3.5, 0, 7); x.fill(); }
  });
  const quadro = new T.Mesh(new T.PlaneGeometry(3, 2.05), new T.MeshStandardMaterial({ map: quadroT, roughness: .9 })); quadro.position.set(-1.8, 1.75, -3.43); cena.add(quadro);
  caixa(3.1, 2.15, .05, M('#5a3a1a'), -1.8, 1.75, -3.47);
  /* estante com latas, prateleira de arquivos e escada de saída */
  for (let i = 0; i < 3; i++) caixa(1.6, .05, .4, madeira, 4.1, .6 + i * .7, 1.5);
  for (let i = 0; i < 9; i++) { const l = new T.Mesh(new T.CylinderGeometry(.08, .08, .22, 12), M(['#c33', '#3a7', '#dd3', '#77c'][i % 4], { metalness: .6, roughness: .3 })); l.position.set(3.5 + (i % 5) * .3, .74 + Math.floor(i / 5) * .7, 1.5); cena.add(l); }
  const escada = new T.Group(); escada.position.set(-4.4, 0, 2.6); cena.add(escada);
  for (const sx of [-.35, .35]) caixa(.07, H, .07, M('#999', { metalness: .7, roughness: .3 }), sx, H / 2, 0, escada);
  for (let i = 0; i < 8; i++) caixa(.7, .05, .05, M('#aaa', { metalness: .7, roughness: .3 }), 0, .3 + i * .35, 0, escada);
  const furo = new T.Mesh(new T.PlaneGeometry(.9, .9), new T.MeshBasicMaterial({ color: '#fff7d6' })); furo.rotation.x = Math.PI / 2; furo.position.set(-4.4, H - .01, 2.6); cena.add(furo);
  const placa = new T.Mesh(new T.PlaneGeometry(1, .3), new T.MeshBasicMaterial({ map: tex(256, 76, (x, w, h) => { x.fillStyle = '#1f7a2f'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = 'bold 40px sans-serif'; x.textAlign = 'center'; x.fillText('⬆ SAÍDA', w / 2, 52); }) })); placa.position.set(-4.4, 2.3, 2.1); placa.rotation.y = Math.PI / 2; cena.add(placa);

  /* ===== loja self-service de classes (paga com os diamantes da Lua) ===== */
  const CLS = [{ id: 'alien', n: 'Alien', ic: '👽', preco: 50, arma: 'Arma alienígena de luz e som', cor: '#5ef2b4' },
    { id: 'ciborgue', n: 'Ciborgue', ic: '🤖', preco: 100, arma: 'Canhão de bolhas nos dois braços', cor: '#7fd8ff' },
    { id: 'feiticeiro', n: 'Feiticeiro', ic: '🧙', preco: 150, arma: 'Cajado com feitiços de luz', cor: '#c39bff' },
    { id: 'anjo', n: 'Anjo', ic: '😇', preco: 200, arma: 'Arco de flechas de luz e asas para voar sem cansar', cor: '#ffe9a0' },
    { id: 'fazendeiro', n: 'Fazendeiro', ic: '🧑‍🌾', preco: 60, arma: 'Planta e colhe na Fazenda da Lua, onde o teto vira chão', cor: '#9fe28a' },
    { id: 'medico', n: 'Médico', ic: '🩺', preco: 80, arma: 'Cura você e os amigos quando os ETs atacam', cor: '#ffb3d6' },
    { id: 'cacador', n: 'Caçador de tesouros', ic: '🗺️', preco: 120, arma: 'Pá, mapa e lanterna para achar baús nos túneis', cor: '#ffcf8a' },
    { id: 'guardiao', n: 'Guardião', ic: '🛡️', preco: 160, arma: 'Lança e escudo para proteger o Templo da Lua', cor: '#ffe27a' }];
  const lsg = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, lss = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const KT = 'lua_cristais_' + usuario, KG = 'lua_gastos_' + usuario, KC = 'lua_classes_' + usuario;
  const saldo = () => Math.max(0, (+lsg(KT, 0) || 0) - (+lsg(KG, 0) || 0));
  { const maq = new T.Group(); maq.position.set(4.62, 0, -1.4); maq.rotation.y = -Math.PI / 2; cena.add(maq);
    caixa(1.3, 2.3, .7, M('#3a1f6e', { roughness: .4, metalness: .3 }), 0, 1.15, 0, maq); caixa(1.36, .16, .76, M('#ff4fd8', { emissive: '#ff2fc0', emissiveIntensity: 1.2 }), 0, 2.36, 0, maq);
    const telaL = tex(256, 320, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#12224a'); g.addColorStop(1, '#2a0f45'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#ffe14a'; x.font = 'bold 30px sans-serif'; x.textAlign = 'center'; x.fillText('LOJA DE', w / 2, 40); x.fillText('CLASSES', w / 2, 74);
      CLS.forEach((c, i) => { const cx = i < 4 ? 8 : 132, cy = 96 + (i % 4) * 56; x.textAlign = 'left'; x.font = '32px "Segoe UI Emoji",sans-serif'; x.fillText(c.ic, cx, cy + 34); x.fillStyle = '#fff'; x.font = 'bold 15px sans-serif'; x.fillText(c.n.split(' ')[0], cx + 40, cy + 22); x.fillStyle = '#7dfff0'; x.fillText('💎 ' + c.preco, cx + 40, cy + 42); x.fillStyle = '#ffe14a'; }); });
    const tl = new T.Mesh(new T.PlaneGeometry(1.05, 1.3), new T.MeshBasicMaterial({ map: telaL })); tl.position.set(0, 1.45, .36); maq.add(tl);
    caixa(.5, .08, .2, M('#2a2730'), 0, .6, .38, maq); const luzL = new T.PointLight('#ff4fd8', 3, 4, 1.5); luzL.position.set(0, 2, 1); maq.add(luzL); }
  let lojaAberta = false;
  function abreLoja() { lojaAberta = true; const tem = lsg(KC, { tem: [], usa: '' }) || { tem: [], usa: '' }; tem.tem = tem.tem || [];
    let el = raiz.querySelector('.bk-loja'); if (!el) { el = document.createElement('div'); el.className = 'bk-loja'; raiz.append(el); }
    el.innerHTML = `<div class="bk-lj"><h3>🛒 Loja de classes <span>💎 ${saldo()} diamantes</span></h3><p>Pegue diamantes na Lua (no chão e dentro das bases alienígenas) e troque aqui por uma classe. Ela aparece quando você voltar para a Lua!</p>
      ${CLS.map(c => { const ja = tem.tem.includes(c.id), usando = tem.usa === c.id; return `<div class="bk-cl" style="--c:${c.cor}"><b>${c.ic}</b><div><strong>${c.n}</strong><small>${c.arma}</small></div>${ja ? (usando ? '<button disabled>✔ Usando</button>' : `<button data-usar="${c.id}">Usar</button>`) : `<button data-comprar="${c.id}" ${saldo() < c.preco ? 'disabled' : ''}>💎 ${c.preco}</button>`}</div>`; }).join('')}
      <div class="bk-ljb">${tem.usa ? '<button data-usar="">Voltar ao lança-bolhas comum</button>' : ''}<button data-fecha>Fechar</button></div></div>`;
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return; const t = lsg(KC, { tem: [], usa: '' }) || { tem: [], usa: '' }; t.tem = t.tem || [];
      if (b.dataset.fecha != null) { el.remove(); lojaAberta = false; return; }
      if (b.dataset.comprar) { const c = CLS.find(x => x.id === b.dataset.comprar); if (!c || saldo() < c.preco || t.tem.includes(c.id)) return; lss(KG, (+lsg(KG, 0) || 0) + c.preco); t.tem.push(c.id); t.usa = c.id; lss(KC, t);
        [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .14, 'triangle', .05), i * 90)); abreLoja(); return; }
      if (b.dataset.usar != null) { t.usa = b.dataset.usar; lss(KC, t); tone(700, .08, 'triangle', .04); abreLoja(); } };
  }

  /* andar e olhar */
  const eu = { x: -3.6, z: 2.4, yaw: Math.atan2(-3.6, 5.8), pitch: .02 }, tec = {}; let joy = { x: 0, y: 0 }, arr = null, vivo = true, raf = 0, ult = performance.now(), dicaAtual = '';
  const kd = e => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; const k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { tec[k] = true; e.preventDefault(); e.stopPropagation(); } if (k === 'e') { e.preventDefault(); e.stopPropagation(); if (perto() === 'saida') sair(); else if (perto() === 'loja' && !lojaAberta) abreLoja(); } if (k === 'escape') { e.preventDefault(); e.stopPropagation(); } };
  const ku = e => { tec[e.key.toLowerCase()] = false; };
  addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
  cv.addEventListener('pointerdown', e => { arr = { x: e.clientX, y: e.clientY, id: e.pointerId }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!arr || arr.id !== e.pointerId) return; eu.yaw -= (e.clientX - arr.x) * .005; eu.pitch = Math.max(-1, Math.min(1, eu.pitch - (e.clientY - arr.y) * .005)); arr.x = e.clientX; arr.y = e.clientY; });
  cv.addEventListener('pointerup', () => { arr = null; });
  const joyEl = $('.bk-joy'), bola = joyEl.querySelector('i'); let jid = null;
  joyEl.addEventListener('pointerdown', e => { jid = e.pointerId; joyEl.setPointerCapture(jid); mv(e); }); joyEl.addEventListener('pointermove', e => { if (e.pointerId === jid) mv(e); });
  const solta = () => { jid = null; joy = { x: 0, y: 0 }; bola.style.transform = ''; }; joyEl.addEventListener('pointerup', solta); joyEl.addEventListener('pointercancel', solta);
  function mv(e) { const r = joyEl.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } joy = { x, y }; bola.style.transform = `translate(${x * 30}px,${y * 30}px)`; }
  $('[data-s]').addEventListener('click', () => sair());
  $('[data-loja]').addEventListener('click', () => abreLoja());
  function perto() { if (Math.hypot(eu.x - 3.9, eu.z + 1.4) < 1.6) return 'loja'; if (Math.hypot(eu.x - 1.6, eu.z + 3) < 2.2) return 'tv'; if (Math.hypot(eu.x + 1.8, eu.z + 3) < 2.2) return 'quadro'; if (Math.hypot(eu.x + 4.4, eu.z - 2.6) < 1.3) return 'saida'; return ''; }
  const DICAS = {
    tv: '📺 <b>Câmeras do espaço!</b> Tem alienígenas rondando a Lua... e um <b>castelo</b> com um rei de coroa 👑. A câmera 4 está vigiando o <b>gira-gira</b> do parque!',
    quadro: '🕵️ <b>Quadro de investigação:</b> fotos de alienígenas ligadas por linhas vermelhas... e <b>todas as pistas levam ao GIRA-GIRA!</b> Será que é por ele que se chega até eles?',
    loja: ehToque ? '🛒 <b>Loja de classes!</b> Toque no botão 🛒 lá em cima para trocar diamantes 💎 da Lua por uma classe.' : '🛒 <b>Loja de classes!</b> Aperte <b>E</b> (ou o botão 🛒 lá em cima) para trocar diamantes 💎 da Lua por uma classe. São 8: 👽 🤖 🧙 😇 🧑‍🌾 🩺 🗺️ 🛡️',
    saida: ehToque ? '⬆ Toque no botão laranja lá em cima para subir a escada e voltar ao piquenique.' : '⬆ Aperte <b>E</b> (ou o botão lá em cima) para subir a escada e voltar ao piquenique.'
  };
  function laco(t) {
    if (!vivo) return; raf = requestAnimationFrame(laco); const dt = Math.min(.05, (t - ult) / 1000); ult = t;
    const fw = (tec.w || tec.arrowup ? 1 : 0) - (tec.s || tec.arrowdown ? 1 : 0) - joy.y, vira = (tec.a || tec.arrowleft ? 1 : 0) - (tec.d || tec.arrowright ? 1 : 0) - joy.x * .8;
    eu.yaw += vira * 2 * dt; const v = Math.max(-1, Math.min(1, fw)) * 2.4 * dt;
    eu.x = Math.max(-W / 2 + .4, Math.min(W / 2 - .4, eu.x - Math.sin(eu.yaw) * v)); eu.z = Math.max(-D / 2 + .5, Math.min(D / 2 - .4, eu.z - Math.cos(eu.yaw) * v));
    if (eu.x > -2.6 && eu.x < .2 && eu.z < -1.6) eu.z = -1.6; /* não entra na mesa */
    cam.position.set(eu.x, 1.55, eu.z); cam.rotation.set(eu.pitch, eu.yaw, 0);
    const s = t / 1000; desenhaTV(s); lamp.intensity = 8 + (Math.random() < .02 ? -5 : 0); alerta.intensity = Math.max(0, Math.sin(s * 4)) * 6; giroM.material.emissiveIntensity = .3 + Math.max(0, Math.sin(s * 4));
    const p = perto(); $('[data-loja]').hidden = p !== 'loja'; if (p !== dicaAtual) { dicaAtual = p; if (p) { $('.bk-dica').innerHTML = DICAS[p]; tone(p === 'saida' ? 500 : 760, .08, 'triangle', .04); } }
    prQ(dt); R.render(cena, cam);
  }
  raf = requestAnimationFrame(laco); tone(180, .4, 'sawtooth', .03);
  function destroi() { vivo = false; cancelAnimationFrame(raf); removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('resize', tam);
    cena.traverse(o => { o.geometry?.dispose?.(); [].concat(o.material || []).forEach(m => { m.map?.dispose?.(); m.dispose?.(); }); }); R.dispose(); R.forceContextLoss(); raiz.remove(); }
  function sair() { if (!vivo) return; tone(620, .12, 'triangle', .04); destroi(); onSair && onSair(); }
  return { destroi, sair };
}
