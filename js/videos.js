/* Renderiza listas de vídeo em [data-videos="home|mariscal|araucaria|obra"]. Toca só ao clicar.
   Aceita youtube:"código", drive:"id" ou file:"video/arquivo.mp4" (vertical:true para vídeo em pé).
   Qualquer botão com data-vfile="video/x.mp4" data-vt="título" também abre o vídeo. */
(function(){
  const src=v=>v.youtube?`https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0`:`https://drive.google.com/file/d/${v.drive}/preview`;
  function open(v){
    let m=document.getElementById("vModal");
    if(!m){ m=document.createElement("div"); m.id="vModal"; m.className="vmodal"; document.body.appendChild(m);
      m.onclick=ev=>{ if(ev.target===m||ev.target.closest(".vx")){ m.classList.remove("open"); m.innerHTML=""; } }; }
    const player=v.file
      ?`<video src="${v.file}" controls autoplay playsinline></video>`
      :`<iframe src="${src(v)}" allow="autoplay; fullscreen" allowfullscreen title="${v.t}"></iframe>`;
    const cta=v.wa?`<button class="btn vcta" data-wa="${v.wa}">${v.waT||"Falar com o comercial"}</button>`:"";
    /* Vídeo próprio: o cliente escolhe com ou sem som. Começa com som, porque ele clicou para assistir. */
    const lg=(document.documentElement.lang||"pt").slice(0,2), S={pt:["Som ligado","Sem som"],es:["Con sonido","Sin sonido"],en:["Sound on","Sound off"]}[lg]||["Som ligado","Sem som"];
    const snd=v.file?`<button class="vsnd" type="button"></button>`:"";
    m.innerHTML=`<div class="vframe${v.vertical?" vert":""}"><button class="vx" aria-label="Fechar">×</button>${player}${snd}<p>${v.t}</p>${cta}</div>`;
    m.classList.add("open");
    const ve=m.querySelector("video"), sb=m.querySelector(".vsnd");
    if(ve&&sb){ const paint=()=>{ sb.textContent=(ve.muted?"🔇 ":"🔊 ")+(ve.muted?S[1]:S[0]); };
      ve.muted=false; ve.play().catch(()=>{ ve.muted=true; ve.play().catch(()=>{}); paint(); });
      sb.onclick=()=>{ ve.muted=!ve.muted; paint(); }; ve.addEventListener("volumechange",paint); paint(); }
  }
  window.openVideo=open;
  document.querySelectorAll("[data-videos]").forEach(box=>{
    const L=(window.VIDEOS||{})[box.dataset.videos]||[];
    box.innerHTML=L.map((v,i)=>`<button class="vcard${box.dataset.videos==="obra"?" obra":""}" data-i="${i}">
      <span class="vthumb"${v.poster?` style="background-image:url(${v.poster})"`:""}><i></i></span>
      <b>${v.t}</b><small>${v.d||""}</small></button>`).join("");
    box.onclick=e=>{ const b=e.target.closest(".vcard"); if(b) open(L[b.dataset.i]); };
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-vfile]"); if(!b) return;
    e.preventDefault(); open({file:b.dataset.vfile,t:b.dataset.vt||"",vertical:true});
  });
})();
