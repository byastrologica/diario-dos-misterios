// Progresso na nuvem: o cartão de detetive e tudo o que a criança conquistou fica guardado no servidor,
// para continuar de outro aparelho (celular, tablet, notebook). Fica no mesmo KV do correio (CORREIO).
// Cada usuário só lê e grava o próprio progresso (o usuário vem do login, pelo porteiro _middleware).
const json = (st, d) => new Response(JSON.stringify(d), { status: st, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const MAX = 2_000_000; // 2 MB por pessoa

export async function onRequestGet(ctx) {
  const eu = ctx.data && ctx.data.user;
  if (!eu) return json(401, { erro: 'sem login' });
  const KV = ctx.env.CORREIO;
  if (!KV) return json(503, { erro: 'sem KV' });
  const v = await KV.get(`progresso:${eu}`);
  if (!v) return json(200, { t: 0 });
  return new Response(v, { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

export async function onRequestPost(ctx) {
  const eu = ctx.data && ctx.data.user;
  if (!eu) return json(401, { erro: 'sem login' });
  const KV = ctx.env.CORREIO;
  if (!KV) return json(503, { erro: 'sem KV' });
  const txt = await ctx.request.text();
  if (txt.length > MAX) return json(413, { erro: 'grande demais' });
  let p; try { p = JSON.parse(txt); } catch (e) { return json(400, { erro: 'pedido inválido' }); }
  const t = +p.t || 0;
  if (!t || !p.d || typeof p.d !== 'object' || !p.d.player) return json(400, { erro: 'sem progresso' });
  if (p.d.settings) delete p.d.settings.key; // chave de IA nunca vai para a nuvem
  // não deixa um aparelho com progresso mais antigo apagar um mais novo
  // não deixa um aparelho com progresso mais antigo (ou com menos pontos) apagar o que está na nuvem
  try {
    const ant = JSON.parse((await KV.get(`progresso:${eu}`)) || '{}');
    if (!p.forca && ant.t && ant.t > t) return json(409, { erro: 'tem progresso mais novo na nuvem', t: ant.t });
    if (!p.forca && ant.d && (+ant.d.points || 0) > (+p.d.points || 0)) return json(409, { erro: 'a nuvem tem mais pontos', t: ant.t });
  } catch (e) {}
  await KV.put(`progresso:${eu}`, JSON.stringify({ t, d: p.d }));
  return json(200, { ok: true, t });
}
