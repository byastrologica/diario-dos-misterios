// Correio do Bastiland: mensagens de texto entre as crianças da família.
// Precisa de um KV ligado ao projeto com o nome CORREIO. Quem está logado vem do porteiro (_middleware.js). Ativado em 04/12/2026.
const MAX_TXT = 500, MAX_CONV = 500;
const lista = env => {
  const m = [];
  String(env.USUARIOS || '').split(/[\n,;]+/).forEach(l => { const i = l.indexOf(':'); if (i > 0) m.push(l.slice(0, i).trim().toLowerCase()); });
  return [...new Set(m)];
};
const par = (a, b) => 'conv:' + [a, b].sort().join('|');
const json = (st, d) => new Response(JSON.stringify(d), { status: st, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

export async function onRequest(ctx) {
  const eu = ctx.data && ctx.data.user;
  if (!eu) return json(401, { erro: 'sem login' });
  const KV = ctx.env.CORREIO;
  if (!KV) return json(503, { erro: 'correio ainda não configurado' });
  const todos = lista(ctx.env).filter(u => u !== eu);
  const ler = async k => { try { return JSON.parse((await KV.get(k)) || '[]'); } catch (e) { return []; } };

  // Perfil público de cada usuário: apelido e frase do dia (aparece como "Apelido (USUÁRIO)").
  const perfis = async us => { const o = {}; for (const u of us) { try { const v = JSON.parse((await KV.get(`perfil:${u}`)) || 'null'); if (v) o[u] = { n: v.n || '', s: v.s || '' }; } catch (e) {} } return o; };
  const lerContatos = async () => { try { return JSON.parse((await KV.get(`contatos:${eu}`)) || '[]'); } catch (e) { return []; } };

  if (ctx.request.method === 'GET') {
    // Só aparece quem a criança já digitou ou quem já trocou mensagem com ela.
    const salvos = await lerContatos();
    const convs = {};
    const amigos = [];
    let naoLidas = 0;
    for (const u of todos) {
      const c = await ler(par(eu, u));
      if (!c.length && !salvos.includes(u)) continue;
      amigos.push(u);
      const lido = Number((await KV.get(`lido:${eu}:${u}`)) || 0);
      const novas = c.filter(m => m.f !== eu && m.t > lido).length;
      naoLidas += novas;
      convs[u] = { msgs: c.slice(-200), novas };
    }
    amigos.sort((a, b) => salvos.indexOf(b) - salvos.indexOf(a));
    return json(200, { eu, amigos, convs, naoLidas, perfis: await perfis([eu, ...amigos]) });
  }

  if (ctx.request.method === 'POST') {
    let p; try { p = await ctx.request.json(); } catch (e) { return json(400, { erro: 'pedido inválido' }); }
    if (p.perfil !== undefined) {
      const f = p.perfil || {};
      const n = String(f.nick || '').replace(/\s+/g, ' ').trim().slice(0, 30);
      const st = String(f.frase || '').replace(/\s+/g, ' ').trim().slice(0, 60);
      await KV.put(`perfil:${eu}`, JSON.stringify({ n, s: st, t: Date.now() }));
      return json(200, { ok: true });
    }
    if (p.busca !== undefined) {
      // Busca por nome de usuário: precisa de pelo menos 2 letras e mostra no máximo 5 nomes.
      const q = String(p.busca || '').trim().toLowerCase();
      if (q.length < 2) return json(400, { erro: 'digite pelo menos 2 letras' });
      const ach = todos.filter(u => u === q || u.startsWith(q)).sort((x, y) => (x === q ? -1 : y === q ? 1 : x.localeCompare(y))).slice(0, 5);
      return json(200, { achados: ach, perfis: await perfis(ach) });
    }
    if (p.add !== undefined) {
      const nome = String(p.add || '').trim().toLowerCase();
      if (!nome || nome === eu || !todos.includes(nome)) return json(404, { erro: 'não achei esse nome de usuário' });
      const salvos = (await lerContatos()).filter(x => x !== nome);
      salvos.push(nome);
      await KV.put(`contatos:${eu}`, JSON.stringify(salvos.slice(-100)));
      return json(200, { ok: true, nome });
    }
    const para = String(p.para || '').trim().toLowerCase();
    if (!todos.includes(para)) return json(400, { erro: 'amigo desconhecido' });
    if (p.lido) { await KV.put(`lido:${eu}:${para}`, String(Date.now())); return json(200, { ok: true }); }
    const txt = String(p.texto || '').trim().slice(0, MAX_TXT);
    if (!txt) return json(400, { erro: 'mensagem vazia' });
    const k = par(eu, para);
    const c = await ler(k);
    const m = { f: eu, p: para, t: Date.now(), x: txt };
    c.push(m);
    await KV.put(k, JSON.stringify(c.slice(-MAX_CONV)));
    await KV.put(`lido:${eu}:${para}`, String(Date.now()));
    return json(200, { ok: true, msg: m });
  }
  return json(405, { erro: 'use GET ou POST' });
}
