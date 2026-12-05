// Porta da Sala de Jogos: leva a conexão (websocket) até o servidor de salas (Worker bastiland-sala), já com o usuário do login.
export async function onRequest(ctx) {
  const u = ctx.data && ctx.data.user;
  if (!u) return new Response('sem login', { status: 401 });
  if (!ctx.env.SALA) return new Response('sala ainda não configurada', { status: 503 });
  const h = new Headers(ctx.request.headers);
  h.set('X-User', u);
  const obj = ctx.env.SALA.get(ctx.env.SALA.idFromName('casa'));
  return obj.fetch(new Request(ctx.request.url, { method: 'GET', headers: h }));
}
