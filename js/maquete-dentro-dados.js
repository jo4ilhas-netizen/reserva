/* Visão por dentro da maquete do Reserva Araucária: 302 decorado, 306, Espaço Reserva Mariscal (pasta showroom) e as unidades sem mobília.
   Medidas em metros. Só carrega quando a pessoa toca em Ver por dentro (js/maquete.js). Imagens em img/araucaria/dentro. */
/* CHAVE DO "POR DENTRO": as unidades que abrem por dentro no site. É o único lugar para ligar ou desligar.
   Para ligar uma unidade, ponha o número aqui (ex.: "308", "408") e rode ferramentas/gerar-unidades.ps1,
   que copia a lista para js/dados.js (galeria) e põe a seção na página da unidade. Só depois de as imagens estarem na pasta.
   Prontas para ligar: "301", "401", "501", "308", "309", "408", "409", "601" e "603". */
window.DENTRO_LIGADAS = ["302", "306", "301", "401", "501", "308", "309", "408", "409", "601", "603"];
window.DENTRO_302 = {
  id: "302",
  numero: "302",
  nome: { pt: "302 decorado", es: "302 decorado", en: "302 show apartment" },
  tipo: { pt: "Apartamento de 1 dormitório", es: "Departamento de 1 dormitorio", en: "1-bedroom apartment" },
  espelhado: false,
  quadros: { pasta: "302/g", fim: ".webp", passo: 6, grande: "302/z", giros: [24, 42, 60, 66] },
  camera: { alt: 52, dist: 22, lente: 70, sensor: 36, alvo: [4.675, 2.05, .35] },
  caixa: [-.2, 9.61, -.45, 4.25, -.25, 1.35],
  giro: 24,
  giroEmPe: 66,
  sombra: true,
  comodos: [
    { id: "sala", p: [3.3, 1.2, .5], area: [2.45, 5.2, 0, 2.9], ver: [-60, 75],
      nome: { pt: "Sala", es: "Living", en: "Living room" }, medida: { pt: "2,75 x 2,90 m", es: "2,75 x 2,90 m", en: "2.75 x 2.90 m" },
      texto: { pt: "Sofá de dois módulos, banco revestido de pastilhas e piso em espinha de peixe.", es: "Sofá de dos módulos, banco revestido en venecitas y piso en espiga.", en: "A two-module sofa, a bench clad in mosaic tiles and a herringbone floor." },
      fotos: [{ arq: "302/sala.jpg", w: 1800, h: 1010, alt: { pt: "Sala do 302 decorado", es: "Living del 302 decorado", en: "Living room of the 302 show apartment" } }] },
    { id: "jantar", p: [4.42, 2.45, .8], area: [3.5, 5.2, 1.6, 3.4], ver: [-60, 75],
      nome: { pt: "Jantar", es: "Comedor", en: "Dining" },
      texto: { pt: "Mesa redonda e cadeiras com assento de palhinha.", es: "Mesa redonda y sillas con asiento de esterilla.", en: "A round table and chairs with cane seats." },
      fotos: [{ arq: "302/jantar.jpg", w: 1800, h: 1010, alt: { pt: "Mesa de jantar do 302 decorado", es: "Comedor del 302 decorado", en: "Dining table of the 302 show apartment" } }] },
    { id: "cozinha", p: [1.5, 3.3, .9], area: [0, 2.83, 2.1, 4.1], ver: [-40, 75],
      nome: { pt: "Cozinha", es: "Cocina", en: "Kitchen" },
      texto: { pt: "Bancada em granito claro e armários com frisos verticais.", es: "Mesada de granito claro y muebles con ranuras verticales.", en: "A light granite counter and cabinets with vertical grooves." },
      fotos: [{ arq: "302/cozinha.jpg", w: 1800, h: 1010, alt: { pt: "Cozinha do 302 decorado", es: "Cocina del 302 decorado", en: "Kitchen of the 302 show apartment" } }] },
    { id: "varanda", p: [1.5, 1.2, .6], area: [0, 2.28, .1, 1.95], ver: [-40, 60],
      nome: { pt: "Varanda", es: "Balcón", en: "Balcony" },
      texto: { pt: "Churrasqueira, banco baú e bancada de apoio.", es: "Parrilla, banco baúl y mesada de apoyo.", en: "A barbecue, a storage bench and a side counter." },
      fotos: [{ arq: "302/varanda.jpg", w: 1347, h: 1800, alt: { pt: "Varanda do 302 decorado", es: "Balcón del 302 decorado", en: "Balcony of the 302 show apartment" } }] },
    { id: "quarto", p: [8.05, 1.6, .6], area: [5.35, 9.4, 0, 2.75], ver: [-60, 75],
      nome: { pt: "Quarto", es: "Dormitorio", en: "Bedroom" }, medida: { pt: "4,02 x 2,75 m", es: "4,02 x 2,75 m", en: "4.02 x 2.75 m" },
      texto: { pt: "Cabeceira de palhinha e guarda-roupa de três portas.", es: "Cabecera de esterilla y placard de tres puertas.", en: "A cane headboard and a three-door wardrobe." },
      fotos: [{ arq: "302/quarto.jpg", w: 1800, h: 1011, alt: { pt: "Quarto do 302 decorado, com a cama", es: "Dormitorio del 302 decorado, con la cama", en: "Bedroom of the 302 show apartment, with the bed" } }, { arq: "302/quarto2.jpg", w: 1800, h: 1010, alt: { pt: "Quarto do 302 decorado, com o guarda-roupa", es: "Dormitorio del 302 decorado, con el placard", en: "Bedroom of the 302 show apartment, with the wardrobe" } }] },
    { id: "banheiro", p: [7.9, 3.45, .6], area: [6.8, 9.4, 2.9, 4.1], ver: [40, 120],
      nome: { pt: "Banheiro", es: "Baño", en: "Bathroom" }, medida: { pt: "2,40 x 1,20 m", es: "2,40 x 1,20 m", en: "2.40 x 1.20 m" },
      texto: { pt: "Gabinete suspenso com tampo de pedra, box de vidro e piso de porcelanato claro.", es: "Mueble suspendido con mesada de piedra, mampara de vidrio y piso de porcelanato claro.", en: "A wall-hung cabinet with a stone top, a glass shower and a light porcelain floor." }
      , fotos: [{ arq: "302/banheiro3d.jpg", w: 1350, h: 1800, alt: { pt: "Banheiro do 302 decorado", es: "Baño del 302 decorado", en: "Bathroom of the 302 show apartment" }, legenda: { pt: "Imagem ilustrativa.", es: "Imagen ilustrativa.", en: "Illustrative image." } }]
    }
  ],
  textos: {
    toque: { pt: "Toque num número para ver o cômodo.", es: "Toca un número para ver el ambiente.", en: "Tap a number to see the room." },
    predio: { pt: "Ver o prédio", es: "Ver el edificio", en: "See the building" },
    inteiro: { pt: "Ver o apartamento", es: "Ver el departamento", en: "See the apartment" },
    arraste: { pt: "Arraste para girar", es: "Arrastra para girar", en: "Drag to rotate" },
    palco: { pt: "Apartamento 302 visto de cima, mobiliado. Use as setas para girar, mais e menos para aproximar e Esc para voltar.", es: "Departamento 302 visto desde arriba, amueblado. Usa las flechas para girar, más y menos para acercar y Esc para volver.", en: "Apartment 302 seen from above, furnished. Use the arrow keys to rotate, plus and minus to zoom and Esc to go back." },
    anterior: { pt: "Anterior", es: "Anterior", en: "Previous" }, proximo: { pt: "Próximo", es: "Siguiente", en: "Next" },
    comodos: { pt: "Cômodos", es: "Ambientes", en: "Rooms" },
    verFoto: { pt: "Ver a foto grande", es: "Ver la foto grande", en: "See the large photo" }, fechaFoto: { pt: "Fechar a foto", es: "Cerrar la foto", en: "Close the photo" },
    fotoAntes: { pt: "Foto anterior", es: "Foto anterior", en: "Previous photo" }, fotoDepois: { pt: "Próxima foto", es: "Foto siguiente", en: "Next photo" },
    legenda: { pt: "Imagem ilustrativa do projeto de interiores, VOO Arquitetura.", es: "Imagen ilustrativa del proyecto de interiores, VOO Arquitetura.", en: "Illustrative image of the interior design, VOO Arquitetura." },
    nota: { pt: "Esta unidade já foi vendida. Imagem ilustrativa.", es: "Esta unidad ya está vendida. Imagen ilustrativa.", en: "This unit has already been sold. Illustrative image." }
  }
};
window.DENTRO_306 = {
  id: "306",
  numero: "306",
  nome: "306",
  aviso: { pt: "Disponível", es: "Disponible", en: "Available" },
  tipo: { pt: "Apartamento de 2 suítes", es: "Departamento de 2 suites", en: "2-suite apartment" },
  espelhado: false,
  quadros: { pasta: "306/g", fim: ".webp", passo: 6, grande: "306/z", giros: [24, 60, 108, 144] },
  camera: { alt: 52, dist: 30.4, lente: 70, sensor: 36, alvo: [5.1, 5, -.3] },
  caixa: [-.3, 10.17, 0, 9.98, -.12, 1.36],
  giro: 24, giroEmPe: 24,
  sombra: true,
  comodos: [
    { id: "sala", p: [6.21, 4, .5], area: [3.53, 8.19, 2.4, 5.4], ver: [0, 110],
      nome: { pt: "Sala", es: "Living", en: "Living room" },
      texto: { pt: "Sofá em L e mesa de centro de madeira, com a varanda logo à frente.", es: "Sofá en L y mesa de centro de madera, con el balcón justo enfrente.", en: "An L-shaped sofa and a wooden coffee table, with the balcony right in front." },
      fotos: [{ arq: "306/sala.jpg", w: 1800, h: 1128, alt: { pt: "Sala do 306", es: "Living del 306", en: "Living room of 306" } }] },
    { id: "jantar", p: [5.68, 6.24, .8], area: [4.4, 7.01, 5.38, 7.08], ver: [0, 110],
      nome: { pt: "Jantar", es: "Comedor", en: "Dining" },
      texto: { pt: "Mesa oval de madeira com seis cadeiras.", es: "Mesa ovalada de madera con seis sillas.", en: "An oval wooden table with six chairs." },
      fotos: [{ arq: "306/jantar.jpg", w: 1800, h: 1111, alt: { pt: "Mesa de jantar do 306", es: "Comedor del 306", en: "Dining table of 306" } }] },
    { id: "cozinha", p: [5.4, 7.78, .95], area: [3.53, 10.03, 7.4, 9.83], ver: [-20, 80],
      nome: { pt: "Cozinha", es: "Cocina", en: "Kitchen" },
      texto: { pt: "Ilha com cooktop, armários claros e a lavanderia ao lado.", es: "Isla con anafe, muebles claros y el lavadero al lado.", en: "An island with a cooktop, light cabinets and the laundry next to it." },
      fotos: [{ arq: "306/cozinha.jpg", w: 1800, h: 1128, alt: { pt: "Cozinha do 306", es: "Cocina del 306", en: "Kitchen of 306" } }] },
    { id: "varanda", p: [5.9, 1.15, .3], area: [3.53, 7.4, .07, 2.1], ver: [-30, 60],
      nome: { pt: "Varanda", es: "Balcón", en: "Balcony" },
      texto: { pt: "Mesa redonda com quatro cadeiras, pia e churrasqueira.", es: "Mesa redonda con cuatro sillas, pileta y parrilla.", en: "A round table with four chairs, a sink and a barbecue." },
      fotos: [{ arq: "306/varanda.jpg", w: 1800, h: 1118, alt: { pt: "Varanda do 306", es: "Balcón del 306", en: "Balcony of 306" } }] },
    { id: "suite-frente", p: [1.85, 1.45, .7], area: [.15, 3.38, .15, 3.4], ver: [-20, 110],
      nome: { pt: "Suíte da frente", es: "Suite del frente", en: "Front suite" },
      texto: { pt: "Cama de casal, guarda-roupa e janela para a Avenida Araucária.", es: "Cama matrimonial, placard y ventana hacia la Avenida Araucária.", en: "A double bed, a wardrobe and a window facing Avenida Araucária." },
      fotos: [{ arq: "306/suite-frente.jpg", w: 1800, h: 1118, alt: { pt: "Suíte da frente do 306", es: "Suite del frente del 306", en: "Front suite of 306" } }, { arq: "306/suite-frente-2.jpg", w: 1800, h: 1131, alt: { pt: "Suíte da frente do 306, com o guarda-roupa", es: "Suite del frente del 306, con el placard", en: "Front suite of 306, with the wardrobe" } }] },
    { id: "banheiro-frente", p: [1.2, 4.34, 1.1], area: [.15, 2.25, 3.54, 5.14], ver: [20, 110],
      nome: { pt: "Banheiro da frente", es: "Baño del frente", en: "Front bathroom" }, medida: { pt: "3,36 m²", es: "3,36 m²", en: "3.36 m²" },
      texto: { pt: "Box de vidro, gabinete de madeira e piso de porcelanato claro.", es: "Mampara de vidrio, mueble de madera y piso de porcelanato claro.", en: "A glass shower, a wooden cabinet and a light porcelain floor." },
      fotos: [{ arq: "306/banheiro-frente.jpg", w: 1337, h: 1800, alt: { pt: "Banheiro da suíte da frente do 306", es: "Baño de la suite del frente del 306", en: "Bathroom of the front suite of 306" } }] },
    { id: "lavabo", p: [1.2, 5.89, 1.1], area: [.15, 2.25, 5.29, 6.49], ver: [140, 220],
      nome: { pt: "Lavabo", es: "Toilette", en: "Guest washroom" }, medida: { pt: "2,51 m²", es: "2,51 m²", en: "2.51 m²" },
      texto: { pt: "Bancada clara, espelho redondo e piso de porcelanato claro.", es: "Mesada clara, espejo redondo y piso de porcelanato claro.", en: "A light counter, a round mirror and a light porcelain floor." },
      fotos: [{ arq: "306/lavabo.jpg", w: 1350, h: 1800, alt: { pt: "Lavabo do 306", es: "Toilette del 306", en: "Guest washroom of 306" }, legenda: { pt: "Imagem ilustrativa. Móveis e decoração contratados à parte.", es: "Imagen ilustrativa. Muebles y decoración se contratan aparte.", en: "Illustrative image. Furniture and decor arranged separately." } }] },
    { id: "suite-lateral", p: [1.75, 8.3, .7], area: [.15, 3.38, 6.63, 9.83], ver: [-10, 110],
      nome: { pt: "Suíte lateral", es: "Suite lateral", en: "Side suite" }, medida: { pt: "3,25 x 3,20 m", es: "3,25 x 3,20 m", en: "3.25 x 3.20 m" },
      texto: { pt: "Cama de casal, armário aberto e janela do piso ao teto para a lateral do prédio.", es: "Cama matrimonial, placard abierto y ventanal hacia el lateral del edificio.", en: "A double bed, an open wardrobe and a floor-to-ceiling window facing the side of the building." },
      fotos: [{ arq: "306/suite-lateral.jpg", w: 1800, h: 1125, alt: { pt: "Suíte lateral do 306", es: "Suite lateral del 306", en: "Side suite of 306" }, legenda: { pt: "Imagem ilustrativa. Móveis e decoração contratados à parte.", es: "Imagen ilustrativa. Muebles y decoración se contratan aparte.", en: "Illustrative image. Furniture and decor arranged separately." } }] },
    { id: "banheiro-lateral", p: [4.33, 9.03, 1.1], area: [3.53, 5.13, 8.23, 9.83], ver: [0, 60],
      nome: { pt: "Banheiro lateral", es: "Baño lateral", en: "Side bathroom" }, medida: { pt: "2,56 m²", es: "2,56 m²", en: "2.56 m²" },
      texto: { pt: "Box de vidro, gabinete de madeira e piso de porcelanato claro.", es: "Mampara de vidrio, mueble de madera y piso de porcelanato claro.", en: "A glass shower, a wooden cabinet and a light porcelain floor." },
      fotos: [{ arq: "306/banheiro-lateral.jpg", w: 1337, h: 1800, alt: { pt: "Banheiro da suíte lateral do 306", es: "Baño de la suite lateral del 306", en: "Bathroom of the side suite of 306" } }] }
  ],
  textos: Object.assign({}, window.DENTRO_302.textos, {
    nota: { pt: "Móveis e decoração são ilustrativos e não estão inclusos no valor do apartamento. Você pode contratar a mobília, com valor à parte, a definir, e receber as chaves do apartamento já mobiliado. Projeto de interiores da VOO Arquitetura e móveis selecionados pela 4 Elementos.", es: "Los muebles y la decoración son ilustrativos y no están incluidos en el valor del departamento. Puedes contratar el mobiliario, con un valor aparte, a definir, y recibir las llaves del departamento ya amueblado. Proyecto de interiores de VOO Arquitetura y muebles seleccionados por 4 Elementos.", en: "Furniture and decor are illustrative and not included in the price of the apartment. You can order the furniture at a separate price, to be agreed, and receive the keys to an apartment that is already furnished. Interior design by VOO Arquitetura and furniture selected by 4 Elementos." },
    legenda: { pt: "Imagem ilustrativa, VOO Arquitetura. Móveis e decoração contratados à parte.", es: "Imagen ilustrativa, VOO Arquitetura. Muebles y decoración se contratan aparte.", en: "Illustrative image, VOO Arquitetura. Furniture and decor arranged separately." },
    palco: { pt: "Apartamento 306 visto de cima, disponível, com decoração ilustrativa. Use as setas para girar, mais e menos para aproximar e Esc para voltar.", es: "Departamento 306 visto desde arriba, disponible, con decoración ilustrativa. Usa las flechas para girar, más y menos para acercar y Esc para volver.", en: "Apartment 306 seen from above, available, with illustrative decor. Use the arrow keys to rotate, plus and minus to zoom and Esc to go back." }
  })
};
window.DENTRO_SHOWROOM = {
  id: "showroom",
  numero: { pt: "Espaço Reserva\nMariscal", es: "Espacio Reserva\nMariscal", en: "Espaço Reserva\nMariscal" }, lista: { pt: "Espaço Reserva", es: "Espacio Reserva", en: "Espaço Reserva" },
  nome: { pt: "Espaço Reserva Mariscal", es: "Espacio Reserva Mariscal", en: "Espaço Reserva Mariscal" },
  aviso: { pt: "Previsão 2027", es: "Previsto para 2027", en: "Expected in 2027" },
  tipo: { pt: "Escritório da construtora, na esquina do térreo", es: "Oficina de la constructora, en la esquina de la planta baja", en: "Developer office, on the ground floor corner" },
  espelhado: false,
  quadros: { pasta: "showroom/g", fim: ".webp", passo: 6, grande: "showroom/z", giros: [24, 84, 330] },
  camera: { alt: 52, dist: 28, lente: 70, sensor: 36, alvo: [5.12, 4.26, .35] },
  caixa: [0, 10.24, 0, 8.52, -.15, 1.35],
  giro: 24, giroEmPe: 24,
  sombra: true,
  comodos: [
    { id: "estar", p: [8.4, 1.9, .5], area: [5.45, 10.09, .15, 4], ver: [-70, 130],
      nome: { pt: "Estar", es: "Estar", en: "Lounge" },
      texto: { pt: "Sofás curvos e poltrona verde, junto ao vidro da esquina.", es: "Sofás curvos y sillón verde, junto al vidrio de la esquina.", en: "Curved sofas and a green armchair, next to the corner glass." },
      fotos: [{ arq: "showroom/estar.jpg", w: 1800, h: 1010, alt: { pt: "Estar do Espaço Reserva Mariscal", es: "Estar del Espacio Reserva Mariscal", en: "Lounge of Espaço Reserva Mariscal" } }] },
    { id: "recepcao", p: [4.19, 3.64, .85], area: [2.8, 5.45, 2.1, 5], ver: [-60, 130],
      nome: { pt: "Recepção", es: "Recepción", en: "Reception" },
      texto: { pt: "Mesa de tampo claro com cinco cadeiras, logo depois da entrada.", es: "Mesa de tapa clara con cinco sillas, justo después de la entrada.", en: "A light-top table with five chairs, right after the entrance." },
      fotos: [{ arq: "showroom/recepcao.jpg", w: 1800, h: 1010, alt: { pt: "Recepção do Espaço Reserva Mariscal", es: "Recepción del Espacio Reserva Mariscal", en: "Reception of Espaço Reserva Mariscal" } }] },
    { id: "escritorio", p: [1.2, 1.62, .8], area: [.2, 2.55, .15, 3.52], ver: [-60, 50],
      nome: { pt: "Escritório", es: "Oficina", en: "Office" }, medida: { pt: "2,35 x 3,37 m", es: "2,35 x 3,37 m", en: "2.35 x 3.37 m" },
      texto: { pt: "Mesa redonda com quatro cadeiras e tela na parede.", es: "Mesa redonda con cuatro sillas y pantalla en la pared.", en: "A round table with four chairs and a screen on the wall." },
      fotos: [{ arq: "showroom/escritorio.jpg", w: 1800, h: 1010, alt: { pt: "Escritório do Espaço Reserva Mariscal", es: "Oficina del Espacio Reserva Mariscal", en: "Office of Espaço Reserva Mariscal" } }] },
    { id: "copa", p: [1.6, 4.9, .5], area: [.2, 2.59, 3.67, 6.39], ver: [80, 245],
      nome: { pt: "Copa", es: "Office de café", en: "Coffee bar" },
      texto: { pt: "Bancada clara com pia, armários de madeira e máquina de café.", es: "Mesada clara con pileta, muebles de madera y máquina de café.", en: "A light counter with a sink, wooden cabinets and a coffee machine." },
      fotos: [{ arq: "showroom/copa.jpg", w: 1800, h: 1010, alt: { pt: "Copa do Espaço Reserva Mariscal", es: "Office de café del Espacio Reserva Mariscal", en: "Coffee bar of Espaço Reserva Mariscal" } }] },
    { id: "lavabo", p: [1.2, 7.5, .5], area: [.2, 2.55, 6.62, 8.32], ver: [-130, -30],
      nome: { pt: "Lavabo", es: "Toilette", en: "Powder room" }, medida: { pt: "2,35 x 1,70 m", es: "2,35 x 1,70 m", en: "2.35 x 1.70 m" },
      texto: { pt: "Bancada clara, barras de apoio e piso de porcelanato claro.", es: "Mesada clara, barras de apoyo y piso de porcelanato claro.", en: "A light counter, grab bars and a light porcelain floor." },
      fotos: [{ arq: "showroom/lavabo.jpg", w: 1350, h: 1800, alt: { pt: "Lavabo do Espaço Reserva Mariscal", es: "Toilette del Espacio Reserva Mariscal", en: "Powder room of Espaço Reserva Mariscal" } }] },
    { id: "sala-1", p: [3.72, 7.3, .85], area: [2.7, 4.75, 5.72, 8.32], ver: [-60, 45],
      nome: { pt: "Sala 1", es: "Sala 1", en: "Room 1" },
      texto: { pt: "Mesa com três cadeiras e tela na parede.", es: "Mesa con tres sillas y pantalla en la pared.", en: "A desk with three chairs and a screen on the wall." },
      fotos: [{ arq: "showroom/sala-1.jpg", w: 1800, h: 1010, alt: { pt: "Sala 1 do Espaço Reserva Mariscal", es: "Sala 1 del Espacio Reserva Mariscal", en: "Room 1 of Espaço Reserva Mariscal" } }] },
    { id: "sala-2", p: [5.92, 7.3, .85], area: [4.9, 6.94, 5.72, 8.32], ver: [-60, 45],
      nome: { pt: "Sala 2", es: "Sala 2", en: "Room 2" },
      texto: { pt: "Mesa com três cadeiras e tela na parede.", es: "Mesa con tres sillas y pantalla en la pared.", en: "A desk with three chairs and a screen on the wall." },
      fotos: [{ arq: "showroom/sala-2.jpg", w: 1800, h: 1010, alt: { pt: "Sala 2 do Espaço Reserva Mariscal", es: "Sala 2 del Espacio Reserva Mariscal", en: "Room 2 of Espaço Reserva Mariscal" } }] },
    { id: "reuniao", p: [8.6, 6.55, .85], area: [7.09, 10.09, 4.27, 8.32], ver: [-60, 100],
      nome: { pt: "Sala de reunião", es: "Sala de reuniones", en: "Meeting room" }, medida: { pt: "3,00 x 4,05 m", es: "3,00 x 4,05 m", en: "3.00 x 4.05 m" },
      texto: { pt: "Mesa para oito pessoas e tela na parede.", es: "Mesa para ocho personas y pantalla en la pared.", en: "A table for eight and a screen on the wall." },
      fotos: [{ arq: "showroom/reuniao.jpg", w: 1800, h: 1010, alt: { pt: "Sala de reunião do Espaço Reserva Mariscal", es: "Sala de reuniones del Espacio Reserva Mariscal", en: "Meeting room of Espaço Reserva Mariscal" } }] }
  ],
  textos: Object.assign({}, window.DENTRO_302.textos, {
    toque: { pt: "Toque num número para ver o ambiente.", es: "Toca un número para ver el ambiente.", en: "Tap a number to see the room." },
    inteiro: { pt: "Ver o espaço", es: "Ver el espacio", en: "See the space" },
    comodos: { pt: "Ambientes", es: "Ambientes", en: "Rooms" },
    legenda: { pt: "Imagem ilustrativa.", es: "Imagen ilustrativa.", en: "Illustrative image." },
    nota: { pt: "Imagem ilustrativa.", es: "Imagen ilustrativa.", en: "Illustrative image." },
    palco: { pt: "Espaço Reserva Mariscal visto de cima, mobiliado, previsão 2027. Use as setas para girar, mais e menos para aproximar e Esc para voltar.", es: "Espacio Reserva Mariscal visto desde arriba, amueblado, previsto para 2027. Usa las flechas para girar, más y menos para acercar y Esc para volver.", en: "Espaço Reserva Mariscal seen from above, furnished, expected in 2027. Use the arrow keys to rotate, plus and minus to zoom and Esc to go back." }
  })
};

/* =====================================================================
   UNIDADES SEM MOBÍLIA: 308 (408 igual), 309 (409 igual, espelho do 308), 301 (401 e 501 iguais), 601 e 603.
   Só aparecem no site quando o número está em DENTRO_LIGADAS, no começo deste arquivo.
   Imagens em img/araucaria/dentro/<planta>/: quadros gNNN.webp a cada 6 graus, zNNN.webp maiores e as fotos dos cômodos em jpg.
   O 309 e o 409 usam a pasta do 308: o motor vira a imagem (espelhado: true), inclusive as fotos.
   Uma foto que não possa ser virada leva espelha: false em FOTO.
   ===================================================================== */
(function () {
  "use strict";
  const t = (pt, es, en) => ({ pt, es, en });

  /* >>> medidas finais do 3D. É a única parte com números de câmera.
     camera = a mesma dos quadros. caixa = [x0, x1, y0, y1, z0, z1] do que aparece, folgada, para nada encostar na borda. chao = [x0, x1, y0, y1, z] da sombra. giros = os que têm zNNN.webp.
     c = cômodos: p = lugar do número, area = [x0, x1, y0, y1], ver = de que giro até que giro o cômodo fica à vista.
     Fontes: vazio1_monta.py, vazio2_monta.py, cob601_monta.py, cob603_monta.py e os arquivos de medidas, em 27/12/2026. */
  const TEC = {
    "308": {
      camera: { alt: 52, dist: 24, lente: 70, sensor: 36, alvo: [4.705, 1.8, -.1] }, caixa: [-.2, 9.61, -.75, 4.25, -.25, 1.35], chao: [-.2, 9.61, -.15, 4.25, -.25], giro: 24, giroEmPe: 66, giros: [24, 42, 60, 66],
      c: {
        "sala": { p: [3.9, 1.6, .1], area: [2.45, 5.2, 0, 2.9], ver: [-60, 75] },
        "cozinha": { p: [1.3, 3.1, .1], area: [0, 2.45, 2.1, 4.1], ver: [-40, 75] },
        "sacada": { p: [1.5, 1.1, .1], area: [0, 2.28, -.15, 1.95], ver: [-40, 60] },
        "quarto": { p: [7.4, 1.4, .1], area: [5.35, 9.4, 0, 2.75], ver: [-60, 75] },
        "banheiro": { p: [7.9, 3.5, .1], area: [7, 9.4, 2.9, 4.1], ver: [-60, 75] }
      }
    },
    "301": {
      camera: { alt: 52, dist: 28.4, lente: 70, sensor: 36, alvo: [3.4, 5, -.3] }, caixa: [-1.41, 7.55, -.5, 10.55, -.4, 1.4], chao: [-.2, 7.38, -.45, 10.15, -.25], giro: 24, giroEmPe: 24, giros: [24, 60, 108, 144],
      c: {
        "sala": { p: [1.8, 4, .1], area: [0, 3.6, 2.15, 5.9], ver: [-60, 75] },
        "cozinha": { p: [1.2, 7, .1], area: [0, 3.6, 5.6, 8.05], ver: [-60, 75] },
        "sacada": { p: [2.17, .95, .1], area: [0, 3.6, -.15, 2], ver: [-60, 60] },
        "suite-frente": { p: [5.32, 1.62, .1], area: [3.75, 6.9, 0, 5], ver: [-60, 110] },
        "banheiro-frente": { p: [5.9, 4.2, .1], area: [4.9, 6.9, 3.4, 5], ver: [-60, 110] },
        "lavabo": { p: [5.6, 5.75, .1], area: [4.9, 6.3, 5.15, 6.35], ver: [-60, 110] },
        "suite-lateral": { p: [5.32, 8.1, .1], area: [3.75, 6.9, 6.5, 9.7], ver: [-60, 110] },
        "banheiro-lateral": { p: [2.62, 8.95, .1], area: [1.65, 3.6, 8.2, 9.7], ver: [-60, 110] }
      }
    },
    "601": {
      camera: { alt: 52, dist: 34, lente: 70, sensor: 36, alvo: [4.86, 2.85, -.3] }, caixa: [-1.15, 10.86, -2.46, 8.15, -.27, 1.5], chao: [-.2, 10.86, -2.46, 8.1, -.25], giro: 24, giroEmPe: 24, giros: [24, 60, 108, 144],
      c: {
        "spa": { p: [9.45, -1.04, .8], area: [8.3, 10.41, -2, .07], ver: [-60, 110] },
        "terraco": { p: [4.6, -1.05, .1], area: [0, 8.3, -2, -.15], ver: [-60, 60] },
        "terraco-lateral": { p: [9.5, 4.6, .1], area: [8.56, 10.41, .07, 7.72], ver: [0, 130] },
        "sala": { p: [2.8, 2.1, .1], area: [0, 4.7, 0, 4.35], ver: [-60, 75] },
        "jantar": { p: [1.35, 5.9, .1], area: [0, 2.7, 4.35, 7.72], ver: [-60, 75] },
        "suite-frente": { p: [6.65, 1.5, .1], area: [4.85, 8.41, 0, 3], ver: [-60, 110] },
        "banheiro-frente": { p: [7.3, 3.75, .1], area: [6.06, 8.41, 3.15, 4.35], ver: [-60, 110] },
        "suite-lateral": { p: [6.7, 6.1, .1], area: [4.95, 8.41, 4.5, 7.72], ver: [-60, 110] },
        "banheiro-lateral": { p: [3.8, 6.8, .1], area: [2.86, 4.8, 5.87, 7.72], ver: [-60, 75] },
        "lavabo": { p: [3.8, 5.1, .1], area: [2.86, 4.8, 4.5, 5.72], ver: [-60, 75] }
      }
    },
    "603": {
      camera: { alt: 52, dist: 30.4, lente: 70, sensor: 36, alvo: [4.65, 2.1, -.3] }, caixa: [-.25, 9.6, -2.44, 6.5, -.25, 1.35], chao: [-.25, 9.55, -2.44, 6.35, -.25], giro: 24, giroEmPe: 24, giros: [24, 60, 108, 144],
      c: {
        "spa": { p: [7.74, -1.08, .8], area: [6.6, 9.35, -2, -.15], ver: [-60, 75] },
        "terraco": { p: [3.2, -1.1, .1], area: [0, 6.6, -2, -.15], ver: [-60, 60] },
        "sala": { p: [1.65, 1.95, .1], area: [0, 3.35, 0, 4.05], ver: [-60, 75] },
        "cozinha": { p: [2.6, 5.25, .1], area: [1, 4.6, 4.05, 6.35], ver: [-60, 75] },
        "dormitorio": { p: [4.8, 1.75, .1], area: [3.5, 6.1, 0, 3.5], ver: [-60, 75] },
        "banheiro-social": { p: [7, 5.4, .1], area: [6.1, 8, 4.7, 6.35], ver: [-60, 75] },
        "suite": { p: [7.8, 1.75, .1], area: [6.25, 9.35, 0, 3.5], ver: [-60, 75] },
        "banheiro-suite": { p: [8.75, 4.9, .1], area: [8.15, 9.35, 3.65, 6.2], ver: [-60, 75] }
      }
    }
  };
  /* tamanho das fotos em px (nome do arquivo = [largura, altura]) */
  const FOTO = { padrao: { w: 1800, h: 1125 }, "308/sacada": { w: 1350, h: 1800 }, "308/banheiro": { w: 1350, h: 1800 }, "301/banheiro-frente": { w: 1350, h: 1800 }, "301/banheiro-lateral": { w: 1350, h: 1800 }, "301/lavabo": { w: 1350, h: 1800 },
    "601/churrasqueira": { w: 1800, h: 1188 }, "601/banheiro-frente": { w: 1350, h: 1800 }, "601/banheiro-lateral": { w: 1350, h: 1800 }, "601/lavabo": { w: 1350, h: 1800 }, "603/spa": { w: 1800, h: 1188 }, "603/spa-terraco": { w: 1440, h: 1800 }, "603/suite-spa": { w: 1440, h: 1800 }, "603/banheiro-suite": { w: 1350, h: 1800 }, "603/banheiro-social": { w: 1350, h: 1800 } };
  /* <<< FIM DOS NÚMEROS DE CÂMERA */

  const vaso = t("Entregue com vaso e com piso de porcelanato claro.", "Se entrega con inodoro y con piso de porcelanato claro.", "Delivered with a toilet and a light porcelain floor.");
  const SALA = t("Sala", "Living", "Living room"), COZ = t("Cozinha", "Cocina", "Kitchen"), SAC = t("Sacada", "Balcón", "Balcony"), LAV = t("Lavabo", "Toilette", "Guest washroom");
  const SF = t("Suíte da frente", "Suite del frente", "Front suite"), BF = t("Banheiro da frente", "Baño del frente", "Front bathroom"), SL = t("Suíte lateral", "Suite lateral", "Side suite"), BL = t("Banheiro lateral", "Baño lateral", "Side bathroom");
  const SPA = t("Terraço com spa", "Terraza con spa", "Terrace with spa"), TER = t("Terraço", "Terraza", "Terrace");
  const spaTx = t("Spa privativo sobre o deck, entregue com a cobertura.", "Spa privado sobre el deck, que se entrega con el penthouse.", "A private spa on the deck, delivered with the penthouse.");
  const m2 = (n, pt, es, en) => t(n + " m²" + (pt || ""), n + " m²" + (es || ""), n.replace(",", ".") + " m²" + (en || ""));
  const coz = [" com a cozinha", " con la cocina", " with the kitchen"];
  // cada cômodo: [id, nome, medida escrita na planta, texto, fotos (sem elas, o próprio id)]
  const PLANTA = {
    "308": {
      tipo: t("Apartamento de 1 dormitório", "Departamento de 1 dormitorio", "1-bedroom apartment"),
      comodos: [
        ["sala", SALA, m2("18,11", ...coz), t("Integrada à cozinha, com janela até o chão e piso de porcelanato.", "Integrado a la cocina, con ventana hasta el piso y piso de porcelanato.", "Open to the kitchen, with a full-height window and a porcelain floor.")],
        ["cozinha", COZ, null, t("Aberta para a sala, com a sacada logo ao lado.", "Abierta al living, con el balcón justo al lado.", "Open to the living room, with the balcony right next to it.")],
        ["sacada", SAC, m2("3,76"), t("Com churrasqueira e porta de vidro para a cozinha.", "Con parrilla y puerta de vidrio hacia la cocina.", "With a barbecue and a glass door to the kitchen.")],
        ["quarto", t("Quarto", "Dormitorio", "Bedroom"), m2("11,09"), t("Piso vinílico e espaço para cama de casal e guarda-roupa.", "Piso vinílico y espacio para cama matrimonial y placard.", "Vinyl floor and room for a double bed and a wardrobe.")],
        ["banheiro", t("Banheiro", "Baño", "Bathroom"), m2("2,87"), vaso]
      ]
    },
    "301": {
      tipo: t("Apartamento de 2 suítes", "Departamento de 2 suites", "2-suite apartment"),
      comodos: [
        ["sala", SALA, m2("21,30", ...coz), t("Sala, jantar e cozinha no mesmo ambiente, com piso de porcelanato.", "Living, comedor y cocina en un mismo ambiente, con piso de porcelanato.", "Living, dining and kitchen in one room, with a porcelain floor.")],
        ["cozinha", COZ, null, t("Aberta para a sala, com a área de serviço logo ao lado.", "Abierta al living, con el lavadero justo al lado.", "Open to the living room, with the laundry area right next to it.")],
        ["sacada", SAC, m2("6,80"), t("Com churrasqueira e porta de vidro para a sala.", "Con parrilla y puerta de vidrio hacia el living.", "With a barbecue and a glass door to the living room.")],
        ["suite-frente", SF, m2("12,00"), t("Piso vinílico e janela para a frente do prédio.", "Piso vinílico y ventana hacia el frente del edificio.", "Vinyl floor and a window facing the front of the building.")],
        ["banheiro-frente", BF, t("2,00 x 1,60 m", "2,00 x 1,60 m", "2.00 x 1.60 m"), vaso],
        ["lavabo", LAV, t("1,40 x 1,20 m", "1,40 x 1,20 m", "1.40 x 1.20 m"), vaso],
        ["suite-lateral", SL, m2("10,08"), t("Piso vinílico e janela até o chão, voltada para a lateral do prédio.", "Piso vinílico y ventana hasta el piso, hacia el lateral del edificio.", "Vinyl floor and a full-height window facing the side of the building.")],
        ["banheiro-lateral", BL, m2("2,92"), vaso]
      ]
    },
    "601": {
      cob: true, tipo: t("Cobertura com 2 suítes", "Penthouse con 2 suites", "2-suite penthouse"),
      comodos: [
        ["spa", SPA, null, spaTx],
        ["terraco", TER, m2("33,35", " no total", " en total", " in total"), t("Com churrasqueira, na frente da cobertura, e saída pela sala e pela suíte.", "Con parrilla, al frente del penthouse, y salida desde el living y la suite.", "With a barbecue, along the front of the penthouse, open to the living room and the suite."), ["terraco", "churrasqueira"]],
        ["terraco-lateral", t("Terraço lateral", "Terraza lateral", "Side terrace"), null, t("Continua pela lateral, até a porta da segunda suíte.", "Sigue por el lateral, hasta la puerta de la segunda suite.", "It continues along the side, up to the door of the second suite.")],
        ["sala", SALA, m2("29,49", " com jantar e cozinha", " con comedor y cocina", " with dining and kitchen"), t("Porta de vidro larga para o terraço e piso de porcelanato.", "Puerta de vidrio amplia a la terraza y piso de porcelanato.", "A wide glass door to the terrace and a porcelain floor."), ["sala", "sala-2"]],
        ["jantar", t("Jantar", "Comedor", "Dining"), null, t("Ao lado da entrada e do lavabo, no mesmo ambiente da sala.", "Junto a la entrada y al toilette, en el mismo ambiente del living.", "Next to the entrance and the guest washroom, in the same room as the living area."), []],
        ["suite-frente", SF, m2("10,65"), t("Porta de vidro para o terraço.", "Puerta de vidrio a la terraza.", "A glass door to the terrace.")],
        ["banheiro-frente", BF, m2("2,82"), vaso],
        ["suite-lateral", SL, m2("11,04"), t("Porta de vidro para o terraço lateral.", "Puerta de vidrio a la terraza lateral.", "A glass door to the side terrace.")],
        ["banheiro-lateral", BL, m2("3,60"), vaso],
        ["lavabo", LAV, m2("2,34"), vaso]
      ]
    },
    "603": {
      cob: true, tipo: t("Cobertura com suíte e dormitório", "Penthouse con suite y dormitorio", "Penthouse with a suite and a bedroom"),
      comodos: [
        ["spa", SPA, null, spaTx, ["spa", "spa-terraco"]],
        ["terraco", TER, m2("16,96", " no total", " en total", " in total"), t("Com churrasqueira e saída pela sala e pelo dormitório.", "Con parrilla y salida desde el living y el dormitorio.", "With a barbecue, open to the living room and the bedroom."), ["terraco", "churrasqueira"]],
        ["sala", SALA, m2("21,59", ...coz), t("Porta de vidro para o terraço e piso de porcelanato.", "Puerta de vidrio a la terraza y piso de porcelanato.", "A glass door to the terrace and a porcelain floor.")],
        ["cozinha", COZ, null, t("Aberta para a sala, com a área de serviço logo ao lado.", "Abierta al living, con el lavadero justo al lado.", "Open to the living room, with the laundry area right next to it.")],
        ["dormitorio", t("Dormitório", "Dormitorio", "Bedroom"), m2("9,10"), t("Porta de vidro para o terraço.", "Puerta de vidrio a la terraza.", "A glass door to the terrace.")],
        ["banheiro-social", t("Banheiro social", "Baño social", "Main bathroom"), m2("3,02"), vaso],
        ["suite", t("Suíte", "Suite", "Suite"), m2("10,85"), t("Janela voltada para o spa.", "Ventana hacia el spa.", "A window overlooking the spa."), ["suite", "suite-spa"]],
        ["banheiro-suite", t("Banheiro da suíte", "Baño de la suite", "Suite bathroom"), m2("3,06"), vaso]
      ]
    }
  };
  const FNOME = { "churrasqueira": t("Churrasqueira", "Parrilla", "Barbecue"), "sala-2": t("Sala e terraço", "Living y terraza", "Living room and terrace"), "spa-terraco": t("Spa e terraço", "Spa y terraza", "Spa and terrace"), "suite-spa": t("Spa visto da suíte", "Spa visto desde la suite", "Spa seen from the suite") };

  function unidade(un, planta, espelhado) {
    const P = PLANTA[planta], K = TEC[planta], c = !!P.cob, N = c ? t("Cobertura " + un, "Penthouse " + un, "Penthouse " + un) : t("Apartamento " + un, "Departamento " + un, "Apartment " + un);
    const alt = n => { const fora = /^(Terraço|Spa|Churrasqueira)/.test(n.pt); return t(n.pt + (c ? " da " : " do ") + un + (fora ? "" : ", sem mobília"), n.es + " del " + un + (fora ? "" : ", sin muebles"), n.en + " of " + un + (fora ? "" : ", unfurnished")) };
    window["DENTRO_" + un] = {
      id: un, numero: un, nome: un, aviso: t("Disponível", "Disponible", "Available"), tipo: P.tipo, planta, espelhado: !!espelhado,
      quadros: { pasta: planta + "/g", fim: ".webp", passo: 6, grande: planta + "/z", giros: K.giros },
      camera: K.camera, caixa: K.caixa, chao: K.chao, giro: K.giro, giroEmPe: K.giroEmPe, sombra: true,
      comodos: P.comodos.map(([id, nome, medida, texto, fotos]) => Object.assign({ id, nome, texto }, medida ? { medida } : {}, K.c[id], {
        fotos: (fotos || [id]).map(f => Object.assign({ arq: planta + "/" + f + ".jpg", alt: alt(FNOME[f] || nome) }, FOTO.padrao, FOTO[planta + "/" + f]))
      })),
      textos: Object.assign({}, window.DENTRO_302.textos, c ? { inteiro: t("Ver a cobertura", "Ver el penthouse", "See the penthouse") } : {}, {
        legenda: t("Imagem ilustrativa, sem mobília.", "Imagen ilustrativa, sin muebles.", "Illustrative image, unfurnished."),
        nota: c ? t("Cobertura mostrada sem mobília. Imagem ilustrativa.", "Penthouse mostrado sin muebles. Imagen ilustrativa.", "Penthouse shown unfurnished. Illustrative image.")
          : t("Apartamento mostrado sem mobília. Imagem ilustrativa.", "Departamento mostrado sin muebles. Imagen ilustrativa.", "Apartment shown unfurnished. Illustrative image."),
        palco: t(N.pt + (c ? " vista" : " visto") + " de cima, disponível, sem mobília. Use as setas para girar, mais e menos para aproximar e Esc para voltar.", N.es + " visto desde arriba, disponible, sin muebles. Usa las flechas para girar, más y menos para acercar y Esc para volver.", N.en + " seen from above, available, unfurnished. Use the arrow keys to rotate, plus and minus to zoom and Esc to go back.")
      })
    };
  }
  unidade("308", "308"); unidade("408", "308"); unidade("309", "308", true); unidade("409", "308", true);
  unidade("301", "301"); unidade("401", "301"); unidade("501", "301"); unidade("601", "601"); unidade("603", "603");
})();
