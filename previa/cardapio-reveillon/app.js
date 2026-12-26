/* Singular Menu: telas. Rotas por parâmetro: (nada) início · ?loja=slug[&mesa=05] cardápio · ?qr=slug QR codes · ?painel=slug painel */
(function () {
  var C = SMCore, CFG = SM_CONFIG, Q = new URLSearchParams(location.search), root = document.getElementById("app");
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var IC = {
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bag: '<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>', back: '<path d="m15 18-6-6 6-6"/>', copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    check: '<path d="m5 12 5 5 9-10"/>', qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', up: '<path d="m6 15 6-6 6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>', dl: '<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>', ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2L9 9.5z"/>'
  };
  var ico = function (n) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + "</svg>"; };
  var toast = function (t) { var d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2200); };
  var urlLoja = function (slug, mesa) { return CFG.baseUrl + "?loja=" + encodeURIComponent(slug) + (mesa ? "&mesa=" + encodeURIComponent(mesa) : ""); };
  var linkComercial = function (texto) { return C.linkWhats(CFG.comercial.whatsapp, texto); };
  var store = { get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } } };
  // edição do painel fica neste navegador (sem servidor); o cardápio mostra a versão editada só aqui.
  var carregar = function (slug) { var base = SM_LOJAS[slug]; if (!base) return null; var ed = store.get("sm_edit_" + slug); return ed && ed.slug === slug ? ed : JSON.parse(JSON.stringify(base)); };
  var editada = function (slug) { return !!store.get("sm_edit_" + slug); };
  var nomeTipo = function (l) { return l.tipo === "bar" ? "bar" : "adega"; };

  function faixaDemo(l) {
    if (!l.demo) return "";
    return '<div class="faixa noprint"><span class="pill">DEMONSTRAÇÃO</span><span>' + (l.tipo === "bar" ? "Bar fictício" : "Adega fictícia") + '</span>·<a href="./">Início</a>·<a href="?qr=' + l.slug + '">QR das mesas</a>·<a href="?painel=' + l.slug + '">Painel do dono</a>·<a href="' + esc(linkComercial("Oi! Vi a demonstração do cardápio digital e quero um para o meu " + nomeTipo(l) + ".")) + '" target="_blank" rel="noopener">Quero o meu</a></div>';
  }

  /* ---------- início ---------- */
  function inicio() {
    document.title = "Singular Menu · cardápio digital com pedido no WhatsApp";
    var b = SM_LOJAS["boteco-da-praca"], a = SM_LOJAS["adega-ponto-gelado"];
    var exemplo = C.mensagem(b, { b10: 1, b1: 2 }, { mesa: "05", obs: "Fritas sem sal" });
    var zap = linkComercial("Oi! Vi a demonstração do Singular Menu e quero um cardápio digital para o meu estabelecimento.");
    root.innerHTML =
      '<header class="top"><a class="marca" href="./"><i>S</i>Singular Menu</a><a class="btn btn-s" href="' + esc(zap) + '" target="_blank" rel="noopener">' + ico("wa") + "Falar com a Singular</a></header>" +
      '<section class="hero"><div><h1>Seu cliente escolhe. Seu WhatsApp recebe o pedido organizado.</h1><p class="sub">Um cardápio digital com QR Code para o seu bar ou adega. Sem aplicativo para instalar.</p>' +
      '<div class="duas"><a class="demo-card" href="?loja=boteco-da-praca&mesa=05"><img src="' + b.produtos[0].foto + '" alt=""><span><b>Ver demonstração de bar</b><small>Pedido na mesa, pelo QR</small></span></a>' +
      '<a class="demo-card" href="?loja=adega-ponto-gelado"><img src="' + a.produtos[0].foto + '" alt=""><span><b>Ver demonstração de adega</b><small>Entrega ou retirada</small></span></a></div></div>' +
      '<div class="fone" aria-label="Exemplo de pedido recebido no WhatsApp">' + previaWa(b, exemplo) + "</div></section>" +
      '<section class="sec"><h2>Como funciona</h2><div class="passos">' +
      passo(1, "O cliente lê o QR", "Na mesa, no balcão ou no Instagram. Abre direto no navegador do celular, sem baixar nada.") +
      passo(2, "Escolhe com foto e preço", "Monta o pedido, diz a mesa ou o endereço de entrega e confere tudo antes de enviar.") +
      passo(3, "O pedido chega pronto", "No WhatsApp de vocês, com itens, quantidades, total e mesa. É só separar e servir.") + "</div></section>" +
      '<section class="sec"><div class="passos" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">' +
      '<div class="passo"><h3>Para bar e restaurante</h3><ul class="lista">' + li("QR por mesa: o pedido já vem com o número da mesa") + li("Menos tempo do garçom explicando o cardápio") + li("Porções, chopp, drinks e combos com foto") + "</ul></div>" +
      '<div class="passo"><h3>Para adega e delivery</h3><ul class="lista">' + li("Entrega ou retirada, com endereço e pagamento no pedido") + li("Taxa de entrega e pedido mínimo calculados sozinhos") + li("Fim do \"tem isso? quanto é?\" no WhatsApp") + "</ul></div></div>" +
      '<p class="honesto">Como funciona por dentro: o pedido é uma mensagem pronta que o cliente envia pelo WhatsApp dele para o número de vocês. Não é integração com a API oficial do WhatsApp Business, e o pedido só chega quando o cliente toca em enviar.</p></section>' +
      '<section class="sec"><div class="oferta"><div><h2>Quer um assim, com os seus produtos?</h2><p>A Singular monta o cardápio com seus itens, preços e fotos, mais os QR Codes prontos para imprimir. ' + esc(CFG.comercial.preco) + ".</p></div>" +
      '<div class="acoes" style="margin:0"><a class="btn btn-wa" href="' + esc(zap) + '" target="_blank" rel="noopener">' + ico("wa") + 'Quero meu cardápio</a><a class="btn" style="background:transparent;color:#fff" href="https://instagram.com/' + CFG.comercial.instagram + '" target="_blank" rel="noopener">Falar pelo Instagram</a></div></div></section>' +
      '<footer class="rod">Singular Menu · uma ferramenta da <a href="https://xn--singularestdio-vrb.com">Singular Estúdio</a> · Os estabelecimentos desta página são fictícios.</footer>';
  }
  function passo(n, t, p) { return '<div class="passo"><div class="n">' + n + "</div><h3>" + t + "</h3><p>" + p + "</p></div>"; }
  function li(t) { return "<li>" + ico("check") + "<span>" + esc(t) + "</span></li>"; }

  function previaWa(l, texto) {
    var corpo = esc(texto).replace(/\*([^*\n]+)\*/g, "<b>$1</b>").replace(/_([^_\n]+)_/g, "<i>$1</i>");
    var h = new Date(), hora = ("0" + h.getHours()).slice(-2) + ":" + ("0" + h.getMinutes()).slice(-2);
    return '<div class="wa" style="--cor:' + esc(l.cor) + '"><div class="wa-h"><span class="av">' + esc(l.sigla) + "</span><span><b>" + esc(l.nome) + '</b><small>como chega no WhatsApp da loja</small></span><span class="pv">PRÉVIA</span></div><div class="wa-b"><div class="bolha">' + corpo + '<span class="hr">' + hora + "</span></div></div></div>";
  }

  /* ---------- cardápio ---------- */
  function cardapio(slug) {
    var l = carregar(slug);
    if (!l) return naoEncontrado();
    document.documentElement.style.setProperty("--cor", l.cor);
    document.title = l.nome + " · cardápio";
    var chave = "sm_cart_" + slug, cart = store.get(chave) || {};
    var mesaUrl = (Q.get("mesa") || "").replace(/[^\w-]/g, "").slice(0, 6);
    var mesaValida = l.tipo === "bar" && l.mesas.indexOf(mesaUrl) >= 0 ? mesaUrl : "";
    var dados = store.get("sm_dados_" + slug) || {};
    dados.mesa = mesaValida || dados.mesa || "";
    if (l.tipo === "adega") { dados.modo = dados.modo || (l.entrega ? "entrega" : "retirada"); dados.pagamento = dados.pagamento || ""; }
    var cats = l.categorias.filter(function (k) { return k.ativa && l.produtos.some(function (p) { return p.cat === k.id; }); });
    var termo = "", ab = C.aberto(l, new Date());
    var salvar = function () { store.set(chave, cart); store.set("sm_dados_" + slug, Object.assign({}, dados, { mesa: mesaValida ? "" : dados.mesa })); };

    root.innerHTML = faixaDemo(l) + (editada(slug) ? '<div class="edit-aviso">Você está vendo a versão editada no painel (salva só neste navegador). <a href="?painel=' + slug + '">Abrir painel</a></div>' : "") +
      '<main class="app"><div class="capa" style="background-image:url(\'' + esc(l.capa) + '\')" role="img" aria-label="Foto do ambiente"></div>' +
      '<div class="cab"><div class="logo" aria-hidden="true">' + esc(l.sigla) + "</div><h1>" + esc(l.nome) + '</h1><div class="info">' +
      (ab === null ? "" : '<span class="chip ' + (ab ? "on" : "off") + '">' + (ab ? "Aberto agora" : "Fechado agora") + "</span>") +
      (mesaValida ? '<span class="chip mesa">Mesa ' + esc(mesaValida) + "</span>" : "") +
      "<span>" + ico("pin") + esc(l.endereco) + "</span>" + (l.tipo === "adega" && l.entrega ? "<span>" + ico("bag") + "Entrega " + C.brl(C.cents(l.taxaEntrega)) + "</span>" : "") + "</div></div>" +
      '<div class="busca">' + ico("search") + '<label class="sr" for="q">Buscar no cardápio</label><input id="q" type="search" placeholder="Buscar no cardápio" autocomplete="off"></div>' +
      '<nav class="cats" aria-label="Categorias">' + cats.map(function (k) { return '<button type="button" data-cat="' + k.id + '">' + esc(k.nome) + "</button>"; }).join("") + "</nav>" +
      '<div id="lista"></div></main><div class="barra" id="barra" hidden></div><dialog class="folha" id="folha" aria-labelledby="fh-t"></dialog>';

    if (ab === false) toastFechado();
    var lista = $("#lista"), barra = $("#barra"), folha = $("#folha");

    function produtoHtml(p) {
      var q = cart[p.id] || 0, promo = p.promo != null && p.promo < p.preco;
      var ctrl = !p.disponivel ? '<span class="esg-tag">Esgotado</span>' : q ? '<div class="qtd"><button type="button" data-d="-1" data-id="' + p.id + '" aria-label="Tirar um ' + esc(p.nome) + '">' + ico("minus") + '</button><b aria-live="polite">' + q + '</b><button type="button" data-d="1" data-id="' + p.id + '" aria-label="Mais um ' + esc(p.nome) + '">' + ico("plus") + "</button></div>"
        : '<button type="button" class="add" data-d="1" data-id="' + p.id + '" aria-label="Adicionar ' + esc(p.nome) + '">' + ico("plus") + "</button>";
      return '<article class="prod' + (p.disponivel ? "" : " esg") + '"><div class="tx"><h3>' + esc(p.nome) + "</h3><p>" + esc(p.desc) + '</p><div class="preco">' +
        (promo ? "<span>" + C.brl(C.cents(p.promo)) + "</span><s>" + C.brl(C.cents(p.preco)) + '</s><span class="tag">OFERTA</span>' : "<span>" + C.brl(C.cents(p.preco)) + "</span>") +
        '</div></div><div class="ft"><img src="' + esc(p.foto) + '" alt="' + esc(p.nome) + '" loading="lazy" width="104" height="104" onerror="this.style.visibility=\'hidden\'">' + ctrl + "</div></article>";
    }
    function desenharLista() {
      var t = termo.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      var casa = function (p) { return !t || (p.nome + " " + p.desc).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").indexOf(t) >= 0; };
      var html = cats.map(function (k) {
        var ps = l.produtos.filter(function (p) { return p.cat === k.id && casa(p); });
        return ps.length ? '<section class="grupo" id="g-' + k.id + '" data-cat="' + k.id + '"><h2>' + esc(k.nome) + "</h2>" + ps.map(produtoHtml).join("") + "</section>" : "";
      }).join("");
      lista.innerHTML = html || '<div class="vazio">' + ico("search") + "<p>Nada encontrado para “" + esc(termo) + "”.</p><button class=\"btn btn-s\" type=\"button\" id=\"limpa\">Limpar busca</button></div>";
      $(".cats").hidden = !!t;
      observar();
    }
    function desenharBarra() {
      var t = C.totais(l, cart, dados.modo);
      barra.hidden = !t.itens;
      barra.innerHTML = t.itens ? '<button class="btn btn-c" type="button" id="abrir"><span><span class="cnt">' + t.itens + "</span> Ver pedido</span><span>" + C.brl(t.sub) + "</span></button>" : "";
    }
    function mudar(id, d) {
      cart = C.alterar(l, cart, id, d); salvar();
      var p = l.produtos.find(function (x) { return x.id === id; }), art = lista.querySelector('[data-id="' + id + '"]');
      if (art) { art = art.closest(".prod"); var foco = document.activeElement && document.activeElement.dataset.d; art.outerHTML = produtoHtml(p); var novo = lista.querySelector('[data-id="' + id + '"][data-d="' + (cart[id] ? foco || "1" : "1") + '"]'); if (novo) novo.focus(); }
      desenharBarra();
      if (folha.open) desenharFolha();
    }

    lista.addEventListener("click", function (e) {
      var b = e.target.closest("[data-d]"); if (b) mudar(b.dataset.id, +b.dataset.d);
      if (e.target.id === "limpa") { termo = ""; $("#q").value = ""; desenharLista(); }
    });
    $("#q").addEventListener("input", function (e) { termo = e.target.value; desenharLista(); });
    $(".cats").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var g = $("#g-" + b.dataset.cat); if (g) g.scrollIntoView({ behavior: "smooth", block: "start" }); });
    barra.addEventListener("click", function (e) { if (e.target.closest("#abrir")) abrirFolha(); });

    var obs;
    function observar() {
      if (obs) obs.disconnect(); if (!("IntersectionObserver" in window)) return;
      obs = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return;
          document.querySelectorAll(".cats button").forEach(function (b) { var on = b.dataset.cat === en.target.dataset.cat; b.setAttribute("aria-current", on); if (on) b.scrollIntoView({ inline: "center", block: "nearest" }); });
        });
      }, { rootMargin: "-70px 0px -70% 0px" });
      document.querySelectorAll(".grupo").forEach(function (g) { obs.observe(g); });
    }

    /* folha do pedido: etapa "carrinho" e etapa "revisao" */
    var etapa = "carrinho", erros = {}, tentou = false;
    function abrirFolha() { etapa = "carrinho"; erros = {}; tentou = false; desenharFolha(); if (folha.showModal) folha.showModal(); else folha.setAttribute("open", ""); setTimeout(function () { var b = folha.querySelector(".fh button"); if (b) b.focus(); }, 30); }
    function fecharFolha() { if (folha.close) folha.close(); else folha.removeAttribute("open"); var a = $("#abrir"); if (a) a.focus(); }
    folha.addEventListener("cancel", function (e) { e.preventDefault(); if (etapa === "revisao") { etapa = "carrinho"; desenharFolha(); } else fecharFolha(); });
    folha.addEventListener("click", function (e) { if (e.target === folha) fecharFolha(); });

    function campo(nome, rot, attrs, opcional) {
      var v = dados[nome] || "", er = tentou && erros[nome];
      return '<label class="f' + (er ? " erro" : "") + '">' + rot + (opcional ? ' <span class="opt">(opcional)</span>' : "") + '<input name="' + nome + '" value="' + esc(v) + '" ' + (attrs || "") + (er ? ' aria-invalid="true" aria-describedby="e-' + nome + '"' : "") + ">" + (er ? '<span class="msg-erro" id="e-' + nome + '">' + esc(er) + "</span>" : "") + "</label>";
    }
    function selectHtml(nome, rot, opcoes, vazio) {
      var er = tentou && erros[nome];
      return '<label class="f' + (er ? " erro" : "") + '">' + rot + '<select name="' + nome + '"' + (er ? ' aria-invalid="true"' : "") + '><option value="">' + vazio + "</option>" + opcoes.map(function (o) { return "<option" + (dados[nome] === o ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>" + (er ? '<span class="msg-erro">' + esc(er) + "</span>" : "") + "</label>";
    }
    function desenharFolha() {
      var t = C.totais(l, cart, dados.modo);
      erros = C.validar(l, cart, dados);
      if (etapa === "revisao") return desenharRevisao(t);
      var h = '<div class="fh"><h2 id="fh-t">Seu pedido</h2><button class="btn btn-g btn-s" type="button" data-acao="fechar" aria-label="Fechar">' + ico("x") + '</button></div><div class="fc">';
      if (!t.itens) {
        h += '<div class="vazio">' + ico("bag") + "<p><b>Seu pedido está vazio.</b><br>Toque no + de um item do cardápio para adicionar.</p><button class=\"btn\" type=\"button\" data-acao=\"fechar\">Ver cardápio</button></div></div>";
        folha.innerHTML = h; return;
      }
      h += t.linhas.map(function (x) {
        return '<div class="item"><img src="' + esc(x.p.foto) + '" alt=""><div class="tx"><b>' + esc(x.p.nome) + "</b><small>" + C.brl(x.unit) + " cada · " + C.brl(x.total) + '</small></div><div class="step"><button type="button" data-d="-1" data-id="' + x.p.id + '" aria-label="Tirar um ' + esc(x.p.nome) + '">' + ico(x.q === 1 ? "trash" : "minus") + "</button><b>" + x.q + '</b><button type="button" data-d="1" data-id="' + x.p.id + '" aria-label="Mais um ' + esc(x.p.nome) + '">' + ico("plus") + "</button></div></div>";
      }).join("");
      h += '<div class="campos">';
      if (l.tipo === "bar") {
        h += mesaValida ? '<div class="chip mesa" style="justify-self:start">Pedido para a mesa ' + esc(mesaValida) + "</div>" : selectHtml("mesa", "Sua mesa", l.mesas, "Escolha a mesa");
        h += campo("nome", "Seu nome", 'autocomplete="given-name" maxlength="40"', true);
      } else {
        var modos = [l.entrega && "entrega", l.retirada && "retirada"].filter(Boolean);
        if (modos.length > 1) h += '<div class="seg" role="group" aria-label="Como receber">' + modos.map(function (m) { return '<button type="button" data-modo="' + m + '" aria-pressed="' + (dados.modo === m) + '">' + (m === "entrega" ? "Entrega" : "Retirada na loja") + "</button>"; }).join("") + "</div>";
        h += campo("nome", "Seu nome", 'autocomplete="name" maxlength="50"');
        if (dados.modo === "entrega") {
          h += campo("telefone", "Telefone com DDD", 'type="tel" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="(11) 98888-7777"');
          h += '<div class="dupla">' + campo("endereco", "Rua", 'autocomplete="address-line1" maxlength="80"') + campo("numero", "Número", 'inputmode="numeric" maxlength="8"') + "</div>";
          h += campo("complemento", "Complemento", 'maxlength="40" placeholder="Apto, bloco, casa"', true) + campo("bairro", "Bairro", 'autocomplete="address-level3" maxlength="50"') + campo("referencia", "Ponto de referência", 'maxlength="60"', true);
        }
        h += selectHtml("pagamento", "Pagamento", l.pagamentos, "Escolha");
      }
      h += '<label class="f">Observações <span class="opt">(opcional)</span><textarea name="obs" maxlength="200" placeholder="' + (l.tipo === "bar" ? "Ex.: fritas sem sal, chopp sem colarinho" : "Ex.: troco para R$ 100, interfone quebrado") + '">' + esc(dados.obs || "") + "</textarea></label></div>";
      h += '<div class="tot"><div><span>Subtotal</span><span>' + C.brl(t.sub) + "</span></div>" + (l.tipo === "adega" && dados.modo === "entrega" ? "<div><span>Entrega</span><span>" + C.brl(t.taxa) + "</span></div>" : "") + '<div class="g"><span>Total</span><span>' + C.brl(t.total) + "</span></div></div>";
      if (tentou && erros.carrinho) h += '<p class="msg-erro" role="alert">' + esc(erros.carrinho) + "</p>";
      h += '<div class="acoes"><button class="btn btn-c w" type="button" data-acao="revisar">Revisar pedido</button><button class="btn btn-g w" type="button" data-acao="fechar">Continuar escolhendo</button></div></div>';
      folha.innerHTML = h;
    }
    function desenharRevisao(t) {
      var texto = C.mensagem(l, cart, dados), link = l.whatsapp ? C.linkWhats(l.whatsapp, texto) : "";
      var h = '<div class="fh"><button class="btn btn-g btn-s" type="button" data-acao="voltar" aria-label="Voltar">' + ico("back") + '</button><h2 id="fh-t">Confira antes de enviar</h2></div><div class="fc">' + previaWa(l, texto);
      if (link) {
        h += '<p class="nota">Ao tocar em enviar, o WhatsApp abre com esta mensagem pronta. O pedido só chega em ' + esc(l.nome) + " quando você tocar em enviar lá.</p>" +
          '<div class="acoes"><a class="btn btn-wa w" href="' + esc(link) + '" target="_blank" rel="noopener" data-acao="enviado">' + ico("wa") + 'Enviar pelo WhatsApp</a><button class="btn w" type="button" data-acao="voltar">Editar pedido</button></div>';
      } else {
        h += '<p class="nota">Esta é uma demonstração: ' + esc(l.nome) + " não existe e não tem WhatsApp. Num cardápio de verdade, o botão abre o WhatsApp da loja com esta mensagem pronta.</p>" +
          '<div class="acoes"><button class="btn w" type="button" data-acao="copiar">' + ico("copy") + 'Copiar mensagem</button><button class="btn btn-g w" type="button" data-acao="voltar">Editar pedido</button></div>' +
          '<div class="teste"><h3>Veja chegar no seu WhatsApp</h3><p>Digite o seu número. O WhatsApp abre uma conversa com você mesmo, com o pedido pronto, do jeito que a loja receberia.</p><form class="linha" data-acao="testar" novalidate><label class="sr" for="tnum">Seu WhatsApp com DDD</label><input id="tnum" type="tel" inputmode="tel" placeholder="(11) 98888-7777" maxlength="16" autocomplete="tel"><button class="btn btn-wa" type="submit">Abrir</button></form><p class="msg-erro" id="terr" role="alert"></p></div>' +
          '<div class="cta-box"><b>Gostou? Seu ' + nomeTipo(l) + ' pode ter um igual.</b><p>Com seus produtos, preços e fotos, e os QR Codes prontos para imprimir.</p><a class="btn btn-wa w" target="_blank" rel="noopener" href="' + esc(linkComercial("Oi! Testei a demonstração do cardápio digital e quero um para o meu " + nomeTipo(l) + ".")) + '">' + ico("wa") + "Quero meu cardápio</a></div>";
      }
      folha.innerHTML = h + "</div>";
      folha.dataset.texto = texto;
    }
    folha.addEventListener("input", function (e) {
      var n = e.target.name; if (!n) return; dados[n] = e.target.value; salvar();
      if (tentou) { var antes = !!erros[n]; erros = C.validar(l, cart, dados); if (antes && !erros[n]) { var f = e.target.closest(".f"); if (f) { f.classList.remove("erro"); var m = f.querySelector(".msg-erro"); if (m) m.remove(); e.target.removeAttribute("aria-invalid"); } } }
    });
    folha.addEventListener("change", function (e) { if (e.target.tagName === "SELECT") { dados[e.target.name] = e.target.value; salvar(); if (tentou) desenharFolha(); } });
    folha.addEventListener("submit", function (e) {
      e.preventDefault(); var n = $("#tnum").value, link = C.linkWhats(n, folha.dataset.texto);
      if (!link) { $("#terr").textContent = "Digite o número com DDD, só o celular. Ex.: 11 98888-7777"; return; }
      $("#terr").textContent = ""; window.open(link, "_blank", "noopener");
    });
    folha.addEventListener("click", function (e) {
      var b = e.target.closest("[data-d]"); if (b) return mudar(b.dataset.id, +b.dataset.d);
      var m = e.target.closest("[data-modo]"); if (m) { dados.modo = m.dataset.modo; salvar(); desenharFolha(); desenharBarra(); return; }
      var a = e.target.closest("[data-acao]"); if (!a) return;
      var acao = a.dataset.acao;
      if (acao === "fechar") fecharFolha();
      if (acao === "voltar") { etapa = "carrinho"; desenharFolha(); }
      if (acao === "revisar") {
        tentou = true; erros = C.validar(l, cart, dados);
        if (Object.keys(erros).length) { desenharFolha(); var pri = folha.querySelector("[aria-invalid=true]") || folha.querySelector(".msg-erro"); if (pri) { pri.scrollIntoView({ block: "center" }); if (pri.focus) pri.focus(); } return; }
        etapa = "revisao"; desenharFolha(); folha.scrollTop = 0;
      }
      if (acao === "copiar") {
        var txt = folha.dataset.texto;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast("Mensagem copiada"); }, function () { var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); toast("Mensagem copiada"); });
      }
      if (acao === "enviado") toast("Confirme o envio no WhatsApp");
    });

    desenharLista(); desenharBarra();
  }
  var toastFechado = function () { setTimeout(function () { toast("Fechado agora. Você pode montar o pedido e enviar quando abrir."); }, 600); };

  /* ---------- QR codes ---------- */
  function qrUrl(dado, fmt, tam) { return "https://api.qrserver.com/v1/create-qr-code/?size=" + (tam || 480) + "x" + (tam || 480) + "&margin=10&ecc=M&format=" + fmt + "&data=" + encodeURIComponent(dado); }
  function telaQr(slug) {
    var l = carregar(slug); if (!l) return naoEncontrado();
    document.documentElement.style.setProperty("--cor", l.cor); document.title = "QR Codes · " + l.nome;
    var itens = [{ t: "Cardápio", s: "QR geral", url: urlLoja(slug) }].concat(l.tipo === "bar" ? l.mesas.map(function (m) { return { t: "Mesa " + m, s: "Aponte a câmera e peça por aqui", url: urlLoja(slug, m), m: m }; }) : []);
    root.innerHTML = faixaDemo(l) + '<div class="qr-top noprint"><div><a class="marca" href="./"><i>S</i>Singular Menu</a><h1 style="margin:10px 0 4px;font-size:24px">QR Codes de ' + esc(l.nome) + '</h1><p style="margin:0;color:var(--mu)">' + (l.tipo === "bar" ? "Cada mesa tem o seu: o pedido já chega com o número da mesa." : "Um QR para o balcão, a vitrine ou o Instagram.") + " Teste: aponte a câmera do celular para qualquer um.</p></div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="?loja=' + slug + '">Ver cardápio</a><button class="btn btn-p" type="button" id="imp">' + ico("print") + "Imprimir</button></div></div>" +
      '<div class="qr-grid">' + itens.map(function (it, i) {
        return '<div class="qr"><div class="t">' + esc(it.t) + "</div><small>" + esc(l.nome) + '</small><img src="' + esc(qrUrl(it.url, "png", 360)) + '" alt="QR Code: ' + esc(it.t) + '" width="180" height="180"><small>' + esc(it.s) + '</small><div class="bt"><button class="btn btn-s" type="button" data-i="' + i + '" data-f="png">' + ico("dl") + 'PNG</button><button class="btn btn-s" type="button" data-i="' + i + '" data-f="svg">' + ico("dl") + 'SVG</button></div><div class="lk"><a href="' + esc(it.url) + '">' + esc(it.url.replace(CFG.baseUrl, "…/")) + "</a></div></div>";
      }).join("") + "</div>";
    $("#imp").onclick = function () { window.print(); };
    $(".qr-grid").addEventListener("click", function (e) {
      var b = e.target.closest("[data-f]"); if (!b) return; var it = itens[+b.dataset.i], f = b.dataset.f;
      b.disabled = true;
      fetch(qrUrl(it.url, f, 1000)).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (bl) {
        var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "qr-" + slug + "-" + (it.m ? "mesa-" + it.m : "geral") + "." + f; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }).catch(function () { toast("Não deu para baixar agora. Confira a internet e tente de novo."); }).then(function () { b.disabled = false; });
    });
  }

  /* ---------- painel do dono ---------- */
  function painel(slug) {
    if (!SM_LOJAS[slug]) return naoEncontrado();
    var l = carregar(slug), aba = "inicio", editando = null;
    document.documentElement.style.setProperty("--cor", l.cor); document.title = "Painel · " + l.nome;
    var gravar = function (msg) { if (store.set("sm_edit_" + slug, l)) toast(msg || "Salvo neste navegador"); else toast("Não foi possível salvar: armazenamento cheio. Use fotos menores."); desenhar(); };
    var novoId = function (p) { return p + Date.now().toString(36); };
    function desenhar() {
      var disp = l.produtos.filter(function (p) { return p.disponivel; }).length;
      var h = faixaDemo(l) + '<div class="pn"><div class="qr-top" style="padding:18px 0"><div><a class="marca" href="./"><i>S</i>Singular Menu</a><h1 style="margin:10px 0 0;font-size:24px">Painel · ' + esc(l.nome) + '</h1></div><a class="btn" href="?loja=' + slug + '" target="_blank" rel="noopener">' + ico("ext") + "Ver meu cardápio</a></div>" +
        '<div class="aviso">Painel de demonstração: as alterações ficam salvas só neste navegador e aparecem no cardápio só aqui. Na versão para clientes, o painel salva num servidor.</div>' +
        '<div class="pn-tabs" role="tablist">' + [["inicio", "Início"], ["produtos", "Produtos"], ["categorias", "Categorias"], ["config", "Configurações"]].map(function (t) { return '<button role="tab" type="button" data-aba="' + t[0] + '" aria-selected="' + (aba === t[0]) + '">' + t[1] + "</button>"; }).join("") + "</div>";
      if (aba === "inicio") {
        h += '<div class="cards"><div class="kpi"><b>' + l.produtos.length + '</b><small>produtos cadastrados</small></div><div class="kpi"><b>' + disp + '</b><small>disponíveis agora</small></div><div class="kpi"><b>' + l.categorias.filter(function (k) { return k.ativa; }).length + '</b><small>categorias ativas</small></div><div class="kpi"><b>—</b><small>pedidos registrados</small></div></div>' +
          '<p class="nota">Pedidos: o sistema não registra pedidos. Eles vão direto do cliente para o WhatsApp de vocês, então o histórico fica no WhatsApp.</p>' +
          '<div class="acoes" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))"><button class="btn" type="button" data-aba="produtos">' + ico("edit") + 'Editar produtos</button><a class="btn" href="?qr=' + slug + '">' + ico("qr") + 'QR Codes</a><button class="btn" type="button" data-x="exportar">' + ico("dl") + 'Exportar dados</button><button class="btn btn-g" type="button" data-x="descartar"' + (editada(slug) ? "" : " disabled") + ">Desfazer tudo</button></div>";
      }
      if (aba === "produtos") {
        if (editando) h += formProduto(editando);
        else h += '<div style="margin-bottom:12px"><button class="btn btn-p" type="button" data-x="novo">' + ico("plus") + "Novo produto</button></div>";
        h += '<div class="tab">' + l.produtos.map(function (p) {
          var k = l.categorias.find(function (c) { return c.id === p.cat; });
          return '<div class="tr"><img src="' + esc(p.foto) + '" alt=""><div class="tx"><b>' + esc(p.nome) + "</b><small>" + esc(k ? k.nome : "Sem categoria") + " · " + C.brl(C.cents(C.precoAtual(p))) + (p.promo != null && p.promo < p.preco ? " (oferta)" : "") + '</small></div><label class="tg"><input type="checkbox" data-disp="' + p.id + '"' + (p.disponivel ? " checked" : "") + '> Disponível</label><button class="ib" type="button" data-ed="' + p.id + '" aria-label="Editar ' + esc(p.nome) + '">' + ico("edit") + '</button><button class="ib" type="button" data-del="' + p.id + '" aria-label="Excluir ' + esc(p.nome) + '">' + ico("trash") + "</button></div>";
        }).join("") + "</div>";
      }
      if (aba === "categorias") {
        h += '<form class="form" data-f="cat" style="grid-template-columns:1fr auto;align-items:end"><label class="f">Nova categoria<input name="nome" maxlength="30" required></label><button class="btn btn-p" type="submit">' + ico("plus") + "Criar</button></form>";
        h += '<div class="tab">' + l.categorias.map(function (k, i) {
          var n = l.produtos.filter(function (p) { return p.cat === k.id; }).length;
          return '<div class="tr"><div class="tx"><label class="sr" for="cn' + i + '">Nome da categoria</label><input id="cn' + i + '" data-cn="' + i + '" value="' + esc(k.nome) + '" maxlength="30" style="height:38px;border:1px solid var(--ln);border-radius:9px;padding:0 10px;width:100%;max-width:260px"><small>' + n + ' produto(s)</small></div><label class="tg"><input type="checkbox" data-ca="' + i + '"' + (k.ativa ? " checked" : "") + '> Ativa</label><button class="ib" type="button" data-mv="' + i + '" data-dir="-1" aria-label="Subir"' + (i ? "" : " disabled") + ">" + ico("up") + '</button><button class="ib" type="button" data-mv="' + i + '" data-dir="1" aria-label="Descer"' + (i < l.categorias.length - 1 ? "" : " disabled") + ">" + ico("down") + '</button><button class="ib" type="button" data-cdel="' + i + '" aria-label="Excluir categoria"' + (n ? ' disabled title="Mova ou exclua os produtos antes"' : "") + ">" + ico("trash") + "</button></div>";
        }).join("") + "</div>";
      }
      if (aba === "config") {
        h += '<form class="form" data-f="cfg"><div class="g2"><label class="f">Nome do estabelecimento<input name="nome" value="' + esc(l.nome) + '" required maxlength="40"></label><label class="f">Sigla do logo<input name="sigla" value="' + esc(l.sigla) + '" required maxlength="3"></label>' +
          '<label class="f">WhatsApp que recebe os pedidos <span class="opt">(com DDD)</span><input name="whatsapp" type="tel" value="' + esc(l.whatsapp) + '" placeholder="11 98888-7777"></label><label class="f">Cor da marca<input name="cor" type="color" value="' + esc(l.cor) + '" style="padding:4px"></label>' +
          '<label class="f">Endereço<input name="endereco" value="' + esc(l.endereco) + '" maxlength="80"></label><label class="f">Foto de capa <span class="opt">(link da imagem)</span><input name="capa" type="url" value="' + esc(l.capa) + '"></label>' +
          '<label class="f">Formas de pagamento <span class="opt">(separe por vírgula)</span><input name="pagamentos" value="' + esc(l.pagamentos.join(", ")) + '"></label>' +
          (l.tipo === "bar" ? '<label class="f">Quantidade de mesas<input name="nmesas" type="number" min="1" max="99" value="' + l.mesas.length + '"></label>'
            : '<label class="f">Taxa de entrega (R$)<input name="taxaEntrega" type="number" min="0" step="0.5" value="' + l.taxaEntrega + '"></label><label class="f">Pedido mínimo (R$)<input name="pedidoMinimo" type="number" min="0" step="1" value="' + (l.pedidoMinimo || 0) + '"></label><label class="tg"><input type="checkbox" name="entrega"' + (l.entrega ? " checked" : "") + '> Faz entrega</label><label class="tg"><input type="checkbox" name="retirada"' + (l.retirada ? " checked" : "") + "> Aceita retirada</label>") +
          '</div><p class="msg-erro" id="cfg-err" role="alert"></p><button class="btn btn-p" type="submit">Salvar configurações</button></form>';
      }
      root.innerHTML = h + "</div>";
    }
    function formProduto(p) {
      return '<form class="form" data-f="prod"><b>' + (p.id ? "Editar produto" : "Novo produto") + '</b><div class="g2"><label class="f">Nome<input name="nome" value="' + esc(p.nome) + '" required maxlength="50"></label><label class="f">Categoria<select name="cat">' + l.categorias.map(function (k) { return '<option value="' + k.id + '"' + (k.id === p.cat ? " selected" : "") + ">" + esc(k.nome) + "</option>"; }).join("") + "</select></label>" +
        '<label class="f">Preço (R$)<input name="preco" type="number" min="0.01" step="0.01" value="' + (p.preco || "") + '" required></label><label class="f">Preço promocional <span class="opt">(opcional)</span><input name="promo" type="number" min="0" step="0.01" value="' + (p.promo != null ? p.promo : "") + '"></label></div>' +
        '<label class="f">Descrição curta<input name="desc" value="' + esc(p.desc) + '" maxlength="90"></label><div class="g2"><label class="f">Foto: link da imagem<input name="foto" type="url" value="' + esc(p.foto && p.foto.indexOf("data:") ? p.foto : "") + '" placeholder="https://..."></label><label class="f">ou envie uma foto<input name="arquivo" type="file" accept="image/*" style="padding:10px"></label></div>' +
        '<p class="msg-erro" id="prod-err" role="alert"></p><div style="display:flex;gap:8px"><button class="btn btn-p" type="submit">Salvar produto</button><button class="btn btn-g" type="button" data-x="cancelar">Cancelar</button></div></form>';
    }
    function fotoReduzida(file) {
      return new Promise(function (ok, falha) {
        var img = new Image(), u = URL.createObjectURL(file);
        img.onload = function () { var s = Math.min(1, 480 / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL("image/jpeg", 0.78)); };
        img.onerror = function () { URL.revokeObjectURL(u); falha(); }; img.src = u;
      });
    }
    root.addEventListener("click", function (e) {
      var t = e.target.closest("[data-aba],[data-x],[data-ed],[data-del],[data-mv],[data-cdel]"); if (!t) return;
      if (t.dataset.aba) { aba = t.dataset.aba; editando = null; return desenhar(); }
      var x = t.dataset.x;
      if (x === "novo") { editando = { nome: "", desc: "", preco: "", cat: l.categorias[0] && l.categorias[0].id, foto: "", disponivel: true }; return desenhar(); }
      if (x === "cancelar") { editando = null; return desenhar(); }
      if (x === "exportar") { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(l, null, 2)], { type: "application/json" })); a.download = slug + ".json"; a.click(); return; }
      if (x === "descartar") { localStorage.removeItem("sm_edit_" + slug); l = carregar(slug); toast("Voltou ao cardápio original"); return desenhar(); }
      if (t.dataset.ed) { editando = Object.assign({}, l.produtos.find(function (p) { return p.id === t.dataset.ed; })); desenhar(); return window.scrollTo(0, 0); }
      if (t.dataset.del) {
        var p = l.produtos.find(function (q) { return q.id === t.dataset.del; });
        if (t.dataset.conf !== "1") { t.dataset.conf = "1"; t.style.cssText = "background:var(--err);color:#fff;border-color:var(--err)"; t.setAttribute("aria-label", "Toque de novo para excluir " + p.nome); toast("Toque de novo para excluir “" + p.nome + "”"); return; }
        l.produtos = l.produtos.filter(function (q) { return q.id !== p.id; }); return gravar("Produto excluído");
      }
      if (t.dataset.mv) { var i = +t.dataset.mv, j = i + +t.dataset.dir, cs = l.categorias, tmp = cs[i]; cs[i] = cs[j]; cs[j] = tmp; return gravar("Ordem salva"); }
      if (t.dataset.cdel) { l.categorias.splice(+t.dataset.cdel, 1); return gravar("Categoria excluída"); }
    });
    root.addEventListener("change", function (e) {
      var t = e.target;
      if (t.dataset.disp) { l.produtos.find(function (p) { return p.id === t.dataset.disp; }).disponivel = t.checked; gravar(t.checked ? "Produto disponível" : "Produto marcado como esgotado"); }
      if (t.dataset.ca) { l.categorias[+t.dataset.ca].ativa = t.checked; gravar(); }
      if (t.dataset.cn) { var v = t.value.trim(); if (v) { l.categorias[+t.dataset.cn].nome = v; gravar("Nome salvo"); } else t.value = l.categorias[+t.dataset.cn].nome; }
    });
    root.addEventListener("submit", function (e) {
      e.preventDefault(); var f = e.target, d = Object.fromEntries(new FormData(f));
      if (f.dataset.f === "cat") { var nome = String(d.nome).trim(); if (!nome) return; l.categorias.push({ id: novoId("c"), nome: nome, ativa: true }); return gravar("Categoria criada"); }
      if (f.dataset.f === "prod") {
        var preco = parseFloat(d.preco), promo = d.promo === "" ? null : parseFloat(d.promo), err = $("#prod-err");
        if (!String(d.nome).trim()) return (err.textContent = "Dê um nome ao produto.");
        if (!(preco > 0)) return (err.textContent = "Informe um preço maior que zero.");
        if (promo != null && !(promo >= 0 && promo < preco)) return (err.textContent = "O preço promocional precisa ser menor que o preço normal.");
        var fim = function (foto) {
          var p = Object.assign(editando, { nome: String(d.nome).trim(), desc: String(d.desc).trim(), preco: preco, promo: promo == null ? undefined : promo, cat: d.cat, foto: foto });
          if (!p.id) { p.id = novoId("p"); l.produtos.push(p); } else l.produtos = l.produtos.map(function (q) { return q.id === p.id ? p : q; });
          editando = null; gravar("Produto salvo");
        };
        var arq = f.querySelector("[name=arquivo]").files[0];
        if (arq) return fotoReduzida(arq).then(fim, function () { err.textContent = "Não deu para ler essa imagem. Tente outra."; });
        if (!d.foto && !editando.foto) return (err.textContent = "Adicione uma foto: um link ou um arquivo.");
        return fim(d.foto || editando.foto);
      }
      if (f.dataset.f === "cfg") {
        var wpp = String(d.whatsapp || "").trim();
        if (wpp && !C.numeroWhats(wpp)) return ($("#cfg-err").textContent = "WhatsApp inválido: use DDD + número, ex.: 11 98888-7777.");
        Object.assign(l, { nome: d.nome.trim(), sigla: d.sigla.trim().toUpperCase(), whatsapp: wpp ? C.numeroWhats(wpp) : "", cor: d.cor, endereco: d.endereco.trim(), capa: d.capa.trim() || l.capa,
          pagamentos: String(d.pagamentos).split(",").map(function (s) { return s.trim(); }).filter(Boolean) });
        if (!l.pagamentos.length) l.pagamentos = ["Pix"];
        if (l.tipo === "bar") { var n = Math.max(1, Math.min(99, parseInt(d.nmesas, 10) || 1)); l.mesas = Array.from({ length: n }, function (_, i) { return ("0" + (i + 1)).slice(-2); }); }
        else {
          Object.assign(l, { taxaEntrega: Math.max(0, parseFloat(d.taxaEntrega) || 0), pedidoMinimo: Math.max(0, parseFloat(d.pedidoMinimo) || 0), entrega: !!d.entrega, retirada: !!d.retirada });
          if (!l.entrega && !l.retirada) return ($("#cfg-err").textContent = "Marque entrega, retirada ou as duas.");
        }
        document.documentElement.style.setProperty("--cor", l.cor);
        gravar("Configurações salvas");
      }
    });
    desenhar();
  }

  function naoEncontrado() { document.title = "Cardápio não encontrado"; root.innerHTML = '<div class="vazio" style="padding-top:80px">' + ico("search") + '<h1 style="font-size:22px">Cardápio não encontrado</h1><p>Confira o link ou o QR Code.</p><a class="btn" href="./">Ir para o início</a></div>'; }

  try {
    if (Q.get("loja")) cardapio(Q.get("loja"));
    else if (Q.get("qr")) telaQr(Q.get("qr"));
    else if (Q.get("painel")) painel(Q.get("painel"));
    else inicio();
  } catch (err) {
    console.error(err);
    root.innerHTML = '<div class="vazio" style="padding-top:80px"><h1 style="font-size:22px">Algo deu errado ao abrir o cardápio</h1><p>Recarregue a página. Se continuar, avise o estabelecimento.</p><button class="btn" onclick="location.reload()">Recarregar</button></div>';
  }
})();
