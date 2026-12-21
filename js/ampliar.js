/* Fotos que abrem grandes ao tocar, com a legenda delas e setas entre uma e outra.
   Uso: <script src="js/ampliar.js" data-sel=".aerial figure img, .laz figure img"></script> */
(function(){
  var me=document.currentScript, sel=me&&me.getAttribute('data-sel'); if(!sel) return;
  var fotos=[].slice.call(document.querySelectorAll(sel)); if(!fotos.length) return;
  var st=document.createElement('style');
  st.textContent='.amp-f{position:relative;cursor:zoom-in}'+
  '.amp-f::after{content:"";position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:50%;z-index:2;background:rgba(255,253,249,.92) url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%231B2A4A\' stroke-width=\'1.4\'%3E%3Cpath d=\'M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7\'/%3E%3C/svg%3E") center/15px no-repeat;opacity:.88;transition:opacity .4s;pointer-events:none}'+
  '.amp-f:hover::after{opacity:1}.amp-f img{cursor:zoom-in}'+
  '.amp-lb{position:fixed;inset:0;z-index:200;background:rgba(14,19,30,.97);display:none;align-items:center;justify-content:center;flex-direction:column;padding:4vh 4vw}'+
  '.amp-lb.on{display:flex}'+
  '.amp-lb img{max-width:100%;max-height:80vh;object-fit:contain;box-shadow:0 30px 80px rgba(0,0,0,.45);background:#222}'+
  '.amp-lb p{margin-top:1.1rem;color:#f5f0ea;font-family:var(--serif);font-size:1.3rem;letter-spacing:.01em;text-align:center;max-width:40ch}'+
  '.amp-lb p small{display:block;font-family:inherit;font-size:.62rem;letter-spacing:.26em;text-transform:uppercase;color:#c98a5a;margin-bottom:.35rem}'+
  '.amp-lb button{position:absolute;background:none;border:1px solid rgba(245,240,234,.35);color:#f5f0ea;width:50px;height:50px;border-radius:50%;font-size:1.5rem;line-height:1;cursor:pointer}'+
  '.amp-lb .x{top:3vh;right:3vw;font-size:1.3rem}.amp-lb .pv{left:2.5vw;top:50%;transform:translateY(-50%)}.amp-lb .nx{right:2.5vw;top:50%;transform:translateY(-50%)}'+
  '@media (max-width:700px){.amp-lb .pv,.amp-lb .nx{top:auto;bottom:3vh;transform:none}}';
  document.head.appendChild(st);
  var lb=document.createElement('div');lb.className='amp-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
  lb.innerHTML='<img alt=""><p></p><button class="x" aria-label="Fechar">&#10005;</button><button class="pv" aria-label="Anterior">&#8249;</button><button class="nx" aria-label="Próxima">&#8250;</button>';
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
  function abre(n){ volta=document.activeElement; mostra(n); lb.classList.add('on'); document.documentElement.style.overflow='hidden'; lb.querySelector('.x').focus(); }
  function fecha(){ lb.classList.remove('on'); document.documentElement.style.overflow=''; if(volta) volta.focus(); }
  fotos.forEach(function(f,n){
    var w=f.closest('figure')||f.parentNode; w.classList.add('amp-f');
    f.setAttribute('role','button'); f.setAttribute('tabindex','0');
    f.addEventListener('click',function(){abre(n)});
    f.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); abre(n); } });
  });
  lb.querySelector('.x').onclick=fecha; lb.querySelector('.pv').onclick=function(){mostra(i-1)}; lb.querySelector('.nx').onclick=function(){mostra(i+1)};
  lb.addEventListener('click',function(e){ if(e.target===lb) fecha(); });
  document.addEventListener('keydown',function(e){ if(!lb.classList.contains('on')) return; if(e.key==='Escape') fecha(); if(e.key==='ArrowLeft') mostra(i-1); if(e.key==='ArrowRight') mostra(i+1); });
  var x0=null; lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){ if(x0===null) return; var d=e.changedTouches[0].clientX-x0; if(Math.abs(d)>50) mostra(i+(d<0?1:-1)); x0=null; });
})();
