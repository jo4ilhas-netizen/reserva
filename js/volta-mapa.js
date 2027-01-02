/* Quem chegou a esta página pelo mapa visto do alto (js/do-alto.js) tem um toque para voltar a ele. Sem isso, o botão não aparece */
(function () {
  try {
    const u = sessionStorage.getItem("daVolta"); if (!u || !document.referrer) return; const r = new URL(document.referrer), d = new URL(u, location.href);
    if (r.origin !== location.origin || d.origin !== r.origin || d.pathname !== r.pathname || d.search !== r.search) return;
    const L = document.documentElement.getAttribute("data-lang-force") || new URLSearchParams(location.search).get("lang") || "", t = L === "es" ? "Volver al mapa" : L === "en" ? "Back to the map" : "Voltar ao mapa";
    const b = document.createElement("button"); b.type = "button"; b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>' + t;
    b.style.cssText = "z-index:60;display:inline-flex;align-items:center;gap:.35rem;min-height:46px;padding:0 1.1rem 0 .75rem;border:1px solid rgba(60,70,90,.2);border-radius:4px;background:rgba(250,248,244,.96);color:#364868;font:400 .92rem/1 var(--sans,system-ui),sans-serif;letter-spacing:.01em;text-transform:none;box-shadow:0 2px 14px rgba(10,25,45,.2);cursor:pointer";
    /* no alto da página, logo abaixo do cabeçalho. O canto de baixo já é do balão de vídeo e do WhatsApp */
    b.style.position = "absolute"; b.style.left = "14px"; b.style.top = 14 + Math.max(0, ...[...document.querySelectorAll("header,nav,.hs-top,.subnav")].filter(e => /fixed|sticky/.test(getComputedStyle(e).position)).map(e => e.getBoundingClientRect()).filter(r => r.height && r.height < 140 && r.top < 110).map(r => r.bottom)) + "px";
    b.onclick = () => { sessionStorage.setItem("daVai", u); const ir = setTimeout(() => location.replace(u), 700); addEventListener("pagehide", () => clearTimeout(ir), { once: true }); history.back(); };
    document.body.appendChild(b);
  } catch (e) { }
})();
