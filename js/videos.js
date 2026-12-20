/* Renderiza listas de vídeo em [data-videos="home|mariscal|araucaria|obra"]. Toca só ao clicar.
   Aceita youtube:"código", drive:"id" ou file:"video/arquivo.mp4" (vertical:true para vídeo em pé).
   Qualquer botão com data-vfile="video/x.mp4" data-vt="título" também abre o vídeo. */
(function(){
  const src=v=>v.youtube?`https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0`:`https://drive.google.com/file/d/${v.drive}/preview`;
  /* Títulos e legendas dos vídeos em espanhol e inglês. A chave é o texto em português de js/dados.js,
     parte por parte (separadas por " · "). Vídeo novo sem tradução aparece em português. */
  const VT={
    "150 m da porta até a areia":["150 m de la puerta a la arena","150 m from the door to the sand"],
    "34 anos de Bombinhas":["34 años de Bombinhas","34 years of Bombinhas"],
    "A arquiteta do projeto":["La arquitecta del proyecto","The project architect"],
    "A escolha dos materiais do decorado":["La elección de los materiales del piloto","Choosing the materials for the show unit"],
    "A subida até a vista dos dois mares":["La subida hasta la vista de los dos mares","The climb to the view of both seas"],
    "Apresentado por Alfredo, corretor da VRM":["Presentado por Alfredo, corredor de VRM","Presented by Alfredo, VRM broker"],
    "Baldrame":["Vigas de fundación","Ground beams"],
    "Canto Grande ao pôr do sol":["Canto Grande al atardecer","Canto Grande at sunset"],
    "Canto Grande, Bombinhas":["Canto Grande, Bombinhas","Canto Grande, Bombinhas"],
    "Cibeli Spolti fala do Reserva Araucária":["Cibeli Spolti habla del Reserva Araucária","Cibeli Spolti on Reserva Araucária"],
    "Cobertura 302 decorada":["Penthouse 302 decorado","Penthouse 302, furnished"],
    "Cobertura 304":["Penthouse 304","Penthouse 304"],
    "Comentado pelo construtor":["Comentado por el constructor","Explained by the builder"],
    "Como o projeto de interiores foi pensado":["Cómo se pensó el proyecto de interiores","How the interior design was conceived"],
    "Como os interiores do Reserva Mariscal foram pensados":["Cómo se pensaron los interiores del Reserva Mariscal","How the Reserva Mariscal interiors were conceived"],
    "Comprador, de Misiones, Argentina":["Comprador, de Misiones, Argentina","Buyer from Misiones, Argentina"],
    "Concretagem":["Hormigonado","Concrete pour"],
    "Concretagem do baldrame":["Hormigonado de las vigas de fundación","Ground beam concrete pour"],
    "Concreto da hélice":["Hormigón de los pilotes","Pile concrete"],
    "Conheça o Reserva Araucária":["Conozca el Reserva Araucária","Discover Reserva Araucária"],
    "Corretor, sobre Bombinhas para os argentinos":["Corredor, sobre Bombinhas para los argentinos","Broker, on Bombinhas for Argentine buyers"],
    "Corretora parceira":["Corredora asociada","Partner broker"],
    "Cozinha completa no térreo":["Cocina completa en planta baja","Full kitchen on the ground floor"],
    "Decorado 202":["Piloto 202","Show unit 202"],
    "antes e depois":["antes y después","before and after"],
    "Depoimento":["Testimonio","Testimonial"],
    "Espaço gourmet":["Espacio gourmet","Gourmet space"],
    "Flat, 2 suítes e coberturas":["Flat, 2 suites y penthouses","Studio, 2 suites and penthouses"],
    "Garden 102":["Garden 102","Garden 102"],
    "Início da obra":["Inicio de la obra","Start of construction"],
    "Laje da garagem":["Losa del garaje","Garage slab"],
    "Laje tipo 01":["Losa tipo 01","Typical floor slab 01"],
    "Laje tipo 02":["Losa tipo 02","Typical floor slab 02"],
    "Localização":["Ubicación","Location"],
    "Mesa de sinuca, cozinha e mobiliário da 4 Elementos":["Mesa de pool, cocina y mobiliario de 4 Elementos","Pool table, kitchen and furniture by 4 Elementos"],
    "No escritório da Voo":["En el estudio de Voo","At the Voo studio"],
    "O decorado, pela Voo Arquitetura":["El piloto, por Voo Arquitetura","The show unit, by Voo Arquitetura"],
    "O mar de dentro no fim do dia":["El mar de adentro al final del día","The inner sea at the end of the day"],
    "O olhar das arquitetas":["La mirada de las arquitectas","Through the architects' eyes"],
    "O projeto explicado por quem constrói":["El proyecto explicado por quien lo construye","The project explained by those who build it"],
    "O prédio apresentado em um minuto":["El edificio presentado en un minuto","The building in one minute"],
    "O que a certificação avalia em Bombinhas":["Qué evalúa la certificación en Bombinhas","What the certification assesses in Bombinhas"],
    "O que te trouxe a Mariscal?":["¿Qué te trajo a Mariscal?","What brought you to Mariscal?"],
    "Para corretores":["Para corredores","For brokers"],
    "Parceiro":["Asociado","Partner"],
    "Paulo conversa com Ivan Bertemes sobre a cidade":["Paulo conversa con Ivan Bertemes sobre la ciudad","Paulo talks with Ivan Bertemes about the town"],
    "Perguntamos para quem estava na areia":["Les preguntamos a quienes estaban en la arena","We asked people on the beach"],
    "Plantas comentadas":["Plantas comentadas","Floor plans explained"],
    "Praia de Mariscal vista de drone":["Playa de Mariscal vista desde un dron","Mariscal Beach from a drone"],
    "Praias com Bandeira Azul":["Playas con Bandera Azul","Blue Flag beaches"],
    "Rampa e pilares":["Rampa y columnas","Ramp and columns"],
    "Rocco Imob, imobiliária parceira":["Rocco Imob, inmobiliaria asociada","Rocco Imob, partner agency"],
    "Salão de jogos":["Sala de juegos","Games room"],
    "Tipo 203":["Departamento 203","Apartment 203"],
    "Tour pela cobertura à venda":["Recorrido por el penthouse en venta","Tour of the penthouse for sale"],
    "Trilha do Morro do Macaco":["Sendero del Morro do Macaco","Morro do Macaco trail"],
    "Unidade disponível":["Unidad disponible","Available unit"],
    "Unidade vendida, antes e depois da decoração":["Unidad vendida, antes y después de la decoración","Sold unit, before and after furnishing"],
    "VRM Imóveis, imobiliária parceira":["VRM Imóveis, inmobiliaria asociada","VRM Imóveis, partner agency"],
    "Falar com o comercial":["Hablar con el área comercial","Talk to our sales team"]
  };
  const MES={jan:["ene","Jan"],fev:["feb","Feb"],mar:["mar","Mar"],abr:["abr","Apr"],mai:["may","May"],jun:["jun","Jun"],jul:["jul","Jul"],ago:["ago","Aug"],set:["sep","Sep"],out:["oct","Oct"],nov:["nov","Nov"],dez:["dic","Dec"]};
  const tv=s=>{ const k={es:0,en:1}[(document.documentElement.lang||"pt").slice(0,2)]; if(k===undefined||!s) return s;
    return String(s).split(" · ").map(p=>{
      const m=p.match(/^(?:(.*?)(?: em)? )?(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\/(\d{4})$/);
      const dt=m?MES[m[2]][k]+"/"+m[3]:""; if(m) p=m[1]||"";
      if(p==="Entre dois mares, vista de drone") p=["Entre dos mares, vista desde un dron en","Between two seas, drone view,"][k];
      else if(VT[p]) p=VT[p][k];
      return [p,dt].filter(Boolean).join(" ");
    }).join(" · "); };
  const trV=v=>Object.assign({},v,{t:tv(v.t),d:tv(v.d),tag:tv(v.tag),waT:tv(v.waT||"Falar com o comercial")});
  function open(v){ v=trV(v);
    let m=document.getElementById("vModal");
    if(!m){ m=document.createElement("div"); m.id="vModal"; m.className="vmodal"; document.body.appendChild(m);
      m.onclick=ev=>{ if(ev.target===m||ev.target.closest(".vx")) close(); };
      addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
      addEventListener("popstate",()=>{ if(m.classList.contains("open")) close(true); }); }
    const player=v.file
      ?`<video src="${v.file}"${v.poster?` poster="${v.poster}"`:""} controls autoplay playsinline></video>`
      :`<iframe src="${src(v)}" allow="autoplay; fullscreen" allowfullscreen title="${v.t}"></iframe>`;
    const cta=v.wa?`<button class="btn vcta" data-wa="${v.wa}">${v.waT}</button>`:"";
    /* Vídeo próprio: o cliente escolhe com ou sem som. Começa com som, porque ele clicou para assistir. */
    const lg=(document.documentElement.lang||"pt").slice(0,2), S={pt:["Som ligado","Sem som","Fechar"],es:["Con sonido","Sin sonido","Cerrar"],en:["Sound on","Sound off","Close"]}[lg]||["Som ligado","Sem som","Fechar"];
    const snd=v.file&&v.sound!==false?`<button class="vsnd" type="button"></button>`:"";
    m.innerHTML=`<div class="vframe${v.vertical?" vert":""}"><button class="vx" aria-label="${S[2]}">${S[2]} <b>×</b></button>${player}${snd}<p>${v.t}</p>${cta}</div>`;
    m.classList.add("open"); if(!history.state||!history.state.vmodal) history.pushState({vmodal:1},"");
    const ve=m.querySelector("video"), sb=m.querySelector(".vsnd");
    if(ve&&sb){ const paint=()=>{ sb.textContent=(ve.muted?"🔇 ":"🔊 ")+(ve.muted?S[1]:S[0]); };
      ve.muted=false; ve.play().catch(()=>{ ve.muted=true; ve.play().catch(()=>{}); paint(); });
      sb.onclick=()=>{ ve.muted=!ve.muted; paint(); }; ve.addEventListener("volumechange",paint); paint(); }
  }
  /* Fecha e volta para onde a pessoa estava. O botão voltar do celular também fecha. */
  function close(fromBack){ const m=document.getElementById("vModal"); if(!m||!m.classList.contains("open")) return; m.classList.remove("open"); m.innerHTML=""; if(!fromBack&&history.state&&history.state.vmodal) history.back(); }
  window.openVideo=open;
  /* As capas dos vídeos e as fotos marcadas com data-hsrc esperam o topo da página carregar.
     Com vídeo de abertura (classe hv), esperam ele terminar (ou a rolagem, ou 15 s). */
  window.rmAfterHero=window.rmAfterHero||(f=>{
    let d=0; const g=()=>{ if(d) return; d=1; removeEventListener("scroll",sc); f(); };
    const sc=()=>{ if(scrollY>40) g(); };
    addEventListener("scroll",sc,{passive:true});
    if(document.documentElement.classList.contains("hv")){ addEventListener("rm-hero-done",g,{once:true}); setTimeout(g,15000); return; }
    /* capa só com fotos: a foto e o título do topo carregam primeiro, as fotos de baixo logo em seguida
       (ao terminar de carregar a capa, no primeiro toque de rolagem ou em 4 s, o que vier antes) */
    if(document.readyState==="complete") setTimeout(g,0); else addEventListener("load",()=>setTimeout(g,0),{once:true});
    setTimeout(g,4000);
  });
  document.querySelectorAll("[data-videos]").forEach(box=>{
    const L=((window.VIDEOS||{})[box.dataset.videos]||[]).map(trV);
    box.innerHTML=L.map((v,i)=>`<button class="vcard${box.dataset.videos==="obra"?" obra":""}" data-i="${i}">
      <span class="vthumb"${v.poster?` data-bg="${v.poster}"`:""}>${v.tag?`<em class="vtag">${v.tag}</em>`:""}<i></i></span>
      <b>${v.t}</b><small>${v.d||""}</small></button>`).join("");
    box.onclick=e=>{ const b=e.target.closest(".vcard"); if(b) open(L[b.dataset.i]); };
  });
  window.rmAfterHero(()=>{
    document.querySelectorAll(".vthumb[data-bg]").forEach(t=>{ t.style.backgroundImage=`url(${t.dataset.bg})`; t.removeAttribute("data-bg"); });
    /* Fotos logo abaixo da capa (empreendimentos, cobertura 302) também esperam: img data-hsrc="..." */
    document.querySelectorAll("img[data-hsrc]").forEach(i=>{ if(i.dataset.hsrcset){ i.srcset=i.dataset.hsrcset; i.removeAttribute("data-hsrcset"); } i.src=i.dataset.hsrc; i.removeAttribute("data-hsrc"); });
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-vfile]"); if(!b) return;
    e.preventDefault(); open({file:b.dataset.vfile,t:b.dataset.vt||"",vertical:true});
  });
})();
