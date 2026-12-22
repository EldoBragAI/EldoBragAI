{
  const $ = id => document.getElementById(id);

  // ---------- Barras ----------
  const barra = (nome, valor, max, texto, fraco) =>
    `<div class="${fraco ? "fraco" : ""}"><span><b>${nome}</b><b>${texto}</b></span><i><u style="width:${valor / max * 100}%"></u></i></div>`;
  $("cortes").innerHTML = [
    ["Conhecimentos básicos", 10, 50], ["Conhecimentos específicos", 21, 70],
    ["Soma das objetivas", 36, 120], ["Discursiva", 20, 40],
  ].map(([n, v, m]) => barra(n, v, m, `${v} de ${m} pontos`)).join("");
  $("vagas").innerHTML = [
    ["Direito", 25], ["Dados e Regulação", 10], ["Qualquer Formação", 10], ["Tecnologia da Informação", 5],
  ].map(([n, v], i) => barra(n, v, 25, `${v} vagas`, i)).join("");

  // ---------- Aulas (acrescente novas linhas aqui) ----------
  $("listaAulas").innerHTML = [
    ["Aula 00", "Introdução ao Direito Digital", "Conceito, linha do tempo e um método de seis passos para analisar qualquer caso."],
    ["Aula 01", "LGPD: a quem e onde se aplica", "O alcance da lei e as situações que ficam fora dela."],
    ["Aula 02", "Os conceitos-chave do art. 5º", "Dado pessoal, dado sensível, controlador, operador e encarregado."],
    ["Aula 03", "Bases legais", "As hipóteses que autorizam o tratamento de dados."],
    ["Aula 04", "Os direitos do titular", "Arts. 17 a 22: o que o cidadão pode exigir de quem usa seus dados."],
  ].map(([n, t, d]) => `<li><i>${n}</i><b>${t}</b><span>${d}</span></li>`).join("");

  // ---------- Contagem de dias, na data local do visitante ----------
  const data = s => { const [a, m, d] = s.split("-"); return new Date(a, m - 1, d); };
  const agora = new Date(), hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
  const dias = Math.round((data(CURSO.prova) - hoje) / 864e5);
  if (dias > 0) {
    $("falta").textContent = dias === 1 ? "1 dia" : `${dias} dias`;
    $("faltaRot").textContent = "Até a prova, prevista para 18/04";
  }

  // ---------- Oferta, conforme js/config.js ----------
  const comprar = CURSO.linkMatricula;
  document.querySelectorAll("[data-principal]").forEach(a => {
    a.href = comprar || CURSO.youtube;
    if (comprar) a.textContent = "Fazer minha matrícula";
  });
  if (comprar) {
    $("ofertaTitulo").textContent = "Faça sua matrícula";
    $("ofertaTexto").textContent = "Compra pela internet pode ser cancelada em até 7 dias, com devolução do valor pago (art. 49 do CDC).";
  }
  if (CURSO.preco) { $("preco").textContent = CURSO.preco; $("preco").hidden = false; }
  if (CURSO.whatsapp) {
    $("zap").href = `https://wa.me/${CURSO.whatsapp}?text=${encodeURIComponent("Olá! Quero saber mais sobre o preparatório para a ANPD.")}`;
    $("zap").hidden = false;
  }

  // ---------- Itens de treino: C = certo, E = errado ----------
  const itens = [
    ["O operador é a pessoa a quem competem as decisões referentes ao tratamento de dados pessoais.", "E", "Quem decide é o controlador (LGPD, art. 5º, VI). O operador trata os dados em nome dele (art. 5º, VII)."],
    ["A Constituição Federal assegura, de forma expressa, o direito à proteção dos dados pessoais, inclusive nos meios digitais.", "C", "Está no art. 5º, LXXIX, incluído pela Emenda Constitucional 115/2022."],
    ["O saldo bancário é dado pessoal sensível, pois sua exposição pode causar dano ao titular.", "E", "Dado financeiro não está na lista do art. 5º, II, da LGPD. Continua sendo dado pessoal e exige segurança, mas não é sensível."],
    ["A LGPD não se aplica ao tratamento realizado por pessoa natural para fins exclusivamente particulares e não econômicos.", "C", "É a exceção do art. 4º, I, da LGPD. Uma agenda de contatos pessoal é o exemplo clássico."],
    ["O encarregado é agente de tratamento, ao lado do controlador e do operador.", "E", "Agentes de tratamento são apenas o controlador e o operador (art. 5º, IX). O encarregado é canal de comunicação."],
  ];
  let n = 0, certos = 0, erros = 0, resposta = null;
  const q = $("quiz");
  const desenha = foco => {
    if (n === itens.length) {
      const liquida = certos - erros;
      q.innerHTML = `<p class="enun">Sua nota líquida</p><div class="placar"><b>${liquida}</b><p>Certos: ${certos}. Errados: ${erros}. Em branco: ${itens.length - certos - erros}.<br>O máximo era ${itens.length}.</p></div><p></p><div class="resp"><button class="bt" id="q-denovo" data-r="denovo">Refazer</button><a class="bt vazado" href="#aulas">Ver as aulas</a></div>`;
    } else {
      const [texto, gab, porque] = itens[n];
      const topo = `<div class="topo"><span>Item ${n + 1} de ${itens.length}</span><span>Nota líquida: ${certos - erros}</span></div><p class="enun">${texto}</p>`;
      const veredito = resposta === "B" ? "Em branco, 0 ponto." : resposta === gab ? "Você acertou, +1." : "Você errou, −1.";
      q.innerHTML = topo + (resposta
        ? `<p class="fb"><b>${veredito} O item está ${gab === "C" ? "certo" : "errado"}.</b> ${porque}</p><div class="resp"><button class="bt" id="q-prox" data-r="prox">${n + 1 < itens.length ? "Próximo item" : "Ver minha nota"}</button></div>`
        : `<div class="resp"><button class="bt" id="q-c" data-r="C">Certo</button><button class="bt" id="q-e" data-r="E">Errado</button><button class="bt vazado" id="q-b" data-r="B">Em branco</button></div>`);
    }
    if (foco) q.querySelector("button").focus({ preventScroll: true });
  };
  q.addEventListener("click", ev => {
    const r = ev.target.dataset.r;
    if (!r) return;
    if (r === "denovo") { n = certos = erros = 0; resposta = null; }
    else if (r === "prox") { n++; resposta = null; }
    else { resposta = r; if (r !== "B") r === itens[n][1] ? certos++ : erros++; }
    desenha(true);
  });
  desenha(false);
}
