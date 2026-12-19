/* Menu ☰ em tela cheia para celular e tablet (no computador o menu do topo continua). */
(function(){
  const home = /^(index\.html)?$/.test(location.pathname.split("/").pop());
  const L=()=>({es:"es",en:"en"}[(document.documentElement.lang||"pt").slice(0,2)]||"pt");
  const HOME=[
    ["#empreendimentos",{pt:"Empreendimentos",es:"Proyectos",en:"Residences"}],
    ["#decorados",{pt:"Decorados",es:"Decorados",en:"Furnished units"}],
    ["por-que-mariscal.html",{pt:"Por que Mariscal",es:"Por qué Mariscal",en:"Why Mariscal"}],
    ["comprar-apartamento-mariscal.html",{pt:"Comprar em Mariscal",es:"Comprar en Mariscal",en:"Buy in Mariscal"}],
    ["construtora.html",{pt:"A construtora",es:"La constructora",en:"The developer"}],
    ["#videos",{pt:"Vídeos",es:"Videos",en:"Videos"}],
    ["#corretor",{pt:"Para corretores",es:"Para agentes inmobiliarios",en:"For brokers"}],
    ["#localizacao",{pt:"Localização",es:"Ubicación",en:"Location"}],
    ["#historia",{pt:"Nossa história",es:"Nuestra historia",en:"Our story"}],
    ["um-dia-em-bombinhas.html",{pt:"Um dia em Bombinhas",es:"Un día en Bombinhas",en:"A day in Bombinhas"}],
    ["#depoimentos",{pt:"Depoimentos",es:"Testimonios",en:"Testimonials"}]
  ];
  const PAGES=[["mariscal.html","Reserva Mariscal","img/mariscal-fachada.jpg",{pt:"Entregue · Mariscal",es:"Entregado · Mariscal",en:"Delivered · Mariscal"},{pt:"150 m da areia",es:"A 150 m de la arena",en:"150 m from the sand"}],["araucaria.html","Reserva Araucária","img/araucaria-concretagem.jpg",{pt:"Em obra · Canto Grande",es:"En obra · Canto Grande",en:"Under construction · Canto Grande"},{pt:"Entre dois mares",es:"Entre dos mares",en:"Between two seas"}]];
  const T={pt:["Menu","Fechar","Falar com o comercial","Início","Residências","Atendimento","Explore"],es:["Menú","Cerrar","Hablar con ventas","Inicio","Residencias","Atención","Explore"],en:["Menu","Close","Talk to sales","Home","Residences","Concierge","Explore"]};
  const here=location.pathname.split("/").pop()||"index.html";
  const tools=document.querySelector(".nav .tools, header .tools"); if(!tools) return;
  const btn=document.createElement("button"); btn.className="burger"; btn.setAttribute("aria-expanded","false");
  btn.innerHTML='<span></span><span></span>'; tools.appendChild(btn);
  const ov=document.createElement("div"); ov.className="mnav"; ov.setAttribute("aria-hidden","true"); document.body.appendChild(ov);
  function render(){
    const l=L(), t=T[l];
    btn.setAttribute("aria-label",t[0]);
    let items, nPrim=5;
    if(home) items=HOME.map(([h,n])=>[h,n[l]]);
    else { const pg=[...document.querySelectorAll("nav.menu a")].filter(a=>!/\.html/.test(a.getAttribute("href"))).map(a=>[a.getAttribute("href"),a.textContent.trim()]).slice(0,5); nPrim=pg.length; items=pg.concat([...(here.replace(/-(es|en)\.html$/,".html")!=="comprar-apartamento-mariscal.html"?[["comprar-apartamento-mariscal.html",{pt:"Comprar em Mariscal",es:"Comprar en Mariscal",en:"Buy in Mariscal"}[l]]]:[]),["index.html#corretor",{pt:"Para corretores",es:"Para agentes inmobiliarios",en:"For brokers"}[l]],["index.html",t[3]],["construtora.html",{pt:"A construtora",es:"La constructora",en:"The developer"}[l]]]); }
    const pages=PAGES, aqui={pt:"Você está aqui",es:"Estás aquí",en:"You are here"}[l]||"Você está aqui";
    const all=items.concat(pages.filter(p=>p[0]!==here).map(p=>[p[0],p[1]]));
    ov.innerHTML=`<div class="mnav-top"><button class="mnav-x" aria-label="${t[1]}"><b>×</b></button><img class="mnav-logo" src="img/logo-rm.png" alt="Reserva Mariscal"><span></span></div>
      <div class="mnav-langslot"></div>
      <nav class="mnav-list mnav-one">${all.map((it,i)=>`<a href="${it[0]}" style="--d:${i*40}ms">${it[1]}</a>`).join("")}</nav>
      <div class="mnav-foot"><button class="mnav-wa" data-wa>${t[2]}</button>
      <div class="mnav-social"><a class="mnav-ig" href="https://www.instagram.com/reservamariscal" target="_blank" rel="noopener">Instagram</a><a class="mnav-ig" href="https://www.youtube.com/@ReservaMariscal" target="_blank" rel="noopener">YouTube</a></div></div>`;
    const lang=document.querySelector(".nav .lang");
    if(lang){ const c=lang.cloneNode(true); c.classList.add("mnav-lang"); c.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{ const o=lang.querySelector(`[data-lang="${b.dataset.lang}"]`); o&&o.click(); })); (ov.querySelector(".mnav-langslot")||ov).appendChild(c); }
  }
  const open=()=>{ render(); ov.classList.add("open"); ov.setAttribute("aria-hidden","false"); btn.setAttribute("aria-expanded","true"); document.documentElement.style.overflow="hidden"; };
  const close=()=>{ ov.classList.remove("open"); ov.setAttribute("aria-hidden","true"); btn.setAttribute("aria-expanded","false"); document.documentElement.style.overflow=""; };
  btn.onclick=()=>ov.classList.contains("open")?close():open();
  ov.addEventListener("click",e=>{ const a=e.target.closest(".mnav-list a"); if(a&&a.getAttribute("href").startsWith("#")){ e.preventDefault(); close(); const s=document.querySelector(a.getAttribute("href")); history.replaceState(null,"",a.getAttribute("href")); requestAnimationFrame(()=>s&&s.scrollIntoView({behavior:"smooth"})); return; } if(e.target.closest(".mnav-x")||a||e.target.closest(".mnav-wa")) close(); });
  addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
  new MutationObserver(()=>{ if(ov.classList.contains("open")) render(); }).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
