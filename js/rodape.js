/* Rodapé institucional, igual nas três páginas.
   Segue o idioma da página (atributo lang do <html>) e se refaz quando ele muda. */
(function(){
  const L = () => { const l=(document.documentElement.lang||"pt").slice(0,2); return l==="es"||l==="en"?l:"pt"; };
  const T = {
    pt:{hist:"Nossa história",buyC:"Comprar no Canto Grande",buyCS:"Guia e unidades disponíveis",moc:"Mariscal ou Canto Grande?",npl:"Comprar na planta é seguro?",cons:"A construtora",decoL:"Ver as unidades decoradas",slogan:"Seu refúgio para chamar de lar, <em>perto do mar.</em>",emps:"Empreendimentos",mar:"Reserva Mariscal",marS:"Pronto para morar",buy:"Comprar em Mariscal",buyS:"Guia e unidades disponíveis",ara:"Reserva Araucária",araS:"Em obras · entrega set/2028",deco:"Decorados",cob:"Cobertura 302",at:"Atendimento",wa:"WhatsApp comercial",mail:"E-mail",visita:"Agendar visita",parc:"Seja corretor parceiro",siga:"Siga",
      empresa:"Reserva Mariscal Empreendimentos",cnpj:"CNPJ",
      marL:"Rua Andaluzita, 439 · Praia de Mariscal, Bombinhas, SC · Matrícula 46.957",
      araL:"Av. Araucária, 192 · Canto Grande, Bombinhas, SC · Registro de incorporação R2-46.545 · Patrimônio de afetação",
      corretor:"Intermediação Jonatan Veríssimo · CRECI-SC 69362",
      aviso:"Imagens, perspectivas e decorados são ilustrativos. Móveis, objetos e itens de decoração não fazem parte da unidade, salvo quando previsto em contrato. Disponibilidade e condições sujeitas a alteração sem aviso prévio. O empreendimento Reserva Araucária está registrado no Registro de Imóveis sob o número <span style='white-space:nowrap'>R2-46.545</span>.",
      dir:"Todos os direitos reservados."},
    es:{hist:"Nuestra historia",arg:"Comprar siendo argentino",argS:"Guía paso a paso",cons:"La constructora",decoL:"Ver las unidades decoradas",slogan:"Tu refugio para llamar hogar, <em>cerca del mar.</em>",emps:"Emprendimientos",mar:"Reserva Mariscal",marS:"Listo para vivir",buy:"Comprar en Mariscal",buyS:"Guía y unidades disponibles",ara:"Reserva Araucária",araS:"En obra · entrega sep/2028",deco:"Decorados",cob:"Penthouse 302",at:"Atención",wa:"WhatsApp comercial",mail:"Correo electrónico",visita:"Agendar visita",parc:"Corredor asociado",siga:"Síguenos",
      empresa:"Reserva Mariscal Empreendimentos",cnpj:"CNPJ",
      marL:"Rua Andaluzita, 439 · Playa de Mariscal, Bombinhas, SC · Matrícula 46.957",
      araL:"Av. Araucária, 192 · Canto Grande, Bombinhas, SC · Registro de incorporación R2-46.545 · Patrimonio de afectación",
      corretor:"Intermediación Jonatan Veríssimo · CRECI-SC 69362",
      aviso:"Imágenes, perspectivas y decorados son ilustrativos. Muebles, objetos y decoración no forman parte de la unidad, salvo lo previsto en contrato. Disponibilidad y condiciones sujetas a cambios sin previo aviso. Reserva Araucária está registrado en el Registro de Inmuebles bajo el número <span style='white-space:nowrap'>R2-46.545</span>.",
      dir:"Todos los derechos reservados."},
    en:{hist:"Our story",cons:"The developer",decoL:"See the furnished units",slogan:"A place to call home, <em>close to the sea.</em>",emps:"Developments",mar:"Reserva Mariscal",marS:"Ready to move in",buy:"Buy in Mariscal",buyS:"Guide and available residences",ara:"Reserva Araucária",araS:"Under construction · Sep 2028",deco:"Show units",cob:"Penthouse 302",at:"Contact",wa:"Sales WhatsApp",mail:"Email",visita:"Book a visit",parc:"Partner brokers",siga:"Follow",
      empresa:"Reserva Mariscal Empreendimentos",cnpj:"CNPJ (company ID)",
      marL:"Rua Andaluzita, 439 · Mariscal Beach, Bombinhas, SC · Title 46.957",
      araL:"Av. Araucária, 192 · Canto Grande, Bombinhas, SC · Development registration R2-46.545 · Ring-fenced project fund",
      corretor:"Broker Jonatan Veríssimo · CRECI-SC 69362",
      aviso:"Images, renderings and show units are illustrative. Furniture, objects and decoration are not part of the unit unless stated in the contract. Availability and terms may change without notice. Reserva Araucária is filed at the Property Registry under number <span style='white-space:nowrap'>R2-46.545</span>.",
      dir:"All rights reserved."}
  };
  const home = /index\.html$|\/$/.test(location.pathname) ? "" : "index.html";
  /* política de privacidade no idioma da página (politica-de-privacidade-es.html, -en.html) */
  const POL = () => L()==="pt" ? "politica-de-privacidade.html" : "politica-de-privacidade-"+L()+".html";
  /* links para a política montados por outros scripts (aviso de cookies do medicao.js, formulários) também seguem o idioma.
     Link com hreflang (ex.: "versão original em português" na própria política) fica como está. */
  const polFix = e => { const a=e.target.closest&&e.target.closest("a[href]"); if(!a||a.hasAttribute("hreflang")) return; const h=a.getAttribute("href"), m=/^(\/?)politica-de-privacidade(?:-(?:es|en))?\.html(#.*)?$/.exec(h||""); if(m){ const n=m[1]+POL()+(m[2]||""); if(n!==h) a.setAttribute("href",n); } };
  ["mouseover","focusin","touchstart","click"].forEach(ev=>document.addEventListener(ev,polFix,{capture:true,passive:true}));
  /* "Acessibilidade" no Atendimento: abre o painel de js/acessibilidade.js (no celular a aba lateral sai da tela).
     Só aparece nas páginas que carregam o acessibilidade.js. */
  const A11Y = {pt:"Acessibilidade",es:"Accesibilidad",en:"Accessibility"};
  const temA11y = () => !!document.querySelector('script[src*="acessibilidade.js"]');
  function render(){
    const f=document.querySelector("footer"); if(!f) return; const t=T[L()];
    f.className="ft";
    f.innerHTML=`
    <div class="wrap ft-top">
      <div class="ft-brand"><div class="ft-wm">Reserva Mariscal<small>${{pt:"Empreendimentos",es:"Emprendimientos",en:"Residences"}[L()]}</small></div><p>${t.slogan}</p>
        <a class="ft-ig" href="https://www.instagram.com/reservamariscal" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>@reservamariscal</a>
        <a class="ft-ig" href="https://www.youtube.com/@ReservaMariscal" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/></svg>YouTube</a></div>
      <nav><h5 aria-level="2">${t.emps}</h5><a href="mariscal.html">${t.mar}<small>${t.marS}</small></a><a href="por-que-mariscal.html#comprar">${t.buy}<small>${t.buyS}</small></a><a href="araucaria.html">${t.ara}<small>${t.araS}</small></a>${t.buyC?`<a href="comprar-apartamento-canto-grande.html">${t.buyC}<small>${t.buyCS}</small></a>`:""}${t.moc?`<a href="mariscal-ou-canto-grande.html">${t.moc}</a><a href="comprar-apartamento-na-planta.html">${t.npl}</a>`:""}${t.arg?`<a href="comprar-en-bombinhas-siendo-argentino.html">${t.arg}<small>${t.argS}</small></a>`:""}<a href="construtora.html">${t.cons}</a></nav>
      <nav><h5 aria-level="2">${t.deco}</h5><a href="${home}#decorados">${t.decoL}</a><a href="https://www.instagram.com/4elementosoficial" target="_blank" rel="noopener">4 Elementos<small>@4elementosoficial</small></a></nav>
      <nav><h5 aria-level="2">${t.at}</h5><a href="#" data-wa>${t.wa}<small>(47) 99732-6550</small></a><a href="mailto:contato@reservamariscal.com.br">${t.mail}<small>contato@reservamariscal.com.br</small></a><a href="#" data-wa>${t.visita}</a><a href="${home}#corretor">${t.parc}</a>${temA11y()?`<button type="button" class="ft-a11y" data-a11y-abre aria-haspopup="dialog">${A11Y[L()]}</button>`:""}</nav>
    </div>
    <div class="wrap ft-legal">
      <p>${t.empresa} · ${t.cnpj} 40.059.576/0001-49</p>
      <p class="ft-aviso">${t.aviso}</p>
      <p class="ft-copy">© ${new Date().getFullYear()} ${t.empresa}. ${t.dir} · <a href="${POL()}">${{pt:"Política de privacidade",es:"Política de privacidad",en:"Privacy policy"}[L()]}</a> · <a href="#" onclick="try{localStorage.removeItem('rm-consent2')}catch(e){};location.reload();return false">${{pt:"Preferências de cookies",es:"Preferencias de cookies",en:"Cookie settings"}[L()]}</a></p>
    </div>`;
  }
  render();
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();

/* Fotos: começa a baixar cerca de duas telas antes de a pessoa chegar nelas, sem mexer na qualidade.
   Só depois que a capa carregou, para a foto e o título do topo aparecerem primeiro. */
(function(){
  if(!("IntersectionObserver" in window)) return;
  function go(){
  var imgs=[].slice.call(document.querySelectorAll('img[loading="lazy"]'));
  if(!imgs.length) return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ e.target.loading="eager"; io.unobserve(e.target); } });},{rootMargin:"200% 0px 200% 0px"});
  imgs.forEach(function(i){io.observe(i)});
  }
  if(document.readyState==="complete") go(); else addEventListener("load",go,{once:true});
})();

/* Fotos que andam com a rolagem: plano B para navegador sem animation-timeline (Firefox, iPhone antes do iOS 26).
   Lá a foto entra um pouco ampliada e assenta devagar quando aparece na tela (classe .vivo).
   A lista é a mesma do bloco "Movimento das fotos" no fim de css/site.css: mudou lá, muda aqui. */
(function(){
  if(!window.CSS || !CSS.supports || CSS.supports("animation-timeline","view()")) return;
  var SEL=".tz-ph img,.rm-mar>img,.amb-ph img,.loc-foto img,.ara-mata>img,.bb-numph img,.cap-hero img,.ph-in img,.aerial img,.u-foto img,.cg-foto img,.sb-ph .sb-bg";
  var fotos=[].slice.call(document.querySelectorAll(SEL));
  if(!fotos.length) return;
  if(!("IntersectionObserver" in window)){ fotos.forEach(function(i){ i.classList.add("vivo"); }); return; }
  var fo=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("vivo"); fo.unobserve(e.target); } });},{threshold:.25});
  fotos.forEach(function(i){fo.observe(i)});
})();

/* Faixas de arrastar para o lado (só no celular; o visual está no bloco "Faixas" no fim de css/site.css).
   Toda lista com a classe .faixa ganha embaixo o contador "01 / 09" em cobre, que acompanha o cartão que está na tela.
   Quem monta a lista por script (diario-obra.js, unidade.js) põe a classe antes; este arquivo roda depois (defer).
   No computador o contador fica escondido pelo CSS e a lista segue como sempre. */
(function(){
  var faixas=[].slice.call(document.querySelectorAll(".faixa"));
  if(!faixas.length) return;
  var cel=window.matchMedia?matchMedia("(max-width:899px)"):{matches:false};
  var d2=function(n){ return (n<10?"0":"")+n; };
  faixas.forEach(function(lista){
    var itens=[].slice.call(lista.children), tot=itens.length;
    if(tot<2) return;
    var p=document.createElement("p"); p.className="car-n"; p.setAttribute("aria-hidden","true");
    var atual=-1, pinta=function(i){ if(i===atual) return; atual=i; p.innerHTML="<b>"+d2(i+1)+"</b> / "+d2(tot); };
    pinta(0);
    lista.parentNode.insertBefore(p,lista.nextSibling);
    if(!("IntersectionObserver" in window)) return;
    /* o próximo e o seguinte já começam a baixar, para o arrasto não mostrar cartão vazio (o arquivo é o mesmo, sem perda) */
    var adianta=function(i){ [i+1,i+2].forEach(function(j){ var it=itens[j]; if(it) [].forEach.call(it.querySelectorAll('img[loading="lazy"]'),function(im){ im.loading="eager"; }); }); };
    var R=[];
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ R[itens.indexOf(e.target)]=e.intersectionRatio; });
      var m=0; for(var i=1;i<tot;i++) if((R[i]||0)>(R[m]||0)) m=i;
      if((R[m]||0)>=.6){ pinta(m); if(cel.matches) adianta(m); }
    },{root:lista,threshold:[0,.25,.5,.6,.75,.9,1]});
    itens.forEach(function(it){ io.observe(it); });
    /* No celular os cartões da faixa aparecem juntos quando ela chega na tela. Os que estão à direita, fora da tela,
       não esperam a vez: se esperassem, entrariam vazios ao arrastar. No computador vale a entrada normal de cada um. */
    var vista=new IntersectionObserver(function(es){
      if(!es[0].isIntersecting||!cel.matches) return;
      itens.forEach(function(it){ it.classList.add("in"); }); vista.disconnect();
    },{rootMargin:"0px 0px -6% 0px"});
    vista.observe(lista);
  });
})();

/* Faixas, planta da unidade e faixa de atalhos: arrastar para a direita com a lista já no começo não vira o gesto de
   Voltar do navegador (a pessoa sairia da página). Só esse caso é segurado; arrastar para o outro lado e rolar a página
   para cima e para baixo seguem normais. A página inteira tem a mesma proteção pelo CSS (overscroll-behavior-x, css/site.css). */
(function(){
  var els=document.querySelectorAll(".faixa,.u-pl-in,.subnav");
  [].forEach.call(els,function(el){
    var x0=0, y0=0;
    el.addEventListener("touchstart",function(e){ x0=e.touches[0].clientX; y0=e.touches[0].clientY; },{passive:true});
    el.addEventListener("touchmove",function(e){
      if(!e.cancelable||e.touches.length>1) return;
      var dx=e.touches[0].clientX-x0, dy=e.touches[0].clientY-y0;
      if(dx>0&&Math.abs(dx)>Math.abs(dy)&&el.scrollLeft<=0) e.preventDefault();
    },{passive:false});
  });
})();
