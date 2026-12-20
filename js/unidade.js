/* Página própria de uma unidade à venda (ex.: cobertura-302-reserva-mariscal.html, com <body data-emp="mariscal" data-un="302">).
   As páginas são geradas por ferramentas/gerar-unidades.ps1, em português, espanhol e inglês.
   Lê a unidade em js/dados.js: áreas, suítes, vagas, status e fotos. Se o espelho marcar a unidade como vendida,
   esta página mostra "Unidade vendida", tira o pedido de valor e aponta as disponíveis. Valores nunca aparecem aqui. */
(function(){
const store=(()=>{const L=k=>{try{return localStorage.getItem(k)}catch(e){return null}},S=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},CK=/^rm-corretor(-x)?$/,SS={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},del:k=>{try{sessionStorage.removeItem(k)}catch(e){}}};/* Corretor do link vale só nesta visita (aba aberta). Nunca fica gravado no aparelho. ?c=comercial limpa na hora. */try{["rm-corretor","rm-corretor-x","rm-corretor-t","rm-corretor-x-t"].forEach(k=>localStorage.removeItem(k))}catch(e){}if((new URLSearchParams(location.search).get("c")||"").toLowerCase()==="comercial"){SS.del("rm-corretor");SS.del("rm-corretor-x");}return{get:k=>CK.test(k)?SS.get(k):L(k),set:(k,v)=>CK.test(k)?SS.set(k,v):S(k,v)};})();
const id=document.body.dataset.emp, un=document.body.dataset.un;
const E=(window.EMPREENDIMENTOS||{})[id]; if(!E) return;
const U=E.unidades, u=U.find(x=>x.un===un); if(!u) return;
const $=s=>document.querySelector(s);
const L=(document.documentElement.lang||"pt").slice(0,2), K=L==="es"?1:L==="en"?2:0;
const fmt=n=>n.toLocaleString(["pt-BR","es-ES","en-US"][K],{minimumFractionDigits:2,maximumFractionDigits:2});
const ST={disponivel:["Disponível","Disponible","Available"],decorado:[u.tipo.startsWith("Cobertura")?"Decorada · à venda":"Decorado · à venda","Decorado · a la venta","Decorated · for sale"],vendido:["Unidade vendida","Unidad vendida","Sold"],reservado:["Unidade reservada","Unidad reservada","Reserved"]};
const TIPO={"Garden":["Garden","Garden","Garden"],"Tipo":["Tipo","Tipo","Type"],"Duplex":["Duplex","Dúplex","Duplex"],"Cobertura duplex":["Cobertura duplex","Penthouse dúplex","Duplex penthouse"],"Cobertura":["Cobertura","Penthouse","Penthouse"],"Flat":["Flat","Flat","Flat"],"2 suítes":["2 suítes","2 suites","2 suites"]};
const W={un:["Unidade","Unidad","Unit"],priv:["m² privativos","m² privados","m² private"],su:["suítes","suites","suites"],va:["vagas","cocheras","parking"],a:[" a "," a "," to "],
  vend:["Esta unidade já foi vendida. As unidades disponíveis do "+E.nome+" estão logo abaixo.","Esta unidad ya fue vendida. Las unidades disponibles del "+E.nome+" están abajo.","This unit has been sold. The available units at "+E.nome+" are listed below."],
  oi:["Olá! Vi no site ","¡Hola! Vi en el sitio ","Hello! I saw "],e:[" e "," y "," on your website and "],
  info:["quero mais informações","quiero más información","I'd like more information"],
  cor:[n=>n?` Já sou atendido pelo corretor ${n}.`:` Já sou atendido por um corretor.`,n=>n?` Ya me atiende el corredor ${n}.`:` Ya me atiende un corredor.`,n=>n?` I'm already working with broker ${n}.`:` I'm already working with a broker.`]};
const fotos=(E.fotos||{})[un]||((E.fotosTipo||{})[u.tipo])||[];
const pagina=x=>{ const p=(E.paginas||{})[x]; return p?(K?p.replace(/\.html$/,"-"+L+".html"):p):null; };

/* Números e status lidos de js/dados.js: a página acompanha o espelho sem editar o HTML */
const V={priv:fmt(u.priv),total:fmt(u.total),suites:u.suites||"—",vagas:u.vagas??"—",nfotos:fotos.length};
document.querySelectorAll("[data-u]").forEach(el=>{ const v=V[el.dataset.u]; if(v!=null) el.textContent=v; });
const st=$("#uSt"); if(st&&ST[u.status]){ st.textContent=ST[u.status][K]; st.className="u-st "+u.status; }
if(u.status==="vendido"){
  document.body.classList.add("u-vendida");
  const n=$("#uNota"); if(n) n.textContent=W.vend[K];
}

/* Galeria com navegação (mesmo visual da página do prédio) */
const lb=$("#lb"); let set=[], k=0;
lb.insertAdjacentHTML("beforeend",`<button class="lb-nav prev" aria-label="‹">‹</button><button class="lb-nav next" aria-label="›">›</button><p class="lb-cap"></p>`);
const show=(s,i)=>{ set=s; k=(i+s.length)%s.length; lb.querySelector("img").src=s[k][0]; lb.querySelector("img").alt=s[k][1]||""; lb.querySelector(".lb-cap").textContent=s[k][1]||""; lb.classList.toggle("multi",s.length>1); lb.classList.add("open"); };
lb.onclick=e=>{ if(e.target.closest(".prev")) return show(set,k-1); if(e.target.closest(".next")) return show(set,k+1); lb.classList.remove("open"); };
document.addEventListener("keydown",e=>{ if(!lb.classList.contains("open")) return; if(e.key==="ArrowLeft") show(set,k-1); if(e.key==="ArrowRight") show(set,k+1); if(e.key==="Escape") lb.classList.remove("open"); });
const strip=$("#uStrip");
if(strip&&fotos.length){
  const pick=(strip.dataset.pick||"0,1,2,3,4,5,6,7").split(",").map(Number).filter(i=>i<fotos.length);
  strip.innerHTML=pick.map(i=>`<button type="button" data-f="${i}" aria-label="${fotos[i][1]}"><img src="${fotos[i][0]}" alt="${fotos[i][1]}" loading="lazy" decoding="async" width="1600" height="1067"></button>`).join("");
  strip.onclick=e=>{ const b=e.target.closest("[data-f]"); if(b) show(fotos,+b.dataset.f); };
}
document.querySelectorAll("[data-todas]").forEach(b=>b.onclick=()=>show(fotos,0));
/* Fotos da abertura, dos ambientes e a planta abrem grandes, com a legenda delas */
document.querySelectorAll(".u-foto img,.u-amb .amb img,.u-pl img").forEach(img=>img.onclick=()=>{ const f=img.closest("figure"), c=f.querySelector("figcaption b")||f.querySelector("figcaption"); show([[img.currentSrc||img.src,(c&&c.textContent)||img.alt]],0); });

/* Vídeo */
const vp=$("#uPlay"); if(vp) vp.onclick=()=>window.openVideo&&window.openVideo({file:vp.dataset.file,poster:vp.dataset.poster,t:vp.dataset.t,vertical:true});

/* Outras unidades à venda no mesmo prédio. Quem tem página própria abre a página; as demais, o espelho. */
const capa=x=>{ const F=(E.fotos||{})[x.un]||((E.fotosTipo||{})[x.tipo])||[]; return (F.find(f=>/^(Living|Deck|Sala)/i.test(f[1]))||F[0]||[])[0]; };
const tipoT=t=>(TIPO[t]||[t,t,t])[K];
const espelho=(K?id+"-"+L:id)+".html#espelho";
const out=U.filter(x=>x.un!==un&&x.status!=="vendido");
const box=$("#uCards");
if(box){
  if(!out.length) box.closest("section").hidden=true;
  else if(out.length<=4){
    box.innerHTML=out.map(x=>{ const c=capa(x);
      return `<a class="u-card" href="${pagina(x.un)||espelho}">${c?`<figure><img src="${c}" alt="" loading="lazy" decoding="async" width="1600" height="1067"></figure>`:""}<small>${tipoT(x.tipo)}</small><b>${W.un[K]} ${x.un}</b><span>${fmt(x.priv)} ${W.priv[K]}${x.suites?" · "+x.suites+" "+W.su[K]:""}${x.vagas?" · "+x.vagas+" "+W.va[K]:""}</span></a>`; }).join("");
  } else {
    /* muitas unidades: agrupa por tipologia, com o número de cada uma */
    const grupos=[]; out.forEach(x=>{ let g=grupos.find(g=>g.t===x.tipo); if(!g) grupos.push(g={t:x.tipo,us:[]}); g.us.push(x); });
    box.classList.add("u-grupos");
    box.innerHTML=grupos.map(g=>{ const c=capa(g.us[0]), a=g.us.map(x=>x.priv), mn=Math.min(...a), mx=Math.max(...a);
      return `<div class="u-card">${c?`<figure><img src="${c}" alt="" loading="lazy" decoding="async"></figure>`:""}<small>${tipoT(g.t)}</small><span>${mn===mx?fmt(mn):fmt(mn)+W.a[K]+fmt(mx)} ${W.priv[K]}</span><p class="u-nums">${g.us.map(x=>`<a href="${pagina(x.un)||espelho}">${x.un}</a>`).join("")}</p></div>`; }).join("");
  }
}

/* WhatsApp (mesma regra das outras páginas: corretor do link só nesta visita; sem ele, o visitante escolhe) */
const C=window.CONTATO;
const cKey=(new URLSearchParams(location.search).get("c")||store.get("rm-corretor")||"").toLowerCase();
const corretor=C.corretores[cKey]||(()=>{ const p=new URLSearchParams(location.search), n=p.get("n"), f=(p.get("f")||"").replace(/\D/g,""); if(n&&f.length>=12&&f.length<=13){ const b={nome:n.slice(0,40),fone:f}; store.set("rm-corretor-x",JSON.stringify(b)); return b; } try{ return JSON.parse(store.get("rm-corretor-x")||"null"); }catch(e){ return null; } })();
const modal=$("#waModal"); let subj="";
const waOpen=(f,t)=>window.open("https://wa.me/"+f+"?text="+encodeURIComponent(t),"_blank","noopener");
const nome=document.body.dataset.nome||(W.un[K]+" "+un+" "+E.nome);
const msg=s=>W.oi[K]+nome+W.e[K]+s+".";
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-wa]"); if(!t) return; e.preventDefault();
  subj=t.dataset.wa||W.info[K];
  if(corretor){ waOpen(corretor.fone,msg(subj)); return; }
  $("#stepA").classList.remove("hidden"); $("#stepB").classList.add("hidden"); modal.classList.add("open");
});
modal.addEventListener("click",e=>{ if(e.target===modal||e.target.closest("[data-close]")) modal.classList.remove("open"); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape") modal.classList.remove("open"); });
$('[data-ans="no"]').onclick=()=>{ modal.classList.remove("open"); waOpen(C.comercial,msg(subj)); };
$('[data-ans="yes"]').onclick=()=>{ $("#stepA").classList.add("hidden"); $("#stepB").classList.remove("hidden"); $("#brokerName").focus(); };
$("#sendB").onclick=()=>{ const n=$("#brokerName").value.trim(); modal.classList.remove("open"); waOpen(C.comercial,msg(subj)+W.cor[K](n)); };

/* Entrada suave ao rolar */
const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }),{threshold:.12});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
})();
