/* Fotos que abrem grandes ao tocar, com a legenda delas e setas entre uma e outra.
   Uso: <script src="js/ampliar.js" data-sel=".aerial figure img, .laz figure img"></script> */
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
  var me=document.currentScript, sel=me&&me.getAttribute('data-sel'); if(!sel) return;
  var fotos=[].slice.call(document.querySelectorAll(sel)); if(!fotos.length) return;
  var st=document.createElement('style');
  st.textContent='.amp-f{position:relative;cursor:pointer}'+
    '.amp-f img{cursor:pointer}'+
  '.amp-lb{position:fixed;inset:0;z-index:200;background:#1B1E25;display:none;align-items:center;justify-content:center;flex-direction:column;padding:4vh 4vw}'+
  '.amp-lb.on{display:flex}'+
  '.amp-lb img{max-width:100%;max-height:80vh;object-fit:contain;box-shadow:0 30px 80px rgba(0,0,0,.45);background:#222}'+
  '.amp-lb p{margin-top:1.1rem;color:#f5f0ea;font-family:var(--serif);font-size:1.3rem;letter-spacing:.01em;text-align:center;max-width:40ch}'+
  '.amp-lb p small{display:block;font-family:inherit;font-size:.62rem;letter-spacing:.26em;text-transform:uppercase;color:#c98a5a;margin-bottom:.35rem}'+
  '.amp-lb button{position:absolute;background:none;border:1px solid rgba(245,240,234,.35);color:#f5f0ea;width:50px;height:50px;border-radius:50%;font-size:1.5rem;line-height:1;cursor:pointer}'+
  '.amp-lb .x{top:3vh;right:3vw;font-size:1.3rem}.amp-lb .pv{left:2.5vw;top:50%;transform:translateY(-50%)}.amp-lb .nx{right:2.5vw;top:50%;transform:translateY(-50%)}'+
  '@media (max-width:700px){.amp-lb .pv,.amp-lb .nx{top:auto;bottom:3vh;transform:none}}';
  document.head.appendChild(st);
  var lb=document.createElement('div');lb.className='amp-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
  /* rótulos dos botões no idioma da página (<html lang>; as cópias -es/-en já vêm com lang="es"/"en") */
  var lg=(document.documentElement.lang||'pt').slice(0,2).toLowerCase();
  var R={pt:['Fechar','Anterior','Próxima'],es:['Cerrar','Anterior','Siguiente'],en:['Close','Previous','Next']}[lg==='es'||lg==='en'?lg:'pt'];
  lb.innerHTML='<img alt=""><p></p><button class="x" aria-label="'+R[0]+'">&#10005;</button><button class="pv" aria-label="'+R[1]+'">&#8249;</button><button class="nx" aria-label="'+R[2]+'">&#8250;</button>';
  document.body.appendChild(lb);
  var im=lb.querySelector('img'),cap=lb.querySelector('p'),i=0,volta=null;
  function legenda(img){
    var fc=img.closest('figure'); fc=fc&&fc.querySelector('figcaption'); cap.textContent='';
    if(!fc){ cap.textContent=img.alt; return; }
    var b=fc.querySelector('b'), tudo=fc.textContent.replace(/\s+/g,' ').trim();
    if(b){ var t=b.textContent.trim(), resto=tudo.replace(t,'').trim(), s=document.createElement('small'); s.textContent=t; cap.appendChild(s); cap.appendChild(document.createTextNode(resto)); }
    else cap.textContent=tudo;
  }
  function mostra(n){ i=(n+fotos.length)%fotos.length; var f=fotos[i]; im.src=f.currentSrc||f.src; im.alt=f.alt; legenda(f); }
  /* o Voltar do celular fecha a foto ampliada (window.rmVoltar) */
  var sair=null;
  function abre(n){ volta=document.activeElement; mostra(n); lb.classList.add('on'); document.documentElement.style.overflow='hidden'; lb.querySelector('.x').focus(); if(!sair) sair=window.rmVoltar(fecha); }
  function fecha(){ if(!lb.classList.contains('on')) return; lb.classList.remove('on'); document.documentElement.style.overflow=''; if(volta) volta.focus(); if(sair){ var s=sair; sair=null; s(); } }
  fotos.forEach(function(f,n){
    var w=f.closest('figure')||f.parentNode; w.classList.add('amp-f');
    f.setAttribute('role','button'); f.setAttribute('tabindex','0');
    f.addEventListener('click',function(){abre(n)});
    f.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); abre(n); } });
  });
  /* a legenda também responde ao toque: abre a primeira foto daquela figura */
  fotos.forEach(function(f,n){ var fg=f.closest('figure'), c=fg&&fg.querySelector('figcaption'); if(!c||c.ampOk) return; c.ampOk=1;
    c.addEventListener('click',function(e){ if(!e.target.closest('a,button')) abre(n); }); });
  lb.querySelector('.x').onclick=fecha; lb.querySelector('.pv').onclick=function(){mostra(i-1)}; lb.querySelector('.nx').onclick=function(){mostra(i+1)};
  lb.addEventListener('click',function(e){ if(e.target===lb) fecha(); });
  document.addEventListener('keydown',function(e){ if(!lb.classList.contains('on')) return; if(e.key==='Escape') fecha(); if(e.key==='ArrowLeft') mostra(i-1); if(e.key==='ArrowRight') mostra(i+1); });
  var x0=null; lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){ if(x0===null) return; var d=e.changedTouches[0].clientX-x0; if(Math.abs(d)>50) mostra(i+(d<0?1:-1)); x0=null; });
})();
