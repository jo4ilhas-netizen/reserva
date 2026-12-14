/* Menu ☰ em tela cheia para celular e tablet (no computador o menu do topo continua). */
(function(){
  const home = !!document.getElementById("um-dia");
  const L=()=>({es:"es",en:"en"}[(document.documentElement.lang||"pt").slice(0,2)]||"pt");
  const HOME=[
    ["#empreendimentos",{pt:"Empreendimentos",es:"Proyectos",en:"Residences"}],
    ["#historia",{pt:"Nossa história",es:"Nuestra historia",en:"Our story"}],
    ["#decorados",{pt:"Decorados",es:"Decorados",en:"Furnished units"}],
    ["#por-que",{pt:"Por que Mariscal",es:"Por qué Mariscal",en:"Why Mariscal"}],
    ["#videos",{pt:"Vídeos",es:"Videos",en:"Videos"}],
    ["#um-dia",{pt:"Um dia em Bombinhas",es:"Un día en Bombinhas",en:"A day in Bombinhas"}],
    ["#localizacao",{pt:"Localização",es:"Ubicación",en:"Location"}],
    ["#corretor",{pt:"Para corretores",es:"Para corredores",en:"For brokers"}],
    ["#depoimentos",{pt:"Depoimentos",es:"Testimonios",en:"Testimonials"}]
  ];
  const PAGES=[["mariscal.html","Reserva Mariscal","img/mariscal-fachada.jpg",{pt:"Entregue · Mariscal",es:"Entregado · Mariscal",en:"Delivered · Mariscal"}],["araucaria.html","Reserva Araucária","img/araucaria-concretagem.jpg",{pt:"Em obra · Canto Grande",es:"En obra · Canto Grande",en:"Under construction · Canto Grande"}]];
  const T={pt:["Menu","Fechar","Falar com o comercial","Início"],es:["Menú","Cerrar","Hablar con ventas","Inicio"],en:["Menu","Close","Talk to sales","Home"]};
  const here=location.pathname.split("/").pop()||"index.html";
  const tools=document.querySelector(".nav .tools, header .tools"); if(!tools) return;
  const btn=document.createElement("button"); btn.className="burger"; btn.setAttribute("aria-expanded","false");
  btn.innerHTML='<span></span><span></span>'; tools.appendChild(btn);
  const ov=document.createElement("div"); ov.className="mnav"; ov.setAttribute("aria-hidden","true"); document.body.appendChild(ov);
  function render(){
    const l=L(), t=T[l];
    btn.setAttribute("aria-label",t[0]);
    let items;
    if(home) items=HOME.map(([h,n])=>[h,n[l]]);
    else items=[["index.html",t[3]],["index.html#historia",{pt:"Nossa história",es:"Nuestra historia",en:"Our story"}[l]]].concat([...document.querySelectorAll("nav.menu a")].filter(a=>!/\.html/.test(a.getAttribute("href"))).map(a=>[a.getAttribute("href"),a.textContent.trim()]));
    const pages=PAGES, aqui={pt:"Você está aqui",es:"Estás aquí",en:"You are here"}[l]||"Você está aqui";
    ov.innerHTML=`<div class="mnav-top"><span class="mnav-brand">Reserva Mariscal<small>Empreendimentos</small></span><button class="mnav-x" aria-label="${t[1]}">${t[1]} <b>×</b></button></div>
      <div class="mnav-cards">${pages.map(p=>`<a class="mc${p[0]===here?" here":""}" href="${p[0]===here?"#top":p[0]}"><img src="${p[2]}" alt=""><span><small>${p[0]===here?aqui:p[3][l]}</small><b>${p[1]}</b></span><i></i></a>`).join("")}</div>
      <nav class="mnav-list">${items.map((it,i)=>`<a href="${it[0]}" style="--d:${i*45}ms"><em>${String(i+1).padStart(2,"0")}</em>${it[1]}</a>`).join("")}</nav>
      <button class="btn btn-copper mnav-wa" data-wa>${t[2]}</button>
      <a class="mnav-ig" href="https://www.instagram.com/reservamariscal" target="_blank" rel="noopener">Instagram @reservamariscal</a>
      <a class="mnav-ig" href="https://www.youtube.com/@ReservaMariscal" target="_blank" rel="noopener">YouTube @ReservaMariscal</a>`;
    const lang=document.querySelector(".nav .lang");
    if(lang){ const c=lang.cloneNode(true); c.classList.add("mnav-lang"); c.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{ const o=lang.querySelector(`[data-lang="${b.dataset.lang}"]`); o&&o.click(); })); ov.appendChild(c); }
  }
  const open=()=>{ render(); ov.classList.add("open"); ov.setAttribute("aria-hidden","false"); btn.setAttribute("aria-expanded","true"); document.documentElement.style.overflow="hidden"; };
  const close=()=>{ ov.classList.remove("open"); ov.setAttribute("aria-hidden","true"); btn.setAttribute("aria-expanded","false"); document.documentElement.style.overflow=""; };
  btn.onclick=()=>ov.classList.contains("open")?close():open();
  ov.addEventListener("click",e=>{ const a=e.target.closest(".mnav-list a"); if(a&&a.getAttribute("href").startsWith("#")){ e.preventDefault(); close(); const s=document.querySelector(a.getAttribute("href")); history.replaceState(null,"",a.getAttribute("href")); requestAnimationFrame(()=>s&&s.scrollIntoView({behavior:"smooth"})); return; } if(e.target.closest(".mnav-x")||a||e.target.closest(".mnav-wa")) close(); });
  addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
  new MutationObserver(()=>{ if(ov.classList.contains("open")) render(); }).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
