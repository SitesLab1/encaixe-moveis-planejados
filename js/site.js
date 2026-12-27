// Textos e nome que mudam: tudo aqui em cima
const NOME = 'Encaixe';
// quem mora, material, frase, laca, sigla da foto, o que vai na mensagem
const CASAS = [
  ['Casa com criança', 'Laca verde-escura e freijó', 'A laca limpa com pano úmido, e a mesa coube porque o armário parou na medida certa.', '#29433c', '#3c574d', 'verde', 'laca verde-escura com freijó'],
  ['Casa de quem cozinha', 'Laca vermelho-telha e nogueira', 'A nogueira escura disfarça respingo, e os gavetões guardam as panelas perto do fogo.', '#5c241d', '#8f3a33', 'telha', 'laca vermelho-telha com nogueira'],
  ['Casa dos avós', 'Laca azul-noite e carvalho claro', 'O carvalho deixa a cozinha mais clara. A louça de domingo fica na altura da mão.', '#1b2838', '#2d4058', 'azul', 'laca azul-noite com carvalho claro']
];
// segundo do vídeo em que cada parte começa
const ETAPAS = [[4.8, 'Armários de baixo', 'Primeiro os armários de baixo, nivelados no piso que você tem.'], [6.4, 'Pedra e torre', 'Depois a torre fecha o canto e a pedra entra por cima.'], [7.7, 'Armários de cima', 'Os de cima ficam na altura que você alcança.'], [10.6, 'Portas abertas', 'Por dentro, cada prateleira tem a altura do que vai nela.'], [15.2, 'Pronta', 'Pronta: 342 cm de parede a parede, sem fresta.']];
// x e y em % da foto da cozinha aberta
const POR_DENTRO = [
  [46, 41, 'Nicho aceso', 'O que se usa todo dia fica à mão, com luz por cima e sem porta no caminho.'],
  [36, 72, 'Embaixo da pia', 'O cano fica livre. Tampas e lixeira ocupam o resto.'],
  [60, 62, 'Talheres', 'A gaveta de cima é rasa e já vem dividida.'],
  [68, 75, 'Panela pesada', 'Gavetão embaixo: você puxa e pega por cima, sem ajoelhar.'],
  [75, 49, 'Torre de mantimentos', 'Vai até o teto. Em cima fica o que se usa uma vez por ano.']
];
const TIPOS = [['reto', 'Parede reta'], ['escada', 'Sob a escada'], ['teto', 'Teto inclinado']];
const TINTAS = [['verde', 'Verde', '#3a5a4f'], ['telha', 'Telha', '#8b382e'], ['azul', 'Azul', '#2b4059'], ['areia', 'Areia', '#cfc4b2']];
const MIOLOS = [['prateleiras', 'Prateleira'], ['cabideiro', 'Cabide'], ['gavetas', 'Gaveta'], ['nicho', 'Sem porta']];
const LUGARES = ['a cozinha', 'a sala', 'o quarto', 'o banheiro', 'a lavanderia', 'o escritório', 'embaixo da escada'];
// nome, opção do pedido, foto, frase, descrição da foto
const AMBIENTES = [
  ['Sala', 'a sala', 'sala', 'Painel, estante e armário numa parede só. Os fios da TV passam por dentro.', 'Estante sob medida com painel de TV, nichos iluminados e armários verdes'],
  ['Quarto', 'o quarto', 'quarto', 'O armário dá a volta na cama e guarda a roupa de cama lá em cima.', 'Quarto com armários verdes em volta da cama e cabeceira de madeira'],
  ['Banheiro', 'o banheiro', 'banheiro', 'Gaveta rasa para o que é pequeno, espelho que abre e uma torre para as toalhas.', 'Bancada de banheiro sob medida com gaveta de toalhas aberta e espelheira'],
  ['Lavanderia', 'a lavanderia', 'lavanderia', 'A máquina entra embaixo da bancada. Tábua de passar e vassoura ganham lugar próprio.', 'Lavanderia sob medida com máquina embutida, varal de madeira e armário alto']
];
const ITENS = ['Caixas e prateleiras', 'Portas', 'Gavetas e corrediças', 'Luz embutida', 'Puxadores', 'Entrega e montagem'];
const OBRAS = ['já moro lá', 'estou em obra', 'só tenho a planta'];
const AVISO = 'Esta marcenaria é fictícia, então nada foi enviado. Num site de verdade, esta frase chegaria pronta no WhatsApp da oficina.';

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calmo = document.documentElement.classList.contains('calmo'), preso = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
$$('[data-nome]').forEach(e => e.textContent = NOME);

// Medidas da página
const corre = $('.corre'), trilho = $('.trilho'), janela = $('.janela'), antes = $('.antes'), cozinha = $('#aberta'), junta = $('.junta'), casa = $('.casa'), cores = $('.cores'), medida = $('.medida'), pilha = $$('.pilha li');
const largo = matchMedia('(min-width:901px)');
let M = {};
function medir() {
  const pino = largo.matches && !calmo; corre.classList.toggle('pino', pino); pino ? trilho.prepend(antes) : corre.prepend(antes);
  const vh = innerHeight, tw = trilho.scrollWidth, vw = document.documentElement.clientWidth, seg = vh * .45;
  corre.style.height = pino ? tw - vw + vh + seg + 'px' : '';
  const pos = e => e.getBoundingClientRect().top + scrollY;
  M = { vh, vw, tw, pino, seg, casa: pos(casa), ch: casa.offsetHeight - vh, cores: pos(cores), cch: cores.offsetHeight - vh, medida: pos(medida), pilha: pos($('.pilha')), li: pilha.map(l => l.offsetTop), corre: pos(corre), junta: junta.offsetLeft + junta.closest('.painel').offsetLeft, jw: junta.offsetWidth };
  if (movel) movel.tamanho(); acorda();
}
let movel = null;

// Portas de correr: uma aberta de cada vez, as outras encostam
let aberta = -1;
const portas = AMBIENTES.map((d, i) => {
  const a = document.createElement('article'); a.style.zIndex = i;
  a.innerHTML = `<img src="img/${d[2]}-2688.webp" srcset="img/${d[2]}-1344.webp 1344w, img/${d[2]}-2688.webp 2688w" sizes="(max-width:900px) 110vw, 85vw" width="2688" height="1512" loading="lazy" decoding="async" alt="${d[4]}"><button type="button"><span>${d[0]}</span></button><div><p>${d[3]}</p><a class="botao" href="#orcamento">Pedir para ${d[1]}</a></div>`;
  $('button', a).onclick = () => { if (calmo) abrePorta(i); else scrollTo({ top: M.casa + M.ch * (i + .5) / 4, behavior: 'smooth' }); };
  $('a', a).onclick = () => { $('#lugar').value = d[1]; folha(); };
  $('#portas').append(a); return a;
});
function abrePorta(n) {
  if (n === aberta) return; aberta = n;
  portas.forEach((p, i) => { p.style.setProperty('--x', i <= n ? i * 14 : 58 + (i - 1) * 14); p.classList.toggle('aberta', i === n); $('div', p).inert = i !== n; $('button', p).setAttribute('aria-expanded', i === n); });
}

// Laço único: só roda enquanto há algo se movendo
let rodando = false, ate = 0, ultimo = 0, tx = 0;
function acorda() { ate = performance.now() + 900; if (!rodando) { rodando = true; ultimo = performance.now(); requestAnimationFrame(quadro); } }
function quadro(t) {
  const dt = Math.min(50, t - ultimo); ultimo = t; const y = scrollY, k = 1 - Math.exp(-dt / 70);
  if (!calmo && y > M.casa - M.vh && y < M.casa + M.ch + M.vh) abrePorta(preso(Math.floor((y - M.casa) / M.ch * 4.02), 0, 3));
  if (M.pino && y > M.corre - M.vh * 1.2 && y < M.corre + M.tw) {
    const alvo = preso(y - M.corre - M.seg, 0, M.tw - M.vw); tx += (alvo - tx) * k; if (Math.abs(alvo - tx) < .3) tx = alvo;
    trilho.style.transform = `translate3d(${-tx.toFixed(1)}px,0,0)`;
    const abre = preso((y - M.corre + M.vh * .12) / (M.vh * .85)); cozinha.style.setProperty('--abre', (abre * 100).toFixed(1) + '%');
    pontos.forEach((b, i) => b.classList.toggle('ja', abre * 100 > POR_DENTRO[i][0] + 4));
    junta.style.setProperty('--j', preso((M.junta + M.jw * .56 - tx - M.vw * .5) / (M.vw * .55)).toFixed(3));
  }
  if (!calmo && y > M.cores - M.vh && y < M.cores + M.cch + M.vh) passeia((y - M.cores) / M.cch);
  if (movel && !calmo) movel.rola((y - M.medida + M.vh * .75) / (M.vh * .75));
  // tábuas entram de lados alternados, presas à rolagem
  if (!calmo && y > M.pilha - M.vh * 1.2 && y < M.pilha + M.vh * 2) pilha.forEach((l, i) => { const v = 1 - preso((y + M.vh - M.pilha - M.li[i]) / (M.vh * .34)); l.style.transform = v ? `translateX(${((i % 2 ? -1 : 1) * 62 * v * v).toFixed(2)}%)` : ''; });
  if (t < ate) requestAnimationFrame(quadro); else rodando = false;
}
addEventListener('scroll', acorda, { passive: true });

// Cozinha aberta: pontos para tocar
const ficha = $('.ficha'), pontos = POR_DENTRO.map((d, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.style.left = d[0] + '%'; b.style.top = d[1] + '%'; b.setAttribute('aria-label', d[2]); b.onclick = () => mostra(i); $('.pontos').append(b); return b;
});
function mostra(i) { pontos.forEach((b, j) => b.setAttribute('aria-pressed', i === j)); $('b', ficha).textContent = POR_DENTRO[i][2]; $('span', ficha).textContent = POR_DENTRO[i][3]; if (!calmo) ficha.animate([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
mostra(0); if (calmo || !largo.matches) pontos.forEach(b => b.classList.add('ja'));
// teclado: trazer para a tela o que recebeu foco dentro da parede
trilho.addEventListener('focusin', e => { if (!M.pino || !e.target.matches(':focus-visible')) return; const r = e.target.getBoundingClientRect(); if (r.left < 60 || r.right > M.vw - 60) scrollTo({ top: M.corre + M.seg + r.left + tx - M.vw / 2, behavior: 'instant' }); });

// Três casas: a rolagem troca uma pela outra; dá para arrastar a divisa também
const faixas = $('#faixas'), am = $('.amostras'), mostraCasa = $('.mostra'); let D = [100, 100], anim = 0, mao = null, qualCasa = -1, pc = -1;
function divide(a, b) { D = [preso(a, 0, 100), preso(b, 0, 100)]; faixas.style.setProperty('--a', D[0] + '%'); faixas.style.setProperty('--b', D[1] + '%'); divs.forEach((d, i) => { d.style.left = D[i] + '%'; d.style.visibility = D[i] < .2 || D[i] > 99.8 ? 'hidden' : ''; d.setAttribute('aria-valuenow', Math.round(D[i])); }); }
function vai(a, b) { cancelAnimationFrame(anim); if (calmo) return divide(a, b); const de = [...D], t0 = performance.now(); (function f(t) { const k = preso((t - t0) / 800), e = 1 - (1 - k) ** 4; divide(de[0] + (a - de[0]) * e, de[1] + (b - de[1]) * e); if (k < 1) anim = requestAnimationFrame(f); })(t0); }
const divs = [0, 1].map(i => {
  const d = document.createElement('div'); d.className = 'divisa'; d.tabIndex = 0; d.setAttribute('role', 'slider'); d.setAttribute('aria-label', i ? 'Divisa entre telha e azul' : 'Divisa entre verde e telha'); d.setAttribute('aria-valuemin', 0); d.setAttribute('aria-valuemax', 100);
  const move = v => { mao = scrollY; v = preso(v, 1, 99); i ? divide(Math.min(D[0], v), v) : divide(v, Math.max(D[1], v)); };
  d.onpointerdown = e => { cancelAnimationFrame(anim); d.setPointerCapture(e.pointerId); d.onpointermove = m => { const r = faixas.getBoundingClientRect(); move((m.clientX - r.left) / r.width * 100); }; };
  d.onpointerup = d.onpointercancel = () => d.onpointermove = null;
  d.onkeydown = e => { const s = { ArrowLeft: -4, ArrowRight: 4 }[e.key]; if (s) { e.preventDefault(); move(D[i] + s); } };
  faixas.append(d); return d;
});
const familias = [...CASAS.map(c => `<div class="leque"><i style="--m:linear-gradient(120deg,#ffffff24,transparent 45%),linear-gradient(${c[4]},${c[4]})"></i><i style="--m:url(../img/amostra-${c[5]}-madeira.webp)"></i><i style="--m:url(../img/amostra-${c[5]}-pedra.webp)"></i></div><h3>${c[0]}</h3><p><b>${c[1]}</b>${c[2]}</p><a class="botao" href="#orcamento" data-levar="${c[6]}">Quero ver estas amostras</a>`),
  `<div class="leque">${CASAS.map(c => `<i style="--m:linear-gradient(120deg,#ffffff24,transparent 45%),linear-gradient(${c[4]},${c[4]})"></i>`).join('')}</div><h3>O móvel é o mesmo</h3><p>Mudam a laca, a madeira e a vida em volta. Arraste as divisas para comparar.</p><a class="botao" href="#orcamento" data-levar="as três cores">Levar as três cores para casa</a>`].map(h => { const a = document.createElement('article'); a.innerHTML = h; $('.familias').append(a); return a; });
[...CASAS.map(c => [c[0], c[4]]), ['As três lado a lado', 'linear-gradient(90deg,#3c574d 33%,#8f3a33 33% 66%,#2d4058 66%)']].forEach(([n, c], i) => { const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c1', c); b.setAttribute('aria-label', n); b.onclick = () => { mao = null; if (calmo) { vai(...[[100, 100], [0, 100], [0, 0], [33.3, 66.6]][i]); mora(i); } else scrollTo({ top: M.cores + M.cch * [.06, .42, .7, .99][i], behavior: 'smooth' }); }; am.append(b); });
function mora(n) { if (n === qualCasa) return; qualCasa = n; familias.forEach((f, i) => { f.classList.toggle('agora', i === n); f.classList.toggle('foi', i < n); f.inert = i !== n; }); $$('button', am).forEach((b, i) => b.setAttribute('aria-pressed', i === n)); mostraCasa.style.setProperty('--casa', (CASAS[n] || CASAS[0])[3]); }
const leve = v => { v = preso(v); return v * v * (3 - 2 * v); };
function passeia(p) {
  if (mao !== null) { if (Math.abs(scrollY - mao) < 40) return; mao = null; } p = preso(p); if (p === pc) return; pc = p;
  const f = leve((p - .84) / .13); let a = 100 - 100 * leve((p - .14) / .18), b = 100 - 100 * leve((p - .48) / .16);
  divide(a + 33.3 * f, b + 66.6 * f); mora(p > .88 ? 3 : p > .56 ? 2 : p > .23 ? 1 : 0);
}
divide(100, 100); mora(0); if (calmo) { divide(33.3, 66.6); mora(3); }

// Vídeo da abertura: toca só quando aparece; os trechos levam até cada parte
const filme = $('#filme');
if (!calmo) {
  const tr = $('.trechos'), et = $('#etapa'), sai = ETAPAS.map(([s, n], i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ver no vídeo: ' + n); b.innerHTML = '<i></i>'; b.onclick = () => { filme.currentTime = s + .05; }; tr.append(b); return b.firstChild; });
  const pausa = document.createElement('button'); pausa.type = 'button'; pausa.className = 'pausa'; pausa.setAttribute('aria-label', 'Pausar o vídeo'); pausa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/><path d="M7 4l13 8-13 8z"/></svg>'; tr.append(pausa);
  let quis = true, vendo = true, fala = ''; const toca = () => quis && vendo ? filme.play().catch(() => {}) : filme.pause();
  pausa.onclick = () => { quis = !quis; pausa.setAttribute('aria-pressed', !quis); pausa.setAttribute('aria-label', quis ? 'Pausar o vídeo' : 'Tocar o vídeo'); toca(); };
  new IntersectionObserver(l => { vendo = l[0].isIntersecting; toca(); if (vendo) requestAnimationFrame(anda); }).observe(filme);
  const anda = () => { if (!vendo) return; const s = filme.currentTime; let n = -1; ETAPAS.forEach((e, i) => { const f = ETAPAS[i + 1] ? ETAPAS[i + 1][0] : 18; sai[i].style.setProperty('--v', preso((s - e[0]) / (f - e[0])).toFixed(3)); if (s >= e[0]) n = i; }); const x = n < 0 ? 'Uma parede de 342 cm, usada de ponta a ponta.' : ETAPAS[n][2]; if (x !== fala) { fala = x; et.textContent = x; et.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); } requestAnimationFrame(anda); };
}

// Armário em 3D: o arquivo pesado só vem quando a pessoa chega perto
const larg = $('#largura'), alt = $('#altura'), conta = $('#conta'), vitrine = $('.vitrine'); let tipo = 'reto', tinta = 'verde', escolhido = -1, estado = null;
const virgula = n => n.toFixed(1).replace('.0', '').replace('.', ',');
const grupo = (onde, lista, faz, conta0) => lista.map(l => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = conta0 ? conta0(l) : l[1]; b.onclick = () => faz(l[0], b); $(onde).append(b); return [l[0], b]; }), marcados = (g, v) => g.forEach(([k, b]) => b.setAttribute('aria-pressed', k === v));
const bTipos = grupo('.tipos', TIPOS, k => { tipo = k; marcados(bTipos, k); medidas(); }), bTintas = grupo('.tintas', TINTAS, k => { tinta = k; marcados(bTintas, k); medidas(); }, l => `<i style="--c1:${l[2]}"></i>${l[1]}`);
const bMiolos = grupo('.miolos', MIOLOS, k => { if (movel) { if (escolhido < 0) escolhido = 0; movel.guarda(escolhido, k); } }); marcados(bTipos, tipo); marcados(bTintas, tinta);
function medidas() {
  const L = +larg.value, A = +alt.value, n = Math.max(1, Math.round(L / 60)); $('#v-largura').textContent = $('#c-largura').textContent = L + ' cm'; $('#v-altura').textContent = $('#c-altura').textContent = A + ' cm';
  conta.textContent = n === 1 ? `${L} cm dão um módulo inteiro.` : `${L} cm dão ${n} módulos de ${virgula(L / n)} cm, sem sobra no canto.`;
  if (movel) movel.poe({ L: L / 100, A: A / 100, tipo, cor: tinta });
}
function mostraModulos(e) {
  estado = e; if (escolhido >= e.n) escolhido = -1; const c = $('.numeros'); while (c.children.length > e.n) c.lastChild.remove();
  while (c.children.length < e.n) { const b = document.createElement('button'), i = c.children.length; b.type = 'button'; b.textContent = i + 1; b.onclick = () => escolhe(i); c.append(b); }
  [...c.children].forEach((b, i) => { b.classList.toggle('fora', e.mods[i].aberto); b.setAttribute('aria-pressed', i === escolhido); b.setAttribute('aria-label', `Módulo ${i + 1}, ${e.mods[i].k}, ${e.mods[i].aberto ? 'aberto' : 'fechado'}`); });
  const m = e.mods[escolhido]; $('#qual').textContent = !m ? 'Toque numa porta para abrir' : m.k === 'gavetão' ? `Módulo ${escolhido + 1}: no lado baixo vai gavetão` : `Módulo ${escolhido + 1}: o que vai dentro?`; marcados(bMiolos, m && m.k); bMiolos.forEach(([, b]) => b.disabled = !!m && m.k === 'gavetão');
}
function escolhe(i) { const abrir = escolhido === i ? undefined : estado.mods[i].aberto && escolhido !== i ? true : undefined; escolhido = i; movel.abre(i, abrir); }
larg.oninput = alt.oninput = medidas; medidas();
const cL = $('#c-largura'), cA = $('#c-altura');
new IntersectionObserver((l, o) => { if (!l[0].isIntersecting) return; o.disconnect(); const s = document.createElement('script'); s.src = 'js/armario.js'; s.onload = async () => {
  try { movel = await Armario($('#movel'), { mudou: mostraModulos, tocou: escolhe, rotulos: r => { cL.style.transform = `translate(${r.largura[0].toFixed(1)}px,${r.largura[1].toFixed(1)}px)`; cA.style.transform = `translate(${Math.max(40, r.altura[0]).toFixed(1)}px,${r.altura[1].toFixed(1)}px)`; } }); } catch (e) { $('.modulos').hidden = true; return; }
  medidas(); movel.tamanho(); if (calmo) movel.rola(1); vitrine.classList.add('pronta'); new IntersectionObserver(v => movel.vivo(v[0].isIntersecting)).observe(vitrine); $$('.girar button').forEach((b, i) => b.onclick = () => movel.gira(i ? .3 : -.3)); acorda();
}; document.head.append(s); }, { rootMargin: '260% 0px' }).observe(medida);

// Pedido: a mensagem é o próprio formulário
for (const [id, l] of [['lugar', LUGARES], ['obra', OBRAS]]) $('#' + id).innerHTML = l.map(t => `<option>${t}</option>`).join('');
let levar = ''; $$('[data-levar]').forEach(a => a.addEventListener('click', () => { levar = a.dataset.levar; $('#lugar').value = 'a cozinha'; const l = $('.levar'); l.hidden = false; l.textContent = `Vamos levar as amostras: ${levar}.`; folha(); }));
$('#usar').addEventListener('click', () => { $('#p-largura').value = larg.value; $('#p-altura').value = alt.value; if (tipo === 'escada') $('#lugar').value = 'embaixo da escada'; });
ITENS.forEach((t, i) => { const l = document.createElement('label'); l.innerHTML = `<input type="checkbox" checked><span>${t}</span>`; $('#itens').append(l); });
function folha() { $('#f-medida').textContent = `${$('#p-largura').value || '?'} x ${$('#p-altura').value || '?'} cm`; $('#f-lugar').textContent = $('#lugar').value; }
$('form').addEventListener('input', folha); $('#usar').addEventListener('click', folha); folha();
$('form').addEventListener('submit', e => {
  e.preventDefault(); const sem = $$('#itens input').filter(c => !c.checked).map(c => c.nextElementSibling.textContent.toLowerCase());
  $('.aviso').textContent = `"Oi! Aqui é ${$('#nome').value.trim() || 'você'}. Quero um móvel para ${$('#lugar').value}. A parede tem ${$('#p-largura').value} por ${$('#p-altura').value} cm e eu ${$('#obra').value}.${levar ? ` Quero ver as amostras: ${levar}.` : ''}${sem.length ? ' Pode tirar: ' + sem.join(', ') + '.' : ''}" ${AVISO}`;
});

// Entradas que se refazem: aparecem ao descer e se desfazem quando a pessoa sobe
if (!calmo) {
  const lista = $$('.casa h2,.orcamento .frase,.enviar,.duvidas h2,.duvidas details,footer>div,footer nav,.folha .medidas,.folha label'); $$('.duvidas details').forEach((d, i) => d.style.setProperty('--i', i)); $$('.folha label').forEach((d, i) => d.style.setProperty('--i', i));
  const ver = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) x.target.classList.add('viu'); else if (x.boundingClientRect.top > 0) x.target.classList.remove('viu'); }), { rootMargin: '0px 0px -3%' });
  lista.forEach(e => { e.setAttribute('data-entra', ''); ver.observe(e); });
}

abrePorta(0);
document.fonts.ready.then(medir); addEventListener('load', medir); 
// Mudou o tamanho da janela: a pessoa continua na mesma parte da página
let ancora = null; const blocos = $$('main>section');
const marca = () => { if (innerWidth !== marca.w || innerHeight !== marca.h) return; const e = blocos.find(s => { const r = s.getBoundingClientRect(); return r.top <= innerHeight * .4 && r.bottom > innerHeight * .4; }), r = e && e.getBoundingClientRect(); ancora = e && [e, -r.top / r.height]; };
marca.w = innerWidth; marca.h = innerHeight; addEventListener('scroll', marca, { passive: true });
addEventListener('resize', () => { const muda = innerWidth !== marca.w || largo.matches; marca.w = innerWidth; marca.h = innerHeight; medir(); if (muda && ancora) { const r = ancora[0].getBoundingClientRect(); scrollTo({ top: r.top + scrollY + ancora[1] * r.height, behavior: 'instant' }); } });

// Barra do topo: o item da parte em que a pessoa está fica marcado
const barra = $('.topo'), itens = $$('.topo nav a'), partes = itens.map(a => $(a.getAttribute('href')));
const rolou = () => { let n = -1; partes.forEach((e, i) => { if (e.getBoundingClientRect().top < innerHeight * .5) n = i; }); if ($('#orcamento').getBoundingClientRect().top < innerHeight * .5) n = -1; itens.forEach((a, i) => a.classList.toggle('aqui', i === n)); };
addEventListener('scroll', rolou, { passive: true }); rolou();

