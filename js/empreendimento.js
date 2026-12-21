/* Página de empreendimento: espelho clicável, lista, galeria, mapa e WhatsApp */
(function(){
const store=(()=>{const L=k=>{try{return localStorage.getItem(k)}catch(e){return null}},S=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},CK=/^rm-corretor(-x)?$/,SS={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},del:k=>{try{sessionStorage.removeItem(k)}catch(e){}}};/* Corretor do link vale só nesta visita (aba aberta). Nunca fica gravado no aparelho. ?c=comercial limpa na hora. */try{["rm-corretor","rm-corretor-x","rm-corretor-t","rm-corretor-x-t"].forEach(k=>localStorage.removeItem(k))}catch(e){}if((new URLSearchParams(location.search).get("c")||"").toLowerCase()==="comercial"){SS.del("rm-corretor");SS.del("rm-corretor-x");}return{get:k=>CK.test(k)?SS.get(k):L(k),set:(k,v)=>CK.test(k)?SS.set(k,v):S(k,v)};})();
const id = document.body.dataset.emp;
const E = window.EMPREENDIMENTOS[id];
const $ = s=>document.querySelector(s);
const fmt = n=>n.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
let lbSet=[], lbI=0;
const ST = {disponivel:"Disponível",decorado:"Decorado · à venda",vendido:"Vendido",reservado:"Reservado"};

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
const livres = U.filter(u=>u.status!=="vendido").length;
$("#counter").innerHTML = `<b>${livres}</b> de ${U.length} unidades disponíveis`;
const tipos = [...new Set(U.map(u=>u.tipo))];
$("#filters").innerHTML = `<button class="on" data-f="*">Todas</button><button data-f="livre">Só disponíveis</button>` + tipos.map(t=>`<button data-f="${t}">${t}</button>`).join("");
const andares = Object.keys(E.andares).map(Number).sort((a,b)=>b-a);
$("#building").innerHTML = andares.map(a=>`<div class="floor"><div class="floor-label">${E.andares[a]}</div><div class="units">${
  U.filter(u=>u.andar===a).map(u=>`<button class="unit ${u.status}" data-un="${u.un}" aria-label="Unidade ${u.un}, ${ST[u.status]}">${u.un}<small>${u.tipo.split(" ")[0]}</small></button>`).join("")
}</div></div>`).join("");
$("#list tbody").innerHTML = U.map(u=>`<tr class="${u.status}" data-un="${u.un}"><td><b>${u.un}</b></td><td>${u.tipo}</td><td class="hide-m">${u.suites?u.suites+(u.suites>1?" suítes":" suíte"):u.dorms?u.dorms+(u.dorms>1?" dormitórios":" dormitório"):""}</td><td>${fmt(u.priv)} m²</td><td class="hide-m">${u.vagas??""}</td><td><span class="st ${u.status}">${ST[u.status]}</span></td></tr>`).join("");

let filtro="*";
function applyFilter(){
  document.querySelectorAll("[data-un]").forEach(el=>{
    const u=U.find(x=>x.un===el.dataset.un);
    const ok = filtro==="*" || (filtro==="livre" ? u.status!=="vendido" : u.tipo===filtro);
    el.classList.toggle("dim", !ok && el.classList.contains("unit"));
    if(el.tagName==="TR") el.style.display = ok?"":"none";
  });
}
$("#filters").onclick=e=>{ const b=e.target.closest("button"); if(!b) return; filtro=b.dataset.f; document.querySelectorAll("#filters button").forEach(x=>x.classList.toggle("on",x===b)); applyFilter(); };
document.querySelectorAll(".view-toggle button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".view-toggle button").forEach(x=>x.classList.toggle("on",x===b));
  $("#viewMapa").hidden = b.dataset.v!=="mapa"; $("#viewLista").hidden = b.dataset.v!=="lista";
});

const panel=$("#panel");
function select(un){
  const u=U.find(x=>x.un===un);
  document.querySelectorAll(".unit").forEach(x=>x.classList.toggle("sel",x.dataset.un===un));
  const livre = u.status!=="vendido";
  // fotos da unidade (E.fotos["302"]) ou da tipologia (E.fotosTipo["Flat"]); cada item é [arquivo, legenda]
  const fotos = livre ? ((E.fotos||{})[u.un] || (E.fotosTipo||{})[u.tipo] || []) : [];
  lbSet = fotos;
  const galHTML = fotos.length ? `<div class="u-gal"><button class="u-main" data-f="0" style="background-image:url(${fotos[0][0]})" aria-label="Ver fotos"><span>${fotos.length} fotos</span></button>
    <div class="u-thumbs">${fotos.slice(1,5).map((f,i)=>`<button data-f="${i+1}" style="background-image:url(${f[0]})" aria-label="${f[1]}"></button>`).join("")}</div></div>` : "";
  panel.innerHTML = `<button class="x pclose" aria-label="Fechar">×</button>${galHTML}
    <small style="letter-spacing:.2em;text-transform:uppercase;color:var(--muted);font-size:.66rem">${E.nome} · ${u.tipo}</small>
    <h3>Unidade ${u.un}</h3><span class="st ${u.status}">${ST[u.status]}</span>
    <dl><div><dt>Privativa</dt><dd>${fmt(u.priv)} m²</dd></div><div><dt>Total</dt><dd>${fmt(u.total)} m²</dd></div>
    ${!u.suites&&u.dorms?`<div><dt>Dormitórios</dt><dd>${u.dorms}</dd></div>`:u.suites?`<div><dt>Suítes</dt><dd>${u.suites}</dd></div>`:""}${u.vagas!=null?`<div><dt>Vagas</dt><dd>${u.vagas}</dd></div>`:""}</dl>
    ${livre&&(E.paginas||{})[u.un]?`<a class="p-pg" href="${E.paginas[u.un].replace(/\.html$/,{es:"-es.html",en:"-en.html"}[(document.documentElement.getAttribute("data-lang-force")||"")]||".html")}">Ver a página completa da unidade</a>`:""}
    ${livre ? `<button class="btn btn-copper" data-wa="unidade ${u.un} do ${E.nome}">Receber valor e condições</button>
               <button class="btn btn-line" data-wa="visita à unidade ${u.un} do ${E.nome}">Agendar visita</button>
               <p class="note">Valores e condições são enviados pelo WhatsApp, pelo comercial ou pelo seu corretor.</p>`
            : `<p class="note">Esta unidade já foi vendida. Veja as disponíveis no espelho ou fale com a gente.</p>
               <button class="btn btn-line" data-wa="unidades disponíveis do ${E.nome}">Ver disponíveis no WhatsApp</button>`}`;
  panel.classList.add("open");
}
document.addEventListener("click",e=>{
  const t=e.target.closest(".unit,#list tr[data-un]"); if(t){ select(t.dataset.un); return; }
  if(e.target.closest(".pclose")) panel.classList.remove("open");
});
const first = U.find(u=>u.status==="decorado") || U.find(u=>u.status==="disponivel");
if(first && innerWidth>900) select(first.un);

/* galeria + lightbox */
$("#galTrack").innerHTML = E.galeria.map(([src,lb,cap])=>`<figure><img src="${src}" alt="${cap||lb}" loading="lazy"><figcaption>${cap?`<small>${lb}</small><b>${cap}</b>`:lb}</figcaption></figure>`).join("");
const lb=$("#lb");
/* lightbox com navegação: usado pela galeria e pelas fotos da unidade */
lb.insertAdjacentHTML("beforeend",`<button class="lb-nav prev" aria-label="Anterior">‹</button><button class="lb-nav next" aria-label="Próxima">›</button><p class="lb-cap"></p>`);
function lbShow(set,i){ lbSet=set; lbI=(i+set.length)%set.length; lb.querySelector("img").src=set[lbI][0]; lb.querySelector(".lb-cap").textContent=set[lbI][2]||set[lbI][1]||""; lb.classList.toggle("multi",set.length>1); lb.classList.add("open"); }
$("#galTrack").onclick=e=>{ const f=e.target.closest("figure"); if(!f) return; lbShow(E.galeria,[...f.parentNode.children].indexOf(f)); };
panel.addEventListener("click",e=>{ const b=e.target.closest("[data-f]"); if(b) lbShow(lbSet,+b.dataset.f); });
lb.onclick=e=>{ if(e.target.closest(".prev")) return lbShow(lbSet,lbI-1); if(e.target.closest(".next")) return lbShow(lbSet,lbI+1); lb.classList.remove("open"); };
document.addEventListener("keydown",e=>{ if(!lb.classList.contains("open")) return; if(e.key==="ArrowLeft") lbShow(lbSet,lbI-1); if(e.key==="ArrowRight") lbShow(lbSet,lbI+1); });
/* data-q no iframe leva o pino ao ponto exato do prédio (o endereço sozinho cai no lugar errado no Google) */
$("#mapFrame").src = "https://maps.google.com/maps?q="+encodeURIComponent($("#mapFrame").dataset.q||E.mapa)+"&z=17&output=embed";
document.querySelectorAll(".loc-foto img").forEach(i=>i.onclick=()=>lbShow([[i.currentSrc||i.src,"",i.closest("figure").querySelector("figcaption").textContent]],0));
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
  if(L()==="es") return `¡Hola! Vi el sitio de Reserva Mariscal y quiero más información${s?" sobre "+s:""}.`;
  if(L()==="en") return `Hello! I saw the Reserva Mariscal website and would like more information${s?" about "+s:""}.`;
  return `Olá! Vi o site da Reserva Mariscal e quero mais informações${s?" sobre a "+s:""}.`.replace("sobre a unidades","sobre as unidades").replace("sobre a visita","sobre uma visita");
};
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-wa]"); if(!t) return; e.preventDefault();
  subj=t.dataset.wa||E.nome;
  if(corretor){ waOpen(corretor.fone,msg(subj)); return; }
  $("#stepA").classList.remove("hidden"); $("#stepB").classList.add("hidden"); modal.classList.add("open");
});
modal.addEventListener("click",e=>{ if(e.target===modal||e.target.closest("[data-close]")) modal.classList.remove("open"); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ modal.classList.remove("open"); lb.classList.remove("open"); panel.classList.remove("open"); } });
$('[data-ans="no"]').onclick=()=>{ modal.classList.remove("open"); waOpen(C.comercial,msg(subj)); };
$('[data-ans="yes"]').onclick=()=>{ $("#stepA").classList.add("hidden"); $("#stepB").classList.remove("hidden"); $("#brokerName").focus(); };
$("#sendB").onclick=()=>{ const n=$("#brokerName").value.trim(); modal.classList.remove("open"); waOpen(C.comercial,msg(subj)+(n?({es:` Ya me atiende el corredor ${n}.`,en:` I am already working with broker ${n}.`}[L()]||` Já sou atendido pelo corretor ${n}.`):({es:` Ya me atiende un corredor.`,en:` I am already working with a broker.`}[L()]||` Já sou atendido por um corretor.`))); };

/* header sólido + reveal */
const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }),{threshold:.12});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
if($("#yr")) $("#yr").textContent=new Date().getFullYear();
})();
