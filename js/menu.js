/* Menu ☰ em tela cheia para celular e tablet (no computador o menu do topo continua). */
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
(function(){
  /* página inicial nos três idiomas: / ou index.html (pt), es.html e en.html */
  const home = /^((index|es|en)\.html)?$/.test(location.pathname.split("/").pop());
  const L=()=>({es:"es",en:"en"}[(document.documentElement.lang||"pt").slice(0,2)]||"pt");
  const HOME=[
    ["#empreendimentos",{pt:"Empreendimentos",es:"Proyectos",en:"Residences"}],
    ["#decorados",{pt:"Decorados",es:"Decorados",en:"Show units"}],
    ["por-que-mariscal.html",{pt:"Por que Mariscal",es:"Por qué Mariscal",en:"Why Mariscal"}],
    ["construtora.html",{pt:"A construtora",es:"La constructora",en:"The developer"}],
    ["#videos",{pt:"Vídeos",es:"Videos",en:"Videos"}],
    ["#corretor",{pt:"Para corretores",es:"Para corredores",en:"For brokers"}],
    ["#localizacao",{pt:"Localização",es:"Ubicación",en:"Location"}],
    ["#historia",{pt:"Nossa história",es:"Nuestra historia",en:"Our story"}],
    ["bombinhas.html",{pt:"Conheça Bombinhas",es:"Conoce Bombinhas",en:"Discover Bombinhas"}],
    ["um-dia-em-bombinhas.html",{pt:"Um dia em Bombinhas",es:"Un día en Bombinhas",en:"A day in Bombinhas"}],
    ["#depoimentos",{pt:"Depoimentos",es:"Testimonios",en:"Testimonials"}]
  ];
  const T={pt:["Menu","Fechar","Falar com o comercial","Início","Residências","Atendimento","Explore","Acessibilidade"],es:["Menú","Cerrar","Hablar con ventas","Inicio","Residencias","Atención","Explora","Accesibilidad"],en:["Menu","Close","Talk to sales","Home","Residences","Concierge","Explore","Accessibility"]};
  /* item "Acessibilidade" no pé do menu: abre o mesmo painel da aba lateral (js/acessibilidade.js), que no celular sai da tela */
  const A11Y_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.4" r="2" class="f"/><path d="M4.6 8.3 12 9.9l7.4-1.6M12 9.9v4.4m0 0-3.1 6.2M12 14.3l3.1 6.2"/></svg>';
  const here=location.pathname.split("/").pop()||"index.html";
  const tools=document.querySelector(".nav .tools, header .tools"); if(!tools) return;
  const btn=document.createElement("button"); btn.className="burger"; btn.setAttribute("aria-expanded","false");
  btn.innerHTML='<span></span><span></span><i class="burger-t"></i>'; const lbl=()=>{ btn.querySelector(".burger-t").textContent=T[L()][0]; }; lbl(); tools.appendChild(btn);
  const ov=document.createElement("div"); ov.className="mnav"; ov.setAttribute("aria-hidden","true"); document.body.appendChild(ov);
  function render(){
    const l=L(), t=T[l];
    btn.setAttribute("aria-label",t[0]);
    const base=here.replace(/-(es|en)\.html$/,".html");
    const GR=[[{pt:"Residências",es:"Residencias",en:"Residences"},[["mariscal.html","Reserva Mariscal"],["araucaria.html","Reserva Araucária"]]],[{pt:"O lugar",es:"El lugar",en:"The place"},[["por-que-mariscal.html",{pt:"Praia de Mariscal",es:"Playa de Mariscal",en:"Mariscal Beach"}],["araucaria.html#doAlto",{pt:"Vista do alto",es:"Vista desde lo alto",en:"View from above"}],["bombinhas.html",{pt:"Bombinhas",es:"Bombinhas",en:"Bombinhas"}]]],[{pt:"A empresa",es:"La empresa",en:"The company"},[["construtora.html",{pt:"A construtora",es:"La constructora",en:"The developer"}]]]];
    let k=0; const prim=[]; const one=GR.map(([g,its])=>`<div class="mnav-g"><p class="mnav-gt" style="--d:${k*45}ms">${g[l]}</p>${its.map(([h,n])=>{const cur=h===base; prim.push(h); k++; return `<a href="${cur?"#top":/#doAlto$/.test(h)&&document.getElementById("vista-do-alto")?"#vista-do-alto":h===base+"#doAlto"?"#doAlto":h}"${cur?' class="cur" aria-current="page"':""} style="--d:${k*45}ms">${typeof n==="string"?n:n[l]}</a>`;}).join("")}</div>`).join("");
    const BRK=[home?"#corretor":"index.html#corretor",{pt:"Área do corretor",es:"Área del corredor",en:"Broker area"}[l]];
    let sec;
    if(home) sec=["#decorados","#localizacao","#videos","#historia","#depoimentos","um-dia-em-bombinhas.html"].map(k=>HOME.find(([h])=>h===k)).map(([h,n])=>[h,n[l]]);
    else sec=[["index.html",t[3]]].concat([...document.querySelectorAll("nav.menu a")].filter(a=>!/\.html/.test(a.getAttribute("href"))).map(a=>[a.getAttribute("href"),a.textContent.trim()]).slice(0,5));
    sec.push(BRK);
    ov.innerHTML=`<div class="mnav-top"><button class="mnav-x" aria-label="${t[1]}"><b>×</b></button><a class="mnav-home" href="${home?"#top":"index.html"}" aria-label="${t[3]}"><img class="mnav-logo" src="img/logo-rm-simbolo.png" alt="Reserva Mariscal"></a><span></span></div>
      <div class="mnav-langslot"></div>
      <nav class="mnav-list mnav-one">${one}</nav>
      <nav class="mnav-list mnav-two">${sec.map((it,i)=>`<a href="${it[0]}" style="--d:${(prim.length+i)*35}ms">${it[1]}</a>`).join("")}</nav>
      <div class="mnav-foot"><button class="mnav-wa" data-wa>${t[2]}</button>
      <div class="mnav-social"><a class="mnav-ig" href="https://www.instagram.com/reservamariscal" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" class="f"/></svg>Instagram</a><a class="mnav-ig" href="https://www.youtube.com/@ReservaMariscal" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" class="f"/></svg>YouTube</a></div>${document.querySelector(".a11y-btn")?`<button type="button" class="mnav-ig mnav-a11y" data-a11y-abre aria-haspopup="dialog">${A11Y_SVG}${t[7]}</button>`:""}</div>`;
    const lang=document.querySelector(".nav .lang");
    if(lang){ const c=lang.cloneNode(true); c.classList.add("mnav-lang"); c.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{ const o=lang.querySelector(`[data-lang="${b.dataset.lang}"]`); o&&o.click(); })); (ov.querySelector(".mnav-langslot")||ov).appendChild(c); }
  }
  /* O Voltar do celular fecha o menu (window.rmVoltar, no começo do arquivo) */
  let sair=null;
  const open=()=>{ render(); ov.classList.add("open"); ov.setAttribute("aria-hidden","false"); btn.setAttribute("aria-expanded","true"); document.documentElement.style.overflow="hidden"; if(!sair) sair=window.rmVoltar(close); };
  const close=()=>{ if(!ov.classList.contains("open")) return; ov.classList.remove("open"); ov.setAttribute("aria-hidden","true"); btn.setAttribute("aria-expanded","false"); document.documentElement.style.overflow=""; if(sair){ const s=sair; sair=null; s(); } };
  btn.onclick=()=>ov.classList.contains("open")?close():open();
  /* na primeira visita, com as fotos ainda chegando, a rolagem pode parar no meio do caminho: aí a página completa o trajeto. Se a pessoa tocar na tela, quem manda é ela */
  const vaiAte=s=>{ let fim=false, y=-1, n=0; const ev=["wheel","touchstart","pointerdown","keydown"], f=()=>{ fim=true; ev.forEach(k=>removeEventListener(k,f)); }; ev.forEach(k=>addEventListener(k,f,{passive:true}));
    s.scrollIntoView({behavior:"smooth"});
    (function q(){ setTimeout(()=>{ if(fim) return; const falta=s.getBoundingClientRect().top-(parseFloat(getComputedStyle(s).scrollMarginTop)||0), d=document.documentElement, acabou=falta>0&&scrollY+innerHeight>=d.scrollHeight-2;
      if(Math.abs(scrollY-y)<2&&Math.abs(falta)>45&&!acabou) s.scrollIntoView({behavior:"instant"}); y=scrollY; if(++n<12) q(); else f(); },300); })(); };
  ov.addEventListener("click",e=>{ const a=e.target.closest(".mnav-list a, .mnav-home"); if(a&&a.getAttribute("href").startsWith("#")){ e.preventDefault(); close(); const s=document.querySelector(a.getAttribute("href")); history.replaceState(null,"",a.getAttribute("href")); requestAnimationFrame(()=>s?vaiAte(s):scrollTo({top:0,behavior:"smooth"})); return; } if(e.target.closest(".mnav-x")||a||e.target.closest(".mnav-wa,.mnav-a11y")) close(); });
  addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
  new MutationObserver(()=>{ lbl(); if(ov.classList.contains("open")) render(); }).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
/* No celular, os botões flutuantes (WhatsApp, acessibilidade e balões de vídeo) saem da frente
   enquanto a pessoa rola para baixo lendo, e voltam assim que ela rola um pouco para cima
   ou para de rolar por quase 1 segundo (sem isso, quem só desce nunca via os balões de vídeo). */
(function(){
  if(!matchMedia("(max-width:900px)").matches) return;
  let y=scrollY, up=0, parado;
  addEventListener("scroll",()=>{ const n=scrollY, d=n-y; y=n;
    clearTimeout(parado); parado=setTimeout(()=>document.documentElement.classList.remove("rm-down"),900);
    if(n<300){ document.documentElement.classList.remove("rm-down"); up=0; return; }
    if(d>0){ up=0; document.documentElement.classList.add("rm-down"); }
    else { up-=d; if(up>40) document.documentElement.classList.remove("rm-down"); }
  },{passive:true});
})();
/* No celular e no computador, o botão do WhatsApp e os balões de vídeo nunca ficam por cima de um título
   (h1, h2 e h3 da página) nem de um controle (botão, campo e rótulo de formulário, filtros do espelho):
   enquanto um deles passa por trás do botão, só aquele botão esmaece (classe rm-cobre-wa ou rm-cobre-vd em <html>)
   e volta logo depois. Nos títulos e rótulos conta só onde há letra (linhas de texto e a logo), não a caixa inteira;
   nos botões e campos conta a caixa, porque é onde o dedo toca. A lista é relida a cada segundo, para pegar o que
   os scripts montam depois (espelho, formulário de contato).
   A posição do botão é a do CSS (right/left e bottom), sem o deslocamento da animação, para não piscar. */
(function(){
  /* além dos títulos e controles: as medidas do painel da unidade (dt/dd do #panel) e a legenda do espelho
     ("Disponível", "Vendido" e a nota "Disponibilidade de ...") e a nota do painel ("Valores e condições ..."), que ficam na altura dos botões no computador.
     A frase em itálico do Reserva Mariscal (p.rm-frase, "Da porta do prédio à areia...") também conta, só para o botão do WhatsApp.
     Também os títulos e números em <b> e <strong> (títulos das fotos do ensaio, pilares, "75 a 151", "R$ 16.554" do m² de referência, "Sob consulta")
     e o link "Escolher minha unidade" dos cartões da página inicial: no computador o balão aberto cortava a primeira letra deles. */
  /* Também as perguntas do FAQ (summary) e os links (a), no conteúdo e no rodapé (footer), que ficava de fora (24/12). */
  const SEL=":is(main,footer) :is(h1,h2,h3,label,button,.btn,input,select,textarea,#panel dt,#panel dd,#panel p,.legend span,.legend+.note,b,strong,.rm-frase,.emp-go span,.u-specs span,summary,a[href])";
  const html=document.documentElement, rg=document.createRange(); let pend=0, itens=[], lido=0;
  const lista=()=>{ const t=Date.now(); if(t-lido>1000){ lido=t; itens=[...document.querySelectorAll(SEL)].filter(e=>!e.closest(".wa-fab,.vdock,.modal,#lb,[aria-hidden=true]")); } return itens; };
  const caixa=f=>{ const cs=getComputedStyle(f), w=f.offsetWidth, h=f.offsetHeight; if(!w||cs.position!=="fixed") return null;
    const b=parseFloat(cs.bottom), r=parseFloat(cs.right), l=parseFloat(cs.left), top=innerHeight-(isNaN(b)?0:b)-h, left=cs.right!=="auto"&&!isNaN(r)?innerWidth-r-w:(isNaN(l)?0:l);
    return {top:top-8,bottom:top+h+8,left:left-8,right:left+w+8, c0:{top,bottom:top+h,left,right:left+w}}; };
  const linhas=(el,sem)=>{ const out=[], tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    while(tw.nextNode()){ if(!tw.currentNode.nodeValue.trim()) continue; rg.selectNodeContents(tw.currentNode); for(const r of rg.getClientRects()) if(r.width&&r.height) out.push(r); }
    if(!sem) el.querySelectorAll("img").forEach(i=>out.push(i.getBoundingClientRect())); return out; };
  const bate=(c,r)=>r.bottom>c.top&&r.top<c.bottom&&r.right>c.left&&r.left<c.right;
  const texto=/^(H1|H2|H3|LABEL|DT|DD|SPAN|P|B|STRONG)$/;
  /* link grande (cartão com foto inteira dentro do <a>) conta só onde há letra: pela caixa, o botão sumia em cima de cada foto */
  const cobre=(c,e)=>{ const b=e.getBoundingClientRect(); if(!b.width||!b.height||!bate(c,b)) return false;
    if(e.tagName==="A"&&b.height>90) return linhas(e,1).some(r=>bate(c,r));
    return texto.test(e.tagName)?linhas(e).some(r=>bate(c,r)):bate({top:c.c0.top,bottom:c.c0.bottom,left:c.c0.left-8,right:c.c0.right+8},b); };
  /* Os balões de vídeo esmaecem só por cima de um controle que se toca (botão, campo). Por cima de título e texto
     eles ficavam sumindo e voltando a cada rolagem, e no celular quase nunca apareciam (23/12). */
  /* contam como controle também a pergunta do FAQ (summary) e os links (a), inclusive os do rodapé (24/12) */
  const ctrl=e=>/^(BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY|A)$/.test(e.tagName)||e.classList.contains("btn");
  const ver=()=>{ pend=0; const L=lista();
    [[".wa-fab","rm-cobre-wa",L],[".vdock","rm-cobre-vd",L.filter(ctrl)]].forEach(([s,k,LL])=>{ const f=document.querySelector(s), c=f&&caixa(f);
      html.classList.toggle(k,!!c&&LL.some(e=>cobre(c,e))); }); };
  const pede=()=>{ if(!pend) pend=requestAnimationFrame(ver); };
  /* os blocos que entram com a rolagem (.rv) ainda sobem por quase 1 s depois que a pessoa para: confere de novo no fim */
  let tq=0, tq2=0; const rola=()=>{ pede(); clearTimeout(tq); clearTimeout(tq2); tq=setTimeout(pede,400); tq2=setTimeout(pede,1100); };
  addEventListener("scroll",rola,{passive:true}); addEventListener("resize",pede); addEventListener("load",pede);
  /* um toque pode abrir algo sem rolar a página (o painel da unidade no espelho, com o botão "Ver a página completa"):
     relê a lista e confere de novo, também no fim da animação de abertura */
  addEventListener("click",()=>{ lido=0; rola(); },{passive:true});
  addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ lido=0; rola(); } },{passive:true});
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(pede);
  pede(); setTimeout(pede,1200);
  /* o balão de vídeo cresce e encolhe sozinho (js/vbubble.js): confere de novo quando o tamanho dele muda */
  addEventListener("load",()=>{ if(!window.ResizeObserver) return; const ro=new ResizeObserver(pede); document.querySelectorAll(".wa-fab,.vdock").forEach(f=>ro.observe(f)); });
})();
