/* Singular Menu: regras puras (sem tela). Carregado por index.html e por teste-core.js (node). */
(function () {
  var cents = function (v) { return Math.round(Number(v || 0) * 100); };
  var brl = function (c) { return "R$ " + (c / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
  var precoAtual = function (p) { return p.promo != null && p.promo < p.preco ? p.promo : p.preco; };

  // carrinho = { idProduto: quantidade }. Ignora itens que sumiram ou ficaram indisponíveis.
  function linhas(loja, carrinho) {
    return loja.produtos
      .filter(function (p) { return carrinho[p.id] > 0 && p.disponivel; })
      .map(function (p) { var q = Math.floor(carrinho[p.id]); return { p: p, q: q, unit: cents(precoAtual(p)), total: q * cents(precoAtual(p)) }; });
  }

  function totais(loja, carrinho, modo) {
    var ls = linhas(loja, carrinho);
    var sub = ls.reduce(function (s, l) { return s + l.total; }, 0);
    var taxa = loja.tipo === "adega" && modo === "entrega" && sub > 0 ? cents(loja.taxaEntrega) : 0;
    return { linhas: ls, itens: ls.reduce(function (s, l) { return s + l.q; }, 0), sub: sub, taxa: taxa, total: sub + taxa };
  }

  function alterar(loja, carrinho, id, delta) {
    var p = loja.produtos.find(function (x) { return x.id === id; });
    var novo = Object.assign({}, carrinho);
    if (!p || !p.disponivel) { delete novo[id]; return novo; }
    var q = Math.max(0, Math.min(99, (novo[id] || 0) + delta));
    if (q === 0) delete novo[id]; else novo[id] = q;
    return novo;
  }

  // dados: bar { mesa, nome, obs } | adega { modo, nome, telefone, endereco, numero, complemento, bairro, referencia, pagamento, obs }
  function validar(loja, carrinho, d) {
    var e = {}, t = totais(loja, carrinho, d.modo);
    if (!t.itens) e.carrinho = "Adicione pelo menos um item.";
    if (loja.tipo === "bar") {
      if (!d.mesa) e.mesa = "Escolha a sua mesa.";
    } else {
      if (!d.nome || d.nome.trim().length < 2) e.nome = "Informe seu nome.";
      if (d.modo !== "entrega" && d.modo !== "retirada") e.modo = "Escolha entrega ou retirada.";
      if (d.modo === "entrega") {
        if (!d.endereco || d.endereco.trim().length < 3) e.endereco = "Informe a rua.";
        if (!d.numero || !d.numero.trim()) e.numero = "Informe o número.";
        if (!d.bairro || d.bairro.trim().length < 2) e.bairro = "Informe o bairro.";
        var tel = String(d.telefone || "").replace(/\D/g, "");
        if (tel.length < 10 || tel.length > 11) e.telefone = "Telefone com DDD, só números.";
      }
      if (!d.pagamento) e.pagamento = "Escolha a forma de pagamento.";
      if (loja.pedidoMinimo && t.sub > 0 && t.sub < cents(loja.pedidoMinimo)) e.carrinho = "Pedido mínimo de " + brl(cents(loja.pedidoMinimo)) + ".";
    }
    return e;
  }

  function mensagem(loja, carrinho, d) {
    var t = totais(loja, carrinho, d.modo), L = [];
    var item = function (l) { return l.q + "x " + l.p.nome + " — " + (l.q > 1 ? brl(l.unit) + " cada (" + brl(l.total) + ")" : brl(l.total)); };
    L.push("*NOVO PEDIDO — " + loja.nome.toUpperCase() + "*", "");
    if (loja.tipo === "bar") {
      L.push("Mesa: " + d.mesa);
      if (d.nome && d.nome.trim()) L.push("Cliente: " + d.nome.trim());
      L.push("");
      t.linhas.forEach(function (l) { L.push(item(l)); });
      if (d.obs && d.obs.trim()) L.push("", "Observações:", "- " + d.obs.trim());
      L.push("", "*TOTAL: " + brl(t.total) + "*");
    } else {
      L.push("Cliente: " + d.nome.trim());
      if (d.telefone) L.push("Telefone: " + String(d.telefone).replace(/\D/g, ""));
      L.push("", "*" + (d.modo === "entrega" ? "ENTREGA" : "RETIRADA NA LOJA") + "*");
      if (d.modo === "entrega") {
        L.push("Endereço: " + d.endereco.trim() + ", " + d.numero.trim() + (d.complemento && d.complemento.trim() ? " - " + d.complemento.trim() : ""));
        L.push("Bairro: " + d.bairro.trim());
        if (d.referencia && d.referencia.trim()) L.push("Referência: " + d.referencia.trim());
      }
      L.push("", "*PRODUTOS*");
      t.linhas.forEach(function (l) { L.push(item(l)); });
      L.push("", "Subtotal: " + brl(t.sub));
      if (d.modo === "entrega") L.push("Entrega: " + brl(t.taxa));
      L.push("*TOTAL: " + brl(t.total) + "*", "", "Pagamento: " + d.pagamento);
      if (d.obs && d.obs.trim()) L.push("Observações: " + d.obs.trim());
    }
    L.push("", "_Pedido feito pelo cardápio digital._");
    return L.join("\n");
  }

  function numeroWhats(n) {
    var d = String(n || "").replace(/\D/g, "");
    if (d.length === 10 || d.length === 11) d = "55" + d;
    return d.length >= 12 && d.length <= 13 ? d : "";
  }
  function linkWhats(numero, texto) { var n = numeroWhats(numero); return n ? "https://wa.me/" + n + "?text=" + encodeURIComponent(texto) : ""; }

  // agora: Date. Trata horário que vira a madrugada (ex.: 17:00 às 02:00).
  function aberto(loja, agora) {
    if (!loja.horarios || !loja.horarios.length) return null;
    var min = function (s) { var a = s.split(":"); return +a[0] * 60 + +a[1]; };
    var dia = agora.getDay(), m = agora.getHours() * 60 + agora.getMinutes(), ontem = (dia + 6) % 7;
    return loja.horarios.some(function (h) {
      var a = min(h.abre), f = min(h.fecha), vira = f <= a;
      if (h.dias.indexOf(dia) >= 0 && m >= a && (vira || m < f)) return true;
      return vira && h.dias.indexOf(ontem) >= 0 && m < f;
    });
  }

  globalThis.SMCore = { cents: cents, brl: brl, precoAtual: precoAtual, linhas: linhas, totais: totais, alterar: alterar, validar: validar, mensagem: mensagem, numeroWhats: numeroWhats, linkWhats: linkWhats, aberto: aberto };
})();
