/* Acessibilidade: uma aba discreta na lateral abre um painel pequeno com tamanho do texto,
   contraste reforçado, pausa de movimentos, leitura em voz alta ao tocar e Libras (VLibras, só em português).
   Nada pesa no carregamento: o VLibras só é baixado quando a pessoa pede. */
(function(){
  const h=document.documentElement;
  if(/Android/i.test(navigator.userAgent))h.classList.add("and");
  const S={get(){try{return JSON.parse(localStorage.getItem("rm-a11y")||"{}")||{}}catch(e){return {}}},set(v){try{localStorage.setItem("rm-a11y",JSON.stringify(v))}catch(e){}}};
  const lg=()=>{const l=(h.lang||"pt").slice(0,2).toLowerCase();return l==="es"||l==="en"?l:"pt"};
  const T={
    pt:{t:"Acessibilidade",sz:"Tamanho do texto",ct:"Contraste reforçado",dk:"Modo escuro",mv:"Pausar movimentos",rd:"Ler ao tocar",rdS:"Toque em um texto para ouvir",lb:"Libras",lbS:"Tradução pelo VLibras",x:"Fechar",rs:"Restaurar padrão"},
    es:{t:"Accesibilidad",sz:"Tamaño del texto",ct:"Contraste reforzado",dk:"Modo oscuro",mv:"Pausar movimientos",rd:"Leer al tocar",rdS:"Toque un texto para escucharlo",lb:"Libras",lbS:"",x:"Cerrar",rs:"Restablecer"},
    en:{t:"Accessibility",sz:"Text size",ct:"Stronger contrast",dk:"Dark mode",mv:"Pause motion",rd:"Read on tap",rdS:"Tap any text to hear it",lb:"Libras",lbS:"",x:"Close",rs:"Reset"}
  };
  const SZ=["",112.5,125];
  let st=S.get();
  function apply(){
    h.style.fontSize=st.sz?SZ[st.sz]+"%":"";
    h.classList.toggle("a11y-contraste",!!st.ct);
    h.classList.toggle("a11y-escuro",!!st.dk);
    if(st.dk) fotos();
    h.classList.toggle("a11y-calmo",!!st.mv);
    if(st.mv) document.querySelectorAll("video").forEach(v=>{try{v.pause()}catch(e){}});
  }
  /* no modo escuro, fotos usadas como fundo voltam às cores reais */
  let marcadas=false;
  function fotos(){ if(marcadas) return; marcadas=true; const run=()=>document.querySelectorAll("body *").forEach(el=>{ const b=getComputedStyle(el).backgroundImage; if(b&&b.indexOf("url(")>-1&&!el.querySelector("img,video")&&el.children.length===0) el.classList.add("a11y-foto"); }); document.readyState==="complete"?run():addEventListener("load",run); }
  apply();
  const btn=document.createElement("button"); btn.type="button"; btn.className="a11y-btn"; btn.setAttribute("aria-expanded","false");
  btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.4" r="2"/><path d="M4.6 8.3 12 9.9l7.4-1.6M12 9.9v4.4m0 0-3.1 6.2M12 14.3l3.1 6.2"/></svg>';
  const pn=document.createElement("div"); pn.className="a11y-pn"; pn.setAttribute("role","dialog"); pn.hidden=true;
  document.body.append(btn,pn);
  const rotulo=()=>btn.setAttribute("aria-label",T[lg()].t); rotulo();
  const row=(k,b,s,on)=>`<button type="button" class="a11y-row" data-k="${k}" aria-pressed="${on?"true":"false"}"><span><b>${b}</b>${s?`<small>${s}</small>`:""}</span><i></i></button>`;
  function render(){
    const t=T[lg()];
    btn.setAttribute("aria-label",t.t); pn.setAttribute("aria-label",t.t);
    pn.innerHTML=`<div class="a11y-hd"><span>${t.t}</span><button type="button" class="a11y-x" aria-label="${t.x}">×</button></div>
      <div class="a11y-sz"><b>${t.sz}</b><div role="group" aria-label="${t.sz}">${[0,1,2].map(i=>`<button type="button" data-sz="${i}" aria-pressed="${(st.sz||0)===i}" aria-label="${["100%","112%","125%"][i]}" style="font-size:${[.82,.98,1.14][i]}rem">A</button>`).join("")}</div></div>
      ${row("ct",t.ct,"",st.ct)}${row("dk",t.dk,"",st.dk)}${row("mv",t.mv,"",st.mv)}${("speechSynthesis" in window)?row("rd",t.rd,t.rdS,st.rd):""}
      ${lg()==="pt"?`<button type="button" class="a11y-row a11y-lb" data-k="lb"><span><b>${t.lb}</b><small>${t.lbS}</small></span><em>›</em></button>`:""}
      <button type="button" class="a11y-rs">${t.rs}</button>`;
  }
  /* No celular (até 900 px) o Voltar do aparelho fecha o painel e a pessoa fica na página (window.rmVoltar,
     de js/menu.js e dos outros scripts das páginas). O painel aberto pelo menu reaproveita o passo do menu. */
  let sair=null;
  const open=()=>{render(); pn.hidden=false; requestAnimationFrame(()=>pn.classList.add("on")); btn.setAttribute("aria-expanded","true");
    if(!sair&&window.rmVoltar&&matchMedia("(max-width:900px)").matches) sair=window.rmVoltar(close);};
  const close=()=>{pn.classList.remove("on"); btn.setAttribute("aria-expanded","false"); setTimeout(()=>{ if(!pn.classList.contains("on")) pn.hidden=true; },260);
    if(sair){ const s=sair; sair=null; s(); }};
  btn.addEventListener("click",()=>pn.classList.contains("on")?close():open());
  /* No celular a aba lateral sai da tela (css/site.css) e o painel abre pelo item "Acessibilidade" do menu e do rodapé
     (botões com data-a11y-abre, em js/menu.js e js/rodape.js). O foco vai para dentro do painel. */
  document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-a11y-abre]"); if(!b) return; e.preventDefault();
    open(); setTimeout(()=>{ const x=pn.querySelector(".a11y-x"); if(x) x.focus({preventScroll:true}); },60); });
  document.addEventListener("click",e=>{ if(pn.classList.contains("on")&&!pn.contains(e.target)&&!btn.contains(e.target)) close(); },true);
  addEventListener("keydown",e=>{ if(e.key==="Escape"&&pn.classList.contains("on")) close(); });
  pn.addEventListener("click",e=>{
    const b=e.target.closest("button"); if(!b) return;
    if(b.classList.contains("a11y-x")) return close();
    if(b.dataset.k==="lb"){ close(); libras(); return; }
    if(b.dataset.sz!=null) st.sz=+b.dataset.sz;
    else if(b.dataset.k){ st[b.dataset.k]=!st[b.dataset.k]; if(b.dataset.k==="rd"&&!st.rd) cala(); }
    else if(b.classList.contains("a11y-rs")){ st={}; cala(); }
    S.set(st); apply(); render();
  });
  /* leitura em voz alta: com a opção ligada, tocar num texto lê aquele trecho na voz do aparelho */
  const VOZ={pt:"pt-BR",es:"es-ES",en:"en-US"}; let lendo=null;
  function cala(){ try{ speechSynthesis.cancel(); }catch(e){} if(lendo){ lendo.classList.remove("a11y-lendo"); lendo=null; } }
  document.addEventListener("click",e=>{
    if(!st.rd||!("speechSynthesis" in window)) return;
    if(e.target.closest(".a11y-pn,.a11y-btn,a,button,input,select,textarea,label")) return;
    const el=e.target.closest("p,h1,h2,h3,h4,h5,li,figcaption,blockquote,dt,dd,td,th"); if(!el) return;
    const txt=(el.innerText||"").trim(); if(!txt) return;
    cala(); const u=new SpeechSynthesisUtterance(txt); u.lang=VOZ[lg()]; u.rate=.95;
    lendo=el; el.classList.add("a11y-lendo"); u.onend=u.onerror=()=>el.classList.remove("a11y-lendo");
    speechSynthesis.speak(u);
  });
  /* Libras: o VLibras só é baixado aqui, quando a pessoa pede; o botão azul dele fica escondido */
  let pedido=false;
  function libras(){
    let n=0; const abre=()=>{ const w=window.VLibrasWidget; if(w&&w.open){ w.open(); vigia(); } else if(n++<40) setTimeout(abre,150); };
    if(pedido) return abre(); pedido=true;
    window.VLibrasWidget=Object.assign({position:"r"},window.VLibrasWidget);
    const s=document.createElement("script"); s.src="https://vlibras.gov.br/app/vlibras-plugin.js"; s.async=true; s.onload=()=>setTimeout(abre,100); document.body.appendChild(s);
  }
  /* botão grande "Fechar Libras" logo abaixo do intérprete, porque o X do VLibras é pequeno e passa despercebido */
  let fx=null;
  function vigia(){
    const root=document.getElementById("vlibras-app-root"), sr=root&&root.shadowRoot, app=sr&&sr.getElementById("vlibras-app");
    if(!app){ if((vigia.n=(vigia.n||0)+1)<100) setTimeout(vigia,300); return; }
    if(!fx){
      fx=document.createElement("button"); fx.type="button"; fx.className="a11y-lbx"; fx.innerHTML="<span aria-hidden=\"true\">×</span> Fechar Libras"; document.body.appendChild(fx);
      /* o VLibras captura os toques em textos da página para traduzir; este ouvinte na janela vem antes dele */
      addEventListener("click",e=>{ if(!e.target.closest||!e.target.closest(".a11y-lbx")) return; e.stopImmediatePropagation(); e.preventDefault(); const x=sr.querySelector("button[aria-label=Fechar]"); if(x) x.click(); fx.hidden=true; },true);
      new MutationObserver(()=>{ sync(); setTimeout(sync,450); }).observe(app,{attributes:true,attributeFilter:["class"]});
      const caixa=sr.querySelector(".widget-radius"); if(caixa&&window.ResizeObserver) new ResizeObserver(sync).observe(caixa);
      addEventListener("resize",sync);
    }
    sync(); setTimeout(sync,450);
    /* acompanha o intérprete: logo abaixo dele; em tela cheia o X do próprio VLibras já fica grande no topo */
    function sync(){
      const caixa=sr.querySelector(".widget-radius"), r=caixa&&caixa.getBoundingClientRect();
      const aberto=!/opacity-0/.test(app.className), cheia=r&&r.height>innerHeight-140;
      fx.hidden=!aberto||!r||cheia;
      if(!fx.hidden){ fx.style.left=r.left+"px"; fx.style.width=r.width+"px"; fx.style.top=(r.bottom+12)+"px"; }
    }
  }
  new MutationObserver(()=>{ rotulo(); if(pn.classList.contains("on")) render(); }).observe(h,{attributes:true,attributeFilter:["lang"]});
})();
