/* Página do corretor parceiro. Lê o corretor do link (?n=&f=&cr=) e mostra um empreendimento (window.HS_E) ou os dois.
   Idiomas: português, espanhol e inglês. O idioma vem de ?lang=es|en|pt, da escolha salva (rm-lang) ou do navegador (js/i18n-emp.js).
   Textos desta página usam T(pt, es, en); textos dos empreendimentos (dados.js) são traduzidos pelo i18n-emp.js. */
(function(){
  const E = window.EMPREENDIMENTOS, q = new URLSearchParams(location.search);
  const LG = window.RM_LANG || "pt";
  const T = (p, e, n) => LG === "es" ? e : LG === "en" ? n : p;
  const store=(()=>{const L=k=>{try{return localStorage.getItem(k)}catch(e){return null}},S=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},CK=/^rm-corretor(-x)?$/,SS={get:k=>(window.RM_COR||{})[k]||null,set:()=>{},del:()=>{}};/* Corretor só pelo endereço da página, sem guardar nada (regra em js/dados.js) */try{["rm-corretor","rm-corretor-x","rm-corretor-t","rm-corretor-x-t"].forEach(k=>localStorage.removeItem(k))}catch(e){}if((new URLSearchParams(location.search).get("c")||"").toLowerCase()==="comercial"){SS.del("rm-corretor");SS.del("rm-corretor-x");}return{get:k=>CK.test(k)?SS.get(k):L(k),set:(k,v)=>CK.test(k)?SS.set(k,v):S(k,v)};})();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const COMERCIAL = { nome: T("Comercial Reserva Mariscal", "Ventas Reserva Mariscal", "Reserva Mariscal Sales"), fone: (window.CONTATO && CONTATO.comercial) || "554797326550", tel: "5547997326550" };

  /* Corretor vem do link (?n=Nome&f=55DDDNUMERO&cr=CRECI). Sem link válido, o comercial. Nada fica guardado. */
  let b = null; const n = (q.get("n")||"").trim(), f = (q.get("f")||"").replace(/\D/g,""), cr = (q.get("cr")||"").trim().slice(0,20);
  if (n && f.length >= 12 && f.length <= 13) { b = { nome: n.slice(0,40), fone: f, creci: cr }; store.set("rm-corretor-x", JSON.stringify(b)); }
  else { try { b = JSON.parse(store.get("rm-corretor-x") || "null"); } catch(e) {} }
  const isB = !!b; if (!b) b = { nome: COMERCIAL.nome, fone: COMERCIAL.fone, tel: COMERCIAL.tel }; const TEL = b.tel || b.fone; /* número com o 9, para ligar e mostrar */
  const first = b.nome.split(" ")[0];
  /* Página de um empreendimento só (corretor-mariscal.html, corretor-araucaria.html) ou dos dois (corretor.html) */
  const pick = window.HS_E || q.get("e") || "";
  const ONE = (pick === "mariscal" || pick === "araucaria") ? pick : "";
  const NOME = ONE ? E[ONE].nome : "Reserva Mariscal " + T("e", "y", "and") + " Reserva Araucária";
  document.title = (isB ? b.nome + " · " : "") + NOME;
  const DO = nm => T("do " + nm, "del " + nm, "at " + nm);
  const MSG0 = T("vi a sua página " + (ONE ? "do " + E[ONE].nome : "da Reserva Mariscal") + " e quero mais informações.",
                 "vi tu página " + (ONE ? "del " + E[ONE].nome : "de Reserva Mariscal") + " y quiero más información.",
                 "I saw your page " + (ONE ? "about " + E[ONE].nome : "about Reserva Mariscal") + " and would like more information.");

  const siteUrl = (ONE ? ONE + ".html" : "index.html") + (isB ? "?n=" + encodeURIComponent(b.nome) + "&f=" + b.fone : "");
  document.getElementById("toSite").href = siteUrl; document.getElementById("ftSite").href = siteUrl;

  const wa = txt => window.open("https://wa.me/" + b.fone + "?text=" + encodeURIComponent(txt), "_blank", "noopener");
  const hi = isB ? T("Olá ", "Hola ", "Hi ") + first + ", " : T("Olá, ", "Hola, ", "Hi, ");
  document.querySelectorAll("[data-wa]").forEach(x => x.onclick = () => wa(hi + MSG0));
  const topWa = document.getElementById("topWa");
  if (topWa) topWa.textContent = isB ? T("Falar com ", "Hablar con ", "Talk to ") + first : T("Falar com o corretor", "Hablar con el corredor", "Talk to the broker");
  if (topWa && topWa.closest(".hs-wa")) topWa.closest(".hs-wa").setAttribute("aria-label", topWa.textContent);

  /* Quais empreendimentos mostrar: ?e=mariscal, ?e=araucaria ou os dois */
  const keys = ONE ? [ONE] : ["araucaria", "mariscal"];
  const mob = matchMedia("(max-width:700px)").matches;
  const numFmt = v => LG === "en" ? String(v) : String(v).replace(".", ",");
  const livres = k => E[k].unidades.filter(u => u.status === "disponivel" || u.status === "decorado");

  const HERO = {
    "": { pm: "img/abertura-por-do-sol.jpg?v=1", pd: "img/hero-mariscal-poster.jpg?v=4", vm: "", vd: "video/hero-mariscal.mp4?v=4",
          alt: mob ? T("Península do Canto Grande ao pôr do sol, entre a baía e a Praia de Mariscal", "Península de Canto Grande al atardecer, entre la bahía y la Playa de Mariscal", "Canto Grande peninsula at sunset, between the bay and Mariscal Beach") : T("Praia de Mariscal vista do alto", "Playa de Mariscal vista desde lo alto", "Mariscal Beach from above"),
          eye: T("Mariscal e Canto Grande", "Mariscal y Canto Grande", "Mariscal and Canto Grande") + " · Bombinhas · SC",
          h1: T("Dois endereços perto do mar, <em>com quem conhece cada um.</em>", "Dos direcciones junto al mar, <em>con quien conoce cada una.</em>", "Two addresses by the sea, <em>with someone who knows both.</em>") },
    /* Pôr do sol da abertura do site, parado e sem vídeo (pedido do Jonatan, 01/01/2027) */
    mariscal: { pm: "img/abertura-por-do-sol.jpg?v=1", pd: innerWidth * (window.devicePixelRatio || 1) > 2560 ? "img/por-do-sol-grande.jpg?v=1" : "img/abertura-por-do-sol.jpg?v=1", vm: "", vd: "",
          alt: T("Pôr do sol na península, com o morro, a baía dos barcos e o mar aberto", "Atardecer en la península, con el morro, la bahía de los barcos y el mar abierto", "Sunset over the peninsula, with the hill, the bay and the open sea"),
          eye: T("Reserva Mariscal · Praia de Mariscal · Bombinhas", "Reserva Mariscal · Playa de Mariscal · Bombinhas", "Reserva Mariscal · Mariscal Beach · Bombinhas"),
          h1: T("Pronto para morar, <em>a dois minutos do mar.</em>", "Listo para vivir, <em>a dos minutos del mar.</em>", "Ready to move in, <em>two minutes from the sea.</em>") },
    /* No celular fica a foto larga e parada, que mostra os dois mares juntos (pedido do Jonatan, 01/01/2027). O vídeo continua no computador */
    araucaria: { pm: "img/dois-mares.jpg?v=1", pd: "img/dois-mares.jpg?v=1", vm: "", vd: "video/hero-araucaria.mp4?v=2",
          alt: T("Península do Canto Grande vista do alto, entre dois mares", "Península de Canto Grande vista desde lo alto, entre dos mares", "The Canto Grande peninsula from above, between two seas"),
          eye: "Reserva Araucária · Canto Grande · Bombinhas",
          h1: T("No Canto Grande, <em>entre dois mares.</em>", "En Canto Grande, <em>entre dos mares.</em>", "In Canto Grande, <em>between two seas.</em>") }
  }[ONE];
  const SEC = {
    "": [T("Primeiro a obra, <em>depois a venda.</em>", "Primero la obra, <em>después la venta.</em>", "We build first, <em>then we sell.</em>"),
         T("O Reserva Mariscal foi erguido com capital próprio e entregue com habite⁠-⁠se e matrícula individual em cada unidade. O Reserva Araucária, no Canto Grande, tem incorporação registrada (R2-46.545) e patrimônio de afetação, que mantém o dinheiro da obra separado.",
           "El Reserva Mariscal se construyó con capital propio y se entregó con certificado de habitabilidad (habite⁠-⁠se) y matrícula individual para cada unidad. El Reserva Araucária, en Canto Grande, tiene el emprendimiento registrado (R2-46.545) y patrimonio de afectación, que mantiene el dinero de la obra separado.",
           "Reserva Mariscal was built with our own capital and delivered with an occupancy permit and an individual title deed for every unit. Reserva Araucária, in Canto Grande, is a registered development (R2-46.545) with ring-fenced project assets, which keep the construction money separate.")],
    mariscal: [T("Primeiro a obra, <em>depois a venda.</em>", "Primero la obra, <em>después la venta.</em>", "We build first, <em>then we sell.</em>"),
         T("O Reserva Mariscal foi erguido com capital próprio e entregue com habite⁠-⁠se e matrícula individual em cada unidade, a 150 metros da Praia de Mariscal.",
           "El Reserva Mariscal se construyó con capital propio y se entregó con certificado de habitabilidad (habite⁠-⁠se) y matrícula individual para cada unidad, a 150 metros de la Playa de Mariscal.",
           "Reserva Mariscal was built with our own capital and delivered with an occupancy permit and an individual title deed for every unit, 150 metres from Mariscal Beach.")],
    araucaria: [T("Obra registrada, <em>dinheiro protegido.</em>", "Obra registrada, <em>dinero protegido.</em>", "A registered build, <em>your money protected.</em>"),
         T("O Reserva Araucária tem incorporação registrada (R2-46.545) e patrimônio de afetação, que mantém o dinheiro da obra separado das outras contas da construtora.",
           "El Reserva Araucária tiene el emprendimiento registrado (R2-46.545) y patrimonio de afectación, que mantiene el dinero de la obra separado de las demás cuentas de la constructora.",
           "Reserva Araucária is a registered development (R2-46.545) with ring-fenced project assets, which keep the construction money apart from the developer's other accounts.")]
  }[ONE];
  const EQ = isB ? esc(first) : T("a equipe", "el equipo", "our team");

  /* Em cima do nome: sem "seu" nem "sua", serve para homem e mulher, e diz em que a pessoa é especialista (01/01/2027) */
  const ESP = { mariscal: T("Especialista no Reserva Mariscal", "Especialista en el Reserva Mariscal", "Reserva Mariscal specialist"),
                araucaria: T("Especialista no Reserva Araucária", "Especialista en el Reserva Araucária", "Reserva Araucária specialist") }[ONE]
              || T("Especialista Reserva Mariscal", "Especialista Reserva Mariscal", "Reserva Mariscal specialist");
  let h = "";
  /* Abertura */
  h += `<section class="hs-hero hs-hero-${ONE || "geral"}">
    <div class="hs-ft"><img class="poster" src="${mob ? HERO.pm : HERO.pd}" alt="${HERO.alt}">
    ${(mob ? HERO.vm : HERO.vd) ? `<video id="hv" muted playsinline preload="none" poster="${mob ? HERO.pm : HERO.pd}" aria-hidden="true"></video>` : ""}</div>
    <div class="hs-in">
      <div>
        <p class="hs-eye">${HERO.eye}</p>
        <h1>${HERO.h1}</h1>
      </div>
      <div class="hs-card">
        <small>${isB ? ESP : T("Atendimento", "Atención", "Contact")}</small>
        <p class="nm">${esc(b.nome)}</p>
        <p class="cr">${b.creci ? "CRECI " + esc(b.creci) + " · " : ""}+${TEL.slice(0,2)} (${TEL.slice(2,4)}) ${TEL.slice(4,-4)}-${TEL.slice(-4)}</p>
        <div class="acts">
          <button class="hs-wa" type="button" id="cWa"${isB ? ` aria-label="${T("Conversar com", "Hablar con", "Chat with")} ${esc(first)}, WhatsApp"` : ""}>${isB ? T("Conversar com", "Hablar con", "Chat with") + " " + esc(first) : T("Conversar no WhatsApp", "Escribir por WhatsApp", "Chat on WhatsApp")}</button>
          <a class="hs-btn2" href="tel:+${TEL}">${T("Ligar", "Llamar", "Call")}</a>
          <button class="hs-btn2" type="button" id="vcf">${T("Salvar contato", "Guardar contacto", "Save contact")}</button>
        </div>
      </div>
    </div>
  </section>`;

  /* O lugar, logo depois da abertura: a cena antes do prédio. Só fatos que o site já conta (sol, rua, praia) */
  const LUG = { mariscal: { f: "img/mariscal-cond/descida-praia.jpg?v=1", c: "em-pe",
      h: T("A praia <em>antes do café.</em>", "La playa <em>antes del desayuno.</em>", "The beach <em>before breakfast.</em>"),
      p: T("Em Mariscal, o sol nasce no mar. Da porta do prédio até a areia são dois minutos a pé, sem carro e sem pressa. Dá tempo de ver o dia começar e voltar para o café.", "En Mariscal, el sol sale del mar. De la puerta del edificio a la arena son dos minutos a pie, sin auto y sin prisa. Da tiempo de ver empezar el día y volver para el desayuno.", "In Mariscal, the sun rises out of the sea. From the front door to the sand is a two-minute walk, no car and no hurry. There is time to watch the day begin and be back for breakfast."),
      l: T("A descida para a praia", "La bajada a la playa", "The way down to the beach") },
    araucaria: { c: "do-alto",
      h: T("De que lado você quer <em>ver o mar hoje?</em>", "¿De qué lado quieres <em>ver el mar hoy?</em>", "Which side will you <em>see the sea from today?</em>"),
      p: T("O sol nasce na Praia de Mariscal e se põe na baía do Canto Grande. O prédio fica entre as duas, e você vai a pé.", "El sol sale en la Playa de Mariscal y se pone en la bahía de Canto Grande. El edificio está entre las dos, y vas a pie.", "The sun rises over Mariscal Beach and sets over Canto Grande bay. The building sits between the two, and you can walk to both.") } }[ONE];
  /* do alto também se vê o Reserva Mariscal: o toque leva à página dele com o mesmo corretor */
  const irPara = k => { const p = new URLSearchParams(location.search); p.delete("apto"); p.delete("dentro"); p.delete("e"); if (LG !== "pt") p.set("lang", LG); else p.delete("lang"); return "corretor-" + k + ".html" + (p.toString() ? "?" + p : ""); };
  if (LUG) h += `<section class="hs-sec hs-lugar ${LUG.c}"><div class="hs-in">
    <div><p class="hs-eye" style="color:var(--copper)">${T("O lugar", "El lugar", "The place")}</p>
    <h2>${LUG.h}</h2>
    <p class="hs-lead">${LUG.p}</p></div>
    ${ONE === "araucaria" ? `<div class="da" data-do-alto data-idioma="${LG}" data-ir="#unidades" data-vista='#unVt [data-v="maq"]' data-mariscal="${esc(irPara("mariscal"))}"></div>` : `<figure><div class="hs-cam"><img src="${LUG.f}" alt="${LUG.l}" loading="lazy"></div><figcaption>${LUG.l}</figcaption></figure>`}
  </div></section>`;

  /* Empreendimentos */
  h += `<section class="hs-sec"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">${ONE ? T("O empreendimento", "El emprendimiento", "The building") : T("Os empreendimentos", "Los emprendimientos", "The buildings")}</p>
    <h2>${SEC[0]}</h2>
    <p class="hs-lead">${SEC[1]}</p>
    ${keys.length > 1 ? `<div class="hs-tabs" role="tablist">${keys.map((k,i) => `<button type="button" data-k="${k}" class="${i?"":"on"}">${E[k].nome}</button>`).join("")}</div>` : ""}
    <div id="empBox"></div>
  </div></section>`;

  /* Vista do alto com os dois prédios, no hotsite geral e no do Mariscal (02/01/2027). No do Araucária ela já está em O lugar */
  if (ONE !== "araucaria") h += `<section class="hs-sec hs-alto" id="vista-do-alto"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">${T("Entre dois mares", "Entre dos mares", "Between two seas")}</p>
    <h2>${T("Veja onde fica <em>cada prédio.</em>", "Mira dónde está <em>cada edificio.</em>", "See where <em>each building stands.</em>")}</h2>
    <p class="hs-lead">${T("Toque em um prédio e a câmera desce até a porta.", "Toca un edificio y la cámara baja hasta la puerta.", "Tap a building and the camera descends to the door.")}</p>
    <div class="da" data-do-alto data-casa data-idioma="${LG}" data-ir="#unidades" data-araucaria="${esc(irPara("araucaria"))}" ${ONE ? 'data-aqui="mariscal"' : `data-mariscal="${esc(irPara("mariscal"))}"`}></div>
  </div></section>`;

  /* Galeria */
  h += `<section class="hs-sec"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">${T("Galeria", "Galería", "Gallery")}</p>
    <h2>${T("Como é <em>por dentro.</em>", "Cómo es <em>por dentro.</em>", "What it's like <em>inside.</em>")}</h2>
    <div id="galBox"></div>
    <div id="assBox"></div>
  </div></section>`;

  /* Unidades disponíveis */
  h += `<section class="hs-sec alt" id="unidades"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">${T("As unidades", "Las unidades", "The units")}</p>
    <h2>${T("Disponíveis hoje, <em>andar por andar.</em>", "Disponibles hoy, <em>piso por piso.</em>", "Available today, <em>floor by floor.</em>")}</h2>
    <p class="hs-lead">${T("A incorporadora mantém a lista em dia. O valor de cada unidade, " + EQ + " envia pelo WhatsApp.",
      "La desarrolladora mantiene la lista al día. El precio de cada unidad te lo envía " + EQ + " por WhatsApp.",
      "The developer keeps this list up to date. For the price of any unit, " + EQ + " will reply on WhatsApp.")}</p>
    <div id="espelho" data-v="esp">
      <div class="hs-vc"><p class="hs-cnt" id="unCnt"></p>
      <div class="hs-vt" id="unVt" role="group" aria-label="${T("Como ver as unidades", "Cómo ver las unidades", "How to view the units")}" hidden><button type="button" data-v="maq" aria-pressed="false">${T("Maquete 3D", "Maqueta 3D", "3D model")}</button><button type="button" data-v="esp" aria-pressed="true">${T("Espelho", "Mapa", "Chart")}</button></div></div>
      <div id="unMaq" data-maquete data-idioma="${LG}" hidden></div>
      <div id="unBox"></div>
    </div>
    <div class="hs-tabela"><p>${T("Quer a tabela completa, com todas as unidades, valores e formas de pagamento?", "¿Quieres la tabla completa, con todas las unidades, precios y formas de pago?", "Would you like the full price list, with every unit, price and payment option?")}</p><button class="hs-wa" type="button" id="tabWa">${T("Pedir a tabela atualizada", "Pedir la tabla actualizada", "Request the current price list")}</button></div>
  </div></section>`;

  /* Vídeos escolhidos do empreendimento */
  h += `<section class="hs-sec alt" id="hsVid"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">${T("Em vídeo", "En video", "On video")}</p>
    <h2>${T("Veja antes <em>de vir.</em>", "Míralo antes <em>de venir.</em>", "See it before <em>you come.</em>")}</h2>
    <div class="vgrid" id="vidBox"></div>
  </div></section>`;

  /* Andamento da obra (só Araucária) */
  h += `<section class="hs-sec" id="hsObra" hidden><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">${T("Andamento da obra", "Avance de la obra", "Construction progress")}</p>
    <h2>${T("A obra, <em>etapa por etapa.</em>", "La obra, <em>etapa por etapa.</em>", "The build, <em>stage by stage.</em>")}</h2>
    <div class="hs-obra" id="obraBox"></div>
    <div class="vgrid" id="obraVid"></div>
  </div></section>`;

  /* Depoimento de comprador */
  h += `<section class="hs-sec alt"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">${T("Quem comprou conta", "Lo cuenta quien compró", "In a buyer's words")}</p>
    <div class="dq" style="border-bottom:0;margin-bottom:0">
      <blockquote class="dq-main"><p>${T("“Visitamos muitos apartamentos, mas me apaixonei por este. O que mais gostei no Reserva foi a qualidade, diferente dos outros lugares que vimos.”",
        "“Visitamos muchos departamentos, pero me enamoré de este. Lo que más me gustó de Reserva fue la calidad, distinta de los otros lugares que vimos.”",
        "“We visited a lot of apartments, but I fell in love with this one. What I liked most about Reserva was the quality, unlike the other places we saw.”")}</p></blockquote>
      <div class="dq-side">
        <blockquote><p>${T("“A atenção foi espetacular. Fazer o negócio foi fácil, como se estivéssemos comprando na Argentina.”",
          "“La atención fue espectacular. Hacer el negocio fue fácil, como si estuviéramos comprando en Argentina.”",
          "“The service was outstanding. Closing the deal was easy, as if we were buying in Argentina.”")}</p></blockquote>
        <p class="dq-who"><b>Elvis Damian Bubans</b><span>${T("Comprador, de Misiones, Argentina", "Comprador, de Misiones, Argentina", "Buyer from Misiones, Argentina")}</span></p>
        <button type="button" class="dq-play" id="dqPlay">${T("Ver o depoimento em vídeo", "Ver el testimonio en video", "Watch the video testimonial")}</button>
      </div>
    </div>
  </div></section>`;

  /* Localização */
  h += `<section class="hs-sec alt">${ONE === "mariscal" ? `<div class="hs-in"><figure class="hs-pan"><img src="img/dois-mares.jpg?v=1" alt="${T("A península vista do alto, entre dois mares", "La península vista desde lo alto, entre dos mares", "The peninsula from above, between two seas")}" loading="lazy"><figcaption>${T("A península, entre dois mares", "La península, entre dos mares", "The peninsula, between two seas")}</figcaption></figure></div>` : ""}<div class="hs-in hs-map">
    <div>
      <p class="hs-eye" style="color:var(--copper)">${T("Localização", "Ubicación", "Location")}</p>
      <h2 id="mapH"></h2>
      <p class="hs-lead" id="mapP" style="margin-bottom:0"></p>
      <a class="hs-wa go" id="mapGo" target="_blank" rel="noopener">${T("Abrir no mapa", "Abrir en el mapa", "Open in Maps")}</a>
    </div>
    <iframe id="mapF" loading="lazy" title="${T("Mapa", "Mapa", "Map")}" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div></section>`;

  document.getElementById("hs").innerHTML = h;
  /* A vista do alto (js/do-alto.js): a pessoa olha de um lado ao outro e chega até o prédio. A mesma peça está em araucaria.html */
  if (document.querySelector("[data-do-alto]")) { const a = document.createElement("script"); a.src = "js/do-alto.js?v=8"; document.body.appendChild(a); }

  /* Catálogos em PDF. O do Mariscal entra quando houver versão sem o mapa de vagas e sem a página de condições. */
  const CAT = { araucaria: { pt: "docs/catalogo-reserva-araucaria.pdf", es: "docs/catalogo-reserva-araucaria-es.pdf" } };
  const prazo = { mariscal: T("Pronto para morar · entregue em 2023", "Listo para vivir · entregado en 2023", "Ready to move in · completed in 2023"),
                  araucaria: T("Em obras · entrega prevista para setembro de 2028", "En obra · entrega prevista para septiembre de 2028", "Under construction · completion expected September 2028") };
  const perto = { mariscal: T("A 150 metros da Praia de Mariscal, cerca de 2 minutos a pé.", "A 150 metros de la Playa de Mariscal, unos 2 minutos a pie.", "150 metres from Mariscal Beach, about a 2-minute walk."),
                  araucaria: T("No Canto Grande, entre a Praia de Mariscal e a baía. Você vai a pé a uma e à outra.", "En Canto Grande, entre la Playa de Mariscal y la bahía. Vas a pie a una y a la otra.", "In Canto Grande, between Mariscal Beach and the bay. You can walk to both.") };

  const fotosDe = (D, u) => (D.fotos && D.fotos[u.un]) || (D.fotosTipo && D.fotosTipo[u.tipo]) || [];
  const lbx = document.getElementById("lbx"), lbS = document.getElementById("lbxS");
  let lbUn = null, lbD = null, sairLb = null, volta = null;
  const lbW = document.getElementById("lbxWa"), lbWt = lbW.textContent;
  function abrir(D, u) {
    const F = fotosDe(D, u); if (!F.length) return;
    window.rmTrack && rmTrack("ver_unidade", { unidade: u.un, empreendimento: D.nome, origem: "pagina_corretor" });
    janela(D, u, F, 0);
  }
  /* A mesma janela serve às fotos de uma unidade (u) e à galeria do prédio (u vazio), aberta na foto tocada (n) */
  function janela(D, u, F, n) {
    lbUn = u; lbD = D;
    document.getElementById("lbxT").textContent = u ? D.nome + " · " + u.un : D.nome;
    lbW.textContent = u ? lbWt : T("Conversar no WhatsApp", "Escribir por WhatsApp", "Chat on WhatsApp");
    lbS.innerHTML = F.map(f => `<figure><img src="${f[0]}" alt="${esc(f[1])}" loading="lazy"><figcaption>${f[2] ? `<b>${esc(f[1])}</b>${esc(f[2])}` : esc(f[1])}</figcaption></figure>`).join("");
    lbx.hidden = false; document.body.style.overflow = "hidden"; lbS.children[n].querySelector("img").loading = "eager"; lbS.scrollLeft = n * lbS.clientWidth; cnt();
    if (!sairLb && window.rmVoltar) sairLb = window.rmVoltar(fechar);
  }
  /* A foto e a legenda dela respondem ao toque */
  function toca(m, D, F, n) {
    const vai = () => { volta = m; janela(D, null, F, n); }, fg = m.closest("figure") || m;
    m.setAttribute("role", "button"); m.tabIndex = 0; fg.onclick = vai; fg.style.cursor = "pointer";
    m.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); vai(); } };
  }
  const cnt = () => { const n = lbS.children.length, i = Math.round(lbS.scrollLeft / (lbS.clientWidth || 1)); document.getElementById("lbxN").textContent = (i + 1) + T(" de ", " de ", " of ") + n; [i + 1, i + 2].forEach(j => { const f = lbS.children[j], m = f && f.querySelector("img"); if (m) m.loading = "eager"; }); };
  const fechar = () => { if (lbx.hidden) return; lbx.hidden = true; document.body.style.overflow = ""; if (volta) { volta.focus({ preventScroll: true }); volta = null; } if (sairLb) { const s = sairLb; sairLb = null; s(); } };
  lbS.addEventListener("scroll", cnt, { passive: true });
  document.getElementById("lbxX").onclick = fechar;
  addEventListener("keydown", e => { if (lbx.hidden) return; if (e.key === "Escape") fechar(); if (e.key === "ArrowRight") lbS.scrollBy({ left: lbS.clientWidth, behavior: "smooth" }); if (e.key === "ArrowLeft") lbS.scrollBy({ left: -lbS.clientWidth, behavior: "smooth" }); });
  document.getElementById("lbxP").onclick = () => lbS.scrollBy({ left: -lbS.clientWidth, behavior: "smooth" });
  document.getElementById("lbxNx").onclick = () => lbS.scrollBy({ left: lbS.clientWidth, behavior: "smooth" });
  lbW.onclick = () => wa(hi + (!lbUn ? T("vi as fotos do " + lbD.nome + " na sua página e quero mais informações.",
    "vi las fotos del " + lbD.nome + " en tu página y quiero más información.",
    "I saw the photos of " + lbD.nome + " on your page and would like more information.") : T("vi as fotos da unidade " + lbUn.un + " do " + lbD.nome + " na sua página. Pode me mandar o valor e as condições?",
    "vi las fotos de la unidad " + lbUn.un + " del " + lbD.nome + " en tu página. ¿Me puedes enviar el precio y las condiciones?",
    "I saw the photos of unit " + lbUn.un + " at " + lbD.nome + " on your page. Could you send me the price and terms?")));

  /* Pisos, tipos e status no idioma escolhido */
  const ANDAR = { "Garden": T("Garden", "Garden", "Garden"), "Tipo": T("Tipo", "Planta tipo", "Standard floor"), "Duplex": T("Duplex", "Dúplex", "Duplex") };
  const andarTr = s => ANDAR[s] || (LG === "pt" ? s : s.replace(/^(\d+)º andar$/, T("", "Piso $1", "Floor $1")).replace(/^(\d+)º · coberturas e rooftop$/, T("", "$1º · penthouses y rooftop", "Floor $1 · penthouses and rooftop")));
  const TIPO = { "duplex": T("duplex", "dúplex", "duplex"), "Flat": T("1 dormitório", "1 dormitorio", "1 bedroom"), "Cobertura": T("Cobertura", "Penthouse", "Penthouse"), "Garden": "Garden", "Tipo": T("Tipo", "Planta tipo", "Standard"), "Duplex": T("Duplex", "Dúplex", "Duplex") };
  const tipoTr = s => s === "Flat" ? TIPO.Flat : LG === "pt" ? s : LG === "en" && s === "Cobertura duplex" ? "Duplex penthouse" : s.split(" ").map(w => TIPO[w] || w).join(" ").replace(/suítes?/, T("", "suites", "suites")).replace(/cobertura/i, T("", "penthouse", "penthouse"));
  const pl = (nr, one, many) => nr + " " + (nr > 1 ? many : one);

  /* Andamento da obra (dados.js muda todo mês): frases conhecidas traduzidas aqui; meses sempre traduzidos.
     Ao trocar o "destaque" ou a nota de uma etapa em dados.js, acrescente a tradução em OBT. Sem tradução, fica em português. */
  const OBT = {
    "A laje que forma o teto da cobertura foi concretada em 18/12/2026. O tipo 02 está com a alvenaria concluída, o tipo 01 já tem as instalações feitas e em janeiro começa a estrutura da caixa d’água.":
      ["La losa que forma el techo del penthouse se hormigonó el 18/12/2026. El piso tipo 02 tiene la mampostería terminada, el tipo 01 ya tiene las instalaciones hechas y en enero empieza la estructura del tanque de agua.",
       "The slab that forms the penthouse roof was poured on 18 Dec 2026. Masonry on standard floor 02 is finished, floor 01 already has its building services in place, and work on the water tank structure starts in January."],
    "Canteiro, terraplanagem e fundações": ["Obrador, movimiento de suelos y fundaciones", "Site setup, earthworks and foundations"],
    "Estrutura": ["Estructura", "Structure"], "Alvenaria": ["Mampostería", "Masonry"],
    "Instalações e reboco interno": ["Instalaciones y revoque interior", "Building services and interior plaster"],
    "Impermeabilização e contrapiso": ["Impermeabilización y contrapiso", "Waterproofing and screed"],
    "Revestimentos, gesso e pintura interna": ["Revestimientos, yeso y pintura interior", "Finishes, plaster and interior paint"],
    "Fachadas, esquadrias e telhado": ["Fachadas, aberturas y techo", "Façades, windows and roof"],
    "Portas e vasos sanitários": ["Puertas e inodoros", "Doors and toilets"],
    "Paisagismo, mobiliário da área social e limpeza final": ["Paisajismo, mobiliario de las áreas comunes y limpieza final", "Landscaping, common-area furniture and final cleaning"],
    "Entrega das chaves": ["Entrega de llaves", "Key handover"],
    "tipo 02 concluído": ["tipo 02 terminado", "floor 02 finished"],
    "instalações do tipo 01 concluídas": ["instalaciones del tipo 01 terminadas", "floor 01 services finished"],
    "Início da obra": ["Inicio de la obra", "Construction start"], "Baldrame": ["Vigas de fundación", "Ground beam"],
    "Laje da garagem": ["Losa del garaje", "Garage slab"], "Rampa e pilares": ["Rampa y columnas", "Ramp and columns"],
    "Laje tipo 01": ["Losa tipo 01", "Floor 01 slab"], "Laje tipo 02": ["Losa tipo 02", "Floor 02 slab"], "Laje tipo 03": ["Losa tipo 03", "Floor 03 slab"],
    "Rooftop e piscina": ["Rooftop y piscina", "Rooftop and pool"], "O decorado": ["El decorado", "The show unit"],
    "Concreto da hélice": ["Hormigón de los pilotes", "Pile concrete"], "Concretagem do baldrame": ["Hormigonado de las vigas de fundación", "Ground beam pour"],
    "Concretagem": ["Hormigonado", "Concrete pour"], "O decorado, pela Voo Arquitetura": ["El decorado, por Voo Arquitetura", "The show unit, by Voo Arquitetura"], "Como o projeto de interiores foi pensado": ["Cómo se pensó el proyecto de interiores", "How the interior design was conceived"], "O que falta para a entrega": ["Lo que falta para la entrega", "What's left before handover"],
    "unidades no prédio": ["unidades en el edificio", "units in the building"], "O olhar das arquitetas": ["La mirada de las arquitectas", "The architects' view"], "Como os interiores do Reserva Mariscal foram pensados": ["Cómo se pensaron los interiores del Reserva Mariscal", "How the Reserva Mariscal interiors were conceived"], "Praia de Mariscal vista de drone": ["Playa de Mariscal desde el dron", "Mariscal Beach by drone"]
  };
  const MES = { jan: ["ene", "Jan"], fev: ["feb", "Feb"], mar: ["mar", "Mar"], abr: ["abr", "Apr"], mai: ["may", "May"], jun: ["jun", "Jun"], jul: ["jul", "Jul"], ago: ["ago", "Aug"], set: ["sep", "Sep"], out: ["oct", "Oct"], nov: ["nov", "Nov"], dez: ["dic", "Dec"] };
  const ki = LG === "es" ? 0 : 1;
  const MM = "jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez";
  const mes = s => s.replace(new RegExp(" a (?=(" + MM + ")\\b)", "g"), LG === "en" ? " to " : " a ").replace(new RegExp("\\b(" + MM + ")(?=\\/|\\b)", "g"), m => MES[m][ki]);
  const trO = s => { if (LG === "pt" || !s) return s; return s.split(" · ").map(p => OBT[p] ? OBT[p][ki] : mes(p)).join(" · "); };

  /* Unidades do Araucária: maquete 3D (a mesma da página do empreendimento) e espelho.
     js/maquete.js e css/maquete.css só carregam quando a pessoa chega perto. Se falharem, fica o espelho.
     Aqui a maquete fala sempre com o corretor desta página: valor e visita abrem o WhatsApp dele, e o apartamento enviado leva o link dele. */
  /* Link desta página aberta numa unidade, com o corretor junto */
  const linkUn = (k, un) => { const p = new URLSearchParams(); if (isB) { p.set("n", b.nome); p.set("f", b.fone); if (b.creci) p.set("cr", b.creci); } if (LG !== "pt") p.set("lang", LG); ["utm_source", "utm_medium", "utm_campaign"].forEach(x => { if (q.get(x)) p.set(x, q.get(x)); }); p.set("apto", un); return "corretor-" + k + ".html?" + p; };
  function enviaUn(k, u, bt) {
    const url = new URL(linkUn(k, u.un), location.href).href, era = bt.textContent, t = E[k].nome + ", " + T("unidade ", "unidad ", "unit ") + u.un + ". " + T("Veja como é.", "Mira cómo es.", "See what it's like.");
    const copia = () => { const p = () => prompt(T("Copie o link", "Copia el enlace", "Copy the link"), url), ok = () => { bt.textContent = T("Link copiado", "Enlace copiado", "Link copied"); setTimeout(() => { bt.textContent = era; }, 2200); }; if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(ok, p); else p(); };
    window.rmTrack && rmTrack("envia_unidade", { unidade: u.un, empreendimento: k });
    if (navigator.share && matchMedia("(pointer:coarse)").matches) navigator.share({ title: E[k].nome, text: t, url }).catch(e => { if (e && e.name !== "AbortError") copia(); }); else copia();
  }
  const maq = document.getElementById("unMaq"), esp = document.getElementById("espelho");
  let vistaA = "maq", pertoM = false, pedidaM = false;
  const unA = un => E.araucaria.unidades.find(u => u.un === un), decoA = un => unA(un).status === "vendido";
  const falaA = un => hi + (decoA(un)
    ? T("quero visitar o apartamento " + un + " decorado do Reserva Araucária. Quais horários você tem?", "quiero visitar el departamento " + un + " decorado del Reserva Araucária. ¿Qué horarios tienes?", "I would like to visit show apartment " + un + " at Reserva Araucária. What times do you have?")
    : T("vi na maquete da sua página a unidade " + un + " do Reserva Araucária. Pode me mandar o valor e as condições?", "vi en la maqueta de tu página la unidad " + un + " del Reserva Araucária. ¿Me puedes enviar el precio y las condiciones?", "I saw unit " + un + " at Reserva Araucária in the 3D model on your page. Could you send me the price and terms?"));
  maq.rmHS = {
    chama: un => decoA(un) ? T("Combinar visita ao ", "Coordinar visita al ", "Arrange a visit to ") + un : T("Pedir o valor " + (/^60/.test(un) ? "da " : "do "), "Pedir el precio del ", "Ask the price of ") + un,
    wa: un => "https://wa.me/" + b.fone + "?text=" + encodeURIComponent(falaA(un)), fala: un => wa(falaA(un)),
    temFotos: un => !decoA(un) && fotosDe(E.araucaria, unA(un)).length > 0, fotos: un => abrir(E.araucaria, unA(un)),
    link: un => linkUn("araucaria", un)
  };
  function vista(v) {
    esp.dataset.v = v; maq.hidden = v !== "maq"; document.getElementById("unBox").hidden = v === "maq";
    document.querySelectorAll("#unVt button").forEach(x => x.setAttribute("aria-pressed", x.dataset.v === v));
    if (v === "maq" && pertoM) carregaMaq();
  }
  function carregaMaq() {
    if (pedidaM) return; pedidaM = true;
    const falha = () => { pedidaM = false; vistaA = "esp"; if (!maq.hidden) vista("esp"); };
    const f = new Image(); f.fetchPriority = "high"; f.src = "img/araucaria/volta/m/v" + (maq.clientWidth < 560 ? 308 : 326) + ".webp";   // a primeira imagem do prédio vem junto com o código
    const c = document.createElement("link"); c.rel = "stylesheet"; c.href = "css/maquete.css?v=11"; c.onerror = falha;
    c.onload = () => { const s = document.createElement("script"); s.src = "js/maquete.js?v=20"; s.onerror = falha; s.onload = () => { if (!maq.classList.contains("mq")) falha(); }; document.body.appendChild(s); };
    document.head.appendChild(c);
  }
  document.getElementById("unVt").onclick = e => { const x = e.target.closest("button"); if (x) { vistaA = x.dataset.v; vista(vistaA); } };

  function show(k) {
    const D = E[k];
    document.querySelectorAll(".hs-tabs button").forEach(x => x.classList.toggle("on", x.dataset.k === k));
    document.getElementById("empBox").innerHTML = `<div class="hs-emp">
      <img class="cover" src="${D.hero}" alt="${esc(D.nome)}" loading="lazy">
      <div>
        <span class="hs-st">${prazo[k]}</span>
        <h3>${esc(D.nome)}</h3>
        <p class="hs-addr">${esc(D.endereco)}</p>
        <div class="hs-nums">${D.numeros.map(x => `<div><b>${x[0]}${x[1] ? "<small style='font-size:.5em'> " + x[1] + "</small>" : ""}</b><span>${esc(trO(x[2]))}</span></div>`).join("")}</div>
        <ul class="hs-dif">${D.diferenciais.slice(0,6).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        ${CAT[k] ? `<div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1.8rem">${LG === "es" && CAT[k].es
            ? `<a class="hs-wa" href="${CAT[k].es}" target="_blank" rel="noopener" data-cat="${k}-es">Descargar el catálogo (PDF)</a>`
            : `<a class="hs-wa" href="${CAT[k].pt}" target="_blank" rel="noopener" data-cat="${k}">${T("Baixar o catálogo (PDF)", "Descargar el catálogo (PDF)", "Download the brochure (PDF, Portuguese)")}</a>${CAT[k].es ? `<a class="hs-btn2" style="padding:.6rem 1.1rem" href="${CAT[k].es}" target="_blank" rel="noopener" data-cat="${k}-es">${T("Catálogo en español", "Catálogo en español", "Brochure in Spanish")}</a>` : ""}`}</div>` : ""}
      </div></div>`;

    /* Espelho do prédio, como na página do empreendimento: toque numa unidade livre para ver o cartão dela */
    const L = livres(k);
    const andarNome = a => andarTr((D.andares && D.andares[a]) || (a == 1 ? "Térreo · garden" : a + "º andar"));
    const cardU = u => `<div class="hs-u"><div class="n"><b>${u.un}</b>${u.status === "decorado" ? `<i class="dec">${T("Decorado", "Decorado", "Show unit")}</i>` : `<i>${T("Disponível", "Disponible", "Available")}</i>`}</div>
      <p>${/\d/.test(andarNome(u.andar)) ? esc(andarNome(u.andar)) + " · " : ""}${esc(tipoTr(u.tipo))}${/su[ií]te/i.test(u.tipo) || !(u.suites > 0) ? "" : " · " + pl(u.suites, T("suíte", "suite", "suite"), T("suítes", "suites", "suites"))} · ${numFmt(u.priv.toFixed(2))} ${T("m² privativos", "m² privados", "m² private area")}${u.vagas ? " · " + pl(u.vagas, T("vaga", "cochera", "parking space"), T("vagas", "cocheras", "parking spaces")) : ""}${u.box ? " · " + T("1 box", "1 box", "1 storage unit") : ""}</p>
      <div class="bt">${fotosDe(D,u).length ? `<button type="button" data-ft="${u.un}">${fotosDe(D,u).some(f => /planta/i.test(f[1])) ? T("Ver fotos e planta", "Ver fotos y plano", "See photos and floor plan") : T("Ver fotos", "Ver fotos", "See photos")}</button>` : ""}<button type="button" data-un="${u.un}">${T("Pedir valor desta unidade", "Pedir el precio de esta unidad", "Ask for this unit's price")}</button><button type="button" data-env="${u.un}">${T("Enviar esta unidade", "Enviar esta unidad", "Share this unit")}</button></div></div>`;
    const andares = [...new Set(D.unidades.map(u => u.andar))].sort((a, b) => b - a);
    const ST2 = { disponivel: T("Disponível", "Disponible", "Available"), decorado: T("Decorado à venda", "Decorado a la venta", "Show unit for sale"), vendido: T("Vendida", "Vendida", "Sold"), reservado: T("Reservada", "Reservada", "Reserved") };
    document.getElementById("unCnt").innerHTML = L.length ? `<b>${L.length}</b> ${T("de " + D.unidades.length + " unidades disponíveis.", "de " + D.unidades.length + " unidades disponibles.", "of " + D.unidades.length + " units available.")} <span class="hs-dc">${T("Toque numa unidade clara para ver os detalhes.", "Toca una unidad clara para ver los detalles.", "Tap a light-coloured unit to see the details.")}</span>` : "";
    document.getElementById("unVt").hidden = !(k === "araucaria" && L.length); vista(k === "araucaria" && L.length ? vistaA : "esp");
    document.getElementById("unBox").innerHTML = L.length ? `<div class="hs-esp"><div class="building">${andares.map(a => `<div class="floor"><div class="floor-label">${esc(andarNome(a))}</div><div class="units">${D.unidades.filter(u => u.andar === a).map(u => `<button type="button" class="unit ${u.status}" data-pick="${u.un}" ${u.status === "vendido" ? "disabled" : ""} aria-label="${T("Unidade", "Unidad", "Unit")} ${u.un}, ${ST2[u.status] || u.status}">${u.un}<small>${esc(u.tipo === "Flat" ? T("1 dorm.", "1 dorm.", "1 bed") : tipoTr(/^\d/.test(u.tipo) ? u.tipo : u.tipo.split(" ")[0]))}</small></button>`).join("")}</div></div>`).join("")}</div>
      <div class="legend"><span><i style="background:#fff;border:1px solid var(--navy)"></i>${ST2.disponivel}</span><span><i style="background:var(--copper)"></i>${ST2.decorado}</span><span><i style="background:#d9d4cc"></i>${ST2.vendido}</span></div>
      <div id="unSel"></div></div>`
      : `<p class="hs-lead">${T("No momento todas as unidades deste empreendimento estão vendidas. Fale com " + EQ + " para entrar na lista de revenda.", "En este momento todas las unidades de este emprendimiento están vendidas. Habla con " + EQ + " para entrar en la lista de reventa.", "All units in this building are currently sold. Talk to " + EQ + " to join the resale list.")}</p>`;
    const pick = un => { const u = D.unidades.find(x => x.un === un); if (!u || u.status === "vendido") return;
      document.querySelectorAll("#unBox .unit").forEach(x => x.classList.toggle("sel", x.dataset.pick === un));
      const s = document.getElementById("unSel"); s.innerHTML = cardU(u);
      s.querySelector("[data-un]").onclick = () => wa(hi + T("vi na sua página a unidade " + u.un + " do " + D.nome + ". Pode me mandar o valor e as condições?",
        "vi en tu página la unidad " + u.un + " del " + D.nome + ". ¿Me puedes enviar el precio y las condiciones?",
        "I saw unit " + u.un + " at " + D.nome + " on your page. Could you send me the price and terms?"));
      const f = s.querySelector("[data-ft]"); if (f) f.onclick = () => abrir(D, u);
      const en = s.querySelector("[data-env]"); if (en) en.onclick = () => enviaUn(k, u, en); };
    document.querySelectorAll("#unBox .unit").forEach(x => x.onclick = () => { pick(x.dataset.pick); if (mob) document.getElementById("unSel").scrollIntoView({ behavior: "smooth", block: "nearest" }); });
    if (L.length) pick((L.find(u => u.un === q.get("apto")) || L.find(u => u.status === "decorado") || L[0]).un);
    document.getElementById("tabWa").onclick = () => wa(hi + T("pode me mandar a tabela atualizada do " + D.nome + "?", "¿me puedes enviar la tabla actualizada del " + D.nome + "?", "could you send me the current price list for " + D.nome + "?"));

    /* Galeria em grupos, cada um com uma foto grande e as outras embaixo. A legenda fica sob a foto.
       Cada item é [arquivo, nome, frase]. Quando a foto já está em dados.js, a frase vem de lá. A fachada do topo não se repete aqui. */
    const tr2 = x => window.rmTr ? window.rmTr(x) : x;
    const g1 = (f, nome, frase) => { const d = D.galeria.find(g => g[0] === f); return [f, nome, frase || (d && d[2] ? tr2(d[2]) : "")]; };
    const C = "img/mariscal-cond/", A = "img/araucaria/";
    const GR = { mariscal: [
      [T("Cobertura 302, decorada", "Penthouse 302, decorado", "Penthouse 302, furnished"), [
        g1("img/ensaio/02-jantar-terraco.jpg", T("Jantar e terraço", "Comedor y terraza", "Dining and terrace"), T("A esquadria abre por inteiro", "La abertura se abre por completo", "The glass doors open all the way")),
        g1("img/ensaio/04-terraco.jpg", T("Terraço", "Terraza", "Terrace"), T("Mesa ao ar livre, com o morro à frente", "Mesa al aire libre, con el morro enfrente", "An outdoor table facing the hills")),
        g1("img/unidades/mariscal-302-61.jpg", "Spa", T("Hidromassagem no terraço", "Hidromasaje en la terraza", "Hot tub on the terrace")),
        g1("img/ensaio/03-suite.jpg", T("Suíte", "Suite", "Suite"), T("Cabeceira de palhinha", "Cabecera de esterilla", "Cane headboard")),
        g1("img/unidades/mariscal-302-57.jpg", T("Cozinha e churrasqueira", "Cocina y parrilla", "Kitchen and barbecue"), T("Abertas para o terraço", "Abiertas a la terraza", "Open to the terrace"))]],
      [T("O condomínio", "El edificio", "The building"), [
        g1(C + "09-piscina.jpg", T("Piscina", "Piscina", "Pool")),
        g1(C + "08-deck.jpg", T("Deck", "Deck", "Deck")),
        g1(C + "06-gourmet.jpg", T("Espaço gourmet", "Espacio gourmet", "Gourmet lounge")),
        g1(C + "07-gourmet-cozinha.jpg", T("Cozinha gourmet", "Cocina gourmet", "Gourmet kitchen")),
        g1(C + "10-festas.jpg", T("Salão de jogos", "Salón de juegos", "Games room")),
        g1(C + "11-festas-mesa.jpg", T("Mesa de jantar", "Mesa de comedor", "Dining table")),
        g1(C + "12-kids.jpg", T("Espaço kids", "Espacio kids", "Kids' room")),
        g1(C + "04-hall.jpg", T("Hall de entrada", "Hall de entrada", "Entrance hall")),
        g1(C + "05-hall-estar.jpg", T("Estar do hall", "Estar del hall", "Hall seating area")),
        g1(C + "03-porta.jpg", T("Porta de entrada", "Puerta de entrada", "Front door")),
        g1(C + "02-fachada.jpg", T("Fachada", "Fachada", "Façade")),
        g1(C + "13-predio-mar.jpg", T("O prédio e o mar", "El edificio y el mar", "The building and the sea")),
        g1(C + "01-localizacao.jpg", T("Rua Andaluzita", "Rua Andaluzita", "Rua Andaluzita"))]]],
    araucaria: [
      [T("Os apartamentos", "Los departamentos", "The apartments"), [
        g1(A + "dentro/302/sala.jpg", T("302 decorado, sala", "302 decorado, living", "302 show apartment, living room")),
        g1(A + "dentro/302/cozinha.jpg", T("302, cozinha", "302, cocina", "302, kitchen")),
        g1(A + "dentro/302/quarto.jpg", T("302, quarto", "302, dormitorio", "302, bedroom")),
        g1(A + "flat-living.jpg", T("1 dormitório", "1 dormitorio", "1 bedroom")),
        g1(A + "2s-living.jpg", T("2 suítes", "2 suites", "2 suites")),
        g1(A + "cob-living.jpg", T("Cobertura", "Penthouse", "Penthouse"))]],
      [T("O rooftop e o prédio", "El rooftop y el edificio", "The rooftop and the building"), [
        g1("img/araucaria-piscina.jpg", T("Piscina do rooftop", "Piscina del rooftop", "Rooftop pool")),
        g1("img/araucaria-salao.jpg", T("Salão gourmet", "Salón gourmet", "Gourmet lounge")),
        g1(A + "terraco.jpg", T("Pôr do sol", "Atardecer", "Sunset")),
        g1(A + "fachada-noturna.jpg", T("Entrada à noite", "Entrada de noche", "Entrance at night")),
        g1(A + "fachada-rua.jpg", T("Avenida Araucária", "Avenida Araucária", "Avenida Araucária")),
        g1(A + "rooftop-planta.jpg", T("Planta do rooftop", "Plano del rooftop", "Rooftop floor plan"))]]] }[k];
    document.getElementById("galBox").innerHTML = GR.map(([nome, L]) => `<h3 class="hs-gh">${nome}</h3><div class="hs-gal n${L.length % 4 === 1 ? 4 : 3}">${L.map(g => `<figure${/planta/.test(g[0]) ? ' class="pl"' : ""}><img src="${g[0]}" alt="${esc(g[1])}" loading="lazy"><figcaption>${esc(g[1])}</figcaption></figure>`).join("")}</div>`).join("");
    /* Quem assina cada projeto, em linha discreta no fim da galeria */
    const ASS = { mariscal: [["Fernanda Consonni", T("Interiores do prédio e das áreas comuns", "Interiores del edificio y de las áreas comunes", "Interiors of the building and common areas")], ["4 Elementos", T("Móveis do decorado e das áreas comuns", "Muebles del decorado y de las áreas comunes", "Furniture in the show apartment and common areas")]],
      araucaria: [["Cibeli Spolti", T("Arquitetura", "Arquitectura", "Architecture")], ["VOO Arquitetura", T("Interiores", "Interiores", "Interiors")], ["4 Elementos", T("Móveis do decorado e das áreas comuns", "Muebles del decorado y de las áreas comunes", "Furniture in the show apartment and common areas")]] }[k];
    document.getElementById("assBox").innerHTML = `<h3 class="hs-gh">${T("Quem assina", "Quiénes firman", "Designed by")}</h3><dl class="hs-ass">${ASS.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join("")}</dl>
      <div class="hs-4e${k === "mariscal" ? "" : " so"}"><div><h3>${T("Móveis <em>com autor.</em>", "Muebles <em>con autor.</em>", "Furniture <em>with a signature.</em>")}</h3>
      <p>${T("Um bom móvel tem nome e sobrenome. Alguém desenhou a curva do encosto, a altura do braço, o encaixe da madeira.", "Un buen mueble tiene nombre y apellido. Alguien dibujó la curva del respaldo, la altura del brazo, el encastre de la madera.", "A good piece of furniture has a name behind it. Someone drew the curve of the back, the height of the arm, the joint in the wood.")}</p>
      <p>${T("Encontrar essas peças é o trabalho da 4 Elementos, de Balneário Camboriú. Desde 2004, a casa reúne o desenho de brasileiros como Sergio Rodrigues e de grandes nomes de fora.", "Encontrar esas piezas es el trabajo de 4 Elementos, de Balneário Camboriú. Desde 2004, la casa reúne el diseño de brasileños como Sergio Rodrigues y de grandes nombres de afuera.", "Finding those pieces is the work of 4 Elementos, in Balneário Camboriú. Since 2004, the house has brought together designs by Brazilians such as Sergio Rodrigues and by leading names from abroad.")}</p>
      <p>${T("O nome vem de terra, água, ar e fogo. Para eles, a terra é sensação, a água é sentimento, o ar é pensamento e o fogo é intuição. É com esse olhar que escolhem cada peça.", "El nombre viene de tierra, agua, aire y fuego. Para ellos, la tierra es sensación, el agua es sentimiento, el aire es pensamiento y el fuego es intuición. Con esa mirada eligen cada pieza.", "The name comes from earth, water, air and fire. To them, earth is sensation, water is feeling, air is thought and fire is intuition. That is how they choose each piece.")}</p></div>
      ${k === "mariscal" ? `<figure><img src="img/unidades/mariscal-302-04.jpg" alt="${T("Sala da cobertura 302", "Living del penthouse 302", "Living room of penthouse 302")}" loading="lazy"><figcaption>${T("Sala da cobertura 302", "Living del penthouse 302", "Living room of penthouse 302")}</figcaption></figure>` : ""}</div>`;
    /* Tocar na foto da galeria ou na legenda dela, ou na da fachada lá em cima, abre grande e passa de uma para a outra */
    const G = [[D.hero, T("Fachada", "Fachada", "Façade"), D.nome]].concat(...GR.map(g => g[1]));
    document.querySelectorAll("#galBox img, #empBox .cover").forEach(m => {
      toca(m, D, G, Math.max(0, G.findIndex(g => g[0] === m.getAttribute("src"))));
    });
    /* As fotos soltas da página (a descida para a praia, a península, a sala da cobertura) abrem do mesmo jeito */
    const SO = [...document.querySelectorAll(".hs-cam img, .hs-pan img, .hs-4e img")], SG = SO.map(m => [m.getAttribute("src"), m.closest("figure").querySelector("figcaption").textContent]);
    SO.forEach((m, n) => toca(m, D, SG, n));

    /* Vídeos: o botão depois do vídeo leva ao WhatsApp do corretor desta página */
    const V = window.VIDEOS || {}, todos = [].concat(V.mariscal || [], V.araucaria || [], V.obra || [], V.depo || []);
    const pega = f => todos.find(v => v.file === "video/" + f + ".mp4");
    const SEL = { mariscal: ["apt-302", "arquitetas-mariscal", "salao-gourmet", "mariscal-drone"],
                  araucaria: ["cibeli-arquiteta", "plantas-araucaria", "voo-arq", "construtor-araucaria"] };
    const FALAR = T("Falar com ", "Hablar con ", "Talk to ") + (isB ? first : T("o comercial", "ventas", "our sales team"));
    const cards = (box, L) => { box.innerHTML = L.map((v, i) => `<button class="vcard" data-i="${i}"><span class="vthumb"${v.poster ? ` style="background-image:url(${v.poster})"` : ""}><i></i></span><b>${esc(v.t)}</b><small>${esc(v.d || "")}</small></button>`).join("");
      box.onclick = e => { const c = e.target.closest(".vcard"); if (!c) return; const v = L[c.dataset.i]; window.openVideo && openVideo(Object.assign({}, v, { wa: window.rmTr ? window.rmTr(v.t) : v.t, waT: FALAR })); }; };
    cards(document.getElementById("vidBox"), SEL[k].map(pega).filter(Boolean).map(v => Object.assign({}, v, { t: trO(v.t), d: trO(v.d) })));

    /* Andamento da obra do Araucária, com o percentual do cronograma e os vídeos das concretagens */
    const ob = document.getElementById("hsObra"), O = window.OBRA;
    ob.hidden = !(k === "araucaria" && O);
    if (!ob.hidden) {
      const pct = (O.curva.find(c => c[0] === O.atual) || [0, 0])[1];
      document.getElementById("obraBox").innerHTML = `<div class="hs-obra-n"><b>${numFmt(pct)}%</b><span>${T("da obra concluída em " + esc(O.atual) + ", segundo o cronograma físico. Entrega das chaves prevista para " + esc(O.chaves) + ".",
          "de la obra concluida en " + esc(mes(O.atual)) + ", según el cronograma físico. Entrega de llaves prevista para " + esc(mes(O.chaves)) + ".",
          "of the build completed as of " + esc(mes(O.atual)) + ", according to the construction schedule. Key handover expected " + esc(mes(O.chaves)) + ".")}</span></div>
        <p class="hs-lead">${esc(trO(O.destaque))}</p>
        <ul class="hs-etapas">${O.etapas.map(e => `<li><span>${esc(trO(e[0]))}</span><i style="--p:${e[1] == null ? 50 : e[1]}%" class="${e[1] == null ? "and" : ""}"></i><small>${e[1] == null ? T("em andamento", "en curso", "in progress") : e[1] + "%"} · ${esc(trO(e[2]))}</small></li>`).join("")}</ul>`;
      cards(document.getElementById("obraVid"), (V.obra || []).map(v => Object.assign({}, v, { t: trO(v.t), d: trO(v.d) })));
    }

    document.getElementById("mapH").innerHTML = esc(D.endereco.split("·")[0].trim()) + ` <em>${esc(k === "mariscal" ? "Mariscal" : "Canto Grande")}</em>`;
    document.getElementById("mapP").textContent = ONE === "mariscal" ? "" : perto[k];   // no Mariscal a distância já está na abertura e em O lugar
    document.getElementById("mapGo").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(D.mapa);
    document.getElementById("mapF").src = "https://www.google.com/maps?q=" + encodeURIComponent(D.mapa) + "&output=embed&hl=" + (LG === "pt" ? "pt-BR" : LG);
  }
  document.querySelectorAll(".hs-tabs button").forEach(x => x.onclick = () => show(x.dataset.k));
  show(keys[0]);
  /* Fundos alternados, contando só as partes que aparecem */
  const fundos = () => [...document.querySelectorAll("#hs > .hs-sec")].filter(x => !x.hidden).forEach((x, i) => x.classList.toggle("alt", i % 2 === 1));
  fundos(); document.querySelectorAll(".hs-tabs button").forEach(x => x.addEventListener("click", fundos));
  if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); pertoM = true; if (!maq.hidden) carregaMaq(); } }, { rootMargin: "900px 0px" }); io.observe(esp); } else { pertoM = true; if (!maq.hidden) carregaMaq(); }
  /* link de um apartamento (?apto=308): leva direto à maquete, que abre com ele fora do prédio */
  if (!maq.hidden && unA(q.get("apto"))) {
    let mexeu = false; ["wheel", "touchstart", "keydown", "pointerdown"].forEach(t => addEventListener(t, () => { mexeu = true; }, { once: true, passive: true }));
    const vai = () => { if (!mexeu) maq.scrollIntoView({ behavior: "instant", block: "start" }); };
    vai(); addEventListener("load", () => { vai(); setTimeout(vai, 350); });
  }

  /* No Mariscal, que não tem maquete, o mesmo link abre no cartão da unidade */
  if (ONE === "mariscal" && livres("mariscal").some(u => u.un === q.get("apto"))) {
    let mexeu = false; ["wheel", "touchstart", "keydown", "pointerdown"].forEach(t => addEventListener(t, () => { mexeu = true; }, { once: true, passive: true }));
    const vai = () => { if (!mexeu) document.getElementById("unSel").scrollIntoView({ behavior: "instant", block: "center" }); };
    vai(); addEventListener("load", () => { vai(); setTimeout(vai, 350); });
  }

  document.getElementById("cWa").onclick = () => wa(hi + MSG0);
  document.getElementById("dqPlay").onclick = () => window.openVideo && openVideo({ file: "video/depoimento-cliente.mp4", poster: "img/video/v-depoimento.jpg", t: T("Depoimento · Elvis Bubans", "Testimonio · Elvis Bubans", "Testimonial · Elvis Bubans"), vertical: true, wa: T("o depoimento do Elvis", "el testimonio de Elvis", "Elvis's testimonial"), waT: T("Falar com ", "Hablar con ", "Talk to ") + (isB ? first : T("o comercial", "ventas", "our sales team")) });

  /* Salvar contato (vCard) */
  document.getElementById("vcf").onclick = () => {
    const v = ["BEGIN:VCARD","VERSION:3.0","FN:" + b.nome, "ORG:" + (isB ? T("Corretor parceiro", "Corredor asociado", "Partner broker") + " · Reserva Mariscal" : "Reserva Mariscal Empreendimentos"), "TEL;TYPE=CELL:+" + TEL, b.creci ? "NOTE:CRECI " + b.creci : "", "URL:" + location.href, "END:VCARD"].filter(Boolean).join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([v], { type: "text/vcard" })); a.download = b.nome.replace(/[^\wÀ-ú ]/g,"") + ".vcf"; a.click();
  };

  /* Vídeo de abertura em loop, só se a conexão permitir */
  const hv = document.getElementById("hv"), cn = navigator.connection || {};
  if (hv && !cn.saveData && !/(^|-)(2g|3g)$/.test(cn.effectiveType || "") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    /* Loop com emenda suave: no último segundo (carros descendo a estrada, península ao fundo) o vídeo some devagar e revela a foto da copa da árvore, que é o primeiro quadro. Ele recomeça por baixo dela, sem pulo. */
    hv.style.transition = "opacity .9s ease";
    hv.addEventListener("timeupdate", () => { if (hv.duration && hv.duration - hv.currentTime < 1) hv.style.opacity = 0; });
    hv.addEventListener("ended", () => { hv.style.transition = "none"; hv.currentTime = 0; hv.play().catch(() => {}); });
    hv.addEventListener("seeked", () => { if (hv.currentTime < 1) { hv.style.opacity = 1; requestAnimationFrame(() => requestAnimationFrame(() => { hv.style.transition = "opacity .9s ease"; })); } });
    hv.src = mob ? HERO.vm : HERO.vd; hv.play().catch(() => {});
  }

  /* Rodapé no idioma escolhido e de acordo com a página */
  const setT = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
  if (LG !== "pt") {
    const lg = document.querySelectorAll(".legal2 p");
    if (lg[0]) lg[0].textContent = T("", "Página del corredor asociado, hecha a partir del sitio de Reserva Mariscal Empreendimentos (CNPJ 40.059.576/0001-49). La atención la brinda el corredor indicado arriba.",
      "Partner broker page, built from the Reserva Mariscal Empreendimentos website (CNPJ 40.059.576/0001-49). You will be assisted by the broker shown above.");
    if (lg[1]) lg[1].textContent = T("", "Imágenes, perspectivas y decorados son ilustrativos. Muebles y objetos de decoración no forman parte de la unidad, salvo cuando lo prevé el contrato. Disponibilidad y condiciones sujetas a cambios sin aviso." + (ONE === "mariscal" ? "" : " Reserva Araucária con el emprendimiento registrado bajo el R2-46.545 y patrimonio de afectación."),
      "Images, renderings and show units are for illustration only. Furniture and decor are not part of the unit unless stated in the contract. Availability and terms may change without notice." + (ONE === "mariscal" ? "" : " Reserva Araucária is a registered development under R2-46.545 with ring-fenced project assets."));
    if (lg[2]) { const a = lg[2].querySelectorAll("a"); if (a[0]) a[0].textContent = T("", "Política de privacidad", "Privacy policy"); if (a[1]) a[1].textContent = T("", "Preferencias de cookies", "Cookie settings"); }
  }
  if (ONE) {
    document.getElementById("ftSite").textContent = T("Ver a página completa do ", "Ver la página completa del ", "See the full page for ") + E[ONE].nome;
    if (ONE === "mariscal" && LG === "pt") document.querySelectorAll(".legal2 p").forEach(p => { p.innerHTML = p.innerHTML.replace(/ Reserva Araucária com incorporação registrada[^<]*/, ""); });
  } else if (LG !== "pt") setT("#ftSite", T("", "Ver el sitio completo de Reserva Mariscal", "See the full Reserva Mariscal website"));

  /* Fim da página: o convite para a visita, com o nome de quem enviou o link */
  setT("#ftBig", ""); document.getElementById("ftBig").innerHTML = T("Uma visita <em>no seu tempo.</em>", "Una visita <em>a tu ritmo.</em>", "A visit <em>at your own pace.</em>");
  const quem = isB ? esc(first) : T("Nossa equipe", "Nuestro equipo", "Our team");
  document.getElementById("ftBig").insertAdjacentHTML("afterend", `<p class="hs-lead">${{
      mariscal: T("A cobertura 302 está decorada, pronta para você ver por dentro.", "El penthouse 302 está decorado, listo para que lo veas por dentro.", "Penthouse 302 is furnished and ready for you to see inside."),
      araucaria: T("O apartamento 302 decorado recebe visitas com hora marcada.", "El departamento 302 decorado recibe visitas con cita previa.", "Show apartment 302 is open for visits by appointment.") }[ONE]
      || T("Os dois prédios têm um decorado para você ver por dentro.", "Los dos edificios tienen un decorado para que lo veas por dentro.", "Both buildings have a show apartment you can see inside.")} ${quem} ${T("combina o dia e o horário com você.", "coordina el día y el horario contigo.", "will arrange the day and time with you.")}</p>${isB ? `<p class="hs-fn">${esc(b.nome)}</p>${b.creci ? `<p class="hs-fc">CRECI ${esc(b.creci)}</p>` : ""}` : ""}`);
  const ftW = document.getElementById("ftWa");
  ftW.textContent = isB ? T("Conversar com ", "Hablar con ", "Chat with ") + first : T("Combinar uma visita", "Coordinar una visita", "Arrange a visit");
  ftW.onclick = () => wa(hi + T("quero combinar uma visita" + (ONE ? " ao " + E[ONE].nome : "") + ". Quais horários você tem?", "quiero coordinar una visita" + (ONE ? " al " + E[ONE].nome : "") + ". ¿Qué horarios tienes?", "I would like to arrange a visit" + (ONE ? " to " + E[ONE].nome : "") + ". What times do you have?"));
  /* Página com corretor: nada leva o cliente para o site. A marca sobe para o início e o link do rodapé sai */
  if (isB) {
    const ts = document.getElementById("toSite"); ts.href = "#"; ts.setAttribute("aria-label", T("Voltar ao início", "Volver al inicio", "Back to top"));
    ts.onclick = e => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); };
    document.getElementById("ftSite").closest("p").hidden = true;
    document.querySelectorAll('.legal2 a[href^="politica"]').forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
  }

  /* Botão do vídeo aberto pelo balão: a conversa vai para o corretor desta página */
  document.addEventListener("click", e => {
    const c = e.target.closest(".vcta"); if (!c) return;
    e.preventDefault(); e.stopPropagation();
    wa(hi + T("assisti ao vídeo " + (c.dataset.wa ? "sobre " + c.dataset.wa + " " : "") + "na sua página e quero mais informações.",
              "vi el video " + (c.dataset.wa ? "sobre " + c.dataset.wa + " " : "") + "en tu página y quiero más información.",
              "I watched the video " + (c.dataset.wa ? "about " + c.dataset.wa + " " : "") + "on your page and would like more information."));
  }, true);

  const top = document.getElementById("top");
  addEventListener("scroll", () => top.classList.toggle("solid", scrollY > innerHeight * .6), { passive: true });
})();
