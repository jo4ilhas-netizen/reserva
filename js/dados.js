/* =====================================================================
   DADOS DOS EMPREENDIMENTOS
   Fonte: "Tabela Disponibilidade ... - Dez26.pdf" (Drive).
   Aqui fica SÓ o que pode ser público: unidade, tipologia, área, vagas e status.
   Valores e condições NÃO entram aqui (ficam na área do corretor).
   Status: "disponivel" | "decorado" | "vendido" | "reservado"
   Próximo passo: trocar este arquivo pela leitura automática da planilha pública.
   ===================================================================== */
window.EMPREENDIMENTOS = {
  mariscal: {
    nome: "Reserva Mariscal",
    status: "Pronto para morar",
    endereco: "Rua Andaluzita, 439 · Mariscal, Bombinhas · SC",
    mapa: "Rua Andaluzita, 439, Mariscal, Bombinhas - SC",
    numeros: [["150", "m", "até a areia"], ["14", "", "unidades, apenas"], ["3", "", "apartamentos decorados"], ["2023", "", "entregue"]],
    fatos: [
      ["Obra", "2021 a 2023 · entregue"],
      ["Unidades", "14 · Garden, Tipo e Duplex"],
      ["Suítes", "2 ou 3"],
      ["Área privativa", "75 a 151 m²"],
      ["Praia", "150 m · 2 min a pé"],
      ["Matrículas", "individualizadas"]
    ],
    diferenciais: ["Piscina, 2 salões de festas e espaço kids", "Elevador inteligente integrado à Alexa", "Vagas com ponto para carro elétrico", "Box de praia espaçoso", "Persiana integrada", "Piso vinílico nas áreas íntimas"],
    hero: "img/mariscal-fachada.jpg",
    galeria: [
      ["img/mariscal-lazer/fachada.jpg", "Fachada do Reserva Mariscal, na Rua Andaluzita"],
      ["img/mariscal-lazer/piscina.jpg", "Piscina com deck de madeira e espreguiçadeiras"],
      ["img/mariscal-lazer/deck-gourmet.jpg", "Deck da piscina ligado ao espaço gourmet"],
      ["img/mariscal-lazer/gourmet.jpg", "Espaço gourmet com cozinha completa e churrasqueira"],
      ["img/mariscal-lazer/gourmet-piscina.jpg", "Espaço gourmet com a piscina ao fundo"],
      ["img/mariscal-lazer/gourmet-ilha.jpg", "Ilha do espaço gourmet, aberta para o deck"],
      ["img/mariscal-lazer/gourmet-cozinha.jpg", "Cozinha do espaço gourmet"],
      ["img/mariscal-lazer/salao-jogos.jpg", "Salão de festas com mesa de sinuca e churrasqueira"],
      ["img/mariscal-lazer/hall.jpg", "Hall de entrada"],
      ["img/mariscal-lazer/piscina-deck.jpg", "Piscina e sofá externo"],
      ["img/cob302-living.jpg", "Cobertura 302 decorada · living"],
      ["img/cob302-cozinha.jpg", "Cobertura 302 decorada · cozinha e estar"],
      ["img/mariscal-praia-2min.jpg", "Da porta até a areia em 2 minutos"],
      ["img/cob302-porta.jpg", "Hall dos apartamentos"],
      ["img/mariscal-calcadao.jpg", "A orla, com calçadão, ciclovia e restinga"],
      ["img/mariscal-aerea.jpg", "Praia de Mariscal vista do alto"],
      ["img/mariscal-orla.jpg", "Verão no Mariscal"]
    ],
    andares: { 1: "Garden", 2: "Tipo", 3: "Duplex" },
    unidades: [
      { un: "101", andar: 1, tipo: "Garden", suites: 3, priv: 140.00, total: 203.61, vagas: null, status: "vendido" },
      { un: "102", andar: 1, tipo: "Garden", suites: 3, priv: 151.00, total: 216.97, vagas: null, status: "disponivel" },
      { un: "201", andar: 2, tipo: "Tipo", suites: 2, priv: 82.05, total: 133.23, vagas: null, status: "vendido" },
      { un: "202", andar: 2, tipo: "Tipo", suites: 3, priv: 94.78, total: 148.68, vagas: 2, status: "vendido" },
      { un: "203", andar: 2, tipo: "Tipo", suites: 2, priv: 82.67, total: 133.98, vagas: null, status: "disponivel" },
      { un: "204", andar: 2, tipo: "Tipo", suites: 2, priv: 75.63, total: 125.43, vagas: null, status: "vendido" },
      { un: "205", andar: 2, tipo: "Tipo", suites: 2, priv: 75.63, total: 125.43, vagas: null, status: "vendido" },
      { un: "301", andar: 3, tipo: "Duplex", suites: 3, priv: 142.49, total: 206.12, vagas: 2, status: "vendido" },
      { un: "302", andar: 3, tipo: "Cobertura duplex", suites: 3, priv: 138.69, total: 216.69, vagas: 3, status: "decorado" },
      { un: "303", andar: 3, tipo: "Duplex", suites: 3, priv: 134.14, total: 211.16, vagas: 3, status: "vendido" },
      { un: "304", andar: 3, tipo: "Duplex", suites: 2, priv: 87.62, total: 139.99, vagas: 2, status: "disponivel" },
      { un: "305", andar: 3, tipo: "Duplex", suites: 3, priv: 136.98, total: 199.43, vagas: 2, status: "vendido" },
      { un: "306", andar: 3, tipo: "Duplex", suites: 2, priv: 99.50, total: 154.09, vagas: 2, status: "vendido" },
      { un: "307", andar: 3, tipo: "Duplex", suites: 2, priv: 84.63, total: 136.36, vagas: 2, status: "vendido" }
    ],
    // fotos reais de cada unidade (Drive dos corretores, pasta FOTOS UNIDADES)
    fotos: (()=>{ const f=(un,caps)=>caps.map((c,i)=>[`img/unidades/mariscal-${un}-${String(i+1).padStart(2,"0")}.jpg`,c]);
      return {
        "302": f("302",["Living e jantar integrados","Sala de estar","Living com TV e entrada","Sala de TV","Mesa de jantar e copa","Jantar com a cozinha integrada","Cozinha completa","Cooktop e coifa","Copa e rack de TV","Lavabo decorado","Hall de entrada e lavabo","Corredor e porta da 302"]),
        "304": f("304",["Sacada com churrasqueira e vista para o mar","Living com sacada","Living do piso superior","Piso superior com sacada","Living com sacada envidraçada","Sala","Sala e escada","Mezanino com vista da sacada","Vista do mar a partir da sacada","Churrasqueira de frente para o mar","Sacada com churrasqueira"]),
        "203": f("203",["Living com vista para o morro","Living com vista para o verde","Living com churrasqueira","Churrasqueira no living","Living envidraçado","Sala com janela ampla","Living e área de serviço","Circulação e quartos","Hall de entrada e quartos","Área de serviço"]),
        "102": f("102",["Living integrado ao jardim","Living com pé-direito duplo","Deck com churrasqueira e jardim","Jardim gramado e deck","Living com vista do jardim","Living e escada","Living, deck e lavanderia","Deck e jardim","Escada com corrimão inox","Escada vista de cima"])
      }; })()
  },
  araucaria: {
    nome: "Reserva Araucária",
    status: "Em obras · entrega set/2028",
    endereco: "Avenida Araucária, 192 · Canto Grande, Bombinhas · SC",
    mapa: "Avenida Araucária, 192, Canto Grande, Bombinhas - SC",
    numeros: [["2", "", "mares, um de cada lado"], ["3", "min", "a pé da praia"], ["6", "", "pavimentos, edifício boutique"], ["2028", "", "entrega prevista"]],
    fatos: [
      ["Obra", "ago/2025 a set/2028"],
      ["Projeto", "Cibeli Spolti Arquitetura"],
      ["Edifício", "boutique · 1 torre · 6 pav."],
      ["Tipologias", "Flat 42 m² · 2 suítes · coberturas"],
      ["Praia", "3 min a pé, dos dois lados"],
      ["Incorporação", "R2-46.545 · patrimônio de afetação"]
    ],
    diferenciais: ["Rooftop com piscina climatizada panorâmica", "Prainha infantil e SPA", "Salão gourmet mobiliado pela 4 Elementos", "Churrasqueira a carvão e terraço com vista do pôr do sol", "Mini market 24 h exclusivo dos moradores", "Elevador inteligente integrado à Alexa", "Todas as vagas preparadas para carro elétrico", "Reaproveitamento da água da chuva", "Box de praia e banheiro no hall"],
    hero: "img/araucaria-fachada.jpg",
    galeria: [
      ["img/araucaria-piscina.jpg", "Rooftop com piscina e vista para os dois mares"],
      ["img/araucaria-salao.jpg", "Salão gourmet"],
      ["img/araucaria-fachada.jpg", "Fachada"],
      ["img/peninsula-dia.jpg", "A península, com mar aberto de um lado e a baía do outro"],
      ["img/canto-grande.jpg", "Canto Grande e a baía"],
      ["img/canto-grande-trapiche.jpg", "O trapiche do Canto Grande, no mar de dentro"],
      ["img/canto-grande-morro.jpg", "Barcos, pedras e mata no Canto Grande"],
      ["img/mariscal-praia.jpg", "Praia do Mariscal, a 3 minutos"],
      ["img/peninsula-dois-mares.jpg", "A península entre os dois mares"]
    ],
    andares: { 3: "3º andar", 4: "4º andar", 5: "5º andar", 6: "6º · coberturas e rooftop" },
    unidades: [
      { un: "301", andar: 3, tipo: "2 suítes", suites: 2, priv: 74.10, total: 119.20, vagas: 2, status: "disponivel" },
      { un: "302", andar: 3, tipo: "Flat", suites: 0, priv: 41.33, total: 41.33, vagas: 1, status: "vendido" },
      { un: "303", andar: 3, tipo: "Flat", suites: 0, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "304", andar: 3, tipo: "Flat", suites: 0, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "305", andar: 3, tipo: "Flat", suites: 0, priv: 42.81, total: 42.81, vagas: 1, status: "vendido" },
      { un: "306", andar: 3, tipo: "2 suítes", suites: 2, priv: 89.63, total: 144.90, vagas: 2, status: "disponivel" },
      { un: "307", andar: 3, tipo: "Flat", suites: 0, priv: 42.49, total: 42.49, vagas: 1, status: "vendido" },
      { un: "308", andar: 3, tipo: "Flat", suites: 0, priv: 42.55, total: 68.40, vagas: 1, status: "disponivel" },
      { un: "309", andar: 3, tipo: "Flat", suites: 0, priv: 42.65, total: 68.60, vagas: 1, status: "disponivel" },
      { un: "401", andar: 4, tipo: "2 suítes", suites: 2, priv: 74.10, total: 119.20, vagas: 2, status: "disponivel" },
      { un: "402", andar: 4, tipo: "Flat", suites: 0, priv: 41.33, total: 41.33, vagas: 1, status: "vendido" },
      { un: "403", andar: 4, tipo: "Flat", suites: 0, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "404", andar: 4, tipo: "Flat", suites: 0, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "405", andar: 4, tipo: "Flat", suites: 0, priv: 42.81, total: 68.90, vagas: 1, status: "vendido" },
      { un: "406", andar: 4, tipo: "2 suítes", suites: 2, priv: 89.63, total: 89.63, vagas: 2, status: "vendido" },
      { un: "407", andar: 4, tipo: "Flat", suites: 0, priv: 42.49, total: 42.49, vagas: 1, status: "vendido" },
      { un: "408", andar: 4, tipo: "Flat", suites: 0, priv: 42.55, total: 68.50, vagas: 1, status: "disponivel" },
      { un: "409", andar: 4, tipo: "Flat", suites: 0, priv: 42.65, total: 68.60, vagas: 1, status: "disponivel" },
      { un: "501", andar: 5, tipo: "2 suítes", suites: 2, priv: 74.10, total: 119.20, vagas: 2, status: "disponivel" },
      { un: "502", andar: 5, tipo: "Flat", suites: 0, priv: 41.33, total: 41.33, vagas: 1, status: "vendido" },
      { un: "503", andar: 5, tipo: "Flat", suites: 0, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "504", andar: 5, tipo: "Flat", suites: 0, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "505", andar: 5, tipo: "Flat", suites: 0, priv: 42.81, total: 42.81, vagas: 1, status: "vendido" },
      { un: "506", andar: 5, tipo: "2 suítes", suites: 2, priv: 89.63, total: 89.63, vagas: 2, status: "vendido" },
      { un: "507", andar: 5, tipo: "Flat", suites: 0, priv: 42.49, total: 42.49, vagas: 1, status: "vendido" },
      { un: "508", andar: 5, tipo: "Flat", suites: 0, priv: 42.55, total: 42.55, vagas: 1, status: "vendido" },
      { un: "509", andar: 5, tipo: "Flat", suites: 0, priv: 42.65, total: 42.65, vagas: 1, status: "vendido" },
      { un: "601", andar: 6, tipo: "Cobertura", suites: null, priv: 107.89, total: 158.40, vagas: 2, status: "disponivel" },
      { un: "602", andar: 6, tipo: "Cobertura", suites: null, priv: 51.58, total: 51.58, vagas: 1, status: "vendido" },
      { un: "603", andar: 6, tipo: "Cobertura", suites: null, priv: 79.86, total: 79.90, vagas: 2, status: "disponivel" }
    ],
    // imagens do DWV (perspectivas e plantas). Por tipologia, e por unidade quando a planta é específica.
    fotosTipo: (() => {
      const a = n => "img/araucaria/" + n + ".jpg";
      const comuns = [[a("terraco"), "Terraço do salão de festas no rooftop, perspectiva"], [a("rooftop-planta"), "Planta do rooftop com piscina e salão gourmet"]];
      return {
        "Flat": [[a("flat-living"), "Living do flat, perspectiva ilustrativa"], [a("flat-planta"), "Planta humanizada do flat"], ...comuns],
        "2 suítes": [[a("2s-living"), "Living do apartamento de 2 suítes, perspectiva ilustrativa"], [a("2s-planta-final01"), "Planta humanizada, 2 suítes final 01"], ...comuns],
        "Cobertura": [[a("cob-living"), "Living da cobertura, perspectiva ilustrativa"], ...comuns]
      };
    })(),
    fotos: (() => {
      const a = n => "img/araucaria/" + n + ".jpg";
      const comuns = [[a("terraco"), "Terraço do salão de festas no rooftop, perspectiva"], [a("rooftop-planta"), "Planta do rooftop com piscina e salão gourmet"]];
      const s6 = [[a("2s-living"), "Living do apartamento de 2 suítes, perspectiva ilustrativa"], [a("2s-planta-final06"), "Planta da unidade final 06"], ...comuns];
      const cob = n => [[a("cob-living"), "Living da cobertura, perspectiva ilustrativa"], [a("cob-" + n), "Planta da cobertura " + n], ...comuns];
      return { "306": s6, "406": s6, "506": s6, "601": cob("601"), "602": cob("602"), "603": cob("603") };
    })()
  }
};
window.CONTATO = { comercial: "5547997326550", corretores: {} };

/* =====================================================================
   VÍDEOS (Drive). Para tocar no site, o vídeo precisa estar como
   "Qualquer pessoa com o link: leitor". Melhor ainda: subir no YouTube
   como "não listado" e trocar drive:"..." por youtube:"código".
   ===================================================================== */
window.VIDEOS = {
  home: [
    { t: "Institucional", d: "Quem somos e como construímos", drive: "1KBSSZdyuYS20BcFX-YbChh4KfhFp6Vxm", poster: "img/mariscal-fachada.jpg" },
    { t: "Depoimento de cliente", d: "Quem já mora conta como é", drive: "1Z6iFzOJpEe4DVmcvUFkIO8vqAokQRXEa", poster: "img/cob302-living.jpg" },
    { t: "O condomínio", d: "Um tour pelo Reserva Mariscal com o comercial", drive: "1pHbD1FZrZFjN3WgfqPJFUENhCOWPwlk8", poster: "img/cob302-porta.jpg" },
    { t: "Canto Grande ao pôr do sol", d: "O mar de dentro no fim do dia", drive: "1mk6eB9wwofCF9xutcGIFVWR7KiS1Ik-e", poster: "img/peninsula-dois-mares.jpg" },
    { t: "Mirante do Morro do Macaco", d: "A vista dos dois mares", drive: "1OD8884-YhTEJO6sFmIm2fBo0Tgfqygmy", poster: "img/canto-grande.jpg" }
  ],
  mariscal: [
    { t: "Cobertura 302 decorada", d: "Tour pela cobertura à venda", drive: "1hqq7pbJG9AjwK6x71E5A94f_QJ5f8pGT", poster: "img/cob302-living.jpg" },
    { t: "Garden 102", d: "Unidade disponível", drive: "1PZbiUbIaAF0ARt0bi-tB_E06j4nalsxw", poster: "img/mariscal-fachada.jpg" },
    { t: "Tipo 203", d: "Unidade disponível", drive: "1yoapc9g7XnuePxnmyigBpC9xG6-zedVL", poster: "img/mariscal-fachada.jpg" },
    { t: "Cobertura 304", d: "Unidade disponível", drive: "1pcWJEVKMTuVNt-IpuUKqb7QmOP_yvUoy", poster: "img/mariscal-fachada.jpg" },
    { t: "Praia do Mariscal de drone", d: "150 m da porta até a areia", drive: "16KM3EDgscSR57UkKkCvX-vt9qS71emK5", poster: "img/mariscal-praia-2min.jpg" },
    { t: "Depoimento de cliente", d: "Quem já mora conta como é", drive: "1Z6iFzOJpEe4DVmcvUFkIO8vqAokQRXEa", poster: "img/cob302-cozinha.jpg" }
  ],
  araucaria: [
    { t: "Comentado pelo construtor", d: "O projeto explicado por quem constrói", drive: "15rGJlGOldrWcRQHTy2GPOD8Nl_1JrxVr", poster: "img/araucaria-piscina.jpg" },
    { t: "Plantas comentadas", d: "Flat, 2 suítes e coberturas", drive: "1KLJcP-lHmnHBBzb2F7qh76HiHYsG4alP", poster: "img/araucaria-salao.jpg" },
    { t: "Localização", d: "Entre dois mares", drive: "1aayxbgXp9HInp8da40K0PtEHQtCN47bq", poster: "img/canto-grande.jpg" },
    { t: "Canto Grande ao pôr do sol", d: "A vista do terraço", drive: "1mk6eB9wwofCF9xutcGIFVWR7KiS1Ik-e", poster: "img/peninsula-dois-mares.jpg" }
  ],
  obra: [
    { t: "Início da obra · jul/2025", d: "Concreto da hélice", drive: "1nmwC8w5_5GTObkZEdWkc4Rcs68g1DEV-", poster: "img/video/obra-helice.jpg" },
    { t: "Baldrame · out/2025", d: "Concretagem do baldrame", drive: "1yFmhFtJ4NFglPAU0rVl3DRKahfHryKTQ", poster: "img/video/obra-baldrame.jpg" },
    { t: "Laje da garagem · dez/2025", d: "Concretagem", drive: "18-w2DJps1wdvhemQM9K0ONBfUbc1DAy9", poster: "img/video/obra-garagem.jpg" },
    { t: "Rampa e pilares · fev/2026", d: "Concretagem", drive: "18MM9QwaOE5krYv4mRjM07FuPhTU5As8i", poster: "img/video/obra-rampa.jpg" },
    { t: "Laje tipo 01 · abr/2026", d: "Concretagem", drive: "1zVxh2MzBe1KO5ImwTmJxjylaOqHYB_n3", poster: "img/video/obra-tipo01.jpg" },
    { t: "Laje tipo 02", d: "Concretagem", drive: "1H2_i5JKIq918Ny7oPxwDIkhwg6VM7lHo", poster: "img/video/obra-tipo02.jpg" },
    { t: "Laje tipo 03", d: "Concretagem", file: "video/laje-tipo-03.mp4", poster: "img/video/laje-tipo-03.jpg", vertical: true },
    { t: "Laje do rooftop e piscina", d: "Concretagem", file: "video/laje-rooftop.mp4", poster: "img/video/laje-rooftop.jpg", vertical: true },
    { t: "Cobertura · out/2026", d: "Última concretagem, vista de drone", drive: "1kAOxsPCSKsTQxYwGq7tLns2I4Jft-oKZ", poster: "img/video/obra-cobertura.jpg" }
  ]
};
