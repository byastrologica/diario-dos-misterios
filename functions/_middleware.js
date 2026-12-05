// Porteiro do Bastiland: só entra quem tem usuário e senha.
// A lista fica no Cloudflare (Pages > bastiland > Configurações > Variáveis e segredos),
// no segredo USUARIOS, uma pessoa por linha:  usuario:senha
// Quem estiver em LIVRES (variável opcional, nomes separados por vírgula) entra com tudo liberado no jogo.
// Contas salvas no aparelho: cada usuário que entra com a senha ganha um cookie assinado (basti_c_<usuario>).
// Assim dá para trocar de conta pelo botão redondo do jogo sem digitar a senha de novo (basti_ativo diz qual está em uso).
const REALM = 'Bastiland';
const LIVRES_PADRAO = 'helena';
const ANO = 31536000;

function lerUsuarios(txt) {
  const m = new Map();
  String(txt || '').split(/[\n,;]+/).forEach(l => {
    const i = l.indexOf(':');
    if (i > 0) m.set(l.slice(0, i).trim().toLowerCase(), l.slice(i + 1).trim());
  });
  return m;
}

function decodificar(b64) {
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

const pedirLogin = msg => new Response(
  `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bastiland</title><body style="font-family:sans-serif;text-align:center;padding:40px"><h1>Bastiland</h1><p>${msg}</p></body>`,
  { status: 401, headers: { 'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
);

async function assinatura(env, u) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode('bastiland:' + String(env.USUARIOS || '')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(u));
  return [...new Uint8Array(sig)].slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');
}

const nomeOk = u => /^[a-z0-9_-]{1,30}$/.test(u);
function lerCookies(h) {
  const c = {};
  String(h || '').split(/;\s*/).forEach(p => { const i = p.indexOf('='); if (i > 0) { try { c[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1)); } catch (e) {} } });
  return c;
}
// cookies de quem está usando o jogo agora
async function poeSessao(resp, env, u, salvar) {
  const livres = String(env.LIVRES || LIVRES_PADRAO).split(/[\s,;]+/).map(x => x.trim().toLowerCase()).filter(Boolean);
  resp.headers.append('Set-Cookie', `basti_livre=${livres.includes(u) ? 1 : 0}; Path=/; Secure; SameSite=Lax; Max-Age=${ANO}`);
  resp.headers.append('Set-Cookie', `basti_user=${encodeURIComponent(u)}; Path=/; Secure; SameSite=Lax; Max-Age=${ANO}`);
  const sig = await assinatura(env, u);
  resp.headers.append('Set-Cookie', `basti_sess=${u}.${sig}; Path=/api/sala; Secure; HttpOnly; SameSite=Strict; Max-Age=2592000`);
  if (salvar && nomeOk(u)) resp.headers.append('Set-Cookie', `basti_c_${u}=${sig}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${ANO}`);
}
const vai = (para, cab) => { const r = new Response(null, { status: 302, headers: { Location: para, 'Cache-Control': 'no-store' } }); (cab || []).forEach(c => r.headers.append('Set-Cookie', c)); return r; };

export async function onRequest(ctx) {
  const env = ctx.env;
  const usuarios = lerUsuarios(env.USUARIOS);
  if (!usuarios.size) {
    return new Response('O Bastiland está fechado: a lista de usuários ainda não foi configurada.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const url = new URL(ctx.request.url);
  const h = ctx.request.headers.get('Authorization') || '';
  const ck = lerCookies(ctx.request.headers.get('Cookie'));
  // Conexões da Sala de Jogos (websocket) podem chegar sem a senha: valem pelo cookie assinado de sessão.
  if (!h && url.pathname === '/api/sala') {
    const m = (ctx.request.headers.get('Cookie') || '').match(/(?:^|;\s*)basti_sess=([a-z0-9_.-]+)\.([0-9a-f]{32})/);
    if (m && usuarios.has(m[1]) && m[2] === await assinatura(env, m[1])) {
      ctx.data = ctx.data || {}; ctx.data.user = m[1];
      return ctx.next();
    }
    return new Response('sem login', { status: 401 });
  }
  // usuário da senha (Basic)
  let basico = '';
  if (h.startsWith('Basic ')) {
    try {
      const txt = decodificar(h.slice(6));
      const i = txt.indexOf(':');
      const u = txt.slice(0, i).trim().toLowerCase();
      if (i > 0 && usuarios.has(u) && usuarios.get(u) === txt.slice(i + 1)) basico = u;
    } catch (e) {}
  }
  // contas salvas neste aparelho
  const salvas = [];
  for (const k in ck) {
    if (!k.startsWith('basti_c_')) continue;
    const u = k.slice(8);
    if (nomeOk(u) && usuarios.has(u) && ck[k] === await assinatura(env, u)) salvas.push(u);
  }
  if (basico && !salvas.includes(basico)) salvas.push(basico);
  const ativo = String(ck.basti_ativo || '').toLowerCase();
  const user = ativo && salvas.includes(ativo) ? ativo : basico || (salvas.length === 1 ? salvas[0] : '');

  // Entrar com outra conta: pede a senha até chegar alguém que não esteja na lista "de".
  if (url.pathname === '/sair') {
    const de = (url.searchParams.get('de') || '').toLowerCase().split(',').filter(Boolean);
    if (!basico || !de.length || de.includes(basico)) return pedirLogin('Para entrar com outra conta, digite o nome e a senha dela. <a href="/">Voltar ao jogo</a>');
    const r = vai('/', [`basti_ativo=${basico}; Path=/; Secure; SameSite=Lax; Max-Age=${ANO}`]);
    await poeSessao(r, env, basico, true);
    return r;
  }
  if (!user) return pedirLogin('Para entrar, use o usuário e a senha que você recebeu. Se esqueceu, peça a quem te convidou.');

  // Trocar para uma conta já salva neste aparelho (sem senha).
  if (url.pathname === '/trocar') {
    const u = (url.searchParams.get('u') || '').toLowerCase();
    if (!salvas.includes(u)) return vai('/sair?de=' + encodeURIComponent(salvas.join(',')));
    const r = vai('/', [`basti_ativo=${u}; Path=/; Secure; SameSite=Lax; Max-Age=${ANO}`]);
    await poeSessao(r, env, u, false);
    return r;
  }
  // Tirar a conta em uso deste aparelho: vai para outra salva, ou pede a senha.
  if (url.pathname === '/esquecer') {
    const resto = salvas.filter(u => u !== user);
    const cab = [`basti_c_${user}=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0`];
    if (resto.length) {
      cab.push(`basti_ativo=${resto[0]}; Path=/; Secure; SameSite=Lax; Max-Age=${ANO}`);
      const r = vai('/', cab);
      await poeSessao(r, env, resto[0], false);
      return r;
    }
    cab.push(`basti_ativo=; Path=/; Secure; SameSite=Lax; Max-Age=0`);
    return vai('/sair?de=' + encodeURIComponent(user), cab);
  }
  if (url.pathname === '/api/contas') {
    return new Response(JSON.stringify({ ativo: user, contas: salvas }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }

  ctx.data = ctx.data || {};
  ctx.data.user = user;
  // Registro de entradas (para o painel da administradora): cada vez que a página do jogo abre.
  if (ctx.request.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html') && env.CORREIO) {
    const ua = ctx.request.headers.get('User-Agent') || '';
    const ap = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'celular' : 'computador';
    ctx.waitUntil((async () => { try {
      const k = `acessos:${user}`; const l = JSON.parse((await env.CORREIO.get(k)) || '[]');
      l.push({ t: Date.now(), ap }); await env.CORREIO.put(k, JSON.stringify(l.slice(-400)));
    } catch (e) {} })());
  }
  const r = await ctx.next();
  if (r.status === 101 || r.webSocket) return r;
  const out = new Response(r.body, r);
  out.headers.set('Cache-Control', 'private, no-store');
  // quem entrou com a senha fica salvo no aparelho; a conta em uso ganha os cookies de sessão
  if (basico && nomeOk(basico) && ck['basti_c_' + basico] !== await assinatura(env, basico)) out.headers.append('Set-Cookie', `basti_c_${basico}=${await assinatura(env, basico)}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${ANO}`);
  await poeSessao(out, env, user, false);
  return out;
}
