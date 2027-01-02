/* Do alto ao prédio. A pessoa arrasta a foto do pôr do sol, toca em um lugar e a câmera chega até a obra; dali desce para a maquete 3D.
   data-casa: convite fora da peça e os dois prédios com o mesmo peso. Destinos opcionais: data-araucaria e data-mariscal (endereço da página),
   data-aba-araucaria e data-aba-mariscal (botão da aba, na página do corretor) e data-aqui="mariscal" (a própria página é a do Mariscal).
   Uso: <div class="da" data-do-alto data-ir="#espelho" data-vista="seletor do botão da maquete"></div> e este arquivo. data-idioma é opcional.
   É a foto original, sem efeito sobre a água nem o céu: só a câmera anda.
   x e y são frações da foto. Os pontos dos dois prédios vêm do GPS gravado pelo drone e do mapa (rumo e distância), conferidos com o traçado da praia. */
(function () {
  "use strict";
  const host = document.querySelector("[data-do-alto]"); if (!host || host.dataset.pronta) return; host.dataset.pronta = 1;
  const html = document.documentElement, LI = { es: 1, en: 2 }[host.dataset.idioma || html.getAttribute("data-lang-force") || ""] || 0, T = (...a) => a[LI];
  const AR = 7659 / 4453, calmo = () => html.classList.contains("a11y-calmo") || matchMedia("(prefers-reduced-motion:reduce)").matches;
  const PT = [
    { id: "baia", x: .52, y: .463, n: T("Baía do Canto Grande", "Bahía de Canto Grande", "Canto Grande bay"),
      h: T("Baía do <em>Canto Grande.</em>", "Bahía de <em>Canto Grande.</em>", "Canto Grande <em>bay.</em>"),
      t: T("Água calma, barcos e o pôr do sol. O mar aberto fica do outro lado da península.", "Agua calma, barcos y el atardecer. El mar abierto está del otro lado de la península.", "Calm water, boats and the sunset. The open sea is on the other side of the peninsula.") },
    { id: "praia", x: .66, y: .558, n: T("Praia de Mariscal", "Playa de Mariscal", "Mariscal Beach"),
      h: T("Praia <em>de Mariscal.</em>", "Playa <em>de Mariscal.</em>", "Mariscal <em>Beach.</em>"),
      t: T("Mar aberto e o nascer do sol. A baía fica do outro lado da península.", "Mar abierto y el amanecer. La bahía está del otro lado de la península.", "Open sea and the sunrise. The bay is on the other side of the peninsula.") },
    { id: "predio", casa: 1, alt: 38, x: .8174, y: .450, n: "Reserva Araucária",
      h: "Reserva <em>Araucária.</em>", t0: T("Avenida Araucária, 192, no Canto Grande.", "Avenida Araucária, 192, en Canto Grande.", "Avenida Araucária, 192, in Canto Grande."),
      t: T("Avenida Araucária, 192, no Canto Grande. A obra em 19 de outubro de 2026.", "Avenida Araucária, 192, en Canto Grande. La obra el 19 de octubre de 2026.", "Avenida Araucária, 192, in Canto Grande. The build on 19 October 2026.") },
    { id: "mariscal", casa: 1, alt: 88, x: .9216, y: .437, n: "Reserva Mariscal",
      h: "Reserva <em>Mariscal.</em>", t0: T("Rua Andaluzita, 439, em Mariscal.", "Rua Andaluzita, 439, en Mariscal.", "Rua Andaluzita, 439, in Mariscal."),
      t: T("Rua Andaluzita, 439, a dois minutos a pé da Praia de Mariscal. Entregue e pronto para morar.", "Rua Andaluzita, 439, a dos minutos a pie de la Playa de Mariscal. Entregado y listo para vivir.", "Rua Andaluzita, 439, a two-minute walk from Mariscal Beach. Completed and ready to move in.") }];
  const PR = PT[2], MA = PT[3], CASA = "casa" in host.dataset, INI = CASA ? { h: "", t: "" }   /* na página inicial o convite fica acima da foto, no HTML */ : { h: T("Olhe <em>em volta.</em>", "Mira <em>alrededor.</em>", "Look <em>around.</em>"), t: T("Arraste a foto, aproxime ou escolha um lugar.", "Desliza la foto, acércala o elige un lugar.", "Drag the photo, zoom in or choose a place.") };
  const el = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };
  const SETA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>';
  host.textContent = ""; if (CASA) host.classList.add("convida");
  const st = el("div", "da-st", host), cam = el("div", "da-cam", st), g = el("img", "g", cam), ob = el("img", "ob", st), fa = el("img", "ob fa", st), pins = el("div", "da-pn", st), zb = el("div", "da-zo", st), tx = el("div", "da-tx", host), vo = el("button", "da-vo", st);
  st.tabIndex = 0; st.setAttribute("role", "group"); st.setAttribute("aria-label", T("Vista do alto da península. Arraste para os lados.", "Vista desde lo alto de la península. Desliza hacia los lados.", "View of the peninsula from above. Drag from side to side."));
  g.alt = T("Península do Canto Grande ao pôr do sol, entre a baía e o mar aberto", "Península de Canto Grande al atardecer, entre la bahía y el mar abierto", "Canto Grande peninsula at sunset, between the bay and the open sea");
  ob.alt = T("Obra do Reserva Araucária vista do alto, com o mar ao fundo", "Obra del Reserva Araucária vista desde lo alto, con el mar al fondo", "Reserva Araucária under construction seen from above, with the sea behind"); ob.setAttribute("aria-hidden", "true");
  fa.alt = T("Fachada do Reserva Mariscal", "Fachada del Reserva Mariscal", "Reserva Mariscal facade"); fa.setAttribute("aria-hidden", "true");
  vo.type = "button"; vo.innerHTML = SETA + T("Voltar ao mapa", "Volver al mapa", "Back to the map"); vo.onclick = () => sobe();
  tx.setAttribute("aria-live", "polite"); tx.innerHTML = '<div><h3></h3><p></p></div><div class="da-ac"></div>';
  let mais = 0, menos = 0, alvo = null, quieto = 0, kb = 1, RC = [], W = 0, H = 0, w0 = 0, h0 = 0, S = { x: .5, y: .5, z: 1 }, an = 0, hora = [], longe = true, subindo = false, arrastou = false, mexeu = false, larg = false;
  const zoom = () => larg ? 1.3 : 1.15, amplo = () => larg && W / w0 > .9, CHEGA = () => amplo() ? { x: .588, y: .493, z: 1.3 } : { x: .728, y: .49, z: Math.max(1, Math.min(1.15, W / w0 / .52)) };   // no celular e no tablet em pé, a chegada mostra os quatro pontos juntos, com folga na beirada
  const ZMAX = () => Math.max(1.6, Math.min(2.4, 5120 / (w0 * (devicePixelRatio || 1))));   // o zoom para antes de a foto perder nitidez
  PT.forEach(p => { const b = el("button", p.casa ? "casa" : "", pins); b.type = "button"; if (p.casa) b.style.setProperty("--h", p.alt - 11 + "px"); b.innerHTML = '<span class="pt"></span><span>' + p.n + "</span>"; b.setAttribute("aria-pressed", "false"); b.onclick = e => { if (arrastou && e.detail) { arrastou = false; return; } toca(p); }; b.onfocus = () => { st.scrollLeft = 0; if (b.matches(":focus-visible")) { mexeu = true; pins.classList.add("on"); vai(amplo() ? { x: p.x, y: .5, z: zoom() } : CHEGA(), 900); } }; p.b = b; });
  /* Morro do Macaco: só o nome, pequeno, com o topo marcado. Posição do topo pelo mapa e pelo GPS do drone */
  const MO = { x: .285, y: .386, e: el("span", "mo", pins) }; MO.e.innerHTML = "<i></i>Morro do Macaco";
  const larguras = () => PT.forEach(p => { p.w = p.b.offsetWidth; });
  function mede() {
    const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; W = w; H = h; larg = W > 700;
    h0 = Math.max(H, W / AR); w0 = h0 * AR; kb = S.z; cam.style.width = w0 * kb + "px"; cam.style.height = h0 * kb + "px"; g.sizes = Math.round(w0 * 1.15) + "px"; larguras(); poe();
  }
  function poe() {
    const k = S.z, mx = W / 2 / (w0 * k), my = H / 2 / (h0 * k); S.x = Math.max(mx, Math.min(1 - mx, S.x)); S.y = Math.max(my, Math.min(1 - my, S.y));
    const X = W / 2 - S.x * w0 * k, Y = H / 2 - S.y * h0 * k; cam.style.transform = "translate3d(" + X + "px," + Y + "px,0) scale(" + k / kb + ")"; if (k > 1.25 && longe) recortes(S);
    PT.forEach(p => { const a = X + p.x * w0 * k, c = Y + p.y * h0 * k; p.b.style.transform = p.casa ? "translate3d(" + (a + 48) + "px," + (c - p.alt) + "px,0) translateX(-100%)" : "translate3d(" + a + "px," + c + "px,0)";
      /* nome que não cabe inteiro na foto some, e fica só o ponto */
      const e = p.casa ? a + 24 - p.w : a - 24; p.b.classList.toggle("fora", e + 8 < 0 || e + p.w - 8 > W); });
    MO.e.style.transform = "translate3d(" + (X + MO.x * w0 * k) + "px," + (Y + MO.y * h0 * k) + "px,0)"; const mx0 = X + MO.x * w0 * k; MO.e.classList.toggle("fora", mx0 < 24 || mx0 > W - 84); botoes();
    cam.style.willChange = "transform"; clearTimeout(quieto); quieto = setTimeout(assenta, 180);
  }
  /* parada, a foto passa a ter o tamanho real do zoom, em vez de esticada: fica nítida em qualquer navegador */
  function assenta() { cam.style.willChange = "auto"; if (kb === S.z) return; kb = S.z; const X = W / 2 - S.x * w0 * kb, Y = H / 2 - S.y * h0 * kb; cam.style.width = w0 * kb + "px"; cam.style.height = h0 * kb + "px"; cam.style.transform = "translate3d(" + X + "px," + Y + "px,0)"; }
  function botoes() { if (!mais) return; mais.setAttribute("aria-disabled", S.z > ZMAX() - .01); menos.setAttribute("aria-disabled", S.z < 1.01); }
  /* sai e chega devagar */
  const suave = t => (1 - Math.cos(Math.PI * t)) / 2;
  function vai(d, ms, fim, curva) {
    cancelAnimationFrame(an); alvo = d; if (d.z > 1.25) recortes(d); if (calmo()) ms = 1; const a = { x: S.x, y: S.y, z: S.z }, t0 = performance.now(), f = curva || suave;
    (function q(t) { const u = Math.min(1, Math.max(0, (t - t0) / ms)), e = f(u); S.z = a.z * Math.pow(d.z / a.z, e); S.x = a.x + (d.x - a.x) * e; S.y = a.y + (d.y - a.y) * e; poe(); if (u < 1) an = requestAnimationFrame(q); else { alvo = null; if (fim) fim(); } })(t0);
  }
  const depois = (f, ms) => hora.push(setTimeout(f, calmo() ? 0 : ms)), limpa = () => { hora.forEach(clearTimeout); hora = []; };
  let troca = 0;
  function diz(o, bts, foco) {
    const poeTexto = () => {
      tx.querySelector("h3").innerHTML = o.h; tx.querySelector("p").textContent = o.t; const a = tx.querySelector(".da-ac"); a.textContent = "";
      bts.forEach(([n, f, c]) => { const b = el("button", c ? "f" : "", a); b.type = "button"; b.textContent = n; b.onclick = f; if (foco && c === 1) b.focus({ preventScroll: true }); }); tx.classList.toggle("so", !o.h); tx.classList.remove("sai"); if (mexeu) mostra();
    };
    clearTimeout(troca); if (!tx.querySelector("h3").textContent || calmo()) return poeTexto(); tx.classList.add("sai"); troca = setTimeout(poeTexto, 260);
  }
  const marca = p => PT.forEach(o => o.b.setAttribute("aria-pressed", o === p)), conta = p => window.rmTrack && window.rmTrack("ver_do_alto", { ponto: p });
  /* se o texto ficou abaixo da tela, a página sobe só o que falta para ele aparecer junto com a foto */
  const mostra = () => { const b = tx.getBoundingClientRect().bottom + 14 - innerHeight, s = st.getBoundingClientRect().top - 130; let d = Math.min(b, s);
    /* na página inicial o título fica inteiro à vista ou sai inteiro, nunca cortado pelo cabeçalho */
    if (CASA) { const t = host.parentNode.querySelector("h2"), k = st.getBoundingClientRect().top - 94; d = k <= 0 ? 0 : t && b > t.getBoundingClientRect().top - 92 ? k : b; }
    if (b > 0 && d > 0) scrollBy({ top: d, behavior: calmo() ? "instant" : "smooth" }); };
  const OS2 = [["Reserva Araucária", () => toca(PR), 1], ["Reserva Mariscal", () => toca(MA), CASA ? 2 : 0]];   // na página inicial os dois têm o mesmo peso
  const sai = (u0, k) => { const u = window.RM_LEVA ? RM_LEVA(u0) : u0; conta(k); guarda("daVolta", aqui);
    if (history.state && history.state.rmov) location.replace(u); else location.href = u; };   // o passo aberto vira a própria página, para o voltar não precisar de dois toques
  const DS = host.dataset, VT = T("Ver tabela e materiais", "Ver tabla y materiales", "See prices and materials");
  const IR = { predio: DS.abaAraucaria ? [VT, () => desce(DS.abaAraucaria), 1] : CASA ? [T("Ver o Reserva Araucária", "Ver el Reserva Araucária", "See Reserva Araucária"), () => sai(DS.araucaria || ["araucaria.html", "araucaria-es.html", "araucaria-en.html"][LI], "abrir_araucaria"), 1] : [T("Ver o prédio pronto", "Ver cómo quedará", "See the finished building"), () => desce(), 1],
    mariscal: DS.abaMariscal ? [VT, () => desce(DS.abaMariscal), 1] : DS.aqui === "mariscal" ? [T("Ver as unidades", "Ver las unidades", "See the units"), () => desce(), 1] : [T("Ver o Reserva Mariscal", "Ver el Reserva Mariscal", "See Reserva Mariscal"), () => sai(host.dataset.mariscal || ["mariscal.html", "mariscal-es.html", "mariscal-en.html"][LI], "abrir_mariscal"), 1] };
  PR.f = ob; MA.f = fa;
  let perto = null;
  /* um passo no histórico: o voltar do celular leva de novo ao mapa em vez de sair da página */
  let passo = null; const ROLA = "scrollRestoration" in history, rola = m => { if (ROLA) history.scrollRestoration = m; };
  const abrePasso = () => { if (passo || !window.rmVoltar) return; rola("manual"); passo = window.rmVoltar(() => { passo = null; sobe(); aoMapa(); setTimeout(() => { if (!passo) rola("auto"); }, 700); }); };
  const fechaPasso = () => { if (!passo) return; const f = passo; passo = null; f(); setTimeout(() => { if (!passo) rola("auto"); }, 700); };
  const aoMapa = ja => { if (vm) { vm.remove(); vm = null; } const q = st.getBoundingClientRect(); if (ja || q.top < 60 || q.top + q.height * .8 > innerHeight) st.scrollIntoView({ behavior: ja || calmo() ? "instant" : "smooth", block: "center" }); };
  /* de volta ao mapa na hora, para quem retorna da página do outro prédio */
  const noMapa = () => { limpa(); clearTimeout(troca); cancelAnimationFrame(an); esconde(); subindo = false; longe = mexeu = true; st.classList.remove("indo", "volta"); pins.inert = false; pins.classList.add("on"); marca(); S = CHEGA(); poe(); diz(INI, OS2); fechaPasso(); };
  const guarda = (k, v) => { try { if (v === undefined) { const x = sessionStorage.getItem(k); return x; } if (v) sessionStorage.setItem(k, v); else sessionStorage.removeItem(k); } catch (e) { } return ""; };
  const aqui = location.pathname + location.search; let vm = null;
  const esconde = () => { if (!perto) return; perto.f.onload = perto.f.onerror = null; perto.f.classList.remove("on"); perto.f.setAttribute("aria-hidden", "true"); g.removeAttribute("aria-hidden"); st.classList.remove("obra"); perto = null; };
  /* praia e baía: a câmera chega um pouco mais perto, na mesma foto. O enquadramento guarda os dois prédios; se não couberem, guarda o mais próximo */
  const praia = p => { const c = CHEGA(), cabe = o => (W - 84) / ((o.x - p.x) * w0), a = amplo() ? 1.5 : c.z * 1.34, o = cabe(MA) >= c.z * 1.2 ? MA : PR, z = Math.min(ZMAX(), a, cabe(o));
    return { z, x: Math.max(p.x, o.x - (W / 2 - 40) / (w0 * z)), y: (p.y + .46) / 2 }; };
  function toca(p) {
    if (!longe && !subindo) return; if (subindo && !p.casa) { st.classList.remove("indo", "volta"); pins.inert = false; longe = true; } subindo = false; mexeu = true; host.classList.remove("convida"); pins.classList.add("on"); marca(p); conta(p.id);
    if (!p.casa) { vai(praia(p), 3800); return diz(p, OS2); }
    /* os dois prédios seguem o mesmo padrão: a câmera chega perto e a foto do prédio aparece */
    const foco = tx.contains(document.activeElement) || pins.contains(document.activeElement); longe = false; limpa(); esconde(); perto = p; trazFoto(p); abrePasso(); st.classList.remove("volta"); st.classList.add("indo"); pins.inert = true; if (foco) vo.focus({ preventScroll: true });
    vai({ x: p.x, y: p.y, z: larg ? 2.6 : 2.3 }, 6600);
    diz({ h: p.h, t: p.t0 }, []);   // na descida o texto já é o deste prédio, nunca o do ponto tocado antes
    const f = p.f, chega = () => { st.classList.add("obra"); f.classList.add("on"); f.removeAttribute("aria-hidden"); g.setAttribute("aria-hidden", "true"); diz(p, [IR[p.id]], tx.contains(document.activeElement)); };
    depois(() => { const falhou = () => { f.removeAttribute("srcset"); f.removeAttribute("src"); sobe(); }; if (f.complete && f.naturalWidth) chega(); else if (f.complete) falhou(); else { f.onload = () => { if (!longe && perto === p) chega(); }; f.onerror = falhou; } }, 4400);
  }
  function sobe() {
    limpa(); fechaPasso(); subindo = true; const foco = tx.contains(document.activeElement) || document.activeElement === vo; esconde(); marca(); st.classList.add("volta"); vai(CHEGA(), 4600, () => { st.classList.remove("indo", "volta"); pins.inert = false; longe = true; subindo = false; if (foco && !tx.contains(document.activeElement)) st.focus({ preventScroll: true }); }); diz(INI, OS2, foco);
  }
  function desce(aba) {
    const a = document.querySelector(host.dataset.ir), q = aba || host.dataset.vista, v = q && document.querySelector(q); if (!a) return; conta(CASA ? "unidades" : "maquete"); if (v && v.getAttribute("aria-pressed") !== "true") v.click();
    a.scrollIntoView({ behavior: calmo() ? "instant" : "smooth", block: "start" });
    /* da maquete, um toque leva de volta ao mapa */
    if (!vm) { vm = document.createElement("button"); vm.type = "button"; vm.className = "da-vm"; vm.innerHTML = SETA + vo.textContent; vm.onclick = () => { const o = vm; sobe(); aoMapa(); o.remove(); st.focus({ preventScroll: true }); }; const t = (a.querySelector("h2") || a.firstElementChild).parentNode; t.insertBefore(vm, t.firstChild); }
  }
  function trazFoto(p) {
    const f = p.f; if (f.src) return;
    if (p === PR) { f.sizes = larg ? "1240px" : Math.round(H * 16 / 9) + "px"; f.srcset = "img/araucaria/obra-out26-mar-m.jpg 1400w, img/araucaria/obra-out26-mar.jpg 2400w"; f.src = "img/araucaria/obra-out26-mar.jpg"; }
    else { f.classList.toggle("frente", larg); f.src = larg ? "img/mariscal-cond/02-fachada.jpg" : "img/mariscal-cond/13-predio-mar.jpg"; }   // no celular, a fachada com o mar ao fundo; em tela larga, a fachada de frente
  }
  /* no zoom, a foto ganha recortes da original (4 x 3, 5120 pontos de largura no total). Só baixa o recorte que aparece na tela */
  function recortes(d) {
    const a = W / 2 / (w0 * d.z), b = H / 2 / (h0 * d.z), cx = Math.max(a, Math.min(1 - a, d.x)), cy = Math.max(b, Math.min(1 - b, d.y));
    for (let l = 0; l < 3; l++) for (let c = 0; c < 4; c++) {
      if (RC[l * 4 + c] || (c + 1) / 4 < cx - a || c / 4 > cx + a || (l + 1) / 3 < cy - b || l / 3 > cy + b) continue;
      const m = RC[l * 4 + c] = el("img", "r", cam); m.alt = ""; m.decoding = "async"; m.style.left = c * 25 + "%"; m.style.top = l * 992 / 29.77 + "%"; m.style.height = (l < 2 ? 992 : 993) / 29.77 + "%";
      m.onload = () => m.classList.add("ok"); m.onerror = () => { m.remove(); RC[l * 4 + c] = 0; }; m.src = "img/do-alto/" + l + c + ".jpg?v=1";
    }
  }
  /* arrastar: na horizontal anda a foto; na vertical a página continua rolando */
  let pg = null, v = 0, ult = 0;
  st.addEventListener("pointerdown", e => { arrastou = false; if (!longe || e.button || e.target.closest(".da-zo,.da-vo") || !e.isPrimary) return; if (e.target.closest("button")) cancelAnimationFrame(an); pg = { x: e.clientX, y: e.clientY, sx: S.x, sy: S.y, rato: e.pointerType === "mouse", id: e.pointerId }; v = 0; ult = e.timeStamp; });
  st.addEventListener("pointermove", e => {
    if (!pg || e.pointerId !== pg.id) return; if (!longe || !e.buttons) { pg = null; st.classList.remove("pega"); return; } if (!pg.on) { if (pg.rato ? Math.hypot(e.clientX - pg.x, e.clientY - pg.y) < 5 : Math.abs(e.clientX - pg.x) < 10) return; pg.on = 1; alvo = null; arrastou = true; pg.sx = S.x; pg.sy = S.y; pg.x = e.clientX; pg.y = e.clientY; mexeu = true; cancelAnimationFrame(an); pins.classList.add("on"); st.setPointerCapture(e.pointerId); st.classList.add("pega"); }
    const n = pg.sx - (e.clientX - pg.x) / (w0 * S.z), dt = Math.max(1, e.timeStamp - ult); v = .7 * v + .3 * (n - S.x) / dt; ult = e.timeStamp; S.x = n; if (pg.rato) S.y = pg.sy - (e.clientY - pg.y) / (h0 * S.z); poe();
  });
  const solta = e => { if (!pg || e.pointerId !== pg.id) return; const on = pg.on; pg = null; st.classList.remove("pega"); if (!on && alvo && e.type === "pointercancel" && longe) return vai(alvo, 2400); if (!on || calmo() || e.timeStamp - ult > 80) return; let t = performance.now(); (function q(n) { const d = Math.max(0, Math.min(40, n - t)); t = n; S.x += v * d; v *= Math.pow(.995, d); poe(); if (Math.abs(v) > .000004) an = requestAnimationFrame(q); })(t); };
  st.addEventListener("pointerup", solta); st.addEventListener("pointercancel", solta);
  st.addEventListener("keydown", e => { const d = { ArrowLeft: -.08, ArrowRight: .08 }[e.key]; if (d && longe && e.target === st) { e.preventDefault(); mexeu = true; pins.classList.add("on"); vai({ x: S.x + d, y: S.y, z: S.z }, 450); } });
  /* zoom: dois dedos, os botões da foto ou ctrl + roda. Um dedo na vertical continua rolando a página */
  let pin = null, contou = 0;
  const mexe = () => { mexeu = true; pins.classList.add("on"); limpa(); cancelAnimationFrame(an); alvo = null; if (!contou) { contou = 1; conta("zoom"); } };
  const lim = z => Math.max(1, Math.min(ZMAX(), z));
  const foca = (wx, wy, cx, cy, z) => ({ z, x: wx - (cx - W / 2) / (w0 * z), y: wy - (cy - H / 2) / (h0 * z) });
  const amplia = f => { if (!longe) return; const b = alvo || { x: S.x, y: S.y, z: S.z }; mexe(); const z = lim(b.z * f); vai({ x: z < 1.01 && !amplo() ? CHEGA().x : b.x, y: b.y + ((f > 1 ? .45 : .5) - b.y) * .6, z }, 700); };
  [["+", 1.4, T("Aproximar", "Acercar", "Zoom in")], ["\u2212", 1 / 1.4, T("Afastar", "Alejar", "Zoom out")]].forEach(([n, f, l], i) => { const b = el("button", "", zb); b.type = "button"; b.textContent = n; b.setAttribute("aria-label", l); b.onclick = () => { if (b.getAttribute("aria-disabled") !== "true") amplia(f); }; if (i) menos = b; else mais = b; });
  const dois = e => { const r = st.getBoundingClientRect(), [a, b] = e.touches; return { d: Math.max(20, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)), x: (a.clientX + b.clientX) / 2 - r.left, y: (a.clientY + b.clientY) / 2 - r.top }; };
  st.addEventListener("touchstart", e => { if (!longe || e.touches.length !== 2) { pin = null; return; } mexe(); pg = null; arrastou = true; const o = dois(e); pin = { d: o.d, z: S.z, wx: S.x + (o.x - W / 2) / (w0 * S.z), wy: S.y + (o.y - H / 2) / (h0 * S.z) }; }, { passive: true });
  st.addEventListener("touchmove", e => { if (e.touches.length < 2) return; if (e.cancelable) e.preventDefault(); if (!pin || !longe) return; const o = dois(e); S = foca(pin.wx, pin.wy, o.x, o.y, lim(pin.z * o.d / pin.d)); poe(); }, { passive: false });
  ["touchend", "touchcancel"].forEach(n => st.addEventListener(n, e => { if (e.touches.length < 2) pin = null; }, { passive: true }));
  const noPonto = (e, z) => { const r = st.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top; S = foca(S.x + (cx - W / 2) / (w0 * S.z), S.y + (cy - H / 2) / (h0 * S.z), cx, cy, lim(z)); poe(); };
  let gz = 0;   // Safari do Mac: a pinça no trackpad chega por estes eventos
  st.addEventListener("gesturestart", e => { e.preventDefault(); gz = longe && !pin ? S.z : 0; if (gz) mexe(); });
  st.addEventListener("gesturechange", e => { e.preventDefault(); if (gz && !pin && longe) noPonto(e, gz * e.scale); });
  st.addEventListener("wheel", e => { if (!e.ctrlKey || !longe) return; e.preventDefault(); mexe(); noPonto(e, S.z * Math.exp(-Math.max(-20, Math.min(20, e.deltaY)) * .01)); }, { passive: false });
  diz(INI, OS2); mede(); S = amplo() ? { x: .56, y: .497, z: 1.13 } : CASA ? CHEGA() : { x: .5, y: .5, z: 1 }; poe();   // na página inicial, os dois prédios já estão à vista desde o começo
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { larguras(); poe(); });
  if (window.ResizeObserver) new ResizeObserver(mede).observe(st); else addEventListener("resize", mede);
  g.decoding = "async";
  /* as outras fotos só carregam depois da principal. Os nomes aparecem logo, e a câmera só desliza de leve: a vista já começa com os lugares dentro da foto */
  const abre = () => { if (mexeu) return; pins.classList.add("on"); if (CASA && !amplo()) return; depois(() => { if (!mexeu) vai(CHEGA(), amplo() ? 8500 : 10500); }, 700); };
  const carrega = () => { if (!g.src) { cam.style.backgroundImage = "url(img/do-alto-leve.jpg?v=1)"; g.srcset = "img/abertura-por-do-sol.jpg?v=1 2560w, img/por-do-sol-grande.jpg?v=1 3840w"; g.src = "img/abertura-por-do-sol.jpg?v=1"; } };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); carrega(); } }, { rootMargin: "1800px 0px" }).observe(st);
    new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); abre(); const resto = () => { trazFoto(PR); trazFoto(MA); recortes({ x: .8, y: .5, z: 2.4 }); }; setTimeout(() => { if (g.complete) resto(); else g.addEventListener("load", resto, { once: true }); }, 3000); } }, { threshold: .35 }).observe(st);
  } else { carrega(); abre(); }
  /* quem foi à página do outro prédio e voltou cai no mapa, e não no topo nem na foto */
  const veio = () => { const o = guarda("daVolta") === aqui, v = guarda("daVai") === aqui, n = (performance.getEntriesByType("navigation")[0] || {}).type; return o && (v || n === "back_forward"); };
  const chegou = () => { guarda("daVolta", ""); guarda("daVai", ""); noMapa(); let parou = false; const f = () => { parou = true; }; ["wheel", "touchstart", "keydown"].forEach(e => addEventListener(e, f, { once: true, passive: true })); carrega(); [0, 350, 900, 1600].forEach(t => setTimeout(() => { if (!parou) aoMapa(true); if (t === 1600 && !passo) rola("auto"); }, t)); };
  if (veio()) chegou();
  addEventListener("pageshow", e => { if (e.persisted && guarda("daVolta") === aqui) chegou(); });
  window.DoAlto = { ponto: i => toca(PT[i]), sobe, desce };
})();
