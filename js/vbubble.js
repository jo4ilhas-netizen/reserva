/* Balões de vídeo (canto inferior esquerdo, um sobre o outro). Ficam como bolinhas, tocam sem som
   e abrem o vídeo grande, onde o cliente escolhe assistir com ou sem som. */
(function(){
  try{ if(localStorage.getItem("rm-vb-off2")) return; }catch(e){}
  const L=()=>({es:"es",en:"en"}[(document.documentElement.lang||"pt").slice(0,2)]||"pt");
  /* rótulos para leitor de tela, no idioma da página */
  const AR={pt:["Abrir vídeo","Fechar vídeos"],es:["Abrir video","Cerrar videos"],en:["Open video","Close videos"]};
  const LIST=window.VBUBBLES||[
    {id:"casa",file:"video/sua-casa.mp4",poster:"img/video/sua-casa.jpg",from:1,to:9,sound:true,
     T:{pt:["Sua casa no Canto Grande","Com som"],es:["Tu casa en Canto Grande","Con sonido"],en:["Your home in Canto Grande","With sound"]},
     cta:{pt:"Quero conhecer",es:"Quiero conocer",en:"I want to visit"},wa:"vídeo Sua casa no Canto Grande"},
    {id:"d201",file:"video/decorado-201.mp4",poster:"img/deco/deco-201-01.jpg",from:2.4,to:9,sound:true,
     T:{pt:["Um Reserva decorado","Unidade 201 · vendida"],es:["Un Reserva decorado","Unidad 201 · vendida"],en:["A furnished Reserva","Unit 201 · sold"]},
     cta:{pt:"Quero o meu assim",es:"Quiero el mío así",en:"I want mine like this"},wa:"apartamento decorado como o 201 do Reserva Mariscal"}
  ];
  const dock=document.createElement("div"); dock.className="vdock"; document.body.appendChild(dock);
  const bubs=LIST.map(V=>{
    const b=document.createElement("div"); b.className="vbub mini"; b.dataset.id=V.id;
    b.innerHTML=`<button class="vb-open" aria-label="${AR[L()][0]}"><video muted playsinline loop preload="none"></video><span class="vb-play"></span>${V.sound?'<span class="vb-snd" aria-hidden="true"></span>':""}<span class="vb-t"><b></b><small></small></span></button>`;
    dock.appendChild(b);
    const vid=b.querySelector("video");
    vid.addEventListener("timeupdate",()=>{ if(!V.prev&&vid.currentTime>V.to) vid.currentTime=V.from; });
    b.querySelector(".vb-open").onclick=()=>{ const l=L(); shrink(); vid.pause();
      window.openVideo&&window.openVideo(V.file?{file:V.file,t:V.T[l][0],vertical:true,sound:V.sound,wa:V.wa,waT:V.cta[l]}:{drive:V.drive,t:V.T[l][0],wa:V.wa,waT:V.cta[l]}); };
    /* só o mouse abre o balão ao passar por cima. No toque o celular simulava essa passagem: o balão ficava preso aberto e o outro sumia */
    b.addEventListener("pointerenter",e=>{ if(e.pointerType==="mouse") expand(b,0); }); b.addEventListener("pointerleave",e=>{ if(e.pointerType==="mouse") shrink(); });
    return {b,vid,V};
  });
  const x=document.createElement("button"); x.className="vb-x"; x.setAttribute("aria-label",AR[L()][1]); x.textContent="×"; dock.appendChild(x);
  x.onclick=()=>{ dock.remove(); try{ localStorage.setItem("rm-vb-off2","1"); }catch(e){} };
  const txt=()=>{ const l=L(); x.setAttribute("aria-label",AR[l][1]); bubs.forEach(({b,V})=>{ b.querySelector(".vb-open").setAttribute("aria-label",AR[l][0]);b.querySelector("b").textContent=V.T[l][0]; b.querySelector("small").textContent=V.T[l][1]; }); };
  txt(); new MutationObserver(txt).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  /* Só um abre por vez. Os outros somem enquanto ele está aberto, para não cobrir o site. */
  let tm;
  function expand(b,ms){ clearTimeout(tm); dock.classList.add("exp"); bubs.forEach(o=>o.b.classList.toggle("mini",o.b!==b)); b.classList.add("big"); bubs.forEach(o=>{ if(o.b!==b) o.b.classList.remove("big"); }); if(ms) tm=setTimeout(shrink,ms); }
  function shrink(){ clearTimeout(tm); dock.classList.remove("exp"); bubs.forEach(o=>{ o.b.classList.add("mini"); o.b.classList.remove("big"); }); }
  /* Capas e prévias só baixam quando os balões aparecem (primeira rolagem para fora da capa).
     Quem não rola não baixa nada dos balões, e a abertura fica só para o vídeo e a capa. */
  /* com "Pausar movimentos" ligado (classe a11y-calmo, js/acessibilidade.js) as prévias não tocam: fica a capa */
  const calmo=()=>document.documentElement.classList.contains("a11y-calmo");
  let started=false, booted=false;
  const boot=()=>{ if(booted) return; booted=true; bubs.forEach(({vid,V})=>{ if(V.poster) vid.poster=V.poster; }); setTimeout(()=>{ started=true; bubs.forEach(({b,vid,V})=>{ if(!V.file||b.style.display==="none") return; vid.src=V.prev||V.file; if(!V.prev) vid.currentTime=V.from; if(!calmo()) vid.play().catch(()=>{}); }); },400); };
  const hero=document.querySelector(".hs-hero")||document.querySelector(".hero,header.hero,.e-hero,#top");
  const rib=document.getElementById("ribbon");
  let intro=false;
  /* Balão de seção (zone): aparece só com a seção na tela e toma o lugar do último balão fixo, para nunca passar de dois.
     Usa IntersectionObserver, sem trabalho a cada rolagem. */
  const zin={}; const fixed=bubs.filter(o=>!o.V.zone);
  const applyZ=()=>{ const za=bubs.some(o=>o.V.zone&&zin[o.V.id]); bubs.forEach(o=>{ const vis=o.V.zone?!!zin[o.V.id]:!(za&&o===fixed[fixed.length-1]); const d=vis?"":"none"; if(o.b.style.display!==d){ o.b.style.display=d; if(d) o.vid.pause(); else { if(!o.vid.getAttribute("src")&&started&&o.V.file) o.vid.src=o.V.prev||o.V.file; if(o.vid.getAttribute("src")&&!calmo()) o.vid.play().catch(()=>{}); } } }); };
  bubs.forEach(o=>{ if(!o.V.zone) return; const s=document.querySelector(o.V.zone); if(!s||!window.IntersectionObserver){ return; } new IntersectionObserver(e=>{ zin[o.V.id]=e[0].isIntersecting; applyZ(); },{rootMargin:"-30% 0px -30% 0px"}).observe(s); });
  applyZ();
  const show=()=>{ const on=scrollY > (hero?hero.offsetHeight*.6:400); dock.classList.toggle("on", on);
    if(on||scrollY>40) boot(); /* já no primeiro toque de rolagem, para chegarem prontos */
    if(on&&!intro){ intro=true; const H=document.documentElement; const vai=()=>{ if(H.classList.contains("rm-down")||H.classList.contains("rm-cobre-vd")) return setTimeout(vai,400); expand(bubs[0].b,5000); }; setTimeout(vai,600); } /* o balão só abre quando está visível de fato */
    const rh=(rib&&rib.classList.contains("show")&&getComputedStyle(rib).display!=="none")?rib.offsetHeight:0;
    /* faixa de cookies (.consent, js/medicao.js) na primeira visita: enquanto ela está na tela e passa pela coluna
       dos balões, eles sobem para logo acima dela; quando ela some, voltam ao lugar */
    const cs=document.querySelector(".consent"); let ch=0;
    if(cs){ const r=cs.getBoundingClientRect(); if(r.height&&r.top<innerHeight&&r.left<dock.offsetLeft+150) ch=innerHeight-r.top; }
    dock.style.bottom=(Math.max(rh,ch)+(innerWidth<600?12:18))+"px"; };
  addEventListener("resize",show); addEventListener("scroll",show,{passive:true}); show();
  let csEl=null, csRo=null;
  const vigia=()=>{ const c=document.querySelector(".consent"); if(c!==csEl){ csEl=c; if(csRo) csRo.disconnect(); csRo=null; if(c&&window.ResizeObserver){ csRo=new ResizeObserver(show); csRo.observe(c); } } show(); };
  new MutationObserver(vigia).observe(document.body,{childList:true}); vigia();
  /* o vídeo grande pausa a prévia ao abrir; quando ele fecha (X, Voltar, Esc), a prévia dos balões visíveis volta a tocar.
     Com "Pausar movimentos" ligado (classe a11y-calmo, js/acessibilidade.js) ela continua parada. */
  addEventListener("rm-video-fechou",()=>{ if(!dock.isConnected||calmo()) return; bubs.forEach(o=>{ if(o.b.style.display!=="none"&&o.vid.getAttribute("src")) o.vid.play().catch(()=>{}); }); });
})();
