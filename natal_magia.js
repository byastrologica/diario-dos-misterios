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
  let semBloom = !!P.leve;   /* no modo leve (celular) o brilho borrado fica desligado */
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
  const guirM = new T.MeshStandardMaterial({ color: '#1f6a34', roughness: .9 }), lacoM = new T.MeshStandardMaterial({ color: '#d11a2a', roughness: .45, emissive: '#3a0508' });
  function enfeites(g, w, d, h) { const ez = d / 2 + .16, y = h - .25, pts = []; for (let k = 0; k <= 16; k++) { const f = k / 16, x = -w / 2 + .3 + f * (w - .6); pts.push(V(x, y - Math.abs(Math.sin(f * Math.PI * 3)) * .55, ez)); }
    mesh(fofo(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 64, .14, 7), .03, 16), guirM, 0, 0, 0, g);
    for (let k = 0; k <= 3; k++) { const x = -w / 2 + .3 + k / 3 * (w - .6); const b = new T.Group(); b.position.set(x, y + .05, ez + .1); g.add(b); for (const s of [-1, 1]) { const l = mesh(new T.ConeGeometry(.13, .26, 8), lacoM, s * .13, 0, 0, b); l.rotation.z = s * Math.PI / 2; } mesh(new T.SphereGeometry(.07, 8, 6), lacoM, 0, 0, 0, b); for (const s of [-1, 1]) { const f2 = mesh(new T.BoxGeometry(.07, .3, .02), lacoM, s * .06, -.2, 0, b); f2.rotation.z = s * .3; } }
    const co = mesh(fofo(new T.TorusGeometry(.42, .14, 10, 26), .04, 14), guirM, 0, 3.15, d / 2 + .2, g); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28; mesh(new T.SphereGeometry(.06, 8, 6), lacoM, Math.cos(a) * .42, 3.15 + Math.sin(a) * .42, d / 2 + .34, g); }
    const lc = new T.Group(); lc.position.set(0, 2.78, d / 2 + .34); g.add(lc); for (const s of [-1, 1]) { const l = mesh(new T.ConeGeometry(.12, .24, 8), lacoM, s * .12, 0, 0, lc); l.rotation.z = s * Math.PI / 2; } }
  function casa(g, w, d, h) { g.updateMatrixWorld(true); enfeites(g, w, d, h); const pal = nCasa++ % 4 === 2 ? CLASSICA : QUENTE, L = (x, y, z) => g.localToWorld(V(x, y, z)), rh = Math.min(w, d) * .42, y0 = h + .3, ex = w / 2 + .32, ez = d / 2 + .44;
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
  function pontosEm(pai, lista, tam = .22) { const p = [], c = []; for (const [x, y, z, cor, k = 2.4] of lista) { _c.set(cor); p.push(x, y, z); c.push(_c.r * k, _c.g * k, _c.b * k); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    const m = new T.Points(g, new T.PointsMaterial({ size: tam, sizeAttenuation: true, vertexColors: true, map: disco, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); m.frustumCulled = false; pai.add(m); return m; }
  function montaLuzes() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(LZ.p, 3)); corBase = new Float32Array(LZ.c); g.setAttribute('color', new T.Float32BufferAttribute(LZ.c, 3));
    pontos = new T.Points(g, new T.PointsMaterial({ size: .2, sizeAttenuation: true, vertexColors: true, map: disco, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); pontos.frustumCulled = false; cena.add(pontos); }
  function piscam(t) { if (!pontos) return; const c = pontos.geometry.attributes.color, n = c.count; for (let k = 0; k < 60; k++) { const i = (Math.random() * n) | 0, f = .55 + Math.random() * .6; c.array[i * 3] = corBase[i * 3] * f; c.array[i * 3 + 1] = corBase[i * 3 + 1] * f; c.array[i * 3 + 2] = corBase[i * 3 + 2] * f; } c.needsUpdate = true; }

  /* ================= materiais realistas ================= */
  const cache = {};
  const veludo = c => cache['v' + c] || (cache['v' + c] = new T.MeshPhysicalMaterial({ color: c, roughness: .78, sheen: 1, sheenRoughness: .45, sheenColor: new T.Color(c).lerp(new T.Color('#ffffff'), .45) }));
  const peleM = (c = '#f0c3a2') => cache['p' + c] || (cache['p' + c] = new T.MeshPhysicalMaterial({ color: c, roughness: .55, sheen: .25, sheenRoughness: .6, sheenColor: new T.Color('#ffd8c8'), emissive: new T.Color(c).multiplyScalar(.32) }));
  const pelo = cache.pelo = new T.MeshPhysicalMaterial({ color: '#f6f2ea', roughness: 1, sheen: 1, sheenRoughness: .9, sheenColor: new T.Color('#ffffff') });
  const ouro = new T.MeshPhysicalMaterial({ color: '#e7b850', metalness: .95, roughness: .22, clearcoat: .4 });
  const couro = new T.MeshPhysicalMaterial({ color: '#1a1210', roughness: .32, clearcoat: .8, clearcoatRoughness: .25 });
  const couroM = new T.MeshPhysicalMaterial({ color: '#5a3420', roughness: .55, clearcoat: .3 });
  const branco = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: .15, clearcoat: 1, emissive: '#6a6a6a' });
  const corada = new T.MeshStandardMaterial({ color: '#ff9a9a', transparent: true, opacity: .28, depthWrite: false, roughness: .8 });
  const listras = (a, b) => cache['l' + a + b] || (cache['l' + a + b] = (() => { const t = tex(32, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? a : b; x.fillRect(0, i * 8, w, 8); } }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1, 2); return new T.MeshPhysicalMaterial({ map: t, roughness: .85, sheen: .8, sheenColor: new T.Color('#ffffff') }); })());
  const irisTex = c => cache['i' + c] || (cache['i' + c] = tex(64, 64, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 2, w / 2, w / 2, w / 2); g.addColorStop(0, '#0a0604'); g.addColorStop(.42, '#0a0604'); g.addColorStop(.48, c); g.addColorStop(.9, new T.Color(c).multiplyScalar(.7).getStyle()); g.addColorStop(1, '#2a1a10'); x.fillStyle = g; x.fillRect(0, 0, w, w); for (let i = 0; i < 40; i++) { x.strokeStyle = 'rgba(255,255,255,.12)'; const a = i / 40 * 6.28; x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * 12, w / 2 + Math.sin(a) * 12); x.lineTo(w / 2 + Math.cos(a) * 28, w / 2 + Math.sin(a) * 28); x.stroke(); } }));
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
  function olho(pai, x, y, z, r, cor) { const g = new T.Group(); g.position.set(x, y, z); pai.add(g); mesh(new T.SphereGeometry(r, 16, 12), branco, 0, 0, 0, g); const ir = mesh(new T.CircleGeometry(r * .7, 20), new T.MeshPhysicalMaterial({ map: irisTex(cor), roughness: .2, clearcoat: 1, emissive: '#ffffff', emissiveMap: irisTex(cor), emissiveIntensity: .25 }), 0, 0, r * .985, g); mesh(new T.SphereGeometry(r * .2, 8, 6), new T.MeshBasicMaterial({ color: '#ffffff' }), r * .25, r * .28, r * 1.02, g); return g; }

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
    const corOlho = OLHOS[Math.floor(r() * 4)]; for (const s of [-1, 1]) { const o = olho(cab, s * .068, .03, .142, .04, corOlho); o.rotation.y = s * .18;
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
    const top = V(L.x, 7.4, L.z), thC = ent + Math.PI; luz(top.x, top.y + .3, top.z, '#fff2c8', 6); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; let d = Math.atan2(Math.sin(a - ent), Math.cos(a - ent)), dc = Math.atan2(Math.sin(a - thC), Math.cos(a - thC)); if (Math.abs(d) < gap + .1 || Math.abs(dc) < .8) continue; const x = Math.cos(a) * (R0 + 1.1), z = Math.sin(a) * (R0 + 1.1);
      mesh(new T.CylinderGeometry(.07, .09, 4.6, 8), new T.MeshStandardMaterial({ color: '#1c1e24', metalness: .6, roughness: .4 }), x, 2.3, z, g, true); varal(top, V(L.x + x, 4.6, L.z + z), 1.1, .32, QUENTE, 2.6); }
    /* placa */ const pl = P.placa('⛸️ PISTA DE PATINAÇÃO', 6, 1, '#123a5a'); const ax = Math.cos(ent) * (R0 + .02), az = Math.sin(ent) * (R0 + .02); pl.position.set(ax, 5, az); pl.lookAt(g.localToWorld(V(ax * 3, 5, az * 3))); g.add(pl);
    /* bancos */ for (const k of [-1, 1]) { const a = ent + k * .7, x = Math.cos(a) * (R0 + 2.2), z = Math.sin(a) * (R0 + 2.2); const b = new T.Group(); b.position.set(x, 0, z); b.rotation.y = -a - Math.PI / 2; g.add(b); mesh(new T.BoxGeometry(2, .1, .5), new T.MeshStandardMaterial({ color: '#7a4a2a' }), 0, .5, 0, b, true); mesh(new T.BoxGeometry(2, .5, .08), new T.MeshStandardMaterial({ color: '#7a4a2a' }), 0, .8, -.24, b, true); for (const s of [-.9, .9]) mesh(new T.BoxGeometry(.08, .5, .5), new T.MeshStandardMaterial({ color: '#1c1e24' }), s, .25, 0, b); }
    /* casinha coberta sobre a pista: o gelo passa por dentro dela (um túnel de patinação) */
    { const rc = 8.5, cx = Math.cos(thC) * rc, cz = Math.sin(thC) * rc, cs = new T.Group(); cs.position.set(cx, 0, cz); cs.rotation.y = -thC - Math.PI / 2; g.add(cs);
      const Lh = 7.4, Dh = 6, Hh = 3.8, parede = new T.MeshStandardMaterial({ color: '#c4242f', roughness: .7 }), branca = new T.MeshStandardMaterial({ color: '#f6f1e6', roughness: .6 }), verde = new T.MeshStandardMaterial({ color: '#1f6a34', roughness: .7 }), neve = new T.MeshStandardMaterial({ color: '#f4f8ff', roughness: .85 }),
        janela = new T.MeshStandardMaterial({ color: '#ffcf7a', emissive: '#ffb347', emissiveIntensity: 1.6 });
      for (const sz of [-1, 1]) { mesh(new T.BoxGeometry(Lh, Hh, .3), parede, 0, Hh / 2, sz * Dh / 2, cs, true); mesh(new T.BoxGeometry(Lh + .1, .3, .4), branca, 0, .15, sz * Dh / 2, cs); mesh(new T.BoxGeometry(Lh + .1, .25, .4), branca, 0, Hh - .1, sz * Dh / 2, cs);
        for (const x of [-2.2, 0, 2.2]) { mesh(new T.BoxGeometry(1.1, 1.3, .1), janela, x, 2.1, sz * (Dh / 2 + .16), cs); mesh(new T.BoxGeometry(1.3, .14, .16), branca, x, 1.4, sz * (Dh / 2 + .18), cs); for (const xs of [-.75, .75]) mesh(new T.BoxGeometry(.32, 1.4, .08), verde, x + xs, 2.1, sz * (Dh / 2 + .2), cs); } }
      for (const sx of [-1, 1]) { for (const sz of [-1, 1]) mesh(new T.BoxGeometry(.5, Hh, .5), branca, sx * Lh / 2, Hh / 2, sz * (Dh / 2 - .1), cs, true); mesh(new T.BoxGeometry(.5, .6, Dh), branca, sx * Lh / 2, Hh - .3, 0, cs, true);
        const sh = new T.Shape(); sh.moveTo(-Dh / 2 - .3, 0); sh.lineTo(Dh / 2 + .3, 0); sh.lineTo(0, 2.3); sh.closePath(); const ge = mesh(new T.ExtrudeGeometry(sh, { depth: .25, bevelEnabled: false }), parede, sx * Lh / 2 - .12, Hh, 0, cs, true); ge.rotation.y = Math.PI / 2;
        const placa2 = P.placa('⛸️ CASINHA DO GELO', 2.8, .55, '#1f4a32'); placa2.position.set(sx * (Lh / 2 + .3), Hh + .75, 0); placa2.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2; cs.add(placa2); }
      for (const sz of [-1, 1]) { const tl = mesh(new T.BoxGeometry(Lh + 1, .22, 3.9), neve, 0, Hh + 1.15, sz * 1.62, cs, true); tl.rotation.x = sz * .65; }
      mesh(new T.BoxGeometry(Lh, .12, Dh), new T.MeshStandardMaterial({ color: '#3a2418', roughness: .8 }), 0, Hh - .02, 0, cs);
      cs.updateMatrixWorld(true); const W2 = (x, y, z) => cs.localToWorld(V(x, y, z));
      for (const sx of [-1, 1]) { for (let k = 0; k <= 22; k++) { const a = k / 22; const p = a < .5 ? W2(sx * (Lh / 2 + .3), .2 + a * 2 * (Hh - .3), -Dh / 2 + .3) : W2(sx * (Lh / 2 + .3), .2 + (1 - a) * 2 * (Hh - .3), Dh / 2 - .3); luz(p.x, p.y, p.z, QUENTE[k % 4], 2.6); }
        linha(W2(sx * (Lh / 2 + .3), Hh, -Dh / 2 + .3), W2(sx * (Lh / 2 + .3), Hh, Dh / 2 - .3), .28); linha(W2(sx * (Lh / 2 + .3), Hh + .1, -Dh / 2 - .3), W2(sx * (Lh / 2 + .3), Hh + 2.35, 0), .28); linha(W2(sx * (Lh / 2 + .3), Hh + .1, Dh / 2 + .3), W2(sx * (Lh / 2 + .3), Hh + 2.35, 0), .28); }
      linha(W2(-Lh / 2 - .5, Hh + 2.4, 0), W2(Lh / 2 + .5, Hh + 2.4, 0), .28); for (const sz of [-1, 1]) linha(W2(-Lh / 2 - .5, Hh + .05, sz * (Dh / 2 + .4)), W2(Lh / 2 + .5, Hh + .05, sz * (Dh / 2 + .4)), .28);
      for (const z of [-1.4, 0, 1.4]) varal(W2(-Lh / 2 + .3, Hh - .15, z), W2(Lh / 2 - .3, Hh - .15, z), .35, .3, QUENTE, 2.2);
      const lz = new T.PointLight('#ffcf8a', 14, 9, 1.6); lz.position.set(0, Hh - .6, 0); cs.add(lz);
      for (const sz of [-1, 1]) for (let x = -Lh / 2; x <= Lh / 2 + .01; x += 1.2) { const p = W2(x, 0, sz * Dh / 2); P.solidos.push({ x: p.x, z: p.z, r: .42 }); } }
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
    { n: 'Tilinha', cor: '#2f7a3a', jeito: 'delicada e gentil', faz: 'patinando na pista de gelo', rota: { circ: [40, 14, 4.1, -.55] }, modo: 'patinar' },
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
  function balao(txt) { const W = 1024, F = '900 56px Nunito,"Segoe UI Emoji",sans-serif', m = document.createElement('canvas').getContext('2d'); m.font = F;
    const lin = []; let l = ''; for (const p of String(txt).split(/\s+/)) { const t2 = l ? l + ' ' + p : p; if (m.measureText(t2).width > 880 && l) { lin.push(l); l = p; } else l = t2; } if (l) lin.push(l); lin.splice(4);
    const H = 70 + lin.length * 68 + 46, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.font = F; const tw = Math.min(1000, Math.max(...lin.map(q => x.measureText(q).width)) + 90), x0 = (W - tw) / 2, bh = H - 48;
    x.fillStyle = 'rgba(255,251,242,.97)'; x.strokeStyle = '#a0662a'; x.lineWidth = 7; x.beginPath(); x.roundRect ? x.roundRect(x0, 6, tw, bh, 46) : x.rect(x0, 6, tw, bh); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(W / 2 - 26, bh + 2); x.lineTo(W / 2, H - 4); x.lineTo(W / 2 + 26, bh + 2); x.closePath(); x.fill(); x.beginPath(); x.moveTo(W / 2 - 26, bh + 5); x.lineTo(W / 2, H - 4); x.lineTo(W / 2 + 26, bh + 5); x.stroke();
    x.fillStyle = '#140600'; x.textAlign = 'center'; x.textBaseline = 'middle'; lin.forEach((q, k) => x.fillText(q, W / 2, 6 + 35 + 34 + k * 68 - 34 + (bh - 70 - lin.length * 68) / 2 + 34, 980));
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
    const sp = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); const larg = 2.3; sp.scale.set(larg, larg * H / W, 1); sp.position.y = 1.6 + sp.scale.y / 2; sp.renderOrder = 30; return sp; }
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
  const FATOS = `O que EXISTE de verdade nesta Vila do Natal (fale só disso): a árvore de Natal gigante na praça, coberta de luzinhas; a estação com o trem a vapor; a Fábrica de Brinquedos; a Torre do Sino (dá para subir e ver a vila lá de cima); o Estábulo das renas; a pista de patinação no lago congelado, com uma casinha coberta por onde se patina; a barraquinha de chocolate quente do Gengibre; a Casa do Papai Noel; o Parque das Renas com a montanha-russa Trenó Relâmpago, a roda-gigante e a Casa dos Espelhos; neve, bonecos de neve, pinheiros, sinos, presentes e muitas crianças brincando. Os duendes daqui: Bolinha, Faísca, Gengibre, Sininho, Floco, Laço, Pinheirinho, Biscoito, Cocada, Tilinha, Gelinho e Estrelinha.`;
  const SIS = N => `Você é ${N.n}, um duende da Vila do Natal num jogo para crianças pequenas. Seu jeito: ${N.jeito}. Agora você está ${N.faz}. Você conversa com ${P.meuNome()}, uma criança de 4 a 6 anos que está aprendendo a ler.
${FATOS}
Regras importantes:
- Responda SÓ com JSON: {"fala":"...","opcoes":["...","...","..."]}.
- "fala": 1 ou 2 frases bem curtas (até 14 palavras), em português do Brasil, alegres, com 1 emoji. Responda DIRETAMENTE ao que a criança acabou de tocar, como numa conversa de verdade.
- Fale só do que existe na lista acima, da sua tarefa, ou de gostos simples da criança (cor, bicho, brincadeira, comida de Natal). NUNCA invente lugares, objetos, festas, horários, outros personagens, segredos ou planos ("vamos agora", "te espero amanhã", "vou te dar"). Não diga que algo vai acontecer no jogo.
- Se fizer uma pergunta, as "opcoes" devem ser respostas possíveis a ESSA pergunta. Se não perguntar, as opções são reações simples ("😊 Legal!", "❓ Por quê?", "👋 Tchau!").
- "opcoes": exatamente 3, até 4 palavras cada, começando com 1 emoji.
- Nunca peça dados pessoais, não fale de nada triste, assustador, de adultos ou de compras, e não prometa presentes. Se a criança quiser sair, despeça-se com carinho.`;
  function abreConversa(N) { if (conv) fechaConversa(); conv = { N, passo: 0 }; N.hist = []; convEl = document.createElement('div'); convEl.className = 'mg-conv'; raiz.append(convEl); convEl.addEventListener('pointerdown', e => e.stopPropagation());
    convEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); if (b.dataset.tc != null) { fechaConversa(); return; } responde(b.textContent); }); if (P.vira) P.vira(N.d.position.x, N.d.position.z); proxima('👋 Oi!'); }
  function mostra(N, fala2, ops, carregando) { if (!convEl) return; convEl.innerHTML = `<h4>🧝 Conversando com ${N.n} <button class="tc" data-tc="1">Tchau 👋</button></h4><div class="mg-ops">${carregando ? '<span class="pt" style="font-size:22px"><span>●</span> <span>●</span> <span>●</span></span>' : ops.map(o => `<button>${esc(o)}</button>`).join('')}</div>`; }
  const esc = s => String(s).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c]);
  async function proxima(txtCrianca) { const c = conv; if (!c) return; const N = c.N; N.hist.push({ role: 'user', parts: [{ text: txtCrianca }] }); mostra(N, '', [], true); fala(N, '💭 …', 30);
    let res = null; if (c.passo > 0 && P.ia && P.ia.tem && P.ia.tem()) { try { const txt = await Promise.race([P.ia.fala(SIS(N), N.hist.slice(-10)), new Promise((_, rj) => setTimeout(() => rj(new Error('tempo')), 14000))]);
        const j = JSON.parse(String(txt).replace(/^```(json)?/i, '').replace(/```\s*$/, '').trim()); if (j && j.fala) { res = { fala: String(j.fala).slice(0, 170), opcoes: (Array.isArray(j.opcoes) ? j.opcoes : []).slice(0, 3).map(s => String(s).slice(0, 34)).filter(Boolean) }; N.hist.push({ role: 'model', parts: [{ text: JSON.stringify(res) }] }); } } catch (e) { res = null; } }
    if (conv !== c) return; if (c.passo === 0) { res = { fala: `Oi, ${P.meuNome()}! Eu sou ${N.n}. Estou ${N.faz}! ✨`, opcoes: ['😊 Oi!', '❓ Posso ajudar?', '🎄 Feliz Natal!'] }; N.hist.push({ role: 'model', parts: [{ text: JSON.stringify(res) }] }); } if (!res) { const k = c.passo === 0 ? null : RESERVA.falas[(N.i + c.passo) % RESERVA.falas.length]; res = k ? { fala: k[0], opcoes: k[1] } : { fala: `Oi, ${P.meuNome()}! Eu sou ${N.n}. Estou ${N.faz}! ✨`, opcoes: ['😊 Oi!', '❓ O que é isso?', '🎄 Feliz Natal!'] }; N.hist.push({ role: 'model', parts: [{ text: JSON.stringify(res) }] }); }
    if (!res.opcoes.length) res.opcoes = ['😊 Legal!', '❓ Por quê?', '👋 Tchau!']; c.passo++; mostra(N, res.fala, res.opcoes); fala(N, res.fala, 60); tone(1318, .05, 'sine', .02); }
  function responde(txt) { if (!conv) return; tone(880, .05, 'triangle', .03); if (/tchau/i.test(txt)) { const N = conv.N; fala(N, 'Tchau! Volte sempre! 👋', 3); fechaConversa(); return; } proxima(txt); }
  /* câmera da conversa: mostra o duende e o balão de pertinho */
  const _cc = V(), _cd = V();
  function camConversa(cam, dt) { if (!conv) return false; const E = conv.N.d.position, K = P.eu; _cd.set(K.x - E.x, 0, K.z - E.z); if (_cd.lengthSq() < .01) _cd.set(0, 0, 1); _cd.normalize();
    _cc.set(E.x + _cd.x * 3.3 - _cd.z * .9, 1.75, E.z + _cd.z * 3.3 + _cd.x * .9); if (!conv.cp) conv.cp = _cc.clone(); else conv.cp.lerp(_cc, 1 - Math.exp(-dt * 4)); cam.position.copy(conv.cp); cam.up.set(0, 1, 0); cam.lookAt(E.x, 1.75, E.z); return true; }
  function fechaConversa() { if (conv && conv.N.bal && conv.N.balT > 6) conv.N.balT = 2.5; if (convEl) convEl.remove(); convEl = null; conv = null; }

  /* ================= 👧🧒 100 crianças brincando pela vila (todo mundo vê as mesmas, no relógio) ================= */
  const KIDS = [], RINK = [40, 14]; let KM = null;
  function criaCriancas(n = 100) { const r = rng(2024), pick = a => a[Math.floor(r() * a.length)];
    const PELE = ['#f6d2b4', '#eec09a', '#d8a078', '#b07a52', '#7a4a2e', '#f0c8a8'], CAS = ['#c4242f', '#2f7a3a', '#2a5ab0', '#f4f1ea', '#e0a830', '#8a3ab0', '#e86a2a', '#1f8a8a', '#d23a6a'], CAB = ['#2a1a10', '#6a3a1a', '#c48a3a', '#141414', '#a05a2a', '#e0c070'], GOR = ['#c4242f', '#2f7a3a', '#f4f1ea', '#2a5ab0', '#e8c040', '#d23a6a'], CAL = ['#2a3048', '#3a2a2a', '#1f3a5a', '#4a4a52', '#5a3a6a'];
    const mk = (geo, mat, q) => { const m = new T.InstancedMesh(geo, mat, q); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.castShadow = true; m.frustumCulled = false; cena.add(m); return m; };
    const mat = (o = {}) => new T.MeshStandardMaterial(Object.assign({ color: '#ffffff', roughness: .75 }, o));
    const g = { perna: new T.CapsuleGeometry(.075, .26, 4, 8).translate(0, -.2, 0), tronco: new T.CapsuleGeometry(.17, .26, 4, 12), braco: new T.CapsuleGeometry(.055, .24, 4, 8).translate(0, -.16, 0), cab: new T.SphereGeometry(.18, 16, 12), cabelo: new T.SphereGeometry(.188, 14, 10, 0, Math.PI * 2, 0, Math.PI * .58),
      gorro: new T.ConeGeometry(.19, .32, 14).translate(0, .16, 0), pom: new T.SphereGeometry(.065, 10, 8), cach: new T.TorusGeometry(.13, .05, 8, 16).rotateX(Math.PI / 2), olho: new T.SphereGeometry(.028, 8, 6), bota: new T.BoxGeometry(.13, .09, .2) };
    KM = { pE: mk(g.perna, mat(), n), pD: mk(g.perna, mat(), n), tr: mk(g.tronco, mat({ roughness: .85 }), n), bE: mk(g.braco, mat({ roughness: .85 }), n), bD: mk(g.braco, mat({ roughness: .85 }), n), cab: mk(g.cab, mat({ roughness: .6, emissive: '#3a2a20' }), n),
      cabelo: mk(g.cabelo, mat({ roughness: .9 }), n), gorro: mk(g.gorro, mat({ roughness: .9 }), n), pom: mk(g.pom, mat({ color: '#ffffff', roughness: 1 }), n), cach: mk(g.cach, mat({ roughness: .9 }), n), olho: mk(g.olho, new T.MeshBasicMaterial({ color: '#1a120c' }), n * 2), btE: mk(g.bota, mat({ color: '#3a2418', roughness: .5 }), n), btD: mk(g.bota, mat({ color: '#3a2418', roughness: .5 }), n) };
    const cor = new T.Color(); const pinta = (m, i, c) => m.setColorAt(i, cor.set(c));
    /* quem faz o quê */
    const LACOS = [[[-3, 40], [-3, 15], [3, 15], [3, 40]], [[15, -3], [26, -3], [26, 3], [15, 3]], [[-15, 3], [-26, 3], [-26, -3], [-15, -3]], [[3, -15], [3, -23], [-3, -23], [-3, -15]], Array.from({ length: 24 }, (_, k) => [Math.cos(k / 24 * 6.283) * 11.2, Math.sin(k / 24 * 6.283) * 11.2])];
    const GRUPOS = [[-7, 20], [7, 26], [19.5, 0], [-19.5, 0], [0, -19.5], [27, 7.5]], PULA = [[-11, 21], [12, 21]];
    for (let i = 0; i < n; i++) { const k = { i, s: .82 + r() * .26, fase: r() * 100 };
      if (i < 36) { k.tipo = 'andar'; k.laco = LACOS[i % 5]; k.vel = .9 + r() * .5; k.off = r(); }
      else if (i < 48) { k.tipo = 'correr'; k.r = 9.2 + (i % 2) * .3; k.off = Math.floor((i - 36) / 2) / 6 + (i % 2) * .025; }
      else if (i < 66) { const gi = Math.floor((i - 48) / 3), a = (i - 48) % 3 / 3 * 6.283 + gi; k.tipo = 'conversar'; k.c = GRUPOS[gi]; k.x = k.c[0] + Math.cos(a) * .75; k.z = k.c[1] + Math.sin(a) * .75; }
      else if (i < 78) { k.tipo = 'patinar'; k.r = i < 85 && i < 73 ? 7.8 + (i % 3) * .7 : 3.5 + (i % 2) * .7; k.off = r(); k.w = (k.r > 6 ? .55 : .7) * (1 + r() * .25); }
      else if (i < 88) { k.tipo = 'roda'; k.off = (i - 78) / 10; }
      else { const p = PULA[i % 2], a = r() * 6.283; k.tipo = 'pular'; k.x = p[0] + Math.cos(a) * 1.6; k.z = p[1] + Math.sin(a) * 1.6; k.c = p; }
      pinta(KM.pE, i, pick(CAL)); KM.pD.setColorAt(i, cor); const ca = pick(CAS); pinta(KM.tr, i, ca); pinta(KM.bE, i, ca); pinta(KM.bD, i, ca); pinta(KM.cab, i, pick(PELE)); pinta(KM.cabelo, i, pick(CAB)); const go = pick(GOR); pinta(KM.gorro, i, go); pinta(KM.cach, i, pick(GOR.filter(c => c !== go))); pinta(KM.pom, i, '#ffffff');
      KIDS.push(k); }
    Object.values(KM).forEach(m => { if (m.instanceColor) m.instanceColor.needsUpdate = true; }); }
  const _km = new T.Matrix4(), _kr = new T.Matrix4(), _kp = new T.Matrix4(), _ke = new T.Euler(), _kq = new T.Quaternion(), _kv = V(), _ks = V();
  function noLaco(L, d) { let tot = 0; const seg = []; for (let k = 0; k < L.length; k++) { const a = L[k], b = L[(k + 1) % L.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push([a, b, l]); tot += l; } d = ((d % tot) + tot) % tot; for (const [a, b, l] of seg) { if (d <= l) { const f = d / l; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[0] - a[0], b[1] - a[1])]; } d -= l; } return [L[0][0], L[0][1], 0]; }
  function tickKids(dt, t) { if (!KM) return; const vis = !P.dentro(); for (const m of Object.values(KM)) m.visible = vis; if (!vis) return; const ag = Date.now() / 1000, eu = P.eu;
    for (const k of KIDS) { let x = k.x, z = k.z, ry = 0, y = 0, pe = 0, br = 0, bAbre = .15, pulo = 0, cabY = 0, cabX = 0, bDz = 0;
      if (k.tipo === 'andar') { [x, z, ry] = noLaco(k.laco, ag * k.vel + k.off * 200); const w = Math.sin(ag * 7 * k.vel + k.fase); pe = w * .55; br = -w * .5; y = Math.abs(w) * .03; }
      else if (k.tipo === 'correr') { const a = ag * .33 + k.off * 6.283; x = Math.cos(a) * k.r; z = Math.sin(a) * k.r; ry = Math.atan2(-Math.sin(a), Math.cos(a)); const w = Math.sin(ag * 13 + k.fase); pe = w * .95; br = -w * .9; y = Math.abs(w) * .09; }
      else if (k.tipo === 'conversar') { ry = Math.atan2(k.c[0] - x, k.c[1] - z); const fala = Math.sin(ag * .7 + k.fase) > .3; cabX = Math.sin(ag * 3 + k.fase) * .08; if (fala) { bDz = 1.2 + Math.sin(ag * 5 + k.fase) * .5; br = -.4; } y = Math.abs(Math.sin(ag * 1.5 + k.fase)) * .015; }
      else if (k.tipo === 'patinar') { const a = ag * k.w / k.r * 4 * (k.r > 6 ? .25 : .3) + k.off * 6.283; x = RINK[0] + Math.cos(a) * k.r; z = RINK[1] + Math.sin(a) * k.r; ry = Math.atan2(-Math.sin(a), Math.cos(a)); const w = Math.sin(ag * 2.6 + k.fase); pe = w * .3; bAbre = .9; br = 0; }
      else if (k.tipo === 'roda') { const a = ag * .12 + k.off * 6.283; x = Math.cos(a) * 7.4; z = Math.sin(a) * 7.4; ry = Math.atan2(-x, -z); const w = Math.sin(ag * 4 + k.i); pe = w * .3; bAbre = 1.25; y = Math.abs(w) * .02; }
      else { const f = (ag * .9 + k.fase) % 2; ry = Math.atan2(k.c[0] - x, k.c[1] - z) + Math.sin(ag * .3 + k.fase) * .6; if (f < .6) { pulo = Math.sin(f / .6 * Math.PI) * .35; bAbre = 2.4; pe = -.4; } else if (f < 1.2) { br = -2.6 + (f - .6) * 4; } y = pulo; }
      /* acena quando a criança do jogador chega perto */
      if (eu && (k.tipo === 'conversar' || k.tipo === 'pular') && Math.hypot(eu.x - x, eu.z - z) < 3) { ry = Math.atan2(eu.x - x, eu.z - z); bDz = 2.5 + Math.sin(ag * 10) * .35; br = 0; }
      const s2 = k.s; _kq.setFromAxisAngle(Y, ry); _km.compose(_kv.set(x, y, z), _kq, _ks.set(s2, s2, s2));
      const poe = (m, i, ox, oy, oz, rx = 0, rz = 0) => { _ke.set(rx, 0, rz); _kp.makeRotationFromEuler(_ke).setPosition(ox, oy, oz); _kr.multiplyMatrices(_km, _kp); m.setMatrixAt(i, _kr); };
      const i = k.i; poe(KM.pE, i, -.09, .44, 0, pe); poe(KM.pD, i, .09, .44, 0, -pe); poe(KM.btE, i, -.09 , .05 + Math.max(0, -pe) * .0, .04 + Math.sin(pe) * .38 * 0, 0); poe(KM.btD, i, .09, .05, .04);
      { _ke.set(pe, 0, 0); _kp.makeRotationFromEuler(_ke).setPosition(-.09, .44, 0); _kr.multiplyMatrices(_km, _kp); _kp.makeTranslation(0, -.39, .04); _kr.multiply(_kp); KM.btE.setMatrixAt(i, _kr); _ke.set(-pe, 0, 0); _kp.makeRotationFromEuler(_ke).setPosition(.09, .44, 0); _kr.multiplyMatrices(_km, _kp); _kp.makeTranslation(0, -.39, .04); _kr.multiply(_kp); KM.btD.setMatrixAt(i, _kr); }
      poe(KM.tr, i, 0, .66, 0); poe(KM.cach, i, 0, .9, 0); poe(KM.bE, i, -.22, .86, 0, br, -bAbre); poe(KM.bD, i, .22, .86, 0, -br * (bDz ? 0 : 1), bDz || bAbre);
      poe(KM.cab, i, 0, 1.12 + cabY, 0, cabX); poe(KM.cabelo, i, 0, 1.13, -.01, cabX - .15); poe(KM.gorro, i, 0, 1.2, -.02, cabX - .25); poe(KM.pom, i, 0, 1.5, -.12, cabX - .25);
      poe(KM.olho, i * 2, -.065, 1.13, .165, cabX); poe(KM.olho, i * 2 + 1, .065, 1.13, .165, cabX); }
    for (const m of Object.values(KM)) m.instanceMatrix.needsUpdate = true; }
  function tick(dt, t) { piscam(t); tickNPCs(dt, t); tickKids(dt, t); }
  function destroi() { if (bloom) bloom.destroi(); if (cubo) cubo.dispose(); fechaConversa(); }
  return { render, camConversa, criaCriancas, pontosEm, criaDuende, criaNoel, animaDuende, casa, arvoreLuzes, pinheiro, poste, varal, linha, luz, montaLuzes, pista, geloEspelho, criaNPCs, tick, destroi, conversando: () => !!conv, npcs, QUENTE, _bloom: bloom };
}
