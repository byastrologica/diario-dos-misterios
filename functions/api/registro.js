// Registro do jogo: o navegador manda, de tempos em tempos, um resumo do jogador e os passos novos do rastro.
// Fica no mesmo KV do correio (CORREIO). Só o painel da administradora (api/admin) lê isso.
const json = (st, d) => new Response(JSON.stringify(d), { status: st, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const MAX_RASTRO = 3000;

export async function onRequestPost(ctx) {
  const eu = ctx.data && ctx.data.user;
  if (!eu) return json(401, { erro: 'sem login' });
  const KV = ctx.env.CORREIO;
  if (!KV) return json(503, { erro: 'sem KV' });
  let p; try { p = await ctx.request.json(); } catch (e) { return json(400, { erro: 'pedido inválido' }); }
  if (p.resumo && typeof p.resumo === 'object') {
    const r = JSON.stringify({ ...p.resumo, at: Date.now() });
    if (r.length < 20000) await KV.put(`resumo:${eu}`, r);
  }
  const novos = Array.isArray(p.novos) ? p.novos.slice(-500).map(x => ({ t: +x.t || Date.now(), ty: String(x.ty || '').slice(0, 40), lv: +x.lv || 1, loc: String(x.loc || '').slice(0, 30), tx: String(x.tx || '').slice(0, 300) })) : [];
  if (novos.length) {
    const k = `rastro:${eu}`;
    let l = []; try { l = JSON.parse((await KV.get(k)) || '[]'); } catch (e) {}
    const ult = l.length ? l[l.length - 1].t : 0;
    l.push(...novos.filter(x => x.t > ult));
    await KV.put(k, JSON.stringify(l.slice(-MAX_RASTRO)));
  }
  return json(200, { ok: true, ate: novos.length ? novos[novos.length - 1].t : 0 });
}
