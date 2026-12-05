import { montarRanking } from './ranking.js';
const RANK_ANTIGO = 'https://script.google.com/macros/s/AKfycbyxm3lCAffCZ0ZNVg8igj57c8PWvaG_qB1G7unSYz36g1Kx6UHycgyKpUA1YZJQcs8/exec';
// Painel da administradora: só quem está em ADMINS (variável opcional; padrão "yona") consegue ler.
const json = (st, d) => new Response(JSON.stringify(d), { status: st, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const lista = env => [...new Set(String(env.USUARIOS || '').split(/[\n,;]+/).map(l => { const i = l.indexOf(':'); return i > 0 ? l.slice(0, i).trim().toLowerCase() : ''; }).filter(Boolean))];

export async function onRequestGet(ctx) {
  const eu = ctx.data && ctx.data.user;
  const admins = String(ctx.env.ADMINS || 'yona').split(/[\s,;]+/).map(x => x.trim().toLowerCase()).filter(Boolean);
  if (!eu || !admins.includes(eu)) return json(403, { erro: 'só a administradora pode ver este painel' });
  const KV = ctx.env.CORREIO;
  if (!KV) return json(503, { erro: 'sem KV' });
  const get = async (k, d) => { try { return JSON.parse((await KV.get(k)) || 'null') ?? d; } catch (e) { return d; } };
  const users = lista(ctx.env);
  const out = [];
  for (const u of users) {
    const [perfil, resumo, acessos, rastro] = await Promise.all([get(`perfil:${u}`, null), get(`resumo:${u}`, null), get(`acessos:${u}`, []), get(`rastro:${u}`, [])]);
    out.push({ u, perfil, resumo, acessos, rastro: rastro.slice(-1500) });
  }
  // Ranking: na primeira vez, copia os nomes que aparecem hoje no ranking antigo (planilha do Google) para poder editar aqui.
  let cfg = await get('rankcfg', null);
  if (!cfg) {
    cfg = { ocultos: [], nomes: {}, legado: [] };
    try {
      const r = await fetch(RANK_ANTIGO + '?a=top', { redirect: 'follow' });
      const j = await r.json();
      (j.top || []).forEach((x, i) => cfg.legado.push({ id: 'a:' + i + ':' + String(x.n || '').slice(0, 14), n: String(x.n || ''), p: +x.p || 0, t: +x.t || 0, l: String(x.l || '') }));
      cfg.importado = Date.now();
    } catch (e) { cfg.erroImport = String(e).slice(0, 80); }
    await KV.put('rankcfg', JSON.stringify(cfg));
  }
  const ranking = await montarRanking(ctx.env, eu, true);
  return json(200, { eu, gerado: Date.now(), usuarios: out, ranking, rankInfo: { importado: cfg.importado || 0, erroImport: cfg.erroImport || '' } });
}

// Edição do ranking: { acao: 'ocultar' | 'mostrar' | 'renomear' | 'apagar', id, nome }
export async function onRequestPost(ctx) {
  const eu = ctx.data && ctx.data.user;
  const admins = String(ctx.env.ADMINS || 'yona').split(/[\s,;]+/).map(x => x.trim().toLowerCase()).filter(Boolean);
  if (!eu || !admins.includes(eu)) return json(403, { erro: 'só a administradora pode editar' });
  const KV = ctx.env.CORREIO;
  let p; try { p = await ctx.request.json(); } catch (e) { return json(400, { erro: 'pedido inválido' }); }
  let cfg; try { cfg = JSON.parse((await KV.get('rankcfg')) || 'null'); } catch (e) {}
  cfg = cfg || { ocultos: [], nomes: {}, legado: [] };
  cfg.ocultos = cfg.ocultos || []; cfg.nomes = cfg.nomes || {}; cfg.legado = cfg.legado || [];
  const id = String(p.id || '').slice(0, 60);
  if (!id) return json(400, { erro: 'sem id' });
  if (p.acao === 'ocultar') { if (!cfg.ocultos.includes(id)) cfg.ocultos.push(id); }
  else if (p.acao === 'mostrar') cfg.ocultos = cfg.ocultos.filter(x => x !== id);
  else if (p.acao === 'renomear') { const n = String(p.nome || '').replace(/\s+/g, ' ').trim().slice(0, 40); if (n) cfg.nomes[id] = n; else delete cfg.nomes[id]; }
  else if (p.acao === 'apagar') {
    if (!id.startsWith('a:')) return json(400, { erro: 'usuários da família não são apagados; use esconder' });
    cfg.legado = cfg.legado.filter(x => x.id !== id); cfg.ocultos = cfg.ocultos.filter(x => x !== id); delete cfg.nomes[id];
  } else return json(400, { erro: 'ação desconhecida' });
  await KV.put('rankcfg', JSON.stringify(cfg));
  return json(200, { ok: true, ranking: await montarRanking(ctx.env, eu, true) });
}
