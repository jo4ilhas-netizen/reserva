/* Página própria de uma unidade à venda (ex.: cobertura-302-reserva-mariscal.html, com <body data-emp="mariscal" data-un="302">).
   As páginas são geradas por ferramentas/gerar-unidades.ps1, em português, espanhol e inglês.
   Lê a unidade em js/dados.js: áreas, suítes, vagas, status e fotos. Se o espelho marcar a unidade como vendida,
   esta página mostra "Unidade vendida", tira o pedido de valor e aponta as disponíveis. Valores nunca aparecem aqui. */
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
const id=document.body.dataset.emp, un=document.body.dataset.un;
const E=(window.EMPREENDIMENTOS||{})[id]; if(!E) return;
const U=E.unidades, u=U.find(x=>x.un===un); if(!u) return;
const $=s=>document.querySelector(s);
const L=(document.documentElement.lang||"pt").slice(0,2), K=L==="es"?1:L==="en"?2:0;
const fmt=n=>n.toLocaleString(["pt-BR","es-ES","en-US"][K],n%1===0?{maximumFractionDigits:0}:{minimumFractionDigits:2,maximumFractionDigits:2});
const ST={disponivel:["Disponível","Disponible","Available"],decorado:[u.tipo.startsWith("Cobertura")?"Decorada · à venda":"Decorado · à venda","Decorado · a la venta","Decorated · for sale"],vendido:["Unidade vendida","Unidad vendida","Sold"],reservado:["Unidade reservada","Unidad reservada","Reserved"]};
/* "Tipo" (jargão de obra) aparece como "Apartamento", igual ao espelho (ROT em js/empreendimento.js) */
const TIPO={"Garden":["Garden","Garden","Garden"],"Tipo":["Apartamento","Departamento","Apartment"],"Duplex":["Duplex","Dúplex","Duplex"],"Cobertura duplex":["Cobertura duplex","Penthouse dúplex","Duplex penthouse"],"Cobertura":["Cobertura","Penthouse","Penthouse"],"Flat":["1 dormitório","1 dormitorio","1 bedroom"],"2 suítes":["2 suítes","2 suites","2 suites"]};
const W={un:["Unidade","Unidad","Unit"],priv:["m² privativos","m² privados","m² private"],su:["suítes","suites","suites"],su1:["suíte","suite","suite"],va:["vagas","cocheras","parking spaces"],va1:["vaga","cochera","parking space"],a:[" a "," a "," to "],
  vend:["Esta unidade já foi vendida. As unidades disponíveis do "+E.nome+" estão logo abaixo.","Esta unidad ya fue vendida. Las unidades disponibles del "+E.nome+" están abajo.","This unit has been sold. The available units at "+E.nome+" are listed below."],
  oi:["Olá! Vi no site ","¡Hola! Vi en el sitio ","Hello! I saw "],e:[" e "," y "," on your website and "],
  info:["quero mais informações","quiero más información","I'd like more information"],
  cor:[n=>n?` Já sou atendido pelo corretor ${n}.`:` Já sou atendido por um corretor.`,n=>n?` Ya me atiende el corredor ${n}.`:` Ya me atiende un corredor.`,n=>n?` I'm already working with broker ${n}.`:` I'm already working with a broker.`]};
const fotos=(E.fotos||{})[un]||((E.fotosTipo||{})[u.tipo])||[];
/* Todas as fotos da unidade numa lista só: a da abertura entra primeiro, se não estiver em js/dados.js; depois vem a
   lista da unidade e, no fim, as fotos dos ambientes que não estão nela, na ordem da página. Assim o contador da
   galeria ("1 / 67"), a legenda da abertura (" · 67 fotos") e o botão "Ver as 67 fotos" contam o mesmo, seja qual
   for a foto tocada. A planta fica fora. */
const so=u=>String(u||"").split(/[?#]/)[0].replace(/^(\.?\/)+/,"").replace(/^https?:\/\/[^/]+\//,"");
/* legenda: o título em negrito do ambiente, ou o texto da legenda da abertura sem o " · 64 fotos" */
const capDe=img=>{ const f=img.closest("figure"), b=f&&f.querySelector("figcaption b"), c=f&&f.querySelector("figcaption");
  return (b?b.textContent:c&&c.firstChild?c.firstChild.textContent.trim():"")||img.alt; };
const extras=[], fora=sel=>{ const out=[]; document.querySelectorAll(sel).forEach(img=>{ const s=so(img.getAttribute("src"));
  if(s&&!fotos.some(f=>so(f[0])===s)&&!extras.concat(out).some(f=>so(f[0])===s)) out.push([img.getAttribute("src"),capDe(img)]); }); return out; };
extras.push(...fora(".u-foto img"));
const todas=extras.concat(fotos,fora(".u-amb .amb img"));
const pagina=x=>{ const p=(E.paginas||{})[x]; return p?(K?p.replace(/\.html$/,"-"+L+".html"):p):null; };

/* Números e status lidos de js/dados.js: a página acompanha o espelho sem editar o HTML */
const V={priv:fmt(u.priv),total:fmt(u.total),suites:u.suites||"—",vagas:u.vagas??"—",nfotos:todas.length};
document.querySelectorAll("[data-u]").forEach(el=>{ const v=V[el.dataset.u]; if(v!=null) el.textContent=v; });
const st=$("#uSt"); if(st&&ST[u.status]){ st.textContent=ST[u.status][K]; st.className="u-st "+u.status; }
if(u.status==="vendido"){
  document.body.classList.add("u-vendida");
  const n=$("#uNota"); if(n) n.textContent=W.vend[K];
}

/* Galeria em tela cheia (mesmo visual da página do prédio).
   Arrastar o dedo para o lado troca a foto, o X de 44 px fecha, o contador mostra "3 / 64".
   Fecha só no X, no fundo, no ESC ou no Voltar do celular; tocar na foto não fecha. O arquivo da foto é o mesmo, sem recorte. */
const lb=$("#lb"), lbImg=lb.querySelector("img"); let set=[], k=0, lbSair=null, lbVolta=null, lbSw=0, lbTk=0, lbDir=0;
const LBT=[["Fechar","Foto anterior","Próxima foto"],["Cerrar","Foto anterior","Foto siguiente"],["Close","Previous photo","Next photo"]][K];
lb.classList.add("lbx"); lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true");
lb.insertAdjacentHTML("beforeend",`<button type="button" class="lb-x" aria-label="${LBT[0]}"><b aria-hidden="true">×</b></button><p class="lb-n" aria-live="polite"></p><button type="button" class="lb-nav prev" aria-label="${LBT[1]}">‹</button><button type="button" class="lb-nav next" aria-label="${LBT[2]}">›</button><p class="lb-cap"></p>`);
const show=(s,i)=>{
  const aberto=lb.classList.contains("open"), tk=++lbTk;
  /* legenda e texto alternativo no idioma da página (window.rmTr, de js/i18n-emp.js; as legendas de js/dados.js são em português) */
  set=s; k=(i+s.length)%s.length; const it=s[k], url=it[0], cap=window.rmTr?window.rmTr(it[1]||""):(it[1]||"");
  lb.querySelector(".lb-cap").textContent=cap; lb.querySelector(".lb-n").textContent=s.length>1?(k+1)+" / "+s.length:"";
  lb.classList.toggle("multi",s.length>1);
  const pinta=()=>{ if(tk!==lbTk) return; lbImg.style.transition="none"; lbImg.style.opacity="0"; lbImg.style.transform=lbDir?lbX(lbDir*24,url):""; lbImg.src=url; lbImg.alt=cap; void lbImg.offsetWidth; lbImg.style.transition="opacity .16s ease,transform .22s cubic-bezier(.2,.7,.2,1)"; lbImg.style.opacity="1"; lbImg.style.transform=""; lbDir=0; };
  if(aberto){ const pre=new Image(); pre.src=url; (pre.decode?pre.decode():Promise.resolve()).then(pinta,pinta); }
  else { lbDir=0; lbImg.style.transition="none"; lbImg.style.opacity="1"; lbImg.style.transform=""; lbImg.src=url; lbImg.alt=cap;
    lbVolta=document.activeElement; lb.classList.add("open"); document.documentElement.style.overflow="hidden";
    lbSair=window.rmVoltar(lbFecha); lb.querySelector(".lb-x").focus({preventScroll:true}); }
  /* a anterior e a próxima já vêm carregando, para a troca ser imediata */
  if(s.length>1) [k-1,k+1].forEach(j=>{ const p=new Image(); p.src=s[(j+s.length)%s.length][0]; });
};
/* foto virada ("#espelho" no fim do endereço, js/dados.js): o lado do arrasto também vira */
const lbX=(n,u)=>`translateX(${/#espelho$/.test(u||lbImg.src)?-n:n}px)`;
const passo=d=>{ lbDir=d; show(set,k+d); };
function lbFecha(){ if(!lb.classList.contains("open")) return; lb.classList.remove("open"); document.documentElement.style.overflow=""; lbTk++;
  if(lbSair){ const s=lbSair; lbSair=null; s(); } if(lbVolta&&lbVolta.focus) lbVolta.focus({preventScroll:true}); }
lb.addEventListener("click",e=>{ if(Date.now()-lbSw<450) return;
  if(e.target.closest(".prev")) return passo(-1); if(e.target.closest(".next")) return passo(1);
  if(e.target.closest(".lb-x")||e.target===lb) lbFecha(); });
document.addEventListener("keydown",e=>{ if(!lb.classList.contains("open")) return; if(e.key==="Escape") return lbFecha(); if(set.length<2) return; if(e.key==="ArrowLeft") passo(-1); if(e.key==="ArrowRight") passo(1); });
/* Arrastar: a foto acompanha o dedo; passou de 45 px, troca. Dois dedos (zoom do aparelho) não trocam. */
{ let x0=null, y0=0, dx=0, arr=false;
  lb.addEventListener("touchstart",e=>{ if(e.touches.length!==1||set.length<2){ x0=null; return; } x0=e.touches[0].clientX; y0=e.touches[0].clientY; dx=0; arr=false; },{passive:true});
  lb.addEventListener("touchmove",e=>{ if(x0===null) return; if(e.touches.length!==1){ x0=null; lbImg.style.transform=""; return; }
    dx=e.touches[0].clientX-x0; const dy=e.touches[0].clientY-y0;
    if(!arr&&Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)) arr=true;
    if(arr){ lbImg.style.transition="none"; lbImg.style.transform=lbX(dx); } },{passive:true});
  lb.addEventListener("touchend",()=>{ if(x0===null) return; x0=null; if(!arr) return; lbSw=Date.now();
    if(Math.abs(dx)>45){ const d=dx<0?1:-1; lbImg.style.transition="opacity .14s ease,transform .14s ease"; lbImg.style.opacity="0"; lbImg.style.transform=lbX(-d*60); passo(d); }
    else { lbImg.style.transition="transform .2s ease"; lbImg.style.transform=""; } },{passive:true});
  lb.addEventListener("touchcancel",()=>{ x0=null; lbImg.style.transform=""; },{passive:true}); }
const strip=$("#uStrip");
if(strip&&fotos.length){
  const pick=(strip.dataset.pick||"0,1,2,3,4,5,6,7").split(",").map(Number).filter(i=>i<fotos.length);
  /* planta ou desenho (window.rmDesenho, em js/dados.js): inteiro, sobre papel claro, sem corte (classe pl, css/unidade.css) */
  const des=window.rmDesenho||(()=>false);
  strip.innerHTML=pick.map(i=>`<button type="button" data-f="${i}"${des(fotos[i][0])?' class="pl"':""} aria-label="${fotos[i][1]}"><img src="${fotos[i][0]}" alt="${fotos[i][1]}" loading="lazy" decoding="async" width="1600" height="1067"></button>`).join("");
  strip.onclick=e=>{ const b=e.target.closest("[data-f]"); if(b) show(todas,extras.length+ +b.dataset.f); };
  /* no celular vira faixa de arrastar para o lado, com fotos maiores (css/unidade.css; contador em js/rodape.js) */
  strip.classList.add("faixa");
}
document.querySelectorAll("[data-todas]").forEach(b=>b.onclick=()=>show(todas,0));
/* Foto da abertura e dos ambientes: abre a galeria inteira da unidade (lista "todas", no começo do arquivo),
   começando nela. A planta continua abrindo sozinha. */
const abreFoto=img=>{
  if(img.closest(".u-pl")||todas.length<2) return show([[img.currentSrc||img.src,capDe(img)]],0);
  const i=todas.findIndex(f=>so(f[0])===so(img.getAttribute("src")));
  if(i>=0) show(todas,i); else show([[img.getAttribute("src"),capDe(img)]].concat(todas),0);
};
document.querySelectorAll(".u-foto img,.u-amb .amb img,.u-pl img").forEach(img=>{
  img.tabIndex=0; img.setAttribute("role","button");
  img.onclick=()=>abreFoto(img);
  img.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); abreFoto(img); } };
});
/* Planta (Araucária): no celular fica maior e arrasta para o lado dentro do papel claro (css/unidade.css, .u-pl-in).
   Abre centralizada. A legenda fica parada embaixo. O arquivo é o mesmo, sem recorte nem perda. */
document.querySelectorAll(".u-pl").forEach(fig=>{
  const img=fig.querySelector("img"); if(!img) return;
  const w=document.createElement("div"); w.className="u-pl-in"; fig.insertBefore(w,img); w.appendChild(img);
  let mexeu=false; ["touchstart","pointerdown","keydown","wheel"].forEach(t=>w.addEventListener(t,()=>{ mexeu=true; },{passive:true}));
  const centro=()=>{ if(!mexeu&&w.scrollWidth>w.clientWidth) w.scrollLeft=(w.scrollWidth-w.clientWidth)/2; };
  centro(); img.addEventListener("load",centro,{once:true}); addEventListener("load",centro,{once:true});
});
/* Legenda da foto de abertura ganha o total de fotos, em texto (" · 64 fotos") */
const uCap=$(".u-foto figcaption");
if(uCap&&todas.length>1&&!uCap.querySelector(".u-nf")) uCap.insertAdjacentHTML("beforeend",`<span class="u-nf"> · ${todas.length} ${["fotos","fotos","photos"][K]}</span>`);

/* Por dentro: o mesmo apartamento aberto da maquete (js/maquete-dentro.js), já na página. <section id="uDentro" data-dentro="306">.
   Os arquivos só são buscados quando a pessoa chega perto. Sem conexão, a página tenta de novo sozinha. */
{ const cx=$("#uDentro");
  if(cx){
    const P=cx.querySelector(".u-dt-p"), F=cx.querySelector(".u-dt-f"), av=cx.querySelector(".u-dt-av"); let vai=false;
    const vem=(tag,at)=>new Promise((ok,er)=>{ const e=document.createElement(tag); Object.assign(e,at); e.onload=ok; e.onerror=()=>{ e.remove(); er(); }; document.head.append(e); });
    const abre=async()=>{ if(vai) return; vai=true;
      try{ await Promise.all([vem("link",{rel:"stylesheet",href:"css/maquete-dentro.css?v=2"}),vem("script",{src:"js/maquete-dentro-dados.js?v=4"}),vem("script",{src:"js/maquete-dentro.js?v=3"})]);
        const D=window["DENTRO_"+cx.dataset.dentro];
        /* fora da lista DENTRO_LIGADAS (js/maquete-dentro-dados.js): a seção e o link do menu somem, sem deixar vazio */
        if(!D||!(window.DENTRO_LIGADAS||[]).includes(cx.dataset.dentro)){ cx.hidden=true; document.querySelectorAll('a[href="#uDentro"]').forEach(a=>{ a.style.display="none"; }); return; }
        av.hidden=true; window.MaqueteDentro.abre(P,Object.assign({},D,cx.dataset.dentro==="302"?{comodos:D.comodos.map(c=>Object.assign({},c,{medida:undefined}))}:{},{ficha:F,base:"img/araucaria/dentro/",idioma:L,fixo:true,aviso:null}));
      }catch(e){ vai=false; av.hidden=false; av.textContent=["Sem conexão, tentando de novo","Sin conexión, probando otra vez","No connection, trying again"][K]; setTimeout(abre,4000); } };
    if("IntersectionObserver" in window){ const io=new IntersectionObserver(es=>{ if(es.some(x=>x.isIntersecting)){ io.disconnect(); abre(); } },{rootMargin:"700px 0px"}); io.observe(cx); } else abre();
  }
}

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
      return `<a class="u-card" href="${pagina(x.un)||espelho}">${c?`<figure><img src="${c}" alt="" loading="lazy" decoding="async" width="1600" height="1067"></figure>`:""}<small>${tipoT(x.tipo)}</small><b>${W.un[K]} ${x.un}</b><span>${fmt(x.priv)} ${W.priv[K]}${x.suites?" · "+x.suites+" "+(x.suites==1?W.su1:W.su)[K]:""}${x.vagas?" · "+x.vagas+" "+(x.vagas==1?W.va1:W.va)[K]:""}</span></a>`; }).join("");
  } else {
    /* muitas unidades: agrupa por tipologia, com o número de cada uma */
    const grupos=[]; out.forEach(x=>{ let g=grupos.find(g=>g.t===x.tipo); if(!g) grupos.push(g={t:x.tipo,us:[]}); g.us.push(x); });
    box.classList.add("u-grupos");
    box.innerHTML=grupos.map(g=>{ const c=capa(g.us[0]), a=g.us.map(x=>x.priv), mn=Math.min(...a), mx=Math.max(...a);
      return `<div class="u-card">${c?`<figure><img src="${c}" alt="" loading="lazy" decoding="async"></figure>`:""}<small>${tipoT(g.t)}</small><span>${mn===mx?fmt(mn):fmt(mn)+W.a[K]+fmt(mx)} ${W.priv[K]}</span><p class="u-nums">${g.us.map(x=>`<a href="${pagina(x.un)||espelho}">${x.un}</a>`).join("")}</p></div>`; }).join("");
  }
  if(out.length){
    /* no celular os cartões viram faixa de arrastar para o lado (css/unidade.css; contador em js/rodape.js) */
    box.classList.add("faixa");
    /* Unidade anterior e próxima (só no celular, css/unidade.css): entre as unidades à venda que têm página própria,
       na ordem do espelho, dando a volta no fim. Links de 44 px, sem valores. */
    const comPg=U.filter(x=>pagina(x.un)&&(x.un===un||x.status!=="vendido")), i=comPg.findIndex(x=>x.un===un);
    if(i>=0&&comPg.length>1){
      const ant=comPg[(i-1+comPg.length)%comPg.length], prox=comPg[(i+1)%comPg.length];
      const PN=[["Anterior","Próxima","Unidade anterior e próxima"],["Anterior","Siguiente","Unidad anterior y siguiente"],["Previous","Next","Previous and next unit"]][K];
      const lk=(x,rel,t)=>`<a href="${pagina(x.un)}" rel="${rel}"><small>${rel==="prev"?`<i aria-hidden="true">‹</i> `:""}${t}${rel==="next"?` <i aria-hidden="true">›</i>`:""}</small><b>${W.un[K]} ${x.un}</b></a>`;
      box.insertAdjacentHTML("afterend",`<nav class="u-pn" aria-label="${PN[2]}">${comPg.length>2?lk(ant,"prev",PN[0]):""}${lk(prox,"next",PN[1])}</nav>`);
    }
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
  $("#stepA").classList.remove("hidden"); $("#stepB").classList.add("hidden"); abreWa();
});
/* janela do WhatsApp: o Voltar do celular também fecha */
let waSair=null;
function abreWa(){ modal.classList.add("open"); if(!waSair) waSair=window.rmVoltar(fechaWa); }
function fechaWa(){ modal.classList.remove("open"); if(waSair){ const s=waSair; waSair=null; s(); } }
modal.addEventListener("click",e=>{ if(e.target===modal||e.target.closest("[data-close]")) fechaWa(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&!lb.classList.contains("open")) fechaWa(); });
$('[data-ans="no"]').onclick=()=>{ fechaWa(); waOpen(C.comercial,msg(subj)); };
$('[data-ans="yes"]').onclick=()=>{ $("#stepA").classList.add("hidden"); $("#stepB").classList.remove("hidden"); $("#brokerName").focus(); };
$("#sendB").onclick=()=>{ const n=$("#brokerName").value.trim(); fechaWa(); waOpen(C.comercial,msg(subj)+W.cor[K](n)); };

/* Entrada suave ao rolar */
window.rmRevelar(document.querySelectorAll(".rv"));
})();
