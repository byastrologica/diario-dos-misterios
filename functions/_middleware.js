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

export async function onRequest(ctx) {
  const usuarios = lerUsuarios(ctx.env.USUARIOS);
  if (!usuarios.size) {
    return new Response('O Bastiland está fechado: a lista de usuários ainda não foi configurada.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const h = ctx.request.headers.get('Authorization') || '';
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
        const out = new Response(r.body, r);
        out.headers.set('Cache-Control', 'private, no-store');
        const livres = String(ctx.env.LIVRES || LIVRES_PADRAO).split(/[\s,;]+/).map(x => x.trim().toLowerCase()).filter(Boolean);
        out.headers.append('Set-Cookie', `basti_livre=${livres.includes(u) ? 1 : 0}; Path=/; Secure; SameSite=Lax; Max-Age=31536000`);
        out.headers.append('Set-Cookie', `basti_user=${encodeURIComponent(u)}; Path=/; Secure; SameSite=Lax; Max-Age=31536000`);
        return out;
      }
    } catch (e) { /* cai no pedido de login */ }
  }
  return pedirLogin('Para entrar, use o usuário e a senha que você recebeu. Se esqueceu, peça a quem te convidou.');
}
