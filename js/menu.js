/* Menu ☰ em tela cheia para celular e tablet (no computador o menu do topo continua). */
(function(){
  const home = /^(index\.html)?$/.test(location.pathname.split("/").pop());
  const L=()=>({es:"es",en:"en"}[(document.documentElement.lang||"pt").slice(0,2)]||"pt");
  const HOME=[
    ["#empreendimentos",{pt:"Empreendimentos",es:"Proyectos",en:"Residences"}],
    ["#decorados",{pt:"Decorados",es:"Decorados",en:"Furnished units"}],
    ["por-que-mariscal.html",{pt:"Por que Mariscal",es:"Por qué Mariscal",en:"Why Mariscal"}],
    ["construtora.html",{pt:"A construtora",es:"La constructora",en:"The developer"}],
    ["#videos",{pt:"Vídeos",es:"Videos",en:"Videos"}],
    ["#corretor",{pt:"Para corretores",es:"Para agentes inmobiliarios",en:"For brokers"}],
    ["#localizacao",{pt:"Localização",es:"Ubicación",en:"Location"}],
    ["#historia",{pt:"Nossa história",es:"Nuestra historia",en:"Our story"}],
    ["bombinhas.html",{pt:"Conheça Bombinhas",es:"Conozca Bombinhas",en:"Discover Bombinhas"}],
    ["um-dia-em-bombinhas.html",{pt:"Um dia em Bombinhas",es:"Un día en Bombinhas",en:"A day in Bombinhas"}],
    ["#depoimentos",{pt:"Depoimentos",es:"Testimonios",en:"Testimonials"}]
  ];
  const T={pt:["Menu","Fechar","Falar com o comercial","Início","Residências","Atendimento","Explore"],es:["Menú","Cerrar","Hablar con ventas","Inicio","Residencias","Atención","Explore"],en:["Menu","Close","Talk to sales","Home","Residences","Concierge","Explore"]};
  const here=location.pathname.split("/").pop()||"index.html";
  const tools=document.querySelector(".nav .tools, header .tools"); if(!tools) return;
  const btn=document.createElement("button"); btn.className="burger"; btn.setAttribute("aria-expanded","false");
  btn.innerHTML='<span></span><span></span><i class="burger-t"></i>'; const lbl=()=>{ btn.querySelector(".burger-t").textContent=T[L()][0]; }; lbl(); tools.appendChild(btn);
  const ov=document.createElement("div"); ov.className="mnav"; ov.setAttribute("aria-hidden","true"); document.body.appendChild(ov);
  function render(){
    const l=L(), t=T[l];
    btn.setAttribute("aria-label",t[0]);
    const base=here.replace(/-(es|en)\.html$/,".html");
    const GR=[[{pt:"Residências",es:"Residencias",en:"Residences"},[["mariscal.html","Reserva Mariscal"],["araucaria.html","Reserva Araucária"]]],[{pt:"O lugar",es:"El lugar",en:"The place"},[["por-que-mariscal.html",{pt:"Praia de Mariscal",es:"Playa de Mariscal",en:"Mariscal Beach"}],["bombinhas.html",{pt:"Bombinhas",es:"Bombinhas",en:"Bombinhas"}]]],[{pt:"A empresa",es:"La empresa",en:"The company"},[["construtora.html",{pt:"A construtora",es:"La constructora",en:"The developer"}]]]];
    let k=0; const prim=[]; const one=GR.map(([g,its])=>`<div class="mnav-g"><p class="mnav-gt" style="--d:${k*45}ms">${g[l]}</p>${its.map(([h,n])=>{const cur=h===base; prim.push(h); k++; return `<a href="${cur?"#top":h}"${cur?' class="cur" aria-current="page"':""} style="--d:${k*45}ms">${typeof n==="string"?n:n[l]}</a>`;}).join("")}</div>`).join("");
    const BRK=[home?"#corretor":"index.html#corretor",{pt:"Área do corretor",es:"Área del agente",en:"Broker area"}[l]];
    let sec;
    if(home) sec=["#decorados","#localizacao","#videos","#historia","#depoimentos","um-dia-em-bombinhas.html"].map(k=>HOME.find(([h])=>h===k)).map(([h,n])=>[h,n[l]]);
    else sec=[["index.html",t[3]]].concat([...document.querySelectorAll("nav.menu a")].filter(a=>!/\.html/.test(a.getAttribute("href"))).map(a=>[a.getAttribute("href"),a.textContent.trim()]).slice(0,5));
    sec.push(BRK);
    ov.innerHTML=`<div class="mnav-top"><button class="mnav-x" aria-label="${t[1]}"><b>×</b></button><a class="mnav-home" href="${home?"#top":"index.html"}" aria-label="${t[3]}"><img class="mnav-logo" src="img/logo-rm-simbolo.png" alt="Reserva Mariscal"></a><span></span></div>
      <div class="mnav-langslot"></div>
      <nav class="mnav-list mnav-one">${one}</nav>
      <nav class="mnav-list mnav-two">${sec.map((it,i)=>`<a href="${it[0]}" style="--d:${(prim.length+i)*35}ms">${it[1]}</a>`).join("")}</nav>
      <div class="mnav-foot"><button class="mnav-wa" data-wa>${t[2]}</button>
      <div class="mnav-social"><a class="mnav-ig" href="https://www.instagram.com/reservamariscal" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" class="f"/></svg>Instagram</a><a class="mnav-ig" href="https://www.youtube.com/@ReservaMariscal" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" class="f"/></svg>YouTube</a></div></div>`;
    const lang=document.querySelector(".nav .lang");
    if(lang){ const c=lang.cloneNode(true); c.classList.add("mnav-lang"); c.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{ const o=lang.querySelector(`[data-lang="${b.dataset.lang}"]`); o&&o.click(); })); (ov.querySelector(".mnav-langslot")||ov).appendChild(c); }
  }
  const open=()=>{ render(); ov.classList.add("open"); ov.setAttribute("aria-hidden","false"); btn.setAttribute("aria-expanded","true"); document.documentElement.style.overflow="hidden"; };
  const close=()=>{ ov.classList.remove("open"); ov.setAttribute("aria-hidden","true"); btn.setAttribute("aria-expanded","false"); document.documentElement.style.overflow=""; };
  btn.onclick=()=>ov.classList.contains("open")?close():open();
  ov.addEventListener("click",e=>{ const a=e.target.closest(".mnav-list a, .mnav-home"); if(a&&a.getAttribute("href").startsWith("#")){ e.preventDefault(); close(); const s=document.querySelector(a.getAttribute("href")); history.replaceState(null,"",a.getAttribute("href")); requestAnimationFrame(()=>s?s.scrollIntoView({behavior:"smooth"}):scrollTo({top:0,behavior:"smooth"})); return; } if(e.target.closest(".mnav-x")||a||e.target.closest(".mnav-wa")) close(); });
  addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
  new MutationObserver(()=>{ lbl(); if(ov.classList.contains("open")) render(); }).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
/* No celular, os botões flutuantes (WhatsApp, acessibilidade e balões de vídeo) saem da frente
   enquanto a pessoa rola para baixo lendo, e voltam assim que ela rola um pouco para cima. */
(function(){
  if(!matchMedia("(max-width:900px)").matches) return;
  let y=scrollY, up=0;
  addEventListener("scroll",()=>{ const n=scrollY, d=n-y; y=n;
    if(n<300){ document.documentElement.classList.remove("rm-down"); up=0; return; }
    if(d>0){ up=0; document.documentElement.classList.add("rm-down"); }
    else { up-=d; if(up>40) document.documentElement.classList.remove("rm-down"); }
  },{passive:true});
})();
