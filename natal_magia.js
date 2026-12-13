/* A magia da Vila do Natal: o brilho das luzes (bloom), milhares de luzinhas quentes, a pista de patinação ao ar livre,
   duendes de verdade que conversam (com a IA da família) e o Papai Noel. Carregado pelo natal.js. */
const CSS = `
.mg-conv{position:absolute;left:0;right:0;margin:0 auto;bottom:max(16px,env(safe-area-inset-bottom));width:min(600px,94vw);z-index:7;background:linear-gradient(180deg,rgba(58,24,14,.94),rgba(30,12,8,.94));border:3px solid #e8c77a;border-radius:22px;padding:12px 14px 14px;color:#fff3dc;font:800 18px Nunito,system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5)}
.mg-conv h4{margin:0 0 6px;font-size:15px;color:#ffd98a;display:flex;align-items:center;gap:8px}.mg-conv h4 button{margin-left:auto}
.mg-conv p{margin:0 0 10px;font-size:23px;line-height:1.3;min-height:30px}
.mg-ops{display:flex;flex-wrap:wrap;gap:8px}
.mg-conv button{border:none;border-radius:999px;padding:11px 16px;min-height:48px;font:900 18px Nunito,system-ui,sans-serif;background:#ffd36a;color:#3a1206;cursor:pointer}
.mg-conv button.tc{background:#7a2a1a;color:#fff;font-size:15px;min-height:36px;padding:6px 12px}
.mg-conv .pt span{display:inline-block;animation:mgP 1s infinite}.mg-conv .pt span:nth-child(2){animation-delay:.2s}.mg-conv .pt span:nth-child(3){animation-delay:.4s}
@keyframes mgP{0%,100%{opacity:.25}50%{opacity:1}}`;

export function criaMagia(P) {
  const { T, R, cena, cam, raiz, tone } = P;
  const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Y = V(0, 1, 0);
  const rng = seed => { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; };
  const r1 = rng(777);
  const st = document.createElement('style'); st.textContent = CSS; raiz.append(st);
  const tex = (w, h, f, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; return t; };
  const mesh = (geo, mat, x = 0, y = 0, z = 0, pai = null, sombra = false) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); if (sombra) { m.castShadow = true; m.receiveShadow = true; } if (pai) pai.add(m); return m; };

  /* ================= o brilho das luzes (bloom) ================= */
  const bloom = (() => { const gl2 = R.capabilities.isWebGL2, fl = R.extensions.has('EXT_color_buffer_float') || R.extensions.has('EXT_color_buffer_half_float'); if (!gl2 || !fl) return null;
    const quadCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quadCena = new T.Scene(), quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; quadCena.add(quad);
    const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
    const brilho = new T.ShaderMaterial({ uniforms: { t: { value: null }, limiar: { value: 1.0 }, joelho: { value: .5 } }, vertexShader: VS, toneMapped: false, depthTest: false, depthWrite: false,
      fragmentShader: 'uniform sampler2D t; uniform float limiar, joelho; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv).rgb; float l = max(c.r, max(c.g, c.b)); float s = clamp(l - limiar + joelho, 0., 2. * joelho); s = s * s / (4. * joelho + 1e-4); float w = max(s, l - limiar) / max(l, 1e-4); gl_FragColor = vec4(min(c * w, vec3(30.)), 1.); }' });
    const borra = new T.ShaderMaterial({ uniforms: { t: { value: null }, dir: { value: new T.Vector2() } }, vertexShader: VS, toneMapped: false, depthTest: false, depthWrite: false,
      fragmentShader: 'uniform sampler2D t; uniform vec2 dir; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv).rgb * .2270270270; c += texture2D(t, vUv + dir * 1.3846153846).rgb * .3162162162; c += texture2D(t, vUv - dir * 1.3846153846).rgb * .3162162162; c += texture2D(t, vUv + dir * 3.2307692308).rgb * .0702702703; c += texture2D(t, vUv - dir * 3.2307692308).rgb * .0702702703; gl_FragColor = vec4(c, 1.); }' });
    const final = new T.ShaderMaterial({ uniforms: { t: { value: null }, b0: { value: null }, b1: { value: null }, b2: { value: null }, b3: { value: null }, forca: { value: .9 } }, vertexShader: VS, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D t, b0, b1, b2, b3; uniform float forca; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv).rgb; vec3 b = texture2D(b0, vUv).rgb * .9 + texture2D(b1, vUv).rgb * .8 + texture2D(b2, vUv).rgb * .75 + texture2D(b3, vUv).rgb * .7; gl_FragColor = vec4(c + b * forca, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    const op = { type: T.HalfFloatType, depthBuffer: false }; let W = 0, H = 0, cenaRT = null; const nv = [];
    const tam = new T.Vector2();
    function ajusta() { R.getDrawingBufferSize(tam); if (tam.x === W && tam.y === H) return; W = tam.x; H = tam.y; if (cenaRT) cenaRT.dispose(); nv.forEach(n => { n.a.dispose(); n.b.dispose(); }); nv.length = 0;
      cenaRT = new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType, samples: matchMedia('(pointer:coarse)').matches ? 2 : 4 }); let w = Math.max(1, W >> 1), h = Math.max(1, H >> 1); for (let k = 0; k < 4; k++) { nv.push({ a: new T.WebGLRenderTarget(w, h, op), b: new T.WebGLRenderTarget(w, h, op), w, h }); w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); } }
    const passa = (mat, alvo) => { quad.material = mat; R.setRenderTarget(alvo); R.render(quadCena, quadCam); };
    function render() { ajusta(); R.setRenderTarget(cenaRT); R.render(cena, cam);
      brilho.uniforms.t.value = cenaRT.texture; passa(brilho, nv[0].a);
      for (let k = 0; k < 4; k++) { const n = nv[k]; if (k > 0) { borra.uniforms.t.value = nv[k - 1].a.texture; borra.uniforms.dir.value.set(0, 0); passa(borra, n.a); }
        borra.uniforms.t.value = n.a.texture; borra.uniforms.dir.value.set(1 / n.w, 0); passa(borra, n.b); borra.uniforms.t.value = n.b.texture; borra.uniforms.dir.value.set(0, 1 / n.h); passa(borra, n.a); }
      final.uniforms.t.value = cenaRT.texture; nv.forEach((n, k) => { final.uniforms['b' + k].value = n.a.texture; }); passa(final, null); }
    function destroi() { if (cenaRT) cenaRT.dispose(); nv.forEach(n => { n.a.dispose(); n.b.dispose(); }); }
    return { render, destroi, final }; })();
  let semBloom = false;
  function render() { if (bloom && !semBloom) { try { bloom.render(); return; } catch (e) { semBloom = true; console.warn('bloom', e); } } R.setRenderTarget(null); R.render(cena, cam); }

  /* ================= luzinhas (pontos que brilham) ================= */
  const LZ = { p: [], c: [], k: [] };
  const QUENTE = ['#ffb347', '#ffcf7a', '#ffd9a0', '#ffc060'], CLASSICA = ['#ff4a2a', '#ffb347', '#3aff6a', '#ffd23a', '#ff7a3a', '#ffcf7a'];
  const _c = new T.Color();
  function luz(x, y, z, cor, k = 2.4) { _c.set(cor); LZ.p.push(x, y, z); LZ.c.push(_c.r * k, _c.g * k, _c.b * k); LZ.k.push(k); }
  function linha(a, b, esp = .3, pal = QUENTE, k = 2.4) { const n = Math.max(1, Math.round(a.distanceTo(b) / esp)); for (let i = 0; i <= n; i++) { const f = i / n; luz(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, a.z + (b.z - a.z) * f, pal[i % pal.length], k); } }
  function varal(a, b, queda = 1, esp = .35, pal = QUENTE, k = 2.4) { const n = Math.max(2, Math.round(a.distanceTo(b) / esp)); for (let i = 0; i <= n; i++) { const f = i / n; luz(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f - Math.sin(f * Math.PI) * queda, a.z + (b.z - a.z) * f, pal[i % pal.length], k); } }
  /* contorno de luz numa casa (telhado, cumeeira, quinas, porta e pingentes) */
  let nCasa = 0;
  function casa(g, w, d, h) { g.updateMatrixWorld(true); const pal = nCasa++ % 4 === 2 ? CLASSICA : QUENTE, L = (x, y, z) => g.localToWorld(V(x, y, z)), rh = Math.min(w, d) * .42, y0 = h + .3, ex = w / 2 + .32, ez = d / 2 + .44;
    for (const s of [-1, 1]) { linha(L(-ex, y0 - .02, s * ez), L(ex, y0 - .02, s * ez), .28, pal); for (const sx of [-1, 1]) linha(L(sx * ex, y0, s * ez), L(sx * ex, y0 + rh, 0), .28, pal); }
    linha(L(-ex, y0 + rh + .04, 0), L(ex, y0 + rh + .04, 0), .28, pal);
    for (const sx of [-1, 1]) linha(L(sx * (w / 2 + .04), .4, d / 2 + .06), L(sx * (w / 2 + .04), h, d / 2 + .06), .3, pal);
    /* moldura da porta (arco) */ for (let i = 0; i <= 22; i++) { const a = i / 22 * Math.PI, p = L(Math.cos(a) * .95, 2.3 + Math.sin(a) * .5, d / 2 + .14); luz(p.x, p.y, p.z, pal[i % pal.length], 2.6); } linha(L(-.95, .1, d / 2 + .14), L(-.95, 2.3, d / 2 + .14), .25, pal); linha(L(.95, .1, d / 2 + .14), L(.95, 2.3, d / 2 + .14), .25, pal);
    /* pingentes de luz pendurados na frente */ for (let x = -ex + .2; x < ex; x += .42) { const comp = .25 + ((x * 7.3) % 1 + 1) % 1 * .55; for (let y = 0; y < comp; y += .12) { const p = L(x, y0 - .1 - y, ez); luz(p.x, p.y, p.z, '#fff2d8', 2); } } }
  /* a árvore grande coberta de luz quente, como na foto */
  function arvoreLuzes(arv, alt = 16.5, raio = 6, y0 = 2.4) { const pos = V(); arv.updateMatrixWorld(true); for (let i = 0; i < 2600; i++) { const f = Math.pow(r1(), .75), y = y0 + .3 + f * (alt - 1.2), r = raio * (1 - (y - y0) / alt) * (.88 + .1 * ((y * 2) % 1)) + .05, a = r1() * Math.PI * 2;
      pos.set(Math.cos(a) * r, y, Math.sin(a) * r); arv.localToWorld(pos); luz(pos.x, pos.y, pos.z, r1() < .1 ? '#ff6a3a' : QUENTE[i % 4], 2.2 + r1() * 1.2); } }
  function pinheiro(x, z, s) { const voltas = 5.5, n = Math.round(60 * s); for (let i = 0; i < n; i++) { const f = i / n, y = s * (1.1 + f * 3.4), r = s * 1.25 * (1 - f) + .1, a = f * voltas * Math.PI * 2; luz(x + Math.cos(a) * r, y, z + Math.sin(a) * r, QUENTE[i % 4], 2.2); } }
  function poste(x, z, h = 4.2) { for (let i = 0; i < 26; i++) { const f = i / 26, a = f * 8 * Math.PI; luz(x + Math.cos(a) * .17, .3 + f * (h - .5), z + Math.sin(a) * .17, QUENTE[i % 4], 2.2); } }
  let pontos = null, corBase = null;
  const disco = tex(64, 64, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.85)'); g.addColorStop(.6, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }, false);
  function montaLuzes() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(LZ.p, 3)); corBase = new Float32Array(LZ.c); g.setAttribute('color', new T.Float32BufferAttribute(LZ.c, 3));
    pontos = new T.Points(g, new T.PointsMaterial({ size: .2, sizeAttenuation: true, vertexColors: true, map: disco, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); pontos.frustumCulled = false; cena.add(pontos); }
  function piscam(t) { if (!pontos) return; const c = pontos.geometry.attributes.color, n = c.count; for (let k = 0; k < 60; k++) { const i = (Math.random() * n) | 0, f = .55 + Math.random() * .6; c.array[i * 3] = corBase[i * 3] * f; c.array[i * 3 + 1] = corBase[i * 3 + 1] * f; c.array[i * 3 + 2] = corBase[i * 3 + 2] * f; } c.needsUpdate = true; }

  /* ================= materiais realistas ================= */
  const cache = {};
  const veludo = c => cache['v' + c] || (cache['v' + c] = new T.MeshPhysicalMaterial({ color: c, roughness: .78, sheen: 1, sheenRoughness: .45, sheenColor: new T.Color(c).lerp(new T.Color('#ffffff'), .45) }));
  const peleM = (c = '#f0c3a2') => cache['p' + c] || (cache['p' + c] = new T.MeshPhysicalMaterial({ color: c, roughness: .52, sheen: .6, sheenRoughness: .5, sheenColor: new T.Color('#ff9a8a'), clearcoat: .06, clearcoatRoughness: .6 }));
  const pelo = cache.pelo = new T.MeshPhysicalMaterial({ color: '#f6f2ea', roughness: 1, sheen: 1, sheenRoughness: .9, sheenColor: new T.Color('#ffffff') });
  const ouro = new T.MeshPhysicalMaterial({ color: '#e7b850', metalness: .95, roughness: .22, clearcoat: .4 });
  const couro = new T.MeshPhysicalMaterial({ color: '#1a1210', roughness: .32, clearcoat: .8, clearcoatRoughness: .25 });
  const couroM = new T.MeshPhysicalMaterial({ color: '#5a3420', roughness: .55, clearcoat: .3 });
  const branco = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: .1, clearcoat: 1 });
  const corada = new T.MeshBasicMaterial({ color: '#ff6a6a', transparent: true, opacity: .22, depthWrite: false });
  const listras = (a, b) => cache['l' + a + b] || (cache['l' + a + b] = (() => { const t = tex(32, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? a : b; x.fillRect(0, i * 8, w, 8); } }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1, 2); return new T.MeshPhysicalMaterial({ map: t, roughness: .85, sheen: .8, sheenColor: new T.Color('#ffffff') }); })());
  const irisTex = c => cache['i' + c] || (cache['i' + c] = tex(64, 64, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 2, w / 2, w / 2, w / 2); g.addColorStop(0, '#000'); g.addColorStop(.3, '#000'); g.addColorStop(.36, c); g.addColorStop(.85, new T.Color(c).multiplyScalar(.55).getStyle()); g.addColorStop(1, '#1a1008'); x.fillStyle = g; x.fillRect(0, 0, w, w); for (let i = 0; i < 40; i++) { x.strokeStyle = 'rgba(255,255,255,.12)'; const a = i / 40 * 6.28; x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * 12, w / 2 + Math.sin(a) * 12); x.lineTo(w / 2 + Math.cos(a) * 28, w / 2 + Math.sin(a) * 28); x.stroke(); } }));
  /* superfície fofinha (pelúcia, barba, pompom): empurra os vértices com um ruído */
  function fofo(geo, amp = .02, freq = 30) { const p = geo.attributes.position, n = geo.attributes.normal, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = Math.sin(v.x * freq + 1.3) * Math.sin(v.y * freq * 1.3 + .7) * Math.sin(v.z * freq * .9 + 2.1); p.setXYZ(i, v.x + n.getX(i) * k * amp, v.y + n.getY(i) * k * amp, v.z + n.getZ(i) * k * amp); } geo.computeVertexNormals(); return geo; }
  /* gorro curvo (cai para trás, como pano de verdade) */
  function gorroCurvo(r0, comp, dobra, segs = 16, lados = 18) { const pos = [], idx = [];
    let p = V(), dir = V(0, 1, 0); const centro = []; for (let i = 0; i <= segs; i++) { const t = i / segs; centro.push(p.clone()); const a = dobra * t; dir.set(0, Math.cos(a), -Math.sin(a)); p.addScaledVector(dir, comp / segs); }
    for (let i = 0; i <= segs; i++) { const t = i / segs, a = dobra * t, r = Math.max(.008, r0 * Math.pow(1 - t, .85)), tg = V(0, Math.cos(a), -Math.sin(a)), b = V(1, 0, 0), nn = V().crossVectors(tg, b);
      for (let k = 0; k <= lados; k++) { const q = k / lados * Math.PI * 2, c = centro[i]; pos.push(c.x + b.x * Math.cos(q) * r + nn.x * Math.sin(q) * r, c.y + b.y * Math.cos(q) * r + nn.y * Math.sin(q) * r, c.z + b.z * Math.cos(q) * r + nn.z * Math.sin(q) * r); } }
    for (let i = 0; i < segs; i++) for (let k = 0; k < lados; k++) { const a = i * (lados + 1) + k, b = a + lados + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); g.userData.ponta = centro[segs]; return g; }
  /* barrado em zigue-zague (gola e barra da túnica do duende) */
  function zigue(r, y, alt, n, fora = 0) { const pos = []; for (let k = 0; k < n; k++) { const a0 = k / n * 6.283, a1 = (k + 1) / n * 6.283, am = (a0 + a1) / 2; pos.push(Math.sin(a0) * r, y, Math.cos(a0) * r, Math.sin(am) * (r + fora), y - alt, Math.cos(am) * (r + fora), Math.sin(a1) * r, y, Math.cos(a1) * r); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g; }
  function olho(pai, x, y, z, r, cor) { const g = new T.Group(); g.position.set(x, y, z); pai.add(g); mesh(new T.SphereGeometry(r, 16, 12), branco, 0, 0, 0, g); const ir = mesh(new T.CircleGeometry(r * .62, 20), new T.MeshPhysicalMaterial({ map: irisTex(cor), roughness: .15, clearcoat: 1 }), 0, 0, r * .985, g); mesh(new T.SphereGeometry(r * .16, 8, 6), new T.MeshBasicMaterial({ color: '#ffffff' }), r * .25, r * .28, r * 1.02, g); return g; }

  /* ================= 🧝 duende realista ================= */
  const OLHOS = ['#3a7ad0', '#3a8a4a', '#7a4a20', '#4a6a8a'], CABELOS = ['#6a3a1a', '#c48a3a', '#3a2010', '#a05a2a'];
  function criaDuende(cor = '#2f7a3a', seed = 0) { const r = rng(seed * 97 + 13 + (cor.charCodeAt(2) || 0)), g = new T.Group(), trim = cor === '#b3141f' || /^#[a-f8-9]/i.test(cor) ? '#2f7a3a' : '#b3141f';
    const ve = veludo(cor), vt = veludo(trim), pe = peleM(['#f0c3a2', '#e8b48e', '#c98a62', '#f6d2b4'][Math.floor(r() * 4)]);
    /* sapatos de bico enrolado, meias listradas */
    const pernas = []; for (const s of [-1, 1]) { const pv = new T.Group(); pv.position.set(s * .09, .5, 0); g.add(pv); pernas.push(pv);
      mesh(new T.CylinderGeometry(.065, .055, .42, 12), listras('#c4242f', '#f6f0e4'), 0, -.22, 0, pv, true);
      const sap = mesh(new T.CapsuleGeometry(.07, .14, 4, 10), couroM, 0, -.46, .05, pv, true); sap.rotation.x = Math.PI / 2; const bico = mesh(new T.TorusGeometry(.05, .025, 6, 10, Math.PI * 1.3), couroM, 0, -.4, .2, pv); bico.rotation.y = Math.PI / 2; mesh(new T.SphereGeometry(.025, 8, 6), ouro, 0, -.33, .2, pv); }
    /* túnica de veludo (em forma de sino), cinto e barrado */
    const tun = mesh(new T.LatheGeometry([V(0, .42), V(.27, .44), V(.25, .55), V(.2, .7), V(.22, .85), V(.21, .95), V(.12, 1.03), V(0, 1.04)].map(v => new T.Vector2(v.x, v.y)), 22), ve, 0, 0, 0, g, true);
    const zz = mesh(zigue(.265, .47, .1, 14, .02), new T.MeshPhysicalMaterial({ color: trim, roughness: .7, sheen: 1, sheenColor: new T.Color('#ffffff'), side: T.DoubleSide }), 0, 0, 0, g);
    mesh(new T.CylinderGeometry(.215, .215, .07, 22), couro, 0, .7, 0, g); const fiv = new T.Group(); fiv.position.set(0, .7, .215); g.add(fiv); for (const [x, y, w, h] of [[0, .028, .09, .014], [0, -.028, .09, .014], [-.04, 0, .014, .07], [.04, 0, .014, .07]]) mesh(new T.BoxGeometry(w, h, .015), ouro, x, y, 0, fiv);
    mesh(zigue(.14, 1.04, .09, 10, .07), new T.MeshPhysicalMaterial({ color: trim, roughness: .7, sheen: 1, side: T.DoubleSide }), 0, 0, 0, g);
    for (let k = 0; k < 3; k++) mesh(new T.SphereGeometry(.018, 8, 6), ouro, 0, .8 + k * .07, .215 + (k === 2 ? -.01 : 0), g);
    /* braços (com mãozinhas) */
    const bracos = []; for (const s of [-1, 1]) { const pv = new T.Group(); pv.position.set(s * .2, .97, 0); g.add(pv); bracos.push(pv); const m = mesh(new T.CapsuleGeometry(.055, .28, 4, 10), ve, 0, -.17, 0, pv, true); mesh(new T.TorusGeometry(.06, .02, 6, 12), vt, 0, -.33, 0, pv).rotation.x = Math.PI / 2; mesh(new T.SphereGeometry(.055, 12, 10), pe, 0, -.39, .01, pv); pv.rotation.z = s * .18; }
    /* cabeça */
    const cab = new T.Group(); cab.position.set(0, 1.2, 0); g.add(cab); const cr = mesh(new T.SphereGeometry(.19, 28, 22), pe, 0, 0, 0, cab, true); cr.scale.set(1, 1.04, .98);
    mesh(new T.SphereGeometry(.1, 16, 12), pe, 0, -.1, .06, cab).scale.set(1.2, .8, 1);
    const corOlho = OLHOS[Math.floor(r() * 4)]; for (const s of [-1, 1]) { const o = olho(cab, s * .066, .025, .145, .034, corOlho); o.rotation.y = s * .18;
      const sb = mesh(new T.TorusGeometry(.04, .008, 6, 12, Math.PI * .8), new T.MeshStandardMaterial({ color: CABELOS[Math.floor(r() * 4)], roughness: .9 }), s * .068, .075, .165, cab); sb.rotation.z = Math.PI * .1 + (s < 0 ? 0 : 0); sb.rotation.x = -.2;
      const bo = mesh(new T.CircleGeometry(.04, 16), corada, s * .1, -.035, .158, cab); bo.rotation.y = s * .55;
      const ore = mesh(new T.ConeGeometry(.045, .2, 10), pe, s * .2, .03, -.02, cab); ore.scale.z = .35; ore.rotation.set(0, s * .4, -s * 1.15); }
    mesh(new T.SphereGeometry(.032, 12, 10), peleM('#eaa088'), 0, -.02, .19, cab);
    const boca = mesh(new T.TorusGeometry(.045, .009, 6, 16, Math.PI), new T.MeshStandardMaterial({ color: '#8a2a2a', roughness: .6 }), 0, -.08, .168, cab); boca.rotation.z = Math.PI;
    const cab2 = CABELOS[Math.floor(r() * 4)], cabM = new T.MeshStandardMaterial({ color: cab2, roughness: .85 }); for (const [x, y, z, s] of [[-.15, .02, -.05, .08], [.15, .02, -.05, .08], [0, .02, -.14, .12], [-.08, .04, -.12, .08], [.08, .04, -.12, .08]]) mesh(fofo(new T.SphereGeometry(s, 12, 10), .012, 60), cabM, x, y, z, cab);
    /* gorro de veludo com barra de pelúcia e guizo */
    const ch = new T.Group(); ch.position.set(0, .1, -.01); ch.rotation.x = -.15; cab.add(ch); const gg = gorroCurvo(.19, .55, 1.6 + r() * .6); mesh(gg, ve, 0, 0, 0, ch, true);
    const brim = mesh(fofo(new T.TorusGeometry(.19, .045, 10, 28), .012, 45), pelo, 0, 0, 0, ch); brim.rotation.x = Math.PI / 2;
    const pt = gg.userData.ponta; mesh(new T.SphereGeometry(.035, 10, 8), ouro, pt.x, pt.y - .02, pt.z, ch);
    g.userData = { chapeu: ch, cab, bracos, pernas, tun, base: 0 }; return g; }
  /* jeito de mexer: parado, andar, acenar, patinar, trabalhar */
  function animaDuende(d, t, modo = 'parado', fase = 0) { const u = d.userData; if (!u.bracos) return; const tt = t + fase, [bE, bD] = u.bracos, [pE, pD] = u.pernas;
    u.cab.rotation.z = Math.sin(tt * .9) * .04; u.tun.scale.set(1, 1 + Math.sin(tt * 2.2) * .01, 1);
    if (modo === 'andar') { const a = Math.sin(tt * 7) * .5; pE.rotation.x = a; pD.rotation.x = -a; bE.rotation.x = -a * .7; bD.rotation.x = a * .7; bE.rotation.z = -.18; bD.rotation.z = .18; d.position.y = Math.abs(Math.sin(tt * 7)) * .04; }
    else if (modo === 'patinar') { const a = Math.sin(tt * 2.6) * .45; pE.rotation.set(0, 0, -Math.max(0, a)); pD.rotation.set(0, 0, Math.max(0, -a)); bE.rotation.z = -.7 - a * .3; bD.rotation.z = .7 - a * .3; bE.rotation.x = bD.rotation.x = 0; d.rotation.z = a * .12; }
    else if (modo === 'acenar') { bD.rotation.z = 2.6 + Math.sin(tt * 9) * .35; bD.rotation.x = 0; bE.rotation.z = -.18; pE.rotation.x = pD.rotation.x = 0; }
    else if (modo === 'trabalhar') { bE.rotation.x = -1.1 + Math.sin(tt * 5) * .25; bD.rotation.x = -1.1 + Math.sin(tt * 5 + 1) * .25; bE.rotation.z = -.1; bD.rotation.z = .1; pE.rotation.x = pD.rotation.x = 0; }
    else if (modo === 'alto') { bE.rotation.z = -2.7 + Math.sin(tt * 2) * .1; bD.rotation.z = 2.7 - Math.sin(tt * 2) * .1; bE.rotation.x = bD.rotation.x = 0; }
    else if (modo === 'varrer') { const a = Math.sin(tt * 3); bE.rotation.x = -.9 + a * .4; bD.rotation.x = -.7 + a * .4; bE.rotation.z = .3; bD.rotation.z = -.3; d.rotation.z = a * .04; }
    else if (modo === 'sino') { bD.rotation.x = -1.2 + Math.abs(Math.sin(tt * 6)) * .6; bD.rotation.z = .2; bE.rotation.z = -.18; }
    else { pE.rotation.x = pD.rotation.x = 0; bE.rotation.x = bD.rotation.x = Math.sin(tt * 1.3) * .04; bE.rotation.z = -.18; bD.rotation.z = .18; } }

  /* ================= 🎅 Papai Noel realista ================= */
  function criaNoel() { const g = new T.Group(), vel = veludo('#a8101c'), pe = peleM('#f2c2a4');
    /* botas de couro com barra de pelúcia */
    for (const s of [-1, 1]) { mesh(new T.CylinderGeometry(.15, .16, .4, 18), couro, s * .18, .2, 0, g, true); const pz = mesh(new T.CapsuleGeometry(.12, .2, 6, 12), couro, s * .18, .08, .1, g, true); pz.rotation.x = Math.PI / 2; mesh(new T.CylinderGeometry(.14, .14, .5, 16), vel, s * .18, .62, 0, g, true);
      const cu = mesh(fofo(new T.TorusGeometry(.16, .055, 10, 22), .015, 40), pelo, s * .18, .41, 0, g); cu.rotation.x = Math.PI / 2; }
    /* casaco de veludo: barrigão, barra de pelúcia, faixa da frente */
    mesh(new T.LatheGeometry([[0, .62], [.5, .62], [.58, .74], [.65, .95], [.63, 1.15], [.56, 1.32], [.47, 1.45], [.3, 1.55], [.14, 1.6], [0, 1.61]].map(([x, y]) => new T.Vector2(x, y)), 32), vel, 0, 0, 0, g, true);
    const barra = mesh(fofo(new T.TorusGeometry(.5, .075, 12, 40), .02, 30), pelo, 0, .63, 0, g); barra.rotation.x = Math.PI / 2;
    const raioEm = y => y < .74 ? .5 + (y - .62) / .12 * .08 : y < .95 ? .58 + (y - .74) / .21 * .07 : y < 1.15 ? .65 - (y - .95) / .2 * .02 : y < 1.32 ? .63 - (y - 1.15) / .17 * .07 : .56 - (y - 1.32) / .13 * .09;
    for (let y = .66; y < 1.12; y += .065) mesh(fofo(new T.SphereGeometry(.07, 12, 10), .012, 60), pelo, 0, y, raioEm(y) + .01, g);
    /* cinto de couro com fivela dourada */
    mesh(new T.CylinderGeometry(.655, .655, .15, 32), couro, 0, .97, 0, g); const fv = new T.Group(); fv.position.set(0, .97, .66); g.add(fv); for (const [x, y, w, h] of [[0, .08, .26, .035], [0, -.08, .26, .035], [-.12, 0, .035, .19], [.12, 0, .035, .19]]) mesh(new T.BoxGeometry(w, h, .03), ouro, x, y, 0, fv); mesh(new T.BoxGeometry(.03, .16, .02), ouro, -.02, 0, .01, fv);
    /* braços, punhos de pelúcia e luvas brancas */
    const bracos = []; for (const s of [-1, 1]) { const pv = new T.Group(); pv.position.set(s * .5, 1.42, 0); g.add(pv); bracos.push(pv); pv.rotation.z = s * .38;
      mesh(new T.CapsuleGeometry(.13, .42, 6, 14), vel, 0, -.28, 0, pv, true); const cf = mesh(fofo(new T.TorusGeometry(.13, .05, 10, 20), .015, 40), pelo, 0, -.55, 0, pv); cf.rotation.x = Math.PI / 2;
      const luva = mesh(new T.SphereGeometry(.11, 16, 12), new T.MeshPhysicalMaterial({ color: '#f8f6f0', roughness: .8, sheen: .6 }), 0, -.66, .02, pv); luva.scale.set(.9, 1.1, .8); const pol = mesh(new T.CapsuleGeometry(.035, .06, 4, 8), luva.material, -s * .08, -.62, .06, pv); pol.rotation.z = s * .8; }
    /* cabeça */
    const cab = new T.Group(); cab.position.set(0, 1.8, .03); cab.scale.setScalar(1.32); g.add(cab); mesh(new T.SphereGeometry(.2, 32, 24), pe, 0, 0, 0, cab, true).scale.set(1, 1.05, .98);
    mesh(new T.SphereGeometry(.055, 18, 14), peleM('#e89a86'), 0, -.01, .195, cab); for (const s of [-1, 1]) { const bo = mesh(new T.SphereGeometry(.06, 14, 10), peleM('#eea292'), s * .095, -.03, .15, cab); bo.scale.set(1, .8, .6);
      const o = olho(cab, s * .068, .045, .155, .03, '#3a6ab0'); o.rotation.y = s * .15; const pal = mesh(new T.SphereGeometry(.033, 14, 10, 0, Math.PI * 2, 0, Math.PI * .45), pe, s * .068, .05, .157, cab); pal.rotation.x = -.35;
      const sob = new T.Group(); sob.position.set(s * .07, .1, .17); cab.add(sob); for (let k = 0; k < 7; k++) { const c = mesh(new T.ConeGeometry(.013, .07, 5), pelo, (k - 3) * .011 * s, Math.sin(k / 6 * Math.PI) * .012, 0, sob); c.rotation.z = -s * (1.1 + k * .08); }
      const lente = mesh(new T.TorusGeometry(.04, .005, 8, 24), ouro, s * .068, .04, .19, cab); mesh(new T.CircleGeometry(.04, 20), new T.MeshPhysicalMaterial({ color: '#ffffff', transmission: 0, transparent: true, opacity: .12, roughness: 0, clearcoat: 1 }), s * .068, .04, .19, cab);
      const haste = mesh(new T.CylinderGeometry(.004, .004, .2, 6), ouro, s * .175, .045, .1, cab); haste.rotation.x = Math.PI / 2; }
    mesh(new T.CylinderGeometry(.004, .004, .045, 6), ouro, 0, .045, .195, cab).rotation.z = Math.PI / 2;
    /* barba, bigode e cabelo: centenas de mechas (uma peça só, para ficar leve) */
    { const mechas = [], q = new T.Quaternion(), m4 = new T.Matrix4(), sc = V(), rr = rng(5);
      const poe = (p, dir, comp, larg) => { q.setFromUnitVectors(V(0, -1, 0), dir.normalize()); sc.set(larg, comp, larg); m4.compose(p, q, sc); mechas.push(m4.clone()); };
      for (let i = 0; i < 260; i++) { const a = (rr() - .5) * 2.4, yy = -.02 - rr() * .16, p = V(Math.sin(a) * .2 * (1 - yy * .3), yy, Math.cos(a) * .19 + .01); const dir = V(Math.sin(a) * .35 + (rr() - .5) * .3, -1, .35 + rr() * .2); poe(p, dir, .3 + rr() * .42 * (1 - Math.abs(a) / 2), .05 + rr() * .03); }
      for (let i = 0; i < 110; i++) { const a = (rr() - .5) * 1.6, p = V(Math.sin(a) * .13, -.16 - rr() * .16, .15 + rr() * .05); poe(p, V((rr() - .5) * .45, -1, .3), .3 + rr() * .3, .055); }
      for (const s of [-1, 1]) for (let i = 0; i < 16; i++) { const p = V(s * .02, -.065, .2); poe(p, V(s * (.9 + rr() * .4), -.35 - rr() * .3, .1), .1 + rr() * .08, .03); }
      for (let i = 0; i < 70; i++) { const a = Math.PI * .55 + rr() * Math.PI * .9, p = V(Math.sin(a) * .2, .02 + rr() * .06, Math.cos(a) * .19); poe(p, V(Math.sin(a) * .3, -1, Math.cos(a) * .3), .12 + rr() * .14, .04); }
      const geo = new T.ConeGeometry(1, 1, 7, 1); geo.translate(0, -.5, 0); const im = new T.InstancedMesh(geo, pelo, mechas.length); const c = new T.Color(); mechas.forEach((m, i) => { im.setMatrixAt(i, m); c.setHSL(.1, .1, .86 + rr() * .12); im.setColorAt(i, c); }); cab.add(im);
      mesh(fofo(new T.SphereGeometry(.2, 24, 18), .018, 40), pelo, 0, -.25, .08, cab).scale.set(1.12, 1.6, .72);
      const bc = mesh(new T.TorusGeometry(.035, .012, 8, 16, Math.PI), new T.MeshStandardMaterial({ color: '#9a3a3a', roughness: .5 }), 0, -.1, .2, cab); bc.rotation.z = Math.PI; }
    /* gorro de veludo, barra e pompom de pelúcia */
    const ch = new T.Group(); ch.position.set(0, .12, -.02); ch.rotation.x = -.2; cab.add(ch); const gg = gorroCurvo(.215, .62, 2.1); mesh(gg, vel, 0, 0, 0, ch, true);
    const bm = mesh(fofo(new T.TorusGeometry(.21, .06, 12, 30), .018, 40), pelo, 0, 0, 0, ch); bm.rotation.x = Math.PI / 2; const pt = gg.userData.ponta; mesh(fofo(new T.SphereGeometry(.085, 16, 12), .02, 50), pelo, pt.x, pt.y - .03, pt.z, ch);
    g.userData = { cab, bracos }; return g; }

  /* ================= ⛸️ pista de patinação ao ar livre (o lago congelado) ================= */
  const npcs = []; let gelo = null, cubo = null;
  function pista(L, gArvore) { const g = new T.Group(); g.position.set(L.x, 0, L.z); cena.add(g); const R0 = L.r + .3, ent = Math.atan2(-L.z, -L.x), gap = .22;
    const bm = new T.MeshPhysicalMaterial({ color: '#f4f1ea', roughness: .4, clearcoat: .5 }), vm = new T.MeshPhysicalMaterial({ color: '#a3162a', roughness: .35, clearcoat: .6 }); const n = 64;
    for (let k = 0; k < n; k++) { const a = (k + .5) / n * Math.PI * 2; let d = Math.atan2(Math.sin(a - ent), Math.cos(a - ent)); if (Math.abs(d) < gap) continue; const x = Math.cos(a) * R0, z = Math.sin(a) * R0;
      const p = mesh(new T.BoxGeometry(R0 * 2 * Math.PI / n + .02, .95, .1), bm, x, .48, z, g, true); p.rotation.y = -a + Math.PI / 2; const t2 = mesh(new T.BoxGeometry(R0 * 2 * Math.PI / n + .03, .09, .16), vm, x, .97, z, g); t2.rotation.y = p.rotation.y; }
    /* arco da entrada */ for (const s of [-1, 1]) { const a = ent + s * (gap + .02), x = Math.cos(a) * R0, z = Math.sin(a) * R0; mesh(new T.CylinderGeometry(.12, .14, 4.4, 12), vm, x, 2.2, z, g, true); poste(L.x + x, L.z + z, 4.4); }
    { const a1 = ent - gap, a2 = ent + gap; varal(V(L.x + Math.cos(a1) * R0, 4.4, L.z + Math.sin(a1) * R0), V(L.x + Math.cos(a2) * R0, 4.4, L.z + Math.sin(a2) * R0), -.6, .2, QUENTE, 3); }
    /* arvorezinha iluminada no meio, e os varais de luz dela até os postes da borda */
    const av = new T.Group(); av.position.set(0, 0, 0); g.add(av); const agul = new T.MeshStandardMaterial({ color: '#1d4a2c', roughness: .9 }); mesh(new T.CylinderGeometry(.22, .3, 1, 10), new T.MeshStandardMaterial({ color: '#4a2c18' }), 0, .5, 0, av, true);
    for (let k = 0; k < 5; k++) { const r = 2.2 * (1 - k / 5.4), y = .8 + k * 1.15; mesh(new T.ConeGeometry(r, 1.9, 16), agul, 0, y + .95, 0, av, true); } arvoreLuzes(av, 7, 2.3, .8);
    const top = V(L.x, 7.4, L.z); luz(top.x, top.y + .3, top.z, '#fff2c8', 6); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; let d = Math.atan2(Math.sin(a - ent), Math.cos(a - ent)); if (Math.abs(d) < gap + .1) continue; const x = Math.cos(a) * (R0 + 1.1), z = Math.sin(a) * (R0 + 1.1);
      mesh(new T.CylinderGeometry(.07, .09, 4.6, 8), new T.MeshStandardMaterial({ color: '#1c1e24', metalness: .6, roughness: .4 }), x, 2.3, z, g, true); varal(top, V(L.x + x, 4.6, L.z + z), 1.1, .32, QUENTE, 2.6); }
    /* placa */ const pl = P.placa('⛸️ PISTA DE PATINAÇÃO', 6, 1, '#123a5a'); const ax = Math.cos(ent) * (R0 + .02), az = Math.sin(ent) * (R0 + .02); pl.position.set(ax, 5, az); pl.lookAt(g.localToWorld(V(ax * 3, 5, az * 3))); g.add(pl);
    /* bancos */ for (const k of [-1, 1]) { const a = ent + k * .7, x = Math.cos(a) * (R0 + 2.2), z = Math.sin(a) * (R0 + 2.2); const b = new T.Group(); b.position.set(x, 0, z); b.rotation.y = -a - Math.PI / 2; g.add(b); mesh(new T.BoxGeometry(2, .1, .5), new T.MeshStandardMaterial({ color: '#7a4a2a' }), 0, .5, 0, b, true); mesh(new T.BoxGeometry(2, .5, .08), new T.MeshStandardMaterial({ color: '#7a4a2a' }), 0, .8, -.24, b, true); for (const s of [-.9, .9]) mesh(new T.BoxGeometry(.08, .5, .5), new T.MeshStandardMaterial({ color: '#1c1e24' }), s, .25, 0, b); }
    P.solidos.push({ x: L.x, z: L.z, r: 2.5 }); return { g, R0, ent }; }
  /* gelo espelhado: reflete as luzes (um retrato do céu e da vila tirado uma vez) */
  function geloEspelho(L, malha) { cubo = new T.WebGLCubeRenderTarget(256, { type: T.HalfFloatType }); const cc = new T.CubeCamera(.5, 260, cubo); cc.position.set(L.x, 1.2, L.z); cena.add(cc); const vis = malha.visible; malha.visible = false; cc.update(R, cena); malha.visible = vis; cena.remove(cc);
    malha.material = new T.MeshPhysicalMaterial({ color: '#bcd6ec', metalness: .55, roughness: .07, envMap: cubo.texture, envMapIntensity: 1.25, clearcoat: 1, clearcoatRoughness: .04 }); gelo = malha; }

  /* ================= 🧝 duendes pela vila (todo mundo vê os mesmos, andando no relógio) ================= */
  const DEF = [
    { n: 'Bolinha', cor: '#2f7a3a', jeito: 'animado e apressado', faz: 'carregando presentes pela praça', rota: { circ: [0, 0, 11, .16] }, item: 'presente' },
    { n: 'Faísca', cor: '#b3141f', jeito: 'trabalhador e engraçado', faz: 'varrendo a neve da rua principal', rota: { ida: [[2.6, 8], [2.6, 40]], v: .55 }, modo: 'varrer', item: 'vassoura' },
    { n: 'Gengibre', cor: '#8a4a1a', jeito: 'carinhoso e calmo', faz: 'vendendo chocolate quente na barraquinha', fixo: [10.5, 9.5, -2.4], modo: 'trabalhar', item: 'barraca' },
    { n: 'Sininho', cor: '#2a4a9a', jeito: 'musical e sorridente', faz: 'tocando sininhos perto da árvore gigante', fixo: [-7.6, 6.4, 2.6], modo: 'sino', item: 'sino' },
    { n: 'Floco', cor: '#2f6a8a', jeito: 'brincalhão', faz: 'montando um boneco de neve', fixo: [-10, -9, .8], modo: 'trabalhar', item: 'boneco' },
    { n: 'Laço', cor: '#7a2a6a', jeito: 'caprichoso e paciente', faz: 'embrulhando presentes numa mesa', fixo: [9, -9.6, -.7], modo: 'trabalhar', item: 'mesa' },
    { n: 'Pinheirinho', cor: '#3a6a2a', jeito: 'sonhador', faz: 'pendurando luzinhas numa casa', fixo: [14, -8.8, -2.5], modo: 'alto' },
    { n: 'Biscoito', cor: '#c4242f', jeito: 'falante e curioso', faz: 'passeando pela rua do leste', rota: { ida: [[8, 2.2], [26, 2.2]], v: .5 } },
    { n: 'Cocada', cor: '#a3162a', jeito: 'corajosa e alegre', faz: 'patinando na pista de gelo', rota: { circ: [40, 14, 8.5, .45] }, modo: 'patinar' },
    { n: 'Tilinha', cor: '#2f7a3a', jeito: 'delicada e gentil', faz: 'patinando na pista de gelo', rota: { circ: [40, 14, 5.2, -.55] }, modo: 'patinar' },
    { n: 'Gelinho', cor: '#2a6a9a', jeito: 'professor de patinação, paciente', faz: 'ensinando a patinar na entrada da pista', fixo: [26.6, 9.4, -1.9] },
    { n: 'Estrelinha', cor: '#d7a640', jeito: 'aventureira', faz: 'convidando para o Parque das Renas', fixo: [-46.5, 1.6, -1.57], modo: 'acenar' }];
  const RESERVA = { oi: ['Oi! Que bom te ver! 👋', 'Olá, amiguinho! 🎄', 'Feliz Natal! ✨', 'Oi oi! Tudo bem? 😊'], falas: [
      ['Você gosta de neve? ❄️', ['❄️ Gosto!', '⛄ Muito!', '🤔 Um pouco']], ['Qual é sua cor favorita? 🎨', ['🔴 Vermelho', '🟢 Verde', '🔵 Azul']], ['Vamos cantar? 🎶 Plim, plim, plim!', ['🎶 Plim plim!', '😂 Que legal!', '👏 Bravo!']],
      ['O Papai Noel adora biscoitos! 🍪', ['🍪 Eu também!', '🥛 E leite!', '😋 Hum!']], ['Você viu as renas? 🦌', ['🦌 Vi!', '❓ Onde?', '😍 Amo renas!']], ['Abrace alguém hoje! 🤗', ['🤗 Vou abraçar!', '❤️ Eu amo!', '👋 Tchau!']]] };
  let conv = null, convEl = null;
  function pegaItem(d, item) { const g = d; if (item === 'presente') { const b = new T.Group(); b.position.set(0, .82, .25); g.add(b); mesh(new T.BoxGeometry(.32, .26, .26), veludo('#c4242f'), 0, 0, 0, b, true); mesh(new T.BoxGeometry(.34, .27, .05), ouro, 0, 0, 0, b); mesh(new T.BoxGeometry(.05, .27, .28), ouro, 0, 0, 0, b); }
    if (item === 'vassoura') { const b = new T.Group(); b.position.set(.12, .55, .28); b.rotation.x = .4; g.add(b); mesh(new T.CylinderGeometry(.015, .015, 1.1, 6), couroM, 0, .1, 0, b); mesh(new T.ConeGeometry(.12, .3, 10), new T.MeshStandardMaterial({ color: '#c8a050', roughness: 1 }), 0, -.5, 0, b); }
    if (item === 'sino') { const b = mesh(new T.ConeGeometry(.07, .12, 12, 1, true), ouro, .22, .55, .22, g); b.rotation.x = Math.PI; }
    if (item === 'barraca') { const b = new T.Group(); b.position.set(0, 0, .75); g.add(b); const mad = new T.MeshStandardMaterial({ color: '#7a4a2a', roughness: .8 }); mesh(new T.BoxGeometry(1.8, .9, .6), mad, 0, .45, 0, b, true); mesh(new T.BoxGeometry(1.9, .06, .7), new T.MeshStandardMaterial({ color: '#e8d8b8' }), 0, .92, 0, b);
      for (const s of [-1, 1]) mesh(new T.CylinderGeometry(.04, .04, 1.6, 8), mad, s * .85, 1.6, -.2, b); const tol = mesh(new T.BoxGeometry(2.1, .08, 1.1), veludo('#a3162a'), 0, 2.4, 0, b, true); tol.rotation.x = .25;
      for (let k = 0; k < 4; k++) mesh(new T.CylinderGeometry(.05, .04, .1, 12), new T.MeshPhysicalMaterial({ color: '#f4efe4', clearcoat: 1 }), -.5 + k * .33, .99, .1, b);
      const pl = P.placa('☕ CHOCOLATE QUENTE', 1.9, .32, '#5a2a10'); pl.position.set(0, 2.15, .52); b.add(pl); d.userData.barraca = b; }
    if (item === 'boneco') { const b = new T.Group(); b.position.set(.9, 0, .3); g.add(b); const nv = new T.MeshPhysicalMaterial({ color: '#f4f8ff', roughness: .9, sheen: .5 }); mesh(fofo(new T.SphereGeometry(.42, 20, 16), .01, 20), nv, 0, .4, 0, b, true); mesh(fofo(new T.SphereGeometry(.3, 20, 16), .01, 20), nv, 0, .98, 0, b, true); mesh(new T.SphereGeometry(.2, 18, 14), nv, 0, 1.4, 0, b, true);
      const nar = mesh(new T.ConeGeometry(.035, .2, 10), new T.MeshStandardMaterial({ color: '#ff7a1a' }), 0, 1.4, .25, b); nar.rotation.x = Math.PI / 2; for (const s of [-1, 1]) mesh(new T.SphereGeometry(.025, 8, 6), couro, s * .07, 1.46, .18, b); mesh(new T.TorusGeometry(.2, .05, 8, 18), veludo('#c4242f'), 0, 1.22, 0, b).rotation.x = Math.PI / 2; }
    if (item === 'mesa') { const b = new T.Group(); b.position.set(0, 0, .6); g.add(b); mesh(new T.BoxGeometry(1.4, .06, .7), new T.MeshStandardMaterial({ color: '#8a5a32' }), 0, .7, 0, b, true); for (const [x, z] of [[-.6, -.28], [.6, -.28], [-.6, .28], [.6, .28]]) mesh(new T.BoxGeometry(.06, .7, .06), new T.MeshStandardMaterial({ color: '#6a4528' }), x, .35, z, b);
      ['#c4242f', '#2f7a3a', '#d7a640', '#2a4a9a'].forEach((c, k) => { const p = mesh(new T.BoxGeometry(.24, .2, .24), veludo(c), -.45 + k * .3, .83, (k % 2) * .1, b, true); mesh(new T.BoxGeometry(.25, .21, .04), ouro, 0, 0, 0, p); }); } }
  function balao(txt) { const c = document.createElement('canvas'); c.width = 640; c.height = 150; const x = c.getContext('2d'); x.font = '800 40px Nunito,"Segoe UI Emoji",sans-serif'; const tw = Math.min(600, x.measureText(txt).width + 50);
    x.fillStyle = 'rgba(255,250,240,.96)'; x.strokeStyle = '#8a5a2a'; x.lineWidth = 5; x.beginPath(); x.roundRect ? x.roundRect((640 - tw) / 2, 8, tw, 100, 40) : x.rect((640 - tw) / 2, 8, tw, 100); x.fill(); x.stroke(); x.beginPath(); x.moveTo(300, 106); x.lineTo(320, 140); x.lineTo(340, 106); x.fill();
    x.fillStyle = '#3a1a0a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 320, 60, 580); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); s.scale.set(2.4, .56, 1); s.position.y = 2.15; return s; }
  function criaNPCs() { DEF.forEach((D, i) => { const d = criaDuende(D.cor, i + 3); cena.add(d); pegaItem(d, D.item);
      const nome = P.rotuloNome ? P.rotuloNome(D.n, '#ffe9b0') : null; if (nome) { nome.position.y = 1.9; nome.scale.multiplyScalar(.7); d.add(nome); }
      const N = { ...D, i, d, fase: i * 1.7, hist: [], perto: false, oiT: 0, bal: null, balT: 0, x: 0, z: 0, ry: 0 }; npcs.push(N);
      P.acoes.push({ id: 'npc' + i, p: () => d.position, r: 2.8, txt: `💬 Conversar com ${D.n}`, ok: () => !P.dentro() && !conv && !P.ocupado(), faz: () => abreConversa(N) }); }); }
  function posNPC(N, t) { const ag = Date.now() / 1000 + N.fase * 10, R2 = N.rota;
    if (N.fixo) { N.x = N.fixo[0]; N.z = N.fixo[1]; N.ry = N.fixo[2]; N.anda = false; return; }
    if (R2.circ) { const [cx, cz, r, w] = R2.circ, a = ag * w / Math.max(1, r) * 4 + N.fase; N.x = cx + Math.cos(a) * r; N.z = cz + Math.sin(a) * r; N.ry = Math.atan2(-Math.sin(a) * Math.sign(w), Math.cos(a) * Math.sign(w)); N.anda = true; return; }
    if (R2.ida) { const [[ax, az], [bx, bz]] = R2.ida, L = Math.hypot(bx - ax, bz - az), per = 2 * L / R2.v / 2.2, f = (ag / per) % 1, ida = f < .5, k = ida ? f * 2 : 2 - f * 2, sm = k * k * (3 - 2 * k);
      N.x = ax + (bx - ax) * sm; N.z = az + (bz - az) * sm; N.ry = Math.atan2(ida ? bx - ax : ax - bx, ida ? bz - az : az - bz); N.anda = Math.abs(Math.sin(f * Math.PI * 2)) > .08; } }
  function tickNPCs(dt, t) { const eu = P.eu, dentro = P.dentro(); for (const N of npcs) { const d = N.d; d.visible = !dentro; if (dentro) continue;
      const parado = conv && conv.N === N; if (!parado) posNPC(N, t);
      const dx = eu.x - d.position.x, dz = eu.z - d.position.z, dist = Math.hypot(dx, dz), perto = dist < 4.5 && !P.ocupado();
      if (!parado && !(perto && N.anda !== undefined && dist < 2.4)) { const k = 1 - Math.exp(-dt * 6); d.position.x += (N.x - d.position.x) * k; d.position.z += (N.z - d.position.z) * k; }
      const alvoRy = perto || parado ? Math.atan2(dx, dz) : N.ry; let dr = alvoRy - d.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); d.rotation.y += dr * Math.min(1, dt * 5);
      if (perto && !N.perto && t - N.oiT > 25) { N.oiT = t; fala(N, RESERVA.oi[(Math.random() * 4) | 0], 3.5); tone(1568, .06, 'sine', .02); setTimeout(() => tone(2093, .08, 'sine', .015), 70); } N.perto = perto;
      const modo = parado ? 'parado' : perto && dist < 3.2 && !N.modo ? 'acenar' : (N.modo === 'patinar' ? 'patinar' : N.anda ? 'andar' : N.modo || 'parado'); animaDuende(d, t, modo, N.fase);
      if (N.bal) { N.balT -= dt; if (N.balT <= 0) { d.remove(N.bal); N.bal.material.map.dispose(); N.bal.material.dispose(); N.bal = null; } }
      if (N.d.userData.barraca && Math.random() < dt * 2) P.fumaca && P.fumaca(d.position.x + Math.sin(d.rotation.y) * .75, 1.15, d.position.z + Math.cos(d.rotation.y) * .75, .25, 0, .5, 1.4); }
    if (conv && Math.hypot(eu.x - conv.N.d.position.x, eu.z - conv.N.d.position.z) > 6) fechaConversa(); }
  function fala(N, txt, seg = 4) { if (N.bal) { N.d.remove(N.bal); N.bal.material.map.dispose(); } N.bal = balao(txt); N.d.add(N.bal); N.balT = seg; }
  /* ===== conversa (IA da família, com falas de reserva) ===== */
  const SIS = N => `Você é ${N.n}, um duende da Vila do Natal num jogo para crianças. Seu jeito: ${N.jeito}. Agora você está ${N.faz}. Você conversa com ${P.meuNome()}, uma criança de 4 a 6 anos que está aprendendo a ler.
Regras: responda SÓ com JSON assim: {"fala":"...","opcoes":["...","...","..."]}.
"fala": no máximo 2 frases bem curtas e simples (até 14 palavras no total), em português do Brasil, alegres e carinhosas, sobre o Natal, a vila, a sua tarefa, neve, animais, brincadeiras, cores ou sentimentos bons. Use 1 emoji. Faça perguntas simples às vezes.
"opcoes": 3 respostas curtinhas que a criança pode tocar (até 4 palavras cada, começando com 1 emoji).
Nunca peça dados pessoais (endereço, escola, sobrenome, telefone), não fale de assuntos tristes, assustadores, de adultos ou de compras, e não prometa presentes de verdade. Se a criança quiser sair, despeça-se com carinho.`;
  function abreConversa(N) { if (conv) fechaConversa(); conv = { N, passo: 0 }; N.hist = []; convEl = document.createElement('div'); convEl.className = 'mg-conv'; raiz.append(convEl); convEl.addEventListener('pointerdown', e => e.stopPropagation());
    convEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); if (b.dataset.tc != null) { fechaConversa(); return; } responde(b.textContent); }); proxima('👋 Oi! (a criança chegou perto de você)'); }
  function mostra(N, fala2, ops, carregando) { if (!convEl) return; convEl.innerHTML = `<h4>🧝 ${N.n} <button class="tc" data-tc="1">Tchau 👋</button></h4><p>${carregando ? '<span class="pt"><span>●</span> <span>●</span> <span>●</span></span>' : esc(fala2)}</p><div class="mg-ops">${carregando ? '' : ops.map(o => `<button>${esc(o)}</button>`).join('')}</div>`; }
  const esc = s => String(s).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c]);
  async function proxima(txtCrianca) { const c = conv; if (!c) return; const N = c.N; N.hist.push({ role: 'user', parts: [{ text: txtCrianca }] }); mostra(N, '', [], true);
    let res = null; if (P.ia && P.ia.tem && P.ia.tem()) { try { const txt = await Promise.race([P.ia.fala(SIS(N), N.hist.slice(-10)), new Promise((_, rj) => setTimeout(() => rj(new Error('tempo')), 14000))]);
        const j = JSON.parse(String(txt).replace(/^```(json)?/i, '').replace(/```\s*$/, '').trim()); if (j && j.fala) { res = { fala: String(j.fala).slice(0, 170), opcoes: (Array.isArray(j.opcoes) ? j.opcoes : []).slice(0, 3).map(s => String(s).slice(0, 34)).filter(Boolean) }; N.hist.push({ role: 'model', parts: [{ text: JSON.stringify(res) }] }); } } catch (e) { res = null; } }
    if (conv !== c) return; if (!res) { const k = c.passo === 0 ? null : RESERVA.falas[(N.i + c.passo) % RESERVA.falas.length]; res = k ? { fala: k[0], opcoes: k[1] } : { fala: `Oi, ${P.meuNome()}! Eu sou ${N.n}. Estou ${N.faz}! ✨`, opcoes: ['😊 Oi!', '❓ O que é isso?', '🎄 Feliz Natal!'] }; N.hist.push({ role: 'model', parts: [{ text: JSON.stringify(res) }] }); }
    if (!res.opcoes.length) res.opcoes = ['😊 Legal!', '❓ Por quê?', '👋 Tchau!']; c.passo++; mostra(N, res.fala, res.opcoes); fala(N, res.fala.length > 34 ? res.fala.slice(0, 32) + '…' : res.fala, 5); tone(1318, .05, 'sine', .02); }
  function responde(txt) { if (!conv) return; tone(880, .05, 'triangle', .03); if (/tchau/i.test(txt)) { const N = conv.N; fala(N, 'Tchau! Volte sempre! 👋', 3); fechaConversa(); return; } proxima(txt); }
  function fechaConversa() { if (convEl) convEl.remove(); convEl = null; conv = null; }

  function tick(dt, t) { piscam(t); tickNPCs(dt, t); }
  function destroi() { if (bloom) bloom.destroi(); if (cubo) cubo.dispose(); fechaConversa(); }
  return { render, criaDuende, criaNoel, animaDuende, casa, arvoreLuzes, pinheiro, poste, varal, linha, luz, montaLuzes, pista, geloEspelho, criaNPCs, tick, destroi, conversando: () => !!conv, npcs, QUENTE, _bloom: bloom };
}
