/* Páginas de conteúdo (Por que Mariscal, Um dia em Bombinhas): idioma, WhatsApp, reveal, gráfico e cena do dia */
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
/* Entrada suave ao rolar: o bloco começa a aparecer assim que a ponta entra na tela (6% acima da borda de baixo).
   Rolagem muito rápida (mais de 1,5 tela em 0,2 s): aparece na hora, sem animação (classe ja), para não deixar faixa vazia.
   A mesma função está em index.html, pagina.js, empreendimento.js, unidade.js e diario-obra.js: vale a primeira que carregar. */
window.rmRevelar=window.rmRevelar||(function(){
  var A=[], io=null;
  addEventListener("scroll",function(){ A.push([performance.now(),scrollY]); if(A.length>40) A.shift(); },{passive:true});
  var rapido=function(){ var t=performance.now(); while(A.length&&t-A[0][0]>200) A.shift(); return A.length>0&&Math.abs(scrollY-A[0][1])>innerHeight*1.5; };
  return function(els){
    if(!("IntersectionObserver" in window)){ [].forEach.call(els,function(el){ el.classList.add("in"); }); return; }
    io=io||new IntersectionObserver(function(es){ var r=rapido(); es.forEach(function(x){ if(!x.isIntersecting) return; if(r){ var t=x.target; t.classList.add("ja"); setTimeout(function(){ t.classList.remove("ja"); },150); } x.target.classList.add("in"); io.unobserve(x.target); }); },{threshold:0,rootMargin:"0px 0px -6% 0px"});
    [].forEach.call(els,function(el){ io.observe(el); });
  };
})();
(function(){
const store=(()=>{const L=k=>{try{return localStorage.getItem(k)}catch(e){return null}},S=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},CK=/^rm-corretor(-x)?$/,SS={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},del:k=>{try{sessionStorage.removeItem(k)}catch(e){}}};/* Corretor do link vale só nesta visita (aba aberta). Nunca fica gravado no aparelho. ?c=comercial limpa na hora. */try{["rm-corretor","rm-corretor-x","rm-corretor-t","rm-corretor-x-t"].forEach(k=>localStorage.removeItem(k))}catch(e){}if((new URLSearchParams(location.search).get("c")||"").toLowerCase()==="comercial"){SS.del("rm-corretor");SS.del("rm-corretor-x");}return{get:k=>CK.test(k)?SS.get(k):L(k),set:(k,v)=>CK.test(k)?SS.set(k,v):S(k,v)};})();
const nl=(navigator.language||"").toLowerCase();
const LANG=(window.RM_FORCED&&window.RM_FORCE)||store.get("rm-lang")||(nl.startsWith("es")?"es":nl.startsWith("pt")?"pt":nl?"en":"pt");
const tr=(pt,es,en)=>LANG==="es"?es:LANG==="en"?en:pt;
document.documentElement.lang=tr("pt-BR","es","en");
const I18N={"es":{"ae1":"<b>Playa de Mariscal</b><span>Costa con altura limitada por el plan director</span>","ae2":"<b>Canto Grande</b><span>Mar calmo y el sol poniéndose en el agua</span>","ae3":"<b>Verano en Mariscal</b><span>Bandera Azul por la calidad del agua</span>","ae4":"<b>Mata Atlántica</b><span>Una ciudad rodeada de cerros preservados</span>","ae5":"<b>Restinga</b><span>El camino de madera hasta el mar</span>","ae6":"<b>Reserva Mariscal</b><span>150 metros de la puerta a la arena</span>","cr1":"Edificios en la costa","cr1a":"bajos, con límite de altura","cr1b":"torres altas en gran parte de la costa","cr2":"Naturaleza","cr2a":"la mayor parte del territorio preservado","cr2b":"áreas naturales cada vez más pequeñas","cr3":"Oferta de terrenos","cr3a":"restringida por la geografía y la ley","cr3b":"más espacio para nuevos lanzamientos","cr4":"Sensación","cr4a":"pueblo de playa","cr4b":"gran ciudad en la costa","d1e":"6.30 h · Amanecer","d1h":"El día empieza en la arena.","d1p":"De Reserva Mariscal a la arena hay 150 metros. Se puede caminar por la playa antes del desayuno.","d2e":"10 h · Mañana","d2h":"Olas de un lado, bahía del otro.","d2p":"Mariscal tiene mar abierto y olas. En Canto Grande, a tres minutos a pie, el agua es calma para nadar con los niños.","d3e":"15 h · Tarde","d3h":"La tarde puede ser de sendero.","d3p":"Más del 70% de Bombinhas es área de preservación. Los cerros de mata atlántica tienen senderos con miradores al mar.","d4e":"18.30 h · Atardecer","d4h":"El sol se pone del lado de la bahía.","d4p":"Quien quiere ver el atardecer va hasta Canto Grande, a tres minutos de casa, donde los barcos quedan anclados.","d5e":"21.30 h · Noche","d5h":"De noche, el paseo de la Playa de Bombas.","d5p":"La Playa de Bombas está a pocos minutos en auto de Mariscal. El paseo está iluminado y se puede caminar con los niños después de cenar, sin apuro, escuchando el mar.","pl1":"Bombinhas está rodeada de mar, y Canto Grande es una península dentro de ella. Como el territorio es pequeño, queda poco terreno para construir. Eso sostiene el precio de quien ya compró.","pl1h":"Península","pl2":"Mar abierto en Mariscal y agua calma en Canto Grande, a tres minutos a pie una de la otra.","pl2h":"39 playas","pl3":"del territorio es área de preservación permanente. Cerros, restinga y mata atlántica que no se convertirán en edificios.","pl3s":"Dato de la Municipalidad de Bombinhas","pl4":"La ley de Bombinhas limita la altura y la ocupación de los edificios. Por eso la costa no tiene murallas de concreto y la arena no queda a la sombra por la tarde.","pl4h":"Plan director","vlE":"Valorización","vlH":"Vecina del metro cuadrado más caro de Brasil.","vlP":"Balneário Camboriú e Itapema, a pocos kilómetros, lideran el ranking nacional. En 2025, Itapema se valorizó un 9,97%, por encima del promedio del país. Bombinhas tiene la misma vista con mucho menos terreno disponible.","vlS":"Datos del Índice FipeZap, venta residencial, diciembre de 2025. Precio medio anunciado. Bombinhas no forma parte de la muestra del índice.","wyCG":"Canto Grande es una península dentro de Bombinhas, con mar casi por todos lados. De un lado está la playa de olas de Mariscal, del otro la bahía de agua clara donde descansan los barcos y se pone el sol. Aquí empezó Reserva, en 2021, con el Reserva Mariscal a 150 metros de la arena. El Reserva Araucária llegó después, en el centro de Canto Grande, a tres minutos a pie del mar y con terraza orientada al atardecer.","wyE":"Por qué Mariscal y Canto Grande","wyH":"Entre dos mares.","wyL":"Mientras la costa vecina creció en torres, Bombinhas eligió otro camino. Protegió la naturaleza y limitó lo que se construye. Por eso el mar todavía aparece entre los edificios, y el metro cuadrado sigue en alza.","wyS":"De un lado, el mar abierto de Mariscal. Del otro, la bahía serena de Canto Grande, con sus barcos y el atardecer. Entre los dos, tres minutos a pie.","pgDayE":"Un día en Bombinhas","pgDayH":"Del amanecer a la noche.","pgDayP":"Entre la Playa de Mariscal y la bahía de Canto Grande, el día se hace a pie, de la primera luz en la arena a la puesta de sol en la bahía. De noche, el paseo iluminado está en la Playa de Bombas, a pocos minutos en auto.","capM":"Mañana","capT":"Tarde","capN":"Noche","cap1P":"La mañana empieza con el sol saliendo del mar en la Playa de Mariscal y sigue hasta la bahía de Canto Grande, a tres minutos a pie.","cap2P":"Por la tarde, el mar comparte la escena con los cerros preservados que rodean la ciudad.","cap3P":"Al final del día, la luz cae sobre la bahía de Canto Grande. Después de cenar, la noche sigue en el paseo iluminado de la Playa de Bombas.","fcM0":"Playa de Mariscal desde lo alto","fcM1":"Canoa en la arena al amanecer","fcM2":"Mar abierto y olas en Mariscal","fcM3":"Agua calma en la bahía de Canto Grande","fcT0":"Mata atlántica en los cerros de Bombinhas","fcT1":"Sendero Ecológico del Morro do Macaco","fcT2":"Canto Grande entre los cerros y el mar, con el Morro do Macaco al fondo","fcT3":"Pasarela sobre la restinga hasta el mar","fcN0":"El paseo iluminado de la Playa de Bombas desde lo alto","fcN1":"Barcos anclados en la bahía al atardecer","fcN2":"Kayak en la bahía al final de la tarde","pgEndH":"Conozca dónde vivir este día.","pgEndB":"Ver los emprendimientos","pgToDay":"Un día en Bombinhas","pgToWhy":"Por qué Mariscal","pgEndW":"Dos direcciones entre los dos mares.","pgSeaIn":"Mar de <b>Adentro</b>","pgSeaOut":"Mar de <b>Afuera</b>"},"en":{"ae1":"<b>Mariscal Beach</b><span>A seafront with building heights capped by zoning</span>","ae2":"<b>Canto Grande</b><span>Calm water and the sun setting into the sea</span>","ae3":"<b>Summer in Mariscal</b><span>Blue Flag for water quality</span>","ae4":"<b>Atlantic Forest</b><span>A town ringed by protected hills</span>","ae5":"<b>Restinga</b><span>A boardwalk through the dunes to the sea</span>","ae6":"<b>Reserva Mariscal</b><span>150 metres from the door to the sand</span>","cr1":"Beachfront buildings","cr1a":"low-rise, with height limits","cr1b":"tall towers along much of the shore","cr2":"Nature","cr2a":"most of the territory protected","cr2b":"shrinking natural areas","cr3":"Land supply","cr3a":"limited by geography and law","cr3b":"more room for new launches","cr4":"Feel","cr4a":"beach village","cr4b":"big city by the sea","d1e":"6.30 am · Sunrise","d1h":"The day starts on the sand.","d1p":"From Reserva Mariscal to the sand it is 150 metres. Time for a beach walk before breakfast.","d2e":"10 am · Morning","d2h":"Waves on one side, a bay on the other.","d2p":"Mariscal has open sea and waves. At Canto Grande, a three-minute walk away, the water is calm enough to swim with children.","d3e":"3 pm · Afternoon","d3h":"The afternoon can be a hike.","d3p":"Over 70% of Bombinhas is protected land. The Atlantic Forest hills have trails with lookouts over the sea.","d4e":"6.30 pm · Sunset","d4h":"The sun sets over the bay.","d4p":"For the sunset, walk to Canto Grande, three minutes from home, where the boats are moored.","d5e":"9.30 pm · Night","d5h":"At night, the Bombas Beach promenade.","d5p":"Bombas Beach is a few minutes' drive from Mariscal. The promenade is lit, and you can walk with the children after dinner, unhurried, listening to the sea.","pl1":"Bombinhas is surrounded by sea, and Canto Grande is a peninsula within it. The territory is small, so there is little land left to build on. That holds the value of what is already bought.","pl1h":"Peninsula","pl2":"Open sea at Mariscal and calm water at Canto Grande, a three-minute walk apart.","pl2h":"39 beaches","pl3":"of the territory is permanently protected land. Hills, coastal vegetation and Atlantic Forest that will never become buildings.","pl3s":"Figure from Bombinhas City Hall","pl4":"Bombinhas limits building height and land coverage by law. So there is no wall of towers on the seafront and no shade on the sand in the afternoon.","pl4h":"Zoning plan","vlE":"Appreciation","vlH":"Next door to Brazil's most expensive square meter.","vlP":"Balneário Camboriú and Itapema, a few kilometers away, top the national ranking. In 2025, Itapema prices rose 9.97%, above the national average. Bombinhas has the same view with far less land available.","vlS":"Data from the FipeZap Index, residential sales, December 2025. Average asking price. Bombinhas is not part of the index sample.","wyCG":"Canto Grande is a peninsula within Bombinhas, with sea on almost every side. On one side lies the surf beach of Mariscal, on the other the clear-water bay where the boats rest and the sun goes down. This is where Reserva began, in 2021, with Reserva Mariscal 150 meters from the sand. Reserva Araucária came next, in the centre of Canto Grande, a three-minute walk from the sea, with a terrace facing the sunset.","wyE":"Why Mariscal and Canto Grande","wyH":"Between two seas.","wyL":"While the neighboring coast grew into towers, Bombinhas made a different choice. It protected its nature and limited what gets built. That is why the sea still shows between the buildings, and the price per square meter keeps rising.","wyS":"On one side, the open sea of Mariscal. On the other, the calm bay of Canto Grande, with its boats and sunsets. Between them, a three-minute walk.","pgDayE":"A day in Bombinhas","pgDayH":"From sunrise to night.","pgDayP":"Between Mariscal Beach and the bay of Canto Grande, the day is spent on foot, from first light on the sand to sunset over the bay. At night, the lit promenade is at Bombas Beach, a few minutes away by car.","capM":"Morning","capT":"Afternoon","capN":"Night","cap1P":"Morning begins with the sun rising out of the sea at Mariscal Beach and carries on to the bay of Canto Grande, a three-minute walk away.","cap2P":"In the afternoon, the sea shares the scene with the protected hills that ring the town.","cap3P":"At the end of the day, the light settles over the bay of Canto Grande. After dinner, the evening continues on the lit promenade of Bombas Beach.","fcM0":"Mariscal Beach from above","fcM1":"A canoe on the sand at sunrise","fcM2":"Open sea and surf at Mariscal","fcM3":"Calm water in the bay of Canto Grande","fcT0":"Atlantic Forest on the hills of Bombinhas","fcT1":"Morro do Macaco Ecological Trail","fcT2":"Canto Grande between the hills and the sea, with Morro do Macaco behind","fcT3":"A boardwalk over the dunes to the sea","fcN0":"The lit Bombas Beach promenade from above","fcN1":"Boats moored in the bay at sunset","fcN2":"A kayak on the bay in the late afternoon","pgEndH":"See where to live this day.","pgEndB":"See the residences","pgToDay":"A day in Bombinhas","pgToWhy":"Why Mariscal","pgEndW":"Two addresses between the two seas.","pgSeaIn":"Inner <b>Sea</b>","pgSeaOut":"Open <b>Sea</b>"}};
const D=Object.assign({},I18N[LANG]||{},((window.RM_I18N||{})[LANG])||{});
if(D){
  document.querySelectorAll("[data-i18n]").forEach(el=>{ const v=D[el.dataset.i18n]; if(v!=null) el.textContent=v; });
  document.querySelectorAll("[data-i18n-html]").forEach(el=>{ const v=D[el.dataset.i18nHtml]; if(v!=null) el.innerHTML=v; });
  document.querySelectorAll("[data-i18n-wa]").forEach(el=>{ const v=D[el.dataset.i18nWa]; if(v!=null) el.dataset.wa=v; });
}
/* WhatsApp (mesma regra das outras páginas) */
const C=window.CONTATO||{comercial:"554797326550",corretores:{}};
const $=s=>document.querySelector(s);
const cKey=(new URLSearchParams(location.search).get("c")||store.get("rm-corretor")||"").toLowerCase();
const corretor=(C.corretores||{})[cKey]||(()=>{ try{ return JSON.parse(store.get("rm-corretor-x")||"null"); }catch(e){ return null; } })();
const modal=$("#waModal"); let subj="";
const waOpen=(f,t)=>window.open("https://wa.me/"+f+"?text="+encodeURIComponent(t),"_blank","noopener");
const msg=s=>tr(`Olá! Vi o site da Reserva Mariscal e quero mais informações${s?" sobre "+s:""}.`,`¡Hola! Vi el sitio de Reserva Mariscal y quiero más información${s?" sobre "+s:""}.`,`Hello! I saw the Reserva Mariscal website and would like more information${s?" about "+s:""}.`);
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-wa]"); if(!t||!modal) return; e.preventDefault();
  subj=t.dataset.wa||"";
  if(corretor){ waOpen(corretor.fone,msg(subj)); return; }
  $("#stepA").classList.remove("hidden"); $("#stepB").classList.add("hidden"); abreWa();
});
/* janela do WhatsApp: o Voltar do celular também fecha (window.rmVoltar) */
let waSair=null;
function abreWa(){ modal.classList.add("open"); if(!waSair) waSair=window.rmVoltar(fechaWa); }
function fechaWa(){ modal.classList.remove("open"); if(waSair){ const s=waSair; waSair=null; s(); } }
if(modal){
  modal.addEventListener("click",e=>{ if(e.target===modal||e.target.closest("[data-close]")) fechaWa(); });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&modal.classList.contains("open")) fechaWa(); });
  $('[data-ans="no"]').onclick=()=>{ fechaWa(); waOpen(C.comercial,msg(subj)); };
  $('[data-ans="yes"]').onclick=()=>{ $("#stepA").classList.add("hidden"); $("#stepB").classList.remove("hidden"); $("#brokerName").focus(); };
  $("#sendB").onclick=()=>{ const n=$("#brokerName").value.trim(); fechaWa(); waOpen(C.comercial,msg(subj)+(n?tr(` Já sou atendido pelo corretor ${n}.`,` Ya me atiende el corredor ${n}.`,` I am already working with broker ${n}.`):tr(` Já sou atendido por um corretor.`,` Ya me atiende un corredor.`,` I am already working with a broker.`))); };
}
/* reveal (window.rmRevelar, no começo do arquivo) */
window.rmRevelar(document.querySelectorAll(".rv"));
/* Valorização: Índice FipeZap, venda residencial, dez/2025 */
const s=document.getElementById("valChart");
if(s){
  const V=[["Balneário Camboriú",14906,7.23],["Itapema",14843,9.97],["Itajaí",12848,8.81],["Florianópolis",12773,8.65],[null,9611,6.52]];
  const W=600, top=14, row=56, max=16000, bw=W-150, loc=tr("pt-BR","es","en-US"), fmt=n=>"R$ "+n.toLocaleString(loc);
  const rows=V.map(([n,v,g])=>[n||tr("Média Brasil","Promedio Brasil","Brazil average"),v,"+"+g.toLocaleString(loc,{minimumFractionDigits:2})+"% "+tr("em 2025","en 2025","in 2025")]);
  s.innerHTML=rows.map(([n,v,g],i)=>{ const y=top+i*row, w=v/max*bw, br=i===rows.length-1;
    return `<text x="0" y="${y}" font-size="13" fill="${br?"#8a837c":"#364868"}">${n}</text><rect class="vbar" x="0" y="${y+8}" width="${w.toFixed(1)}" height="14" rx="2" fill="${br?"#C9C2BA":(i<2?"#A35C2A":"#364868")}" style="transform-origin:0 0;transform:scaleX(0)"/><text x="${(w+10).toFixed(1)}" y="${y+20}" font-size="14" fill="#364868">${fmt(v)}</text><text x="${W}" y="${y+20}" font-size="12" text-anchor="end" fill="#8a837c">${g}</text>`; }).join("");
  const bars=s.querySelectorAll(".vbar");
  new IntersectionObserver((es,o)=>es.forEach(e=>{ if(e.isIntersecting){ bars.forEach((b,i)=>{ b.style.transition=`transform 1.4s cubic-bezier(.2,.7,.2,1) ${i*.12}s`; b.style.transform="scaleX(1)"; }); o.disconnect(); } }),{threshold:.4}).observe(s);
}
/* Um dia em Bombinhas: céu muda com a rolagem */
const day=document.getElementById("um-dia"), clock=document.getElementById("dayClock");
if(day&&clock){
const KEYS = [ // hora, céu (topo/base), sol, mar, fundo seção, ilhas, estrelas
  {t:6.5, a:"#F6C6A8",b:"#9FB8CF",sun:"#FFD9A8",sea:"#5D7F96",bg:"#C9B6A8",isl:"#56677A",st:0,br:.82,sat:.9,w:"#FF9A6A",wa:.5,gl:.7},
  {t:10,  a:"#8EC5E8",b:"#D8ECF5",sun:"#FFF6D6",sea:"#2F7FA3",bg:"#7FA9C2",isl:"#3E6A5A",st:0,br:1.06,sat:1.05,w:"#FFF4DC",wa:.05,gl:.25},
  {t:15,  a:"#6FB3DE",b:"#CFE6F2",sun:"#FFF1C4",sea:"#26739A",bg:"#5E8FAE",isl:"#3B6455",st:0,br:1.02,sat:1.1,w:"#FFE2A0",wa:.15,gl:.3},
  {t:18.5,a:"#3B4A6B",b:"#E08A4E",sun:"#FFB070",sea:"#5A4E5E",bg:"#A35C2A",isl:"#2C2F3E",st:.15,br:.76,sat:1.2,w:"#FF6E2A",wa:.6,gl:.85},
  {t:21.5,a:"#0E1628",b:"#22304D",sun:"#E8ECF5",sea:"#121B2E",bg:"#1C2638",isl:"#0B101C",st:1,br:.48,sat:.6,w:"#1B2C66",wa:.7,gl:.1}
];
const hex=c=>c.match(/\w\w/g).map(x=>parseInt(x,16));
const mix=(c1,c2,k)=>"rgb("+hex(c1).map((v,i)=>Math.round(v+(hex(c2)[i]-v)*k)).join(",")+")";
const day = document.getElementById("um-dia"), steps=[...day.querySelectorAll(".step")], clock=document.getElementById("dayClock");
function onDayScroll(){
  const r = day.getBoundingClientRect(), vh = innerHeight;
  const prog = Math.min(1,Math.max(0,(vh*.5 - r.top)/(r.height - vh*.5)));
  const pos = prog*(KEYS.length-1), i=Math.min(KEYS.length-2,Math.floor(pos)), k=pos-i, A=KEYS[i], B=KEYS[i+1];
  const t = A.t+(B.t-A.t)*k;
  day.style.setProperty("--sky", mix(A.bg,B.bg,k));
  day.style.setProperty("--scene-sky", `linear-gradient(180deg, ${mix(A.a,B.a,k)}, ${mix(A.b,B.b,k)})`);
  day.style.setProperty("--sun-color", mix(A.sun,B.sun,k));
  day.style.setProperty("--sea", mix(A.sea,B.sea,k));
  day.style.setProperty("--isl", mix(A.isl,B.isl,k));
  day.style.setProperty("--stars", A.st+(B.st-A.st)*k);
  const sk = Math.min(1,Math.max(0,(t-6)/13.5));
  day.style.setProperty("--sun-x", (88-76*sk)+"%"); /* nasce no mar aberto (direita), se põe na baía (esquerda) */
  const L=(a,b)=>a+(b-a)*k;
  day.style.setProperty("--pen-f", `brightness(${L(A.br,B.br)}) saturate(${L(A.sat,B.sat)})`);
  day.style.setProperty("--pen-w", mix(A.w,B.w,k)); day.style.setProperty("--pen-wa", L(A.wa,B.wa)); day.style.setProperty("--pen-gl", L(A.gl,B.gl));
  day.style.setProperty("--sun-y", (36-24*Math.sin(Math.PI*sk))+"%");
  day.style.setProperty("--sr-o", t<8.6?1 : t<9.6?1-(t-8.6) : 0); /* nascer do sol real na Praia de Mariscal */
  day.style.setProperty("--ss-o", t<17.6?0 : t<18.5?(t-17.6)/0.9 : t<20.3?1 : Math.max(0,1-(t-20.3)/0.9)); /* pôr do sol real na baía do Canto Grande */
  day.style.setProperty("--sun-o", t>19 ? Math.max(0,1-(t-19)/0.9) : 1); /* depois do pôr do sol, o sol some atrás da baía */
  const hh=Math.floor(t), mm=Math.round((t-hh)*60/5)*5;
  clock.textContent = String(hh).padStart(2,"0")+":"+String(mm%60).padStart(2,"0");
  steps.forEach(s=>{ const b=s.getBoundingClientRect(); s.classList.toggle("on", b.top<vh*.65 && b.bottom>vh*.35); });
}
addEventListener("scroll", onDayScroll, {passive:true}); addEventListener("resize", onDayScroll); onDayScroll();


}
})();
