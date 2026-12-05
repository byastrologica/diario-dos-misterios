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
  return json(200, { eu, gerado: Date.now(), usuarios: out });
}
