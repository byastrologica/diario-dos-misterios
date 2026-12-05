// Sala de Jogos do Bastiland: quem está online, convites, partidas de 2 jogadores e chat de cada partida.
// Um único Durable Object ("casa") cuida de tudo; o site (Pages) encaminha a conexão já com o usuário do login.
import { DurableObject } from 'cloudflare:workers';

const MAX_CHAT = 200;
const json = d => JSON.stringify(d);

export class Sala extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.salas = null; // carregado sob demanda
  }

  async carregar() {
    if (this.salas) return;
    this.salas = (await this.ctx.storage.get('salas')) || {};
    this.placar = (await this.ctx.storage.get('placar')) || {}; // {jogo: {"u1|u2": {w:{u:n}, e:n, ult:u}}}
    this.nomes = (await this.ctx.storage.get('nomes')) || {};
    // uma partida por dupla e por jogo: junta repetidas (fica a mais recente) e apaga as paradas há mais de 30 dias
    const lim = Date.now() - 30 * 864e5, vistas = {};
    for (const s of Object.values(this.salas).sort((x, y) => (y.at || 0) - (x.at || 0))) {
      const k = s.jogo + ':' + this.par(s.a, s.b);
      if ((s.at || 0) < lim || vistas[k]) delete this.salas[s.id]; else vistas[k] = 1;
    }
  }
  async gravar() { await this.ctx.storage.put('salas', this.salas); }
  par(a, b) { return [a, b].sort().join('|'); }
  regPar(jogo, u1, u2) { const J = this.placar[jogo] = this.placar[jogo] || {}; const k = this.par(u1, u2); return J[k] = J[k] || { w: {}, e: 0 }; }
  // guarda o resultado no placar da dupla e na série (melhor de 3) da partida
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

  online() {
    const mapa = {};
    for (const ws of this.ctx.getWebSockets()) {
      if (ws.readyState !== 1) continue;
      const a = this.quem(ws);
      if (!a.u) continue;
      const j = a.j || (a.sala && this.salas && this.salas[a.sala] ? this.salas[a.sala].jogo : '');
      mapa[a.u] = { u: a.u, n: a.n || '', f: a.f || '', sala: a.sala || '', j, c: a.c || '', p: a.p || null, av: a.av || null };
    }
    return Object.values(mapa);
  }
  avisarOnline() {
    const m = json({ t: 'online', lista: this.online() });
    for (const ws of this.ctx.getWebSockets()) { try { ws.send(m); } catch (e) {} }
  }
  pub(s) { return { id: s.id, jogo: s.jogo, a: s.a, b: s.b, na: s.na, nb: s.nb, estado: s.estado, v: s.v, chat: s.chat.slice(-60), fim: s.fim || '', at: s.at, serie: s.serie || { n: 0, w: {} }, hist: this.hist(s) }; }

  async fetch(req) {
    const u = (req.headers.get('X-User') || '').toLowerCase();
    if (!u) return new Response('sem usuário', { status: 401 });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('use websocket', { status: 426 });
    const par = new WebSocketPair();
    this.ctx.acceptWebSocket(par[1], [u]);
    par[1].serializeAttachment({ u, n: '', f: '', at: Date.now() });
    return new Response(null, { status: 101, webSocket: par[0] });
  }

  async webSocketMessage(ws, raw) {
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    const eu = this.quem(ws);
    if (!eu.u) return;
    if (m.t === 'rt') { // tempo real (ping pong, pebolim): só repassa, não guarda
      await this.carregar(); const s = this.salas[m.sala]; if (!s || s.fim) return;
      const outro = eu.u === s.a ? s.b : s.a; this.enviar(outro, { t: 'rt', sala: s.id, d: m.d }); return;
    }
    if (m.t === 'pos') { // posição na sala 3D: guarda no próprio aparelho conectado e repassa aos outros
      const p = Array.isArray(m.p) ? m.p.slice(0, 3).map(v => Math.round((+v || 0) * 100) / 100) : null; if (!p) return;
      p[0] = Math.max(-12, Math.min(12, p[0])); p[1] = Math.max(-9, Math.min(9, p[1])); eu.p = p; ws.serializeAttachment(eu);
      this.paraOutros(eu.u, { t: 'pos', u: eu.u, p }); return;
    }
    if (m.t === 'emo') { const e = String(m.e || ''); if (['👋', '😂', '❤️', '👍', '🎉', '😮'].includes(e)) this.paraOutros(eu.u, { t: 'emo', u: eu.u, e }); return; }
    await this.carregar();
    if (m.t === 'ola') {
      eu.n = String(m.n || '').slice(0, 30); eu.f = String(m.f || '').slice(0, 60); eu.sala = ''; eu.j = '';
      eu.c = /^#[0-9a-f]{3,8}$/i.test(String(m.c || '')) ? String(m.c) : '';
      eu.av = null; // bonequinho: só números pequenos, cada um escolhe as peças no cartão do detetive
      if (m.av && typeof m.av === 'object') { const av = {}; for (const k of ['p', 'h', 'hc', 'r', 'rc', 'c', 's', 'a', 'o', 'b']) { const v = m.av[k]; if (Number.isInteger(v) && v >= -1 && v <= 40) av[k] = v; } eu.av = av; }
      ws.serializeAttachment(eu);
      if (eu.n && this.nomes[eu.u] !== eu.n) { this.nomes[eu.u] = eu.n; await this.ctx.storage.put('nomes', this.nomes); }
      const cv = this.meusConvites((await this.ctx.storage.get('convites')) || {}, eu.u);
      const minhas = Object.values(this.salas).filter(s => !s.fim && (s.a === eu.u || s.b === eu.u)).map(s => this.pub(s));
      ws.send(json({ t: 'bemvindo', eu: eu.u, minhas, convites: cv.filter(c => c.para === eu.u).map(c => ({ id: c.id, de: c.de, nde: c.nde, jogo: c.jogo })), meu: (cv.find(c => c.de === eu.u) || null) }));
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
      if (velha && velha.estado && !velha.fim) { // partida parada no meio: continua de onde parou
        if (velha.a === c.de) { velha.na = c.nde || c.de; velha.nb = eu.n || eu.u; } else { velha.nb = c.nde || c.de; velha.na = eu.n || eu.u; }
        velha.at = Date.now(); await this.gravar();
        const p = this.pub(velha); this.enviar(velha.a, { t: 'sala', sala: p }); this.enviar(velha.b, { t: 'sala', sala: p }); return;
      }
      // quem começa (brancas, X, primeira jogada) alterna entre a mesma dupla em cada jogo
      const r = this.regPar(c.jogo, c.de, eu.u), tempoReal = c.jogo === 'pingpong' || c.jogo === 'pebolim';
      const euComeco = !tempoReal && r.ult === c.de;
      const A = euComeco ? { u: eu.u, n: eu.n || eu.u } : { u: c.de, n: c.nde || c.de }, B = euComeco ? { u: c.de, n: c.nde || c.de } : { u: eu.u, n: eu.n || eu.u };
      r.ult = A.u; await this.ctx.storage.put('placar', this.placar);
      let s;
      if (velha) { // mesma dupla, mesmo jogo: nova partida na mesma sala, mantendo a série e o chat
        s = velha; const se = s.serie || { n: 0, w: {} }; if (Math.max(0, ...Object.values(se.w)) >= 2) s.serie = { n: 0, w: {} };
        Object.assign(s, { a: A.u, b: B.u, na: A.n, nb: B.n, estado: null, v: 0, fim: '', at: Date.now() });
      } else { s = { id, jogo: c.jogo, a: A.u, b: B.u, na: A.n, nb: B.n, estado: null, v: 0, chat: [], at: Date.now(), serie: { n: 0, w: {} } }; this.salas[id] = s; }
      await this.gravar();
      const p = this.pub(s);
      this.enviar(s.a, { t: 'sala', sala: p }); this.enviar(s.b, { t: 'sala', sala: p }); return;
    }
    if (m.t === 'cancelar_convite') {
      const conv = (await this.ctx.storage.get('convites')) || {}; const c = conv[m.id];
      if (c && c.de === eu.u) { delete conv[m.id]; await this.ctx.storage.put('convites', conv); this.enviar(c.para, { t: 'convite_cancelado', id: m.id }); }
      return;
    }
    if (m.t === 'zerar') { // zera o placar de uma dupla (com = usuário ou 'cpu') ou todo o meu placar num jogo (com = '*')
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
    if (m.t === 'placar') { ws.send(json({ t: 'placar', placar: this.placar, nomes: this.nomes })); return; }
    if (m.t === 'solo_res') { // partida contra o computador
      const jogo = String(m.jogo || '').slice(0, 20), res = m.res; if (!jogo || !['v', 'd', 'e'].includes(res)) return;
      const r = this.regPar(jogo, eu.u, 'cpu'); if (res === 'e') r.e++; else { const w = res === 'v' ? eu.u : 'cpu'; r.w[w] = (r.w[w] || 0) + 1; }
      r.at = Date.now(); await this.ctx.storage.put('placar', this.placar); return;
    }
    const s = this.salas[m.sala];
    if (!s || (s.a !== eu.u && s.b !== eu.u)) { if (m.sala) ws.send(json({ t: 'erro', x: 'Essa partida não existe mais.', sala: m.sala })); return; }
    const outro = eu.u === s.a ? s.b : s.a;
    if (m.t === 'entrar') { ws.send(json({ t: 'sala', sala: this.pub(s) })); return; }
    if (m.t === 'lance') {
      if (s.fim) return;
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
      const se = s.serie || { n: 0, w: {} }; if (Math.max(0, ...Object.values(se.w)) >= 2) s.serie = { n: 0, w: {} }; // série decidida: começa outra
      s.estado = null; s.v = 0; s.fim = ''; const tmp = s.a; s.a = s.b; s.b = tmp; const tn = s.na; s.na = s.nb; s.nb = tn; s.at = Date.now();
      if (!['pingpong', 'pebolim'].includes(s.jogo)) { this.regPar(s.jogo, s.a, s.b).ult = s.a; await this.ctx.storage.put('placar', this.placar); }
      await this.gravar(); const p = this.pub(s); this.enviar(s.a, { t: 'sala', sala: p }); this.enviar(s.b, { t: 'sala', sala: p }); return;
    }
    if (m.t === 'sair') {
      if (!s.fim) { s.fim = `${eu.n || eu.u} desistiu da partida`; await this.registrar(s, outro); }
      s.at = Date.now(); await this.gravar();
      const msg = { t: 'saiu', sala: s.id, por: eu.u, nome: eu.n, serie: s.serie || null, hist: this.hist(s) };
      this.enviar(outro, msg); this.enviar(eu.u, msg); return;
    }
  }

  async webSocketClose(ws) { try { ws.close(); } catch (e) {} this.avisarOnline(); }
  async webSocketError(ws) { this.avisarOnline(); }
}

export default {
  async fetch() { return new Response('Sala de Jogos do Bastiland', { status: 200 }); }
};
