/* Medição de acessos (Google Analytics 4 + Microsoft Clarity + Pixel da Meta), dentro da LGPD.
   Enquanto os dois códigos abaixo estiverem vazios, nada é carregado e nenhum aviso aparece.
   Para ligar: crie as contas, cole os códigos aqui e publique.
   GA4: código no formato G-XXXXXXXXXX  |  Clarity: código de 10 letras/números do projeto. */
window.MEDICAO = { ga4: "G-LM8BD1297M", clarity: "zs3l1i8mn1", meta: "2244777206409823" };

(function () {
  const M = window.MEDICAO;
  if (!M.ga4 && !M.clarity) return;
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { window.rmTrack = function () {}; return; }

  const KEY = "rm-consent2"; /* v2 inclui a opção de anúncios (Pixel da Meta) */
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const set = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const L = (document.documentElement.lang || "pt").slice(0, 2);
  const T = {
    /* no celular o trecho .c-det fica guardado em Preferências, para a faixa caber em duas linhas */
    pt: ["Usamos cookies para medir as visitas e mostrar nossos anúncios<span class=\"c-det\"> a quem já conhece o site</span>. Nenhum dado é vendido.", "Aceitar", "Recusar"],
    es: ["Usamos cookies para medir las visitas y mostrar nuestros anuncios<span class=\"c-det\"> a quien ya conoce el sitio</span>. Ningún dato se vende.", "Aceptar", "Rechazar"],
    en: ["We use cookies to measure visits and show our ads<span class=\"c-det\"> to people who already know the site</span>. No data is sold.", "Accept", "Decline"]
  }[L] || null;

  function load(o) {
    o = o || { ga: 1, cl: 1, ad: 1 };
    if (M.ga4 && o.ga) {
      const s = document.createElement("script"); s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + M.ga4; document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag("js", new Date()); gtag("config", M.ga4, { anonymize_ip: true });
    }
    if (M.clarity && o.cl) {
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(window, document, "clarity", "script", M.clarity);
    }
    if (M.meta && o.ad) {
      (function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
        t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", M.meta); fbq("track", "PageView");
    }
  }

  /* Eventos que importam para o comercial. Nos links de corretor (?n=Nome) o nome vai junto, para saber quem gera contato. */
  const CORR = ((new URLSearchParams(location.search).get("n")) || "").trim().slice(0, 40) || "direto";
  window.rmTrack = function (name, data) {
    try {
      data = Object.assign({ corretor: CORR }, data || {});
      if (window.gtag) gtag("event", name, data || {});
      if (window.clarity) clarity("event", name);
      if (window.fbq) {
        if (name === "whatsapp") fbq("track", "Contact", { content_name: data.pagina || "", content_category: data.corretor });
        else if (name === "ver_unidade") fbq("track", "ViewContent", { content_name: (data.empreendimento || "") + " " + (data.unidade || "") });
        else fbq("trackCustom", name, data || {});
      }
    } catch (e) {}
  };
  const UN = document.body && document.body.dataset.un ? { unidade: document.body.dataset.un, empreendimento: document.body.dataset.emp } : {};
  const origOpen = window.open;
  /* Quem chega pelo anúncio do Google leva a marca "(guía G)" na mensagem, só para o WhatsApp do comercial (nunca para o do corretor). Vale só nesta aba. */
  const ANUNCIO = (() => { try { const q = new URLSearchParams(location.search); if (q.get("utm_source") === "google" && q.get("utm_medium") === "cpc") sessionStorage.setItem("rm-g", "1"); return sessionStorage.getItem("rm-g") === "1"; } catch (e) { return false; } })();
  window.open = function (url, alvo, op) {
    if (ANUNCIO && typeof url === "string" && /wa\.me\/554797326550\?text=/.test(url)) url += encodeURIComponent(" (guía G)");
    if (typeof url === "string" && /wa\.me|whatsapp\.com/.test(url)) {
      const txt = decodeURIComponent((url.split("text=")[1] || "")).slice(0, 100);
      rmTrack("whatsapp", Object.assign({ pagina: location.pathname.split("/").pop() || "index.html", mensagem: txt }, UN));
    }
    return origOpen.call(window, url, alvo, op);
  };
  // Página própria de unidade: o contato e a visita levam o número da unidade (relatórios e anúncios sabem qual unidade gera procura)
  if (UN.unidade) rmTrack("ver_unidade", UN);
  const pag = () => (location.pathname.split("/").pop() || "index.html").replace(".html", "");
  document.addEventListener("click", e => {
    const t = e.target;
    const a = t.closest("a[href*='#espelho'], .emp-go");
    if (a) rmTrack("escolher_unidade", { destino: a.getAttribute("href") });
    const u = t.closest("[data-un]");
    if (u) rmTrack("ver_unidade", { unidade: u.dataset.un, empreendimento: pag() });
    const tel = t.closest("a[href^='tel:']");
    if (tel) rmTrack("ligar", { pagina: pag() });
    const vc = t.closest("button");
    if (vc && /contato|contacto|contact/i.test(vc.textContent) && /salvar|guardar|save/i.test(vc.textContent)) rmTrack("salvar_contato", { pagina: pag() });
    const yt = t.closest("a[href*='youtube.com/@']");
    if (yt) rmTrack("youtube", { canal: "ReservaMariscal" });
    const ig = t.closest("a[href*='instagram.com']");
    if (ig) rmTrack("instagram", { perfil: ig.getAttribute("href").split("instagram.com/")[1] || "" });
    const lg = t.closest("[data-lang]");
    if (lg) rmTrack("idioma", { idioma: lg.dataset.lang });
    const vb = t.closest(".vbub");
    if (vb && t.closest(".vb-open")) rmTrack("balao_video", { balao: vb.dataset.id, pagina: pag() });
  });
  document.addEventListener("play", e => {
    if (e.target.tagName === "VIDEO") rmTrack("video", { arquivo: (e.target.currentSrc || "").split("/").pop() });
  }, true);

  const c = get();
  if (c && c !== "nao") { load({ ga: /ga/.test(c), cl: /cl/.test(c), ad: /ad/.test(c) }); return; }
  if (c === "nao" || !T) return;
  const P = {
    pt: ["Preferências", "Medição de visitas", "Google Analytics. Conta visitas, páginas e cliques, sem identificar você.", "Mapa de cliques", "Microsoft Clarity. Mostra onde as pessoas clicam e rolam a página, de forma anônima.", "Salvar escolha", "Anúncios", "Pixel da Meta. Permite mostrar nossos anúncios no Instagram e no Facebook para quem visitou o site."],
    es: ["Preferencias", "Medición de visitas", "Google Analytics. Cuenta visitas, páginas y clics, sin identificarte.", "Mapa de clics", "Microsoft Clarity. Muestra dónde se hace clic y cómo se recorre la página, de forma anónima.", "Guardar", "Anuncios", "Píxel de Meta. Permite mostrar nuestros anuncios en Instagram y Facebook a quien visitó el sitio."],
    en: ["Preferences", "Visit analytics", "Google Analytics. Counts visits, pages and clicks without identifying you.", "Click map", "Microsoft Clarity. Shows where people click and scroll, anonymously.", "Save choice", "Ads", "Meta Pixel. Lets us show our ads on Instagram and Facebook to people who visited the site."]
  }[L];

  const bar = document.createElement("div");
  bar.className = "consent";
  bar.innerHTML = `<p>${T[0]} <a href="politica-de-privacidade.html" style="color:inherit;text-decoration:underline">${{pt:"Política de privacidade",es:"Política de privacidad",en:"Privacy policy"}[L]}</a></p><div class="c-pref" hidden><label><input type="checkbox" id="cGa" checked><span><b>${P[1]}</b> ${P[2]}</span></label><label><input type="checkbox" id="cCl" checked><span><b>${P[3]}</b> ${P[4]}</span></label><label><input type="checkbox" id="cAd" checked><span><b>${P[6]}</b> ${P[7]}</span></label></div><div class="c-btns"><button class="c-no">${T[2]}</button><button class="c-more">${P[0]}</button><button class="c-yes">${T[1]}</button></div>`;
  bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Cookies");
  document.body.appendChild(bar);
  /* altura da faixa em --consent-h: a bolinha do WhatsApp (css/site.css) fica logo acima enquanto a faixa está na tela */
  const raiz = document.documentElement, mede = () => raiz.style.setProperty("--consent-h", bar.offsetHeight + "px");
  const ro = window.ResizeObserver ? new ResizeObserver(mede) : null;
  mede(); if (ro) ro.observe(bar);
  const fecha = () => { if (ro) ro.disconnect(); bar.remove(); raiz.style.removeProperty("--consent-h"); };
  bar.querySelector(".c-yes").onclick = () => { set("ga,cl,ad"); fecha(); load(); };
  bar.querySelector(".c-no").onclick = () => { set("nao"); fecha(); };
  const more = bar.querySelector(".c-more"), pref = bar.querySelector(".c-pref");
  more.onclick = () => {
    if (pref.hidden) { pref.hidden = false; bar.classList.add("open"); more.textContent = P[5]; return; }
    const ga = bar.querySelector("#cGa").checked, cl = bar.querySelector("#cCl").checked, ad = bar.querySelector("#cAd").checked;
    const v = [ga && "ga", cl && "cl", ad && "ad"].filter(Boolean).join(",");
    set(v || "nao"); fecha(); if (v) load({ ga, cl, ad });
  };
})();
