/* Página de empreendimento: espelho clicável, lista, galeria, mapa e WhatsApp */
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
const store=(()=>{const L=k=>{try{return localStorage.getItem(k)}catch(e){return null}},S=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},CK=/^rm-corretor(-x)?$/,SS={get:k=>(window.RM_COR||{})[k]||null,set:()=>{},del:()=>{}};/* Corretor só pelo endereço da página, sem guardar nada (regra em js/dados.js) */try{["rm-corretor","rm-corretor-x","rm-corretor-t","rm-corretor-x-t"].forEach(k=>localStorage.removeItem(k))}catch(e){}if((new URLSearchParams(location.search).get("c")||"").toLowerCase()==="comercial"){SS.del("rm-corretor");SS.del("rm-corretor-x");}return{get:k=>CK.test(k)?SS.get(k):L(k),set:(k,v)=>CK.test(k)?SS.set(k,v):S(k,v)};})();
const id = document.body.dataset.emp;
const E = window.EMPREENDIMENTOS[id];
const $ = s=>document.querySelector(s);
const fmt = n=>n.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
let lbSet=[], lbI=0;
const ST = {disponivel:"Disponível",decorado:"Decorado · à venda",vendido:"Vendido",reservado:"Reservado"};
/* Nome do tipo como o comprador entende: "Tipo" (jargão de obra) aparece como "Apartamento", sem mudar o dados.js.
   No quadradinho do espelho cabe só a abreviação. Cada nome vai num <span> próprio, para o i18n-emp.js traduzir. */
/* "2 suítes" (Araucária) fica inteiro no quadradinho, e não só "2". O andar "Tipo" do Mariscal aparece como "Apartamentos". */
const ROT = {Tipo:"Apartamento",Flat:"1 dormitório"}, ROTc = {Tipo:"Apto.",Flat:"1 dorm.","2 suítes":"2 suítes"}, ROTa = {Tipo:"Apartamentos"};
const rot = t=>ROT[t]||t;

/* topo */
$("#eHeroBg").style.backgroundImage = `url(${E.hero})`;
$("#eAddr").textContent = E.endereco;
$("#eStatus").textContent = E.status;
if (E.numeros) {
  const band = document.createElement("section");
  band.className = "nums";
  band.innerHTML = `<div class="wrap">${E.numeros.map(([n,u,t])=>`<div class="num rv"><b data-n="${n}">${n}</b>${u?`<i>${u}</i>`:""}<span>${t}</span></div>`).join("")}</div>`;
  document.querySelector("#facts").before(band);
  // contagem suave quando entra na tela
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, fim = +el.dataset.n, ini = fim > 1900 ? fim - 12 : 0, t0 = performance.now();
    const passo = t => { const k = Math.min(1, (t - t0) / 1400), v = Math.round(ini + (fim - ini) * (1 - Math.pow(1 - k, 3))); el.textContent = v; if (k < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo); }), { threshold: .6 });
  band.querySelectorAll("b[data-n]").forEach(b => io.observe(b));
}
$("#facts").innerHTML =E.fatos.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join("");
$("#difs").innerHTML = (E.diferenciais||[]).map(d=>`<li>${d}</li>`).join("");

/* espelho */
const U = E.unidades;
document.querySelectorAll(".un-links a[data-un]").forEach(a=>{const x=U.find(u=>String(u.un)===a.dataset.un); if(x&&x.status==="vendido") a.hidden=true;});
const livres = U.filter(u=>u.status!=="vendido").length;
$("#counter").innerHTML = `<b>${livres}</b> de ${U.length} unidades disponíveis`;
const tipos = [...new Set(U.map(u=>u.tipo))];
/* No Reserva Mariscal, com 14 unidades, bastam "Todas" e "Só disponíveis"; os filtros por tipo ficam só no Araucária */
$("#filters").innerHTML = `<button class="on" data-f="*" aria-pressed="true">Todas</button><button data-f="livre" aria-pressed="false">Só disponíveis</button>` + (id==="mariscal"?[]:tipos).map(t=>`<button data-f="${t}" aria-pressed="false">${rot(t)}</button>`).join("");
const andares = Object.keys(E.andares).map(Number).sort((a,b)=>b-a);
$("#building").innerHTML = andares.map(a=>`<div class="floor"><div class="floor-label">${ROTa[E.andares[a]]||E.andares[a]}</div><div class="units">${
  U.filter(u=>u.andar===a).map(u=>`<button class="unit ${u.status}" data-un="${u.un}" aria-label="Unidade ${u.un}, ${ST[u.status]}">${u.un}<small>${ROTc[u.tipo]||u.tipo.split(" ")[0]}</small></button>`).join("")
}</div></div>`).join("");
$("#list tbody").innerHTML = U.map(u=>`<tr class="${u.status}" data-un="${u.un}"><td><b>${u.un}</b></td><td>${rot(u.tipo)}</td><td class="hide-m">${u.suites?u.suites+(u.suites>1?" suítes":" suíte"):u.dorms?u.dorms+(u.dorms>1?" dormitórios":" dormitório"):""}</td><td>${fmt(u.priv)} m²</td><td class="hide-m">${u.vagas??""}</td><td><span class="st ${u.status}">${ST[u.status]}</span></td></tr>`).join("");

let filtro="*";
function applyFilter(){
  document.querySelectorAll("[data-un]").forEach(el=>{
    const u=U.find(x=>x.un===el.dataset.un);
    const ok = filtro==="*" || (filtro==="livre" ? u.status!=="vendido" : u.tipo===filtro);
    el.classList.toggle("dim", !ok && el.classList.contains("unit"));
    if(el.tagName==="TR") el.style.display = ok?"":"none";
  });
}
$("#filters").onclick=e=>{ const b=e.target.closest("button"); if(!b) return; filtro=b.dataset.f; document.querySelectorAll("#filters button").forEach(x=>{ x.classList.toggle("on",x===b); x.setAttribute("aria-pressed",x===b); }); applyFilter(); };
document.querySelectorAll(".view-toggle button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".view-toggle button").forEach(x=>{ x.classList.toggle("on",x===b); x.setAttribute("aria-pressed",x===b); });
  mostraVista(b.dataset.v);
});
/* Vistas do espelho: maquete 3D (só no Araucária), espelho e lista. A maquete tem filtros e painel próprios e ocupa a largura toda.
   js/maquete.js e css/maquete.css só carregam quando a pessoa chega perto da seção. Se falharem, volta para o espelho. */
function mostraVista(v){
  const m=$("#viewMaquete"), maq=!!m&&v==="maquete";
  if(m){ m.hidden=!maq; $("#filters").hidden=maq; document.querySelector(".esp-grid").hidden=maq; if(maq){ fechaPainel(); carregaMaquete(); } else document.querySelectorAll("#filters,#building").forEach(x=>x.classList.add("in")); }
  if(maq) return;
  $("#viewMapa").hidden = v!=="mapa"; $("#viewLista").hidden = v!=="lista";
}
let maqPedida=false;
function carregaMaquete(){
  if(maqPedida) return; maqPedida=true;
  const falha=()=>{ maqPedida=false; const b=document.querySelector('.view-toggle [data-v="mapa"]'); if(!$("#viewMaquete").hidden&&b) b.click(); };
  const f=new Image(); f.fetchPriority="high"; f.src="img/araucaria/volta/m/v"+($("#viewMaquete").clientWidth<560?308:326)+".webp";   // a primeira imagem do prédio vem junto com o código, para ele já abrir detalhado
  const css=document.createElement("link"); css.rel="stylesheet"; css.href="css/maquete.css?v=11"; css.onerror=falha;
  css.onload=()=>{ const s=document.createElement("script"); s.src="js/maquete.js?v=20"; s.onerror=falha; s.onload=()=>{ if(!$("#viewMaquete").classList.contains("mq")) falha(); }; document.body.appendChild(s); };
  document.head.appendChild(css);
}
if($("#viewMaquete")){
  /* link de um apartamento (?apto=308): leva direto à maquete, que abre com ele fora do prédio */
  const apto=new URLSearchParams(location.search).get("apto");
  if(apto&&U.some(u=>u.un===apto)){
    let mexeu=false; ["wheel","touchstart","keydown","pointerdown"].forEach(t=>addEventListener(t,()=>{ mexeu=true; },{once:true,passive:true}));
    const vai=()=>{ if(!mexeu) $("#viewMaquete").scrollIntoView({behavior:"instant",block:"start"}); };
    vai(); addEventListener("load",()=>{ vai(); setTimeout(vai,350); });
  }
  if("IntersectionObserver" in window){ const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ io.disconnect(); if(!$("#viewMaquete").hidden) carregaMaquete(); } },{rootMargin:"900px 0px"}); io.observe($("#espelho")); } else carregaMaquete();
}

const panel=$("#panel");
/* Unidade com página própria: o painel conta e abre as mesmas fotos da página (js/unidade.js), isto é, a foto da
   abertura (se não estiver em js/dados.js), a lista da unidade e, no fim, as fotos dos ambientes que não estão nela.
   As fotos extras vêm de js/fotos-unidades.js, gerado por ferramentas/gerar-unidades.ps1. ini = posição da 1ª foto de dados.js. */
const soArq=s=>String(s||"").split(/[?#]/)[0].replace(/^(\.?\/)+/,"");
function fotosDaPagina(un,fotos){
  const X=((window.RM_FOTOS_PG||{})[id]||{})[un];
  if(!X||!fotos.length||!(E.paginas||{})[un]) return {lista:fotos,ini:0};
  const tem=(l,s)=>l.some(f=>soArq(f[0])===soArq(s));
  const antes=X.abre&&!tem(fotos,X.abre[0])?[X.abre]:[], depois=[];
  (X.amb||[]).forEach(f=>{ if(!tem(fotos,f[0])&&!tem(antes,f[0])&&!tem(depois,f[0])) depois.push(f); });
  return {lista:antes.concat(fotos,depois),ini:antes.length};
}
function select(un){
  const u=U.find(x=>x.un===un);
  document.querySelectorAll(".unit").forEach(x=>x.classList.toggle("sel",x.dataset.un===un));
  const livre = u.status!=="vendido";
  // fotos da unidade (E.fotos["302"]) ou da tipologia (E.fotosTipo["Flat"]); cada item é [arquivo, legenda]
  const fotos = livre ? ((E.fotos||{})[u.un] || (E.fotosTipo||{})[u.tipo] || []) : [];
  const G = fotosDaPagina(u.un, fotos);
  lbSet = G.lista;
  /* planta ou desenho (window.rmDesenho, em js/dados.js): inteiro, sobre papel claro, sem corte (classe pl, css/empreendimento.css) */
  const pl = s => window.rmDesenho && window.rmDesenho(s) ? " pl" : "";
  /* Reserva Mariscal: a foto grande é a da abertura da página da unidade (terraço, sacada, living), e não a da porta */
  const AB = id==="mariscal" && (((window.RM_FOTOS_PG||{})[id]||{})[u.un]||{}).abre, iA = AB ? G.lista.findIndex(f=>soArq(f[0])===soArq(AB[0])) : -1;
  const im = iA<0 ? G.ini : iA, MAIN = iA<0 ? fotos[0] : G.lista[iA];
  const MIN = fotos.map((f,i)=>[f,G.ini+i]).filter((x,i)=>i>0 && x[1]!==im).slice(0,4);
  const galHTML = fotos.length ? `<div class="u-gal"><button class="u-main${pl(MAIN[0])}" data-f="${im}" style="background-image:url(${MAIN[0]})" aria-label="Ver fotos"><span>${G.lista.length} fotos</span></button>
    <div class="u-thumbs">${MIN.map(([f,i])=>`<button${pl(f[0])?' class="pl"':""} data-f="${i}" style="background-image:url(${f[0]})" aria-label="${f[1]}"></button>`).join("")}</div></div>` : "";
  panel.innerHTML = `<button class="x pclose" aria-label="Fechar">×</button>${galHTML}
    <small style="letter-spacing:.2em;text-transform:uppercase;color:var(--muted);font-size:.66rem">${E.nome} · <span>${rot(u.tipo)}</span></small>
    <h3>Unidade ${u.un}</h3><span class="st ${u.status}">${ST[u.status]}</span>
    ${livre&&(E.paginas||{})[u.un]?`<a class="btn btn-line p-pg" href="${E.paginas[u.un].replace(/\.html$/,{es:"-es.html",en:"-en.html"}[(document.documentElement.getAttribute("data-lang-force")||"")]||".html")}">Ver a página completa da unidade</a>`:""}
    <dl><div><dt>Privativa</dt><dd>${fmt(u.priv)} m²</dd></div><div><dt>Total</dt><dd>${fmt(u.total)} m²</dd></div>
    ${!u.suites&&u.dorms?`<div><dt>Dormitórios</dt><dd>${u.dorms}</dd></div>`:u.suites?`<div><dt>Suítes</dt><dd>${u.suites}</dd></div>`:""}${u.vagas!=null?`<div><dt>Vagas</dt><dd>${u.vagas}</dd></div>`:""}${u.box?`<div><dt>Box</dt><dd>${u.box}</dd></div>`:""}</dl>
    ${livre ? `<button class="btn btn-copper" data-wa="unidade ${u.un} do ${E.nome}">Receber valor e condições</button>
               <button class="btn btn-line" data-wa="visita à unidade ${u.un} do ${E.nome}">Agendar visita</button>
               <p class="note">Valores e condições são enviados pelo WhatsApp, pelo comercial ou pelo seu corretor.</p>`
            : `<p class="note">Esta unidade já foi vendida. Veja as disponíveis no espelho ou fale com a gente.</p>
               <button class="btn btn-line" data-wa="unidades disponíveis do ${E.nome}">Ver disponíveis no WhatsApp</button>`}`;
  panel.scrollTop=0; abrePainel();
}
/* No celular o painel é uma folha por cima da página: o Voltar do aparelho fecha a folha (window.rmVoltar) */
let sairPainel=null;
function abrePainel(){ panel.classList.add("open"); if(matchMedia("(max-width:900px)").matches&&!sairPainel) sairPainel=window.rmVoltar(fechaPainel); }
function fechaPainel(){ panel.classList.remove("open"); if(sairPainel){ const s=sairPainel; sairPainel=null; s(); } }
document.addEventListener("click",e=>{
  const t=e.target.closest(".unit,#list tr[data-un]"); if(t){ select(t.dataset.un); return; }
  if(e.target.closest(".pclose")) fechaPainel();
});
const first = U.find(u=>u.status==="decorado") || U.find(u=>u.status==="disponivel");
if(first && innerWidth>900) select(first.un);

/* galeria + lightbox */
/* planta ou desenho (window.rmDesenho, em js/dados.js) aparece inteiro, sem corte (classe pl, css/empreendimento.css) */
$("#galTrack").innerHTML = E.galeria.map(([src,lb,cap])=>`<figure tabindex="0" role="button"${window.rmDesenho&&window.rmDesenho(src)?' class="pl"':""}><span class="gal-ph"><img src="${src}" alt="${cap||lb}" loading="lazy"></span><figcaption>${cap?`<small>${lb}</small><b>${cap}</b>`:lb}</figcaption></figure>`).join("");
const lb=$("#lb"), lbImg=lb.querySelector("img");
/* Galeria em tela cheia (fotos do prédio, do ensaio e da unidade no painel).
   Arrastar o dedo para o lado troca a foto, o X de 44 px fecha, o contador mostra "3 / 27".
   Fecha só no X, no fundo, no ESC ou no Voltar do celular; tocar na foto não fecha. O arquivo da foto é o mesmo, sem recorte. */
const LBT={pt:["Fechar","Foto anterior","Próxima foto"],es:["Cerrar","Foto anterior","Foto siguiente"],en:["Close","Previous photo","Next photo"]};
lb.classList.add("lbx"); lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true");
lb.insertAdjacentHTML("beforeend",`<button type="button" class="lb-x"><b aria-hidden="true">×</b></button><p class="lb-n" aria-live="polite"></p><button type="button" class="lb-nav prev">‹</button><button type="button" class="lb-nav next">›</button><p class="lb-cap"></p>`);
let lbSair=null, lbVolta=null, lbSw=0, lbTk=0, lbDir=0;
/* legenda e texto alternativo no idioma da página (window.rmTr, de js/i18n-emp.js; as legendas de js/dados.js são em português) */
const lbTxt=it=>{ const s=it[2]||it[1]||"", g={es:0,en:1}[window.RM_LANG], x=(window.RM_FOTOS_PG_TR||{})[s];
  if(x&&g!=null) return x[g]; return window.rmTr?window.rmTr(s):s; };
/* foto virada ("#espelho" no fim do endereço, js/dados.js): o lado do arrasto também vira */
const lbX=(n,u)=>`translateX(${/#espelho$/.test(u||lbImg.src)?-n:n}px)`;
function lbShow(set,i){
  const aberto=lb.classList.contains("open"), tk=++lbTk;
  lbSet=set; lbI=(i+set.length)%set.length; const it=set[lbI], url=it[0];
  const t=LBT[(document.documentElement.lang||"pt").slice(0,2)]||LBT.pt;
  lb.querySelector(".lb-x").setAttribute("aria-label",t[0]); lb.querySelector(".prev").setAttribute("aria-label",t[1]); lb.querySelector(".next").setAttribute("aria-label",t[2]);
  lb.querySelector(".lb-cap").textContent=lbTxt(it); lb.querySelector(".lb-n").textContent=set.length>1?(lbI+1)+" / "+set.length:"";
  lb.classList.toggle("multi",set.length>1);
  const pinta=()=>{ if(tk!==lbTk) return; lbImg.style.transition="none"; lbImg.style.opacity="0"; lbImg.style.transform=lbDir?lbX(lbDir*24,url):""; lbImg.src=url; lbImg.alt=lbTxt(it); void lbImg.offsetWidth; lbImg.style.transition="opacity .16s ease,transform .22s cubic-bezier(.2,.7,.2,1)"; lbImg.style.opacity="1"; lbImg.style.transform=""; lbDir=0; };
  if(aberto){ const pre=new Image(); pre.src=url; (pre.decode?pre.decode():Promise.resolve()).then(pinta,pinta); }
  else { lbDir=0; lbImg.style.transition="none"; lbImg.style.opacity="1"; lbImg.style.transform=""; lbImg.src=url; lbImg.alt=lbTxt(it);
    lbVolta=document.activeElement; lb.classList.add("open"); document.documentElement.style.overflow="hidden";
    lbSair=window.rmVoltar(lbFecha); lb.querySelector(".lb-x").focus({preventScroll:true}); }
  /* a anterior e a próxima já vêm carregando, para a troca ser imediata */
  if(set.length>1) [lbI-1,lbI+1].forEach(j=>{ const p=new Image(); p.src=set[(j+set.length)%set.length][0]; });
}
function lbPasso(d){ lbDir=d; lbShow(lbSet,lbI+d); }
function lbFecha(){ if(!lb.classList.contains("open")) return; lb.classList.remove("open"); document.documentElement.style.overflow=""; lbTk++;
  if(lbSair){ const s=lbSair; lbSair=null; s(); } if(lbVolta&&lbVolta.focus) lbVolta.focus({preventScroll:true}); }
const galAbre=f=>lbShow(E.galeria,[...f.parentNode.children].indexOf(f));
$("#galTrack").onclick=e=>{ const f=e.target.closest("figure"); if(f) galAbre(f); };
$("#galTrack").onkeydown=e=>{ const f=e.target.closest("figure"); if(f&&(e.key==="Enter"||e.key===" ")){ e.preventDefault(); galAbre(f); } };
panel.addEventListener("click",e=>{ const b=e.target.closest("[data-f]"); if(b) lbShow(lbSet,+b.dataset.f); });
lb.addEventListener("click",e=>{ if(Date.now()-lbSw<450) return;
  if(e.target.closest(".prev")) return lbPasso(-1); if(e.target.closest(".next")) return lbPasso(1);
  if(e.target.closest(".lb-x")||e.target===lb) lbFecha(); });
document.addEventListener("keydown",e=>{ if(!lb.classList.contains("open")||lbSet.length<2) return; if(e.key==="ArrowLeft") lbPasso(-1); if(e.key==="ArrowRight") lbPasso(1); });
/* Arrastar: a foto acompanha o dedo; passou de 45 px, troca. Dois dedos (zoom do aparelho) não trocam. */
{ let x0=null, y0=0, dx=0, arr=false;
  lb.addEventListener("touchstart",e=>{ if(e.touches.length!==1||lbSet.length<2){ x0=null; return; } x0=e.touches[0].clientX; y0=e.touches[0].clientY; dx=0; arr=false; },{passive:true});
  lb.addEventListener("touchmove",e=>{ if(x0===null) return; if(e.touches.length!==1){ x0=null; lbImg.style.transform=""; return; }
    dx=e.touches[0].clientX-x0; const dy=e.touches[0].clientY-y0;
    if(!arr&&Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)) arr=true;
    if(arr){ lbImg.style.transition="none"; lbImg.style.transform=lbX(dx); } },{passive:true});
  lb.addEventListener("touchend",()=>{ if(x0===null) return; x0=null; if(!arr) return; lbSw=Date.now();
    if(Math.abs(dx)>45){ const d=dx<0?1:-1; lbImg.style.transition="opacity .14s ease,transform .14s ease"; lbImg.style.opacity="0"; lbImg.style.transform=lbX(-d*60); lbPasso(d); }
    else { lbImg.style.transition="transform .2s ease"; lbImg.style.transform=""; } },{passive:true});
  lb.addEventListener("touchcancel",()=>{ x0=null; lbImg.style.transform=""; },{passive:true}); }
/* data-q no iframe leva o pino ao ponto exato do prédio (o endereço sozinho cai no lugar errado no Google) */
$("#mapFrame").src = "https://maps.google.com/maps?q="+encodeURIComponent($("#mapFrame").dataset.q||E.mapa)+"&z=17&output=embed";
document.querySelectorAll(".loc-foto img").forEach(i=>{ const abre=()=>lbShow([[i.currentSrc||i.src,"",i.closest("figure").querySelector("figcaption").textContent]],0);
  i.tabIndex=0; i.setAttribute("role","button"); i.onclick=abre; i.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); abre(); } }; });
/* fotos emolduradas do ensaio abrem grandes, com a legenda e navegação entre elas */
const ambs=[...document.querySelectorAll(".amb-ph")];
if(ambs.length){
  const ambSet=()=>ambs.map(p=>{ const i=p.querySelector("img"), b=p.closest("figure").querySelector("figcaption b"); return [i.currentSrc||i.src,"",b?b.textContent:i.alt]; });
  ambs.forEach((p,n)=>{ p.onclick=()=>lbShow(ambSet(),n); p.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); lbShow(ambSet(),n); } }; });
}

/* WhatsApp (mesma regra da página inicial) */
const C = window.CONTATO;
const cKey=(new URLSearchParams(location.search).get("c")||store.get("rm-corretor")||"").toLowerCase();
const corretor=C.corretores[cKey]||(()=>{ const p=new URLSearchParams(location.search), n=p.get("n"), f=(p.get("f")||"").replace(/\D/g,""); if(n&&f.length>=12&&f.length<=13){ const b={nome:n.slice(0,40),fone:f}; store.set("rm-corretor-x",JSON.stringify(b)); return b; } try{ return JSON.parse(store.get("rm-corretor-x")||"null"); }catch(e){ return null; } })();
const modal=$("#waModal"); let subj="";
const waOpen=(f,t)=>window.open("https://wa.me/"+f+"?text="+encodeURIComponent(t),"_blank","noopener");
const L=()=>window.RM_LANG||"pt";
const msg=s=>{
  if(L()==="es") s=s.replace(/^visita ao apartamento (\d+) decorado do /,"una visita al departamento $1 decorado del ").replace(/^visita ao /,"una visita al ").replace(/^visita à unidade (\w+) do /,"una visita a la unidad $1 del ").replace(/^unidades disponíveis do /,"las unidades disponibles del ").replace(/^unidade (\w+) do /,"la unidad $1 del ");
  if(L()==="es") return `¡Hola! Vi el sitio de Reserva Mariscal y quiero más información${s?" sobre "+s:""}.`;
  if(L()==="en") return `Hello! I saw the Reserva Mariscal website and would like more information${s?" about "+s.replace(/^unidades disponíveis do /,"the available units at ").replace(/^visita à unidade (\w+) do /,"a visit to unit $1 at ").replace(/^unidade (\w+) do /,"unit $1 at ").replace(/^visita ao apartamento 302 decorado do /,"a visit to show apartment 302 at ").replace(/^visita ao /,"a visit to "):""}.`;
  return `Olá! Vi o site da Reserva Mariscal e quero mais informações${s?" sobre a "+s:""}.`.replace("sobre a unidades","sobre as unidades").replace("sobre a visita","sobre uma visita").replace("sobre a Reserva","sobre o Reserva").replace("sobre a vídeo","sobre o vídeo");
};
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-wa]"); if(!t) return; e.preventDefault();
  subj=t.dataset.wa||E.nome;
  if(corretor){ waOpen(corretor.fone,msg(subj)); return; }
  $("#stepA").classList.remove("hidden"); $("#stepB").classList.add("hidden"); abreWa();
});
/* janela do WhatsApp: o Voltar do celular também fecha */
let waSair=null;
function abreWa(){ modal.classList.add("open"); if(!waSair) waSair=window.rmVoltar(fechaWa); }
function fechaWa(){ modal.classList.remove("open"); if(waSair){ const s=waSair; waSair=null; s(); } }
modal.addEventListener("click",e=>{ if(e.target===modal||e.target.closest("[data-close]")) fechaWa(); });
/* ESC fecha só a janela de cima: galeria, depois WhatsApp, depois o painel da unidade */
document.addEventListener("keydown",e=>{ if(e.key!=="Escape") return; if(lb.classList.contains("open")) lbFecha(); else if(modal.classList.contains("open")) fechaWa(); else if(panel.classList.contains("open")) fechaPainel(); });
$('[data-ans="no"]').onclick=()=>{ fechaWa(); waOpen(C.comercial,msg(subj)); };
$('[data-ans="yes"]').onclick=()=>{ $("#stepA").classList.add("hidden"); $("#stepB").classList.remove("hidden"); $("#brokerName").focus(); };
$("#sendB").onclick=()=>{ const n=$("#brokerName").value.trim(); fechaWa(); waOpen(C.comercial,msg(subj)+(n?({es:` Ya me atiende el corredor ${n}.`,en:` I am already working with broker ${n}.`}[L()]||` Já sou atendido pelo corretor ${n}.`):({es:` Ya me atiende un corredor.`,en:` I am already working with a broker.`}[L()]||` Já sou atendido por um corretor.`))); };

/* Faixa de atalhos (nav.subnav no HTML): a palavra do trecho que está no meio da tela ganha o traço de cobre (classe on).
   Fora desses trechos (capa, praia, pausa), nenhuma fica marcada. Se a letra do aparelho for grande e a faixa passar da tela, ela desliza sozinha até a palavra marcada. */
const sub=$("#subnav");
if(sub&&"IntersectionObserver" in window){
  const links=[...sub.querySelectorAll('a[href^="#"]')], vis=new Set();
  const calmo=()=>matchMedia("(prefers-reduced-motion:reduce)").matches||document.documentElement.classList.contains("a11y-calmo");
  /* "Obra" fica dentro do trecho dos vídeos: vale o atalho mais de dentro, o último. O trecho das concretagens (data-tambem) também é obra */
  const ids=a=>[a.getAttribute("href").slice(1)].concat(a.dataset.tambem||[]);
  const marca=()=>{ let on=null; links.forEach(a=>{ if(ids(a).some(i=>vis.has(i))) on=a; });
    /* no respiro entre a evolução e as concretagens, ainda dentro dos vídeos, "Obra" continua marcada */
    if(on){ const S=a=>document.getElementById(a.getAttribute("href").slice(1)), fora=S(on); links.forEach(a=>{ const s=S(a); if(s&&s!==fora&&fora.contains(s)&&s.getBoundingClientRect().top<innerHeight/2) on=a; }); }
    links.forEach(a=>{ const ok=a===on; a.classList.toggle("on",ok); if(ok) a.setAttribute("aria-current","location"); else a.removeAttribute("aria-current"); });
    /* sem palavra marcada (capa, praia, pausa entre trechos), a faixa mostra a próxima do caminho; acima do primeiro trecho, volta ao começo */
    if(!on){ const meio=innerHeight/2; on=links.find(a=>{ const s=document.getElementById(a.getAttribute("href").slice(1)); return s&&s.getBoundingClientRect().top>meio; })||links[links.length-1]; }
    if(on&&sub.scrollWidth>sub.clientWidth){ const x=on.offsetLeft-(sub.clientWidth-on.offsetWidth)/2; sub.scrollTo({left:Math.max(0,x),behavior:calmo()?"auto":"smooth"}); } };
  const so=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting) vis.add(e.target.id); else vis.delete(e.target.id); }); marca(); },{rootMargin:"-45% 0px -50% 0px"});
  links.forEach(a=>ids(a).forEach(i=>{ const s=document.getElementById(i); if(s) so.observe(s); }));
}

/* entrada suave ao rolar (window.rmRevelar, no começo do arquivo) */
window.rmRevelar(document.querySelectorAll(".rv"));
if($("#yr")) $("#yr").textContent=new Date().getFullYear();
})();
/* quem abre a página do decorado pela maquete e toca em Voltar cai de novo na maquete, e não no topo */
(function(){ try{ var g=sessionStorage.getItem("mqVolta"); if(!g) return; var p=g.split("|"); if(p[0]!==location.pathname) return; sessionStorage.removeItem("mqVolta");
  var n=performance.getEntriesByType("navigation")[0]; if(!n||n.type!=="back_forward") return; if("scrollRestoration" in history) history.scrollRestoration="auto";
  var parou=false, para=function(){ parou=true }, vai=function(){ if(!parou) scrollTo({top:+p[1],behavior:"instant"}) }; ["wheel","touchstart","keydown"].forEach(function(e){ addEventListener(e,para,{once:true,passive:true}) });
  vai(); if(document.readyState!=="complete") addEventListener("load",function(){ vai(); setTimeout(vai,400) }); else setTimeout(vai,400); }catch(x){} })();
