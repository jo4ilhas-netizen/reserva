/* Renderiza listas de vídeo em [data-videos="home|mariscal|araucaria|obra"]. Toca só ao clicar.
   Aceita youtube:"código", drive:"id" ou file:"video/arquivo.mp4" (vertical:true para vídeo em pé).
   Qualquer botão com data-vfile="video/x.mp4" data-vt="título" também abre o vídeo. */
(function(){
  const src=v=>v.youtube?`https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0`:`https://drive.google.com/file/d/${v.drive}/preview`;
  function open(v){
    let m=document.getElementById("vModal");
    if(!m){ m=document.createElement("div"); m.id="vModal"; m.className="vmodal"; document.body.appendChild(m);
      m.onclick=ev=>{ if(ev.target===m||ev.target.closest(".vx")) close(); };
      addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
      addEventListener("popstate",()=>{ if(m.classList.contains("open")) close(true); }); }
    const player=v.file
      ?`<video src="${v.file}"${v.poster?` poster="${v.poster}"`:""} controls autoplay playsinline></video>`
      :`<iframe src="${src(v)}" allow="autoplay; fullscreen" allowfullscreen title="${v.t}"></iframe>`;
    const cta=v.wa?`<button class="btn vcta" data-wa="${v.wa}">${v.waT||"Falar com o comercial"}</button>`:"";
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
    const L=(window.VIDEOS||{})[box.dataset.videos]||[];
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
