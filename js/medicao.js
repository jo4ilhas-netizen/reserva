/* Medição de acessos (Google Analytics 4 + Microsoft Clarity), dentro da LGPD.
   Enquanto os dois códigos abaixo estiverem vazios, nada é carregado e nenhum aviso aparece.
   Para ligar: crie as contas, cole os códigos aqui e publique.
   GA4: código no formato G-XXXXXXXXXX  |  Clarity: código de 10 letras/números do projeto. */
window.MEDICAO = { ga4: "G-LM8BD1297M", clarity: "zs3l1i8mn1" };

(function () {
  const M = window.MEDICAO;
  if (!M.ga4 && !M.clarity) return;
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { window.rmTrack = function () {}; return; }

  const KEY = "rm-consent";
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const set = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const L = (document.documentElement.lang || "pt").slice(0, 2);
  const T = {
    pt: ["Usamos cookies de medição para saber quantas pessoas visitam o site e o que mais interessa. Nenhum dado é vendido.", "Aceitar", "Recusar"],
    es: ["Usamos cookies de medición para saber cuántas personas visitan el sitio y qué les interesa. Ningún dato se vende.", "Aceptar", "Rechazar"],
    en: ["We use analytics cookies to learn how many people visit the site and what interests them. No data is sold.", "Accept", "Decline"]
  }[L] || null;

  function load(o) {
    o = o || { ga: 1, cl: 1 };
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
  }

  /* Eventos que importam para o comercial */
  window.rmTrack = function (name, data) {
    try {
      if (window.gtag) gtag("event", name, data || {});
      if (window.clarity) clarity("event", name);
    } catch (e) {}
  };
  const origOpen = window.open;
  window.open = function (url) {
    if (typeof url === "string" && /wa\.me|whatsapp\.com/.test(url)) {
      const txt = decodeURIComponent((url.split("text=")[1] || "")).slice(0, 100);
      rmTrack("whatsapp", { pagina: location.pathname.split("/").pop() || "index.html", mensagem: txt });
    }
    return origOpen.apply(window, arguments);
  };
  const pag = () => (location.pathname.split("/").pop() || "index.html").replace(".html", "");
  document.addEventListener("click", e => {
    const t = e.target;
    const a = t.closest("a[href*='#espelho'], .emp-go");
    if (a) rmTrack("escolher_unidade", { destino: a.getAttribute("href") });
    const u = t.closest("[data-un]");
    if (u) rmTrack("ver_unidade", { unidade: u.dataset.un, empreendimento: pag() });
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
  if (c === "sim") { load(); return; }
  if (c === "ga" || c === "cl") { load({ ga: c === "ga", cl: c === "cl" }); return; }
  if (c === "nao" || !T) return;
  const P = {
    pt: ["Preferências", "Medição de visitas", "Google Analytics. Conta visitas, páginas e cliques, sem identificar você.", "Mapa de cliques", "Microsoft Clarity. Mostra onde as pessoas clicam e rolam a página, de forma anônima.", "Salvar escolha"],
    es: ["Preferencias", "Medición de visitas", "Google Analytics. Cuenta visitas, páginas y clics, sin identificarte.", "Mapa de clics", "Microsoft Clarity. Muestra dónde se hace clic y cómo se recorre la página, de forma anónima.", "Guardar"],
    en: ["Preferences", "Visit analytics", "Google Analytics. Counts visits, pages and clicks without identifying you.", "Click map", "Microsoft Clarity. Shows where people click and scroll, anonymously.", "Save choice"]
  }[L];

  const bar = document.createElement("div");
  bar.className = "consent";
  bar.innerHTML = `<p>${T[0]} <a href="politica-de-privacidade.html" style="color:inherit;text-decoration:underline">${{pt:"Política de privacidade",es:"Política de privacidad",en:"Privacy policy"}[L]}</a></p><div class="c-pref" hidden><label><input type="checkbox" id="cGa" checked><span><b>${P[1]}</b> ${P[2]}</span></label><label><input type="checkbox" id="cCl" checked><span><b>${P[3]}</b> ${P[4]}</span></label></div><div class="c-btns"><button class="c-no">${T[2]}</button><button class="c-more">${P[0]}</button><button class="c-yes">${T[1]}</button></div>`;
  document.body.appendChild(bar);
  bar.querySelector(".c-yes").onclick = () => { set("sim"); bar.remove(); load(); };
  bar.querySelector(".c-no").onclick = () => { set("nao"); bar.remove(); };
  const more = bar.querySelector(".c-more"), pref = bar.querySelector(".c-pref");
  more.onclick = () => {
    if (pref.hidden) { pref.hidden = false; bar.classList.add("open"); more.textContent = P[5]; return; }
    const ga = bar.querySelector("#cGa").checked, cl = bar.querySelector("#cCl").checked;
    set(ga && cl ? "sim" : ga ? "ga" : cl ? "cl" : "nao"); bar.remove(); if (ga || cl) load({ ga, cl });
  };
})();
