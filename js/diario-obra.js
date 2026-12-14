/* Diário da obra (araucaria.html, "Acompanhe cada concretagem.").
   Lê a lista VIDEOS.obra de js/dados.js: cada vídeo novo colocado lá entra aqui sozinho,
   numerado e em ordem de data. O título "Etapa · mmm/aaaa" vira título + data.
   Clicar abre o mesmo player de js/videos.js (window.openVideo). */
(function(){
  const box=document.getElementById("dobList"); if(!box) return;
  const L=((window.VIDEOS||{}).obra||[]).slice();
  const lang=window.RM_LANG||"pt", k=lang==="es"?0:lang==="en"?1:-1;

  const MES=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
  const NOME={
    pt:["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"],
    es:["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],
    en:["January","February","March","April","May","June","July","August","September","October","November","December"]
  };
  /* "texto em português": ["español","English"] */
  const D={
    "Início da obra":["Inicio de la obra","Construction start"],"Baldrame":["Vigas de fundación","Ground beams"],
    "Laje da garagem":["Losa del garaje","Garage slab"],"Rampa e pilares":["Rampa y pilares","Ramp and columns"],
    "Rooftop e piscina":["Rooftop y piscina","Rooftop and pool"],"O decorado":["El decorado","The show unit"],
    "Concreto da hélice":["Hormigón de pilotes","Pile foundations"],"Concretagem do baldrame":["Hormigonado de las vigas de fundación","Ground beam pour"],
    "Concretagem":["Hormigonado","Concrete pour"],"O que falta para a entrega":["Lo que falta para la entrega","What is left before delivery"],
    "Ver o vídeo":["Ver el video","Watch the video"],
    "Cada concretagem registrada em vídeo desde julho de 2025, com entrega prevista para setembro de 2028.":
      ["Cada hormigonado registrado en video desde julio de 2025, con entrega prevista para septiembre de 2028.","Every concrete pour on video since July 2025, with delivery expected in September 2028."]
  };
  const tr=s=>{ if(k<0||!s) return s; if(D[s]) return D[s][k];
    const m=s.match(/^Laje tipo (\d+)$/); if(m) return [`Losa tipo ${m[1]}`,`Floor slab ${m[1]}`][k];
    return s; };
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  /* "Laje tipo 01 · abr/2026" -> etapa, mês, ano */
  function parse(v){
    const parts=String(v.t||"").split(" · "), last=(parts[parts.length-1]||"").trim().toLowerCase();
    const m=last.match(/^([a-zç]{3})\/(\d{4})$/), mi=m?MES.indexOf(m[1]):-1;
    if(mi<0) return {v,etapa:v.t||"",ord:Infinity};
    return {v,etapa:parts.slice(0,-1).join(" · "),mes:mi,ano:+m[2],ord:+m[2]*12+mi};
  }
  const E=L.map(parse).map((e,i)=>(e.i=i,e)).sort((a,b)=>a.ord-b.ord||a.i-b.i);

  const data=e=>{ if(e.mes==null) return "";
    const n=NOME[lang]?NOME[lang][e.mes]:NOME.pt[e.mes];
    return lang==="en"?`${n} ${e.ano}`:`${n} de ${e.ano}`; };
  const ver=tr("Ver o vídeo");

  box.innerHTML=E.map((e,n)=>{
    const num=String(n+1).padStart(2,"0"), tit=tr(e.etapa), dt=data(e), leg=tr(e.v.d||"");
    const img=e.v.poster?`<img src="${esc(e.v.poster)}" alt="" loading="lazy" decoding="async">`:"";
    return `<li class="dob-e" data-i="${e.i}">
      <span class="dob-n" aria-hidden="true">${num}</span>
      <button class="dob-ph" type="button" aria-label="${esc(ver+" · "+tit+(dt?" · "+dt:""))}">${img}<i></i></button>
      <div class="dob-tx">
        ${dt?`<p class="dob-k">${esc(dt)}</p>`:""}
        <h3>${esc(tit)}</h3>
        ${leg?`<p class="dob-c">${esc(leg)}</p>`:""}
        <span class="dob-go">${esc(ver)}<b aria-hidden="true">→</b></span>
      </div></li>`;
  }).join("");

  /* Mesmo player dos outros vídeos da página */
  box.addEventListener("click",ev=>{
    const li=ev.target.closest(".dob-e"); if(!li||!window.openVideo) return;
    window.openVideo(L[+li.dataset.i]);
  });

  const intro=document.getElementById("dobIntro");
  if(intro&&k>=0){ const s=intro.textContent.trim(); if(D[s]) intro.textContent=D[s][k]; }

  /* Entrada suave ao rolar (só com JS; sem JS tudo aparece) */
  if("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion:reduce)").matches){
    box.classList.add("js");
    const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }),{threshold:.15});
    box.querySelectorAll(".dob-e").forEach(li=>io.observe(li));
  }
})();
