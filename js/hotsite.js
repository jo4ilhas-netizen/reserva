/* Página do corretor parceiro. Lê o corretor do link (?n=&f=&cr=) e mostra um empreendimento (window.HS_E) ou os dois. */
(function(){
  const E = window.EMPREENDIMENTOS, q = new URLSearchParams(location.search);
  const store = { get:k=>{try{return localStorage.getItem(k)}catch(e){return null}}, set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}} };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const COMERCIAL = { nome: "Comercial Reserva Mariscal", fone: (window.CONTATO && CONTATO.comercial) || "554797326550" };

  /* Corretor vem do link (?n=Nome&f=55DDDNUMERO&cr=CRECI). Sem link válido, usa o último salvo; sem nada, o comercial. */
  let b = null; const n = (q.get("n")||"").trim(), f = (q.get("f")||"").replace(/\D/g,""), cr = (q.get("cr")||"").trim().slice(0,20);
  if (n && f.length >= 12 && f.length <= 13) { b = { nome: n.slice(0,40), fone: f, creci: cr }; store.set("rm-corretor-x", JSON.stringify(b)); }
  else { try { b = JSON.parse(store.get("rm-corretor-x") || "null"); } catch(e) {} }
  const isB = !!b; if (!b) b = { nome: COMERCIAL.nome, fone: COMERCIAL.fone };
  const first = b.nome.split(" ")[0];
  /* Página de um empreendimento só (corretor-mariscal.html, corretor-araucaria.html) ou dos dois (corretor.html) */
  const pick = window.HS_E || q.get("e") || "";
  const ONE = (pick === "mariscal" || pick === "araucaria") ? pick : "";
  const NOME = ONE ? E[ONE].nome : "Reserva Mariscal e Reserva Araucária";
  document.title = (isB ? b.nome + " · " : "") + NOME;
  const MSG0 = "vi a sua página " + (ONE ? "do " + E[ONE].nome : "da Reserva Mariscal") + " e quero mais informações.";

  const siteUrl = (ONE ? ONE + ".html" : "index.html") + (isB ? "?n=" + encodeURIComponent(b.nome) + "&f=" + b.fone : "");
  document.getElementById("toSite").href = siteUrl; document.getElementById("ftSite").href = siteUrl;

  const wa = txt => window.open("https://wa.me/" + b.fone + "?text=" + encodeURIComponent(txt), "_blank", "noopener");
  const hi = isB ? "Olá " + first + ", " : "Olá, ";
  document.querySelectorAll("[data-wa]").forEach(x => x.onclick = () => wa(hi + MSG0));
  if (isB) document.getElementById("topWa").textContent = "Falar com " + first;

  /* Quais empreendimentos mostrar: ?e=mariscal, ?e=araucaria ou os dois */
  const keys = ONE ? [ONE] : ["araucaria", "mariscal"];
  const mob = matchMedia("(max-width:700px)").matches;
  const numFmt = v => String(v).replace(".", ",");
  const livres = k => E[k].unidades.filter(u => u.status === "disponivel" || u.status === "decorado");

  const HERO = {
    "": { pm: "img/hero-mariscal-poster-m.jpg?v=4", pd: "img/hero-mariscal-poster.jpg?v=4", vm: "video/hero-mariscal-m.mp4?v=4", vd: "video/hero-mariscal.mp4?v=4", alt: "Praia de Mariscal vista do alto",
          eye: "Mariscal e Canto Grande · Bombinhas · SC", h1: "Dois endereços perto do mar, <em>com quem conhece cada um.</em>" },
    mariscal: { pm: "img/hero-mariscal-poster-m.jpg?v=4", pd: "img/hero-mariscal-poster.jpg?v=4", vm: "video/hero-mariscal-m.mp4?v=4", vd: "video/hero-mariscal.mp4?v=4", alt: "Praia de Mariscal vista do alto",
          eye: "Reserva Mariscal · Praia de Mariscal · Bombinhas", h1: "Pronto para morar, <em>a 150 metros do mar.</em>" },
    araucaria: { pm: "img/hero-araucaria-poster-m.jpg?v=2", pd: "img/hero-araucaria-poster.jpg?v=1", vm: "video/hero-araucaria-m.mp4?v=2", vd: "video/hero-araucaria.mp4?v=1", alt: "Península do Canto Grande vista do alto, entre dois mares",
          eye: "Reserva Araucária · Canto Grande · Bombinhas", h1: "No Canto Grande, <em>entre dois mares.</em>" }
  }[ONE];
  const SEC = {
    "": ["Primeiro a obra, <em>depois a venda.</em>", "O Reserva Mariscal foi erguido com capital próprio e entregue com matrícula individual em cada unidade. O Reserva Araucária, no Canto Grande, tem incorporação registrada (R2-46.545) e patrimônio de afetação, que mantém o dinheiro da obra separado."],
    mariscal: ["Primeiro a obra, <em>depois a venda.</em>", "O Reserva Mariscal foi erguido com capital próprio e entregue com matrícula individual em cada unidade, a 150 metros da Praia de Mariscal."],
    araucaria: ["Obra registrada, <em>dinheiro protegido.</em>", "O Reserva Araucária tem incorporação registrada (R2-46.545) e patrimônio de afetação, que mantém o dinheiro da obra separado das outras contas da construtora."]
  }[ONE];

  let h = "";
  /* Abertura */
  h += `<section class="hs-hero hs-hero-${ONE || "geral"}">
    <img class="poster" src="${mob ? HERO.pm : HERO.pd}" alt="${HERO.alt}">
    ${HERO.vd ? `<video id="hv" muted playsinline loop preload="none" poster="${mob ? HERO.pm : HERO.pd}" aria-hidden="true"></video>` : ""}
    <div class="hs-in">
      <div>
        <p class="hs-eye">${HERO.eye}</p>
        <h1>${HERO.h1}</h1>
      </div>
      <div class="hs-card">
        <small>${isB ? "Seu corretor" : "Atendimento"}</small>
        <p class="nm">${esc(b.nome)}</p>
        <p class="cr">${b.creci ? "CRECI " + esc(b.creci) + " · " : ""}+${b.fone.slice(0,2)} (${b.fone.slice(2,4)}) ${b.fone.slice(4,-4)}-${b.fone.slice(-4)}</p>
        <div class="acts">
          <button class="hs-wa" type="button" id="cWa">Conversar no WhatsApp</button>
          <a class="hs-btn2" href="tel:+${b.fone}">Ligar</a>
          <button class="hs-btn2" type="button" id="vcf">Salvar contato</button>
        </div>
      </div>
    </div>
  </section>`;

  /* Empreendimentos */
  h += `<section class="hs-sec"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">${ONE ? "O empreendimento" : "Os empreendimentos"}</p>
    <h2>${SEC[0]}</h2>
    <p class="hs-lead">${SEC[1]}</p>
    ${keys.length > 1 ? `<div class="hs-tabs" role="tablist">${keys.map((k,i) => `<button type="button" data-k="${k}" class="${i?"":"on"}">${E[k].nome}</button>`).join("")}</div>` : ""}
    <div id="empBox"></div>
  </div></section>`;

  /* Unidades disponíveis */
  h += `<section class="hs-sec alt" id="unidades"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">Unidades disponíveis</p>
    <h2>Escolha a sua <em>e peça o valor.</em></h2>
    <p class="hs-lead">A lista é atualizada pela incorporadora. Valores e condições mudam ao longo da obra, por isso ${isB ? first : "a equipe"} manda a tabela do dia direto no seu WhatsApp.</p>
    <div id="unBox"></div>
    <div class="hs-tabela"><p>Quer a tabela completa, com todas as unidades, valores e formas de pagamento?</p><button class="hs-wa" type="button" id="tabWa">Pedir a tabela atualizada</button></div>
  </div></section>`;

  /* Galeria */
  h += `<section class="hs-sec"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">Galeria</p>
    <h2>Como é <em>por dentro.</em></h2>
    <div id="galBox"></div>
  </div></section>`;

  /* Vídeos escolhidos do empreendimento */
  h += `<section class="hs-sec alt" id="hsVid"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">Em vídeo</p>
    <h2>Veja antes <em>de vir.</em></h2>
    <div class="vgrid" id="vidBox"></div>
  </div></section>`;

  /* Andamento da obra (só Araucária) */
  h += `<section class="hs-sec" id="hsObra" hidden><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">Andamento da obra</p>
    <h2>A obra, <em>etapa por etapa.</em></h2>
    <div class="hs-obra" id="obraBox"></div>
    <div class="vgrid" id="obraVid"></div>
  </div></section>`;

  /* Depoimento de comprador */
  h += `<section class="hs-sec alt"><div class="hs-in">
    <p class="hs-eye" style="color:var(--copper)">Quem comprou conta</p>
    <div class="dq" style="border-bottom:0;margin-bottom:0">
      <blockquote class="dq-main"><p>“Visitamos muitos apartamentos, mas me apaixonei por este. O que mais gostei no Reserva foi a qualidade, diferente dos outros lugares que vimos.”</p></blockquote>
      <div class="dq-side">
        <blockquote><p>“A atenção foi espetacular. Fazer o negócio foi fácil, como se estivéssemos comprando na Argentina.”</p></blockquote>
        <p class="dq-who"><b>Elvis Damian Bubans</b><span>Comprador, de Misiones, Argentina</span></p>
        <button type="button" class="dq-play" id="dqPlay">Ver o depoimento em vídeo</button>
      </div>
    </div>
  </div></section>`;

  /* Localização */
  h += `<section class="hs-sec alt"><div class="hs-in hs-map">
    <div>
      <p class="hs-eye" style="color:var(--copper)">Localização</p>
      <h2 id="mapH"></h2>
      <p class="hs-lead" id="mapP" style="margin-bottom:0"></p>
      <a class="hs-wa go" id="mapGo" target="_blank" rel="noopener">Abrir no mapa</a>
    </div>
    <iframe id="mapF" loading="lazy" title="Mapa" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div></section>`;

  document.getElementById("hs").innerHTML = h;

  /* Catálogos em PDF. O do Mariscal entra quando houver versão sem o mapa de vagas e sem a página de condições. */
  const CAT = { araucaria: { pt: "docs/catalogo-reserva-araucaria.pdf", es: "docs/catalogo-reserva-araucaria-es.pdf" } };
  const prazo = { mariscal: "Pronto para morar · entregue em 2023", araucaria: "Em obras · entrega prevista para setembro de 2028" };
  const perto = { mariscal: "A 150 metros da Praia de Mariscal, cerca de 2 minutos a pé.", araucaria: "No Canto Grande, a 3 minutos a pé das praias dos dois lados da península." };

  const fotosDe = (D, u) => (D.fotos && D.fotos[u.un]) || (D.fotosTipo && D.fotosTipo[u.tipo]) || [];
  const lbx = document.getElementById("lbx"), lbS = document.getElementById("lbxS");
  let lbUn = null, lbD = null;
  function abrir(D, u) {
    const F = fotosDe(D, u); if (!F.length) return; lbUn = u; lbD = D;
    document.getElementById("lbxT").textContent = D.nome + " · " + u.un;
    lbS.innerHTML = F.map(f => `<figure><img src="${f[0]}" alt="${esc(f[1])}" loading="lazy"><figcaption>${esc(f[1])}</figcaption></figure>`).join("");
    lbx.hidden = false; document.body.style.overflow = "hidden"; lbS.scrollLeft = 0; cnt();
    window.rmTrack && rmTrack("ver_unidade", { unidade: u.un, empreendimento: D.nome, origem: "pagina_corretor" });
  }
  const cnt = () => { const n = lbS.children.length, i = Math.round(lbS.scrollLeft / (lbS.clientWidth || 1)); document.getElementById("lbxN").textContent = (i + 1) + " de " + n; };
  const fechar = () => { lbx.hidden = true; document.body.style.overflow = ""; };
  lbS.addEventListener("scroll", cnt, { passive: true });
  document.getElementById("lbxX").onclick = fechar;
  addEventListener("keydown", e => { if (lbx.hidden) return; if (e.key === "Escape") fechar(); if (e.key === "ArrowRight") lbS.scrollBy({ left: lbS.clientWidth, behavior: "smooth" }); if (e.key === "ArrowLeft") lbS.scrollBy({ left: -lbS.clientWidth, behavior: "smooth" }); });
  document.getElementById("lbxP").onclick = () => lbS.scrollBy({ left: -lbS.clientWidth, behavior: "smooth" });
  document.getElementById("lbxNx").onclick = () => lbS.scrollBy({ left: lbS.clientWidth, behavior: "smooth" });
  document.getElementById("lbxWa").onclick = () => wa(hi + "vi as fotos da unidade " + lbUn.un + " do " + lbD.nome + " na sua página. Pode me mandar o valor e as condições?");

  function show(k) {
    const D = E[k];
    document.querySelectorAll(".hs-tabs button").forEach(x => x.classList.toggle("on", x.dataset.k === k));
    document.getElementById("empBox").innerHTML = `<div class="hs-emp">
      <img class="cover" src="${D.hero}" alt="${esc(D.nome)}" loading="lazy">
      <div>
        <span class="hs-st">${prazo[k]}</span>
        <h3>${esc(D.nome)}</h3>
        <p class="hs-addr">${esc(D.endereco)}</p>
        <div class="hs-nums">${D.numeros.map(x => `<div><b>${x[0]}${x[1] ? "<small style='font-size:.5em'> " + x[1] + "</small>" : ""}</b><span>${esc(x[2])}</span></div>`).join("")}</div>
        <ul class="hs-dif">${D.diferenciais.slice(0,6).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        ${CAT[k] ? `<div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1.8rem"><a class="hs-wa" href="${CAT[k].pt}" target="_blank" rel="noopener" data-cat="${k}">Baixar o catálogo (PDF)</a>${CAT[k].es ? `<a class="hs-btn2" style="padding:.6rem 1.1rem" href="${CAT[k].es}" target="_blank" rel="noopener" data-cat="${k}-es">Catálogo en español</a>` : ""}</div>` : ""}
      </div></div>`;

    /* Espelho do prédio, como na página do empreendimento: toque numa unidade livre para ver o cartão dela */
    const L = livres(k);
    const andarNome = a => (D.andares && D.andares[a]) || (a == 1 ? "Térreo · garden" : a + "º andar");
    const cardU = u => `<div class="hs-u"><div class="n"><b>${u.un}</b>${u.status === "decorado" ? `<i class="dec">Decorado</i>` : `<i>Disponível</i>`}</div>
      <p>${/\d/.test(andarNome(u.andar)) ? esc(andarNome(u.andar)) + " · " : ""}${esc(u.tipo)}${/su[ií]te/i.test(u.tipo) || !(u.suites > 0) ? "" : " · " + u.suites + (u.suites > 1 ? " suítes" : " suíte")} · ${numFmt(u.priv.toFixed(2))} m² privativos${u.vagas ? " · " + u.vagas + (u.vagas > 1 ? " vagas" : " vaga") : ""}</p>
      <div class="bt">${fotosDe(D,u).length ? `<button type="button" data-ft="${u.un}">Ver fotos e planta</button>` : ""}<button type="button" data-un="${u.un}">Pedir valor desta unidade</button></div></div>`;
    const andares = [...new Set(D.unidades.map(u => u.andar))].sort((a, b) => b - a);
    const ST2 = { disponivel: "Disponível", decorado: "Decorado à venda", vendido: "Vendida", reservado: "Reservada" };
    document.getElementById("unBox").innerHTML = L.length ? `<p class="hs-cnt"><b>${L.length}</b> de ${D.unidades.length} unidades disponíveis. Toque numa unidade clara para ver os detalhes.</p>
      <div class="hs-esp"><div class="building">${andares.map(a => `<div class="floor"><div class="floor-label">${esc(andarNome(a))}</div><div class="units">${D.unidades.filter(u => u.andar === a).map(u => `<button type="button" class="unit ${u.status}" data-pick="${u.un}" ${u.status === "vendido" ? "disabled" : ""} aria-label="Unidade ${u.un}, ${ST2[u.status] || u.status}">${u.un}<small>${esc(/^\d/.test(u.tipo) ? u.tipo : u.tipo.split(" ")[0])}</small></button>`).join("")}</div></div>`).join("")}</div>
      <div class="legend"><span><i style="background:#fff;border:1px solid var(--navy)"></i>Disponível</span><span><i style="background:var(--copper)"></i>Decorado à venda</span><span><i style="background:#d9d4cc"></i>Vendida</span></div>
      <div id="unSel"></div></div>`
      : `<p class="hs-lead">No momento todas as unidades deste empreendimento estão vendidas. Fale com ${isB ? first : "a equipe"} para entrar na lista de revenda.</p>`;
    const pick = un => { const u = D.unidades.find(x => x.un === un); if (!u || u.status === "vendido") return;
      document.querySelectorAll("#unBox .unit").forEach(x => x.classList.toggle("sel", x.dataset.pick === un));
      const s = document.getElementById("unSel"); s.innerHTML = cardU(u);
      s.querySelector("[data-un]").onclick = () => wa(hi + "vi na sua página a unidade " + u.un + " do " + D.nome + ". Pode me mandar o valor e as condições?");
      const f = s.querySelector("[data-ft]"); if (f) f.onclick = () => abrir(D, u); };
    document.querySelectorAll("#unBox .unit").forEach(x => x.onclick = () => { pick(x.dataset.pick); if (mob) document.getElementById("unSel").scrollIntoView({ behavior: "smooth", block: "nearest" }); });
    if (L.length) pick((L.find(u => u.status === "decorado") || L[0]).un);
    document.getElementById("tabWa").onclick = () => wa(hi + "pode me mandar a tabela atualizada do " + D.nome + "?");

    document.getElementById("galBox").innerHTML = `<div class="hs-gal">${D.galeria.map(g => `<figure><img src="${g[0]}" alt="${esc(g[1])}" loading="lazy"><figcaption>${esc(g[1])}</figcaption></figure>`).join("")}</div>`;

    /* Vídeos: o botão depois do vídeo leva ao WhatsApp do corretor desta página */
    const V = window.VIDEOS || {}, todos = [].concat(V.mariscal || [], V.araucaria || [], V.obra || [], V.depo || []);
    const pega = f => todos.find(v => v.file === "video/" + f + ".mp4");
    const SEL = { mariscal: ["apt-302", "arquitetas-mariscal", "salao-gourmet", "mariscal-drone"],
                  araucaria: ["cibeli-arquiteta", "plantas-araucaria", "voo-arq", "construtor-araucaria"] };
    const cards = (box, L) => { box.innerHTML = L.map((v, i) => `<button class="vcard" data-i="${i}"><span class="vthumb"${v.poster ? ` style="background-image:url(${v.poster})"` : ""}><i></i></span><b>${esc(v.t)}</b><small>${esc(v.d || "")}</small></button>`).join("");
      box.onclick = e => { const c = e.target.closest(".vcard"); if (!c) return; const v = L[c.dataset.i]; window.openVideo && openVideo(Object.assign({}, v, { wa: v.t, waT: "Falar com " + (isB ? first : "o comercial") })); }; };
    cards(document.getElementById("vidBox"), SEL[k].map(pega).filter(Boolean));

    /* Andamento da obra do Araucária, com o percentual do cronograma e os vídeos das concretagens */
    const ob = document.getElementById("hsObra"), O = window.OBRA;
    ob.hidden = !(k === "araucaria" && O);
    if (!ob.hidden) {
      const pct = (O.curva.find(c => c[0] === O.atual) || [0, 0])[1];
      document.getElementById("obraBox").innerHTML = `<div class="hs-obra-n"><b>${numFmt(pct)}%</b><span>da obra concluída em ${esc(O.atual)}, segundo o cronograma físico. Entrega das chaves prevista para ${esc(O.chaves)}.</span></div>
        <p class="hs-lead">${esc(O.destaque)}</p>
        <ul class="hs-etapas">${O.etapas.map(e => `<li><span>${esc(e[0])}</span><i style="--p:${e[1] == null ? 50 : e[1]}%" class="${e[1] == null ? "and" : ""}"></i><small>${e[1] == null ? "em andamento" : e[1] + "%"} · ${esc(e[2])}</small></li>`).join("")}</ul>`;
      cards(document.getElementById("obraVid"), V.obra || []);
    }

    document.getElementById("mapH").innerHTML = esc(D.endereco.split("·")[0].trim()) + ` <em>${esc(k === "mariscal" ? "Mariscal" : "Canto Grande")}</em>`;
    document.getElementById("mapP").textContent = perto[k];
    document.getElementById("mapGo").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(D.mapa);
    document.getElementById("mapF").src = "https://www.google.com/maps?q=" + encodeURIComponent(D.mapa) + "&output=embed";
  }
  document.querySelectorAll(".hs-tabs button").forEach(x => x.onclick = () => show(x.dataset.k));
  show(keys[0]);

  document.getElementById("cWa").onclick = () => wa(hi + MSG0);
  document.getElementById("dqPlay").onclick = () => window.openVideo && openVideo({ file: "video/depoimento-cliente.mp4", t: "Depoimento · Elvis Bubans", vertical: true, wa: "o depoimento do Elvis", waT: "Falar com " + (isB ? first : "o comercial") });

  /* Salvar contato (vCard) */
  document.getElementById("vcf").onclick = () => {
    const v = ["BEGIN:VCARD","VERSION:3.0","FN:" + b.nome, "ORG:" + (isB ? "Corretor parceiro · Reserva Mariscal" : "Reserva Mariscal Empreendimentos"), "TEL;TYPE=CELL:+" + b.fone, b.creci ? "NOTE:CRECI " + b.creci : "", "URL:" + location.href, "END:VCARD"].filter(Boolean).join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([v], { type: "text/vcard" })); a.download = b.nome.replace(/[^\wÀ-ú ]/g,"") + ".vcf"; a.click();
  };

  /* Vídeo de abertura em loop, só se a conexão permitir */
  const hv = document.getElementById("hv"), cn = navigator.connection || {};
  if (hv && !cn.saveData && !/(^|-)(2g|3g)$/.test(cn.effectiveType || "") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hv.src = mob ? HERO.vm : HERO.vd; hv.play().catch(() => {});
  }

  /* Rodapé de acordo com a página */
  if (ONE) {
    document.getElementById("ftSite").textContent = "Ver a página completa do " + E[ONE].nome;
    if (ONE === "mariscal") document.querySelectorAll(".legal2 p").forEach(p => { p.innerHTML = p.innerHTML.replace(/ Reserva Araucária com incorporação registrada[^<]*/, ""); });
  }

  /* Botão do vídeo aberto pelo balão: a conversa vai para o corretor desta página */
  document.addEventListener("click", e => {
    const c = e.target.closest(".vcta"); if (!c) return;
    e.preventDefault(); e.stopPropagation();
    wa(hi + "assisti ao vídeo " + (c.dataset.wa ? "sobre " + c.dataset.wa + " " : "") + "na sua página e quero mais informações.");
  }, true);

  const top = document.getElementById("top");
  addEventListener("scroll", () => top.classList.toggle("solid", scrollY > innerHeight * .6), { passive: true });
})();
