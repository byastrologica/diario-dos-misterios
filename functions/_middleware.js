// Porteiro do Bastiland: só entra quem tem usuário e senha.
// A lista fica no Cloudflare (Pages > bastiland > Configurações > Variáveis e segredos),
// no segredo USUARIOS, uma pessoa por linha:  usuario:senha
const REALM = 'Bastiland';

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
        const r = await ctx.next();
        const out = new Response(r.body, r);
        out.headers.set('Cache-Control', 'private, no-store');
        return out;
      }
    } catch (e) { /* cai no pedido de login */ }
  }
  return pedirLogin('Para entrar, use o usuário e a senha que você recebeu. Se esqueceu, peça a quem te convidou.');
}
