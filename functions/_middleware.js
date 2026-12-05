// Porteiro do Bastiland: só entra quem tem usuário e senha.
// A lista fica no Cloudflare (Pages > bastiland > Configurações > Variáveis e segredos),
// no segredo USUARIOS, uma pessoa por linha:  usuario:senha
// Quem estiver em LIVRES (variável opcional, nomes separados por vírgula) entra com tudo liberado no jogo.
const REALM = 'Bastiland';
const LIVRES_PADRAO = 'helena';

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
  `<!doctype html><meta charset="utf-8"><title>Bastiland</title><body style="font-family:sans-serif;text-align:center;padding:40px"><h1>Bastiland</h1><p>${msg}</p></body>`,
  { status: 401, headers: { 'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
);

async function assinatura(env, u) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode('bastiland:' + String(env.USUARIOS || '')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(u));
  return [...new Uint8Array(sig)].slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequest(ctx) {
  const usuarios = lerUsuarios(ctx.env.USUARIOS);
  if (!usuarios.size) {
    return new Response('O Bastiland está fechado: a lista de usuários ainda não foi configurada.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const h = ctx.request.headers.get('Authorization') || '';
  // Conexões da Sala de Jogos (websocket) podem chegar sem a senha: valem pelo cookie assinado de sessão.
  if (!h && new URL(ctx.request.url).pathname === '/api/sala') {
    const m = (ctx.request.headers.get('Cookie') || '').match(/(?:^|;\s*)basti_sess=([a-z0-9_.-]+)\.([0-9a-f]{32})/);
    if (m && usuarios.has(m[1]) && m[2] === await assinatura(ctx.env, m[1])) {
      ctx.data = ctx.data || {}; ctx.data.user = m[1];
      return ctx.next();
    }
    return new Response('sem login', { status: 401 });
  }
  if (h.startsWith('Basic ')) {
    try {
      const txt = decodificar(h.slice(6));
      const i = txt.indexOf(':');
      const u = txt.slice(0, i).trim().toLowerCase();
      const p = txt.slice(i + 1);
      if (i > 0 && usuarios.has(u) && usuarios.get(u) === p) {
        // Sair: pede a senha de novo até alguém entrar com OUTRO usuário.
        const url = new URL(ctx.request.url);
        if (url.pathname === '/sair') {
          const de = (url.searchParams.get('de') || '').toLowerCase();
          if (!de || de === u) return pedirLogin('Você saiu. Para entrar com outro usuário, digite o nome e a senha dele. <a href="/">Voltar ao jogo</a>');
          const ida = new Response(null, { status: 302, headers: { Location: '/', 'Cache-Control': 'no-store' } });
          ida.headers.append('Set-Cookie', `basti_user=${encodeURIComponent(u)}; Path=/; Secure; SameSite=Lax; Max-Age=31536000`);
          return ida;
        }
        ctx.data = ctx.data || {};
        ctx.data.user = u;
        // Registro de entradas (para o painel da administradora): cada vez que a página do jogo abre.
        if (ctx.request.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html') && ctx.env.CORREIO) {
          const ua = ctx.request.headers.get('User-Agent') || '';
          const ap = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'celular' : 'computador';
          ctx.waitUntil((async () => { try {
            const k = `acessos:${u}`; const l = JSON.parse((await ctx.env.CORREIO.get(k)) || '[]');
            l.push({ t: Date.now(), ap }); await ctx.env.CORREIO.put(k, JSON.stringify(l.slice(-400)));
          } catch (e) {} })());
        }
        const r = await ctx.next();
        if (r.status === 101 || r.webSocket) return r;
        const out = new Response(r.body, r);
        out.headers.set('Cache-Control', 'private, no-store');
        const livres = String(ctx.env.LIVRES || LIVRES_PADRAO).split(/[\s,;]+/).map(x => x.trim().toLowerCase()).filter(Boolean);
        out.headers.append('Set-Cookie', `basti_livre=${livres.includes(u) ? 1 : 0}; Path=/; Secure; SameSite=Lax; Max-Age=31536000`);
        out.headers.append('Set-Cookie', `basti_user=${encodeURIComponent(u)}; Path=/; Secure; SameSite=Lax; Max-Age=31536000`);
        out.headers.append('Set-Cookie', `basti_sess=${u}.${await assinatura(ctx.env, u)}; Path=/api/sala; Secure; HttpOnly; SameSite=Strict; Max-Age=2592000`);
        return out;
      }
    } catch (e) { /* cai no pedido de login */ }
  }
  return pedirLogin('Para entrar, use o usuário e a senha que você recebeu. Se esqueceu, peça a quem te convidou.');
}
