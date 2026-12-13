import { DurableObject } from 'cloudflare:workers';
const MAX_CHAT = 200;
const ASSENTOS = { balanco: 2, gangorra: 2, escorregador: 1, bicicleta: 1, giragira: 4, pipa: 1, carrossel: 4, barco: 4, balao: 4, lancha: 4 };
const transporte = ride => ride === 'barco' || ride === 'balao';
const alturaViagem = (v, now) => {
  const t = Math.max(0, (now - v.at) * (v.ride === 'barco' ? 1 / 6500 : .0038));
  return v.from + Math.sign(v.to - v.from) * Math.min(t, Math.abs(v.to - v.from));
};
const json = d => JSON.stringify(d);
export class Sala extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.salas = null;
  }
  async carregar() {
    if (this.salas) return;
    this.salas = (await this.ctx.storage.get('salas')) || {};
    this.placar = (await this.ctx.storage.get('placar')) || {};
    this.nomes = (await this.ctx.storage.get('nomes')) || {};
    this.gv = (await this.ctx.storage.get('gv')) || {};
    this.mural = (await this.ctx.storage.get('mural')) || [];
    const lim = Date.now() - 30 * 864e5, vistas = {};
    for (const s of Object.values(this.salas).sort((x, y) => (y.at || 0) - (x.at || 0))) {
      const k = s.jogo + ':' + this.par(s.a, s.b);
      if ((s.at || 0) < lim || vistas[k]) delete this.salas[s.id]; else vistas[k] = 1;
    }
  }
  async gravar() { await this.ctx.storage.put('salas', this.salas); }
  par(a, b) { return [a, b].sort().join('|'); }
  regPar(jogo, u1, u2) { const J = this.placar[jogo] = this.placar[jogo] || {}; const k = this.par(u1, u2); return J[k] = J[k] || { w: {}, e: 0 }; }
  async registrar(s, venc) {
    const r = this.regPar(s.jogo, s.a, s.b);
    if (venc === 'e') r.e++; else if (venc) r.w[venc] = (r.w[venc] || 0) + 1;
    r.at = Date.now();
    s.serie = s.serie || { n: 0, w: {} }; s.serie.n++; if (venc && venc !== 'e') s.serie.w[venc] = (s.serie.w[venc] || 0) + 1;
    await this.ctx.storage.put('placar', this.placar);
  }
  hist(s) { const r = (this.placar[s.jogo] || {})[this.par(s.a, s.b)]; return r ? { w: r.w, e: r.e } : null; }
  meusConvites(conv, u) { const agora = Date.now(); return Object.values(conv).filter(c => agora - c.at <= 10 * 60e3 && (c.de === u || c.para === u)); }
  quem(ws) { try { return ws.deserializeAttachment() || {}; } catch (e) { return {}; } }
  socketsDe(u) { return this.ctx.getWebSockets(u).filter(ws => ws.readyState === 1); }
  paraOutros(u, msg) { const m = json(msg); for (const ws of this.ctx.getWebSockets()) { if (ws.readyState !== 1) continue; if (this.quem(ws).u === u) continue; try { ws.send(m); } catch (e) {} } }
  enviar(u, msg) { const m = json(msg); for (const ws of this.socketsDe(u)) { try { ws.send(m); } catch (e) {} } }
  passageiros(ride) {
    return this.ctx.getWebSockets().filter(ws => ws.readyState === 1 && this.quem(ws).ride?.[0] === ride);
  }
  avisarTransporte(ride, estado) {
    const msg = json({ t: 'vl_transporte', ride, estado, agora: Date.now() });
    for (const ws of this.ctx.getWebSockets()) if (ws.readyState === 1) {
      if (this.quem(ws).z === 'v') { try { ws.send(msg); } catch (e) {} }
    }
  }
  online() {
    const mapa = {};
    for (const ws of this.ctx.getWebSockets()) {
      if (ws.readyState !== 1) continue;
      const a = this.quem(ws);
      if (!a.u) continue;
      const j = a.j || (a.sala && this.salas && this.salas[a.sala] ? this.salas[a.sala].jogo : '');
      mapa[a.u] = { u: a.u, n: a.n || '', f: a.f || '', sala: a.sala || '', j, c: a.c || '', p: a.p || null, z: a.z || 's', av: a.av || null, q: a.q || null, tr: a.tr || null };
    }
    return Object.values(mapa);
  }
  avisarOnline() {
    const m = json({ t: 'online', lista: this.online() });
    for (const ws of this.ctx.getWebSockets()) { try { ws.send(m); } catch (e) {} }
  }
  pub(s) { return { id: s.id, jogo: s.jogo, a: s.a, b: s.b, na: s.na, nb: s.nb, estado: s.estado, v: s.v, chat: s.chat.slice(-60), fim: s.fim || '', at: s.at, serie: s.serie || { n: 0, w: {} }, hist: this.hist(s), poi: s.poi ? (s.poi.res ? s.poi : { par: s.poi.par, impar: s.poi.impar, ja: Object.keys(s.poi.n || {}), k: s.poi.k }) : null }; }
  async fetch(req) {
    const u = (req.headers.get('X-User') || '').toLowerCase();
    if (!u) return new Response('sem usuário', { status: 401 });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('use websocket', { status: 426 });
    const par = new WebSocketPair();
    this.ctx.acceptWebSocket(par[1], [u]);
    par[1].serializeAttachment({ u, n: '', f: '', at: Date.now() });
    return new Response(null, { status: 101, webSocket: par[0] });
  }
  async carregaGrupos() {
    if (!this.grupos) { this.grupos = (await this.ctx.storage.get('grupos')) || {}; }
    const lim = Date.now() - 2 * 864e5;
    for (const k of Object.keys(this.grupos)) if ((this.grupos[k].at || 0) < lim) delete this.grupos[k];
    return this.grupos;
  }
  async gravaGrupos() { await this.ctx.storage.put('grupos', this.grupos); }
  gpub(g) { return { id: g.id, jogo: g.jogo, dono: g.dono, membros: g.membros, conv: g.conv, nomes: g.nomes, max: g.max, op: g.op || null, estado: g.estado, v: g.v, fim: g.fim || '', chat: g.chat.slice(-40), at: g.at }; }
  gAvisa(g, msg, todos = true) { const quem = new Set(g.membros.concat(todos ? g.conv : [])); for (const u of quem) this.enviar(u, msg); }
  async grupoMsg(ws, eu, m) {
    const G = await this.carregaGrupos();
    if (m.t === 'g_criar') {
      const jogo = String(m.jogo || '').slice(0, 24), max = Math.max(2, Math.min(6, +m.max || 2));
      const para = [...new Set((Array.isArray(m.para) ? m.para : []).map(x => String(x).toLowerCase()))].filter(x => x && x !== eu.u && this.socketsDe(x).length).slice(0, max - 1);
      if (!jogo || !para.length) { ws.send(json({ t: 'erro', x: 'Ninguém dessa lista está online agora.' })); return; }
      for (const g of Object.values(G)) if (!g.estado && g.dono === eu.u) delete G[g.id];
      const id = 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const g = G[id] = { id, jogo, dono: eu.u, membros: [eu.u], conv: para, nomes: { [eu.u]: eu.n || eu.u }, max, op: m.op && typeof m.op === 'object' ? JSON.parse(JSON.stringify(m.op).slice(0, 2000)) : null, estado: null, v: 0, chat: [], at: Date.now() };
      await this.gravaGrupos();
      const p = this.gpub(g);
      for (const u of para) this.enviar(u, { t: 'g_convite', g: p, de: eu.u, nde: eu.n || eu.u });
      ws.send(json({ t: 'grupo', g: p })); return;
    }
    const g = G[m.id];
    if (!g) { ws.send(json({ t: 'g_sumiu', id: m.id, x: 'Essa partida não existe mais.' })); return; }
    const membro = g.membros.includes(eu.u);
    if (m.t === 'g_resp') {
      if (!g.conv.includes(eu.u)) return;
      g.conv = g.conv.filter(x => x !== eu.u);
      if (m.aceita && !g.estado && g.membros.length < g.max) { g.membros.push(eu.u); g.nomes[eu.u] = eu.n || eu.u; }
      else if (m.aceita) ws.send(json({ t: 'erro', x: 'Essa partida já começou.' }));
      g.at = Date.now(); await this.gravaGrupos();
      const p = this.gpub(g); this.gAvisa(g, { t: 'grupo', g: p, resp: { u: eu.u, n: eu.n || eu.u, ok: !!m.aceita } }); this.enviar(eu.u, { t: 'grupo', g: p }); return;
    }
    if (!membro) return;
    if (m.t === 'g_entrar') { ws.send(json({ t: 'grupo', g: this.gpub(g) })); return; }
    if (m.t === 'g_iniciar') {
      if (g.dono !== eu.u || g.membros.length < 2) return;
      g.conv = []; g.estado = m.estado || {}; g.v = 1; g.fim = ''; g.at = Date.now(); await this.gravaGrupos();
      this.gAvisa(g, { t: 'grupo', g: this.gpub(g), inicio: 1 }); return;
    }
    if (m.t === 'g_lance') {
      if (!g.estado) return;
      if (g.fim) { if (g.dono !== eu.u || m.fim || g.membros.length < 2) return; g.fim = ''; }
      if ((+m.v || 0) !== g.v + 1) { ws.send(json({ t: 'grupo', g: this.gpub(g), x: 'atrasado' })); return; }
      g.estado = m.estado; g.v++; g.at = Date.now(); if (m.fim) g.fim = String(m.fim).slice(0, 120);
      await this.gravaGrupos();
      this.gAvisa(g, { t: 'g_lance', id: g.id, estado: g.estado, v: g.v, por: eu.u, fim: g.fim || '' }, false); return;
    }
    if (m.t === 'g_venc') {
      if (g.reg === g.v) return; const l = [...new Set(Array.isArray(m.venc) ? m.venc : [])].filter(u => g.nomes[u]).slice(0, 6); if (!l.length) return;
      await this.carregar(); g.reg = g.v; for (const u of l) this.gv[u] = (this.gv[u] || 0) + 1;
      await this.ctx.storage.put('gv', this.gv); await this.gravaGrupos(); return;
    }
    if (m.t === 'g_rt') { const d = m.d; for (const u of g.membros) if (u !== eu.u) this.enviar(u, { t: 'g_rt', id: g.id, de: eu.u, d }); return; }
    if (m.t === 'g_chat') {
      const x = String(m.x || '').replace(/\s+/g, ' ').trim().slice(0, 300); if (!x) return;
      const c = { u: eu.u, x, t: Date.now() }; g.chat.push(c); if (g.chat.length > 100) g.chat = g.chat.slice(-100);
      g.at = Date.now(); await this.gravaGrupos(); this.gAvisa(g, { t: 'g_chat', id: g.id, c }, false); return;
    }
    if (m.t === 'g_sair') {
      g.membros = g.membros.filter(x => x !== eu.u);
      if (!g.estado && g.dono === eu.u) { g.fim = 'cancelada'; }
      else if (g.estado && !g.fim && g.membros.length < 2) g.fim = `${eu.n || eu.u} saiu da partida`;
      g.at = Date.now(); await this.gravaGrupos();
      const msg = { t: 'g_saiu', id: g.id, por: eu.u, nome: eu.n || eu.u, g: this.gpub(g) };
      this.gAvisa(g, msg); this.enviar(eu.u, msg); return;
    }
  }
  /* Mooncraft: a base na Lua é uma só para todo mundo (cada peça guardada numa chave) */
  async luaCarrega() {
    if (!this.luaB) { this.luaB = new Map(); const L = await this.ctx.storage.list({ prefix: 'lb:' }); for (const [k, v] of L) this.luaB.set(k.slice(3), v); }
    return this.luaB;
  }
  paraLua(u, msg) { const m = json(msg); for (const w of this.ctx.getWebSockets()) { if (w.readyState !== 1) continue; const a = this.quem(w); if (a.u === u || a.z !== 'l') continue; try { w.send(m); } catch (e) {} } }
  async luaMsg(ws, eu, m) {
    const B = await this.luaCarrega();
    if (m.t === 'lua_ini') { ws.send(json({ t: 'lua_mundo', b: [...B.values()] })); return; }
    const agora = Date.now(); this.rl = this.rl || new WeakMap(); const lq = (this.rl.get(ws) || []).filter(t => agora - t < 1000); if (lq.length >= 25) return; lq.push(agora); this.rl.set(ws, lq);
    const FORMAS = ['cubo', 'meio', 'rampa', 'escada', 'pilar', 'cupula', 'placa', 'obj'];
    if (m.t === 'lua_por') {
      const b = Array.isArray(m.b) ? m.b : [], [x, y, z] = b.slice(0, 3).map(v => Math.round(+v)), id = String(b[3] || '').slice(0, 12), f = String(b[4] || ''), r = Math.round(+b[5]) & 3;
      if (![x, y, z].every(Number.isFinite) || Math.abs(x) > 130 || Math.abs(z) > 130 || y < -30 || y > 220 || !/^[a-z]+$/.test(id) || !FORMAS.includes(f)) return;
      const k = x + ',' + y + ',' + z; if (B.has(k) || B.size >= 8000) return;
      const v = [x, y, z, id, f, r, eu.u]; B.set(k, v); await this.ctx.storage.put('lb:' + k, v);
      this.paraLua(eu.u, { t: 'lua_por', b: v }); return;
    }
    if (m.t === 'lua_tirar') {
      const k = String(m.k || '').slice(0, 30); if (!B.has(k)) return;
      B.delete(k); await this.ctx.storage.delete('lb:' + k); this.paraLua(eu.u, { t: 'lua_tirar', k, u: eu.u }); return;
    }
    if (m.t === 'lua_limpar') {
      const ks = [...B.entries()].filter(([, v]) => v[6] === eu.u).map(([k]) => k).slice(0, 2000); if (!ks.length) return;
      for (const k of ks) B.delete(k);
      for (let i = 0; i < ks.length; i += 128) await this.ctx.storage.delete(ks.slice(i, i + 128).map(k => 'lb:' + k));
      const msg = { t: 'lua_tirados', ks, u: eu.u }; this.paraLua(eu.u, msg); ws.send(json(msg)); return;
    }
  }
  /* Mooncraft: Fazenda da Lua (canteiros de todo mundo), Templo da Lua (ladrões que o Guardião enfrenta) e cura do Médico */
  async fazMsg(ws, eu, m) {
    if (!this.faz) this.faz = (await this.ctx.storage.get('luaFaz')) || {};
    const P = this.faz, agora = Date.now(), ev = String(m.ev || ''), i = Math.round(+m.i), TIPOS = ['morango', 'cenoura', 'tomate', 'alface', 'milho', 'abobora'];
    if (ev === 'ini') { ws.send(json({ t: 'lua_faz', ev: 'tudo', p: P, agora })); return; }
    if (!(i >= 0 && i < 200)) return; const k = String(i), v = P[k];
    if (ev === 'plantar') { const tipo = String(m.tipo || ''); if (v || !TIPOS.includes(tipo)) return; P[k] = [tipo, agora, 0, eu.u]; }
    else if (ev === 'regar') { if (!v || v[2]) return; v[2] = agora; }
    else if (ev === 'colher') { if (!v) return; const pr = (v[2] ? (v[2] - v[1]) + 2 * Math.max(0, agora - v[2]) : agora - v[1]) / 60000; if (pr < .9) return; delete P[k]; }
    else return;
    await this.ctx.storage.put('luaFaz', P);
    this.paraLua(eu.u, { t: 'lua_faz', ev: 'p', i, v: P[k] || null, u: eu.u, n: eu.n || eu.u, agora });
  }
  tplMsg(ws, eu, m) {
    const T = this.tpl || (this.tpl = { prox: 0, volta: 0, lad: null, nid: 1 }), agora = Date.now(), ev = String(m.ev || '');
    const pub = () => ({ t: 'lua_tpl', ev: 'estado', lad: T.lad, prox: T.prox, volta: T.volta, agora });
    if (T.lad && agora - T.lad.t0 > 90000) { T.lad = null; T.prox = agora + 60000; }
    if (ev === 'estado') { ws.send(json(pub())); return; }
    if (ev === 'tick') {
      if (!T.prox) { T.prox = agora + 15000; this.paraLuaTodos(pub(), eu.u); return; }
      if (!T.lad && agora >= T.prox && agora >= T.volta) { const n = 3 + Math.floor(Math.random() * 2);
        T.lad = { id: T.nid++, t0: agora, a: Array.from({ length: n }, (_, k) => ({ id: k + 1, ang: Math.round((k / n * 6.28 + Math.random() * .8) * 100) / 100 })), presos: [] };
        this.paraLuaTodos({ t: 'lua_tpl', ev: 'ladroes', lad: T.lad, agora }, eu.u); }
      return; }
    if (ev === 'prende') { const L = T.lad, id = Math.round(+m.id); if (!L || L.id !== Math.round(+m.lid) || !L.a.some(a => a.id === id) || L.presos.includes(id)) return; L.presos.push(id);
      this.paraLuaTodos({ t: 'lua_tpl', ev: 'prende', lid: L.id, id, u: eu.u, agora }, eu.u);
      if (L.presos.length >= L.a.length) { T.lad = null; T.prox = agora + 120000; this.paraLuaTodos({ t: 'lua_tpl', ev: 'salvo', u: eu.u, n: eu.n || eu.u, prox: T.prox, agora }, eu.u); }
      return; }
    if (ev === 'roubou') { const L = T.lad; if (!L || L.id !== Math.round(+m.lid) || agora - L.t0 < 48000) return; T.lad = null; T.volta = agora + 60000; T.prox = T.volta + 30000;
      this.paraLuaTodos({ t: 'lua_tpl', ev: 'roubou', volta: T.volta, prox: T.prox, agora }, eu.u); }
  }
  curaMsg(eu, m) {
    const agora = Date.now(); this.curaT = this.curaT || new Map(); if (agora - (this.curaT.get(eu.u) || 0) < 4000) return; this.curaT.set(eu.u, agora);
    const para = [...new Set((Array.isArray(m.para) ? m.para : []).slice(0, 8).map(x => String(x).toLowerCase()))];
    for (const u of para) if (u && u !== eu.u) this.enviar(u, { t: 'lua_cura', de: eu.u, n: eu.n || eu.u });
  }
  /* ===== história compartilhada (bunker → abdução → resgate na Lua) e aventura na Lua: a mesma cena para todo mundo ===== */
  /* aventura do submarino em modo multiplayer: uma só para todo mundo */
  async marCarrega() { if (this.marJ === undefined) this.marJ = (await this.ctx.storage.get('marJogo')) || null; return this.marJ; }
  marMescla(a, b) { const MAX = ['m', 'e1', 'e2', 'e3', 'e4', 'anel', 'anel4', 'blocos'], r = Object.assign({}, a || {});
    for (const k in b) { const x = b[k], y = r[k]; if (k === 'voz') continue;
      if (MAX.includes(k) && typeof x === 'number') r[k] = Math.max(+y || 0, x);
      else if (Array.isArray(x) && Array.isArray(y)) { const st = new Set(y.map(v => JSON.stringify(v))); r[k] = y.concat(x.filter(v => !st.has(JSON.stringify(v)))); }
      else r[k] = x; }
    return r; }
  /* construções no fundo do mar (multiplayer): blocos guardados como no Mooncraft */
  async marbCarrega() { if (!this.marB) { this.marB = new Map(); const L = await this.ctx.storage.list({ prefix: 'mb:' }); for (const [k, v] of L) this.marB.set(k.slice(3), v); } return this.marB; }
  async marbMsg(ws, eu, m) { const B = await this.marbCarrega();
    if (m.t === 'marb_ini') { ws.send(json({ t: 'marb_mundo', b: [...B.values()] })); return; }
    const agora = Date.now(); this.rlb = this.rlb || new WeakMap(); const lq = (this.rlb.get(ws) || []).filter(t => agora - t < 1000); if (lq.length >= 20) return; lq.push(agora); this.rlb.set(ws, lq);
    if (m.t === 'marb_por') { const b = Array.isArray(m.b) ? m.b : [], [x, y, z] = b.slice(0, 3).map(v => Math.round(+v)), id = String(b[3] || '').slice(0, 10), f = String(b[4] || ''), r = Math.round(+b[5]) & 3;
      if (![x, y, z].every(Number.isFinite) || Math.hypot(x, z) > 230 || y < -70 || y > 80 || !/^[a-z]+$/.test(id) || !['cubo', 'meio', 'pilar', 'cupula', 'placa'].includes(f)) return;
      const k = x + ',' + y + ',' + z; if (B.has(k) || B.size >= 6000) return; const v = [x, y, z, id, f, r, eu.u]; B.set(k, v); await this.ctx.storage.put('mb:' + k, v); this.paraOutros(eu.u, { t: 'marb_por', b: v }); return; }
    if (m.t === 'marb_tirar') { const k = String(m.k || '').slice(0, 30); if (!B.has(k)) return; B.delete(k); await this.ctx.storage.delete('mb:' + k); this.paraOutros(eu.u, { t: 'marb_tirar', k }); } }
  async marMsg(ws, eu, m) {
    const s = m.s && typeof m.s === 'object' && !Array.isArray(m.s) ? m.s : null; if (s && JSON.stringify(s).length > 40000) return;
    if (!eu.mm) { eu.mm = 1; ws.serializeAttachment(eu); }
    let J = await this.marCarrega();
    if (m.t === 'mar_ini') { if (!J && s) { J = this.marJ = { s, v: 1 }; await this.ctx.storage.put('marJogo', J); } ws.send(json({ t: 'mar_jogo', s: J ? J.s : null, v: J ? J.v : 0, ini: 1 })); return; }
    if (!s) return; J = this.marJ = { s: J ? this.marMescla(J.s, s) : s, v: (J ? J.v : 0) + 1 }; await this.ctx.storage.put('marJogo', J);
    const msg = json({ t: 'mar_jogo', s: J.s, v: J.v, de: eu.u });
    for (const w of this.ctx.getWebSockets()) { if (w.readyState !== 1) continue; const a = this.quem(w); if (!a.mm) continue; try { w.send(msg); } catch (e) {} } }
  async histCarrega() { if (!this.hist) this.hist = (await this.ctx.storage.get('hist')) || { etapa: 0, pistas: [], v: 0 }; return this.hist; }
  async histGrava() { this.hist.v = (this.hist.v || 0) + 1; await this.ctx.storage.put('hist', this.hist); }
  paraTodos(msg) { const s = json(msg); for (const w of this.ctx.getWebSockets()) { if (w.readyState !== 1) continue; try { w.send(s); } catch (e) {} } }
  paraLuaTodos(msg, mais) { const s = json(msg); for (const w of this.ctx.getWebSockets()) { if (w.readyState !== 1) continue; const a = this.quem(w); if (a.z !== 'l' && a.u !== mais) continue; try { w.send(s); } catch (e) {} } }
  naLua(mais) { const s = new Set(); for (const w of this.ctx.getWebSockets()) { const a = this.quem(w); if (a.u && (a.z === 'l' || a.u === mais)) s.add(a.u); } return [...s]; }
  lavEstado() { const L = this.lav || (this.lav = { prox: Date.now() + 300000, ataque: null, chefe: null, nid: 1 }); return L; }
  lavPub(L) { return { prox: L.prox, ataque: L.ataque, chefe: L.chefe ? { vida: L.chefe.vida } : null, agora: Date.now() }; }
  novosAliens(L, n, alvos) { const a = []; for (let i = 0; i < n; i++) a.push({ id: L.nid++, alvo: alvos[i % alvos.length] || '', ang: Math.round(Math.random() * 628) / 100, dist: 6.5 + Math.round(Math.random() * 35) / 10 }); return a; }
  async histMsg(ws, eu, m) {
    const h = await this.histCarrega(), agora = Date.now();
    if (m.t === 'hist') { ws.send(json({ t: 'hist', h })); return; }
    if (m.t === 'hist_bunker') { if (h.etapa === 2) { this.paraTodos({ t: 'hist', h, abd: eu.u, n: eu.n || eu.u }); return; } h.etapa = 2; h.pistas = []; await this.histGrava(); this.paraTodos({ t: 'hist', h, abd: eu.u, n: eu.n || eu.u }); return; }
    if (m.t === 'hist_reinicia') { if (h.etapa < 3) return; h.etapa = 0; h.pistas = []; await this.histGrava(); this.paraTodos({ t: 'hist', h }); return; }
    if (m.t !== 'lua_av') return;
    const L = this.lavEstado(), ev = String(m.ev || '');
    if (ev === 'estado') { ws.send(json({ t: 'lua_av', ev: 'estado', h, ...this.lavPub(L) })); return; }
    if (ev === 'tick') {
      if (L.ataque && agora - L.ataque.t0 > 150000 && !L.chefe) { L.ataque = null; L.prox = agora + 300000; this.paraLuaTodos({ t: 'lua_av', ev: 'fim', prox: L.prox, agora }, eu.u); return; }
      if (!L.ataque && !L.chefe && agora >= L.prox) { const alvos = this.naLua(eu.u), n = Math.min(8, 2 + alvos.length * 2);
        L.ataque = { id: L.nid++, t0: agora, aliens: this.novosAliens(L, n, alvos), presos: [] }; this.paraLuaTodos({ t: 'lua_av', ev: 'ataque', ataque: L.ataque, agora }, eu.u); return; }
      if (L.chefe && agora >= L.chefe.reforco) { L.chefe.reforco = agora + 14000; const alvos = this.naLua(eu.u), novos = this.novosAliens(L, 2, alvos.sort(() => Math.random() - .5));
        if (!L.ataque) L.ataque = { id: L.nid++, t0: agora, aliens: [], presos: [] }; L.ataque.aliens.push(...novos); this.paraLuaTodos({ t: 'lua_av', ev: 'reforco', aliens: novos, agora }, eu.u); }
      return;
    }
    if (ev === 'prende') { const id = +m.id, A = L.ataque; if (!A || !A.aliens.some(a => a.id === id) || A.presos.includes(id)) return; A.presos.push(id);
      this.paraLuaTodos({ t: 'lua_av', ev: 'prende', id, u: eu.u }, eu.u);
      if (A.presos.length >= A.aliens.length && !L.chefe) { L.ataque = null; L.prox = agora + 300000; this.paraLuaTodos({ t: 'lua_av', ev: 'fim', prox: L.prox, agora, u: eu.u, n: eu.n || eu.u }, eu.u); }
      return; }
    if (ev === 'pista') { const i = Math.round(+m.i); if (h.etapa !== 2 || !(i >= 0 && i < 5) || h.pistas[i]) return; h.pistas[i] = 1; await this.histGrava(); this.paraTodos({ t: 'hist', h, pista: i, u: eu.u, n: eu.n || eu.u }); return; }
    if (ev === 'chefe') { if (h.etapa !== 2) { ws.send(json({ t: 'hist', h })); return; }
      /* o rei já apareceu antes (alguém saiu da Lua no meio da batalha): mostra de novo para quem chegou no castelo */
      if (L.chefe) { ws.send(json({ t: 'lua_av', ev: 'chefe', vida: L.chefe.vida, u: eu.u, n: eu.n || eu.u, agora })); return; } L.chefe = { vida: 12, reforco: agora + 12000 }; this.paraLuaTodos({ t: 'lua_av', ev: 'chefe', vida: 12, u: eu.u, n: eu.n || eu.u, agora }, eu.u); return; }
    if (ev === 'acerta') { if (!L.chefe) return; L.chefe.vida -= Math.max(1, Math.min(3, Math.round(+m.n) || 1)); if (L.chefe.vida > 0) { this.paraLuaTodos({ t: 'lua_av', ev: 'vida', vida: L.chefe.vida, u: eu.u }, eu.u); return; }
      L.chefe = null; L.ataque = null; L.prox = agora + 300000; h.etapa = 3; await this.histGrava();
      this.paraLuaTodos({ t: 'lua_av', ev: 'vitoria', u: eu.u, n: eu.n || eu.u, prox: L.prox, agora }, eu.u); this.paraTodos({ t: 'hist', h }); return; }
  }
  async webSocketMessage(ws, raw) {
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    const eu = this.quem(ws);
    if (!eu.u) return;
    if (m.t === 'rt') {
      await this.carregar(); const s = this.salas[m.sala]; if (!s || s.fim) return;
      const outro = eu.u === s.a ? s.b : s.a; this.enviar(outro, { t: 'rt', sala: s.id, d: m.d }); return;
    }
    if (m.t === 'pos') {
      const p = Array.isArray(m.p) ? m.p.slice(0, 3).map(v => Math.round((+v || 0) * 100) / 100) : null; if (!p) return;
      const z = m.z === 'v' ? 'v' : m.z === 'l' ? 'l' : m.z === 'm' ? 'm' : m.z === 'n' ? 'n' : 's', entrouParque = z === 'v' && eu.z !== 'v';
      const L = z === 'v' ? [200, -200, 200] : z === 'l' ? [700, -700, 700] : z === 'm' ? [240, -240, 240] : z === 'n' ? [1200, -1200, 1200] : [14, -10, 46]; p[0] = Math.max(-L[0], Math.min(L[0], p[0])); p[1] = Math.max(L[1], Math.min(L[2], p[1])); eu.p = p; eu.z = z;
      const lim = (v, a, b) => Math.round(100 * Math.max(a, Math.min(b, Number(v) || 0))) / 100;
      const saiu = eu.ride?.[0];
      if (z !== 'v' || m.q?.[0] !== saiu) { eu.ride = null; eu.tr = null; }
      eu.q = z === 'v' && Array.isArray(m.q)
        ? [eu.ride?.[0] || '', eu.ride?.[1] ?? -1, lim(m.q[2], -1, 4), lim(m.q[3], -1, 1), lim(m.q[4], 0, .55), Number.isInteger(m.q[5]) && m.q[5] >= 0 && m.q[5] <= 2 ? m.q[5] : -1, m.q[6] === 1 ? 1 : m.q[6] === 2 ? 2 : 0]
        : z !== 'v' && Array.isArray(m.q)
          ? m.q.slice(0, 10).map(v => typeof v === 'string' ? v.slice(0, 40) : lim(v, -1200, 1200))
          : null;
      ws.serializeAttachment(eu);
      if (entrouParque) for (const ride of ['barco', 'balao']) {
        const estado = this.passageiros(ride).map(s => this.quem(s).tr).find(Boolean) || null;
        ws.send(json({ t: 'vl_transporte', ride, estado, agora: Date.now() }));
      }
      if (!eu.ride && transporte(saiu) && !this.passageiros(saiu).length) this.avisarTransporte(saiu, null);
      this.paraOutros(eu.u, { t: 'pos', u: eu.u, p, z, q: eu.q }); return;
    }
    if (m.t === 'vl_transporte') {
      const ride = eu.ride?.[0], v = eu.tr;
      if ((ride !== 'barco' && ride !== 'balao') || !v || eu.z !== 'v') return;
      const at = Date.now(), from = alturaViagem(v, at);
      let to;
      if (ride === 'barco') {
        if (m.acao !== 'navegar' || v.to !== 0) return;
        to = 1;
      } else {
        if (!['subir', 'descer', 'parar'].includes(m.acao)) return;
        to = m.acao === 'subir' ? 20 : m.acao === 'descer' ? 0 : from;
      }
      const estado = { ...v, at, from, to };
      for (const passageiro of this.passageiros(ride)) {
        const a = this.quem(passageiro); a.tr = estado; passageiro.serializeAttachment(a);
      }
      this.avisarTransporte(ride, estado); return;
    }
    if (m.t === 'vl_assento' && eu.z === 'v') {
      const ride = m.ride, total = typeof ride === 'string' && Object.hasOwn(ASSENTOS, ride) ? ASSENTOS[ride] : 0;
      if (!total) return;
      const at = Date.now(), origem = m.origem === 1 ? 1 : 0;
      const trip = transporte(ride) ? this.passageiros(ride).map(s => this.quem(s).tr).find(Boolean) : null;
      const embarqueFechado = trip && (ride === 'barco' ? trip.origem !== origem || trip.to !== 0 : trip.to !== 0 || alturaViagem(trip, at) > .12);
      const usados = new Set();
      for (const outro of this.ctx.getWebSockets()) {
        if (outro === ws || outro.readyState !== 1) continue;
        const a = this.quem(outro);
        if (a.z === 'v' && a.ride?.[0] === ride) usados.add(a.ride[1]);
      }
      const escolhe = ride === 'carrossel' || ride === 'lancha';
      let lugar = escolhe && Number.isInteger(m.lugar) ? m.lugar : 0;
      if (!escolhe) while (usados.has(lugar)) lugar++;
      if (embarqueFechado) lugar = -2;
      else if (lugar < 0 || lugar >= total || usados.has(lugar)) lugar = -1;
      if (lugar >= 0) {
        eu.ride = [ride, lugar]; eu.tr = transporte(ride) ? trip || { ride, origem, at, from: 0, to: 0 } : null;
        ws.serializeAttachment(eu);
        if (eu.tr) this.avisarTransporte(ride, eu.tr);
      }
      ws.send(json({ t: 'vl_assento', ride, lugar, estado: eu.tr || null, agora: at, pedido: Number(m.pedido) || 0 })); return;
    }
    if (m.t === 'bal') {
      const x = String(m.x || '').replace(/\s+/g, ' ').trim().slice(0, 140); if (!x) return;
      const agora = Date.now(); if (eu.bt && agora - eu.bt < 1200) return; eu.bt = agora; ws.serializeAttachment(eu);
      const z = eu.z || 's', msg = json({ t: 'bal', u: eu.u, n: eu.n || eu.u, x });
      for (const w of this.ctx.getWebSockets()) { if (w.readyState !== 1) continue; const a = this.quem(w); if (!a.u || a.u === eu.u || (a.z || 's') !== z) continue; try { w.send(msg); } catch (e) {} }
      return;
    }
    if (m.t === 'buzz') {
      const para = String(m.para || '').toLowerCase(); if (!para || para === eu.u || !this.socketsDe(para).length) return;
      const agora = Date.now(), ESPERA = 8000;
      if (eu.zt && agora - eu.zt < ESPERA) { ws.send(json({ t: 'buzz_espera', s: Math.ceil((ESPERA - (agora - eu.zt)) / 1000) })); return; }
      eu.zt = agora; ws.serializeAttachment(eu);
      this.enviar(para, { t: 'buzz', de: eu.u, n: eu.n || eu.u }); ws.send(json({ t: 'buzz_ok', para })); return;
    }
    if (m.t === 'mar_ini' || m.t === 'mar_s') { await this.marMsg(ws, eu, m); return; }
    if (m.t === 'marb_ini' || m.t === 'marb_por' || m.t === 'marb_tirar') { await this.marbMsg(ws, eu, m); return; }
    if (m.t === 'lua_ini' || m.t === 'lua_por' || m.t === 'lua_tirar' || m.t === 'lua_limpar') { await this.luaMsg(ws, eu, m); return; }
    if (m.t === 'hist' || m.t === 'hist_bunker' || m.t === 'hist_reinicia' || m.t === 'lua_av') { const agora = Date.now(); this.rlh = this.rlh || new WeakMap(); const lq = (this.rlh.get(ws) || []).filter(t => agora - t < 1000); if (lq.length >= 20) return; lq.push(agora); this.rlh.set(ws, lq); await this.histMsg(ws, eu, m); return; }
    if (m.t === 'lua_faz' || m.t === 'lua_tpl' || m.t === 'lua_cura') { const agora = Date.now(); this.rlx = this.rlx || new WeakMap(); const lq = (this.rlx.get(ws) || []).filter(t => agora - t < 1000); if (lq.length >= 12) return; lq.push(agora); this.rlx.set(ws, lq);
      if (m.t === 'lua_faz') await this.fazMsg(ws, eu, m); else if (m.t === 'lua_tpl') this.tplMsg(ws, eu, m); else this.curaMsg(eu, m); return; }
    if (m.t === 'emo') { const e = String(m.e || ''); if (['👋', '😂', '❤️', '👍', '🎉', '😮'].includes(e)) this.paraOutros(eu.u, { t: 'emo', u: eu.u, e }); return; }
    await this.carregar();
    if (m.t === 'ola') {
      eu.n = String(m.n || '').slice(0, 30); eu.f = String(m.f || '').slice(0, 60); eu.sala = ''; eu.j = ''; eu.z = 's'; eu.p = null; eu.ride = null; eu.tr = null; eu.q = null;
      eu.c = /^#[0-9a-f]{3,8}$/i.test(String(m.c || '')) ? String(m.c) : '';
      eu.av = null;
      if (m.av && typeof m.av === 'object') { const av = {}; for (const k of ['p', 'h', 'hc', 'r', 'rc', 'c', 's', 'a', 'o', 'b']) { const v = m.av[k]; if (Number.isInteger(v) && v >= -1 && v <= 40) av[k] = v; } eu.av = av; }
      ws.serializeAttachment(eu);
      if (eu.n && this.nomes[eu.u] !== eu.n) { this.nomes[eu.u] = eu.n; await this.ctx.storage.put('nomes', this.nomes); }
      const cv = this.meusConvites((await this.ctx.storage.get('convites')) || {}, eu.u);
      const minhas = Object.values(this.salas).filter(s => !s.fim && (s.a === eu.u || s.b === eu.u)).map(s => this.pub(s));
      const grupos = Object.values(await this.carregaGrupos()).filter(g => !g.fim && (g.membros.includes(eu.u) || g.conv.includes(eu.u))).map(g => this.gpub(g));
      ws.send(json({ t: 'bemvindo', eu: eu.u, minhas, grupos, convites: cv.filter(c => c.para === eu.u).map(c => ({ id: c.id, de: c.de, nde: c.nde, jogo: c.jogo })), meu: (cv.find(c => c.de === eu.u) || null) }));
      /* já manda o mural e o placar ao entrar: assim os recados aparecem na parede para todo mundo, mesmo para quem estava fora quando foram pregados */
      ws.send(json({ t: 'hist', h: await this.histCarrega() }));
      ws.send(json({ t: 'mural', lista: this.mural })); ws.send(json({ t: 'placar', placar: this.placar, nomes: this.nomes, gv: this.gv }));
      this.avisarOnline(); return;
    }
    if (m.t === 'onde') { eu.sala = String(m.sala || '').slice(0, 40); eu.j = String(m.j || '').slice(0, 12); ws.serializeAttachment(eu); this.avisarOnline(); return; }
    if (m.t === 'convite') {
      const para = String(m.para || '').toLowerCase(), jogo = String(m.jogo || '').slice(0, 20);
      if (!para || para === eu.u || !this.socketsDe(para).length) { ws.send(json({ t: 'erro', x: 'Essa pessoa não está online agora.', conv: 1 })); return; }
      const conv = (await this.ctx.storage.get('convites')) || {};
      const pend = this.meusConvites(conv, eu.u).find(c => c.de === eu.u);
      if (pend) { ws.send(json({ t: 'erro', x: 'Você já mandou um convite. Espere a resposta ou cancele antes de mandar outro.', conv: 1, meu: pend })); return; }
      const id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      conv[id] = { id, de: eu.u, nde: eu.n, para, jogo, at: Date.now() };
      for (const k of Object.keys(conv)) if (Date.now() - conv[k].at > 10 * 60e3) delete conv[k];
      await this.ctx.storage.put('convites', conv);
      this.enviar(para, { t: 'convite', id, de: eu.u, nde: eu.n, jogo });
      ws.send(json({ t: 'convite_ok', id, para, jogo })); return;
    }
    if (m.t === 'resposta') {
      const conv = (await this.ctx.storage.get('convites')) || {}; const c = conv[m.id];
      if (!c || c.para !== eu.u) { ws.send(json({ t: 'erro', x: 'Esse convite já expirou.' })); return; }
      delete conv[m.id]; await this.ctx.storage.put('convites', conv);
      if (!m.aceita) { this.enviar(c.de, { t: 'recusado', por: eu.u, nome: eu.n, jogo: c.jogo }); return; }
      const id = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const velha = Object.values(this.salas).find(x => x.jogo === c.jogo && this.par(x.a, x.b) === this.par(c.de, eu.u));
      if (velha && velha.estado && !velha.fim) {
        if (velha.a === c.de) { velha.na = c.nde || c.de; velha.nb = eu.n || eu.u; } else { velha.nb = c.nde || c.de; velha.na = eu.n || eu.u; }
        velha.at = Date.now(); await this.gravar();
        const p = this.pub(velha); this.enviar(velha.a, { t: 'sala', sala: p }); this.enviar(velha.b, { t: 'sala', sala: p }); return;
      }
      const tempoReal = c.jogo === 'pingpong' || c.jogo === 'pebolim';
      const A = { u: c.de, n: c.nde || c.de }, B = { u: eu.u, n: eu.n || eu.u };
      let s;
      if (velha) {
        s = velha; const se = s.serie || { n: 0, w: {} }; if (Math.max(0, ...Object.values(se.w)) >= 2) s.serie = { n: 0, w: {} };
        Object.assign(s, { a: A.u, b: B.u, na: A.n, nb: B.n, estado: null, v: 0, fim: '', at: Date.now() });
      } else { s = { id, jogo: c.jogo, a: A.u, b: B.u, na: A.n, nb: B.n, estado: null, v: 0, chat: [], at: Date.now(), serie: { n: 0, w: {} } }; this.salas[id] = s; }
      s.poi = tempoReal ? null : { par: A.u, impar: B.u, n: {}, k: Date.now() };
      await this.gravar();
      const p = this.pub(s);
      this.enviar(s.a, { t: 'sala', sala: p }); this.enviar(s.b, { t: 'sala', sala: p }); return;
    }
    if (m.t === 'cancelar_convite') {
      const conv = (await this.ctx.storage.get('convites')) || {}; const c = conv[m.id];
      if (c && c.de === eu.u) { delete conv[m.id]; await this.ctx.storage.put('convites', conv); this.enviar(c.para, { t: 'convite_cancelado', id: m.id }); }
      return;
    }
    if (m.t === 'zerar') {
      const jogo = String(m.jogo || '').slice(0, 20), com = String(m.com || '').toLowerCase(), J = this.placar[jogo] || {}, afetados = new Set([eu.u]);
      for (const k of Object.keys(J)) {
        const [u1, u2] = k.split('|'); if (u1 !== eu.u && u2 !== eu.u) continue; const o = u1 === eu.u ? u2 : u1;
        if (com !== '*' && o !== com) continue;
        J[k] = { w: {}, e: 0, ult: J[k].ult }; afetados.add(o);
      }
      await this.ctx.storage.put('placar', this.placar);
      for (const s of Object.values(this.salas)) {
        if (s.jogo !== jogo || (s.a !== eu.u && s.b !== eu.u)) continue; const o = s.a === eu.u ? s.b : s.a;
        if (com !== '*' && o !== com) continue;
        s.serie = { n: 0, w: {} }; const msg = { t: 'zerado', sala: s.id, jogo, por: eu.u, nome: eu.n, serie: s.serie, hist: this.hist(s) };
        this.enviar(s.a, msg); this.enviar(s.b, msg);
      }
      await this.gravar();
      for (const u of afetados) if (u !== 'cpu') this.enviar(u, { t: 'placar', placar: this.placar, nomes: this.nomes, zerou: u === eu.u ? '' : (eu.n || eu.u), jogo });
      return;
    }
    if (m.t === 'placar') { ws.send(json({ t: 'placar', placar: this.placar, nomes: this.nomes, gv: this.gv })); return; }
    if (m.t === 'mural') { ws.send(json({ t: 'mural', lista: this.mural })); return; }
    if (m.t === 'mural_add') {
      const x = String(m.x || '').replace(/\s+/g, ' ').trim().slice(0, 220); if (!x) return;
      if (eu.mt && Date.now() - eu.mt < 4000) { ws.send(json({ t: 'erro', x: 'Calma! Espere uns segundinhos para pregar outro recado.' })); return; }
      eu.mt = Date.now(); ws.serializeAttachment(eu);
      const para = String(m.para || '').toLowerCase().slice(0, 40), cor = Math.max(0, Math.min(5, Math.round(+m.cor) || 0));
      const b = { id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), u: eu.u, n: eu.n || eu.u, x, para: para && para !== eu.u ? para : '', cor, t: Date.now() };
      this.mural.push(b); if (this.mural.length > 80) this.mural = this.mural.slice(-80);
      await this.ctx.storage.put('mural', this.mural);
      const msg = json({ t: 'mural', lista: this.mural, novo: b }); for (const w of this.ctx.getWebSockets()) { try { w.send(msg); } catch (e) {} }
      return;
    }
    if (m.t === 'mural_del') {
      const i = this.mural.findIndex(b => b.id === m.id && b.u === eu.u); if (i < 0) return;
      this.mural.splice(i, 1); await this.ctx.storage.put('mural', this.mural);
      const msg = json({ t: 'mural', lista: this.mural }); for (const w of this.ctx.getWebSockets()) { try { w.send(msg); } catch (e) {} }
      return;
    }
    if (m.t === 'solo_res') {
      const jogo = String(m.jogo || '').slice(0, 20), res = m.res; if (!jogo || !['v', 'd', 'e'].includes(res)) return;
      const r = this.regPar(jogo, eu.u, 'cpu'); if (res === 'e') r.e++; else { const w = res === 'v' ? eu.u : 'cpu'; r.w[w] = (r.w[w] || 0) + 1; }
      r.at = Date.now(); await this.ctx.storage.put('placar', this.placar); return;
    }
    if (m.t && m.t.startsWith('g_')) { await this.grupoMsg(ws, eu, m); return; }
    const s = this.salas[m.sala];
    if (!s || (s.a !== eu.u && s.b !== eu.u)) { if (m.sala) ws.send(json({ t: 'erro', x: 'Essa partida não existe mais.', sala: m.sala })); return; }
    const outro = eu.u === s.a ? s.b : s.a;
    if (m.t === 'entrar') { ws.send(json({ t: 'sala', sala: this.pub(s) })); return; }
    if (m.t === 'poi') {
      const P = s.poi; const n = Math.round(+m.n); if (!P || P.res || s.estado || !(n >= 0 && n <= 5)) return;
      P.n[eu.u] = n;
      if (P.n[P.par] != null && P.n[P.impar] != null) {
        const soma = P.n[P.par] + P.n[P.impar], venc = soma % 2 === 0 ? P.par : P.impar;
        if (s.a !== venc) { const t1 = s.a; s.a = s.b; s.b = t1; const t2 = s.na; s.na = s.nb; s.nb = t2; }
        P.res = { soma, venc };
      }
      s.at = Date.now(); await this.gravar(); const p = this.pub(s); this.enviar(s.a, { t: 'sala', sala: p }); this.enviar(s.b, { t: 'sala', sala: p }); return;
    }
    if (m.t === 'lance') {
      if (s.fim) return;
      if (s.poi && !s.poi.res) s.poi = null;
      if ((+m.v || 0) !== s.v + 1) { ws.send(json({ t: 'sala', sala: this.pub(s), x: 'atrasado' })); return; }
      s.estado = m.estado; s.v = s.v + 1; s.at = Date.now(); if (m.fim) s.fim = String(m.fim).slice(0, 80);
      if (s.fim) await this.registrar(s, m.res === 'a' ? s.a : m.res === 'b' ? s.b : m.res === 'e' ? 'e' : '');
      await this.gravar();
      const msg = { t: 'lance', sala: s.id, estado: s.estado, v: s.v, por: eu.u, fim: s.fim || '', serie: s.serie || null, hist: this.hist(s) };
      this.enviar(s.a, msg); this.enviar(s.b, msg); return;
    }
    if (m.t === 'chat') {
      const x = String(m.x || '').replace(/\s+/g, ' ').trim().slice(0, 300); if (!x) return;
      const c = { u: eu.u, x, t: Date.now() }; s.chat.push(c); if (s.chat.length > MAX_CHAT) s.chat = s.chat.slice(-MAX_CHAT);
      s.at = Date.now(); await this.gravar();
      this.enviar(s.a, { t: 'chat', sala: s.id, c }); this.enviar(s.b, { t: 'chat', sala: s.id, c }); return;
    }
    if (m.t === 'revanche') { this.enviar(outro, { t: 'revanche', sala: s.id, de: eu.u }); return; }
    if (m.t === 'revanche_ok') {
      const se = s.serie || { n: 0, w: {} }; if (Math.max(0, ...Object.values(se.w)) >= 2) s.serie = { n: 0, w: {} };
      s.estado = null; s.v = 0; s.fim = ''; const tmp = s.a; s.a = s.b; s.b = tmp; const tn = s.na; s.na = s.nb; s.nb = tn; s.at = Date.now();
      s.poi = ['pingpong', 'pebolim'].includes(s.jogo) ? null : { par: s.a, impar: s.b, n: {}, k: Date.now() };
      await this.gravar(); const p = this.pub(s); this.enviar(s.a, { t: 'sala', sala: p }); this.enviar(s.b, { t: 'sala', sala: p }); return;
    }
    if (m.t === 'sair') {
      if (!s.fim) { s.fim = `${eu.n || eu.u} desistiu da partida`; await this.registrar(s, outro); }
      s.at = Date.now(); await this.gravar();
      const msg = { t: 'saiu', sala: s.id, por: eu.u, nome: eu.n, serie: s.serie || null, hist: this.hist(s) };
      this.enviar(outro, msg); this.enviar(eu.u, msg); return;
    }
  }
  async webSocketClose(ws) {
    const ride = this.quem(ws).ride?.[0];
    try { ws.close(); } catch (e) {}
    if (transporte(ride) && !this.passageiros(ride).some(s => s !== ws)) this.avisarTransporte(ride, null);
    this.avisarOnline();
  }
  async webSocketError(ws) { this.avisarOnline(); }
}
export default {
  async fetch() { return new Response('Sala de Jogos do Bastiland', { status: 200 }); }
};
