/* Balão de vídeo (canto inferior esquerdo). Uma bolinha só, parada na capa do vídeo (26/12).
   Nada abre nem toca sozinho: com o mouse em cima a bolinha cresce e mostra a prévia sem som;
   com o toque, o clique ou o Enter ela abre o vídeo grande, onde o cliente escolhe assistir com ou sem som.
   Conteúdo: só institucional, condomínio ou cidade. Nunca unidade. */
(function(){
  try{ if(localStorage.getItem("rm-vb-off2")) return; }catch(e){}
  const L=()=>({es:"es",en:"en"}[(document.documentElement.lang||"pt").slice(0,2)]||"pt");
  /* rótulos para leitor de tela, no idioma da página */
  const AR={pt:["Abrir vídeo","Fechar o balão de vídeo"],es:["Abrir video","Cerrar el globo de video"],en:["Open video","Close the video bubble"]};
  const TODOS=window.VBUBBLES||[
    {id:"casa",file:"video/sua-casa.mp4",poster:"img/video/sua-casa.jpg",from:1,to:9,sound:true,
     T:{pt:["Sua casa no Canto Grande","Com som"],es:["Tu casa en Canto Grande","Con sonido"],en:["Your home in Canto Grande","With sound"]},
     cta:{pt:"Quero conhecer",es:"Quiero conocer",en:"I want to visit"},wa:"vídeo Sua casa no Canto Grande"}
  ];
  /* Uma bolinha por vez: vale o primeiro vídeo fixo da lista. Os que têm zone são de uma seção
     e tomam o lugar do fixo só enquanto essa seção está na tela. */
  const fixo=TODOS.find(v=>!v.zone), LIST=TODOS.filter(v=>v===fixo||v.zone);
  if(!LIST.length) return;
  const dock=document.createElement("div"); dock.className="vdock"; document.body.appendChild(dock);
  const calmo=()=>document.documentElement.classList.contains("a11y-calmo")||matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* A prévia só baixa e toca com o mouse em cima. Ao sair, o vídeo é solto e a capa volta. */
  const toca=o=>{ const {vid,V}=o; if(!V.file||calmo()) return; if(!vid.getAttribute("src")){ vid.src=V.prev||V.file; if(!V.prev&&V.from) vid.currentTime=V.from; } vid.play().catch(()=>{}); };
  const para=o=>{ const {vid}=o; if(!vid.getAttribute("src")) return; vid.pause(); vid.removeAttribute("src"); vid.load(); };
  const bubs=LIST.map(V=>{
    const b=document.createElement("div"); b.className="vbub mini"; b.dataset.id=V.id;
    b.innerHTML=`<button type="button" class="vb-open"><video muted playsinline loop preload="none" tabindex="-1" aria-hidden="true"></video><span class="vb-play"></span>${V.sound?'<span class="vb-snd" aria-hidden="true"></span>':""}<span class="vb-t"><b></b><small></small></span></button>`;
    dock.appendChild(b);
    const vid=b.querySelector("video"), bt=b.querySelector(".vb-open"), o={b,vid,V};
    vid.muted=true;
    vid.addEventListener("timeupdate",()=>{ if(!V.prev&&V.to&&vid.currentTime>V.to) vid.currentTime=V.from||0; });
    bt.onclick=()=>{ const l=L(); encolhe();
      window.openVideo&&window.openVideo(V.file?{file:V.file,poster:V.poster,t:V.T[l][0],vertical:true,sound:V.sound,wa:V.wa,waT:V.cta[l]}:{drive:V.drive,t:V.T[l][0],wa:V.wa,waT:V.cta[l]}); };
    /* só o mouse abre o balão ao passar por cima. No toque o celular simulava essa passagem e o balão ficava preso aberto */
    b.addEventListener("pointerenter",e=>{ if(e.pointerType==="mouse"){ cresce(o); toca(o); } });
    b.addEventListener("pointerleave",e=>{ if(e.pointerType==="mouse") encolhe(); });
    /* pelo teclado ele cresce para mostrar o título, sem tocar */
    bt.addEventListener("focus",()=>{ if(bt.matches(":focus-visible")) cresce(o); }); bt.addEventListener("blur",()=>encolhe());
    return o;
  });
  const x=document.createElement("button"); x.type="button"; x.className="vb-x"; x.textContent="×"; dock.appendChild(x);
  x.onclick=()=>{ dock.remove(); try{ localStorage.setItem("rm-vb-off2","1"); }catch(e){} };
  const txt=()=>{ const l=L(); x.setAttribute("aria-label",AR[l][1]); bubs.forEach(({b,V})=>{ b.querySelector(".vb-open").setAttribute("aria-label",AR[l][0]+", "+V.T[l][0]); b.querySelector("b").textContent=V.T[l][0]; b.querySelector("small").textContent=V.T[l][1]; }); };
  txt(); new MutationObserver(txt).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  function cresce(o){ dock.classList.add("exp"); o.b.classList.remove("mini"); o.b.classList.add("big"); }
  function encolhe(){ dock.classList.remove("exp"); bubs.forEach(o=>{ o.b.classList.add("mini"); o.b.classList.remove("big"); para(o); }); }
  /* As capas só baixam na primeira rolagem: quem não rola não baixa nada do balão. */
  let booted=false;
  const boot=()=>{ if(booted) return; booted=true; bubs.forEach(({vid,V})=>{ if(V.poster) vid.poster=V.poster; }); };
  const hero=document.querySelector(".hs-hero")||document.querySelector(".hero,header.hero,.e-hero,#top");
  const rib=document.getElementById("ribbon"), IO=window.IntersectionObserver;
  /* Vídeo de seção (zone): aparece só com a seção na tela, no lugar do fixo. Sem trabalho a cada rolagem. */
  const zin={};
  const applyZ=()=>{ const z=bubs.find(o=>o.V.zone&&zin[o.V.id]); bubs.forEach(o=>{ const d=(z?o===z:!o.V.zone)?"":"none"; if(o.b.style.display!==d){ o.b.style.display=d; if(d) para(o); } }); };
  if(IO) bubs.forEach(o=>{ const s=o.V.zone&&document.querySelector(o.V.zone); if(s) new IO(e=>{ zin[o.V.id]=e[e.length-1].isIntersecting; applyZ(); },{rootMargin:"-30% 0px -30% 0px"}).observe(s); });
  applyZ();
  /* Some devagar (0,6 s, classe fora em css/site.css) enquanto a seção de vídeos, o espelho de disponibilidade
     (#espelho, onde ela tampava a legenda e a lista) ou o rodapé está na parte de baixo da tela, onde a bolinha fica.
     Também na vista do alto (js/do-alto.js), onde cobria o botão. Só nesses lugares: em cima de cada título ela não some. */
  if(IO){ const fora=new Set(), io=new IO(es=>{ es.forEach(e=>e.isIntersecting?fora.add(e.target):fora.delete(e.target)); dock.classList.toggle("fora",fora.size>0); },{rootMargin:"-60% 0px 0px 0px"});
    document.querySelectorAll("section.videos,#espelho,footer,[data-do-alto]").forEach(s=>io.observe(s)); }
  const show=()=>{ dock.classList.toggle("on", scrollY > (hero?hero.offsetHeight*.6:400));
    if(scrollY>40) boot(); /* já no primeiro toque de rolagem, para a capa chegar pronta */
    const rh=(rib&&rib.classList.contains("show")&&getComputedStyle(rib).display!=="none")?rib.offsetHeight:0;
    /* faixa de cookies (.consent, js/medicao.js) na primeira visita: enquanto ela está na tela e passa pela coluna
       do balão, ele sobe para logo acima dela; quando ela some, volta ao lugar */
    const cs=document.querySelector(".consent"); let ch=0;
    if(cs){ const r=cs.getBoundingClientRect(); if(r.height&&r.top<innerHeight&&r.left<dock.offsetLeft+150) ch=innerHeight-r.top; }
    dock.style.bottom=(Math.max(rh,ch)+(innerWidth<600?12:18))+"px"; };
  addEventListener("resize",show); addEventListener("scroll",show,{passive:true}); show();
  let csEl=null, csRo=null;
  const vigia=()=>{ const c=document.querySelector(".consent"); if(c!==csEl){ csEl=c; if(csRo) csRo.disconnect(); csRo=null; if(c&&window.ResizeObserver){ csRo=new ResizeObserver(show); csRo.observe(c); } } show(); };
  new MutationObserver(vigia).observe(document.body,{childList:true}); vigia();
})();
