// Ranking da família: monta o placar com o resumo que cada jogador já manda (resumo:<usuário>).
// A administradora pode esconder, renomear ou apagar nomes no painel (fica em rankcfg).
const json = (st, d) => new Response(JSON.stringify(d), { status: st, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const lista = env => [...new Set(String(env.USUARIOS || '').split(/[\n,;]+/).map(l => { const i = l.indexOf(':'); return i > 0 ? l.slice(0, i).trim().toLowerCase() : ''; }).filter(Boolean))];

export async function montarRanking(env, eu, comOcultos) {
  const KV = env.CORREIO;
  const get = async (k, d) => { try { return JSON.parse((await KV.get(k)) || 'null') ?? d; } catch (e) { return d; } };
  const cfg = await get('rankcfg', { ocultos: [], nomes: {}, legado: [] });
  const linhas = [];
  for (const u of lista(env)) {
    const [r, pf] = await Promise.all([get(`resumo:${u}`, null), get(`perfil:${u}`, null)]);
    if (!r) continue;
    const nick = (pf && pf.n) || r.nick || u;
    linhas.push({ id: 'u:' + u, u, n: (cfg.nomes || {})['u:' + u] || (comOcultos ? `${nick} (${u.toUpperCase()})` : nick), p: +r.pts || 0, t: +r.tempo || 0, l: 'Fase ' + (r.fase || 1), oculto: (cfg.ocultos || []).includes('u:' + u), me: u === eu, origem: 'usuário' });
  }
  (cfg.legado || []).forEach(x => linhas.push({ id: x.id, n: (cfg.nomes || {})[x.id] || x.n, p: +x.p || 0, t: +x.t || 0, l: x.l || '', oculto: (cfg.ocultos || []).includes(x.id), me: false, origem: 'ranking antigo' }));
  linhas.sort((a, b) => b.p - a.p || a.t - b.t);
  return comOcultos ? linhas : linhas.filter(x => !x.oculto);
}

export async function onRequestGet(ctx) {
  const eu = ctx.data && ctx.data.user;
  if (!eu) return json(401, { ok: false });
  if (!ctx.env.CORREIO) return json(503, { ok: false });
  const l = await montarRanking(ctx.env, eu, false);
  const pos = l.findIndex(x => x.me);
  const top = l.slice(0, 20).map((x, i) => ({ n: x.n, p: x.p, t: x.t, l: x.l, me: x.me }));
  if (pos >= 20) top.push({ n: l[pos].n, p: l[pos].p, t: l[pos].t, l: l[pos].l, me: true, pos: pos + 1 });
  return json(200, { ok: true, top, me: pos >= 0 ? pos + 1 : null, total: l.length });
}
