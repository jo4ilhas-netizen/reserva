/* Página própria de uma unidade à venda (ex.: cobertura-302-reserva-mariscal.html, com <body data-emp="mariscal" data-un="302">).
   Lê a unidade em js/dados.js: áreas, suítes, vagas, status e fotos. Se o espelho marcar a unidade como vendida,
   esta página mostra "Vendida", tira o pedido de valor e aponta as disponíveis. Valores nunca aparecem aqui. */
(function(){
const store=(()=>{const L=k=>{try{return localStorage.getItem(k)}catch(e){return null}},S=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},CK=/^rm-corretor(-x)?$/,SS={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},del:k=>{try{sessionStorage.removeItem(k)}catch(e){}}};/* Corretor do link vale só nesta visita (aba aberta). Nunca fica gravado no aparelho. ?c=comercial limpa na hora. */try{["rm-corretor","rm-corretor-x","rm-corretor-t","rm-corretor-x-t"].forEach(k=>localStorage.removeItem(k))}catch(e){}if((new URLSearchParams(location.search).get("c")||"").toLowerCase()==="comercial"){SS.del("rm-corretor");SS.del("rm-corretor-x");}return{get:k=>CK.test(k)?SS.get(k):L(k),set:(k,v)=>CK.test(k)?SS.set(k,v):S(k,v)};})();
const id=document.body.dataset.emp, un=document.body.dataset.un;
const E=(window.EMPREENDIMENTOS||{})[id]; if(!E) return;
const U=E.unidades, u=U.find(x=>x.un===un); if(!u) return;
const $=s=>document.querySelector(s);
const fmt=n=>n.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
const ST={disponivel:"Disponível",decorado:"Decorada · à venda",vendido:"Vendida",reservado:"Reservada"};
const fotos=(E.fotos||{})[un]||[];

/* Números e status lidos de js/dados.js: a página acompanha o espelho sem editar o HTML */
const V={priv:fmt(u.priv),total:fmt(u.total),suites:u.suites||"—",vagas:u.vagas??"—",nfotos:fotos.length};
document.querySelectorAll("[data-u]").forEach(el=>{ const v=V[el.dataset.u]; if(v!=null) el.textContent=v; });
const st=$("#uSt"); if(st){ st.textContent=ST[u.status]||""; st.className="u-st "+u.status; }
if(u.status==="vendido"){
  document.body.classList.add("u-vendida");
  const n=$("#uNota"); if(n) n.textContent="Esta unidade já foi vendida. As unidades disponíveis do "+E.nome+" estão logo abaixo.";
}

/* Galeria com navegação (mesmo visual da página do prédio) */
const lb=$("#lb"); let set=[], k=0;
lb.insertAdjacentHTML("beforeend",`<button class="lb-nav prev" aria-label="Anterior">‹</button><button class="lb-nav next" aria-label="Próxima">›</button><p class="lb-cap"></p>`);
const show=(s,i)=>{ set=s; k=(i+s.length)%s.length; lb.querySelector("img").src=s[k][0]; lb.querySelector("img").alt=s[k][1]||""; lb.querySelector(".lb-cap").textContent=s[k][1]||""; lb.classList.toggle("multi",s.length>1); lb.classList.add("open"); };
lb.onclick=e=>{ if(e.target.closest(".prev")) return show(set,k-1); if(e.target.closest(".next")) return show(set,k+1); lb.classList.remove("open"); };
document.addEventListener("keydown",e=>{ if(!lb.classList.contains("open")) return; if(e.key==="ArrowLeft") show(set,k-1); if(e.key==="ArrowRight") show(set,k+1); if(e.key==="Escape") lb.classList.remove("open"); });
const strip=$("#uStrip");
if(strip&&fotos.length){
  const escolha=[3,12,18,29,48,53,58,54].filter(i=>i<fotos.length);
  strip.innerHTML=escolha.map(i=>`<button type="button" data-f="${i}" aria-label="${fotos[i][1]}"><img src="${fotos[i][0]}" alt="${fotos[i][1]}" loading="lazy" decoding="async" width="1600" height="1067"></button>`).join("");
  strip.onclick=e=>{ const b=e.target.closest("[data-f]"); if(b) show(fotos,+b.dataset.f); };
}
document.querySelectorAll("[data-todas]").forEach(b=>b.onclick=()=>show(fotos,0));
/* Fotos do ensaio e da abertura abrem grandes, com a legenda delas */
document.querySelectorAll(".u-foto img,.u-amb .amb img").forEach(img=>img.onclick=()=>{ const f=img.closest("figure"), c=f.querySelector("figcaption b")||f.querySelector("figcaption"); show([[img.currentSrc||img.src,(c&&c.textContent)||img.alt]],0); });

/* Vídeo do tour */
const vp=$("#uPlay"); if(vp) vp.onclick=()=>window.openVideo&&window.openVideo({file:vp.dataset.file,poster:vp.dataset.poster,t:vp.dataset.t,vertical:true});

/* Outras unidades à venda no mesmo prédio. Quem já tem página própria abre a página; as demais, o espelho. */
const capa=x=>{ const F=(E.fotos||{})[x.un]||[]; return (F.find(f=>/^(Living|Deck|Sala)/i.test(f[1]))||F[0]||[])[0]; };
const out=U.filter(x=>x.un!==un&&x.status!=="vendido");
const box=$("#uCards");
if(box){
  if(out.length) box.innerHTML=out.map(x=>{ const href=(E.paginas||{})[x.un]||"mariscal.html#espelho", c=capa(x);
    return `<a class="u-card" href="${href}">${c?`<figure><img src="${c}" alt="" loading="lazy" decoding="async" width="1600" height="1067"></figure>`:""}<small>${x.tipo}</small><b>Unidade ${x.un}</b><span>${fmt(x.priv)} m² privativos${x.suites?" · "+x.suites+" suítes":""}${x.vagas?" · "+x.vagas+" vagas":""}</span></a>`; }).join("");
  else box.closest("section").hidden=true;
}

/* WhatsApp (mesma regra das outras páginas: corretor do link só nesta visita; sem ele, o visitante escolhe) */
const C=window.CONTATO;
const cKey=(new URLSearchParams(location.search).get("c")||store.get("rm-corretor")||"").toLowerCase();
const corretor=C.corretores[cKey]||(()=>{ const p=new URLSearchParams(location.search), n=p.get("n"), f=(p.get("f")||"").replace(/\D/g,""); if(n&&f.length>=12&&f.length<=13){ const b={nome:n.slice(0,40),fone:f}; store.set("rm-corretor-x",JSON.stringify(b)); return b; } try{ return JSON.parse(store.get("rm-corretor-x")||"null"); }catch(e){ return null; } })();
const modal=$("#waModal"); let subj="";
const waOpen=(f,t)=>window.open("https://wa.me/"+f+"?text="+encodeURIComponent(t),"_blank","noopener");
const nome=document.body.dataset.nome||("unidade "+un+" do "+E.nome);
const msg=s=>`Olá! Vi no site a página da ${nome} e ${s}.`;
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-wa]"); if(!t) return; e.preventDefault();
  subj=t.dataset.wa||"quero mais informações";
  if(corretor){ waOpen(corretor.fone,msg(subj)); return; }
  $("#stepA").classList.remove("hidden"); $("#stepB").classList.add("hidden"); modal.classList.add("open");
});
modal.addEventListener("click",e=>{ if(e.target===modal||e.target.closest("[data-close]")) modal.classList.remove("open"); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape") modal.classList.remove("open"); });
$('[data-ans="no"]').onclick=()=>{ modal.classList.remove("open"); waOpen(C.comercial,msg(subj)); };
$('[data-ans="yes"]').onclick=()=>{ $("#stepA").classList.add("hidden"); $("#stepB").classList.remove("hidden"); $("#brokerName").focus(); };
$("#sendB").onclick=()=>{ const n=$("#brokerName").value.trim()||"—"; modal.classList.remove("open"); waOpen(C.comercial,msg(subj)+` Já sou atendido pelo corretor ${n}.`); };

/* Entrada suave ao rolar */
const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }),{threshold:.12});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
})();
