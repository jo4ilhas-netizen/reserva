/* =====================================================================
   Tradução das páginas de empreendimento (ES / EN).
   Cada linha: "texto em português": ["español", "English"].
   O texto em português precisa ser IGUAL ao que aparece na página.
   O idioma é o mesmo escolhido na página inicial (rm-lang).
   ===================================================================== */
(function(){
const D = {
  /* evolução da obra do Araucária (títulos, status e nomes fixos das etapas) */
  "Evolução da obra":["Evolución de la obra","Construction progress"],"Onde a obra está.":["Dónde está la obra.","Where the build stands."],"Escolha o mês":["Elige el mes","Choose the month"],
  "Concluída":["Concluida","Completed"],"Em andamento":["En curso","In progress"],"A iniciar":["Por iniciar","Not started"],"hoje":["hoy","today"],"realizado":["realizado","done"],"previsto":["previsto","planned"],
  "Canteiro, terraplanagem e fundações":["Obrador, movimiento de suelos y fundaciones","Site setup, earthworks and foundations"],"Estrutura":["Estructura","Structure"],"Alvenaria":["Mampostería","Masonry"],"Instalações e reboco interno":["Instalaciones y revoque interior","Building services and interior plaster"],"Impermeabilização e contrapiso":["Impermeabilización y contrapiso","Waterproofing and screed"],"Revestimentos, gesso e pintura interna":["Revestimientos, yeso y pintura interior","Finishes, plaster and interior paint"],"Fachadas, esquadrias e telhado":["Fachadas, aberturas y techo","Facades, windows and roof"],"Portas e vasos sanitários":["Puertas y sanitarios","Doors and sanitary ware"],"Paisagismo, mobiliário da área social e limpeza final":["Paisajismo, mobiliario del área social y limpieza final","Landscaping, common-area furniture and final clean"],"Entrega das chaves":["Entrega de llaves","Key handover"],"Chaves":["Llaves","Keys"],"A Praia de Mariscal":["La Playa de Mariscal","Mariscal Beach"],"Páginas das unidades":["Páginas de las unidades","Unit pages"],"A araucária":["La araucaria","The araucaria"],
  /* textos da obra que mudam a cada atualização (destaque e prazos das etapas, js/dados.js) */
  "A laje reduzida, que forma o teto da cobertura, foi concretada em 18/12/2026. O tipo 02 está com a alvenaria concluída, o tipo 01 já tem as instalações feitas e em janeiro começa a estrutura da caixa d’água.":["La losa reducida, que forma el techo del penthouse, se hormigonó el 18/12/2026. El piso tipo 02 tiene la mampostería terminada, el tipo 01 ya tiene las instalaciones hechas y en enero empieza la estructura del tanque de agua.","The reduced slab that forms the penthouse roof was poured on 18 Dec 2026. Masonry on standard floor 02 is finished, floor 01 already has its building services in place, and work on the water tank structure starts in January."],
  "mai a out/2025":["may a oct/2025","May to Oct 2025"],"ago/2025 a fev/2027 · laje reduzida concretada em 18/12":["ago/2025 a feb/2027 · losa reducida hormigonada el 18/12","Aug 2025 to Feb 2027 · reduced slab poured on 18 Dec"],"abr/2026 a abr/2027 · tipo 02 concluído":["abr/2026 a abr/2027 · tipo 02 terminado","Apr 2026 to Apr 2027 · floor 02 finished"],"jun/2026 a mai/2027 · instalações do tipo 01 concluídas":["jun/2026 a may/2027 · instalaciones del tipo 01 terminadas","Jun 2026 to May 2027 · floor 01 services finished"],"jan a ago/2027":["ene a ago/2027","Jan to Aug 2027"],"mar a nov/2027":["mar a nov/2027","Mar to Nov 2027"],"abr/2027 a jun/2028":["abr/2027 a jun/2028","Apr 2027 to Jun 2028"],"dez/2027 a fev/2028":["dic/2027 a feb/2028","Dec 2027 to Feb 2028"],"mai a jul/2028":["may a jul/2028","May to Jul 2028"],"set/2028":["sep/2028","Sep 2028"],
  /* identidade do Reserva Mariscal e blocos Conheça também */
  "Praia de Mariscal · Bombinhas":["Playa de Mariscal · Bombinhas","Mariscal Beach · Bombinhas"],
  "Pronto para morar, na Praia de Mariscal":["Listo para vivir, en la Playa de Mariscal","Ready to move in, at Mariscal Beach"],
  "Seu refúgio para chamar de lar, perto do mar.":["Tu refugio para llamar hogar, cerca del mar.","A place to call home, close to the sea."],
  "Quatorze apartamentos a 150 metros do mar.":["Catorce departamentos a 150 metros del mar.","Fourteen apartments 150 metres from the sea."],
  "Da porta do prédio à areia, 2 minutos a pé.":["De la puerta del edificio a la arena, 2 minutos a pie.","From the front door to the sand, a 2-minute walk."],
  "Entregue antes do prazo, com habite⁠-⁠se e matrícula individualizada.":["Entregado antes del plazo, con certificado de habitabilidad (habite⁠-⁠se) y matrícula individual de cada unidad.","Delivered ahead of schedule, with occupancy permit and individual title deeds."],
  "Conheça também":["Conoce también","Also discover"],
  "O segundo prédio da Reserva Mariscal Empreendimentos, na Avenida Araucária, no Canto Grande. Em obra, com entrega em 2028.":["El segundo edificio de Reserva Mariscal Empreendimentos, en la Avenida Araucária, en Canto Grande. En obra, con entrega en 2028.","The second building by Reserva Mariscal Empreendimentos, on Avenida Araucária in Canto Grande. Under construction, delivery in 2028."],
  "Ver o Reserva Araucária":["Ver el Reserva Araucária","See Reserva Araucária"],
  "O primeiro prédio da Reserva Mariscal Empreendimentos, na Rua Andaluzita, a 150 metros da Praia de Mariscal. Entregue em 2023, pronto para morar.":["El primer edificio de Reserva Mariscal Empreendimentos, en la Rua Andaluzita, a 150 metros de la Playa de Mariscal. Entregado en 2023, listo para vivir.","The first building by Reserva Mariscal Empreendimentos, on Rua Andaluzita, 150 metres from Mariscal Beach. Delivered in 2023, ready to move in."],
  "Ver o Reserva Mariscal":["Ver el Reserva Mariscal","See Reserva Mariscal"],
  "Praia de Mariscal vista do alto":["Playa de Mariscal vista desde lo alto","Mariscal Beach from above"],
  "Fachada do Reserva Araucária, no Canto Grande":["Fachada del Reserva Araucária, en Canto Grande","Reserva Araucária facade, in Canto Grande"],
  "Fachada do Reserva Mariscal, na Praia de Mariscal":["Fachada del Reserva Mariscal, en la Playa de Mariscal","Reserva Mariscal facade, at Mariscal Beach"],
  /* ensaio por ambiente, galeria do Reserva Mariscal */
  "Sete ambientes do Reserva Mariscal fotografados como estão hoje, da cobertura 302 às áreas comuns. A cobertura foi decorada pelo escritório da arquiteta Fernanda Consonni e está à venda.":["Siete ambientes del Reserva Mariscal fotografiados tal como están hoy, del penthouse 302 a las áreas comunes. El penthouse fue decorado por el estudio de la arquitecta Fernanda Consonni y está a la venta.","Seven spaces at Reserva Mariscal photographed as they are today, from penthouse 302 to the common areas. The penthouse was decorated by architect Fernanda Consonni's studio and is for sale."],
  "unidades no prédio":["unidades en el edificio","units in the building"],
  "Rua Andaluzita, 439":["Rua Andaluzita, 439","Rua Andaluzita, 439"],"A chegada":["La llegada","Arrival"],
  "Porta de madeira, revestimento claro e rampa de acesso na entrada do prédio.":["Puerta de madera, revestimiento claro y rampa de acceso en la entrada del edificio.","Wooden door, light cladding and an access ramp at the building entrance."],
  "Cobertura 302":["Penthouse 302","Penthouse 302"],"A mesa diante da mata":["La mesa frente al bosque","A table facing the forest"],"Pronto, decorado e com curadoria 4 Elementos.":["Listo, decorado y con curaduría de 4 Elementos.","Ready, decorated and curated by 4 Elementos."],
  "Living, jantar e cozinha num só ambiente. Quando a esquadria de alumínio se abre por inteiro, a mesa passa a fazer parte do terraço.":["Living, comedor y cocina en un solo ambiente. Cuando la carpintería de aluminio se abre por completo, la mesa pasa a ser parte de la terraza.","Living, dining and kitchen in a single space. When the aluminium frame slides fully open, the table becomes part of the terrace."],
  "A suíte":["La suite","The suite"],"Cabeceira de palhinha, piso vinílico amadeirado e armário com nichos abertos.":["Cabecera de esterilla, piso vinílico símil madera y placard con nichos abiertos.","Cane headboard, wood-look vinyl floor and a wardrobe with open shelving."],
  "O terraço":["La terraza","The terrace"],"Mesa ao ar livre, hidromassagem com deck de madeira e a mata à frente.":["Mesa al aire libre, hidromasaje con deck de madera y el bosque enfrente.","Outdoor table, hot tub on a wooden deck and the forest ahead."],
  "Térreo":["Planta baja","Ground floor"],"O salão gourmet":["El salón gourmet","The gourmet lounge"],
  "Mesa longa com banco estofado, ilha de madeira e cozinha com churrasqueira, aberta para o deck.":["Mesa larga con banco tapizado, isla de madera y cocina con parrilla, abierta al deck.","Long table with an upholstered bench, wooden island and a kitchen with barbecue, open to the deck."],
  "Deck e piscina":["Deck y piscina","Deck and pool"],"Do salão gourmet até a piscina, deck de madeira e parede de pedra.":["Del salón gourmet a la piscina, deck de madera y pared de piedra.","From the gourmet lounge to the pool, a wooden deck and a stone wall."],
  "Áreas comuns":["Áreas comunes","Common areas"],"Decorado 202":["Decorado 202","Show unit 202"],"Remos de madeira na parede da sala de jantar do 202, decorado e já vendido.":["Remos de madera en la pared del comedor del 202, decorado y ya vendido.","Wooden oars on the dining room wall of unit 202, decorated and already sold."],"Remos de madeira na parede da sala de jantar do apartamento 202 decorado":["Remos de madera en la pared del comedor del departamento 202 decorado","Wooden oars on the dining room wall of the decorated unit 202"],"Os detalhes":["Los detalles","The details"],"Remos de madeira na parede da sala de jantar.":["Remos de madera en la pared del comedor.","Wooden oars on the dining room wall."],"Remos de madeira pendurados na parede da sala de jantar de um apartamento decorado":["Remos de madera colgados en la pared del comedor de un apartamento decorado","Wooden oars hanging on the dining room wall of a decorated apartment"],"O salão de jogos":["El salón de juegos","The games room"],
  "Mesa de sinuca e cozinha integrada, com mobiliário da 4 Elementos.":["Mesa de pool y cocina integrada, con mobiliario de 4 Elementos.","Pool table and open kitchen, furnished by 4 Elementos."],
  /* topo e menu */
  "Disponibilidade":["Disponibilidad","Availability"],"Fotos":["Fotos","Photos"],"Vídeos":["Videos","Videos"],"Localização":["Ubicación","Location"],
  /* faixa de atalhos, link da abertura e nome do tipo no espelho (dez/2026) */
  "Contato":["Contacto","Contact"],"Nesta página":["En esta página","On this page"],"Escolher minha unidade":["Elegir mi unidad","Choose my unit"],
  "Apartamento":["Departamento","Apartment"],"Apartamentos":["Departamentos","Apartments"],"Apto.":["Depto.","Apt."],"Outras unidades":["Otras unidades","Other units"],
  "Falar com o comercial":["Hablar con ventas","Talk to sales"],"Início":["Inicio","Home"],"Empreendimentos":["Emprendimientos","Residences"],
  "Pronto para morar":["Listo para vivir","Ready to move in"],"Em obras · entrega set/2028":["En obra · entrega sep/2028","Under construction · delivery Sep 2028"],
  "Entre dois mares, a três minutos da praia.":["Entre dos mares, a tres minutos de la playa.","Between two seas, three minutes from the beach."],
  /* frases da marca Reserva Araucária */
  "Eu sou o tempo vivo nas coisas quietas.":["Soy el tiempo vivo en las cosas quietas.","I am the time alive in quiet things."],
  "Tenho raízes que não se veem, mas sustentam tudo o que virá.":["Tengo raíces que no se ven, pero sostienen todo lo que vendrá.","My roots are out of sight, yet they hold all that is to come."],
  "Cresço em direção à luz, mesmo quando ela parece distante.":["Crezco hacia la luz, aun cuando parece lejana.","I grow toward the light, even when it seems far away."],
  "A araucária dá nome ao prédio e à avenida. Árvore do sul do Brasil, cresce devagar e vive séculos.":["La araucaria da nombre al edificio y a la avenida. Árbol del sur de Brasil, crece despacio y vive siglos.","The araucaria gives its name to the building and the avenue. A tree of southern Brazil, it grows slowly and lives for centuries."],
  /* números */
  "até a areia":["hasta la arena","to the sand"],"unidades, apenas":["unidades, solamente","units only"],"apartamentos decorados":["departamentos decorados","decorated apartments"],"entregue":["entregado","delivered"],
  "mares, um de cada lado":["mares, uno a cada lado","seas, one on each side"],"a pé da praia":["a pie de la playa","walk to the beach"],"pavimentos, edifício boutique":["pisos, edificio boutique","floors, boutique building"],"entrega prevista":["entrega prevista","expected delivery"],
  /* ficha */
  "Dormitórios":["Dormitorios","Bedrooms"],"1 dormitório":["1 dormitorio","1 bedroom"],"Obra":["Obra","Construction"],"Unidades":["Unidades","Units"],"Suítes":["Suites","Suites"],"Área privativa":["Área privada","Private area"],"Praia":["Playa","Beach"],"Matrículas":["Matrículas","Property titles"],
  "2021 a 2023 · entregue":["2021 a 2023 · entregado","2021 to 2023 · delivered"],"14 · Garden, Tipo e Duplex":["14 · Garden, Tipo y Dúplex","14 · Garden, Standard and Duplex"],"2 ou 3":["2 o 3","2 or 3"],"75 a 151 m²":["75 a 151 m²","75 to 151 m²"],
  "150 m · 2 min a pé":["150 m · 2 min a pie","150 m · 2-minute walk"],"individualizadas":["individuales","individual"],
  "Projeto":["Proyecto","Architecture"],"Edifício":["Edificio","Building"],"Tipologias":["Tipologías","Unit types"],"Incorporação":["Registro","Registration"],
  /* quem assina, na linha logo abaixo da faixa de fatos do Araucária (dez/2026) */
  "Interiores do prédio e decorado":["Interiores del edificio y unidad modelo","Building interiors and show unit"],"Móveis das áreas comuns":["Muebles de las áreas comunes","Common-area furniture"],
  "jul/2025 a set/2028":["jul/2025 a sep/2028","Jul 2025 to Sep 2028"],"boutique · 1 torre · 6 pav.":["boutique · 1 torre · 6 pisos","boutique · 1 tower · 6 floors"],
  "1 dormitório com 42 m² · 2 suítes · coberturas":["1 dormitorio con 42 m² · 2 suites · penthouses","1 bedroom with 42 m² · 2 suites · penthouses"],"3 min a pé, dos dois lados":["3 min a pie, de ambos lados","3-minute walk, on both sides"],
  "R2-46.545 · patrimônio de afetação":["R2-46.545 · patrimonio de afectación","R2-46.545 · ring-fenced project assets"],
  /* compra segura (Mariscal) */
  "Compra segura":["Compra segura","Secure purchase"],"Pronto, regularizado e com a chave na mão.":["Listo, regularizado y con la llave en la mano.","Ready, fully registered and keys in hand."],
  "Matrícula individualizada":["Matrícula individual","Individual property title"],"Cada unidade já tem matrícula própria no Registro de Imóveis.":["Cada unidad ya tiene su propia matrícula en el Registro de la Propiedad.","Each unit already has its own title at the Property Registry."],
  "Escritura imediata":["Escritura inmediata","Immediate deed transfer"],"Quem comprou já está escriturando a sua unidade. Sem espera de obra nem de documentação.":["Quien compró ya está escriturando su unidad. Sin esperar obra ni documentación.","Buyers are already receiving the deeds to their units. No waiting for construction or paperwork."],
  "Financiamento bancário":["Financiamiento bancario","Bank financing"],"Aceitamos financiamento bancário para a compra da sua unidade.":["Aceptamos financiamiento bancario para la compra de tu unidad.","We accept bank financing for the purchase of your unit."],
  "Consórcio":["Consorcio","Consórcio"],"Também aceitamos consórcio imobiliário como forma de pagamento.":["También aceptamos consorcio inmobiliario (sistema brasileño de compra en grupo) como forma de pago.","We also accept consórcio, Brazil's group purchase plan, as payment."],
  /* espelho */
  "Espelho de disponibilidade":["Mapa de disponibilidad","Availability chart"],"Escolha a sua unidade.":["Elige tu unidad.","Choose your unit."],"Espelho":["Mapa","Chart"],"Lista":["Lista","List"],"Maquete 3D":["Maqueta 3D","3D model"],
  "Todas":["Todas","All"],"Só disponíveis":["Solo disponibles","Available only"],"Unid.":["Unid.","Unit"],"Tipo":["Tipo","Type"],"Privativa":["Privada","Private"],"Vagas":["Cocheras","Parking"],"Status":["Estado","Status"],"Total":["Total","Total"],
  "Disponível":["Disponible","Available"],"Decorado à venda":["Decorado a la venta","Decorated, for sale"],"Decorado · à venda":["Decorado · a la venta","Decorated · for sale"],"Vendido":["Vendido","Sold"],"Reservado":["Reservado","Reserved"],
  "Página de cada unidade":["Página de cada unidad","Page for each unit"],"Como comprar na Praia de Mariscal":["Cómo comprar en la Playa de Mariscal","How to buy at Mariscal Beach"],"Como comprar no Canto Grande":["Cómo comprar en Canto Grande","How to buy in Canto Grande"],
  "Disponibilidade de dezembro/2026. Sujeita a alteração sem aviso.":["Disponibilidad de diciembre/2026. Sujeta a cambios sin aviso.","Availability as of December 2026. Subject to change without notice."],
  "Toque em uma unidade para ver os detalhes.":["Toca una unidad para ver los detalles.","Tap a unit to see the details."],
  "Ver a página completa da unidade":["Ver la página completa de la unidad","See the full unit page"],
  "Receber valor e condições":["Recibir precio y condiciones","Get price and terms"],"Agendar visita":["Agendar visita","Book a visit"],
  "Valores e condições são enviados pelo WhatsApp, pelo comercial ou pelo seu corretor.":["Precios y condiciones se envían por WhatsApp, por ventas o por tu corredor.","Prices and terms are sent on WhatsApp by our sales team or your broker."],
  "Esta unidade já foi vendida. Veja as disponíveis no espelho ou fale com a gente.":["Esta unidad ya fue vendida. Mira las disponibles en el mapa o habla con nosotros.","This unit has been sold. See the available ones on the chart or talk to us."],
  "Ver disponíveis no WhatsApp":["Ver disponibles por WhatsApp","See available units on WhatsApp"],
  "Garden":["Garden","Garden"],"Duplex":["Dúplex","Duplex"],"Cobertura duplex":["Penthouse dúplex","Duplex penthouse"],"Cobertura":["Penthouse","Penthouse"],"1 dorm.":["1 dorm.","1 bed"],"2 suítes":["2 suites","2 suites"],
  "3º andar":["3.er piso","3rd floor"],"4º andar":["4.º piso","4th floor"],"5º andar":["5.º piso","5th floor"],"6º · coberturas e rooftop":["6.º · penthouses y rooftop","6th · penthouses and rooftop"],
  "Entre dois mares":["Entre dos mares","Between two seas"],"Valorização":["Valorización","Appreciation"],"Um dia em Bombinhas":["Un día en Bombinhas","A day in Bombinhas"],"O dia":["El día","The day"],"Por que Mariscal":["Por qué Mariscal","Why Mariscal"],"Empreendimentos":["Emprendimientos","Residences"],"Reserva Mariscal Empreendimentos":["Reserva Mariscal Empreendimentos","Reserva Mariscal Empreendimentos"],
  /* galeria e diferenciais */
  "Rua Andaluzita":["Rua Andaluzita","Rua Andaluzita"],"A 150 metros da Praia de Mariscal":["A 150 metros de la Playa de Mariscal","150 metres from Mariscal Beach"],
  "Tijolo aparente, vidro e jardim vertical":["Ladrillo visto, vidrio y jardín vertical","Exposed brick, glass and a vertical garden"],"Hall de entrada":["Hall de entrada","Entrance lobby"],"Porta de entrada":["Puerta de entrada","Front door"],"Madeira e pedra na chegada":["Madera y piedra en la llegada","Wood and stone at the entrance"],"A chegada ao Reserva Mariscal":["La llegada al Reserva Mariscal","Arriving at Reserva Mariscal"],
  "Hall":["Hall","Lobby"],"Um estar para receber quem chega":["Un estar para recibir a quien llega","A lounge to welcome guests"],"Aberto para o deck, no térreo":["Abierto al deck, en la planta baja","Opening onto the deck, at ground level"],
  "Cozinha equipada com churrasqueira":["Cocina equipada con parrilla","Equipped kitchen with barbecue grill"],"Deck":["Deck","Deck"],"Do espaço gourmet até a piscina":["Del espacio gourmet a la piscina","From the gourmet space to the pool"],
  "Piscina":["Piscina","Pool"],"Deck de madeira e parede de pedra":["Deck de madera y pared de piedra","Timber deck and stone wall"],"Mesa de sinuca e cozinha integrada":["Mesa de pool y cocina integrada","Pool table and open kitchen"],
  "Mesa de jantar com a cozinha ao fundo":["Mesa de comedor con la cocina al fondo","Dining table with the kitchen beyond"],"Espaço kids":["Espacio kids","Kids' area"],"Um canto só das crianças":["Un rincón solo para los niños","A corner just for the children"],
  "O prédio com o mar ao fundo":["El edificio con el mar al fondo","The building with the sea behind"],"Na Avenida Araucária, no Canto Grande":["En la Avenida Araucária, en Canto Grande","On Avenida Araucária, in Canto Grande"],
  "Rooftop":["Rooftop","Rooftop"],"Piscina com vista para o mar":["Piscina con vista al mar","Pool with a sea view"],"Salão gourmet mobiliado pela 4 Elementos":["Salón gourmet amueblado por 4 Elementos","Gourmet lounge furnished by 4 Elementos"],
  "O terraço no fim da tarde":["La terraza al atardecer","The terrace in the late afternoon"],"Entrada":["Entrada","Entrance"],"O prédio iluminado à noite":["El edificio iluminado de noche","The building lit up at night"],
  "Living e cozinha integrados":["Living y cocina integrados","Open-plan living and kitchen"],"O living do apartamento":["El living del departamento","The apartment living room"],"O living no último andar":["El living en el último piso","The living room on the top floor"],
  "Planta do último andar":["Plano del último piso","Top-floor plan"],"Avenida Araucária":["Avenida Araucária","Avenida Araucária"],"O prédio visto da rua":["El edificio visto desde la calle","The building from the street"],
  "Pronto e decorado.":["Listo y decorado.","Ready and decorated."],"· Empreendimentos":["· Emprendimientos","· Developments"],"Rooftop, mar e cidade aos pés.":["Rooftop, mar y ciudad a tus pies.","Rooftop, sea and town at your feet."],
  "Cobertura 302 decorada · living":["Penthouse 302 decorado · living","Penthouse 302, decorated · living room"],"Cobertura 302 decorada · cozinha e estar":["Penthouse 302 decorado · cocina y estar","Penthouse 302, decorated · kitchen and lounge"],
  "Da porta até a areia em 2 minutos":["De la puerta a la arena en 2 minutos","From the door to the sand in 2 minutes"],"Hall dos apartamentos":["Hall de los departamentos","Apartment lobby"],
  "A orla, com calçadão, ciclovia e restinga":["La costanera, con paseo, ciclovía y restinga","The waterfront, with boardwalk, bike path and dunes"],"Praia de Mariscal vista do alto":["Playa de Mariscal desde lo alto","Mariscal Beach from above"],"Verão no Mariscal":["Verano en Mariscal","Summer in Mariscal"],
  "Rooftop com piscina e vista para os dois mares":["Rooftop con piscina y vista a los dos mares","Rooftop pool overlooking both seas"],"Salão gourmet":["Salón gourmet","Gourmet lounge"],"Fachada":["Fachada","Facade"],
  "A península, com mar aberto de um lado e a baía do outro":["La península, con mar abierto de un lado y la bahía del otro","The peninsula, with open sea on one side and the bay on the other"],"Canto Grande e a baía":["Canto Grande y la bahía","Canto Grande and the bay"],
  "O trapiche do Canto Grande, no mar de dentro":["El muelle de Canto Grande, en el mar de adentro","The Canto Grande pier, on the inner sea"],"Barcos, pedras e mata no Canto Grande":["Barcos, rocas y bosque en Canto Grande","Boats, rocks and forest in Canto Grande"],
  "Praia do Mariscal, a 3 minutos":["Playa de Mariscal, a 3 minutos","Mariscal Beach, 3 minutes away"],"A península entre os dois mares":["La península entre los dos mares","The peninsula between two seas"],
  "Piscina, 2 salões de festas e espaço kids":["Piscina, 2 salones de fiestas y espacio kids","Pool, 2 party rooms and kids' area"],"Elevador inteligente integrado à Alexa":["Ascensor inteligente integrado a Alexa","Smart lift integrated with Alexa"],
  "Vagas com ponto para carro elétrico":["Cocheras con punto para auto eléctrico","Parking with EV charging point"],"Box de praia espaçoso":["Box de playa amplio","Spacious beach storage"],"Persiana integrada":["Persiana integrada","Built-in blinds"],"Piso vinílico nas áreas íntimas":["Piso vinílico en los dormitorios","Vinyl flooring in bedrooms"],
  "Rooftop com piscina climatizada panorâmica":["Rooftop con piscina climatizada panorámica","Rooftop with heated panoramic pool"],"Prainha infantil e SPA":["Playita infantil y SPA","Kids' splash area and spa"],"Salão gourmet mobiliado pela 4 Elementos":["Salón gourmet amueblado por 4 Elementos","Gourmet lounge furnished by 4 Elementos"],
  "Churrasqueira a carvão e terraço com vista do pôr do sol":["Parrilla a carbón y terraza con vista al atardecer","Charcoal grill and sunset-view terrace"],"Mini market 24 h só para moradores":["Mini market 24 h solo para residentes","24-hour residents-only mini market"],
  "Todas as vagas preparadas para carro elétrico":["Todas las cocheras preparadas para auto eléctrico","All parking spaces ready for EV charging"],"Reaproveitamento da água da chuva":["Reutilización del agua de lluvia","Rainwater reuse"],"Box de praia e banheiro no hall":["Box de playa y baño en el hall","Beach storage and lobby restroom"],
  /* vídeos */
  "Obra do Reserva Araucária vista de drone em 19 de outubro de 2026, com o mar ao fundo":["Obra del Reserva Araucária vista desde un dron el 19 de octubre de 2026, con el mar al fondo","Reserva Araucária under construction, seen from a drone on 19 October 2026, with the sea behind"],"Concretagem do rooftop e da piscina, com o mar ao fundo.":["Hormigonado del rooftop y de la piscina, con el mar al fondo.","Concrete pour for the rooftop and pool, with the sea behind."],"Obra do Reserva Araucária na esquina com a Avenida Amendoeira, vista de drone":["Obra del Reserva Araucária en la esquina con la Avenida Amendoeira, vista desde un dron","Reserva Araucária under construction on the corner of Avenida Amendoeira, seen from a drone"],"O prédio na esquina com a Avenida Amendoeira.":["El edificio en la esquina con la Avenida Amendoeira.","The building on the corner of Avenida Amendoeira."],"Obra do Reserva Araucária ao lado da Avenida Araucária, vista de drone":["Obra del Reserva Araucária junto a la Avenida Araucária, vista desde un dron","Reserva Araucária under construction beside Avenida Araucária, seen from a drone"],"A Avenida Araucária vista do alto, ao lado do prédio.":["La Avenida Araucária vista desde lo alto, junto al edificio.","Avenida Araucária from above, beside the building."],"Laje do rooftop do Reserva Araucária antes do concreto, vista de drone":["Losa del rooftop del Reserva Araucária antes del hormigón, vista desde un dron","Reserva Araucária rooftop slab before the concrete, seen from a drone"],"De manhã, a laje do rooftop pronta para o concreto.":["Por la mañana, la losa del rooftop lista para el hormigón.","In the morning, the rooftop slab ready for the concrete."],"19 de outubro de 2026":["19 de octubre de 2026","19 October 2026"],"Fotos da obra em outubro de 2026":["Fotos de la obra en octubre de 2026","Construction photos from October 2026"],
  "Por dentro, em vídeo.":["Por dentro, en video.","Inside, on video."],"A incorporação está registrada sob o R2-\u206046.545 no Registro de Imóveis, e a obra tem patrimônio de afetação. O dinheiro pago pelos compradores fica separado do caixa da construtora e só pode ser usado aqui.":["El emprendimiento está registrado con el número R2-\u206046.545 en el Registro de la Propiedad, y la obra tiene patrimonio de afectación. El dinero que pagan los compradores queda separado de la caja de la constructora y solo puede usarse aquí.","The development is registered under R2-\u206046.545 at the Property Registry, and the project is ring-fenced under Brazil's patrimônio de afetação. The money buyers pay is kept apart from the developer's accounts and can only be spent on this building."],"Andamento da obra":["Avance de la obra","Construction progress"],"Acompanhe cada concretagem.":["Sigue cada etapa de hormigonado.","Follow every concrete pour."],
  "Cobertura 302 decorada":["Penthouse 302 decorado","Decorated penthouse 302"],"Tour pela cobertura à venda":["Recorrido por el penthouse a la venta","Tour of the penthouse for sale"],"Unidade disponível":["Unidad disponible","Available unit"],
  "Salão de jogos":["Salón de juegos","Games room"],"Mesa de sinuca, cozinha e mobiliário da 4 Elementos":["Mesa de pool, cocina y mobiliario de 4 Elementos","Pool table, kitchen and 4 Elementos furniture"],"Espaço gourmet":["Espacio gourmet","Gourmet area"],"Cozinha completa no térreo":["Cocina completa en la planta baja","Fully equipped ground-floor kitchen"],
  "Garden 102":["Garden 102","Garden 102"],"Apresentado por Alfredo, corretor da VRM":["Presentado por Alfredo, corredor de VRM","Presented by Alfredo, VRM broker"],"Tipo 203":["Tipo 203","Unit 203"],"Cobertura 304":["Penthouse 304","Penthouse 304"],"Praia do Mariscal de drone":["Playa de Mariscal en dron","Mariscal Beach by drone"],"150 m da porta até a areia":["150 m de la puerta a la arena","150 m from the door to the sand"],
  "Depoimento de cliente":["Testimonio de cliente","Client testimonial"],"Comprador, de Misiones, Argentina":["Comprador, de Misiones, Argentina","Buyer from Misiones, Argentina"],
  "Comentado pelo construtor":["Comentado por el constructor","Explained by the builder"],"O projeto explicado por quem constrói":["El proyecto explicado por quien lo construye","The project explained by the people building it"],
  "Plantas comentadas":["Planos comentados","Floor plans explained"],"A arquiteta do projeto":["La arquitecta del proyecto","The project architect"],"Cibeli Spolti fala do Reserva Araucária":["Cibeli Spolti habla del Reserva Araucária","Cibeli Spolti on Reserva Araucária"],"Entre dois mares, vista de drone em jul/2026":["Entre dos mares, vista desde el dron en jul/2026","Between two seas, drone view in Jul 2026"],"1 dormitório, 2 suítes e coberturas":["1 dormitorio, 2 suites y penthouses","1 bedroom, 2 suites and penthouses"],"Entre dois mares":["Entre dos mares","Between two seas"],
  "Canto Grande ao pôr do sol":["Canto Grande al atardecer","Canto Grande at sunset"],"A vista do terraço":["La vista desde la terraza","The view from the terrace"],
  "Laje tipo 03":["Losa tipo 03","Typical floor slab 03"],"Laje do rooftop e piscina":["Losa del rooftop y piscina","Rooftop and pool slab"],"Cobertura · out/2026":["Cubierta · oct/2026","Rooftop · Oct 2026"],"Última concretagem, vista de drone":["Último hormigonado, visto desde el dron","Final concrete pour, drone view"],"Início da obra · jul/2025":["Inicio de la obra · jul/2025","Construction start · Jul 2025"],"Concreto da hélice":["Hormigón de pilotes","Pile foundations"],"Baldrame · out/2025":["Vigas de fundación · oct/2025","Ground beams · Oct 2025"],"Concretagem do baldrame":["Hormigonado de las vigas de fundación","Ground beam pour"],
  "Laje da garagem · dez/2025":["Losa del garaje · dic/2025","Garage slab · Dec 2025"],"Concretagem":["Hormigonado","Concrete pour"],"Rampa e pilares · fev/2026":["Rampa y pilares · feb/2026","Ramp and columns · Feb 2026"],
  "Laje tipo 01 · abr/2026":["Losa tipo 01 · abr/2026","Floor slab 01 · Apr 2026"],"Laje tipo 02":["Losa tipo 02","Floor slab 02"],
  /* localização, rodapé, botões */
  "A descida para a Praia de Mariscal, a 2 minutos a pé do prédio.":["La bajada a la Playa de Mariscal, a 2 minutos a pie del edificio.","The path down to Mariscal Beach, a 2-minute walk from the building."],"Acesso de pedestres à Praia de Mariscal, perto do Reserva Mariscal":["Acceso peatonal a la Playa de Mariscal, cerca del Reserva Mariscal","Pedestrian access to Mariscal Beach, near Reserva Mariscal"],"Rua Andaluzita, 439. A 150 m da areia.":["Rua Andaluzita, 439. A 150 m de la arena.","Rua Andaluzita, 439. 150 m from the sand."],"Avenida Araucária, 192. Entre dois mares.":["Avenida Araucária, 192. Entre dos mares.","Avenida Araucária, 192. Between two seas."],
  "Sou corretor":["Soy corredor","I'm a broker"],"Conheça Bombinhas":["Conoce Bombinhas","Discover Bombinhas"],"Imagens meramente ilustrativas. Disponibilidade sujeita a alteração.":["Imágenes ilustrativas. Disponibilidad sujeta a cambios.","Images for illustration only. Availability subject to change."],
  /* janela do WhatsApp */
  "Antes de abrir o WhatsApp":["Antes de abrir WhatsApp","Before opening WhatsApp"],"Você já é atendido por um corretor?":["¿Ya te atiende un corredor?","Are you already working with a broker?"],
  "Sim, já tenho corretor":["Sí, ya tengo corredor","Yes, I have a broker"],"Avisamos o seu corretor para seguir com o atendimento.":["Le avisamos para que siga la atención.","We'll let them know so they can continue."],
  "Não, quero atendimento":["No, quiero atención","No, I'd like assistance"],"Falo direto com o comercial da Reserva.":["Hablo directo con ventas de Reserva.","Talk directly to Reserva's sales team."],
  "Nome do seu corretor":["Nombre de tu corredor","Your broker's name"],"Abrir WhatsApp":["Abrir WhatsApp","Open WhatsApp"],"Ex.: Ana, imobiliária X":["Ej.: Ana, inmobiliaria X","E.g. Ana, X Realty"],"Fechar":["Cerrar","Close"],"Pedir valor":["Pedir precio","Ask for the price"],
  /* página A construtora */
  "A construtora":["La constructora","The developer"],
  "Uma assinatura que já tem endereço.":["Una firma que ya tiene dirección.","A signature that already has an address."],
  "A Reserva Mariscal Empreendimentos é construtora e incorporadora em Bombinhas, SC. Construímos na Praia de Mariscal e no Canto Grande.":["Reserva Mariscal Empreendimentos es constructora y desarrolladora en Bombinhas, SC. Construimos en Playa de Mariscal y en Canto Grande.","Reserva Mariscal Empreendimentos is a builder and developer in Bombinhas, SC. We build at Mariscal Beach and in Canto Grande."],
  "Nossa história":["Nuestra historia","Our story"],
  "Escolhemos Bombinhas para construir.":["Elegimos Bombinhas para construir.","We chose Bombinhas to build."],
  "A Reserva começou em Bombinhas em 2021, com o Reserva Mariscal, a 150 metros da Praia de Mariscal. O prédio foi construído com capital próprio e entregue em 2023, antes do prazo, com matrícula individualizada para cada um dos 14 apartamentos.":["Reserva comenzó en Bombinhas en 2021 con el Reserva Mariscal, a 150 metros de Playa de Mariscal. El edificio se construyó con capital propio y se entregó en 2023, antes del plazo, con matrícula individual para cada uno de los 14 departamentos.","Reserva began in Bombinhas in 2021 with Reserva Mariscal, 150 metres from Mariscal Beach. The building was financed with the company's own capital and delivered in 2023, ahead of schedule, with an individual title deed for each of its 14 apartments."],
  "Hoje o Reserva Araucária sobe no Canto Grande, a três minutos a pé do mar, com entrega prevista para setembro de 2028. Os próximos empreendimentos já estão em planejamento.":["Hoy el Reserva Araucária se levanta en Canto Grande, a tres minutos a pie del mar, con entrega prevista para septiembre de 2028. Los próximos proyectos ya están en planificación.","Today Reserva Araucária is rising in Canto Grande, a three-minute walk from the sea, with delivery planned for September 2028. The next projects are already being planned."],
  "À frente da empresa está Paulo Henrique Campilongo, que acompanha cada obra de perto.":["Al frente de la empresa está Paulo Henrique Campilongo, que sigue cada obra de cerca.","The company is led by Paulo Henrique Campilongo, who follows every build closely."],
  "A gente acredita muito no potencial construtivo dessa região.":["Creemos mucho en el potencial constructivo de esta región.","We truly believe in this region's potential for building."],
  "Paulo Henrique Campilongo · CEO":["Paulo Henrique Campilongo · CEO","Paulo Henrique Campilongo · CEO"],
  "Entregas e obras":["Entregas y obras","Delivered and under construction"],
  "Um prédio entregue e outro em obra.":["Un edificio entregado y otro en obra.","One building delivered, another under construction."],
  "Do apartamento de 1 dormitório com 42 m² à unidade de 3 suítes com 151 m², cada planta foi desenhada para morar perto do mar.":["Del departamento de 1 dormitorio con 42 m² a la unidad de 3 suites con 151 m², cada planta fue diseñada para vivir cerca del mar.","From the 42 m² one-bedroom apartment to the 151 m² three-suite residence, every floor plan was designed for living close to the sea."],
  "Entregue em 2023, antes do prazo":["Entregado en 2023, antes del plazo","Delivered in 2023, ahead of schedule"],
  "Rua Andaluzita 439 · Mariscal":["Rua Andaluzita 439 · Mariscal","Rua Andaluzita 439 · Mariscal"],
  "Apartamentos, gardens e coberturas duplex de 2 e 3 suítes, a 150 metros da praia e prontos para morar.":["Departamentos, gardens y penthouses dúplex de 2 y 3 suites, a 150 metros de la playa y listos para vivir.","Apartments, garden units and duplex penthouses with 2 and 3 suites, 150 metres from the beach and ready to move in."],
  "Conhecer o Reserva Mariscal":["Conocer el Reserva Mariscal","Discover Reserva Mariscal"],
  "Em obra · entrega em setembro de 2028":["En obra · entrega en septiembre de 2028","Under construction · delivery in September 2028"],
  "Avenida Araucária 192 · Canto Grande":["Avenida Araucária 192 · Canto Grande","Avenida Araucária 192 · Canto Grande"],
  "Apartamentos de 1 dormitório e de 2 suítes, além de coberturas com rooftop, a três minutos a pé do mar.":["Departamentos de 1 dormitorio y de 2 suites, además de penthouses con rooftop, a tres minutos a pie del mar.","One-bedroom and two-suite apartments, plus penthouses with rooftop, a three-minute walk from the sea."],
  "Conhecer o Reserva Araucária":["Conocer el Reserva Araucária","Discover Reserva Araucária"],
  "Assinaturas":["Firmas","Signatures"],
  "Quem assina cada Reserva.":["Quién firma cada Reserva.","The names behind each Reserva."],
  "Assinatura do Reserva Mariscal":["Firma del Reserva Mariscal","The name behind Reserva Mariscal"],
  "Projeto arquitetônico do Reserva Araucária":["Proyecto arquitectónico del Reserva Araucária","Architecture of Reserva Araucária"],
  "Interiores do Reserva Araucária":["Interiores del Reserva Araucária","Interiors of Reserva Araucária"],
  "Curadoria de móveis dos decorados e das áreas comuns, desde 2023":["Curaduría de muebles de los decorados y de las áreas comunes, desde 2023","Furniture curation for the show units and common areas, since 2023"],
  "Em todos os nossos prédios, os móveis dos decorados e das áreas comuns têm curadoria da 4 Elementos, e cada projeto leva a assinatura de arquitetos que admiramos no Brasil.":["En todos nuestros edificios, los muebles de los decorados y de las áreas comunes tienen curaduría de 4 Elementos, y cada proyecto lleva la firma de arquitectos que admiramos en Brasil.","In every one of our buildings, the furniture in the show units and common areas is curated by 4 Elementos, and each project is designed by architects we admire in Brazil."],
  "Perguntas frequentes":["Preguntas frecuentes","Frequently asked questions"],
  "Sobre a construtora.":["Sobre la constructora.","About the developer."],
  "Quem é a Reserva Mariscal Empreendimentos?":["¿Quién es Reserva Mariscal Empreendimentos?","Who is Reserva Mariscal Empreendimentos?"],
  "A Reserva Mariscal Empreendimentos é uma construtora e incorporadora de alto padrão em Bombinhas, SC. Entregou o Reserva Mariscal em 2023, antes do prazo, com habite-se e matrícula individualizada, e constrói o Reserva Araucária no Canto Grande, com entrega em 2028. São prédios de poucas unidades, de 42 a 151 m², com projetos assinados e mobiliário da 4 Elementos em todos os empreendimentos.":["Reserva Mariscal Empreendimentos es una constructora y desarrolladora de alto nivel en Bombinhas, SC. Entregó el Reserva Mariscal en 2023, antes del plazo, con certificado de habitabilidad (habite-se) y matrícula individual, y construye el Reserva Araucária en Canto Grande, con entrega en 2028. Son edificios de pocas unidades, de 42 a 151 m², con proyectos firmados y mobiliario de 4 Elementos en todos los emprendimientos.","Reserva Mariscal Empreendimentos is a high-end developer and builder in Bombinhas, SC. It delivered Reserva Mariscal in 2023, ahead of schedule, with an occupancy permit and an individual title for every unit, and is building Reserva Araucária in Canto Grande, due in 2028. Its buildings have few units, from 42 to 151 m², with architect-designed projects and furniture by 4 Elementos in every development."],
  "Quais prédios a construtora tem?":["¿Qué edificios tiene la constructora?","Which buildings does the developer have?"],
  "O Reserva Mariscal fica na Rua Andaluzita 439, a 150 metros da Praia de Mariscal, e foi entregue em 2023. O Reserva Araucária fica na Avenida Araucária 192, no Canto Grande, tem incorporação registrada sob o R2-46.545 e entrega prevista para setembro de 2028.":["El Reserva Mariscal está en la Rua Andaluzita 439, a 150 metros de la Playa de Mariscal, y se entregó en 2023. El Reserva Araucária está en la Avenida Araucária 192, en Canto Grande, tiene el emprendimiento registrado bajo el R2-46.545 y entrega prevista para septiembre de 2028.","Reserva Mariscal is at Rua Andaluzita 439, 150 metres from Mariscal Beach, and was delivered in 2023. Reserva Araucária is at Avenida Araucária 192, in Canto Grande, is registered under R2-46.545 and is due in September 2028."],
  "Quem assina os projetos?":["¿Quién firma los proyectos?","Who designs the projects?"],
  "Fernanda Consonni assina o Reserva Mariscal. O Reserva Araucária tem projeto arquitetônico de Cibeli Spolti e interiores da VOO. A 4 Elementos faz a curadoria dos móveis dos decorados e das áreas comuns nos dois prédios.":["Fernanda Consonni firma el Reserva Mariscal. El Reserva Araucária tiene proyecto arquitectónico de Cibeli Spolti e interiores de VOO. 4 Elementos hace la curaduría de los muebles de los decorados y de las áreas comunes en los dos edificios.","Fernanda Consonni is the name behind Reserva Mariscal. Reserva Araucária has architecture by Cibeli Spolti and interiors by VOO. 4 Elementos curates the furniture in the show units and common areas of both buildings."],
  "Aceita financiamento?":["¿Se acepta financiamiento?","Is financing accepted?"],
  "Sim. Os apartamentos aceitam financiamento bancário e consórcio. As condições de cada unidade são passadas pelo comercial no WhatsApp.":["Sí. Los departamentos aceptan financiamiento bancario y consorcio (sistema brasileño de compra en grupo). Las condiciones de cada unidad las informa el equipo comercial por WhatsApp.","Yes. The apartments accept bank financing and consórcio, the Brazilian pooled purchase plan. Terms for each unit are shared by the sales team on WhatsApp."],  "Como entregamos":["Cómo entregamos","How we deliver"],
  "O que o Reserva Mariscal já mostrou.":["Lo que el Reserva Mariscal ya demostró.","What Reserva Mariscal has already shown."],
  "Antes do prazo":["Antes del plazo","Ahead of schedule"],
  "O prédio foi entregue em 2023, antes da data prevista em contrato.":["El edificio se entregó en 2023, antes de la fecha prevista en el contrato.","The building was delivered in 2023, before the date set in the contract."],
  "Capital próprio":["Capital propio","Own capital"],
  "A obra foi feita com recursos da própria empresa.":["La obra se hizo con recursos de la propia empresa.","The build was funded with the company's own resources."],
  "Cada apartamento saiu com a sua própria matrícula no cartório, pronto para escritura.":["Cada departamento salió con su propia matrícula en el registro, listo para escriturar.","Each apartment came with its own registry title, ready for the deed."],
  "Lazer entregue pronto":["Áreas de ocio entregadas listas","Leisure areas delivered ready"],
  "Área de lazer equipada, salões mobiliados pela 4\u00a0Elementos, elevador integrado à Alexa e vagas preparadas para carro elétrico.":["Área de ocio equipada, salones amueblados por 4 Elementos, ascensor integrado con Alexa y cocheras preparadas para auto eléctrico.","Leisure area fully equipped, lounges furnished by 4 Elementos, a lift integrated with Alexa and parking ready for electric cars."],
  "Onde estamos":["Dónde estamos","Where we are"],
  "Escritório no Reserva Mariscal.":["Oficina en el Reserva Mariscal.","Office at Reserva Mariscal."],
  "Rua Andaluzita 439, Mariscal":["Rua Andaluzita 439, Mariscal","Rua Andaluzita 439, Mariscal"],
  "Bombinhas, SC · 88215-000":["Bombinhas, SC · 88215-000","Bombinhas, SC · 88215-000"],
  "Visitas com hora marcada":["Visitas con cita previa","Visits by appointment"],
  "Ver no mapa":["Ver en el mapa","View on map"],
  "Fachada do Reserva Mariscal, na Rua Andaluzita, em Bombinhas":["Fachada del Reserva Mariscal, en la Rua Andaluzita, en Bombinhas","Façade of Reserva Mariscal on Rua Andaluzita, Bombinhas"],
  "Paulo Henrique Campilongo, CEO da Reserva Mariscal Empreendimentos":["Paulo Henrique Campilongo, CEO de Reserva Mariscal Empreendimentos","Paulo Henrique Campilongo, CEO of Reserva Mariscal Empreendimentos"],
  "Reserva Mariscal com o mar de Mariscal ao fundo":["Reserva Mariscal con el mar de Mariscal al fondo","Reserva Mariscal with the Mariscal sea behind it"],
  "Obra do Reserva Araucária vista do alto, no Canto Grande":["Obra del Reserva Araucária vista desde lo alto, en Canto Grande","Reserva Araucária construction seen from above, in Canto Grande"],
  /* legendas das fotos de cada unidade (js/dados.js, E.fotos e E.fotosTipo): aparecem no painel do espelho,
     na galeria em tela cheia e na faixa "Da porta às suítes" das páginas de unidade (dez/2026) */
  "Ver fotos":["Ver fotos","View photos"],
  "Hall do andar e porta da 302":["Hall del piso y puerta de la 302","Floor lobby and the door to 302"],
  "Hall do andar e porta da 203":["Hall del piso y puerta de la 203","Floor lobby and the door to 203"],
  "Porta de entrada da 203":["Puerta de entrada de la 203","Front door of 203"],
  "Porta de entrada e hall":["Puerta de entrada y hall","Front door and entrance hall"],
  "Hall e acesso aos quartos":["Hall y acceso a los dormitorios","Hall and access to the bedrooms"],
  "Entrada e lavabo":["Entrada y toilette","Entrance and guest washroom"],
  "Lavabo decorado":["Toilette decorado","Furnished guest washroom"],
  "Lavabo":["Toilette","Guest washroom"],
  "Lavabo e escada":["Toilette y escalera","Guest washroom and stairs"],
  "Sala de estar":["Sala de estar","Sitting room"],
  "Sala de TV":["Sala de TV","TV room"],
  "Sala com sacada":["Sala con balcón","Living room with balcony"],
  "Sala com vista para o verde":["Sala con vista a la vegetación","Living room overlooking the greenery"],
  "Living com TV e entrada":["Living con TV y entrada","Living room with TV and entrance"],
  "Living com cortinas de linho":["Living con cortinas de lino","Living room with linen curtains"],
  "Living com sacada":["Living con balcón","Living room with balcony"],
  "Living com sacada envidraçada":["Living con balcón acristalado","Living room with glazed balcony"],
  "Living integrado à sacada":["Living integrado al balcón","Living room opening onto the balcony"],
  "Living e sacada":["Living y balcón","Living room and balcony"],
  "Living e sacada envidraçada":["Living y balcón acristalado","Living room and glazed balcony"],
  "Living com churrasqueira na sacada":["Living con parrilla en el balcón","Living room with barbecue on the balcony"],
  "Living e escada":["Living y escalera","Living room and stairs"],
  "Living e jantar integrados":["Living y comedor integrados","Open-plan living and dining"],
  "Living com vista para o morro":["Living con vista al cerro","Living room overlooking the hill"],
  "Living com janela ampla":["Living con ventana amplia","Living room with a wide window"],
  "Living com churrasqueira e vista":["Living con parrilla y vista","Living room with barbecue and view"],
  "Living e área de serviço":["Living y lavadero","Living room and laundry area"],
  "Living visto da entrada":["Living visto desde la entrada","Living room seen from the entrance"],
  "Churrasqueira no living":["Parrilla en el living","Barbecue in the living room"],
  "Cozinha e living integrados":["Cocina y living integrados","Open-plan kitchen and living"],
  "Cozinha completa":["Cocina completa","Fully equipped kitchen"],
  "Cozinha com janela":["Cocina con ventana","Kitchen with window"],
  "Cooktop e coifa":["Anafe y campana","Cooktop and range hood"],
  "Mesa de jantar":["Mesa de comedor","Dining table"],
  "Jantar e living":["Comedor y living","Dining and living"],
  "Mesa de jantar e copa":["Mesa de comedor y antecocina","Dining table and breakfast area"],
  "Jantar com a cozinha integrada":["Comedor con la cocina integrada","Dining with the open kitchen"],
  "Jantar e cozinha":["Comedor y cocina","Dining and kitchen"],
  "Escada para o piso superior":["Escalera al piso superior","Stairs to the upper floor"],
  "Escada":["Escalera","Stairs"],
  "Escada e quartos":["Escalera y dormitorios","Stairs and bedrooms"],
  "Escada com corrimão inox":["Escalera con pasamanos de acero inoxidable","Stairs with stainless steel handrail"],
  "Escada vista de cima":["Escalera vista desde arriba","Stairs seen from above"],
  "Escritório junto à escada":["Estudio junto a la escalera","Study beside the stairs"],
  "Escrivaninha e escada":["Escritorio y escalera","Desk and stairs"],
  "Circulação e suíte":["Pasillo y suite","Hallway and suite"],
  "Circulação dos quartos":["Pasillo de los dormitorios","Bedroom hallway"],
  "Corredor":["Pasillo","Corridor"],
  "Corredor e escada":["Pasillo y escalera","Corridor and stairs"],
  "Suíte":["Suite","Suite"],
  "Suíte vista da entrada":["Suite vista desde la entrada","Suite seen from the door"],
  "Suíte com cabeceira de palhinha":["Suite con cabecera de esterilla","Suite with a cane headboard"],
  "Suíte e armário":["Suite y placard","Suite and wardrobe"],
  "Suíte com armário":["Suite con placard","Suite with wardrobe"],
  "Suíte com armário aberto":["Suite con placard abierto","Suite with open wardrobe"],
  "Suíte com vista para o morro":["Suite con vista al cerro","Suite overlooking the hill"],
  "Suíte com janela para o verde":["Suite con ventana a la vegetación","Suite with a window onto the greenery"],
  "Suíte com banheiro":["Suite con baño","Suite with bathroom"],
  "Suíte com viga aparente e janela ao fundo":["Suite con viga a la vista y ventana al fondo","Suite with exposed beam and window beyond"],
  "Suíte de frente para a rua":["Suite hacia la calle","Street-facing suite"],
  "Suíte do mezanino com vista para o morro":["Suite del entrepiso con vista al cerro","Mezzanine suite overlooking the hill"],
  "Suíte do mezanino com portas de correr":["Suite del entrepiso con puertas corredizas","Mezzanine suite with sliding doors"],
  "Penteadeira e banheiro da suíte":["Tocador y baño de la suite","Dressing table and en-suite bathroom"],
  "Banheiro da suíte":["Baño de la suite","En-suite bathroom"],
  "Banheiro":["Baño","Bathroom"],
  "Banheiro com bancada":["Baño con mesada","Bathroom with vanity"],
  "Banheiro com janela":["Baño con ventana","Bathroom with window"],
  "Banheiro social":["Baño social","Main bathroom"],
  "Quarto":["Dormitorio","Bedroom"],
  "Quarto com duas camas":["Dormitorio con dos camas","Twin bedroom"],
  "Quarto com duas camas e armário":["Dormitorio con dos camas y placard","Twin bedroom with wardrobe"],
  "Quarto de solteiro":["Dormitorio individual","Single bedroom"],
  "Quarto e armário":["Dormitorio y placard","Bedroom and wardrobe"],
  "Quarto e banheiro":["Dormitorio y baño","Bedroom and bathroom"],
  "Quarto e circulação":["Dormitorio y pasillo","Bedroom and hallway"],
  "Quarto com vista para o morro":["Dormitorio con vista al cerro","Bedroom overlooking the hill"],
  "Quarto com janela":["Dormitorio con ventana","Bedroom with window"],
  "Quarto com vista":["Dormitorio con vista","Bedroom with a view"],
  "Acesso ao quarto":["Acceso al dormitorio","Way into the bedroom"],
  "Terraço com mesa e living":["Terraza con mesa y living","Terrace with table and lounge"],
  "Terraço com vista para o morro":["Terraza con vista al cerro","Terrace overlooking the hill"],
  "Terraço com mesa":["Terraza con mesa","Terrace with table"],
  "Terraço e vista":["Terraza y vista","Terrace and view"],
  "Terraço com jardim":["Terraza con jardín","Terrace with garden"],
  "Terraço coberto":["Terraza cubierta","Covered terrace"],
  "Vista do terraço":["Vista desde la terraza","View from the terrace"],
  "Churrasqueira e cozinha do terraço":["Parrilla y cocina de la terraza","Terrace barbecue and kitchen"],
  "Piscina do terraço":["Piscina de la terraza","Terrace pool"],
  "Cooktop do terraço":["Anafe de la terraza","Terrace cooktop"],
  "Pia do terraço":["Bacha de la terraza","Terrace sink"],
  "Pia e aquecedor do terraço":["Bacha y calentador de la terraza","Terrace sink and water heater"],
  "Sacada com churrasqueira e vista para o mar":["Balcón con parrilla y vista al mar","Balcony with barbecue and sea view"],
  "Churrasqueira de frente para o mar":["Parrilla frente al mar","Barbecue facing the sea"],
  "Vista do mar a partir da sacada":["Vista al mar desde el balcón","Sea view from the balcony"],
  "Sacada envidraçada com churrasqueira":["Balcón acristalado con parrilla","Glazed balcony with barbecue"],
  "Deck com churrasqueira e jardim":["Deck con parrilla y jardín","Deck with barbecue and garden"],
  "Jardim gramado e deck":["Jardín con césped y deck","Lawn and deck"],
  "Deck e jardim":["Deck y jardín","Deck and garden"],
  "Terraço do salão de festas no rooftop, perspectiva":["Terraza del salón de fiestas en el rooftop, perspectiva","Rooftop party room terrace, rendering"],
  "Planta do rooftop com piscina e salão gourmet":["Plano del rooftop con piscina y salón gourmet","Rooftop floor plan with pool and gourmet lounge"],
  "Living do apartamento de 1 dormitório, perspectiva ilustrativa":["Living del departamento de 1 dormitorio, perspectiva ilustrativa","Living area of the one-bedroom apartment, illustrative rendering"],
  "Planta humanizada do apartamento de 1 dormitório":["Plano amueblado del departamento de 1 dormitorio","Furnished floor plan of the one-bedroom apartment"],
  "Living do apartamento de 2 suítes, perspectiva ilustrativa":["Living del departamento de 2 suites, perspectiva ilustrativa","Living room of the two-suite apartment, illustrative rendering"],
  "Planta humanizada, 2 suítes final 01":["Plano amueblado, 2 suites final 01","Furnished floor plan, two-suite 01-line units"],
  "Living da cobertura, perspectiva ilustrativa":["Living del penthouse, perspectiva ilustrativa","Penthouse living room, illustrative rendering"],
  "Planta da unidade final 06":["Plano de la unidad final 06","Floor plan of the 06-line unit"],
  /* galeria das unidades do Araucária, no modelo do DWV (dez/2026): plantas com medidas e o lazer do prédio */
  "Planta com medidas, 2 suítes final 01":["Plano con medidas, 2 suites final 01","Floor plan with dimensions, two-suite 01-line units"],
  "Planta com medidas, 2 suítes final 06":["Plano con medidas, 2 suites final 06","Floor plan with dimensions, two-suite 06-line unit"],
  "Planta com medidas do apartamento de 1 dormitório":["Plano con medidas del departamento de 1 dormitorio","Floor plan of the one-bedroom apartment with dimensions"],
  "Piscina climatizada no rooftop, perspectiva ilustrativa":["Piscina climatizada en el rooftop, perspectiva ilustrativa","Heated rooftop pool, illustrative rendering"],
  "Salão gourmet ao pôr do sol, perspectiva ilustrativa":["Salón gourmet al atardecer, perspectiva ilustrativa","Gourmet lounge at sunset, illustrative rendering"],
  "Salão gourmet e terraço do rooftop, perspectiva ilustrativa":["Salón gourmet y terraza del rooftop, perspectiva ilustrativa","Rooftop gourmet lounge and terrace, illustrative rendering"],
  "Vista aérea com o prédio, fotomontagem ilustrativa":["Vista aérea con el edificio, fotomontaje ilustrativo","Aerial view with the building, illustrative photomontage"],
  "Fachada à noite, perspectiva ilustrativa":["Fachada de noche, perspectiva ilustrativa","Facade at night, illustrative rendering"],
  "Fachada de dia, perspectiva ilustrativa":["Fachada de día, perspectiva ilustrativa","Facade by day, illustrative rendering"],
  /* galeria do araucaria.html: o render ao pôr do sol é o salão gourmet do rooftop, não a cobertura */
  "O salão gourmet ao pôr do sol":["El salón gourmet al atardecer","The gourmet lounge at sunset"],
  /* abertura do Reserva Araucária (convite do decorado) e botões de visita (dez/2026) */
  "Decorado aberto a partir de 28/12":["Departamento decorado abierto desde el 28/12","Show apartment open from 28 Dec"],
  "Decorado aberto para visitas":["Departamento decorado abierto para visitas","Show apartment open for visits"],
  "Sente no sofá antes de escolher o seu.":["Siéntate en el sofá antes de elegir el tuyo.","Sit on the sofa before you choose yours."],
  "Agendar minha visita":["Agendar mi visita","Book my visit"],
  /* título do mapa (iframe), lido por leitor de tela */
  "Mapa do Reserva Mariscal":["Mapa del Reserva Mariscal","Map of Reserva Mariscal"],
  "Mapa do Reserva Araucária":["Mapa del Reserva Araucária","Map of Reserva Araucária"],
  "Ampliar foto":["Ampliar foto","Enlarge photo"],
  /* texto alternativo das 3 fotos da cobertura 302 na página do Mariscal (também vai para a foto ampliada) */
  "Mesa redonda de jantar da cobertura 302 com a porta aberta para o terraço":["Mesa redonda de comedor del penthouse 302 con la puerta abierta a la terraza","Round dining table in penthouse 302 with the door open to the terrace"],
  "Suíte da cobertura 302 com cabeceira de palhinha":["Suite del penthouse 302 con cabecera de esterilla","Suite in penthouse 302 with a cane headboard"],
  "Terraço da cobertura 302 com mesa externa, hidromassagem e vista para a mata":["Terraza del penthouse 302 con mesa exterior, hidromasaje y vista al bosque","Terrace of penthouse 302 with an outdoor table, hot tub and a view of the forest"],
};
/* frases com número */
const R = [
  [/^Unidade (\d+), Disponível$/, ["Unidad $1, disponible","Unit $1, available"]],
  [/^Unidade (\d+), Decorado · à venda$/, ["Unidad $1, decorada, a la venta","Unit $1, decorated, for sale"]],
  [/^Unidade (\d+), Vendid[oa]$/, ["Unidad $1, vendida","Unit $1, sold"]],
  [/^Unidade (\d+), Reservad[oa]$/, ["Unidad $1, reservada","Unit $1, reserved"]],
  [/^Unidade (\w+)$/, ["Unidad $1","Unit $1"]],
  [/^(\d+) suítes$/, ["$1 suites","$1 suites"]],
  [/^(\+?\d+),(\d+)(\s?km²|%)$/, ["$1,$2$3","$1.$2$3"]],
  [/^(R\$ )?(\d{1,3})\.(\d{3})$/, ["$1$2.$3","$1$2,$3"]],
  [/^1 suíte$/, ["1 suite","1 suite"]],
  [/^de (\d+) unidades disponíveis$/, ["de $1 unidades disponibles","of $1 units available"]],
  [/^Reserva Mariscal Empreendimentos · Matrícula ([\d.]+) · Comercial (.+)$/, ["Reserva Mariscal Empreendimentos · Matrícula $1 · Ventas $2","Reserva Mariscal Empreendimentos · Property registration $1 · Sales $2"]],
  [/^Reserva Mariscal Empreendimentos · Registro de incorporação ([\w.-]+) · Comercial (.+)$/, ["Reserva Mariscal Empreendimentos · Registro del emprendimiento $1 · Ventas $2","Reserva Mariscal Empreendimentos · Development registration $1 · Sales $2"]],
  [/^Unidade (\w+), (.+)$/, ["Unidad $1, $2","Unit $1, $2"]],
  /* painel do espelho: "28 fotos" na foto grande e a planta de cada cobertura do Araucária (dez/2026) */
  [/^(\d+) fotos$/, ["$1 fotos","$1 photos"]],
  [/^Planta da cobertura (\d+)$/, ["Plano del penthouse $1","Penthouse $1 floor plan"]],
  [/^Planta humanizada da cobertura (\d+)$/, ["Plano amueblado del penthouse $1","Furnished floor plan of penthouse $1"]],
  [/^Planta com medidas da cobertura (\d+)$/, ["Plano con medidas del penthouse $1","Penthouse $1 floor plan with dimensions"]]
];
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const nl=(navigator.language||"").toLowerCase();
const qlang=(new URLSearchParams(location.search).get("lang")||"").toLowerCase();
if(/^(pt|es|en)$/.test(qlang)) store.set("rm-lang",qlang);
const lang = (window.RM_FORCED&&window.RM_FORCE) || store.get("rm-lang") || (nl.startsWith("es")?"es":nl.startsWith("pt")?"pt":nl?"en":"pt");
window.RM_LANG = lang;
const k = lang==="es"?0:lang==="en"?1:-1;

function t(s){
  if(k<0) return null;
  const tr=s.trim(); if(!tr) return null;
  if(D[tr]) return s.replace(tr, D[tr][k]);
  for(const [re,out] of R){ if(re.test(tr)) return s.replace(tr, tr.replace(re,out[k])); }
  if(k===1 && /^\d+,\d{2} m²$/.test(tr)) return s.replace(tr, tr.replace(",", "."));
  return null;
}
/* tradução de um texto solto, para os scripts que montam legendas na hora (galeria em tela cheia) */
window.rmTr=s=>{ const v=t(String(s||"")); return v==null?s:v; };
function run(root){
  if(k<0) return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)?2:1});
  const nodes=[]; while(w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n=>{ const v=t(n.nodeValue); if(v!=null) n.nodeValue=v; });
  (root.querySelectorAll?root:document).querySelectorAll("[alt],[placeholder],[aria-label],[title]").forEach(el=>{
    ["alt","placeholder","aria-label","title"].forEach(a=>{ if(el.hasAttribute(a)){ const v=t(el.getAttribute(a)); if(v!=null) el.setAttribute(a,v); } });
  });
}
/* seletor de idioma no topo */
function addSwitch(){
  const hs=document.querySelector(".hs-top"); const tools=hs||document.querySelector("header .tools"); if(!tools || tools.querySelector(".lang")) return;
  const box=document.createElement("div"); box.className="lang";
  box.innerHTML=["pt","es","en"].map(l=>`<button data-lang="${l}"${l===lang?' class="on"':""}><span>${l.toUpperCase()}</span></button>`).join("");
  box.onclick=e=>{ const b=e.target.closest("button"); if(!b||b.dataset.lang===lang) return; if(window.RM_GO) return window.RM_GO(b.dataset.lang); store.set("rm-lang",b.dataset.lang); const u=new URL(location.href); if(u.searchParams.has("lang")){ u.searchParams.set("lang",b.dataset.lang); location.href=u.href; } else location.reload(); };
  if(hs){ box.classList.add("hs-lang"); const w=hs.querySelector(".hs-wa"); hs.insertBefore(box,w); } else tools.prepend(box);
}
document.addEventListener("DOMContentLoaded",()=>{
  addSwitch();
  document.documentElement.lang = {es:"es",en:"en"}[lang]||"pt-BR";
  run(document.body);
  if(k>=0) new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType===1) run(n); else if(n.nodeType===3){ const v=t(n.nodeValue); if(v!=null) n.nodeValue=v; } }))).observe(document.body,{childList:true,subtree:true});
});
})();
