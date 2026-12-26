/* Renderiza listas de vídeo em [data-videos="home|mariscal|araucaria|obra"]. Toca só ao clicar.
   Aceita youtube:"código", drive:"id" ou file:"video/arquivo.mp4" (vertical:true para vídeo em pé).
   Qualquer botão com data-vfile="video/x.mp4" data-vt="título" também abre o vídeo. */
/* Botão Voltar do celular fecha a janela aberta (vídeo, galeria, menu, painel da unidade, WhatsApp) e a pessoa fica na página.
   A mesma função está em videos.js, menu.js, empreendimento.js, unidade.js, pagina.js e ampliar.js: vale a primeira que carregar.
   rmVoltar(fechar) cria um passo no histórico e devolve sair(). Chame sair() ao fechar pelo X, ESC ou fundo.
   Uma pilha só: com duas janelas abertas (painel e galeria), o Voltar fecha só a de cima. */
window.rmVoltar=window.rmVoltar||(function(){
  var P=[], ign=0, meu=function(){ return history.state&&history.state.rmov; };
  addEventListener("popstate",function(){ if(ign){ ign--; return; } var f=P.pop(); if(f) f(); });
  /* Link clicado com janela aberta: o passo extra vira o próprio destino, para o Voltar não precisar de dois toques */
  document.addEventListener("click",function(e){
    if(!P.length||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest&&e.target.closest("a[href]"); if(!a||(a.target&&a.target!=="_self")||a.hasAttribute("download")||a.hasAttribute("data-wa")) return;
    var u=new URL(a.href,location.href); if(u.origin!==location.origin) return;
    P.length=0;
    if(u.pathname===location.pathname&&u.search===location.search){ if(meu()) history.replaceState(null,"",u.href); return; }
    if(meu()){ e.preventDefault(); location.replace(u.href); }
  },true);
  /* Fechar uma janela e abrir outra no mesmo toque (menu e depois WhatsApp) reaproveita o passo, sem voltar e avançar */
  var n=0, tm=0;
  return function(fechar){
    var it=function(){ fechar(); }; P.push(it);
    if(n){ n--; if(!n){ clearTimeout(tm); tm=0; } } else history.pushState({rmov:1},"");
    return function(){ var i=P.indexOf(it); if(i<0) return; P.splice(i,1); if(!meu()) return; n++;
      if(!tm) tm=setTimeout(function(){ var k=n; n=0; tm=0; if(k&&meu()){ ign++; history.go(-k); } },0); };
  };
})();
(function(){
  const src=v=>v.youtube?`https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0`:`https://drive.google.com/file/d/${v.drive}/preview`;
  /* Títulos e legendas dos vídeos em espanhol e inglês. A chave é o texto em português de js/dados.js,
     parte por parte (separadas por " · "). Vídeo novo sem tradução aparece em português. */
  const VT={
    "150 m da porta até a areia":["150 m de la puerta a la arena","150 m from the door to the sand"],
    "34 anos de Bombinhas":["34 años de Bombinhas","34 years of Bombinhas"],
    "A arquiteta do projeto":["La arquitecta del proyecto","The project architect"],
    "A escolha dos materiais do decorado":["La elección de los materiales del decorado","Choosing the materials for the show unit"],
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
    "Conheça o Reserva Araucária":["Conoce el Reserva Araucária","Discover Reserva Araucária"],
    "Corretor, sobre Bombinhas para os argentinos":["Corredor, sobre Bombinhas para los argentinos","Broker, on Bombinhas for Argentine buyers"],
    "Corretora parceira":["Corredora asociada","Partner broker"],
    "Cozinha completa no térreo":["Cocina completa en planta baja","Full kitchen on the ground floor"],
    "Decorado 202":["Decorado 202","Show unit 202"],
    "antes e depois":["antes y después","before and after"],
    "Depoimento":["Testimonio","Testimonial"],
    "Espaço gourmet":["Espacio gourmet","Gourmet space"],
    "1 dormitório, 2 suítes e coberturas":["1 dormitorio, 2 suites y penthouses","1-bedroom and 2-suite apartments and penthouses"],
    "Garden 102":["Garden 102","Garden 102"],
    "Início da obra":["Inicio de la obra","Start of construction"],
    "Laje da garagem":["Losa del garaje","Garage slab"],
    "Laje tipo 01":["Losa tipo 01","Typical floor slab 01"],
    "Laje tipo 02":["Losa tipo 02","Typical floor slab 02"],
    "Laje tipo 03":["Losa tipo 03","Typical floor slab 03"],
    "Rooftop e piscina":["Rooftop y piscina","Rooftop and pool"],
    "O decorado":["El decorado","The show unit"],
    "O que falta para a entrega":["Lo que falta para la entrega","What is left before delivery"],
    "Localização":["Ubicación","Location"],
    "Mesa de sinuca, cozinha e mobiliário da 4 Elementos":["Mesa de pool, cocina y mobiliario de 4 Elementos","Pool table, kitchen and furniture by 4 Elementos"],
    "No escritório da Voo":["En el estudio de Voo","At the Voo studio"],
    "O decorado, pela Voo Arquitetura":["El decorado, por Voo Arquitetura","The show unit, by Voo Arquitetura"],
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
    "Plantas comentadas":["Planos comentados","Floor plans explained"],
    "Praia de Mariscal vista de drone":["Playa de Mariscal vista desde un dron","Mariscal Beach from a drone"],
    "Praias com Bandeira Azul":["Playas con Bandera Azul","Blue Flag beaches"],
    "Rampa e pilares":["Rampa y columnas","Ramp and columns"],
    "Rocco Imob, imobiliária parceira":["Rocco Imob, inmobiliaria asociada","Rocco Imob, partner agency"],
    "Salão de jogos":["Salón de juegos","Games room"],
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
  let sair=null;
  function open(v){ v=trV(v);
    let m=document.getElementById("vModal");
    if(!m){ m=document.createElement("div"); m.id="vModal"; m.className="vmodal"; document.body.appendChild(m);
      /* O botão do WhatsApp dentro do vídeo fecha o vídeo antes: a janela do WhatsApp abria escondida atrás dele */
      m.onclick=ev=>{ if(ev.target===m||ev.target.closest(".vx")||ev.target.closest("[data-wa]")) close(); };
      addEventListener("keydown",e=>{ if(e.key==="Escape") close(); }); }
    /* Vídeo próprio sem os controles do navegador: no celular, tocar neles só mostrava a barra e parecia que nada acontecia.
       Agora um toque no vídeo pausa ou continua (ícone grande que aparece e some), o som tem um botão grande sobre o vídeo
       e a linha de baixo mostra o andamento e deixa adiantar ou voltar. */
    const lg=(document.documentElement.lang||"pt").slice(0,2), S={
      pt:["Toque para ouvir","Desligar o som","Fechar","Pausar","Continuar","Ligar o som","Andamento do vídeo"],
      es:["Toca para escuchar","Silenciar","Cerrar","Pausar","Reanudar","Activar el sonido","Avance del video"],
      en:["Tap to hear","Mute","Close","Pause","Play","Turn sound on","Video progress"]}, T=S[lg]||S.pt;
    const snd=v.file&&v.sound!==false?`<button class="vsnd" type="button"><i aria-hidden="true"></i><span></span></button>`:"";
    const player=v.file
      ?`<div class="vbox"><video src="${v.file}"${v.poster?` poster="${v.poster}"`:""} autoplay playsinline preload="auto"></video><button class="vpp" type="button" aria-label="${T[3]}"><i aria-hidden="true"></i></button>${snd}<div class="vbar" role="slider" tabindex="0" aria-label="${T[6]}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div></div>`
      :`<iframe src="${src(v)}" allow="autoplay; fullscreen" allowfullscreen title="${v.t}"></iframe>`;
    const cta=v.wa?`<button class="btn vcta" data-wa="${v.wa}">${v.waT}</button>`:"";
    m.innerHTML=`<div class="vframe${v.vertical?" vert":""}"><button class="vx" aria-label="${T[2]}">${T[2]} <b>×</b></button>${player}<p>${v.t}</p>${cta}</div>`;
    if(!m.classList.contains("open")){ m.classList.add("open"); sair=window.rmVoltar(()=>close()); }
    const ve=m.querySelector("video"); if(!ve) return;
    /* a moldura toma o formato do vídeo (9:16 ou 4:5), sem tarja dos lados */
    if(v.vertical) ve.addEventListener("loadedmetadata",()=>{ if(ve.videoWidth) m.querySelector(".vframe").style.setProperty("--ar",ve.videoWidth/ve.videoHeight); });
    const pp=m.querySelector(".vpp"), sb=m.querySelector(".vsnd"), bar=m.querySelector(".vbar"), barI=bar.querySelector("i");
    /* autoMudo: o navegador não deixou começar com som. Aí o primeiro toque no vídeo liga o som em vez de pausar. */
    let autoMudo=false;
    const pinta=()=>{
      pp.classList.toggle("parado",ve.paused); pp.setAttribute("aria-label",ve.paused?T[4]:T[3]);
      if(sb){ sb.classList.toggle("mudo",ve.muted); sb.querySelector("span").textContent=ve.muted?T[0]:""; sb.setAttribute("aria-label",ve.muted?T[5]:T[1]); }
    };
    const anda=()=>{ const p=ve.duration?ve.currentTime/ve.duration:0; barI.style.transform=`scaleX(${p})`; bar.setAttribute("aria-valuenow",Math.round(p*100)); };
    ["play","pause","ended","volumechange"].forEach(t=>ve.addEventListener(t,pinta)); ve.addEventListener("timeupdate",anda);
    /* Começa com som, porque a pessoa tocou para assistir. Se o navegador bloquear, começa mudo e o botão pede o toque. */
    if(v.sound===false) ve.muted=true; else ve.muted=false;
    ve.play().catch(()=>{ autoMudo=!ve.muted; ve.muted=true; ve.play().catch(()=>{}); pinta(); });
    pp.onclick=()=>{
      if(autoMudo){ autoMudo=false; ve.muted=false; if(ve.paused) ve.play().catch(()=>{}); return; }
      if(ve.paused||ve.ended) ve.play().catch(()=>{}); else ve.pause();
    };
    if(sb) sb.onclick=()=>{ autoMudo=false; ve.muted=!ve.muted; if(!ve.muted&&ve.paused) ve.play().catch(()=>{}); };
    /* Andamento: tocar ou arrastar na linha leva àquele ponto; setas do teclado andam 5 s */
    const vai=e=>{ const r=bar.getBoundingClientRect(); if(ve.duration) ve.currentTime=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*ve.duration; anda(); };
    bar.addEventListener("pointerdown",e=>{ try{ bar.setPointerCapture(e.pointerId); }catch(x){} bar.classList.add("on"); vai(e); });
    bar.addEventListener("pointermove",e=>{ if(bar.classList.contains("on")) vai(e); });
    ["pointerup","pointercancel","lostpointercapture"].forEach(t=>bar.addEventListener(t,()=>bar.classList.remove("on")));
    bar.addEventListener("keydown",e=>{ const d={ArrowLeft:-5,ArrowRight:5}[e.key]; if(d&&ve.duration){ e.preventDefault(); ve.currentTime=Math.min(ve.duration,Math.max(0,ve.currentTime+d)); anda(); } });
    pinta(); pp.focus({preventScroll:true});
  }
  /* Fecha e volta para onde a pessoa estava. O botão Voltar do celular também fecha (window.rmVoltar).
     Avisa com o evento rm-video-fechou (X, Voltar, Esc, fundo ou WhatsApp): os balões (js/vbubble.js) voltam a tocar a prévia. */
  function close(){ const m=document.getElementById("vModal"); if(!m||!m.classList.contains("open")) return; m.classList.remove("open"); m.innerHTML=""; if(sair){ const s=sair; sair=null; s(); } dispatchEvent(new Event("rm-video-fechou")); }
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
    e.preventDefault(); open({file:b.dataset.vfile,poster:b.dataset.vposter||(b.querySelector("img")||{}).currentSrc||"",t:b.dataset.vt||"",vertical:true});
  });
})();
