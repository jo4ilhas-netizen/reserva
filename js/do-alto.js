/* Do alto ao prédio. A pessoa arrasta a foto do pôr do sol, toca em um lugar e a câmera chega até a obra; dali desce para a maquete 3D.
   Uso: <div class="da" data-do-alto data-ir="#espelho" data-vista="seletor do botão da maquete"></div> e este arquivo. data-idioma é opcional.
   É a foto original, sem efeito sobre a água nem o céu: só a câmera anda.
   x e y são frações da foto. Os pontos dos dois prédios vêm do GPS gravado pelo drone e do mapa (rumo e distância), conferidos com o traçado da praia. */
(function () {
  "use strict";
  const host = document.querySelector("[data-do-alto]"); if (!host || host.dataset.pronta) return; host.dataset.pronta = 1;
  const html = document.documentElement, LI = { es: 1, en: 2 }[host.dataset.idioma || html.getAttribute("data-lang-force") || ""] || 0, T = (...a) => a[LI];
  const AR = 7659 / 4453, calmo = () => html.classList.contains("a11y-calmo") || matchMedia("(prefers-reduced-motion:reduce)").matches;
  const PT = [
    { id: "baia", x: .49, y: .465, n: T("Baía do Canto Grande", "Bahía de Canto Grande", "Canto Grande bay"),
      h: T("De um lado, <em>a baía.</em>", "De un lado, <em>la bahía.</em>", "On one side, <em>the bay.</em>"),
      t: T("Água calma, barcos ancorados e o sol descendo atrás do morro.", "Agua calma, barcos anclados y el sol bajando detrás del morro.", "Calm water, boats at anchor and the sun going down behind the hill.") },
    { id: "praia", x: .66, y: .558, n: T("Praia de Mariscal", "Playa de Mariscal", "Mariscal Beach"),
      h: T("Do outro, <em>o mar aberto.</em>", "Del otro, <em>el mar abierto.</em>", "On the other, <em>the open sea.</em>"),
      t: T("A praia longa, onde o sol nasce e o dia começa.", "La playa larga, donde sale el sol y empieza el día.", "The long beach, where the sun rises and the day begins.") },
    { id: "predio", casa: 1, alt: 26, x: .8174, y: .450, n: "Reserva Araucária",
      h: T("A obra, <em>de perto.</em>", "La obra, <em>de cerca.</em>", "The build, <em>up close.</em>"),
      t: T("Avenida Araucária, 192. Foto de 19 de outubro de 2026, com o mar ao fundo.", "Avenida Araucária, 192. Foto del 19 de octubre de 2026, con el mar al fondo.", "Avenida Araucária, 192. Photo taken on 19 October 2026, with the sea behind.") },
    { id: "mariscal", casa: 1, alt: 62, x: .9216, y: .437, n: "Reserva Mariscal",
      h: T("A dois minutos <em>do mar.</em>", "A dos minutos <em>del mar.</em>", "Two minutes <em>from the sea.</em>"),
      t: T("Rua Andaluzita, 439, em Mariscal. Entregue e pronto para morar.", "Rua Andaluzita, 439, en Mariscal. Entregado y listo para vivir.", "Rua Andaluzita, 439, in Mariscal. Completed and ready to move in.") }];
  const PR = PT[2], INI = { h: T("Olhe <em>em volta.</em>", "Mira <em>alrededor.</em>", "Look <em>around.</em>"), t: T("Arraste a foto para os lados e toque em um ponto.", "Desliza la foto hacia los lados y toca un punto.", "Drag the photo from side to side and tap a point.") };
  const el = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };
  host.textContent = "";
  const st = el("div", "da-st", host), cam = el("div", "da-cam", st), g = el("img", "g", cam), perto = el("img", "p", cam), ob = el("img", "ob", st), pins = el("div", "da-pn", st), tx = el("div", "da-tx", host);
  st.tabIndex = 0; st.setAttribute("role", "group"); st.setAttribute("aria-label", T("Vista do alto da península. Arraste para os lados.", "Vista desde lo alto de la península. Desliza hacia los lados.", "View of the peninsula from above. Drag from side to side."));
  g.alt = T("Península do Canto Grande ao pôr do sol, entre a baía e o mar aberto", "Península de Canto Grande al atardecer, entre la bahía y el mar abierto", "Canto Grande peninsula at sunset, between the bay and the open sea");
  perto.alt = ""; ob.alt = T("Obra do Reserva Araucária vista do alto, com o mar ao fundo", "Obra del Reserva Araucária vista desde lo alto, con el mar al fondo", "Reserva Araucária under construction seen from above, with the sea behind"); ob.setAttribute("aria-hidden", "true");
  tx.setAttribute("aria-live", "polite"); tx.innerHTML = '<div><h3></h3><p></p></div><div class="da-ac"></div>';
  let W = 0, H = 0, w0 = 0, h0 = 0, S = { x: .5, y: .5, z: 1 }, an = 0, hora = [], longe = true, subindo = false, arrastou = false, mexeu = false, larg = false;
  const zoom = () => larg ? 1.3 : 1.15, CHEGA = () => larg ? { x: .588, y: .493, z: 1.3 } : { x: .705, y: .5, z: Math.max(1, Math.min(1.15, W / w0 / .489)) };   // no celular, a chegada mostra os quatro pontos juntos
  PT.forEach(p => { const b = el("button", p.casa ? "casa" : "", pins); b.type = "button"; if (p.casa) b.style.setProperty("--h", p.alt - 11 + "px"); b.innerHTML = '<span class="pt"></span><span>' + p.n + "</span>"; b.setAttribute("aria-pressed", "false"); b.onclick = e => { if (arrastou && e.detail) { arrastou = false; return; } toca(p); }; b.onfocus = () => { st.scrollLeft = 0; if (b.matches(":focus-visible")) { mexeu = true; pins.classList.add("on"); vai({ x: p.x, y: .5, z: zoom() }, 900); } }; p.b = b; });
  function mede() {
    const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; W = w; H = h; larg = W > 700;
    h0 = Math.max(H, W / AR); w0 = h0 * AR; cam.style.width = w0 + "px"; cam.style.height = h0 + "px"; g.sizes = Math.round(w0 * 1.15) + "px"; poe();
  }
  function poe() {
    const k = S.z, mx = W / 2 / (w0 * k), my = H / 2 / (h0 * k); S.x = Math.max(mx, Math.min(1 - mx, S.x)); S.y = Math.max(my, Math.min(1 - my, S.y));
    const X = W / 2 - S.x * w0 * k, Y = H / 2 - S.y * h0 * k; cam.style.transform = "translate3d(" + X + "px," + Y + "px,0) scale(" + k + ")"; cam.classList.toggle("z", k > 1.5);
    PT.forEach(p => { const a = X + p.x * w0 * k, c = Y + p.y * h0 * k; p.b.style.transform = p.casa ? "translate3d(" + (a + 44) + "px," + (c - p.alt) + "px,0) translateX(-100%)" : "translate3d(" + a + "px," + c + "px,0)"; });
  }
  /* sai e chega devagar. A chegada do começo é a mesma curva aprovada no hotsite, cubic-bezier(.35,.05,.3,1) */
  const suave = t => (1 - Math.cos(Math.PI * t)) / 2, chegada = t => { let a = 0, b = 1, u = t; for (let i = 0; i < 22; i++) { u = (a + b) / 2; const x = 3 * (1 - u) * (1 - u) * u * .35 + 3 * (1 - u) * u * u * .3 + u * u * u; if (x < t) a = u; else b = u; } return 3 * (1 - u) * (1 - u) * u * .05 + 3 * (1 - u) * u * u + u * u * u; };
  function vai(d, ms, fim, curva) {
    cancelAnimationFrame(an); if (calmo()) ms = 1; const a = { x: S.x, y: S.y, z: S.z }, t0 = performance.now(), f = curva || suave;
    (function q(t) { const u = Math.min(1, Math.max(0, (t - t0) / ms)), e = f(u); S.z = a.z * Math.pow(d.z / a.z, e); S.x = a.x + (d.x - a.x) * e; S.y = a.y + (d.y - a.y) * e; poe(); if (u < 1) an = requestAnimationFrame(q); else if (fim) fim(); })(t0);
  }
  const depois = (f, ms) => hora.push(setTimeout(f, calmo() ? 0 : ms)), limpa = () => { hora.forEach(clearTimeout); hora = []; };
  const ver = T("Ver o Reserva Araucária", "Ver el Reserva Araucária", "See Reserva Araucária");
  let troca = 0;
  function diz(o, bts, foco) {
    const poeTexto = () => {
      tx.querySelector("h3").innerHTML = o.h; tx.querySelector("p").textContent = o.t; const a = tx.querySelector(".da-ac"); a.textContent = "";
      bts.forEach(([n, f, c]) => { const b = el("button", c ? "f" : "", a); b.type = "button"; b.textContent = n; b.onclick = f; if (foco && c) b.focus({ preventScroll: true }); }); tx.classList.remove("sai"); if (mexeu) mostra();
    };
    clearTimeout(troca); if (!tx.querySelector("h3").textContent || calmo()) return poeTexto(); tx.classList.add("sai"); troca = setTimeout(poeTexto, 450);
  }
  const marca = p => PT.forEach(o => o.b.setAttribute("aria-pressed", o === p)), conta = p => window.rmTrack && window.rmTrack("ver_do_alto", { ponto: p });
  /* se o texto ficou abaixo da tela, a página sobe só o que falta para ele aparecer junto com a foto */
  const mostra = () => { const b = tx.getBoundingClientRect().bottom + 14 - innerHeight, s = st.getBoundingClientRect().top - 130; if (b > 0 && s > 0) scrollBy({ top: Math.min(b, s), behavior: calmo() ? "instant" : "smooth" }); };
  const verPredio = [ver, () => toca(PR), 1];
  function toca(p) {
    if (!longe && !(subindo && p === PR)) return; subindo = false; mexeu = true; pins.classList.add("on"); marca(p); conta(p.id);
    if (p !== PR) { vai({ x: p.x, y: .5, z: zoom() }, 2800); return diz(p, [p.id === "mariscal" ? [T("Ver o Reserva Mariscal", "Ver el Reserva Mariscal", "See Reserva Mariscal"), () => { location.href = host.dataset.mariscal || ["mariscal.html", "mariscal-es.html", "mariscal-en.html"][LI]; }, 1] : verPredio]); }
    const foco = tx.contains(document.activeElement) || pins.contains(document.activeElement); longe = false; limpa(); trazPerto(); st.classList.add("indo"); pins.inert = true;
    vai({ x: p.x, y: p.y, z: larg ? 2.6 : 2.3 }, 6000);
    /* na descida o texto já é o deste prédio, nunca o do ponto tocado antes */
    diz({ h: "Reserva <em>Araucária.</em>", t: T("Avenida Araucária, 192, no Canto Grande.", "Avenida Araucária, 192, en Canto Grande.", "Avenida Araucária, 192, in Canto Grande.") }, [], foco);
    const chega = () => { st.classList.add("obra"); ob.removeAttribute("aria-hidden"); g.setAttribute("aria-hidden", "true"); diz(p, [[T("Voltar", "Volver", "Back"), sobe], [T("Ver o prédio pronto", "Ver cómo quedará", "See the finished building"), desce, 1]], foco || tx.contains(document.activeElement)); };
    depois(() => { const falhou = () => { perto.removeAttribute("src"); sobe(); }; if (ob.complete && ob.naturalWidth) chega(); else if (ob.complete) falhou(); else { ob.onload = () => { if (!longe) chega(); }; ob.onerror = falhou; } }, 4000);
  }
  function sobe() {
    limpa(); subindo = true; ob.onload = ob.onerror = null; st.classList.remove("obra"); ob.setAttribute("aria-hidden", "true"); g.removeAttribute("aria-hidden"); marca();
    const foco = tx.contains(document.activeElement); vai(CHEGA(), 5000, () => { st.classList.remove("indo"); pins.inert = false; longe = true; subindo = false; }); diz(INI, [verPredio], foco);
  }
  function desce() {
    const a = document.querySelector(host.dataset.ir), v = host.dataset.vista && document.querySelector(host.dataset.vista); if (!a) return; conta("maquete"); if (v && v.getAttribute("aria-pressed") !== "true") v.click();
    a.scrollIntoView({ behavior: calmo() ? "instant" : "smooth", block: "start" });
  }
  function trazPerto() { if (!perto.src) { perto.src = "img/araucaria/do-alto-perto.jpg?v=1"; ob.sizes = larg ? "1240px" : Math.round(H * 16 / 9) + "px"; ob.srcset = "img/araucaria/obra-out26-mar-m.jpg 1400w, img/araucaria/obra-out26-mar.jpg 2400w"; ob.src = "img/araucaria/obra-out26-mar.jpg"; } }
  /* arrastar: na horizontal anda a foto; na vertical a página continua rolando */
  let pg = null, v = 0, ult = 0;
  st.addEventListener("pointerdown", e => { arrastou = false; if (!longe || e.button) return; pg = { x: e.clientX, sx: S.x, id: e.pointerId }; v = 0; ult = e.timeStamp; });
  st.addEventListener("pointermove", e => {
    if (!pg || e.pointerId !== pg.id) return; if (!longe || !e.buttons) { pg = null; st.classList.remove("pega"); return; } if (!pg.on) { if (Math.abs(e.clientX - pg.x) < 5) return; pg.on = 1; arrastou = true; pg.sx = S.x; pg.x = e.clientX; mexeu = true; cancelAnimationFrame(an); pins.classList.add("on"); st.setPointerCapture(e.pointerId); st.classList.add("pega"); }
    const n = pg.sx - (e.clientX - pg.x) / (w0 * S.z), dt = Math.max(1, e.timeStamp - ult); v = .7 * v + .3 * (n - S.x) / dt; ult = e.timeStamp; S.x = n; poe();
  });
  const solta = e => { if (!pg || e.pointerId !== pg.id) return; const on = pg.on; pg = null; st.classList.remove("pega"); if (!on || calmo() || e.timeStamp - ult > 80) return; let t = performance.now(); (function q(n) { const d = Math.max(0, Math.min(40, n - t)); t = n; S.x += v * d; v *= Math.pow(.995, d); poe(); if (Math.abs(v) > .000004) an = requestAnimationFrame(q); })(t); };
  st.addEventListener("pointerup", solta); st.addEventListener("pointercancel", solta);
  st.addEventListener("keydown", e => { const d = { ArrowLeft: -.08, ArrowRight: .08 }[e.key]; if (d && longe && e.target === st) { e.preventDefault(); mexeu = true; pins.classList.add("on"); vai({ x: S.x + d, y: S.y, z: S.z }, 450); } });
  diz(INI, [verPredio]); mede(); S = larg ? { x: .5, y: .5, z: 1 } : { x: .42, y: .5, z: 1 }; poe();
  if (window.ResizeObserver) new ResizeObserver(mede).observe(st); else addEventListener("resize", mede);
  g.decoding = "async";
  const abre = () => { if (mexeu) return; const comeca = () => { if (mexeu) return; vai(CHEGA(), 12000, 0, chegada); depois(() => pins.classList.add("on"), 4500); }; if (g.complete && g.naturalWidth) comeca(); else g.addEventListener("load", comeca, { once: true }); };
  const carrega = () => { if (!g.src) { g.srcset = "img/abertura-por-do-sol.jpg?v=1 2560w, img/por-do-sol-grande.jpg?v=1 3840w"; g.src = "img/abertura-por-do-sol.jpg?v=1"; } };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); carrega(); } }, { rootMargin: "900px 0px" }).observe(st);
    new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); abre(); setTimeout(trazPerto, 2500); } }, { threshold: .5 }).observe(st);
  } else { carrega(); abre(); }
  window.DoAlto = { ponto: i => toca(PT[i]), sobe, desce };
})();
