/* =====================================================================
   DADOS DOS EMPREENDIMENTOS
   Fonte: tabela interna de disponibilidade (jan/2027).
   Aqui fica SÓ o que pode ser público: unidade, tipologia, área, vagas e status.
   Valores e condições NÃO entram aqui (ficam na área do corretor).
   Status: "disponivel" | "decorado" | "vendido" | "reservado"
   Próximo passo: trocar este arquivo pela leitura automática da planilha pública.
   ===================================================================== */
/* Reserva Araucária: o lazer do prédio, no fim da galeria de todas as unidades (fotosTipo e fotos, mais abaixo) */
const RM_ARA_LAZER = [
  ["img/araucaria-piscina.jpg", "Piscina climatizada no rooftop, perspectiva ilustrativa"],
  ["img/araucaria/terraco.jpg", "Salão gourmet ao pôr do sol, perspectiva ilustrativa"],
  ["img/araucaria-salao.jpg", "Salão gourmet e terraço do rooftop, perspectiva ilustrativa"],
  ["img/araucaria/rooftop-planta.jpg", "Planta do rooftop com piscina e salão gourmet"],
  ["img/araucaria/aerea-predio.jpg", "Vista aérea com o prédio, fotomontagem ilustrativa"],
  ["img/araucaria/fachada-noturna.jpg", "Fachada à noite, perspectiva ilustrativa"],
  ["img/araucaria/fachada-frontal.jpg", "Fachada de dia, perspectiva ilustrativa"]
];
/* Unidades do Araucária que abrem por dentro. NÃO editar aqui: quem manda é DENTRO_LIGADAS, em js/maquete-dentro-dados.js;
   ferramentas/gerar-unidades.ps1 copia a lista para cá. Ligada, a unidade sem mobília ganha as fotos dela na galeria. */
const RM_ARA_DENTRO = ["302", "306", "301", "401", "501", "308", "309", "408", "409", "601", "603"];
window.EMPREENDIMENTOS = {
  mariscal: {
    nome: "Reserva Mariscal",
    status: "Pronto para morar",
    endereco: "Rua Andaluzita, 439 · Mariscal, Bombinhas · SC",
    mapa: "Rua Andaluzita, 439, Mariscal, Bombinhas - SC",
    numeros: [["150", "m", "até a areia"], ["14", "", "unidades no prédio"], ["3", "", "apartamentos decorados"], ["2023", "", "entregue"]],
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
      ["img/mariscal-cond/01-localizacao.jpg", "Rua Andaluzita", "A 150 metros da Praia de Mariscal"],
      ["img/mariscal-cond/02-fachada.jpg", "Fachada", "Tijolo aparente, vidro e jardim vertical"],
      ["img/mariscal-cond/03-porta.jpg", "Porta de entrada", "Madeira e pedra na chegada"],
      ["img/mariscal-cond/04-hall.jpg", "Hall de entrada", "A chegada ao Reserva Mariscal"],
      ["img/mariscal-cond/05-hall-estar.jpg", "Hall", "Um estar para receber quem chega"],
      ["img/mariscal-cond/06-gourmet.jpg", "Espaço gourmet", "Aberto para o deck, no térreo"],
      ["img/mariscal-cond/07-gourmet-cozinha.jpg", "Espaço gourmet", "Cozinha equipada com churrasqueira"],
      ["img/mariscal-cond/08-deck.jpg", "Deck", "Do espaço gourmet até a piscina"],
      ["img/mariscal-cond/09-piscina.jpg", "Piscina", "Deck de madeira e parede de pedra"],
      ["img/mariscal-cond/10-festas.jpg", "Salão de jogos", "Mesa de sinuca e cozinha integrada"],
      ["img/mariscal-cond/11-festas-mesa.jpg", "Salão de jogos", "Mesa de jantar com a cozinha ao fundo"],
      ["img/mariscal-cond/12-kids.jpg", "Espaço kids", "Um canto só das crianças"],
      ["img/mariscal-cond/13-predio-mar.jpg", "Reserva Mariscal", "O prédio com o mar ao fundo"]
    ],
    andares: { 1: "Garden", 2: "Tipo", 3: "Duplex" },
    // unidades com página própria (o painel do espelho mostra o link)
    paginas: { "302": "cobertura-302-reserva-mariscal.html", "304": "cobertura-304-reserva-mariscal.html", "203": "apartamento-203-reserva-mariscal.html", "102": "garden-102-reserva-mariscal.html" },
    unidades: [
      { un: "101", andar: 1, tipo: "Garden", suites: 3, priv: 140.00, total: 203.61, vagas: null, status: "vendido" },
      { un: "102", andar: 1, tipo: "Garden", suites: 3, priv: 151.00, total: 216.97, vagas: null, status: "disponivel" },
      { un: "201", andar: 2, tipo: "Tipo", suites: 2, priv: 82.05, total: 133.23, vagas: null, status: "vendido" },
      { un: "202", andar: 2, tipo: "Tipo", suites: 3, priv: 94.78, total: 148.68, vagas: 2, status: "vendido" },
      { un: "203", andar: 2, tipo: "Tipo", suites: 2, priv: 82.67, total: 133.98, vagas: 2, box: 1, status: "disponivel" },
      { un: "204", andar: 2, tipo: "Tipo", suites: 2, priv: 75.63, total: 125.43, vagas: null, status: "vendido" },
      { un: "205", andar: 2, tipo: "Tipo", suites: 2, priv: 75.63, total: 125.43, vagas: null, status: "vendido" },
      { un: "301", andar: 3, tipo: "Duplex", suites: 3, priv: 142.49, total: 206.12, vagas: 2, status: "vendido" },
      { un: "302", andar: 3, tipo: "Cobertura duplex", suites: 3, priv: 138.69, total: 216.69, vagas: 3, status: "decorado" },
      { un: "303", andar: 3, tipo: "Duplex", suites: 3, priv: 134.14, total: 211.16, vagas: 3, status: "vendido" },
      { un: "304", andar: 3, tipo: "Cobertura duplex", suites: 2, priv: 87.62, total: 139.99, vagas: 2, status: "disponivel" },
      { un: "305", andar: 3, tipo: "Duplex", suites: 3, priv: 136.98, total: 199.43, vagas: 2, status: "vendido" },
      { un: "306", andar: 3, tipo: "Duplex", suites: 2, priv: 99.50, total: 154.09, vagas: 2, status: "vendido" },
      { un: "307", andar: 3, tipo: "Duplex", suites: 2, priv: 84.63, total: 136.36, vagas: 2, status: "vendido" }
    ],
    // fotos reais de cada unidade (Drive dos corretores, pasta FOTOS UNIDADES)
    fotos: (()=>{ const f=(un,caps,v)=>caps.map((c,i)=>[`img/unidades/mariscal-${un}-${String(i+1).padStart(2,"0")}.jpg${v?"?v="+v:""}`,c]);
      return {
        "302": f("302",["Hall do andar e porta da 302","Entrada e lavabo","Lavabo decorado","Sala de estar","Sala de TV","Living com TV e entrada","Cozinha e living integrados","Cozinha completa","Cooktop e coifa","Mesa de jantar","Jantar e living","Mesa de jantar e copa","Jantar com a cozinha integrada","Jantar e cozinha","Living e jantar integrados","Living com cortinas de linho","Escada para o piso superior","Circulação e suíte","Escritório junto à escada","Escrivaninha e escada","Suíte vista da entrada","Penteadeira e banheiro da suíte","Banheiro da suíte","Banheiro da suíte","Suíte com cabeceira de palhinha","Suíte e armário","Suíte","Suíte com armário aberto","Suíte e armário","Suíte com vista para o morro","Suíte com janela para o verde","Circulação dos quartos","Quarto com duas camas","Quarto com duas camas","Quarto de solteiro","Quarto com duas camas e armário","Quarto e armário","Banheiro","Banheiro","Banheiro com bancada","Banheiro","Corredor","Quarto e banheiro","Suíte","Suíte com armário","Suíte com armário","Suíte","Suíte","Quarto com vista para o morro","Corredor","Corredor e escada","Living com sacada","Terraço com mesa e living","Terraço com vista para o morro","Terraço com mesa","Terraço e vista","Churrasqueira e cozinha do terraço","Vista do terraço","Terraço com jardim","Terraço coberto","Piscina do terraço","Cooktop do terraço","Pia do terraço","Pia e aquecedor do terraço"]),
        "304": f("304",["Living com sacada envidraçada","Living integrado à sacada","Living e sacada","Sala com sacada","Living com churrasqueira na sacada","Cozinha com janela","Living e sacada envidraçada","Sacada com churrasqueira e vista para o mar","Churrasqueira de frente para o mar","Vista do mar a partir da sacada","Sacada envidraçada com churrasqueira","Living e escada","Hall de entrada","Lavabo","Lavabo e escada","Escada para o piso superior","Escada","Escada e quartos","Quarto","Quarto","Quarto e circulação","Suíte com banheiro","Banheiro","Banheiro da suíte","Quarto","Quarto","Quarto","Circulação dos quartos"]),
        "203": f("203",["Porta de entrada da 203","Hall e acesso aos quartos","Living com vista para o morro","Living com janela ampla","Living com churrasqueira e vista","Churrasqueira no living","Living e área de serviço","Sala com vista para o verde","Banheiro com janela","Circulação dos quartos","Banheiro social","Acesso ao quarto","Quarto com janela","Quarto","Quarto com vista","Banheiro","Banheiro da suíte","Quarto","Suíte com banheiro","Banheiro","Quarto","Quarto","Suíte","Quarto","Quarto com janela","Hall do andar e porta da 203","Living visto da entrada"]),
        "102": f("102",["Deck com churrasqueira e jardim","Jardim gramado e deck","Deck e jardim","Porta de entrada e hall","Escada com corrimão inox","Escada vista de cima","Suíte com viga aparente e janela ao fundo","Suíte de frente para a rua","Suíte do mezanino com vista para o morro","Suíte do mezanino com portas de correr"],8)
      }; })()
  },
  araucaria: {
    nome: "Reserva Araucária",
    status: "Em obras · entrega set/2028",
    endereco: "Avenida Araucária, 192 · Canto Grande, Bombinhas · SC",
    mapa: "Avenida Araucária, 192, Canto Grande, Bombinhas - SC",
    numeros: [["2", "", "mares, um de cada lado"], ["3", "min", "a pé da praia"], ["6", "", "pavimentos, edifício boutique"], ["2028", "", "entrega prevista"]],
    fatos: [
      ["Obra", "jul/2025 a set/2028"],
      ["Projeto", "Cibeli Spolti Arquitetura"],
      ["Tipologias", "1 dormitório com 42 m² · 2 suítes · coberturas"],
      ["Incorporação", "R2-46.545 · patrimônio de afetação"]
    ],
    diferenciais: ["Rooftop com piscina climatizada panorâmica", "Prainha infantil e SPA", "Salão gourmet mobiliado pela 4 Elementos", "Churrasqueira a carvão e terraço com vista do pôr do sol", "Mini market 24 h só para moradores", "Elevador inteligente integrado à Alexa", "Todas as vagas preparadas para carro elétrico", "Reaproveitamento da água da chuva", "Box de praia e banheiro no hall"],
    hero: "img/araucaria/fachada-frontal.jpg",
    galeria: [
      ["img/araucaria/fachada-frontal.jpg", "Fachada", "Na Avenida Araucária, no Canto Grande"],
      // o decorado, com as imagens do projeto de interiores. As fotos reais entram no lugar quando chegarem
      ["img/araucaria/dentro/302/sala.jpg", "302 decorado, sala", "Interiores da VOO Arquitetura. Imagem ilustrativa"],
      ["img/araucaria/dentro/302/cozinha.jpg", "302 decorado, cozinha", "Armários com frisos verticais. Imagem ilustrativa"],
      ["img/araucaria/dentro/302/quarto.jpg", "302 decorado, quarto", "Cabeceira de palhinha. Imagem ilustrativa"],
      ["img/araucaria-piscina.jpg", "Rooftop", "Piscina com vista para o mar"],
      ["img/araucaria-salao.jpg", "Rooftop", "Salão gourmet mobiliado pela 4 Elementos"],
      ["img/araucaria/terraco.jpg", "Rooftop", "O salão gourmet ao pôr do sol"],
      ["img/araucaria/fachada-noturna.jpg", "Entrada", "O prédio iluminado à noite"],
      ["img/araucaria/flat-living.jpg", "1 dormitório", "Living e cozinha integrados"],
      ["img/araucaria/2s-living.jpg", "2 suítes", "O living do apartamento"],
      ["img/araucaria/cob-living.jpg", "Cobertura", "O living no último andar"],
      ["img/araucaria/rooftop-planta.jpg", "Rooftop", "Planta do último andar"],
      ["img/araucaria/fachada-rua.jpg", "Avenida Araucária", "O prédio visto da rua"]
    ],
    andares: { 3: "3º andar", 4: "4º andar", 5: "5º andar", 6: "6º · coberturas e rooftop" },
    // unidades com página própria (o painel do espelho mostra o link)
    paginas: { "301": "apartamento-301-reserva-araucaria.html", "302": "apartamento-302-reserva-araucaria.html", "401": "apartamento-401-reserva-araucaria.html", "501": "apartamento-501-reserva-araucaria.html", "306": "apartamento-306-reserva-araucaria.html", "308": "flat-308-reserva-araucaria.html", "309": "flat-309-reserva-araucaria.html", "408": "flat-408-reserva-araucaria.html", "409": "flat-409-reserva-araucaria.html", "601": "cobertura-601-reserva-araucaria.html", "603": "cobertura-603-reserva-araucaria.html" },
    unidades: [
      { un: "301", andar: 3, tipo: "2 suítes", suites: 2, priv: 74.10, total: 119.20, vagas: 2, status: "disponivel" },
      { un: "302", andar: 3, tipo: "Flat", suites: 0, dorms: 1, priv: 41.33, total: 41.33, vagas: 1, status: "disponivel" },
      { un: "303", andar: 3, tipo: "Flat", suites: 0, dorms: 1, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "304", andar: 3, tipo: "Flat", suites: 0, dorms: 1, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "305", andar: 3, tipo: "Flat", suites: 0, dorms: 1, priv: 42.81, total: 42.81, vagas: 1, status: "vendido" },
      { un: "306", andar: 3, tipo: "2 suítes", suites: 2, priv: 89.63, total: 144.90, vagas: 2, status: "disponivel" },
      { un: "307", andar: 3, tipo: "Flat", suites: 0, dorms: 1, priv: 42.49, total: 42.49, vagas: 1, status: "vendido" },
      { un: "308", andar: 3, tipo: "Flat", suites: 0, dorms: 1, priv: 42.55, total: 68.40, vagas: 1, status: "disponivel" },
      { un: "309", andar: 3, tipo: "Flat", suites: 0, dorms: 1, priv: 42.65, total: 68.60, vagas: 1, status: "disponivel" },
      { un: "401", andar: 4, tipo: "2 suítes", suites: 2, priv: 74.10, total: 119.20, vagas: 2, status: "disponivel" },
      { un: "402", andar: 4, tipo: "Flat", suites: 0, dorms: 1, priv: 41.33, total: 41.33, vagas: 1, status: "vendido" },
      { un: "403", andar: 4, tipo: "Flat", suites: 0, dorms: 1, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "404", andar: 4, tipo: "Flat", suites: 0, dorms: 1, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "405", andar: 4, tipo: "Flat", suites: 0, dorms: 1, priv: 42.81, total: 68.90, vagas: 1, status: "vendido" },
      { un: "406", andar: 4, tipo: "2 suítes", suites: 2, priv: 89.63, total: 89.63, vagas: 2, status: "vendido" },
      { un: "407", andar: 4, tipo: "Flat", suites: 0, dorms: 1, priv: 42.49, total: 42.49, vagas: 1, status: "vendido" },
      { un: "408", andar: 4, tipo: "Flat", suites: 0, dorms: 1, priv: 42.55, total: 68.50, vagas: 1, status: "disponivel" },
      { un: "409", andar: 4, tipo: "Flat", suites: 0, dorms: 1, priv: 42.65, total: 68.60, vagas: 1, status: "disponivel" },
      { un: "501", andar: 5, tipo: "2 suítes", suites: 2, priv: 74.10, total: 119.20, vagas: 2, status: "disponivel" },
      { un: "502", andar: 5, tipo: "Flat", suites: 0, dorms: 1, priv: 41.33, total: 41.33, vagas: 1, status: "vendido" },
      { un: "503", andar: 5, tipo: "Flat", suites: 0, dorms: 1, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "504", andar: 5, tipo: "Flat", suites: 0, dorms: 1, priv: 41.30, total: 41.30, vagas: 1, status: "vendido" },
      { un: "505", andar: 5, tipo: "Flat", suites: 0, dorms: 1, priv: 42.81, total: 42.81, vagas: 1, status: "vendido" },
      { un: "506", andar: 5, tipo: "2 suítes", suites: 2, priv: 89.63, total: 89.63, vagas: 2, status: "vendido" },
      { un: "507", andar: 5, tipo: "Flat", suites: 0, dorms: 1, priv: 42.49, total: 42.49, vagas: 1, status: "vendido" },
      { un: "508", andar: 5, tipo: "Flat", suites: 0, dorms: 1, priv: 42.55, total: 42.55, vagas: 1, status: "vendido" },
      { un: "509", andar: 5, tipo: "Flat", suites: 0, dorms: 1, priv: 42.65, total: 42.65, vagas: 1, status: "vendido" },
      { un: "601", andar: 6, tipo: "Cobertura", suites: 2, priv: 107.89, total: 158.40, vagas: 2, status: "disponivel" },
      { un: "602", andar: 6, tipo: "Cobertura", suites: 0, dorms: 1, priv: 51.58, total: 51.58, vagas: 1, status: "vendido" },
      { un: "603", andar: 6, tipo: "Cobertura", suites: 1, priv: 79.86, total: 79.90, vagas: 2, status: "disponivel" }
    ],
    // Galeria de cada unidade, no modelo do DWV (dez/2026): o living, a planta humanizada, a planta com as medidas
    // de cada cômodo e, no fim, o lazer do prédio, igual para todas e sem repetir cena.
    // Por tipologia, e por unidade quando a planta é específica. As plantas aparecem inteiras (window.rmDesenho, mais abaixo).
    fotosTipo: (() => {
      const a = n => "img/araucaria/" + n + ".jpg", lazer = RM_ARA_LAZER;
      return {
        "Flat": [[a("flat-living"), "Living do apartamento de 1 dormitório, perspectiva ilustrativa"], [a("flat-planta"), "Planta humanizada do apartamento de 1 dormitório"], [a("flat-planta-medidas"), "Planta com medidas do apartamento de 1 dormitório"], ...lazer],
        "2 suítes": [[a("2s-living"), "Living do apartamento de 2 suítes, perspectiva ilustrativa"], [a("2s-planta-final01"), "Planta humanizada, 2 suítes final 01"], [a("2s-planta-final01-medidas"), "Planta com medidas, 2 suítes final 01"], ...lazer],
        "Cobertura": [[a("cob-living"), "Living da cobertura, perspectiva ilustrativa"], ...lazer]
      };
    })(),
    fotos: (() => {
      const a = n => "img/araucaria/" + n + ".jpg", lazer = RM_ARA_LAZER;
      const s6 = [[a("2s-living"), "Living do apartamento de 2 suítes, perspectiva ilustrativa"], [a("2s-planta-final06"), "Planta com medidas, 2 suítes final 06"], ...lazer];
      // imagens do projeto de interiores, as mesmas da visão por dentro da maquete (img/araucaria/dentro)
      const d = (u, L) => L.map(([n, t]) => [a("dentro/" + u + "/" + n), t + " do " + u + ", imagem ilustrativa"]);
      const s306 = [...d("306", [["sala", "Sala"], ["jantar", "Jantar"], ["cozinha", "Cozinha"], ["varanda", "Varanda"], ["suite-frente", "Suíte da frente"], ["suite-frente-2", "Guarda-roupa da suíte da frente"], ["banheiro-frente", "Banheiro da frente"], ["suite-lateral", "Suíte lateral"], ["banheiro-lateral", "Banheiro da suíte lateral"], ["lavabo", "Lavabo"]]), s6[1], ...lazer];
      const s302 = [...d("302", [["sala", "Sala"], ["jantar", "Jantar"], ["cozinha", "Cozinha"], ["varanda", "Varanda"], ["quarto", "Quarto"], ["quarto2", "Guarda-roupa do quarto"], ["banheiro3d", "Banheiro"]]), ...lazer];
      const cob = n => [[a("cob-living"), "Living da cobertura, perspectiva ilustrativa"], [a("cob-" + n + "-humanizada"), "Planta humanizada da cobertura " + n], [a("cob-" + n), "Planta com medidas da cobertura " + n], ...lazer];
      // unidades sem mobília: 408 usa as fotos do 308, 401 e 501 as do 301. O 309 e o 409 são o espelho do 308: "#espelho" vira a foto na tela
      const vz = {}, junta = (us, pasta, L, antes, depois, fim) => us.filter(u => RM_ARA_DENTRO.includes(u)).forEach(u => { vz[u] = [...antes, ...L.map(([n, t]) => [a("dentro/" + pasta + "/" + n) + (fim || ""), t + (pasta[0] === "6" ? " da " : " do ") + u + (/^(Terraço|Spa|Churrasqueira)/.test(t) ? "" : " sem mobília") + ", imagem ilustrativa"]), ...depois(u), ...lazer] });
      const f8 = [["sala", "Sala"], ["cozinha", "Cozinha"], ["quarto", "Quarto"], ["sacada", "Sacada"], ["banheiro", "Banheiro"]], v8 = [[a("flat-living"), "Living do apartamento de 1 dormitório, perspectiva ilustrativa"]], p8 = u => /8$/.test(u) ? [[a("flat-planta-final08"), "Planta humanizada do apartamento de 1 dormitório"], [a("flat-planta-medidas"), "Planta com medidas do final 09. O final 08 é igual, espelhado"]] : [[a("flat-planta"), "Planta humanizada do apartamento de 1 dormitório"], [a("flat-planta-medidas"), "Planta com medidas do apartamento de 1 dormitório"]];
      junta(["308", "408"], "308", f8, v8, p8); junta(["309", "409"], "308", f8, v8, p8, "#espelho");
      junta(["301", "401", "501"], "301", [["sala", "Sala"], ["cozinha", "Cozinha"], ["sacada", "Sacada"], ["suite-frente", "Suíte da frente"], ["suite-lateral", "Suíte lateral"], ["banheiro-frente", "Banheiro da frente"], ["banheiro-lateral", "Banheiro lateral"], ["lavabo", "Lavabo"]], [s6[0]], () => [[a("2s-planta-final01"), "Planta humanizada, 2 suítes final 01"], [a("2s-planta-final01-medidas"), "Planta com medidas, 2 suítes final 01"]]);
      const pc = n => [[a("cob-" + n + "-humanizada"), "Planta humanizada da cobertura " + n], [a("cob-" + n), "Planta com medidas da cobertura " + n]];
      junta(["601"], "601", [["spa", "Terraço com spa"], ["terraco", "Terraço"], ["terraco-lateral", "Terraço lateral"], ["churrasqueira", "Churrasqueira"], ["sala", "Sala"], ["sala-2", "Sala e terraço"], ["suite-frente", "Suíte da frente"], ["suite-lateral", "Suíte lateral"], ["banheiro-frente", "Banheiro da frente"], ["banheiro-lateral", "Banheiro lateral"], ["lavabo", "Lavabo"]], [], pc);
      junta(["603"], "603", [["spa", "Terraço com spa"], ["spa-terraco", "Spa e terraço"], ["terraco", "Terraço"], ["churrasqueira", "Churrasqueira"], ["sala", "Sala"], ["cozinha", "Cozinha"], ["suite", "Suíte"], ["suite-spa", "Spa visto da suíte"], ["dormitorio", "Dormitório"], ["banheiro-suite", "Banheiro da suíte"], ["banheiro-social", "Banheiro social"]], [], pc);
      return Object.assign({ "302": s302, "306": s306, "406": s6, "506": s6, "601": cob("601"), "602": [[a("cob-living"), "Living da cobertura, perspectiva ilustrativa"], [a("cob-602"), "Planta da cobertura 602"], ...lazer], "603": cob("603") }, vz);
    })()
  }
};

// O espelho acompanha as tabelas de venda do mês (js/corretor-mes.js, gravado pelas tabelas do CUB sem nenhum valor).
// Unidade marcada como VENDIDO na tabela aparece vendida no site, sem editar este arquivo. Nunca faz o caminho contrário.
(function () {
  const C = window.CORRETOR, E = window.EMPREENDIMENTOS;
  if (!C || !E) return;
  ["mariscal", "araucaria"].forEach(id => {
    const U = E[id] && E[id].unidades;
    (C[id] || []).forEach(r => {
      const u = U && U.find(x => x.un === String(r[0]));
      if (u && r[r.length - 1] === "V") u.status = "vendido";
    });
  });
})();
/* Plantas e desenhos do Araucária (não são fotos): nas miniaturas da página da unidade (js/unidade.js) e do painel do
   espelho (js/empreendimento.js) aparecem inteiros, sobre papel claro #FBF9F6, sem corte. Na galeria em tela cheia já aparecem inteiros. */
window.rmDesenho = s => /\/(?:[\w-]*planta[\w-]*|cob-60\d[\w-]*)\.jpg(?:[?#]|$)/.test(String(s || ""));
/* foto virada: o mesmo arquivo do apartamento irmão, espelhado na tela (309 e 409) */
if (RM_ARA_DENTRO.some(u => u === "309" || u === "409")) document.head.insertAdjacentHTML("beforeend", '<style>img[src$="#espelho"],.u-thumbs button[style*="#espelho"]{scale:-1 1}</style>');
window.CONTATO = { comercial: "554797326550", corretores: {} };
/* CORRETOR DO LINK. Vale só na página cujo ENDEREÇO traz ?n=Nome&f=55DDDNUMERO (ou ?c=apelido).
   Nada é guardado, nem na aba: reservamariscal.com.br sem esses dados fala sempre com o comercial.
   Para o cliente do corretor continuar com ele ao passear pelo site, os links internos levam os dados no endereço.
   NÃO voltar a usar sessionStorage ou localStorage para isso. */
(function(){
  var M=window.RM_COR={}, p=new URLSearchParams(location.search);
  ["rm-corretor","rm-corretor-x","rm-corretor-t","rm-corretor-x-t"].forEach(function(k){ try{sessionStorage.removeItem(k)}catch(e){} try{localStorage.removeItem(k)}catch(e){} });
  var c=(p.get("c")||"").trim().toLowerCase(), n=(p.get("n")||"").trim().slice(0,40), f=(p.get("f")||"").replace(/\D/g,""), cr=(p.get("cr")||"").trim().slice(0,20);
  if(c&&c!=="comercial") M["rm-corretor"]=c;
  if(c!=="comercial"&&n&&f.length>=12&&f.length<=13) M["rm-corretor-x"]=JSON.stringify({nome:n,fone:f});
  /* leva o corretor do endereço atual para outra página nossa; sem corretor, devolve o link como está */
  window.RM_LEVA=function(h){
    var ap=M["rm-corretor"]&&(window.CONTATO.corretores||{})[M["rm-corretor"]]; if(!ap&&!M["rm-corretor-x"]) return h;
    try{
      var u=new URL(h,location.href);
      if(u.origin!==location.origin||!/(\/|\.html)$/.test(u.pathname)||/\/(links|bio)\.html$|\/(links|bio)\/$/.test(u.pathname)) return h;
      if(u.searchParams.has("n")||u.searchParams.has("f")||u.searchParams.has("c")) return h;
      if(ap) u.searchParams.set("c",c); else { u.searchParams.set("n",n); u.searchParams.set("f",f); if(cr) u.searchParams.set("cr",cr); }
      return u.href;
    }catch(e){ return h; }
  };
  /* na janela e antes de todos: vale também para menu, rodapé e links criados depois, no toque, no botão do meio e no "abrir em nova aba" */
  ["pointerdown","click","auxclick","contextmenu"].forEach(function(t){ window.addEventListener(t,function(e){
    var a=e.target&&e.target.closest&&e.target.closest("a[href]"); if(!a) return;
    var r=a.getAttribute("href"); if(!r||r.charAt(0)==="#"||/^(mailto|tel|whatsapp|javascript|blob|data):/i.test(r)) return;
    var v=window.RM_HREF?window.RM_HREF(r):r, G=window.RM_FORCE; if((G==="es"||G==="en")&&!a.hasAttribute("hreflang")) v=v.replace(/^(\/?politica-de-privacidade)\.html/,"$1-"+G+".html"); var h=window.RM_LEVA(v); if(h!==v) a.setAttribute("href",h);
  },true); });
})();

/* =====================================================================
   VÍDEOS (Drive). Para tocar no site, o vídeo precisa estar como
   "Qualquer pessoa com o link: leitor". Melhor ainda: subir no YouTube
   como "não listado" e trocar drive:"..." por youtube:"código".
   ===================================================================== */
window.VIDEOS = {
  home: [
    { t: "Conheça o Reserva Araucária", d: "Canto Grande, Bombinhas", file: "video/conheca-araucaria.mp4", vertical: true, poster: "img/video/v-araucaria.jpg" },
    { t: "Praias com Bandeira Azul", d: "O que a certificação avalia em Bombinhas", file: "video/bandeira-azul.mp4", poster: "img/video/n-bandeira-azul.jpg", vertical: true },
    { t: "Trilha do Morro do Macaco", d: "A subida até a vista dos dois mares", youtube: "LiEy6bjFEqg", poster: "img/video/n-trilha-macaco.jpg", vertical: true },
    { t: "Canto Grande ao pôr do sol", d: "O mar de dentro no fim do dia", youtube: "KyiRPLM6YL4", poster: "img/video/n-pordosol.jpg", vertical: true },
  ],
  depo: [
    { t: "34 anos de Bombinhas", d: "Paulo conversa com Ivan Bertemes sobre a cidade", youtube: "77LsNyzia_o", poster: "img/video/n-paulo-34-anos.jpg", vertical: true },
    { t: "Depoimento · Elvis Bubans", d: "Comprador, de Misiones, Argentina", file: "video/depoimento-cliente.mp4", vertical: true, poster: "img/video/v-depoimento.jpg" },
    { t: "Depoimento · Jessica Thomazoni", d: "Corretora parceira", file: "video/depo-jessica.mp4", poster: "img/video/n-depo-jessica.jpg?v=2", vertical: true, tag: "Parceiro" },
    { t: "Depoimento · Federico Colica", d: "Corretor, sobre Bombinhas para os argentinos", youtube: "0-VGbSHmNxI", poster: "img/video/n-depo-federico.jpg?v=2", vertical: true, tag: "Parceiro" },
    { t: "Depoimento · Alfredo Martins", d: "VRM Imóveis, imobiliária parceira", file: "video/depo-alfredo.mp4", poster: "img/video/n-depo-alfredo.jpg?v=2", vertical: true, tag: "Parceiro" },
    { t: "Depoimento · Gedan Rocco", d: "Rocco Imob, imobiliária parceira", file: "video/depo-gedan.mp4", poster: "img/video/n-depo-gedan.jpg", vertical: true, tag: "Parceiro" }
  ],
  mariscal: [
    { t: "Cobertura 302 decorada", d: "Tour pela cobertura à venda", file: "video/apt-302.mp4", poster: "img/video/n-apt-302.jpg", vertical: true },
    { t: "O olhar das arquitetas", d: "Como os interiores do Reserva Mariscal foram pensados", file: "video/arquitetas-mariscal.mp4", poster: "img/video/n-arquitetas-mariscal.jpg", vertical: true },
    { t: "Decorado 202 · antes e depois", d: "Unidade vendida, antes e depois da decoração", file: "video/decorado-202.mp4", poster: "img/video/n-decorado-202.jpg", vertical: true },
    { t: "Cobertura 304", d: "Unidade disponível", file: "video/apt-304.mp4", poster: "img/video/c-c304.jpg", vertical: true },
    { t: "Tipo 203", d: "Unidade disponível", file: "video/tipo-203.mp4", vertical: true, poster: "img/video/c-t203.jpg" },
    { t: "Salão de jogos", d: "Mesa de sinuca, cozinha e mobiliário da 4 Elementos", file: "video/salao-jogos.mp4", poster: "img/video/n-salao-jogos.jpg" },
    { t: "Espaço gourmet", d: "Cozinha completa no térreo", file: "video/salao-gourmet.mp4", poster: "img/video/n-salao-gourmet.jpg", vertical: true, sound: false },
    { t: "Garden 102", d: "Apresentado por Alfredo, corretor da VRM", file: "video/garden-102.mp4", poster: "img/video/n-garden-102.jpg", vertical: true, tag: "Parceiro" },
    { t: "O que te trouxe a Mariscal?", d: "Perguntamos para quem estava na areia", file: "video/praia-entrevista.mp4", poster: "img/video/n-praia-entrevista.jpg", vertical: true },
    { t: "Praia de Mariscal vista de drone", d: "150 m da porta até a areia", file: "video/mariscal-drone.mp4", vertical: true, poster: "img/video/v-drone.jpg" },
    { t: "Depoimento · Elvis Bubans", d: "Comprador, de Misiones, Argentina", file: "video/depoimento-cliente.mp4", vertical: true, poster: "img/video/v-depoimento.jpg" },
    { t: "Para corretores", d: "O prédio apresentado em um minuto", file: "video/corretores.mp4", poster: "img/video/n-corretores.jpg", vertical: true }
  ],
  araucaria: [
    { t: "A arquiteta do projeto", d: "Cibeli Spolti fala do Reserva Araucária", file: "video/cibeli-arquiteta.mp4", poster: "img/video/n-cibeli-arquiteta.jpg", vertical: true },
    { t: "Comentado pelo construtor", d: "O projeto explicado por quem constrói", file: "video/construtor-araucaria.mp4", vertical: true, poster: "img/video/v-construtor.jpg" },
    { t: "Plantas comentadas", d: "1 dormitório, 2 suítes e coberturas", file: "video/plantas-araucaria.mp4", vertical: true, poster: "img/video/v-plantas.jpg" },
    { t: "O decorado, pela Voo Arquitetura", d: "Como o projeto de interiores foi pensado", file: "video/voo-arq.mp4", poster: "img/video/n-voo-arq.jpg", vertical: true },
    { t: "No escritório da Voo", d: "A escolha dos materiais do decorado", file: "video/escritorio-voo.mp4", poster: "img/video/n-escritorio-voo.jpg", vertical: true },
    { t: "Localização", d: "Entre dois mares, vista de drone em jul/2026", file: "video/localizacao-araucaria.mp4", poster: "img/video/n-localizacao-araucaria.jpg", vertical: true }
  ],
  obra: [
    { t: "Início da obra · jul/2025", d: "Concreto da hélice", file: "video/obra-helice.mp4", vertical: true, poster: "img/video/obra-helice.jpg" },
    { t: "Baldrame · out/2025", d: "Concretagem do baldrame", file: "video/obra-baldrame.mp4", vertical: true, poster: "img/video/obra-baldrame.jpg" },
    { t: "Laje da garagem · dez/2025", d: "Concretagem", file: "video/obra-garagem.mp4", vertical: true, poster: "img/video/obra-garagem.jpg" },
    { t: "Rampa e pilares · fev/2026", d: "Concretagem", file: "video/obra-rampa.mp4", vertical: true, poster: "img/video/obra-rampa.jpg" },
    { t: "Laje tipo 01 · abr/2026", d: "Concretagem", file: "video/obra-tipo01.mp4", vertical: true, poster: "img/video/obra-tipo01.jpg" },
    { t: "Laje tipo 02 · jun/2026", d: "Concretagem", file: "video/obra-tipo02.mp4", vertical: true, poster: "img/video/obra-tipo02.jpg" },
    { t: "Laje tipo 03 · ago/2026", d: "Concretagem", file: "video/laje-tipo-03.mp4", poster: "img/video/laje-tipo-03.jpg", vertical: true },
    { t: "Rooftop e piscina · out/2026", d: "Concretagem", file: "video/laje-rooftop.mp4", poster: "img/video/laje-rooftop.jpg", vertical: true }
  ]
};

/* Evolução da obra do Araucária (página araucaria.html).
   COMO ATUALIZAR TODO MÊS:
   1. "atual" = o mês que o site mostra como hoje (ex.: "jan/27").
   2. "data" = dia da atualização.
   3. Se o % real do mês sair diferente do previsto, troque o número desse mês em "curva".
   4. Ajuste as etapas (pct 0 a 100, ou null quando está em andamento sem % medido) e o "destaque".
   Fonte: cronograma físico-financeiro da obra (percentual acumulado, sem valores em reais). */
window.OBRA = {
  atual: "dez/26",
  data: "18/12/2026",
  chaves: "set/2028",
  destaque: "A laje que forma o teto da cobertura foi concretada em 18/12/2026. O tipo 02 está com a alvenaria concluída, o tipo 01 já tem as instalações feitas e em janeiro começa a estrutura da caixa d’água.",
  curva: [
    ["mai/25",0.6],["jun/25",0.6],["jul/25",2.2],["ago/25",4.4],["set/25",5.9],["out/25",8.3],["nov/25",9.5],["dez/25",11.9],
    ["jan/26",12.9],["fev/26",14.1],["mar/26",15.4],["abr/26",17.6],["mai/26",18.9],["jun/26",21.2],["jul/26",22.9],["ago/26",25.2],["set/26",27.3],["out/26",29.8],["nov/26",32.1],["dez/26",37],
    ["jan/27",37.3],["fev/27",41.7],["mar/27",46.3],["abr/27",51.5],["mai/27",56.1],["jun/27",59.2],["jul/27",62.7],["ago/27",65.9],["set/27",69.1],["out/27",71.5],["nov/27",74.4],["dez/27",75.9],
    ["jan/28",79.8],["fev/28",83.9],["mar/28",86.9],["abr/28",89.7],["mai/28",92.6],["jun/28",94.4],["jul/28",99.8],["ago/28",99.9],["set/28",100]
  ],
  etapas: [
    ["Canteiro, terraplanagem e fundações", 100, "mai a out/2025"],
    ["Estrutura", 94, "ago/2025 a fev/2027"],
    ["Alvenaria", null, "abr/2026 a abr/2027 · tipo 02 concluído"],
    ["Instalações e reboco interno", null, "jun/2026 a mai/2027 · instalações do tipo 01 concluídas"],
    ["Impermeabilização e contrapiso", 0, "jan a ago/2027"],
    ["Revestimentos, gesso e pintura interna", 0, "mar a nov/2027"],
    ["Fachadas, esquadrias e telhado", 0, "abr/2027 a jun/2028"],
    ["Portas e vasos sanitários", 0, "dez/2027 a fev/2028"],
    ["Paisagismo, mobiliário da área social e limpeza final", 0, "mai a jul/2028"],
    ["Entrega das chaves", 0, "set/2028"]
  ]
};
