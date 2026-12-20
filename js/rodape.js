/* Rodapé institucional, igual nas três páginas.
   Segue o idioma da página (atributo lang do <html>) e se refaz quando ele muda. */
(function(){
  const L = () => { const l=(document.documentElement.lang||"pt").slice(0,2); return l==="es"||l==="en"?l:"pt"; };
  const T = {
    pt:{hist:"Nossa história",buyC:"Comprar no Canto Grande",buyCS:"Guia e unidades disponíveis",cons:"A construtora",decoL:"Ver as unidades decoradas",slogan:"Seu refúgio para chamar de lar, <em>perto do mar.</em>",emps:"Empreendimentos",mar:"Reserva Mariscal",marS:"Pronto para morar",buy:"Comprar em Mariscal",buyS:"Guia e unidades disponíveis",ara:"Reserva Araucária",araS:"Em obras · entrega set/2028",deco:"Decorados",cob:"Cobertura 302",at:"Atendimento",wa:"WhatsApp comercial",mail:"E-mail",visita:"Agendar visita",parc:"Seja corretor parceiro",siga:"Siga",
      empresa:"Reserva Mariscal Empreendimentos",cnpj:"CNPJ",
      marL:"Rua Andaluzita, 439 · Praia de Mariscal, Bombinhas, SC · Matrícula 46.957",
      araL:"Av. Araucária, 192 · Canto Grande, Bombinhas, SC · Registro de incorporação R2-46.545 · Patrimônio de afetação",
      corretor:"Intermediação Jonatan Veríssimo · CRECI-SC 69362",
      aviso:"Imagens, perspectivas e decorados são ilustrativos. Móveis, objetos e itens de decoração não fazem parte da unidade, salvo quando previsto em contrato. Disponibilidade e condições sujeitas a alteração sem aviso prévio. O empreendimento Reserva Araucária está registrado no Registro de Imóveis sob o número R2-46.545.",
      dir:"Todos os direitos reservados."},
    es:{hist:"Nuestra historia",cons:"La constructora",decoL:"Ver las unidades decoradas",slogan:"Tu refugio para llamar hogar, <em>cerca del mar.</em>",emps:"Emprendimientos",mar:"Reserva Mariscal",marS:"Listo para vivir",buy:"Comprar en Mariscal",buyS:"Guía y unidades disponibles",ara:"Reserva Araucária",araS:"En obra · entrega sep/2028",deco:"Decorados",cob:"Penthouse 302",at:"Atención",wa:"WhatsApp comercial",mail:"Correo electrónico",visita:"Agendar visita",parc:"Corredor asociado",siga:"Síguenos",
      empresa:"Reserva Mariscal Empreendimentos",cnpj:"CNPJ",
      marL:"Rua Andaluzita, 439 · Playa de Mariscal, Bombinhas, SC · Matrícula 46.957",
      araL:"Av. Araucária, 192 · Canto Grande, Bombinhas, SC · Registro de incorporación R2-46.545 · Patrimonio de afectación",
      corretor:"Intermediación Jonatan Veríssimo · CRECI-SC 69362",
      aviso:"Imágenes, perspectivas y decorados son ilustrativos. Muebles, objetos y decoración no forman parte de la unidad, salvo lo previsto en contrato. Disponibilidad y condiciones sujetas a cambios sin previo aviso. Reserva Araucária está registrado en el Registro de Inmuebles bajo el número R2-46.545.",
      dir:"Todos los derechos reservados."},
    en:{hist:"Our story",cons:"The developer",decoL:"See the furnished units",slogan:"A place to call home, <em>close to the sea.</em>",emps:"Developments",mar:"Reserva Mariscal",marS:"Ready to move in",buy:"Buy in Mariscal",buyS:"Guide and available residences",ara:"Reserva Araucária",araS:"Under construction · Sep 2028",deco:"Show units",cob:"Penthouse 302",at:"Contact",wa:"Sales WhatsApp",mail:"Email",visita:"Book a visit",parc:"Partner brokers",siga:"Follow",
      empresa:"Reserva Mariscal Empreendimentos",cnpj:"CNPJ (company ID)",
      marL:"Rua Andaluzita, 439 · Mariscal Beach, Bombinhas, SC · Title 46.957",
      araL:"Av. Araucária, 192 · Canto Grande, Bombinhas, SC · Incorporation registry R2-46.545 · Ring-fenced project fund",
      corretor:"Broker Jonatan Veríssimo · CRECI-SC 69362",
      aviso:"Images, renderings and show units are illustrative. Furniture, objects and decoration are not part of the unit unless stated in the contract. Availability and terms may change without notice. Reserva Araucária is filed at the Property Registry under number R2-46.545.",
      dir:"All rights reserved."}
  };
  const home = /index\.html$|\/$/.test(location.pathname) ? "" : "index.html";
  function render(){
    const f=document.querySelector("footer"); if(!f) return; const t=T[L()];
    f.className="ft";
    f.innerHTML=`
    <div class="wrap ft-top">
      <div class="ft-brand"><div class="ft-wm">Reserva Mariscal<small>Empreendimentos</small></div><p>${t.slogan}</p>
        <a class="ft-ig" href="https://www.instagram.com/reservamariscal" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>@reservamariscal</a>
        <a class="ft-ig" href="https://www.youtube.com/@ReservaMariscal" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/></svg>YouTube</a></div>
      <nav><h5 aria-level="2">${t.emps}</h5><a href="mariscal.html">${t.mar}<small>${t.marS}</small></a><a href="comprar-apartamento-mariscal.html">${t.buy}<small>${t.buyS}</small></a><a href="araucaria.html">${t.ara}<small>${t.araS}</small></a>${t.buyC?`<a href="comprar-apartamento-canto-grande.html">${t.buyC}<small>${t.buyCS}</small></a>`:""}<a href="construtora.html">${t.cons}</a></nav>
      <nav><h5 aria-level="2">${t.deco}</h5><a href="${home}#decorados">${t.decoL}</a><a href="https://www.instagram.com/4elementosoficial" target="_blank" rel="noopener">4 Elementos<small>@4elementosoficial</small></a></nav>
      <nav><h5 aria-level="2">${t.at}</h5><a href="#" data-wa>${t.wa}<small>(47) 99732-6550</small></a><a href="mailto:contato@reservamariscal.com.br">${t.mail}<small>contato@reservamariscal.com.br</small></a><a href="#" data-wa>${t.visita}</a><a href="${home}#corretor">${t.parc}</a></nav>
    </div>
    <div class="wrap ft-legal">
      <p>${t.empresa} · ${t.cnpj} 40.059.576/0001-49</p>
      <p class="ft-aviso">${t.aviso}</p>
      <p class="ft-copy">© ${new Date().getFullYear()} ${t.empresa}. ${t.dir} · <a href="politica-de-privacidade.html">${{pt:"Política de privacidade",es:"Política de privacidad",en:"Privacy policy"}[L()]}</a> · <a href="#" onclick="try{localStorage.removeItem('rm-consent2')}catch(e){};location.reload();return false">${{pt:"Preferências de cookies",es:"Preferencias de cookies",en:"Cookie settings"}[L()]}</a></p>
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
