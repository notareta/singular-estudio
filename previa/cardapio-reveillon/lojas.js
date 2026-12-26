/* Singular Menu: dados dos estabelecimentos.
   Cada loja é isolada pelo slug. Para um cliente novo: copie um bloco, troque slug, nome, whatsapp, produtos.
   Fotos: Unsplash (licença Unsplash, uso comercial permitido). */
(function () {
  var U = function (id, w) { return "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + (w || 360) + "&h=" + (w || 360) + "&q=70"; };
  var CAPA = function (id) { return "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=1200&h=520&q=70"; };

  globalThis.SM_CONFIG = {
    produto: "Singular Menu",
    baseUrl: "https://xn--singularestdio-vrb.com/previa/cardapio-reveillon/",
    comercial: { whatsapp: "5511921227482", instagram: "singularestudio.ofc", preco: "R$ 150, pagamento único" }
  };

  globalThis.SM_LOJAS = {
    "boteco-da-praca": {
      slug: "boteco-da-praca", demo: true, tipo: "bar",
      nome: "Boteco da Praça", sigla: "BP", cor: "#B4441C",
      capa: CAPA("photo-1772381617906-507db21eba68"),
      endereco: "Praça Central, 45 · Centro",
      whatsapp: "", // demonstração: sem número. Cliente real: "55DDDNUMERO"
      horarios: [{ dias: [0, 1, 2, 3, 4, 5, 6], abre: "11:00", fecha: "02:00" }],
      mesas: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
      pagamentos: ["Pix", "Cartão", "Dinheiro"],
      categorias: [
        { id: "chopp", nome: "Chopp", ativa: true }, { id: "cervejas", nome: "Cervejas", ativa: true },
        { id: "drinks", nome: "Drinks", ativa: true }, { id: "destilados", nome: "Destilados", ativa: true },
        { id: "sem-alcool", nome: "Refrigerantes e água", ativa: true }, { id: "porcoes", nome: "Porções", ativa: true },
        { id: "petiscos", nome: "Petiscos", ativa: true }, { id: "combos", nome: "Combos", ativa: true }
      ],
      produtos: [
        { id: "b1", cat: "chopp", nome: "Chopp pilsen 500 ml", desc: "Tirado na hora, colarinho cremoso.", preco: 13.9, foto: U("photo-1608270586620-248524c67de9"), disponivel: true },
        { id: "b2", cat: "chopp", nome: "Chopp escuro 500 ml", desc: "Notas de caramelo e malte torrado.", preco: 16.9, foto: U("photo-1597248287487-aeb443f64ddf"), disponivel: true },
        { id: "b3", cat: "cervejas", nome: "Cerveja 600 ml", desc: "Garrafa trincando de gelada.", preco: 15.9, foto: U("photo-1546339166-72eaf6a67c3c"), disponivel: true },
        { id: "b4", cat: "cervejas", nome: "Balde com 5 long necks", desc: "No gelo, para a mesa toda.", preco: 59.9, promo: 49.9, foto: U("photo-1671118720259-026c46d4a67c"), disponivel: true },
        { id: "b5", cat: "drinks", nome: "Caipirinha de limão", desc: "Cachaça, limão taiti e açúcar.", preco: 22, foto: U("photo-1613478223460-f448a4de829d"), disponivel: true },
        { id: "b6", cat: "drinks", nome: "Gin tônica", desc: "Gin, tônica, limão siciliano e alecrim.", preco: 29, foto: U("photo-1617524454933-ab8853813111"), disponivel: true },
        { id: "b7", cat: "destilados", nome: "Dose de whisky 12 anos", desc: "50 ml, com gelo ou sem.", preco: 26, foto: U("photo-1649640547107-6bf197e3a30f"), disponivel: true },
        { id: "b8", cat: "sem-alcool", nome: "Refrigerante lata", desc: "350 ml, vários sabores.", preco: 7, foto: U("photo-1696739696220-8d2e27465662"), disponivel: true },
        { id: "b9", cat: "sem-alcool", nome: "Água mineral 500 ml", desc: "Com ou sem gás.", preco: 5, foto: U("photo-1550505095-81378a674395"), disponivel: true },
        { id: "b10", cat: "porcoes", nome: "Batata frita", desc: "Porção para 2, sequinha e crocante.", preco: 32, foto: U("photo-1630384060421-cb20d0e0649d"), disponivel: true },
        { id: "b11", cat: "porcoes", nome: "Frango a passarinho", desc: "Com alho dourado. Serve 3.", preco: 46, foto: U("photo-1608039755401-742074f0548d"), disponivel: true },
        { id: "b12", cat: "porcoes", nome: "Lula à dorê", desc: "Anéis empanados com molho tártaro.", preco: 58, foto: U("photo-1763467940825-d067fb3baf22"), disponivel: false },
        { id: "b13", cat: "petiscos", nome: "Espetinho misto", desc: "Carne, frango e linguiça, com farofa.", preco: 14, foto: U("photo-1603360946369-dc9bb6258143"), disponivel: true },
        { id: "b14", cat: "petiscos", nome: "Bolinhos da casa (8 un.)", desc: "Mandioca com carne seca e croquete.", preco: 34, foto: U("photo-1742811893136-d264bf364a00"), disponivel: true },
        { id: "b15", cat: "petiscos", nome: "X-burger da praça", desc: "Blend 160 g, queijo, alface e tomate.", preco: 31, foto: U("photo-1568901346375-23c9450c58cd"), disponivel: true },
        { id: "b16", cat: "combos", nome: "Combo da virada", desc: "Balde com 5 long necks e batata frita.", preco: 91.9, promo: 79.9, foto: U("photo-1671118720343-6f01fad87181"), disponivel: true }
      ]
    },

    "adega-ponto-gelado": {
      slug: "adega-ponto-gelado", demo: true, tipo: "adega",
      nome: "Adega Ponto Gelado", sigla: "PG", cor: "#0F6B4A",
      capa: CAPA("photo-1777730039390-63716cfb7083"),
      endereco: "Av. das Flores, 820 · Jardim Primavera",
      whatsapp: "",
      horarios: [{ dias: [0, 1, 2, 3, 4, 5, 6], abre: "10:00", fecha: "02:00" }],
      taxaEntrega: 5, pedidoMinimo: 30,
      entrega: true, retirada: true,
      pagamentos: ["Pix", "Cartão na entrega", "Dinheiro"],
      categorias: [
        { id: "cervejas", nome: "Cervejas", ativa: true }, { id: "destilados", nome: "Destilados", ativa: true },
        { id: "vinhos", nome: "Vinhos e espumantes", ativa: true }, { id: "energeticos", nome: "Energéticos", ativa: true },
        { id: "refri", nome: "Refrigerantes", ativa: true }, { id: "agua", nome: "Água", ativa: true },
        { id: "combos", nome: "Combos", ativa: true }, { id: "gelo", nome: "Gelo", ativa: true },
        { id: "conveniencia", nome: "Conveniência", ativa: true }
      ],
      produtos: [
        { id: "a1", cat: "cervejas", nome: "Cerveja lata 350 ml (12 un.)", desc: "Fardo gelado, pronto para a festa.", preco: 54.9, promo: 47.9, foto: U("photo-1522997169209-1629f3f89fdf"), disponivel: true },
        { id: "a2", cat: "cervejas", nome: "Cerveja 600 ml", desc: "Garrafa gelada.", preco: 12, foto: U("photo-1546339166-72eaf6a67c3c"), disponivel: true },
        { id: "a3", cat: "cervejas", nome: "Long neck (6 un.)", desc: "Pilsen premium, gelada.", preco: 42, foto: U("photo-1671118720259-026c46d4a67c"), disponivel: true },
        { id: "a4", cat: "destilados", nome: "Vodka 1 L", desc: "Destilada 3 vezes.", preco: 49.9, foto: U("photo-1591704951890-0862b2e98acb"), disponivel: true },
        { id: "a5", cat: "destilados", nome: "Whisky 8 anos 1 L", desc: "Blended, ideal com gelo.", preco: 89, foto: U("photo-1583873463426-776e17c904cf"), disponivel: true },
        { id: "a6", cat: "destilados", nome: "Gin 750 ml", desc: "Seco, com zimbro e cítricos.", preco: 79.9, foto: U("photo-1675370734208-120b43d3c7ac"), disponivel: true },
        { id: "a7", cat: "vinhos", nome: "Vinho tinto 750 ml", desc: "Cabernet sauvignon chileno.", preco: 44.9, foto: U("photo-1767217667320-4083b807a57e"), disponivel: true },
        { id: "a8", cat: "vinhos", nome: "Espumante brut 750 ml", desc: "Para o brinde da meia-noite.", preco: 39.9, foto: U("photo-1609516142756-7ecef85e76a7"), disponivel: true },
        { id: "a9", cat: "energeticos", nome: "Energético 473 ml", desc: "Lata grande, tradicional.", preco: 12, foto: U("photo-1780539091772-55654671f433"), disponivel: true },
        { id: "a10", cat: "refri", nome: "Refrigerante 2 L", desc: "Cola, guaraná ou laranja.", preco: 11, foto: U("photo-1761281137117-42da05306117"), disponivel: true },
        { id: "a11", cat: "agua", nome: "Água mineral 1,5 L", desc: "Sem gás.", preco: 5, foto: U("photo-1616118132534-381148898bb4"), disponivel: true },
        { id: "a12", cat: "combos", nome: "Combo réveillon", desc: "Vodka 1 L, 4 energéticos e gelo 5 kg.", preco: 115.9, promo: 99.9, foto: U("photo-1635867798785-700156f4298e"), disponivel: true },
        { id: "a13", cat: "gelo", nome: "Gelo em cubos 5 kg", desc: "Filtrado, em saco.", preco: 14, foto: U("photo-1758001969632-c67b15c89f1f"), disponivel: true },
        { id: "a14", cat: "gelo", nome: "Gelo de coco 1 kg", desc: "Para drinks.", preco: 18, foto: U("photo-1590430752967-d0e116909be1"), disponivel: false },
        { id: "a15", cat: "conveniencia", nome: "Batata chips 120 g", desc: "Sabor original.", preco: 9.9, foto: U("photo-1579384264577-79580c9d3a36"), disponivel: true }
      ]
    }
  };
})();
