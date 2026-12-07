/* Detetive do Vale do Sussurro — tabuleiro com corredores, regras, robô, interface e cena 3D.
   Carregado pelo index.html (vlDetetive). Tudo o que é do jogo mora aqui. */

/* ---------------- tabuleiro ---------------- */
export const GW = 16, GH = 13;
/* salas: [coluna, linha, largura, altura] */
const SALA_R = [[0,0,4,3],[4,0,4,3],[8,0,4,3],[12,0,4,3],[0,4,3,2],[13,4,3,5],[0,7,3,2],[0,10,4,3],[4,10,4,3],[8,10,4,3],[12,10,4,3]];
/* portas: [coluna da sala, linha da sala, coluna do corredor, linha do corredor] */
const PORTAS = [[[2,2,2,3]],[[5,2,5,3]],[[10,2,10,3]],[[13,2,13,3]],[[2,5,3,5],[1,5,1,6]],[[13,6,12,6]],[[2,7,3,7],[1,7,1,6]],[[2,10,2,9]],[[5,10,5,9]],[[10,10,10,9]],[[13,10,13,9]]];
const PRACA = [6,5,4,3];
export const PASSAGEM = {0:10,10:0,3:7,7:3};
const INICIO = [[5,5],[10,7],[8,4],[7,8],[10,5],[5,7]];
const tid = (c,r) => r*GW+c, tc = id => [id%GW, Math.floor(id/GW)];
const dentro = (c,r,[x,y,w,h]) => c>=x && c<x+w && r>=y && r<y+h;
const CORR = new Set();
for (let r=0;r<GH;r++) for (let c=0;c<GW;c++) if (!SALA_R.some(R=>dentro(c,r,R)) && !dentro(c,r,PRACA)) CORR.add(tid(c,r));
const VIZ = id => { const [c,r]=tc(id); return [[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[c+a,r+b]).filter(([x,y])=>x>=0&&y>=0&&x<GW&&y<GH&&CORR.has(tid(x,y))).map(([x,y])=>tid(x,y)); };
export const inicioPos = i => tid(...INICIO[i%INICIO.length]);

/* casas e salas que o jogador k alcança com n passos (até n). Devolve caminhos. */
export function alcance(E, k, n) {
  const j = E.jog[k], ocup = new Set(E.jog.filter((x,i)=>i!==k&&x.sala==null).map(x=>x.pos));
  const dist = new Map(), ant = new Map(), fila = [];
  if (j.sala != null) {
    for (const [, , c, r] of PORTAS[j.sala]) { const t=tid(c,r); if (!dist.has(t)) { dist.set(t,1); ant.set(t,null); fila.push(t); } }
  } else { dist.set(j.pos,0); ant.set(j.pos,null); fila.push(j.pos); }
  while (fila.length) {
    const t = fila.shift(), d = dist.get(t);
    if (d >= n) continue;
    for (const v of VIZ(t)) if (!dist.has(v) && !ocup.has(v)) { dist.set(v,d+1); ant.set(v,t); fila.push(v); }
  }
  const cam = t => { const p=[]; for (let x=t; x!=null; x=ant.get(x)) p.unshift(x); if (j.sala==null) p.shift(); return p; };
  const casas = new Map(), salas = new Map();
  for (const [t,d] of dist) if (d>=1 && d<=n && !ocup.has(t) && t!==j.pos) casas.set(t, cam(t));
  PORTAS.forEach((ps,s) => { if (s===j.sala) return; for (const [, , c, r] of ps) { const t=tid(c,r), d=dist.get(t); if (d!=null && d+1<=n) { const p=cam(t); if (!salas.has(s) || salas.get(s).length>p.length+1) salas.set(s,[...p,'s'+s]); } } });
  return { casas, salas };
}
/* distância (em passos) de cada casa até a porta mais próxima das salas pedidas — usada pelo robô */
function distSalas(alvos) {
  const dist = new Map(), fila = [];
  for (const s of alvos) for (const [, , c, r] of PORTAS[s]) { const t=tid(c,r); if (!dist.has(t)) { dist.set(t,1); fila.push(t); } }
  while (fila.length) { const t=fila.shift(); for (const v of VIZ(t)) if (!dist.has(v)) { dist.set(v,dist.get(t)+1); fila.push(v); } }
  return dist;
}

/* ---------------- textos ---------------- */
const SEGREDOS = {
  s0:'Deixa a sombra no chão mesmo quando não tem sol.', s1:'Pisca um olho de cada vez para nunca dormir no ponto.', s2:'Esconde uma lágrima de purpurina no bolso.',
  s3:'Tem um mapa tatuado na bota esquerda.', s4:'Sempre carrega um lápis atrás da orelha.', s5:'Mora no casco, mas guarda segredos no chapéu.',
  s6:'Conhece cada estrela pelo apelido.', s7:'Afina o violino com o canto dos sapos.',
  o0:'Aumenta 7 vezes. Ou 8, se você pedir com jeitinho.', o1:'A areia dela corre para cima à meia-noite.', o2:'Abre portas que ainda nem foram desenhadas.',
  o3:'Ainda está quentinha... alguém usou há pouco!', o4:'Escreve sozinha quando ninguém está olhando.', o5:'Aponta para onde a gente mais quer ir.',
  o6:'Acende com uma risada.', o7:'Tem um caminho que só aparece com chuva.',
  r0:'Atrás do balcão há uma gaveta que range.', r1:'Um livro está de cabeça para baixo de propósito.', r2:'O relógio adianta 7 minutos todo dia.',
  r3:'A raposa sabe um atalho.', r4:'Um cristal canta quando alguém mente.', r5:'O lago reflete o que já aconteceu.',
  r6:'A luneta aponta para a janela da Loja.', r7:'O sétimo símbolo foi riscado com pressa.', r8:'O coreto guarda uma partitura sem nome.',
  r9:'A luz do farol pisca em código.', r10:'As pedras foram mudadas de lugar ontem.'
};
const ORACULO = {
  vez: ['As brumas do Vale chamam por {n}...','O cristal brilha na direção de {n}.','Os ventos sussurram um nome: {n}.','É a vez de {n}. O Vale prende a respiração...'],
  dado: ['{n} tirou {d}. Os caminhos se iluminam...','{d} passos na névoa para {n}.','O dado rolou: {d}! As trilhas acordam.'],
  sala: ['{n} entrou em {s}. Algo se mexeu nas sombras...','{n} chegou a {s}. O que será que tem ali?','Passos ecoam em {s}: é {n}.'],
  corredor: ['{n} caminha pelo corredor, pensando...','{n} parou no meio do caminho. Hmm...'],
  passagem: ['Uma passagem secreta se abre! {n} aparece em {s}.','Ninguém viu... {n} cruzou o túnel até {s}!'],
  palpite: ['{n} aponta: "Foi {sus}, com {obj}, em {sal}!"','{n} desconfia de {sus}, com {obj}, em {sal}...'],
  mostrou: ['{r} mostrou uma carta em segredo para {n}. Shhh...','Uma carta voou escondida de {r} para {n}.'],
  ninguem: ['Ninguém tinha essas cartas... o mistério engrossa!','Silêncio total. Ninguém pôde responder.'],
  acusa: ['{n} faz a acusação final! O Vale inteiro escuta...'],
  errou: ['O cristal escureceu... {n} errou e sai da investigação.'],
  venceu: ['O cristal explode em luz! {n} desvendou o mistério!']
};
const fala = (tipo, seed, v) => { const L = ORACULO[tipo]; let t = L[Math.abs(seed)%L.length]; for (const k in v) t = t.split('{'+k+'}').join(v[k]); return t; };

/* ---------------- regras ---------------- */
export function criaRegras(DT) {
  const CARTAS = [...DT.sus.map((c,i)=>'s'+i), ...DT.obj.map((c,i)=>'o'+i), ...DT.sal.map((c,i)=>'r'+i)];
  const cC = k => ({s:DT.sus,o:DT.obj,r:DT.sal}[k[0]][+k.slice(1)]);
  const nome = k => cC(k)[1];
  const nomeI = k => { const c=cC(k); return c[0]+' '+c[1]; };
  const quem = N => N.fase==='responder' ? N.resp : N.vez;
  function prox(N) {
    if (N.jog.every(x=>x.fora)) { N.fim = 'Ninguém descobriu o mistério!'; N.orac = 'O mistério venceu desta vez... a resposta era '+nome(N.sol.s)+', com '+nome(N.sol.o)+', em '+nome(N.sol.r)+'.'; return N; }
    let i = N.vez; do { i=(i+1)%N.jog.length; } while (N.jog[i].fora);
    N.vez = i; N.fase = 'rolar'; N.dado = null; N.pal = null;
    N.orac = fala('vez', N.cid+i, {n:N.jog[i].nome}); return N;
  }
  /* depois da jogada a vez passa sozinha; a acusação final fica no botão vermelho */
  function faz(N, cmd, a) { const R = faz0(N, cmd, a); return R && !R.fim && R.fase==='acusar?' ? prox(R) : R; }
  function faz0(N, cmd, a) {
    const k = N.vez, j = N.jog[k];
    N.seq = (N.seq||0) + 1;
    if (cmd==='rolar' && N.fase==='rolar') {
      N.dado = 1+Math.floor(Math.random()*6); N.cid = (N.cid||0)+1; N.fase = 'mover';
      N.log.push(`🎲 ${j.nome} tirou ${N.dado}.`); N.orac = fala('dado', N.cid, {n:j.nome, d:N.dado}); return N;
    }
    if (cmd==='passagem' && N.fase==='rolar' && j.sala!=null && PASSAGEM[j.sala]!=null) {
      const de = j.sala; j.sala = PASSAGEM[de]; j.puxado = 0; N.mov = {id:N.seq, k, cam:['s'+de,'s'+j.sala], tunel:1};
      N.fase = 'palpite'; N.log.push(`🕳️ ${j.nome} usou a passagem secreta até ${DT.sal[j.sala][1]}.`);
      N.orac = fala('passagem', N.seq, {n:j.nome, s:DT.sal[j.sala][1]}); return N;
    }
    if (cmd==='ficar' && N.fase==='rolar' && j.sala!=null && j.puxado) { j.puxado = 0; N.fase = 'palpite'; return N; }
    if (cmd==='parar' && N.fase==='mover') { N.fase = j.sala!=null ? 'palpite' : 'acusar?'; N.orac = fala('corredor', N.seq, {n:j.nome}); return N; }
    if (cmd==='mover' && N.fase==='mover') {
      const R = alcance(N, k, N.dado); let cam;
      if (a && a.s!=null && R.salas.has(a.s)) { cam = R.salas.get(a.s); }
      else if (a && a.t!=null && R.casas.has(a.t)) { cam = R.casas.get(a.t); }
      else return null;
      const ini = j.sala!=null ? 's'+j.sala : j.pos;
      if (a.s!=null) { j.sala = a.s; j.pos = null; N.fase = 'palpite'; N.log.push(`🚪 ${j.nome} entrou em ${DT.sal[a.s][1]}.`); N.orac = fala('sala', N.seq, {n:j.nome, s:DT.sal[a.s][1]}); }
      else { j.sala = null; j.pos = a.t; N.fase = 'acusar?'; N.orac = fala('corredor', N.seq, {n:j.nome}); }
      j.puxado = 0; N.mov = {id:N.seq, k, cam:[ini, ...cam]}; return N;
    }
    if (cmd==='pular' && N.fase==='palpite') { N.fase = 'acusar?'; return N; }
    if (cmd==='palpite' && N.fase==='palpite' && j.sala!=null && a && a.s && a.o) {
      N.pal = {s:a.s, o:a.o, r:'r'+j.sala, k}; if (!N.jog.some(x=>x.per===+a.s.slice(1))) N.sus[+a.s.slice(1)] = j.sala; N.obj = N.obj||{}; N.obj[+a.o.slice(1)] = j.sala; N.mostra = null;
      const pux = N.jog.findIndex((x,i)=>i!==k && x.per===+a.s.slice(1));
      /* o palpite não arrasta mais ninguém: cada um só anda com o próprio dado */
      N.log.push(`🕵️ ${j.nome} desconfia: ${nomeI(a.s)}, com ${nomeI(a.o)}, em ${DT.sal[j.sala][1]}.`);
      N.orac = fala('palpite', N.seq, {n:j.nome, sus:nome(a.s), obj:nome(a.o), sal:DT.sal[j.sala][1]});
      for (let s=1; s<N.jog.length; s++) { const i=(k+s)%N.jog.length; if (N.jog[i].mao.some(c=>[N.pal.s,N.pal.o,N.pal.r].includes(c))) { N.fase='responder'; N.resp=i; return N; } N.log.push(`${N.jog[i].nome} não tinha nenhuma dessas cartas.`); }
      N.log.push('Ninguém tinha essas cartas! 🤔'); N.orac = fala('ninguem', N.seq, {}); N.fase = 'acusar?'; return N;
    }
    if (cmd==='mostrar' && N.fase==='responder') {
      const r = N.resp; if (!N.jog[r].mao.includes(a) || ![N.pal.s,N.pal.o,N.pal.r].includes(a)) return null;
      N.revelacoes = (N.revelacoes||0)+1; N.mostra = {de:r, para:k, carta:a, id:N.revelacoes};
      if (!N.jog[k].viu.includes(a)) N.jog[k].viu.push(a);
      N.log.push(`🤫 ${N.jog[r].nome} mostrou uma carta em segredo para ${j.nome}.`);
      N.orac = fala('mostrou', N.seq, {r:N.jog[r].nome, n:j.nome}); N.fase = 'acusar?'; N.resp = null; return N;
    }
    if (cmd==='acusarabre' && ['rolar','mover','acusar?','palpite'].includes(N.fase)) { N.fasePrev = N.fase; N.fase = 'acusar'; return N; }
    if (cmd==='voltar' && N.fase==='acusar') { N.fase = N.fasePrev||'acusar?'; return N; }
    if (cmd==='fimvez' && ['acusar?','acusar','palpite'].includes(N.fase)) return prox(N);
    if (cmd==='acusar' && N.fase==='acusar' && a && a.s && a.o && a.r) {
      const ok = a.s===N.sol.s && a.o===N.sol.o && a.r===N.sol.r;
      N.log.push(`⚖️ ${j.nome} acusou ${nomeI(a.s)}, com ${nomeI(a.o)}, em ${nome(a.r)}…`); N.acus = {k, ...a, ok, id:N.seq};
      if (ok) { N.venc = k; N.fim = `${j.nome} resolveu o mistério!`; N.orac = fala('venceu', N.seq, {n:j.nome}); return N; }
      j.fora = 1; N.log.push(`❌ Errou! ${j.nome} sai da investigação (mas continua mostrando cartas).`);
      const r = prox(N); if (!r.fim) r.orac = fala('errou', N.seq, {n:j.nome}) + ' ' + r.orac; return r;
    }
    return null;
  }
  /* robô: guarda o que já sabe e vai atrás do que falta */
  function cpu(N, q) {
    if (N.fase==='responder') { const j=N.jog[q], tem=j.mao.filter(c=>[N.pal.s,N.pal.o,N.pal.r].includes(c)); return faz(N,'mostrar',tem[Math.floor(Math.random()*tem.length)]); }
    const k = N.vez, j = N.jog[k], sab = new Set(j.mao.concat(j.viu));
    const falta = p => CARTAS.filter(c=>c[0]===p && !sab.has(c));
    const fs = falta('s'), fo = falta('o'), fr = falta('r');
    const certo = fs.length===1 && fo.length===1 && fr.length===1;
    if (certo && ['rolar','acusar?','palpite','mover'].includes(N.fase)) { N.fase='acusar'; return faz(N,'acusar',{s:fs[0],o:fo[0],r:fr[0]}); }
    const salasFalta = fr.map(c=>+c.slice(1));
    if (N.fase==='rolar') {
      if (j.sala!=null && j.puxado && salasFalta.includes(j.sala)) return faz(N,'ficar');
      if (j.sala!=null && PASSAGEM[j.sala]!=null && salasFalta.includes(PASSAGEM[j.sala]) && Math.random()<.7) return faz(N,'passagem');
      return faz(N,'rolar');
    }
    if (N.fase==='mover') {
      const R = alcance(N, k, N.dado), alvos = salasFalta.filter(s=>s!==j.sala);
      const boas = [...R.salas.keys()].filter(s=>alvos.includes(s));
      if (boas.length) return faz(N,'mover',{s:boas[Math.floor(Math.random()*boas.length)]});
      const D = distSalas(alvos.length?alvos:[...Array(11).keys()].filter(s=>s!==j.sala));
      let melhor=null, md=1e9; for (const t of R.casas.keys()) { const d=D.get(t)??999; if (d<md) { md=d; melhor=t; } }
      if (melhor!=null) return faz(N,'mover',{t:melhor});
      if (R.salas.size) return faz(N,'mover',{s:[...R.salas.keys()][0]});
      return faz(N,'parar');
    }
    if (N.fase==='palpite') {
      const pega = (L, p) => L.length ? L[Math.floor(Math.random()*L.length)] : (j.mao.find(c=>c[0]===p) || p+'0');
      return faz(N,'palpite',{s:pega(fs,'s'), o:pega(fo,'o')});
    }
    return faz(N,'fimvez');
  }
  return { CARTAS, cC, nome, nomeI, quem, faz, cpu };
}

/* ---------------- desenho das cartas ---------------- */
const EMOJI_F = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
const TIPO = { s:['SUSPEITO','#8e24aa','#f3e0ff'], o:['OBJETO','#00897b','#d8f5ef'], r:['LUGAR','#ef6c00','#ffe6cf'] };
function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a+r,b); x.arcTo(a+w,b,a+w,b+h,r); x.arcTo(a+w,b+h,a,b+h,r); x.arcTo(a,b+h,a,b,r); x.arcTo(a,b,a+w,b,r); x.closePath(); }
function quebra(x, txt, larg) { const L=['']; for (const p of String(txt).split(/\s+/)) { const n=(L.at(-1)+' '+p).trim(); if (L.at(-1) && x.measureText(n).width>larg) L.push(p); else L[L.length-1]=n; } return L; }
function desenhaCarta(DT, arte, k, cv) {
  cv = cv || document.createElement('canvas'); cv.width = 300; cv.height = 420;
  const x = cv.getContext('2d'), [tn, tc1, tc2] = TIPO[k[0]], i = +k.slice(1), c = {s:DT.sus,o:DT.obj,r:DT.sal}[k[0]][i];
  x.clearRect(0,0,300,420);
  rr(x,4,4,292,412,22); x.fillStyle='#fff8ec'; x.fill(); x.lineWidth=8; x.strokeStyle=tc1; x.stroke();
  rr(x,14,14,272,40,12); x.fillStyle=tc1; x.fill();
  x.fillStyle='#fff'; x.font='900 22px Nunito, sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(tn,150,35);
  x.save(); rr(x,18,62,264,250,16); x.clip();
  if (k[0]==='r') { arte(x, i, 18, 62, 264, 250); }
  else {
    const cor = k[0]==='s' ? (c[2]||'#6a3a8a') : '#1f8f80';
    const g = x.createRadialGradient(150,170,10,150,187,190); g.addColorStop(0, k[0]==='s'?'#ffffff':'#eafffb'); g.addColorStop(.45, tc2); g.addColorStop(1, cor);
    x.fillStyle=g; x.fillRect(18,62,264,250);
    x.globalAlpha=.18; x.fillStyle='#fff'; for (let a=0;a<14;a++) { x.beginPath(); x.arc(30+(a*53)%250, 80+(a*97)%220, 4+(a%3)*3, 0, 7); x.fill(); } x.globalAlpha=1;
    x.save(); x.globalAlpha=.3; x.fillStyle='#000'; x.beginPath(); x.ellipse(150,275,70,14,0,0,7); x.fill(); x.restore();
    x.font=`150px ${EMOJI_F}`; x.textAlign='center'; x.textBaseline='middle'; x.fillText(c[0],150,185);
  }
  x.restore(); rr(x,18,62,264,250,16); x.lineWidth=3; x.strokeStyle='rgba(0,0,0,.25)'; x.stroke();
  x.fillStyle='#2a1a30'; x.font='900 30px Nunito, sans-serif'; x.textAlign='center'; x.textBaseline='middle';
  const L = quebra(x, c[1], 260); if (L.length>1) x.font='900 25px Nunito, sans-serif';
  const L2 = quebra(x, c[1], 260); L2.slice(0,2).forEach((t,n)=>x.fillText(t,150, L2.length>1 ? 345+n*30 : 360));
  x.font=`26px ${EMOJI_F}`; x.fillText(c[0], 34, 393); x.fillText(c[0], 266, 393);
  return cv;
}
function desenhaVerso(cv) {
  cv = cv || document.createElement('canvas'); cv.width = 300; cv.height = 420; const x = cv.getContext('2d');
  rr(x,4,4,292,412,22); x.fillStyle='#3a1f66'; x.fill(); x.lineWidth=8; x.strokeStyle='#e8c070'; x.stroke();
  x.save(); rr(x,20,20,260,380,14); x.clip();
  for (let a=-400;a<400;a+=26) { x.strokeStyle=(a/26)%2?'rgba(255,255,255,.08)':'rgba(232,192,112,.18)'; x.lineWidth=10; x.beginPath(); x.moveTo(a,0); x.lineTo(a+420,420); x.stroke(); x.beginPath(); x.moveTo(a+420,0); x.lineTo(a,420); x.stroke(); }
  x.restore(); rr(x,20,20,260,380,14); x.lineWidth=3; x.strokeStyle='#e8c070'; x.stroke();
  x.fillStyle='#2a1450'; x.beginPath(); x.arc(150,200,62,0,7); x.fill(); x.lineWidth=5; x.strokeStyle='#e8c070'; x.stroke();
  x.font=`64px ${EMOJI_F}`; x.textAlign='center'; x.textBaseline='middle'; x.fillText('🔎',150,203);
  x.fillStyle='#ffe3a0'; x.font='900 18px Nunito, sans-serif'; x.fillText('VALE DO SUSSURRO',150,300);
  return cv;
}

/* ---------------- estilo ---------------- */
const CSS = `
.dt3{position:relative;display:flex;flex-direction:column;width:100%;height:100%;min-height:0;color:#fff;font-family:inherit}
.dt3-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:2px 2px 8px}
.dt3-eu{display:flex;align-items:center;gap:6px;background:rgba(0,0,0,.35);border-radius:999px;padding:5px 12px;font-weight:800;font-size:14px}
.dt3-eu i{width:10px;height:10px;border-radius:50%;background:var(--c)}
.dt3-jog{display:flex;align-items:center;gap:6px;border:2px solid var(--c);background:rgba(20,10,40,.6);border-radius:999px;padding:5px 12px;font-weight:800;font-size:14px;white-space:nowrap}
.dt3-jog.vez{background:var(--c);box-shadow:0 0 0 3px #ffe08a,0 0 16px var(--c)}
.dt3-jog.fora{opacity:.45;text-decoration:line-through}
.dt3-esp{flex:1}
.dt3-ferr{display:flex;gap:6px;flex-wrap:wrap}
.dt3-ferr button{border:2px solid rgba(255,255,255,.25);background:rgba(20,10,40,.7);color:#fff;font:inherit;font-weight:800;font-size:14px;border-radius:999px;padding:6px 14px;cursor:pointer}
.dt3-ferr button[aria-pressed="true"]{background:#ffe066;color:#2a1536;border-color:#ffe066}
.dt3-corpo{position:relative;flex:1;min-height:0;border-radius:18px;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#2c1a3e,#0c0716 75%)}
.dt3-cena{position:absolute;inset:0}.dt3-cena>canvas{display:block;width:100%;height:100%;touch-action:none}
.dt3-2d{position:absolute;inset:0 0 100px;display:flex;align-items:center;justify-content:center;padding:6px}.dt3-2d canvas{max-width:100%;max-height:100%;width:auto;height:auto;border-radius:14px}
.dt3-acao{position:absolute;left:12px;bottom:12px;width:min(330px,calc(100% - 24px));background:#fff8ec;color:#3a2050;border-radius:18px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:8px;z-index:4;font-size:14.5px}
.dt3-acao p{margin:0;line-height:1.3}.dt3-acao .btn{min-height:40px;width:100%}
.dt3-acao .btn:not(.main){background:#fff;color:#3a2050;border:2px solid #e0cdb4}
.dt3-acao .chw small{color:#3a2050}.dt3-acao .chbar{margin:0 auto}
.dt3-acao .dt3-amarelo{background:#ffe066;border-radius:6px;padding:0 4px;font-weight:900}.dt3-acao .dt3-verde{background:#9be58a;border-radius:6px;padding:0 4px;font-weight:900}
.dt3-botoes{display:flex;gap:6px}.dt3-botoes .btn{flex:1}
.dt3-acbt{position:absolute;right:calc(min(270px,40%) + 26px);bottom:16px;z-index:5;width:92px;height:92px;border-radius:50%;border:6px solid #2a2530;background:radial-gradient(circle at 34% 28%,#ff8a8a,#e3121c 55%,#8f0710);box-shadow:0 7px 0 #160f18,0 12px 26px rgba(0,0,0,.55),inset 0 -6px 10px rgba(0,0,0,.25);color:#fff;font:inherit;font-weight:900;font-size:11.5px;line-height:1.05;text-transform:uppercase;letter-spacing:.3px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;text-shadow:0 1px 2px rgba(0,0,0,.5);transition:transform .08s,box-shadow .08s}.dt3-acbt span{font-size:24px;margin-bottom:2px}.dt3-acbt:hover{filter:brightness(1.08)}.dt3-acbt:active{transform:translateY(5px);box-shadow:0 2px 0 #160f18,0 6px 14px rgba(0,0,0,.5)}.dt3-acbt[hidden]{display:none}
.dt3-op{position:relative}.dt3-op em{position:absolute;right:3px;top:3px;font-style:normal;font-size:16px;font-weight:900;background:#fff;border-radius:50%;width:24px;height:24px;display:grid;place-items:center;box-shadow:0 1px 4px rgba(0,0,0,.35)}.dt3-op.mk-x em{color:#c0262d}.dt3-op.mk-x img{filter:grayscale(.85) brightness(.7);opacity:.75}.dt3-op.mk-q{border-color:#f0c93a}
.dt3-notas{position:absolute;top:10px;right:10px;bottom:10px;width:min(270px,40%);background:#fff8ec;color:#3a2050;border-radius:18px;padding:12px 12px 10px;box-shadow:0 10px 30px rgba(0,0,0,.45);overflow:auto;z-index:3}
.dt3-notas[hidden]{display:none}
.dt3-notas h4{margin:0 0 2px;font-size:17px}.dt3-notas .dt3-guia{font-size:11.5px;color:#7a6070;margin:0 0 8px;line-height:1.35}
.dt3-notas h5{margin:10px 0 4px;font-size:13.5px}
.dt3-n{display:flex;align-items:center;gap:8px;width:100%;border:2px solid #eadcc8;background:#fff;border-radius:10px;padding:4px 8px;margin:0 0 4px;font:inherit;font-size:13.5px;color:#3a2050;cursor:pointer;text-align:left}
.dt3-n b{flex:1;font-weight:700}.dt3-n em{font-style:normal;min-width:22px;text-align:center;font-size:15px}
.dt3-n.x{background:#f0e6e6;color:#9a8a90;text-decoration:line-through}.dt3-n.mao{background:#e6f6e8;border-color:#9bd3a2}.dt3-n.viu{background:#e8f0ff;border-color:#a9bff0}.dt3-n.q{background:#fff4c8;border-color:#f0d36a}
.dt3-hist{position:absolute;top:10px;left:50%;transform:translateX(-50%);width:min(520px,calc(100% - 24px));max-height:60%;overflow:auto;background:rgba(30,16,52,.96);border:2px solid #b48ae8;border-radius:16px;padding:10px 14px;z-index:6;font-size:14px}
.dt3-hist[hidden]{display:none}.dt3-hist p{margin:4px 0;line-height:1.35}.dt3-hist h4{margin:0 0 6px;color:#ffd98a}
.dt3-modal{position:absolute;inset:0;z-index:8;display:grid;place-items:center;background:rgba(10,5,25,.55);padding:12px}
.dt3-modal[hidden]{display:none}
.dt3-jan{background:#fff8ec;color:#3a2050;border-radius:22px;padding:14px 16px;max-width:880px;width:100%;max-height:100%;overflow:auto;box-shadow:0 20px 50px rgba(0,0,0,.5);display:flex;flex-direction:column;gap:6px;animation:bcentra .25s ease-out}
.dt3-jan h3{margin:0;font-size:18px}.dt3-jan h5{margin:4px 0 0;font-size:14px}
.dt3-esc{display:grid;grid-template-columns:repeat(8,1fr);gap:6px}
.dt3-esc.l11{grid-template-columns:repeat(11,1fr)}
.dt3-op{border:3px solid transparent;background:none;border-radius:12px;padding:0;cursor:pointer;transition:transform .12s}
.dt3-op img{display:block;width:100%;border-radius:10px}
.dt3-op:hover{transform:translateY(-3px)}.dt3-op.on{border-color:#8e24aa;box-shadow:0 0 0 3px #f3c4ff,0 6px 14px rgba(142,36,170,.4);transform:translateY(-4px)}
.dt3-op:disabled{opacity:.35;cursor:default;transform:none}
.dt3-jb{display:flex;gap:8px;justify-content:flex-end;margin-top:6px;flex-wrap:wrap}.dt3-jb .btn:not(.main){background:#fff;color:#3a2050;border:2px solid #d8c4ae}
.dt3-rev{background:#fff8ec;color:#3a2050;border-radius:24px;padding:18px;text-align:center;display:flex;flex-direction:column;gap:10px;max-width:320px;animation:bcentra .3s ease-out}
.dt3-rev img{width:190px;margin:0 auto;display:block;filter:drop-shadow(0 8px 16px rgba(0,0,0,.35))}
.dt3-rev p{margin:0}.dt3-rev .muted{color:#7a6070}
.dt3-fim{display:flex;gap:8px;justify-content:center}.dt3-fim img{width:86px}
.dt3-mao2d{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);display:flex;gap:4px;z-index:2}
.dt3-mao2d button{border:none;background:none;padding:0;cursor:pointer}.dt3-mao2d img{width:64px;display:block;transition:transform .12s}.dt3-mao2d button:hover img{transform:translateY(-8px)}
.dt3-mao2d button.pode img{filter:drop-shadow(0 0 8px #ffe066)}
.dt3-dica{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:rgba(20,10,40,.88);border-radius:14px;padding:8px 14px;font-size:13.5px;z-index:5;pointer-events:none;text-align:center;max-width:calc(100% - 24px)}
.dt3-dica[hidden]{display:none}
.dt3-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.dt3-orac{position:absolute;left:12px;top:12px;z-index:2;width:min(340px,34%);background:rgba(38,18,74,.96);border:2px solid #c59af9;border-radius:16px;padding:8px 12px 9px;box-shadow:0 8px 24px rgba(0,0,0,.5),0 0 18px rgba(176,107,255,.35);pointer-events:none;transition:opacity .2s}
.dt3-orac b{display:block;color:#ffd890;font-size:12px;letter-spacing:.6px;margin-bottom:2px}
.dt3-orac span{display:block;color:#fff;font-size:15.5px;font-weight:800;line-height:1.3;min-height:1.3em}
.dt3-orac::after{content:'🔮';position:absolute;right:-14px;bottom:-14px;font-size:26px;filter:drop-shadow(0 0 8px #b06bff)}
.dt3-notas details{border-bottom:1px dashed #e3d2bc;padding:2px 0 4px}
.dt3-notas summary{cursor:pointer;font-weight:900;font-size:14.5px;padding:6px 2px;list-style:none;display:flex;align-items:center;gap:6px}
.dt3-notas summary::-webkit-details-marker{display:none}
.dt3-notas summary::before{content:'▸';display:inline-block;transition:transform .15s;color:#8e24aa}
.dt3-notas details[open] summary::before{transform:rotate(90deg)}
.dt3-notas summary small{margin-left:auto;font-weight:700;color:#7a6070;font-size:11.5px}
@media (max-width:820px),(max-height:520px){.dt3-acbt{right:calc(min(220px,42%) + 14px);width:70px;height:70px;font-size:9.5px;bottom:10px;border-width:5px}.dt3-acbt span{font-size:18px}.dt3-orac{width:min(260px,60%)}.dt3-orac span{font-size:13px}.dt3-acao{width:min(215px,calc(100% - 20px))!important}.dt3-ferr button span{display:none}.dt3-top{padding-bottom:4px;gap:5px}.dt3-acao .chmao{transform:scale(.55);margin:-18px 0 -14px}.dt3-acao .chw small{font-size:11px}.dt3-acao p{font-size:12.5px}.dt3-acao{width:min(250px,calc(100% - 20px));padding:8px 10px;font-size:13px;gap:5px;left:8px;bottom:8px}.dt3-acao .btn{min-height:34px}.dt3-notas{width:min(220px,42%)}.dt3-esc{grid-template-columns:repeat(4,1fr)}.dt3-esc.l11{grid-template-columns:repeat(6,1fr)}.dt3-ferr button{padding:4px 10px;font-size:12.5px}.dt3-jog,.dt3-eu{font-size:12.5px;padding:3px 9px}}
`;

/* ---------------- o jogo (interface + regras + cena) ---------------- */
export function criarDetetive(ctx) {
  const { api, DT, MIST, arte, esc, tone, sfx, toast, vlTurnos, vlC, vlChacoalha, vlSetup, vlJogSolo, inicio } = ctx;
  const box = api.box, mp = api.mp, RG = criaRegras(DT);
  if (!document.getElementById('dt3css')) { const st=document.createElement('style'); st.id='dt3css'; st.textContent=CSS; document.head.append(st); }
  box.innerHTML = `<div class="dt3"><div class="dt3-top"><div class="dt3-eu" hidden></div><div class="dt3-jogs" style="display:flex;gap:6px;flex-wrap:wrap"></div><span class="dt3-esp"></span>
   <div class="dt3-ferr"><button data-f="notas" aria-pressed="true" aria-label="Anotações">📒<span> Anotações</span></button><button data-f="lupa" aria-pressed="false" aria-label="Lupa">🔍<span> Lupa</span></button><button data-f="cima" aria-pressed="false" aria-label="Ver de cima">🔭<span> Ver de cima</span></button><button data-f="hist" aria-pressed="false" aria-label="O que aconteceu">📜<span> O que aconteceu</span></button></div></div>
   <div class="dt3-corpo"><div class="dt3-cena"></div><div class="dt3-dica" hidden></div><div class="dt3-hist" hidden></div><aside class="dt3-notas" aria-label="Minhas anotações"></aside><div class="dt3-acao" role="region" aria-label="Sua jogada"></div><div class="dt3-modal" hidden></div><div class="dt3-orac" aria-hidden="true"><b>🔮 O ORÁCULO DO VALE</b><span></span></div><div class="dt3-sr" aria-live="polite"></div><button class="dt3-acbt" data-a="acusarabre" hidden aria-label="Acusação final"><span>⚖️</span>Acusação<br>final</button></div></div>`;
  const $ = s => box.querySelector(s);
  const elCena = $('.dt3-cena'), elAcao = $('.dt3-acao'), elNotas = $('.dt3-notas'), elHist = $('.dt3-hist'), elModal = $('.dt3-modal'), elDica = $('.dt3-dica'), elSr = $('.dt3-sr'), elOrac = $('.dt3-orac');
  let aberta = 's', E = null, ctl = null, cena = null, plano = null, lupa = false, limpaCh = null, escS = null, escO = null, escR = null, ultMostra = 0, nota = {}, vivo = true, ultOrac = '';
  const IMG = {}; const img = k => IMG[k] || (IMG[k] = desenhaCarta(DT, arte, k).toDataURL('image/png'));
  const eu = () => ctl ? ctl.meu() : -1;
  const ondeTxt = j => j.sala!=null ? `${DT.sal[j.sala][0]} ${DT.sal[j.sala][1]}` : 'no corredor';

  /* ---- cena 3D (ou mapa 2D de reserva) ---- */
  const opcoesCena = {
    DT, arte, GW, GH, SALA_R, PORTAS, PRACA, PASSAGEM, CORR, tc, tid,
    carta: k => desenhaCarta(DT, arte, k), verso: () => desenhaVerso(), segredo: k => SEGREDOS[k] || '',
    avatar: ctx.avatar, animar: ctx.animar,
    clicaCasa: t => escolheDestino({t}), clicaSala: s => escolheDestino({s}), clicaCarta: k => clicaCarta(k),
    podeAcusar: () => podeAcusar(), clicaAcusa: () => { if (podeAcusar()) { tone(220,.12,'square',.05); joga('acusarabre'); } else toast(E && E.fim ? 'A partida já acabou.' : 'A acusação final só pode ser feita na sua vez (antes de passar).'); },
    passaCarta: () => {}, dica: t => { elDica.hidden = !t; if (t) elDica.innerHTML = t; },
    lerPista: s => lerPista(s), oraculoEl: elOrac
  };
  function ligaCena() {
    if (ctx.T) { try { cena = criaCena3D(ctx.T, elCena, opcoesCena); } catch (e) { console.warn('Detetive 3D indisponível, usando o mapa 2D.', e); cena = null; } }
    if (!cena) { plano = criaPlano2D(elCena, opcoesCena); }
  }
  const visual = () => cena || plano;

  /* ---- interface ---- */
  function topo() {
    const k = eu(), me = E.jog[k];
    const elEu = $('.dt3-eu');
    if (me) { elEu.hidden = false; elEu.style.setProperty('--c', me.cor); elEu.innerHTML = `<i></i>Você é ${DT.sus[me.per][0]} <b>${esc(DT.sus[me.per][1])}</b>`; }
    $('.dt3-jogs').innerHTML = E.jog.map((j,i)=>`<span class="dt3-jog ${i===E.vez&&!E.fim?'vez':''} ${j.fora?'fora':''}" style="--c:${j.cor}" title="${esc(ondeTxt(j))}">${i===k?'🙂 Você':esc(j.nome)} · ${DT.sus[j.per][0]} · 🃏${j.mao.length}</span>`).join('');
  }
  function notas() {
    const grupos = [['Suspeito','s',DT.sus],['Objeto','o',DT.obj],['Onde','r',DT.sal]];
    const sim = {x:'✗', q:'❓'}, txt = {x:'não foi', q:'dúvida'};
    elNotas.innerHTML = `<h4>📒 Minhas anotações</h4><p class="dt3-guia">Toque para marcar: ✗ não foi · ❓ dúvida. Só você marca: o caderno é seu!</p>` +
      grupos.map(([t,p,L])=>`<details data-g="${p}" ${aberta===p?'open':''}><summary>${t}<small>${L.filter((c,i)=>nota[p+i]).length} de ${L.length} marcados</small></summary>${L.map((c,i)=>{const k=p+i, st=marca(k); return `<button class="dt3-n ${st}" data-nota="${k}" aria-label="${esc(c[1]+': '+(txt[st]||'sem marcação'))}"><span>${c[0]}</span><b>${esc(c[1])}</b><em>${sim[st]||''}</em></button>`;}).join('')}</details>`).join('');
  }
  function historia() { elHist.innerHTML = `<h4>📜 O que aconteceu</h4>` + E.log.slice(-40).reverse().map(l=>`<p>${esc(l)}</p>`).join(''); }
  /* janela "fixa" (carta mostrada em segredo): só some quando a criança aperta "Anotei!" */
  let modalFixo = false; const filaRev = [];
  function abreModal(h, fixo = false) { if (modalFixo && !fixo) return; elModal.hidden = false; elModal.innerHTML = h; modalFixo = fixo; }
  function fechaModal(forca = false) { if (modalFixo && !forca) return; modalFixo = false; elModal.hidden = true; elModal.innerHTML = '';
    if (filaRev.length) { const h = filaRev.shift(); abreModal(h, true); } else if (forca && E && !E.fim && E.fase==='acusar' && ctl && ctl.minha()) janAcusa(); }
  function marca(k) { const v = nota[k]||''; return v==='mao'||v==='viu' ? 'x' : v; }
  const grade = (tit, p, L, sel, bloq) => `<h5>${tit}</h5><div class="dt3-esc ${L.length>8?'l11':''}">${L.map((c,i)=>{const m=marca(p+i);return `<button class="dt3-op ${sel===p+i?'on':''} ${m?'mk-'+m:''}" data-esc="${p+i}" ${bloq&&bloq!==p+i?'disabled':''} aria-label="${esc(c[1])}${m==='x'?' (marcado: não foi)':m==='q'?' (marcado: dúvida)':''}"><img alt="" src="${img(p+i)}">${m?`<em>${m==='x'?'✗':'❓'}</em>`:''}</button>`}).join('')}</div>`;
  function podeAcusar() { const me0 = E && E.jog[eu()]; return !!(E && !E.fim && ctl.minha() && me0 && !me0.fora && ['rolar','mover','palpite'].includes(E.fase)); }
  function acao() {
    if (limpaCh) { limpaCh(); limpaCh = null; }
    { const bt = $('.dt3-acbt'), me0 = E && E.jog[eu()]; bt.hidden = !!cena || !podeAcusar(); }
    const k = eu(), me = E.jog[k], j = E.jog[E.vez], minha = ctl.minha();
    const a = elAcao;
    if (E.fim) {
      const ganhei = E.venc===k;
      a.innerHTML = `<p><b>${ganhei?'🏆 Você resolveu o mistério!':'🏁 '+esc(E.fim)}</b></p><p>A resposta era:</p><div class="dt3-fim"><img alt="${esc(RG.nome(E.sol.s))}" src="${img(E.sol.s)}"><img alt="${esc(RG.nome(E.sol.o))}" src="${img(E.sol.o)}"><img alt="${esc(RG.nome(E.sol.r))}" src="${img(E.sol.r)}"></div><button class="btn main" data-a="nova">🔁 Jogar de novo</button>`;
      fechaModal(); return;
    }
    if (E.fase==='responder' && E.resp===k) {
      const pal = E.pal, tem = me.mao.filter(c=>[pal.s,pal.o,pal.r].includes(c));
      a.innerHTML = `<p><b>${esc(j.nome)}</b> desconfia de <b>${esc(RG.nomeI(pal.s))}</b>, com <b>${esc(RG.nomeI(pal.o))}</b>, em <b>${esc(RG.nome(pal.r))}</b>.</p><p>👇 Escolha uma das suas cartas que estão <b>brilhando</b> para mostrar <b>só para essa pessoa</b>.</p><div class="dt3-botoes">${tem.map(c=>`<button class="btn" data-mostra="${c}">${esc(RG.nomeI(c))}</button>`).join('')}</div>`;
      return;
    }
    if (!minha) {
      const quem = E.fase==='responder' ? E.jog[E.resp] : j;
      a.innerHTML = `<p>⏳ ${E.fase==='responder' ? `Esperando <b style="color:${quem.cor}">${esc(quem.nome)}</b> escolher uma carta…` : `Vez de <b style="color:${j.cor}">${esc(j.nome)}</b>…`}</p>`;
      return;
    }
    if (me.fora) { a.innerHTML = '<p>Você saiu da investigação, mas continua mostrando cartas.</p>'; return; }
    if (E.fase==='rolar') {
      const pas = me.sala!=null && PASSAGEM[me.sala]!=null, fica = me.sala!=null && me.puxado;
      a.innerHTML = `<p><b>Sua vez!</b> Você está ${me.sala!=null?'em <b>'+esc(ondeTxt(me))+'</b>':'<b>no corredor</b>'}.</p><div class="dt3-ch"></div>${pas?`<button class="btn" data-a="passagem">🕳️ Passagem secreta até ${esc(DT.sal[PASSAGEM[me.sala]][1])}</button>`:''}${fica?'<button class="btn" data-a="ficar">🔎 Ficar aqui e investigar</button>':''}`;
      limpaCh = vlChacoalha(a.querySelector('.dt3-ch'), {n:1, rot:'CAMPO DE FORÇA', msg:'Segure <b>Espaço</b> (ou a mão) e solte para lançar o dado!', cb:()=>joga('rolar')});
      return;
    }
    if (E.fase==='mover') {
      a.innerHTML = `<p>🎲 Tirou <b>${E.dado}</b>! Toque numa <span class="dt3-amarelo">casa amarela</span> ou num <span class="dt3-verde">lugar verde</span> para andar até lá.</p><button class="btn" data-a="parar">Ficar onde estou</button>`;
      return;
    }
    if (E.fase==='palpite') {
      a.innerHTML = `<p>🕵️ Você está em <b>${esc(ondeTxt(me))}</b>. Hora do palpite!</p><button class="btn main" data-a="abrepalpite">🕵️ Dar um palpite</button><button class="btn" data-a="pular">Não investigar agora</button>`;
      return;
    }
    if (E.fase==='acusar?') {
      a.innerHTML = `<p>⏳ Passando a vez…</p>`;
      return;
    }
    if (E.fase==='acusar') { a.innerHTML = `<p>⚖️ Acusação final: escolha na janela.</p>`; janAcusa(); }
  }
  function janPalpite() {
    const me = E.jog[eu()];
    abreModal(`<div class="dt3-jan"><h3>🕵️ Palpite em ${esc(ondeTxt(me))}: quem foi, e com o quê?</h3>${grade('Suspeito','s',DT.sus,escS)}${grade('Objeto','o',DT.obj,escO)}<div class="dt3-jb"><button class="btn" data-a="fechajan">Voltar</button><button class="btn main" data-a="palpite" ${escS&&escO?'':'disabled'}>🕵️ Dar o palpite</button></div></div>`);
  }
  function janAcusa() {
    abreModal(`<div class="dt3-jan"><h3>⚖️ Acusação final — se errar, você sai da investigação!</h3>${grade('Suspeito','s',DT.sus,escS)}${grade('Objeto','o',DT.obj,escO)}${grade('Onde','r',DT.sal,escR)}<div class="dt3-jb"><button class="btn" data-a="voltar">Ainda não</button><button class="btn main" data-a="acusar" ${escS&&escO&&escR?'':'disabled'}>⚖️ Acusar!</button></div></div>`);
  }
  function revela() {
    const m = E.mostra, k = eu();
    if (!m || m.id===ultMostra) return;
    ultMostra = m.id;
    visual()?.voaCarta?.(m.de, m.para, m.para===k ? m.carta : null);
    if (m.para===k && m.carta) setTimeout(() => { if (!vivo) return;
      const h = `<div class="dt3-rev"><p>🤫 <b>${esc(E.jog[m.de].nome)}</b> te mostrou em segredo:</p><img alt="${esc(RG.nomeI(m.carta))}" src="${img(m.carta)}"><p class="muted">Então <b>${esc(RG.nomeI(m.carta))}</b> NÃO é a resposta. Marque nas suas anotações!</p><button class="btn main" data-a="anotei">Anotei! 📒</button></div>`;
      if (modalFixo) filaRev.push(h); else abreModal(h, true);
      tone(880,.1,'triangle',.05); }, cena ? 1100 : 50);
  }
  function lerPista(s) {
    const me = E && E.jog[eu()]; if (!me || me.sala!==s || !E.pista) return null;
    return E.pista[s];
  }
  function oraculo() {
    const t = E.orac || MIST;
    if (t !== ultOrac) { ultOrac = t; visual()?.narrar(t); elSr.textContent = t; }
  }
  function render(n, ant) {
    if (!vivo) return;
    if (n && !n.v) { /* partida no formato antigo: começa uma nova */
      if (!mp) { comeca(); return; }
      if (mp.dono) { ctl.envia(inicio(n.jog.map(j=>({u:j.u, cpu:j.cpu, nome:j.nome})), n.op||{}), ''); return; }
      elAcao.innerHTML = '<p>Esperando quem convidou começar uma partida nova…</p>'; return;
    }
    E = n;
    if (!ant || (n.cid===0 && ant.fim) || (ant && ant.sol && (ant.sol.s!==n.sol.s||ant.sol.o!==n.sol.o||ant.sol.r!==n.sol.r))) { nota = {}; ultMostra = 0; filaRev.length = 0; fechaModal(true); }
    if (!ant || ant.fase!==n.fase || ant.vez!==n.vez) { escS = escO = escR = null; if (!(n.fase==='acusar' && ctl.minha())) fechaModal(); }
    const k = eu(), me = n.jog[k], minha = ctl.minha();
    const R = minha && n.fase==='mover' && me ? alcance(n, k, n.dado) : null;
    visual()?.atualiza(n, k, { R, respondendo: n.fase==='responder' && n.resp===k ? [n.pal.s,n.pal.o,n.pal.r] : null, lupa });
    topo(); notas(); historia(); acao(); revela(); oraculo();
    visual()?.margem?.(elNotas.hidden ? 0 : elNotas.offsetWidth+16, elAcao.offsetWidth+20);
    if (n.fim && (!ant || !ant.fim)) { if (n.venc===k) { api.festa(); sfx.win(); } if (!mp && n.venc===k) api.rec((api.recDe()||0)+1); }
  }
  function joga(cmd, a) {
    if (!E || E.fim) return;
    const q = RG.quem(E); if (q!==eu()) return;
    const N = RG.faz(vlC(E), cmd, a);
    if (N) { sfx.ok(); ctl.envia(N, N.fim); } else sfx.bad();
  }
  function escolheDestino(d) {
    if (!E || !ctl.minha() || E.fase!=='mover') return;
    const R = alcance(E, eu(), E.dado);
    if (d.s!=null && R.salas.has(d.s)) joga('mover', {s:d.s});
    else if (d.t!=null && R.casas.has(d.t)) joga('mover', {t:d.t});
    else { sfx.bad(); toast(d.s!=null ? 'Esse lugar está longe demais com esse dado.' : 'Essa casa está longe demais.'); }
  }
  function clicaCarta(k) {
    if (!E) return;
    if (E.fase==='responder' && E.resp===eu() && [E.pal.s,E.pal.o,E.pal.r].includes(k)) { joga('mostrar', k); return; }
    abreModal(`<div class="dt3-rev"><img alt="${esc(RG.nomeI(k))}" src="${img(k)}"><p><b>${esc(RG.nomeI(k))}</b> está na sua mão, então não é a resposta.</p>${lupa?`<p class="muted">🔍 Tinta secreta: <i>${esc(SEGREDOS[k]||'')}</i></p>`:''}<button class="btn main" data-a="fechajan">Fechar</button></div>`);
  }
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !E) return;
    if (b.dataset.nota) { const k=b.dataset.nota, c=['','x','q']; nota[k]=c[(c.indexOf(marca(k))+1)%c.length]; tone(520,.03,'triangle',.02); notas(); box.querySelector(`[data-nota="${k}"]`)?.focus({preventScroll:true}); return; }
    if (b.dataset.f==='notas') { elNotas.hidden=!elNotas.hidden; b.setAttribute('aria-pressed', String(!elNotas.hidden)); visual()?.margem?.(elNotas.hidden?0:elNotas.offsetWidth+16, elAcao.offsetWidth+20); return; }
    if (b.dataset.f==='lupa') { lupa=!lupa; b.setAttribute('aria-pressed', String(lupa)); visual()?.lupa(lupa); if (lupa) { elDica.hidden=false; elDica.innerHTML='🔍 Lupa ligada! Passe por cima do tabuleiro e das suas cartas para ver a <b>tinta secreta</b>. No lugar onde você está, ela esconde uma pista de verdade!'; setTimeout(()=>{ if (lupa) elDica.hidden=true; }, 5000); } else elDica.hidden=true; return; }
    if (b.dataset.f==='cima') { const v=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed', String(v)); visual()?.deCima?.(v); return; }
    if (b.dataset.f==='hist') { elHist.hidden=!elHist.hidden; b.setAttribute('aria-pressed', String(!elHist.hidden)); return; }
    if (b.dataset.esc) { const k=b.dataset.esc; if (k[0]==='s') escS=k; else if (k[0]==='o') escO=k; else escR=k; tone(600,.04,'triangle',.03); if (E.fase==='acusar') janAcusa(); else janPalpite(); return; }
    if (b.dataset.mostra) { joga('mostrar', b.dataset.mostra); return; }
    const a = b.dataset.a; if (!a) return;
    if (a==='anotei') { fechaModal(true); tone(700,.05,'triangle',.04); return; }
    if (a==='fechajan') { fechaModal(); return; }
    if (a==='abrepalpite') { janPalpite(); return; }
    if (a==='palpite') { fechaModal(); joga('palpite', {s:escS, o:escO}); return; }
    if (a==='acusar') { fechaModal(); joga('acusar', {s:escS, o:escO, r:escR}); return; }
    if (a==='nova') { if (mp) { if (mp.dono) ctl.envia(inicio(E.jog.map(j=>({u:j.u, cpu:j.cpu, nome:j.nome})), E.op||{}), ''); else toast('Peça para quem convidou começar outra.'); } else comeca(); return; }
    if (a==='voltar') { fechaModal(); joga('voltar'); return; }
    joga(a);
  });
  elNotas.addEventListener('toggle', e => { const d = e.target; if (!d.dataset || !d.dataset.g) return; if (d.open) { aberta = d.dataset.g; elNotas.querySelectorAll('details[data-g]').forEach(o => { if (o !== d) o.open = false; }); } else if (aberta === d.dataset.g) aberta = ''; }, true);
  elModal.addEventListener('click', e => { if (e.target===elModal && E && E.fase!=='acusar') fechaModal(); });
  const tecla = e => { if (e.key==='Escape' && !elModal.hidden && E && E.fase!=='acusar') fechaModal(); };
  document.addEventListener('keydown', tecla);

  ctl = vlTurnos(api, { render, cpu: RG.cpu, quem: RG.quem, atraso: 1300 });
  function comeca() {
    const t = $('.dt3'); t.style.display = 'none';
    const s = document.createElement('div'); s.className = 'vlsetupw'; box.appendChild(s); ultMostra = 0;
    vlSetup(s, {t:'🔎 Detetive do Vale do Sussurro!', d:MIST+' Ande pelos corredores, entre nos lugares, dê palpites e veja as cartas que te mostram em segredo. Use a lupa para ler a tinta secreta. Quando tiver certeza, faça a acusação final.', min:1, max:1, pad:1},
      n => { s.remove(); t.style.display = ''; visual()?.redimensiona?.(); ctl.inicia(inicio(vlJogSolo(n), {})); });
  }
  ligaCena();
  if (box.clientHeight < 480 || box.clientWidth < 900) { elNotas.hidden = true; $('[data-f=notas]').setAttribute('aria-pressed', 'false'); }
  box.__dt = { get E() { return E; }, eu, joga, escolheDestino, alcance, autoJoga() { if (!E || E.fim || RG.quem(E)!==eu()) return false; const N = RG.cpu(vlC(E), eu()); if (N) ctl.envia(N, N.fim); return !!N; } };
  if (!mp) comeca();
  return { destroi() { vivo = false; ctl.para(); document.removeEventListener('keydown', tecla); if (limpaCh) limpaCh(); cena?.destroi(); plano?.destroi(); } };
}

/* ================= cena 3D ================= */
function criaCena3D(T, host, O) {
  const { DT, arte, GW, GH, SALA_R, PORTAS, PRACA, PASSAGEM, CORR, tc, tid } = O;
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 2));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  host.append(renderer.domElement);
  const cv = renderer.domElement;
  const scene = new T.Scene();
  scene.fog = new T.Fog('#120a20', 30, 60);
  const camera = new T.PerspectiveCamera(38, 1, .1, 200); scene.add(camera); camera.layers.enable(2);
  const M = (c, o={}) => new T.MeshStandardMaterial({ color:c, roughness:.7, ...o });
  const add = (geo, mat, x=0, y=0, z=0, pai=scene) => { const m = new T.Mesh(geo, mat); m.position.set(x,y,z); pai.add(m); return m; };
  const texDe = cnv => { const t = new T.CanvasTexture(cnv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t; };
  const XZ = (c, r) => [c - GW/2 + .5, r - GH/2 + .5];
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* luzes */
  scene.add(new T.HemisphereLight('#ffeedd', '#3a2050', 1.25));
  const sol = new T.DirectionalLight('#ffe2b8', 2.1); sol.position.set(-8, 18, 10); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left:-14, right:14, top:14, bottom:-14, near:1, far:50 }); sol.shadow.bias = -.0008; scene.add(sol);
  const lampada = new T.PointLight('#ffb870', 40, 40, 1.6); lampada.position.set(0, 11, 0); scene.add(lampada);

  /* mesa redonda e tabuleiro */
  const mesa = add(new T.CylinderGeometry(15, 14.6, .8, 96), M('#5a2e1c', { roughness:.55 }), 0, -1.05, 0); mesa.receiveShadow = true;
  add(new T.TorusGeometry(15, .12, 12, 96), M('#c08a3e', { metalness:.6, roughness:.35 }), 0, -.65, 0).rotation.x = Math.PI/2;
  const feltro = add(new T.CylinderGeometry(14.3, 14.3, .05, 96), M('#7a3a22', { roughness:.9 }), 0, -.64, 0); feltro.receiveShadow = true;
  const base = add(new T.BoxGeometry(GW+.9, .55, GH+.9), M('#3a2218', { roughness:.6 }), 0, -.36, 0); base.castShadow = base.receiveShadow = true;
  add(new T.BoxGeometry(GW+1, .06, GH+1), M('#c9a05a', { metalness:.55, roughness:.35 }), 0, -.06, 0);
  add(new T.BoxGeometry(GW+.3, .06, GH+.3), M('#2a1810'), 0, -.03, 0);

  /* casas do corredor (instanciadas, para acender as alcançáveis) */
  const casasIds = [...CORR];
  const casaGeo = new T.BoxGeometry(.94, .12, .94);
  const casas = new T.InstancedMesh(casaGeo, M('#ffffff', { roughness:.6 }), casasIds.length);
  casas.receiveShadow = true;
  const mtx = new T.Matrix4(), cor = new T.Color();
  const corBase = id => { const [c,r] = tc(id); return (c+r)%2 ? '#efe4d2' : '#e3d4bd'; };
  casasIds.forEach((id, n) => { const [c,r] = tc(id), [x,z] = XZ(c,r); mtx.setPosition(x, .06, z); casas.setMatrixAt(n, mtx); casas.setColorAt(n, cor.set(corBase(id))); });
  casas.instanceColor.needsUpdate = true; scene.add(casas);
  const idxCasa = new Map(casasIds.map((id,n)=>[id,n]));

  /* setinhas amarelas na frente das portas */
  const seta = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#f2c94c'; x.beginPath(); x.moveTo(32,10); x.lineTo(54,40); x.lineTo(40,40); x.lineTo(40,56); x.lineTo(24,56); x.lineTo(24,40); x.lineTo(10,40); x.closePath(); x.fill(); return texDe(c); })();
  PORTAS.forEach(ps => ps.forEach(([sc, sr, cc, cr]) => {
    const [x,z] = XZ(cc,cr), m = add(new T.PlaneGeometry(.55,.55), new T.MeshBasicMaterial({ map:seta, transparent:true, opacity:.9 }), x, .125, z);
    m.rotation.x = -Math.PI/2; m.rotation.z = Math.atan2(-(sc-cc), -(sr-cr)); m.material.toneMapped = false;
  }));

  /* salas: chão com a arte, paredinhas com vão nas portas, placa com o nome */
  const salas = SALA_R.map(([c, r, w, h], s) => {
    const g = new T.Group(); scene.add(g);
    const [x0, z0] = XZ(c, r), cx = x0 + (w-1)/2, cz = z0 + (h-1)/2;
    const art = document.createElement('canvas'); art.width = Math.round(w*110); art.height = Math.round(h*110);
    arte(art.getContext('2d'), s, 0, 0, art.width, art.height);
    const chao = add(new T.PlaneGeometry(w-.16, h-.16), new T.MeshStandardMaterial({ map:texDe(art), roughness:.85, emissive:'#3cff6a', emissiveIntensity:0 }), cx, .02, cz, g);
    chao.rotation.x = -Math.PI/2; chao.receiveShadow = true; chao.userData.sala = s;
    const parede = M('#8a5a36', { roughness:.6 }), topoP = M('#c9a05a', { metalness:.4, roughness:.4 });
    const portas = PORTAS[s].map(([pc, pr]) => [pc, pr]);
    const muro = (ax, az, bx, bz) => { /* segmento entre dois pontos do contorno */
      const len = Math.hypot(bx-ax, bz-az); if (len < .01) return;
      const m = add(new T.BoxGeometry(len, .42, .1), parede, (ax+bx)/2, .21, (az+bz)/2, g); m.rotation.y = -Math.atan2(bz-az, bx-ax); m.castShadow = true;
      const t = add(new T.BoxGeometry(len, .05, .14), topoP, (ax+bx)/2, .44, (az+bz)/2, g); t.rotation.y = m.rotation.y;
    };
    const L = x0-.5, R = x0+w-.5, U = z0-.5, D = z0+h-.5;
    /* cada lado é dividido em pedaços de 1 casa; pula as que são porta voltada para aquele lado */
    const ehPorta = (pc, pr, dc, dr) => PORTAS[s].some(([a,b,cc,cr]) => a===pc && b===pr && cc-a===dc && cr-b===dr);
    for (let i=0; i<w; i++) { if (!ehPorta(c+i, r, 0, -1)) muro(L+i, U, L+i+1, U); if (!ehPorta(c+i, r+h-1, 0, 1)) muro(L+i, D, L+i+1, D); }
    for (let i=0; i<h; i++) { if (!ehPorta(c, r+i, -1, 0)) muro(L, U+i, L, U+i+1); if (!ehPorta(c+w-1, r+i, 1, 0)) muro(R, U+i, R, U+i+1); }
    /* moldura que acende quando dá para entrar */
    const brilho = new T.Mesh(new T.PlaneGeometry(w-.1, h-.1), new T.MeshBasicMaterial({ color:'#5dff7a', transparent:true, opacity:0, depthWrite:false }));
    brilho.rotation.x = -Math.PI/2; brilho.position.set(cx, .035, cz); g.add(brilho); brilho.userData.sala = s;
    const placa = rotulo(DT.sal[s][0]+' '+DT.sal[s][1], { fundo:'rgba(24,12,40,.9)', borda:'#e8c070', tam:.46 });
    placa.position.set(cx, .85, z0-.42); g.add(placa);
    if (PASSAGEM[s] != null) {
      const hx = (s===0||s===7) ? x0 : x0+w-1, hz = r===0 ? z0+1 : z0+h-1;
      const buraco = add(new T.CylinderGeometry(.34, .38, .03, 28), new T.MeshBasicMaterial({ color:'#0b0612' }), hx, .04, hz, g);
      add(new T.TorusGeometry(.37, .05, 8, 28), M('#6a4a2a'), hx, .05, hz, g).rotation.x = Math.PI/2;
      const pas = rotulo('🕳️ passagem secreta', { fundo:'rgba(10,6,20,.85)', borda:'#9a86c8', tam:.42 }); pas.position.set(hx, .5, hz+.15); g.add(pas);
      buraco.userData.sala = s;
    }
    /* vagas dentro da sala: jogadores da esquerda para a direita, suspeitos chamados do fim para o começo */
    const nc = Math.max(2, Math.floor((w-.5)/.75)), nr = Math.max(1, Math.floor((h-.8)/.75)), vagas = [];
    for (let i=0; i<nr; i++) for (let j=0; j<nc; j++) vagas.push(new T.Vector3(x0-.5+.45 + j*((w-.9)/(nc-1)), .08, z0-.5+.8 + (nr>1 ? i*((h-1.2)/(nr-1)) : (h-1.2)/2)));
    return { g, chao, brilho, cx, cz, w, h, x0, z0, vagas };
  });

  /* praça central com o oráculo */
  const [px, pz] = XZ(PRACA[0], PRACA[1]), pcx = px + (PRACA[2]-1)/2, pcz = pz + (PRACA[3]-1)/2;
  const tapete = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 384; const x = c.getContext('2d');
    const g = x.createRadialGradient(256,192,20,256,192,300); g.addColorStop(0,'#bfe6a0'); g.addColorStop(1,'#5e9a4a'); x.fillStyle = g; x.fillRect(0,0,512,384);
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 6; for (let k=0;k<4;k++) { x.beginPath(); x.ellipse(256,192,90+k*40,70+k*30,0,0,7); x.stroke(); }
    x.fillStyle = 'rgba(255,240,200,.8)'; for (let k=0;k<24;k++) { const a = k/24*Math.PI*2; x.beginPath(); x.arc(256+Math.cos(a)*215, 192+Math.sin(a)*160, 6, 0, 7); x.fill(); }
    return texDe(c); })();
  const praca = add(new T.PlaneGeometry(PRACA[2]-.12, PRACA[3]-.12), new T.MeshStandardMaterial({ map:tapete, roughness:.9 }), pcx, .03, pcz); praca.rotation.x = -Math.PI/2; praca.receiveShadow = true;
  const ouro = M('#d4a24c', { metalness:.7, roughness:.3 });
  add(new T.CylinderGeometry(.95, 1.15, .3, 12), ouro, pcx, .18, pcz).castShadow = true;
  add(new T.CylinderGeometry(.55, .75, .5, 12), M('#3a2246', { roughness:.4 }), pcx, .55, pcz);
  const anel = add(new T.TorusGeometry(.82, .05, 10, 48), ouro, pcx, .86, pcz); anel.rotation.x = Math.PI/2;
  /* no centro: o grande botão vermelho da ACUSAÇÃO FINAL (no lugar da bola de cristal) */
  const cristal = add(new T.SphereGeometry(.78, 48, 24, 0, Math.PI*2, 0, Math.PI/2), new T.MeshStandardMaterial({ color:'#e3121c', emissive:'#ff1a1a', emissiveIntensity:.35, roughness:.25, metalness:.05 }), pcx, .9, pcz);
  cristal.scale.y = .62; cristal.castShadow = true;
  const rotAcusa = rotulo('⚖️ ACUSAÇÃO FINAL', { fundo:'rgba(150,8,16,.95)', borda:'#ffd27a', tam:.5 }); rotAcusa.position.set(pcx, 1.75, pcz); rotAcusa.userData.oraculo = 1; scene.add(rotAcusa);
  let apertaT = 0;
  const nevoa = (() => { const n = 220, g = new T.BufferGeometry(), p = new Float32Array(n*3); for (let i=0;i<n;i++) { const r = Math.cbrt(Math.random())*.66, a = Math.random()*7, b = Math.acos(2*Math.random()-1); p[i*3] = r*Math.sin(b)*Math.cos(a); p[i*3+1] = r*Math.cos(b); p[i*3+2] = r*Math.sin(b)*Math.sin(a); } g.setAttribute('position', new T.BufferAttribute(p,3)); const m = new T.Points(g, new T.PointsMaterial({ color:'#ffe9ff', size:.05, transparent:true, opacity:.85, depthWrite:false })); m.position.set(pcx, 1.62, pcz); scene.add(m); return m; })();
  const luzOraculo = new T.PointLight('#b06bff', 10, 6, 2); luzOraculo.position.set(pcx, 1.7, pcz); scene.add(luzOraculo);
  cristal.userData.oraculo = 1; nevoa.visible = false;

  /* fichas dos suspeitos (em volta do oráculo até alguém chamá-las) e dos objetos */
  const ficha = (emoji, corF, tam=.7) => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    x.fillStyle = corF; x.beginPath(); x.arc(64,64,58,0,7); x.fill(); x.lineWidth = 8; x.strokeStyle = '#fff'; x.stroke();
    x.font = `72px ${EMOJI_F}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(emoji, 64, 70);
    const s = new T.Sprite(new T.SpriteMaterial({ map:texDe(c), depthWrite:false })); s.scale.set(tam, tam, 1); return s; };
  const fichasS = DT.sus.map((s, i) => { const g = new T.Group(); const sp = ficha(s[0], s[2]||'#6a3a8a'); sp.position.y = .55; g.add(sp);
    const pe = add(new T.CylinderGeometry(.16, .2, .1, 16), M(s[2]||'#6a3a8a'), 0, .05, 0, g); pe.castShadow = true;
    add(new T.CylinderGeometry(.025, .025, .22, 8), ouro, 0, .2, 0, g);
    const a = i/DT.sus.length*Math.PI*2; g.position.set(pcx + Math.cos(a)*1.45, .06, pcz + Math.sin(a)*1.05); g.userData.casa = g.position.clone(); scene.add(g); return g; });
  const fichasO = DT.obj.map(o => { const s = ficha(o[0], '#1f8f80', .5); s.visible = false; scene.add(s); return s; });

  /* placa do oráculo (fala com efeito de máquina de escrever) */
  const quadro = document.createElement('canvas'); quadro.width = 1024; quadro.height = 220;
  const qx = quadro.getContext('2d'), qtex = texDe(quadro);
  const fala = new T.Sprite(new T.SpriteMaterial({ map:qtex, transparent:true, depthTest:false, toneMapped:false })); fala.renderOrder = 20; fala.scale.set(5.4, 1.16, 1); fala.position.set(pcx, 3.05, pcz+.4); fala.visible = !O.oraculoEl; scene.add(fala);
  const elOr = O.oraculoEl, elOrT = elOr && elOr.querySelector('span'), pOr = new T.Vector3();
  let textoAlvo = '', textoN = 0, textoT = 0;
  function pintaFala(t) {
    qx.clearRect(0,0,1024,220); rr(qx,6,6,1012,208,30); qx.fillStyle = 'rgba(40,20,80,.93)'; qx.fill(); qx.lineWidth = 5; qx.strokeStyle = '#c59af9'; qx.stroke();
    qx.fillStyle = '#ffd890'; qx.font = '900 28px Nunito, sans-serif'; qx.textAlign = 'left'; qx.textBaseline = 'middle'; qx.fillText('🔮 O ORÁCULO DO VALE', 34, 42);
    qx.fillStyle = '#fff8eb'; qx.font = '800 36px Nunito, sans-serif';
    quebra(qx, t, 950).slice(0,3).forEach((l,i)=>qx.fillText(l, 34, 92+i*44));
    qtex.needsUpdate = true; if (elOrT) elOrT.textContent = t;
  }
  pintaFala('');

  /* dado 3D */
  const dadoFaces = [1,6,2,5,3,4].map(v => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    rr(x,0,0,128,128,22); x.fillStyle = '#fffdf6'; x.fill(); x.fillStyle = v===1 ? '#d32f2f' : '#2a1a30';
    const P = {1:[[64,64]],2:[[34,34],[94,94]],3:[[30,30],[64,64],[98,98]],4:[[34,34],[94,34],[34,94],[94,94]],5:[[32,32],[96,32],[64,64],[32,96],[96,96]],6:[[34,28],[94,28],[34,64],[94,64],[34,100],[94,100]]}[v];
    P.forEach(([a,b]) => { x.beginPath(); x.arc(a,b,v===1?17:12,0,7); x.fill(); }); return new T.MeshStandardMaterial({ map:texDe(c), roughness:.35 }); });
  const dado = new T.Mesh(new T.BoxGeometry(.7,.7,.7), dadoFaces); dado.castShadow = true; dado.visible = false; scene.add(dado);
  /* ordem das faces do BoxGeometry: +x,-x,+y,-y,+z,-z  →  valores 1,6,2,5,3,4 */
  const giroValor = { 1:[0,0,Math.PI/2], 6:[0,0,-Math.PI/2], 2:[0,0,0], 5:[Math.PI,0,0], 3:[-Math.PI/2,0,0], 4:[Math.PI/2,0,0] };
  let dadoAnim = null;

  /* peões dos jogadores, cadeiras dos adversários, cartas */
  const pecas = new Map(), assentos = new Map();
  const texVerso = texDe(O.verso());
  const texCarta = {}; const tCarta = k => texCarta[k] || (texCarta[k] = texDe(O.carta(k)));

  /* mão em 3D, presa na câmera */
  const mao = new T.Group(); camera.add(mao);
  let maoCartas = [], maoK = [], maoHover = -1, margemDir = 0, margemEsq = 0;
  const geoCarta = new T.PlaneGeometry(.714, 1);
  function montaMao(lista, brilhar) {
    const chave = lista.join(',') + '|' + (brilhar||[]).join(',');
    if (mao.userData.chave === chave) return; mao.userData.chave = chave;
    maoCartas.forEach(m => { mao.remove(m); m.material.dispose(); m.children.forEach(c=>c.material?.dispose()); }); maoCartas = []; maoK = lista.slice();
    lista.forEach((k, i) => {
      const m = new T.Mesh(geoCarta, new T.MeshBasicMaterial({ map:tCarta(k), transparent:true, depthTest:false, toneMapped:false }));
      m.renderOrder = 30 + i; m.userData.carta = k; m.userData.i = i; m.layers.set(2);
      if (brilhar && brilhar.includes(k)) { const aura = new T.Mesh(new T.PlaneGeometry(.82, 1.1), new T.MeshBasicMaterial({ color:'#ffe066', transparent:true, opacity:.75, depthTest:false, toneMapped:false })); aura.position.z = -.001; aura.renderOrder = 29 + i; aura.layers.set(2); m.add(aura); m.userData.brilha = aura; }
      else if (brilhar) m.material.color.set('#8a8090');
      mao.add(m); maoCartas.push(m);
    });
    posicionaMao();
  }
  function posicionaMao() {
    const d = 3.2, vh = 2*d*Math.tan(T.MathUtils.degToRad(camera.fov/2)), vw = vh*camera.aspect;
    const hC = Math.min(vh*.3, 1.15), wC = hC*.714, n = maoCartas.length;
    const W = Math.max(1, host.clientWidth), esq = Math.min(W*.45, margemEsq)/W*vw, dir = margemDir/W*vw;
    const larguraUtil = vw - esq - dir;
    const passo = n>1 ? Math.min(wC*.92, (larguraUtil*.96 - wC)/(n-1)) : 0;
    const cxM = -vw/2 + esq + larguraUtil/2;
    maoCartas.forEach((m, i) => {
      const t = n>1 ? i/(n-1) - .5 : 0;
      m.scale.set(hC, hC, 1);
      m.userData.base = new T.Vector3(cxM + (i-(n-1)/2)*passo, -vh/2 + hC*.53 - Math.abs(t)*hC*.04, -d + i*.001);
      m.userData.rot = -t*.12; m.userData.esc = hC;
      m.position.copy(m.userData.base); m.rotation.z = m.userData.rot;
    });
  }

  /* carta voando (quando alguém mostra) */
  const voos = [];
  function voaCarta(de, para, k) {
    const a = pontoJogador(de), b = pontoJogador(para);
    const m = new T.Mesh(geoCarta, new T.MeshBasicMaterial({ map:k ? tCarta(k) : texVerso, side:T.DoubleSide, transparent:true }));
    m.scale.set(1.1, 1.1, 1); m.position.copy(a); scene.add(m);
    voos.push({ m, a, b, t0:performance.now(), dur:1000, k });
  }
  function pontoJogador(i) { if (i === euIdx) { const p = new T.Vector3(0, -.5, -3); camera.localToWorld(p); return p; } const s = assentos.get(idDe(i)); return s ? s.g.position.clone().add(new T.Vector3(0, 2.2, 1)) : new T.Vector3(pcx, 2, pcz); }

  /* rótulos (placas com texto) */
  function rotulo(txt, o={}) {
    const c = document.createElement('canvas'), x = c.getContext('2d'); x.font = '900 44px Nunito, sans-serif';
    const w = Math.min(1000, Math.ceil(x.measureText(txt).width) + 60); c.width = w; c.height = 78;
    rr(x, 4, 4, w-8, 70, 35); x.fillStyle = o.fundo || 'rgba(20,10,40,.88)'; x.fill(); x.lineWidth = 5; x.strokeStyle = o.borda || '#ffd27a'; x.stroke();
    x.fillStyle = o.cor || '#fff'; x.font = '900 44px Nunito, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w/2, 42);
    const s = new T.Sprite(new T.SpriteMaterial({ map:texDe(c), depthWrite:false, transparent:true, toneMapped:false })); const tam = o.tam || .62; s.scale.set(tam*w/78, tam, 1); s.renderOrder = 10; return s;
  }

  /* tinta secreta (camada 1, só aparece na lente) */
  const tintaGrupo = new T.Group(); scene.add(tintaGrupo);
  const tintaSalas = salas.map((S, s) => {
    const c = document.createElement('canvas'); c.width = Math.round(S.w*128); c.height = Math.round(S.h*128);
    const m = new T.Mesh(new T.PlaneGeometry(S.w-.2, S.h-.2), new T.MeshBasicMaterial({ map:texDe(c), transparent:true, depthWrite:false }));
    m.rotation.x = -Math.PI/2; m.position.set(S.cx, .06, S.cz); m.layers.set(1); tintaGrupo.add(m); return { m, c, txt:'' };
  });
  function pintaTinta(s, txt, real) {
    const t = tintaSalas[s]; if (t.txt === txt) return; t.txt = txt;
    const x = t.c.getContext('2d'), W = t.c.width, H = t.c.height; x.clearRect(0,0,W,H);
    x.fillStyle = 'rgba(10,30,60,.55)'; x.fillRect(0,0,W,H);
    x.shadowColor = real ? '#7dfcff' : '#c9a8ff'; x.shadowBlur = 18; x.fillStyle = real ? '#bffcff' : '#e4d4ff';
    x.font = `900 ${Math.round(Math.min(W,H)*.12)}px Nunito, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    const L = quebra(x, txt, W*.86); L.slice(0,5).forEach((l,i)=>x.fillText(l, W/2, H/2 + (i-(Math.min(L.length,5)-1)/2)*Math.min(W,H)*.15));
    /* pegadas */
    x.shadowBlur = 8; x.globalAlpha = .55; for (let k=0;k<6;k++) { x.beginPath(); x.ellipse(W*(.12+k*.15), H*(.85 - (k%2)*.06), 7, 12, .4, 0, 7); x.fill(); }
    x.globalAlpha = 1; t.m.material.map.needsUpdate = true;
  }
  /* pegadas e setas de passagem no corredor */
  (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#9ff8ff'; x.shadowColor = '#7dfcff'; x.shadowBlur = 10; x.beginPath(); x.ellipse(24,36,8,14,.2,0,7); x.fill(); x.beginPath(); x.ellipse(42,24,7,12,.2,0,7); x.fill();
    const tx = texDe(c); let sem = 7; const rnd = () => (sem = (sem*9301+49297)%233280)/233280;
    casasIds.filter(() => rnd() < .22).forEach(id => { const [cc, cr] = tc(id), [x0, z0] = XZ(cc, cr); const m = new T.Mesh(new T.PlaneGeometry(.6,.6), new T.MeshBasicMaterial({ map:tx, transparent:true, depthWrite:false })); m.rotation.x = -Math.PI/2; m.rotation.z = rnd()*6; m.position.set(x0, .13, z0); m.layers.set(1); tintaGrupo.add(m); }); })();

  /* lente: renderiza de perto e mostra num círculo que segue o dedo */
  const rt = new T.WebGLRenderTarget(512, 512, { samples: 4 }); rt.texture.colorSpace = T.SRGBColorSpace;
  const lenteCam = new T.PerspectiveCamera(10, 1, .1, 200); lenteCam.layers.enable(1);
  const sobre = new T.Scene(), sobreCam = new T.OrthographicCamera(-1, 1, 1, -1, -10, 10);
  const vidro = new T.Mesh(new T.CircleGeometry(1, 64), new T.MeshBasicMaterial({ map:rt.texture })); sobre.add(vidro);
  const aro = new T.Mesh(new T.RingGeometry(1, 1.12, 64), new T.MeshBasicMaterial({ color:'#8a5a26' })); sobre.add(aro);
  const aro2 = new T.Mesh(new T.RingGeometry(1.1, 1.16, 64), new T.MeshBasicMaterial({ color:'#e8c070' })); sobre.add(aro2);
  const brilhoVidro = new T.Mesh(new T.CircleGeometry(1, 64, .3, 1.2), new T.MeshBasicMaterial({ color:'#ffffff', transparent:true, opacity:.12 })); brilhoVidro.scale.set(.85,.85,1); sobre.add(brilhoVidro);
  const cartaLente = new T.MeshBasicMaterial({ transparent:false });
  let lupaOn = false, lente = null; /* {x,y,ponto|carta} */

  /* câmera */
  let deCima = false, azim = 0, alvoAzim = 0, zoom = 1, euIdx = -1, idDe = i => i;
  function enquadra() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    camera.aspect = w/h; renderer.setSize(w, h, false);
    const fit = Math.max(1.08, 1.55/camera.aspect) / zoom;
    if (deCima) { camera.position.set(0, 24*fit, 2.2*fit); camera.lookAt(0, 0, 1.6); camera.fov = 38; }
    else { const r = 15.5*fit, ang = azim; camera.position.set(Math.sin(ang)*r, 15*fit, Math.cos(ang)*r); camera.lookAt(Math.sin(ang)*1.2, 0, 1.15); camera.fov = 38; }
    camera.updateProjectionMatrix(); posicionaMao();
  }
  const obs = new ResizeObserver(enquadra); obs.observe(host); enquadra();

  /* clique e passar o mouse */
  const ray = new T.Raycaster(), ptr = new T.Vector2(); ray.layers.enableAll();
  let destinos = { casas:new Map(), salas:new Map() }, caminho = [], realceCam = null;
  const marcas = new T.Group(); scene.add(marcas);
  const geoMarca = new T.CircleGeometry(.18, 20), matMarca = new T.MeshBasicMaterial({ color:'#ffffff', transparent:true, opacity:.9 });
  function toca(ev) {
    const r = cv.getBoundingClientRect(); ptr.set((ev.clientX-r.left)/r.width*2-1, 1-(ev.clientY-r.top)/r.height*2);
    ray.setFromCamera(ptr, camera); camera.updateMatrixWorld();
    const hm = ray.intersectObjects(maoCartas, false)[0]; if (hm) return { carta: hm.object.userData.carta, i: hm.object.userData.i };
    const hits = ray.intersectObjects([casas, cristal, rotAcusa, ...salas.flatMap(S=>[S.chao, S.brilho]), mesa, base], false);
    for (const h of hits) {
      if (h.object === casas) return { t: casasIds[h.instanceId], ponto: h.point };
      if (h.object.userData.sala != null) return { s: h.object.userData.sala, ponto: h.point };
      if (h.object.userData.oraculo) return { oraculo: 1, ponto: h.point };
      return { ponto: h.point };
    }
    return null;
  }
  function mostraCaminho(p) {
    marcas.clear(); caminho = p || [];
    caminho.forEach((x, i) => { if (typeof x === 'string') return; const [c, r] = tc(x), [a, b] = XZ(c, r); const m = new T.Mesh(geoMarca, matMarca); m.rotation.x = -Math.PI/2; m.position.set(a, .14, b); m.scale.setScalar(i === caminho.length-1 ? 1.5 : 1); marcas.add(m); });
  }
  let arrasta = null;
  cv.addEventListener('pointerdown', ev => { arrasta = { x:ev.clientX, y:ev.clientY, az:alvoAzim, mov:false }; });
  const solta = () => { setTimeout(() => arrasta = null, 0); }; addEventListener('pointerup', solta);
  cv.addEventListener('pointermove', ev => {
    if (arrasta && (ev.buttons & 1)) { const dx = ev.clientX - arrasta.x; if (Math.abs(dx) > 6) arrasta.mov = true; if (arrasta.mov && !deCima) alvoAzim = Math.max(-.5, Math.min(.5, arrasta.az - dx/400)); }
    const h = toca(ev); let cursor = '';
    maoHover = h && h.carta ? h.i : -1;
    if (h && h.carta) cursor = 'pointer';
    if (h && h.oraculo) cursor = 'pointer';
    if (h && h.t != null && destinos.casas.has(h.t)) { cursor = 'pointer'; mostraCaminho(destinos.casas.get(h.t)); }
    else if (h && h.s != null && destinos.salas.has(h.s)) { cursor = 'pointer'; mostraCaminho(destinos.salas.get(h.s)); }
    else if (caminho.length) mostraCaminho(null);
    if (lupaOn) { const r = cv.getBoundingClientRect(); lente = { x:ev.clientX - r.left, y:ev.clientY - r.top, ponto:h && h.ponto, carta:h && h.carta, s:h && h.s }; cursor = 'none';
      if (h && h.s != null) { const k = O.lerPista(h.s); if (k) O.dica(`🔍 A tinta secreta diz: <b>${DT[{s:'sus',o:'obj',r:'sal'}[k[0]]][+k.slice(1)][0]} ${DT[{s:'sus',o:'obj',r:'sal'}[k[0]]][+k.slice(1)][1]}</b> é inocente! Anote no caderno 📒`); }
    }
    cv.style.cursor = cursor;
  });
  cv.addEventListener('pointerleave', () => { lente = null; maoHover = -1; mostraCaminho(null); });
  cv.addEventListener('wheel', ev => { if (ev.ctrlKey) return; ev.preventDefault(); zoom = Math.max(.85, Math.min(1.6, zoom * (ev.deltaY > 0 ? .94 : 1.06))); enquadra(); }, { passive:false });
  cv.addEventListener('click', ev => {
    if (arrasta && arrasta.mov) return;
    const h = toca(ev); if (!h) return;
    if (h.carta) { O.clicaCarta(h.carta); return; }
    if (h.oraculo) { apertaT = performance.now(); O.clicaAcusa && O.clicaAcusa(); return; }
    if (h.s != null && destinos.salas.has(h.s)) { O.clicaSala(h.s); return; }
    if (h.t != null && destinos.casas.has(h.t)) { O.clicaCasa(h.t); return; }
    if (h.s != null && destinos.salas.size) O.clicaSala(h.s); else if (h.t != null && destinos.casas.size) O.clicaCasa(h.t);
  });

  /* posições dentro das salas */
  function vaga(s, n, tipo) {
    const V = salas[s].vagas, i = tipo === 'sus' ? V.length-1-(n % V.length) : n % V.length;
    return V[i].clone();
  }
  const posCasa = id => { const [c, r] = tc(id), [x, z] = XZ(c, r); return new T.Vector3(x, .12, z); };
  function pontoDe(p, k, E) {
    if (typeof p === 'string') { const s = +p.slice(1), quem = E.jog.map((j,i)=>[j,i]).filter(([j])=>j.sala===s).map(([,i])=>i); return vaga(s, Math.max(0, quem.indexOf(k)), 'jog'); }
    return posCasa(p);
  }

  let ultMov = 0, E = null, opts = {};
  function atualiza(N, k, o) {
    E = N; opts = o; euIdx = k; idDe = i => N.jog[i] && (N.jog[i].u || ('i'+i));
    /* adversários sentados em volta da mesa, segurando as cartas */
    const outros = N.jog.map((j,i)=>i).filter(i=>i!==k);
    const vivos = new Set();
    outros.forEach((i, n) => {
      const id = idDe(i), j = N.jog[i]; vivos.add(id);
      let a = assentos.get(id);
      const ang = outros.length === 1 ? 0 : (n/(outros.length-1) - .5) * 1.7;
      if (!a) {
        const g = new T.Group(); scene.add(g);
        const fig = O.avatar(T, j); fig.g.scale.setScalar(3.3); g.add(fig.g);
        const luzR = new T.SpotLight('#fff4e6', 60, 16, .55, .6, 1.2); luzR.position.set(0, 7, 6); luzR.target.position.set(0, 3.2, 0); g.add(luzR, luzR.target);
        const preench = new T.PointLight('#cfe6ff', 6, 7, 1.5); preench.position.set(0, 4, 3); g.add(preench);
        const leque = new T.Group(); leque.position.set(0, 3.05, 1.35); g.add(leque);
        const nome = rotulo(j.nome, { borda:j.cor, tam:.5 }); nome.position.set(-2.6, 4.9, 0); g.add(nome);
        const pensa = rotulo('• • •', { fundo:'rgba(255,255,255,.95)', cor:'#3a2050', borda:j.cor, tam:.5 }); pensa.position.set(2.1, 5.2, 0); pensa.visible = false; g.add(pensa);
        const aura = new T.Mesh(new T.RingGeometry(1.3, 1.6, 48), new T.MeshBasicMaterial({ color:j.cor, transparent:true, opacity:0, side:T.DoubleSide })); aura.rotation.x = -Math.PI/2; aura.position.y = -.6; g.add(aura);
        a = { g, fig, leque, pensa, aura, n:-1 }; assentos.set(id, a);
      }
      a.g.position.set(Math.sin(ang)*10.2, -3.35, -Math.cos(ang)*8.9); a.g.rotation.y = -ang;
      const nCartas = j.mao.length;
      if (a.n !== nCartas) { a.leque.clear(); for (let c=0; c<nCartas; c++) { const t = nCartas>1 ? c/(nCartas-1) - .5 : 0; const m = new T.Mesh(geoCarta, new T.MeshStandardMaterial({ map:texVerso, side:T.DoubleSide })); m.scale.setScalar(.95); m.position.set(t*1.9, -Math.abs(t)*.3, c*.004); m.rotation.z = -t*.7; a.leque.add(m); } a.n = nCartas; }
      a.vez = !N.fim && ((N.fase === 'responder' ? N.resp : N.vez) === i);
      a.fora = j.fora;
    });
    for (const [id, a] of assentos) if (!vivos.has(id)) { scene.remove(a.g); assentos.delete(id); }

    /* peões */
    const ids = new Set();
    N.jog.forEach((j, i) => {
      const id = idDe(i); ids.add(id);
      let p = pecas.get(id);
      if (!p) {
        const g = new T.Group(); scene.add(g);
        const pe = add(new T.CylinderGeometry(.3, .36, .1, 24), M(j.cor, { roughness:.4 }), 0, .05, 0, g); pe.castShadow = true;
        const fig = O.avatar(T, j); fig.g.scale.setScalar(.5); fig.g.position.y = .08; g.add(fig.g);
        fig.g.traverse(o => { if (o.isMesh) o.castShadow = true; });
        const anelV = new T.Mesh(new T.TorusGeometry(.4, .04, 8, 32), new T.MeshBasicMaterial({ color:'#ffe066' })); anelV.rotation.x = Math.PI/2; anelV.position.y = .08; anelV.visible = false; g.add(anelV);
        p = { g, fig, anelV, fila:[], alvo:null }; pecas.set(id, p);
        const ini = j.sala != null ? pontoDe('s'+j.sala, i, N) : posCasa(j.pos); g.position.copy(ini);
      }
      p.anelV.visible = !N.fim && N.vez === i;
      p.pe = pontoDe(j.sala != null ? 's'+j.sala : j.pos, i, N);
      if (N.mov && N.mov.k === i && N.mov.id !== ultMov) { const pts = N.mov.cam.slice(1).map(x => pontoDe(x, i, N)); pts[pts.length-1] = p.pe; p.fila = pts; p.voo = !!(N.mov.voo || N.mov.tunel); }
    });
    if (N.mov) ultMov = N.mov.id;
    for (const [id, p] of pecas) if (!ids.has(id)) { scene.remove(p.g); pecas.delete(id); }

    /* fichas dos suspeitos e objetos chamados para as salas */
    fichasS.forEach((f, i) => { const s = N.sus && N.sus[i]; f.userData.alvo = s != null ? vaga(s, i, 'sus') : f.userData.casa; });
    fichasO.forEach((f, i) => { const s = N.obj && N.obj[i]; f.visible = s != null; if (s != null) { const S = salas[s]; f.position.set(S.x0 + S.w - 1 + (i%2)*.35, .75 + (i%3)*.15, S.z0 + .5 + (i%3)*.3); } });

    /* destinos alcançáveis */
    destinos = o.R || { casas:new Map(), salas:new Map() };
    casasIds.forEach((id, n) => casas.setColorAt(n, cor.set(destinos.casas.has(id) ? '#ffd84a' : corBase(id))));
    casas.instanceColor.needsUpdate = true;
    salas.forEach((S, s) => { S.pode = destinos.salas.has(s); });
    if (!destinos.casas.size) mostraCaminho(null);

    /* dado */
    if (N.dado && N.cid !== (dado.userData.cid)) { dado.userData.cid = N.cid; jogaDado(N.dado, N.vez === k ? new T.Vector3(0, 3, 7) : (assentos.get(idDe(N.vez))?.g.position.clone().setY(3) || new T.Vector3(0,3,-7))); }
    if (!N.dado && N.fase === 'rolar') dado.visible = false;

    /* minha mão */
    const me = N.jog[k];
    montaMao(me ? me.mao : [], o.respondendo ? me.mao.filter(c => o.respondendo.includes(c)) : null);

    /* tinta secreta: só o lugar onde estou mostra a pista de verdade */
    salas.forEach((S, s) => { const meu = me && me.sala === s && N.pista; const k2 = meu ? N.pista[s] : null;
      pintaTinta(s, meu ? `✦ PISTA: ${DT[{s:'sus',o:'obj',r:'sal'}[k2[0]]][+k2.slice(1)][1]} é inocente!` : `✦ ${O.segredo('r'+s)} ✦ Entre aqui para ler a pista.`, !!meu); });
  }
  function jogaDado(v, de) {
    dado.visible = true; const fim = new T.Vector3(pcx + 2.6 + (Math.random()-.5)*.8, .35, pcz + 2.3 + (Math.random()-.5)*.6);
    const [rx, ry, rz] = giroValor[v];
    dadoAnim = { t0:performance.now(), dur:reduz ? 1 : 1100, de:de.clone(), fim, rf:new T.Euler(rx, Math.random()*Math.PI*2, rz), ri:new T.Euler(Math.random()*9, Math.random()*9, Math.random()*9) };
    tone(200, .05, 'square', .03);
  }

  /* laço de desenho */
  let raf = 0, parado = false, ultT = performance.now();
  const tmp = new T.Vector3();
  function quadroFn(t) {
    if (parado) return; raf = requestAnimationFrame(quadroFn);
    if (document.hidden || !host.offsetWidth) return;
    const dt = Math.min(.05, (t - ultT)/1000); ultT = t;
    if (Math.abs(alvoAzim - azim) > .001) { azim += (alvoAzim - azim)*.15; enquadra(); }
    const s = t/1000;
    /* oráculo */
    { const pode = !O.podeAcusar || O.podeAcusar(), ap = Math.max(0, 1 - (t - apertaT)/250); cristal.scale.y = .62 - ap*.3; cristal.material.color.set(pode ? '#e3121c' : '#8a5a60'); rotAcusa.material.opacity = pode ? 1 : .55; rotAcusa.position.y = 1.75 + (pode ? Math.sin(s*3)*.06 : 0); }
    const falando = textoN < textoAlvo.length;
    cristal.material.emissiveIntensity = (!O.podeAcusar || O.podeAcusar()) ? .35 + Math.max(0, Math.sin(s*3))*.45 : .05; luzOraculo.intensity = 8 + (falando ? 8 : 0) + Math.sin(s*2)*2;
    if (falando && t - textoT > 28) { textoT = t; textoN = Math.min(textoAlvo.length, textoN + 2); if (elOrT) elOrT.textContent = textoAlvo.slice(0, textoN); else pintaFala(textoAlvo.slice(0, textoN)); }
    if (elOr) elOr.style.opacity = textoAlvo ? 1 : 0;
    /* salas que dá para entrar */
    salas.forEach(S => { const alvo = S.pode ? .42 + Math.sin(s*5)*.14 : 0; S.brilho.material.opacity += (alvo - S.brilho.material.opacity)*.2; });
    if (destinos.casas.size) { const pul = .5 + Math.sin(s*5)*.5; casasIds.forEach((id, n) => { if (destinos.casas.has(id)) casas.setColorAt(n, cor.set('#ffd84a').lerp(new T.Color('#fff3b0'), pul)); }); casas.instanceColor.needsUpdate = true; }
    marcas.children.forEach((m, i) => { m.position.y = .14 + Math.max(0, Math.sin(s*6 - i*.6))*.05; });
    /* peões andando casa a casa */
    for (const p of pecas.values()) {
      if (!p.seg && p.fila.length) { p.seg = { de:p.g.position.clone(), para:p.fila.shift(), t0:t, dur:p.voo ? 900 : 240 }; if (!p.voo) tone(300 + Math.random()*40, .03, 'triangle', .02); else tone(700, .2, 'sine', .03); }
      if (p.seg) {
        const q = p.seg, k = reduz ? 1 : Math.min(1, (t - q.t0)/q.dur);
        tmp.lerpVectors(q.de, q.para, k); tmp.y += Math.sin(k*Math.PI) * (p.voo ? 2.2 : .32); p.g.position.copy(tmp);
        if (q.de.distanceToSquared(q.para) > .001) p.g.rotation.y = Math.atan2(q.para.x - q.de.x, q.para.z - q.de.z);
        if (k >= 1) { p.g.position.copy(q.para); p.seg = null; if (!p.fila.length) p.voo = false; }
      } else if (p.pe) p.g.position.lerp(p.pe, .2);
      O.animar && O.animar(p.fig, s, p.seg ? 'andar' : 'parado');
      p.anelV.material.color.setHSL(.14, 1, .55 + Math.sin(s*6)*.15);
    }
    /* adversários */
    for (const a of assentos.values()) {
      O.animar && O.animar(a.fig, s, 'parado');
      a.pensa.visible = !!a.vez; if (a.vez) a.pensa.position.y = 5.2 + Math.sin(s*4)*.08;
      a.aura.material.opacity += ((a.vez ? .7 : 0) - a.aura.material.opacity)*.15;
      a.leque.rotation.x = -.2 + Math.sin(s*1.3)*.04; a.leque.position.y = 3.05 + Math.sin(s*1.7)*.03;
      a.g.traverse(o => { if (o.isMesh && o.material && 'opacity' in o.material && a.fora) { o.material.transparent = true; o.material.opacity = .45; } });
    }
    /* fichas */
    fichasS.forEach((f, i) => { const al = f.userData.alvo; if (al) { const d = f.position.distanceTo(al); if (d > .02) { f.position.lerp(al, .08); f.position.y = al.y + Math.min(1.5, d*.5); } else f.position.copy(al); } f.children[0].position.y = .55 + Math.sin(s*2 + i)*.03; });
    fichasO.forEach((f, i) => { f.position.y += Math.sin(s*2 + i)*.002; });
    /* dado */
    if (dadoAnim) { const k = Math.min(1, (t - dadoAnim.t0)/dadoAnim.dur), e = 1 - Math.pow(1-k, 3);
      dado.position.lerpVectors(dadoAnim.de, dadoAnim.fim, e); dado.position.y = dadoAnim.fim.y + Math.abs(Math.sin(e*Math.PI*2.2))*(1-e)*3;
      dado.rotation.set(dadoAnim.ri.x*(1-e) + dadoAnim.rf.x*e, dadoAnim.ri.y*(1-e) + dadoAnim.rf.y*e, dadoAnim.ri.z*(1-e) + dadoAnim.rf.z*e);
      if (k >= 1) { dado.rotation.copy(dadoAnim.rf); dadoAnim = null; tone(420, .06, 'triangle', .04); } }
    /* mão */
    maoCartas.forEach((m, i) => { const b = m.userData.base; if (!b) return; const sobe = i === maoHover ? .75 : (m.userData.brilha ? .1 + Math.sin(s*4)*.03 : 0); const ea = (m.userData.esc||m.scale.x)*(i === maoHover ? 1.7 : 1); m.scale.x += (ea - m.scale.x)*.25; m.scale.y = m.scale.x; m.renderOrder = i === maoHover ? 60 : 30 + i;
      m.position.x = b.x; m.position.z = b.z + (i === maoHover ? .05 : 0); m.position.y += (b.y + sobe*m.scale.y - m.position.y)*.25; m.rotation.z += ((i === maoHover ? 0 : m.userData.rot) - m.rotation.z)*.25;
      if (m.userData.brilha) m.userData.brilha.material.opacity = .55 + Math.sin(s*5)*.25; });
    /* cartas voando */
    for (let i = voos.length-1; i >= 0; i--) { const v = voos[i], k = Math.min(1, (t - v.t0)/v.dur), e = k<.5 ? 2*k*k : 1-Math.pow(-2*k+2,2)/2;
      v.m.position.lerpVectors(v.a, v.b, e); v.m.position.y += Math.sin(e*Math.PI)*2.5; v.m.lookAt(camera.position); v.m.rotateY(v.k ? (1-e)*Math.PI : 0);
      if (k >= 1) { scene.remove(v.m); v.m.material.dispose(); voos.splice(i, 1); } }
    /* desenha */
    renderer.setRenderTarget(null); renderer.autoClear = true; renderer.render(scene, camera);
    if (lupaOn && lente) {
      const W = host.clientWidth, H = host.clientHeight, R = Math.min(130, Math.min(W, H)*.22);
      if (lente.carta) { cartaLente.map = tCarta(lente.carta); cartaLente.needsUpdate = true; vidro.material = cartaLente; O.dica(`🔍 Tinta secreta: <i>${O.segredo(lente.carta)}</i>`); }
      else if (lente.ponto) {
        vidro.material = vidroMat; lenteCam.position.copy(camera.position); lenteCam.up.copy(camera.up); lenteCam.lookAt(lente.ponto); lenteCam.aspect = 1; lenteCam.fov = camera.fov/3.2; lenteCam.updateProjectionMatrix();
        renderer.setRenderTarget(rt); renderer.setClearColor('#120a20', 1); renderer.clear(); renderer.render(scene, lenteCam); renderer.setRenderTarget(null); renderer.setClearColor('#000000', 0);
      }
      if (lente.carta || lente.ponto) {
        sobreCam.left = -W/2; sobreCam.right = W/2; sobreCam.top = H/2; sobreCam.bottom = -H/2; sobreCam.updateProjectionMatrix();
        const cx = lente.x - W/2, cy = H/2 - lente.y;
        [vidro, aro, aro2, brilhoVidro].forEach(m => { m.position.set(cx, cy, 0); m.scale.set(R, R, 1); }); brilhoVidro.scale.set(R*.85, R*.85, 1); brilhoVidro.position.x = cx - R*.1;
        renderer.autoClear = false; renderer.clearDepth(); renderer.render(sobre, sobreCam); renderer.autoClear = true;
      }
    }
  }
  const vidroMat = vidro.material;
  raf = requestAnimationFrame(quadroFn);
  const perdeu = ev => { ev.preventDefault(); };
  cv.addEventListener('webglcontextlost', perdeu);

  return {
    atualiza,
    narrar(t) { textoAlvo = t || ''; textoN = reduz ? textoAlvo.length : 0; if (reduz) pintaFala(textoAlvo); },
    voaCarta,
    lupa(v) { lupaOn = v; if (!v) { lente = null; cv.style.cursor = ''; O.dica(''); } },
    deCima(v) { deCima = v; alvoAzim = azim = 0; enquadra(); },
    margem(px, esq) { margemDir = px; if (esq != null) margemEsq = esq; posicionaMao(); },
    redimensiona: enquadra,
    destroi() { parado = true; cancelAnimationFrame(raf); obs.disconnect(); removeEventListener('pointerup', solta); scene.traverse(o => { o.geometry?.dispose(); [].concat(o.material||[]).forEach(m => { m.map?.dispose(); m.dispose(); }); }); rt.dispose(); renderer.dispose(); renderer.forceContextLoss(); cv.remove(); }
  };
}

/* ================= mapa 2D (aparelhos sem 3D) ================= */
function criaPlano2D(host, O) {
  const { DT, arte, GW, GH, SALA_R, PORTAS, PRACA, PASSAGEM, CORR, tc, tid } = O;
  const S = 48, cv = document.createElement('canvas'); cv.width = GW*S; cv.height = GH*S;
  const w = document.createElement('div'); w.className = 'dt3-2d'; w.append(cv); host.append(w);
  const mao = document.createElement('div'); mao.className = 'dt3-mao2d'; host.append(mao);
  const x = cv.getContext('2d'); let E = null, k = -1, o = {};
  const fundo = document.createElement('canvas'); fundo.width = cv.width; fundo.height = cv.height;
  (() => { const f = fundo.getContext('2d'); f.fillStyle = '#2a1810'; f.fillRect(0,0,fundo.width,fundo.height);
    for (const id of CORR) { const [c, r] = tc(id); f.fillStyle = (c+r)%2 ? '#efe4d2' : '#e3d4bd'; f.fillRect(c*S+1, r*S+1, S-2, S-2); }
    SALA_R.forEach(([c, r, ww, hh], s) => { f.save(); rr(f, c*S+3, r*S+3, ww*S-6, hh*S-6, 10); f.clip(); arte(f, s, c*S+3, r*S+3, ww*S-6, hh*S-6); f.restore(); f.strokeStyle = '#c9a05a'; f.lineWidth = 3; rr(f, c*S+3, r*S+3, ww*S-6, hh*S-6, 10); f.stroke();
      f.fillStyle = 'rgba(20,10,30,.8)'; f.font = 'bold 13px sans-serif'; const t = DT.sal[s][0]+' '+DT.sal[s][1]; const tw = f.measureText(t).width+14; rr(f, c*S+8, r*S+8, tw, 20, 10); f.fill(); f.fillStyle = '#fff'; f.textBaseline = 'middle'; f.fillText(t, c*S+15, r*S+18); });
    PORTAS.forEach(ps => ps.forEach(([, , cc, cr]) => { f.fillStyle = '#f2c94c'; f.beginPath(); f.arc(cc*S+S/2, cr*S+S/2, 6, 0, 7); f.fill(); }));
    const [pc, pr, pw, ph] = PRACA; f.fillStyle = '#7fb35e'; rr(f, pc*S+3, pr*S+3, pw*S-6, ph*S-6, 14); f.fill(); f.font = `52px ${EMOJI_F}`; f.textAlign = 'center'; f.textBaseline = 'middle'; f.fillText('🔮', (pc+pw/2)*S, (pr+ph/2)*S); })();
  function desenha() {
    x.drawImage(fundo, 0, 0);
    if (!E) return;
    const R = o.R;
    if (R) { x.fillStyle = 'rgba(255,216,74,.75)'; for (const t of R.casas.keys()) { const [c, r] = tc(t); x.fillRect(c*S+3, r*S+3, S-6, S-6); }
      x.strokeStyle = '#5dff7a'; x.lineWidth = 6; for (const s of R.salas.keys()) { const [c, r, ww, hh] = SALA_R[s]; x.strokeRect(c*S+5, r*S+5, ww*S-10, hh*S-10); } }
    E.jog.forEach((j, i) => { let px, py; if (j.sala != null) { const [c, r, ww] = SALA_R[j.sala]; const n = E.jog.filter((q, z) => q.sala === j.sala && z < i).length; px = (c+.7+n*.8)*S; py = (r+1.5)*S; } else { const [c, r] = tc(j.pos); px = (c+.5)*S; py = (r+.5)*S; }
      x.fillStyle = j.cor; x.beginPath(); x.arc(px, py, S*.32, 0, 7); x.fill(); x.lineWidth = 3; x.strokeStyle = i === E.vez ? '#ffe066' : '#fff'; x.stroke(); x.font = `${S*.36}px ${EMOJI_F}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(DT.sus[j.per][0], px, py+1); });
    Object.entries(E.sus || {}).forEach(([i, s]) => { const [c, r, ww, hh] = SALA_R[s]; x.font = `${S*.42}px ${EMOJI_F}`; x.fillText(DT.sus[i][0], (c+ww-.6-(i%3)*.6)*S, (r+hh-.5)*S); });
  }
  mao.addEventListener('click', ev => { const b = ev.target.closest('[data-c]'); if (b) { ev.stopPropagation(); O.clicaCarta(b.dataset.c); } });
  cv.addEventListener('click', ev => { const r = cv.getBoundingClientRect(), c = Math.floor((ev.clientX-r.left)/r.width*GW), rw = Math.floor((ev.clientY-r.top)/r.height*GH);
    const s = SALA_R.findIndex(R => c>=R[0] && c<R[0]+R[2] && rw>=R[1] && rw<R[1]+R[3]);
    if (s >= 0) O.clicaSala(s); else if (CORR.has(tid(c, rw))) O.clicaCasa(tid(c, rw)); });
  return {
    atualiza(N, kk, oo) { E = N; k = kk; o = oo; desenha(); const me = N.jog[k];
      mao.innerHTML = (me ? me.mao : []).map(c => `<button data-c="${c}" class="${oo.respondendo && oo.respondendo.includes(c) ? 'pode' : ''}"><img alt="" src="${O.carta(c).toDataURL()}"></button>`).join(''); },
    narrar() {}, lupa() {}, deCima() {}, margem() {}, redimensiona() {},
    voaCarta() {},
    destroi() { w.remove(); mao.remove(); },
    _mao: mao
  };
}
