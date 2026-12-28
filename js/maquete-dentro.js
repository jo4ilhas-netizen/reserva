/* Visão por dentro do apartamento. JS puro, sem biblioteca.
   MaqueteDentro.abre(palco, config): cobre o palco com a foto do prédio (se config.predio existir) ou já com o apartamento aberto, que é como a maquete do site usa.
   MaqueteDentro.fecha(): tira tudo e devolve o palco como estava.
   Em config, além dos dados (js/maquete-dentro-dados.js): ficha = elemento que recebe a ficha (sem ele, ela entra logo depois do palco),
   base = começo do caminho das imagens, idioma = "pt" | "es" | "en" (sem ele, o da página), aoFechar = função chamada ao fechar,
   espelhado = true usa as imagens do apartamento irmão viradas, quadros e fotos, com os números e as legendas no lado certo,
   fixo = true na página da unidade (js/unidade.js), que não tem prédio para onde voltar,
   convite = { texto, wa, ver, href } põe na ficha do apartamento o botão de visita (data-wa, aberto pela página) e o link da página dele. Sem ele, nada aparece. faz = função no lugar de wa,
   linha = metragem e vagas, lados = [{ n, faz }, { n, faz }] apartamento anterior e próximo, aoPronto = o primeiro quadro apareceu (até ali o palco de baixo fica à vista),
   aoSair = começou a fechar (aoFechar vem no fim), aoComodo = função que recebe o cômodo escolhido, ou -1.
   Vários lugares na mesma foto: config = { lugares: [dados de cada lugar], textos: { escolha, lugares }, ficha, base, idioma, aoFechar }.
   A foto do prédio é uma só, a do primeiro da lista. Os quadros de cada lugar só são buscados e abertos quando ele é tocado. */
(function () {
  "use strict";
  const RAD = Math.PI / 180, TAU = 170, prende = (v, a, b) => Math.max(a, Math.min(b, v)), volta = a => ((a + 180) % 360 + 360) % 360 - 180, mix = (a, b, t) => a + (b - a) * t;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e };
  const ico = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  const parado = matchMedia("(prefers-reduced-motion:reduce)"), calmo = () => parado.matches || document.documentElement.classList.contains("a11y-calmo");
  let aqui = null;

  function monta(palco, C, her) {   // her = o que o lugar anterior deixou montado (a foto do prédio)
    const V = C.vizinhos || null, LUG = V ? V.lista : [C], EU = V ? V.i : 0;
    const lg = (C.idioma || document.documentElement.lang || "pt").slice(0, 2), T = o => o == null ? "" : typeof o === "string" ? o : o[lg] || o.pt || "", X = C.textos, tx = n => T(X[n]);
    const base = C.base || "", url = p => (window.MD_EMBUTIDO && window.MD_EMBUTIDO[p]) || pacote(p) || base + p, SG = C.espelhado ? -1 : 1, PASSO = C.quadros.passo || 6, N = Math.round(360 / PASSO), ordem = C.comodos, toque = matchMedia("(pointer:coarse)").matches;
    let vivo = true, W = 0, H = 0, D = 1, raf = 0;
    // página num arquivo só: cada pasta vem num <script type="application/json" data-md="começo do caminho"> e só é lida quando alguém pede uma imagem dela
    const PAC = [...document.querySelectorAll("script[data-md]")].map(s => ({ s, de: s.getAttribute("data-md"), d: null }));
    function pacote(p) { for (const k of PAC) if (p.startsWith(k.de)) { if (!k.d) k.d = JSON.parse(k.s.textContent); if (k.d[p]) return k.d[p] } return "" }
    const solta = [], ouve = (e, n, f, o) => { e.addEventListener(n, f, o); solta.push(() => e.removeEventListener(n, f, o)) };

    /* ---------- projeção: a mesma câmera dos quadros ---------- */
    const cam = C.camera, E = cam.alt * RAD, cE = Math.cos(E), sE = Math.sin(E), LS = cam.lente / cam.sensor, AL = cam.alvo;
    // ponto em metros -> lugar no quadro (0 a 1), sem espelhar
    function proj(A, p) { const a = A * RAD, s = Math.sin(a), c = Math.cos(a), x = p[0] - AL[0], y = p[1] - AL[1], z = p[2] - AL[2], f = cam.dist - (x * s * cE - y * c * cE + z * sE); return [.5 + (x * c + y * s) / f * LS, .5 - (-x * s * sE + y * c * sE + z * cE) / f * LS] }
    const P = (A, p) => { const q = proj(A, p); if (SG < 0) q[0] = 1 - q[0]; return q };
    // caminho inverso: do lugar no quadro para o plano na altura z
    function solo(A, u, v, z) { if (SG < 0) u = 1 - u; const a = A * RAD, s = Math.sin(a), c = Math.cos(a), x = (u - .5) / LS, y = (.5 - v) / LS, dir = [-s * cE + c * x - s * sE * y, c * cE + s * x + c * sE * y, -sE + cE * y], t = (z - AL[2] - cam.dist * sE) / dir[2]; return [AL[0] + s * cE * cam.dist + dir[0] * t, AL[1] - c * cE * cam.dist + dir[1] * t, z] }
    const cantos = (q, z0, z1) => { const o = []; for (const x of [q[0], q[1]]) for (const y of [q[2], q[3]]) for (const z of [z0, z1]) o.push([x, y, z]); return o };
    const moldura = (A, pts) => { let a = 9, b = 9, c = -9, d = -9; for (const p of pts) { const q = P(A, p); a = Math.min(a, q[0]); b = Math.min(b, q[1]); c = Math.max(c, q[0]); d = Math.max(d, q[1]) } return [a, b, c, d] };
    const CX = C.caixa, CH = C.chao || CX, CAN = cantos(CX, CX[4], CX[5]), REF = CAN.concat(cantos([mix(CX[0], CX[1], .3), mix(CX[0], CX[1], .7), CX[2], CX[3]], 0, .8));
    // leva o quadro tirado em Ai para o giro A (melhor ajuste plano pelos cantos do apartamento)
    function ajuste(Ai, A) {
      if (Math.abs(volta(Ai - A)) < .01) return [1, 0, 0, 0, 1, 0]; const M = [0, 0, 0, 0, 0, 0], B = [0, 0, 0, 0, 0, 0];
      for (const p of REF) { const a = proj(Ai, p), b = proj(A, p), v = [a[0], a[1], 1]; let n = 0; for (let r = 0; r < 3; r++) { for (let c = r; c < 3; c++) M[n++] += v[r] * v[c]; B[r] += v[r] * b[0]; B[r + 3] += v[r] * b[1] } }
      const [a, b, d, e, f, h] = M, c1 = e * h - f * f, c2 = d * f - b * h, c3 = b * f - d * e, det = a * c1 + b * c2 + d * c3, res = o => [(c1 * B[o] + c2 * B[o + 1] + c3 * B[o + 2]) / det, (c2 * B[o] + (a * h - d * d) * B[o + 1] + (b * d - a * f) * B[o + 2]) / det, (c3 * B[o] + (b * d - a * f) * B[o + 1] + (a * e - b * b) * B[o + 2]) / det];
      return res(0).concat(res(3));
    }

    /* ---------- tela ---------- */
    const raiz = her ? her.raiz : el("div", "md"), ap = el("div", "md-ap fora pondo"), cv = el("canvas", "md-cv"), pts = el("div", "md-pts"), dica = el("p", "md-dica"), bV = el("button", "md-volta");
    const g = cv.getContext("2d"); cv.tabIndex = 0; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", tx("palco")); dica.textContent = tx("arraste"); bV.type = "button"; bV.hidden = true; pts.setAttribute("role", "group"); pts.setAttribute("aria-label", tx("comodos"));
    ap.append(cv, pts, dica); raiz.append(ap, bV); palco.classList.add("md-palco"); if (!her) palco.append(raiz);
    // no alto, à direita: o apartamento, ou o cômodo escolhido. As setas dos cômodos ficam nos cantos de baixo, sempre no mesmo lugar e à vista
    const av = el("p", "md-av", "<b></b><span></span>"), seta = (c, d, k) => { const b = el("button", "md-lado " + c, ico(d)); b.type = "button"; b.hidden = true; b.addEventListener("click", () => entra(outro(k))); raiz.append(b); return b }, outro = k => (sel + k + ordem.length) % ordem.length; av.hidden = true; raiz.append(av);
    const sAn = seta("md-lan", "M15 5l-7 7 7 7", -1), sPx = seta("md-lpx", "M9 5l7 7-7 7", 1);
    const B = ordem.map((r, i) => { const b = el("button", "md-p", "<span>" + (i + 1) + "</span>"); b.type = "button"; b.setAttribute("aria-label", (i + 1) + ", " + T(r.nome)); b.setAttribute("aria-pressed", "false"); b.addEventListener("click", () => entra(i)); pts.append(b); return b });
    const fi = el("div", "md-fi"); C.ficha ? C.ficha.append(fi) : palco.insertAdjacentElement("afterend", fi);

    const diz = c => T(c.textos.entrar) + (c.aviso ? ", " + T(c.aviso) : "");
    let pr = her ? her.pr : null;
    if (C.predio && !pr) {
      pr = el("div", "md-pred"); const f = el("div", "md-foto0"), im = el("img");
      im.alt = T(C.predio.alt); im.decoding = "async"; im.draggable = false; f.append(im); pr.append(f); raiz.prepend(pr); pr.f = f; pr.im = im;
      pr.bs = LUG.map((c, k) => { const n = T(c.numero), b = el("button", "md-302" + (n.includes("\n") ? " duas" : ""), "<span></span>"); b.type = "button"; b.firstChild.textContent = n; b.setAttribute("aria-label", diz(c)); b.addEventListener("click", () => pr.toca(k)); f.append(b); return b });
    }
    if (pr) { pr.b = pr.bs[EU]; pr.toca = (k, foco) => { if (modo === "ap" || modo === "indo") return; if (k === EU) abreAp(foco); else V.vai(k, foco || raiz.contains(document.activeElement) || fi.contains(document.activeElement)) } }

    /* ---------- quadros ---------- */
    // Q[i]: b = arquivo na memória, m = imagem menor (sempre aberta, para o giro nunca falhar), g = imagem cheia (só perto do giro atual), x = maior ainda
    const Q = Array.from({ length: N }, () => ({ e: 0 })), MENOR = toque ? 480 : 640, PERTO = 4, ATRAS = toque ? 1 : 4; let lado = 0, indo = 0, abrindo = 0, tudo = false, rumo = 1;
    const mod = i => ((i % N) + N) % N, longe = (i, j) => { const d = mod(i - j); return Math.min(d, N - d) }, nome = i => String(mod(i) * PASSO).padStart(3, "0") + C.quadros.fim;
    let aj = null; const espera = {}; let nAj = 0;
    function ajudante() {   // quem abre as imagens é um ajudante em paralelo, para não disputar com o dedo
      if (aj !== null) return aj; aj = false; if (!window.Worker || !window.createImageBitmap) return aj;
      try {
        const u = URL.createObjectURL(new Blob(["onmessage=async e=>{const[n,b,w]=e.data;try{const m=await(w?createImageBitmap(b,{resizeWidth:w,resizeHeight:w,resizeQuality:'medium'}).catch(()=>createImageBitmap(b)):createImageBitmap(b));postMessage([n,m],[m])}catch(x){postMessage([n])}}"], { type: "text/javascript" })), w = new Worker(u);
        const cai = () => { aj = false; for (const n in espera) { espera[n](null); delete espera[n] } };
        w.onmessage = e => { const f = espera[e.data[0]]; delete espera[e.data[0]]; f ? f(e.data[1] || null) : e.data[1] && e.data[1].close() }; w.onerror = w.onmessageerror = cai; aj = w; solta.push(() => { w.terminate(); URL.revokeObjectURL(u) });
      } catch (x) { aj = false }
      return aj;
    }
    async function bitmap(b, w) {   // b: Blob, ou <img> quando a página foi aberta direto do disco
      if (b instanceof Blob) {
        const k = ajudante(); if (k) { const m = await new Promise(ok => { const n = ++nAj; espera[n] = ok; setTimeout(() => { if (espera[n]) { delete espera[n]; ok(null) } }, 5000); k.postMessage([n, b, w || 0]) }); if (m) return m }
        if (window.createImageBitmap) try { return await createImageBitmap(b) } catch (x) { }
        const im = new Image(), u = URL.createObjectURL(b); im.src = u; await im.decode(); URL.revokeObjectURL(u); b = im;
      }
      const l = w || b.naturalWidth, o = document.createElement("canvas"); o.width = o.height = l; const c = o.getContext("2d"); c.imageSmoothingQuality = "high"; c.drawImage(b, 0, 0, l, l); return o;
    }
    const larg = m => m.width, some = m => { if (m && m.close) m.close() };
    async function arquivo(u) {
      if (u.startsWith("data:")) { const c = u.indexOf(","), s = atob(u.slice(c + 1)), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type: u.slice(5, u.indexOf(";")) }) }
      if (location.protocol !== "file:") { const r = await fetch(u); if (!r.ok) throw 0; return r.blob() }
      const im = new Image(); im.src = u; await im.decode(); return im;
    }
    let tenta = 0, falhas = 0;
    function denovo() { if (!vivo) return; falhas = 0; Q.forEach(q => { if (!q.e) q.n = 0 }); busca() }   // a internet voltou: pede de novo o que faltou
    async function traz(i) {
      const q = Q[i]; q.e = 1; indo++;
      try {
        const b = await arquivo(url(C.quadros.pasta + nome(i))); if (!vivo) return; let m = await bitmap(b, lado ? Math.min(lado, MENOR) : 0); if (!vivo) return some(m);
        if (!lado) { lado = larg(m); if (lado > MENOR) { q.g = m; m = await bitmap(b, MENOR) } }
        q.b = b; q.m = m; q.e = 2; q.n = falhas = 0; pronto(i);
      } catch (x) { q.e = 0; q.n = (q.n || 0) + 1; falhas++; if (falhas < 9) setTimeout(() => vivo && busca(), 900 * q.n); else if (vivo) { if (raiz.dataset.abre) raiz.dataset.abre = { es: "Sin conexión, reintentando", en: "No connection, retrying" }[lg] || "Sem conexão, tentando de novo"; clearTimeout(tenta); tenta = setTimeout(denovo, 6000) } }
      finally { indo--; if (vivo) { busca(); pede() } }
    }
    // primeiro o quadro da tela, depois um a cada 24 graus, depois o resto, sempre a partir do mais próximo
    function busca() {
      if (falhas > 8) return;
      if (V && !tudo) return;
      const a = mod(Math.round(st.A / PASSO)), pode = i => Q[i].e === 0 && (Q[i].n || 0) < 5; if (!Q.some(q => q.e === 2)) { if (!indo && pode(a)) traz(a); else if (!indo) { const i = Q.findIndex((q, j) => pode(j)); if (i >= 0) traz(i) } return }
      const s = Math.round(24 / PASSO), fila = []; for (let d = 0; d <= N / 2; d += s) fila.push(a + d, a - d); if (tudo) for (let d = 1; d <= N / 2; d++) fila.push(a + d, a - d);
      for (const n of fila) { if (indo > 3) return; const i = mod(n); if (pode(i)) traz(i) }
    }
    // quais ficam abertas em tamanho cheio: a da tela, as da frente do giro e, ao soltar o dedo, primeiro as do ponto em que ele vai parar
    function quais() {
      const a = Math.round(st.A / PASSO), L = [], poe = n => { n = mod(n); if (!L.includes(n)) L.push(n) }; if (iner) { const f = Math.round(iner.fim / PASSO); poe(f); poe(f - rumo) } poe(a);
      for (let d = 1; d <= PERTO; d++) { if (!iner || L.length < 6) poe(a + d * rumo); if (d <= ATRAS && !iner) poe(a - d * rumo) } return L;
    }
    function cheias() {
      if (!lado || lado <= MENOR || !W || S * D <= MENOR * 1.05) return; const L = quais(), a = mod(Math.round(st.A / PASSO));
      Q.forEach((q, i) => { if (q.g && !L.includes(i) && longe(i, a) > ATRAS + 1) { some(q.g); q.g = null } }); if (an) return;
      for (const i of L) { const q = Q[i]; if (abrindo > (iner ? 0 : 1)) return; if (q.b && !q.g && !q.a) { q.a = 1; abrindo++; bitmap(q.b, 0).then(m => { if (!vivo || !quais().includes(i)) some(m); else q.g = m }, () => { }).then(() => { q.a = 0; abrindo--; if (vivo) { cheias(); pede() } }) } }
    }
    let maior = null;
    function extra() {   // quadro maior, se houver pasta para isso, só com tudo parado e de perto
      if (!C.quadros.grande || S * D < lado * 1.15) return; const i = mod(Math.round(st.A / PASSO)); if (C.quadros.giros && !C.quadros.giros.includes(i * PASSO)) return; if (maior && maior.i === i) return; if (maior) some(maior.m); const eu = maior = { i };
      arquivo(url(C.quadros.grande + nome(i))).then(b => bitmap(b, 0)).then(m => { if (vivo && maior === eu) { eu.m = m; pede() } else some(m) }, () => { });
    }

    /* ---------- enquadramento ---------- */
    const st = { A: 0, z: 1, F: [AL[0], AL[1], .4] }, ZM = 3.4; let S = 1, X0 = 0, Y0 = 0, borda = [16, 60, 16, 34], menorS = 1, sel = -1, modo = "", pi = null, movendo = 0;
    const cabe = A => { const b = moldura(A, CAN); return Math.min((W - borda[0] - borda[2]) / (b[2] - b[0]), (H - borda[1] - borda[3]) / (b[3] - b[1])) };
    const escala = A => Math.min(cabe(A), menorS * 1.6);
    const meio = () => [W / 2, borda[1] + (H - borda[1] - borda[3]) / 2];
    // quanto a imagem pode andar para cada lado sem perder o apartamento de vista
    const folga = (b, s, z) => { const f = Math.min(1, z - 1) * .2; return [Math.max(0, (b[2] - b[0]) * s / 2 - (W - borda[0] - borda[2]) / 2) + (z > 1 ? f * W : 0), Math.max(0, (b[3] - b[1]) * s / 2 - (H - borda[1] - borda[3]) / 2) + (z > 1 ? f * H : 0)] };
    function enquadra() {
      S = escala(st.A) * st.z; const b = moldura(st.A, CAN), uc = (b[0] + b[2]) / 2, vc = (b[1] + b[3]) / 2, q = P(st.A, st.F), m = meio(), fo = folga(b, S, st.z);
      const ox = prende((uc - q[0]) * S, -fo[0], fo[0]), oy = prende((vc - q[1]) * S, -fo[1], fo[1]); X0 = m[0] + ox - uc * S; Y0 = m[1] + oy - vc * S;
    }
    const tela = p => { const q = P(st.A, p); return [X0 + q[0] * S, Y0 + q[1] * S] };

    /* ---------- desenho ---------- */
    function cola(im, i, alfa) { const [a, b, c, d, e, f] = ajuste(i * PASSO, st.A); g.globalAlpha = alfa; g.setTransform(D * SG * S * a, D * S * d, D * SG * S * b, D * S * e, D * (X0 + S * (SG < 0 ? 1 - c : c)), D * (Y0 + S * f)); g.drawImage(im, 0, 0, 1, 1) }
    const melhor = i => { const q = Q[mod(i)]; return maior && maior.m && maior.i === mod(i) && !movendo ? maior.m : q.g || q.m };
    const gS = document.createElement("canvas").getContext("2d");
    function sombra() {   // borrão leve no chão, calculado pequeno para não pesar
      const q = .2, w = Math.ceil(W * q), h = Math.ceil(H * q), o = gS.canvas; if (o.width !== w || o.height !== h) { o.width = w; o.height = h } gS.setTransform(1, 0, 0, 1, 0, 0); gS.clearRect(0, 0, w, h); gS.shadowColor = "rgba(84,72,50,.3)"; gS.shadowBlur = S * .05 * q; gS.shadowOffsetX = 4 * w; gS.shadowOffsetY = S * .012 * q; gS.fillStyle = "#000"; gS.beginPath();
      [[CH[0], CH[2]], [CH[1], CH[2]], [CH[1], CH[3]], [CH[0], CH[3]]].forEach((c, n) => { const t = tela([c[0], c[1], CH[4]]); gS[n ? "lineTo" : "moveTo"](t[0] * q - 4 * w, t[1] * q) }); gS.closePath(); gS.fill(); g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "destination-over"; g.drawImage(o, 0, 0, w / q, h / q);
    }
    let pintou = false;
    function desenha() {
      enquadra(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.clearRect(0, 0, cv.width, cv.height); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = movendo ? "medium" : "high";
      const f = st.A / PASSO, i = Math.round(f), d = f - i, j = i + (d < 0 ? -1 : 1), t = prende((Math.abs(d) - .22) / .56, 0, .5), a = melhor(i), b = t > 0 ? melhor(j) : null;
      if (a && b) { cola(a, mod(i), 1 - t); g.globalCompositeOperation = "lighter"; cola(b, mod(j), t); pintou = true }   // soma exata das duas vizinhas, sem piscar
      else { let k = a ? i : b ? j : null; if (k === null) for (let n = 1; n <= N / 2 && k === null; n++) k = melhor(i + n) ? i + n : melhor(i - n) ? i - n : null; if (k !== null) { cola(melhor(k), mod(k), 1); pintou = true } }
      if (pintou && C.sombra) sombra(); g.globalCompositeOperation = "source-over"; pontos();
    }
    function pontos() {
      const L = ordem.map(r => tela(r.p)), min = 46;   // se dois ficarem perto demais, afastam-se um pouco, sempre do mesmo jeito para o mesmo giro
      for (let n = 0; n < 12; n++) { let m = false; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { let x = L[j][0] - L[i][0], y = L[j][1] - L[i][1], d = Math.hypot(x, y) || .01; if (d < min) { const k = (min - d) / 2 / d; x *= k; y *= k; L[i][0] -= x; L[i][1] -= y; L[j][0] += x; L[j][1] += y; m = true } } if (!m) break }
      const cob = st.z > 1.05 ? [bV, av, sAn, sPx].filter(e => !e.hidden).map(e => [e.offsetLeft - 15, e.offsetTop - 15, e.offsetLeft + e.offsetWidth + 15, e.offsetTop + e.offsetHeight + 15]) : [];   // de perto, um número não fica pela metade atrás do botão ou do aviso
      L.forEach((p, i) => { const v = i === sel || p[0] > 17 && p[1] > 17 && p[0] < W - 17 && p[1] < H - 17 && (st.z <= 1.05 || !cob.some(c => p[0] > c[0] && p[0] < c[2] && p[1] > c[1] && p[1] < c[3])); B[i].classList.toggle("longe", !v); B[i].style.transform = "translate3d(" + p[0].toFixed(2) + "px," + p[1].toFixed(2) + "px,0)" }); B.pos = L;
    }
    const pede = () => { if (!raf && vivo && W) raf = requestAnimationFrame(passo) };
    let an = null, iner = null, resolveu = false;
    function passo(t) {
      raf = 0; if (!vivo) return; let segue = false;
      if (an) { if (an.t === null) an.t = t; const k = prende((t - an.t) / an.dur, 0, 1), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2; st.A = mix(an.de.A, an.at.A, e); st.z = Math.exp(mix(Math.log(an.de.z), Math.log(an.at.z), e)); st.F = an.de.F.map((v, n) => mix(v, an.at.F[n], e)); if (k < 1) segue = true; else { const f = an.fim; an = null; if (f) f() } }
      if (iner) { const k = Math.exp(-(t - iner.t) / TAU); st.A = iner.fim - (iner.fim - iner.de) * k; if (Math.abs(iner.fim - st.A) < .04) { st.A = iner.fim; iner = null } else segue = true }
      const antes = movendo; movendo = an || iner && Math.abs(iner.fim - st.A) > 14 ? 2 : iner || pi ? 1 : 0; if (modo === "ap" || modo === "indo") { desenha(); cheias(); busca() } if (!segue && !movendo) extra(); if (segue) pede(); else if (antes && !movendo) pede();
    }
    function anima(at, dur, fim) { iner = null; const d = { A: st.A, z: st.z, F: st.F.slice() }; at = { A: at.A === undefined ? st.A : at.A, z: at.z || st.z, F: at.F || st.F }; if (calmo()) { st.A = at.A; st.z = at.z; st.F = at.F.slice(); an = null; pede(); if (fim) fim(); return } an = { de: d, at, dur, t: null, fim }; pede() }

    function mede() {
      const w = raiz.clientWidth, h = raiz.clientHeight, d = Math.min(toque ? 2.5 : 2, window.devicePixelRatio || 1); if (!w || !h) return; const era = W; if (w !== W || h !== H || d !== D || !cv.width) { W = w; H = h; D = d; cv.width = Math.round(W * D); cv.height = Math.round(H * D) } else return;
      borda = W < 560 ? [14, 66, 14, 36] : [40, 34, 40, 40]; menorS = 9e9; for (let a = 0; a < 360; a += 15) menorS = Math.min(menorS, cabe(a));
      if (!era) { st.A = emPe() ? C.giroEmPe : C.giro; busca() } if (pr) poeFoto(modo === "ap" || modo === "indo"); raf ? 0 : pede(); if (modo === "ap") { enquadra(); desenha() }
    }
    const emPe = () => W / H < .95 && C.giroEmPe !== undefined;

    /* ---------- prédio ---------- */
    function poeFoto(perto) {
      const doLugar = l => emPe() && l.predioEmPe ? Object.assign({}, l.predio, l.predioEmPe) : l.predio, q = doLugar(LUG[0]), c = q.caixa, pad = W < 560 ? 8 : 24, s = Math.min((W - 2 * pad) / ((c[2] - c[0]) * q.w), (H - 2 * pad) / ((c[3] - c[1]) * q.h)), w = q.w * s, h = q.h * s, x = W / 2 - (c[0] + c[2]) / 2 * w, y = H / 2 - (c[1] + c[3]) / 2 * h;
      if (pr.foto !== q.foto) { pr.foto = q.foto; pr.im.src = url(q.foto) } pr.im.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px"; 
      LUG.forEach((l, i) => { const q = doLugar(l), bw = Math.max(48, q.tam[0] * w), bh = Math.max(44, q.tam[1] * h); pr.bs[i].style.cssText = "left:" + (x + q.meio[0] * w) + "px;top:" + (y + q.meio[1] * h) + "px;width:" + bw + "px;height:" + bh + "px;--nx:" + (bw / 2 + (q.ponto[0] - q.meio[0]) * w) + "px;--ny:" + (bh / 2 + (q.ponto[1] - q.meio[1]) * h) + "px" });
      const eu = doLugar(C), mx = x + eu.meio[0] * w, my = y + eu.meio[1] * h, k = Math.min(W * .62 / (eu.tam[0] * w), 9); pr.t = "translate(" + (W / 2 - mx * k) + "px," + (H * .54 - my * k) + "px) scale(" + k + ")"; pr.f.style.transform = perto ? pr.t : "none";
    }
    let vez = 0; const dorme = ms => new Promise(r => setTimeout(r, ms));
    const pronto = () => { if (resolveu) resolveu() };
    const temQuadro = () => Q.some(q => q.m) ? Promise.resolve() : new Promise(r => { resolveu = () => { resolveu = false; r() } });
    // conta os toques no Clarity e no Analytics do site (só depois que a pessoa aceita os cookies). O nome leva o lugar e o cômodo
    const conta = q => { try { if (window.rmTrack) rmTrack("dentro_" + (C.id || "302") + q, { empreendimento: "araucaria" }) } catch (e) {} };
    async function abreAp(jaFoco) {
      if (modo === "ap" || modo === "indo") return; conta(""); const eu = ++vez, foco = jaFoco || raiz.contains(document.activeElement) || !!V && fi.contains(document.activeElement); modo = "indo"; tudo = true; if (foco && !pr) bV.focus({ preventScroll: true }); busca(); st.z = 1; st.A = emPe() ? C.giroEmPe : C.giro; sel = -1; marca();
      if (pr) { pr.classList.add("vai"); pr.bs.forEach(b => b.tabIndex = -1); pr.f.style.transition = calmo() ? "none" : "transform .85s cubic-bezier(.5,0,.3,1)"; pr.f.style.transform = pr.t; if (!calmo()) await dorme(400) }
      await temQuadro(); if (!vivo || eu !== vez) return; desenha(); if (pr) pr.style.opacity = 0; ap.classList.remove("sai", "fora"); modo = "ap"; delete raiz.dataset.abre; bV.hidden = false; rotulo(); ficha(); if (C.aoPronto) C.aoPronto(); if (foco) cv.focus({ preventScroll: true });
      await dorme(calmo() ? 0 : 620); if (!vivo || eu !== vez) return; ap.classList.remove("pondo"); if (pr) pr.style.visibility = "hidden"; pede();
    }
    async function fechaAp() {
      if (modo === "pred") return; fechaFoto(true); if (C.fixo && !pr) return; if (!pr) { if (raiz.classList.contains("md-some")) return; raiz.classList.add("md-some"); if (C.aoSair) C.aoSair(); if (calmo()) fecha(); else setTimeout(fecha, 260); return } const eu = ++vez, foco = raiz.contains(document.activeElement) || fi.contains(document.activeElement); modo = "pred"; an = iner = null; sel = -1; soltaPasso(); marca(); rotulo(); bV.hidden = av.hidden = true; pr.classList.remove("vai"); pr.style.visibility = ""; pr.style.opacity = 1; ap.classList.add("sai", "pondo", "fora"); pr.f.style.transition = calmo() ? "none" : "transform .8s cubic-bezier(.3,0,.2,1)"; pr.f.style.transform = "none"; pr.bs.forEach(b => b.tabIndex = 0); ficha(); if (foco) pr.b.focus({ preventScroll: true });
    }

    /* ---------- cômodos ---------- */
    const rotulo = () => {
      const r = sel >= 0 ? ordem[sel] : null, nm = T(C.lista || C.nome); bV.textContent = r || C.fixo ? tx("inteiro") : tx("predio"); if (C.fixo) bV.hidden = sel < 0 && st.z < 1.05;
      av.firstChild.textContent = r ? T(r.nome) : nm; av.lastChild.textContent = r ? C.fixo ? "" : nm : T(C.aviso); av.hidden = !r && !C.aviso; sAn.hidden = sPx.hidden = !r || !!gr; if (r) [[sAn, "anterior", -1], [sPx, "proximo", 1]].forEach(([b, n, k]) => b.setAttribute("aria-label", tx(n) + ", " + T(ordem[outro(k)].nome)));
    }, marca = () => B.forEach((b, i) => b.setAttribute("aria-pressed", i === sel));
    // o menor giro que deixa o cômodo à vista, sempre parando num quadro exato
    function giroPara(r) { let A = st.A; if (r.ver) { const m = (r.ver[0] + r.ver[1]) / 2, h = (r.ver[1] - r.ver[0]) / 2, d = volta(A - m); if (Math.abs(d) > h) A -= d - Math.sign(d) * h } const n = Math.round(A / PASSO); if (r.ver && Math.abs(volta(n * PASSO - (r.ver[0] + r.ver[1]) / 2)) > (r.ver[1] - r.ver[0]) / 2 + .01) return (A > n * PASSO ? n + 1 : n - 1) * PASSO; return n * PASSO }
    // o botão voltar do celular anda um passo por vez: do cômodo para o apartamento, e dali para o prédio
    let passoC = null, rola = ""; const guarda = () => { if (rola) { const r = rola; rola = ""; setTimeout(() => { history.scrollRestoration = r }, 700) } }, soltaPasso = () => { if (passoC) { const f = passoC; passoC = null; f(); guarda() } };
    function abrePasso() { if (passoC || !window.rmVoltar) return; if (C.fixo && "scrollRestoration" in history && !rola) { rola = history.scrollRestoration; history.scrollRestoration = "manual" } passoC = window.rmVoltar(() => { passoC = null; guarda(); sai1() }) }
    function entra(i) {
      if (modo !== "ap") return; fechaFoto(true); sel = i; abrePasso(); if (C.aoComodo) C.aoComodo(i); conta("_" + ordem[i].id); const r = ordem[i], A = giroPara(r), q = r.area, b = moldura(A, cantos(q, 0, .9)), s = escala(A), z = r.zoom || prende(.86 * Math.min((W - 24) / ((b[2] - b[0]) * s), (H - borda[1] - 20) / ((b[3] - b[1]) * s)), 1.25, W < 560 ? 2.6 : 2.4);
      foi(); marca(); rotulo(); ficha(); anima({ A, z, F: [(q[0] + q[1]) / 2, (q[2] + q[3]) / 2, .4] }, 750 + Math.min(450, Math.abs(A - st.A) * 5));
    }
    function sai1() { fechaFoto(true); soltaPasso(); sel = -1; if (C.aoComodo) C.aoComodo(-1); marca(); rotulo(); ficha(); anima({ z: 1, A: Math.round(st.A / PASSO) * PASSO }, 700); if (C.fixo) bV.hidden = true }
    const volta1 = () => sel >= 0 || C.fixo && st.z > 1.05 ? sai1() : fechaAp();
    bV.addEventListener("click", volta1);

    /* ---------- ficha ---------- */
    // apartamento espelhado (309 e 409): as fotos são as do irmão, viradas como os quadros. espelha: false deixa a foto como está
    const vira = f => SG < 0 && f.espelha !== false;
    function escolha() {   // com o prédio na tela e mais de um lugar: os nomes numa linha só
      fi.textContent = ""; const l = el("div", "md-l so"), t = el("div", "md-t"), g = el("div", "md-lg"), p = el("p"), n = el("p", "md-n"); g.setAttribute("role", "group"); g.setAttribute("aria-label", T(V.textos.lugares));
      LUG.forEach((c, k) => { const b = el("button", "", "<b></b><i></i>"); b.type = "button"; b.firstChild.textContent = T(c.lista || c.numero).replace("\n", " "); b.lastChild.textContent = T(c.aviso || c.situacao); b.setAttribute("aria-label", diz(c)); b.addEventListener("click", () => pr.toca(k)); g.append(b) });
      p.textContent = T(V.textos.escolha); n.textContent = tx("nota"); t.append(g, p); l.append(t); fi.append(l, n);
    }
    function convite(c) {
      const d = el("div", "md-cta"); if (c.wa || c.faz) { const v = el("button", "md-vis"); v.type = "button"; if (c.faz) v.addEventListener("click", c.faz); else v.dataset.wa = c.wa; v.textContent = T(c.texto); d.append(v) }
      if (c.href) { const a = el("a", "md-det"); a.href = c.href; a.textContent = T(c.ver); d.append(a) } return d;
    }
    function ficha() {
      if (V && pr && modo !== "ap") return escolha();
      const r = sel >= 0 ? ordem[sel] : null, f = r && r.fotos && r.fotos.length ? r.fotos : null, foco = fi.contains(document.activeElement) && document.activeElement.className; fi.textContent = ""; const l = el("div", "md-l" + (r ? f ? " foto" : " so" : C.lados ? " viz" : " so")), t = el("div", "md-t"), b = el("b"), p = el("p"); t.setAttribute("aria-live", "polite");
      b.textContent = T(r ? r.nome : C.nome); t.append(b); const m = T(r ? r.medida : C.tipo); if (m) { const i = el("i"); i.textContent = m; t.append(i) } else t.classList.add("sm"); if (!r && C.linha) { const i = el("i", "md-m"); i.textContent = T(C.linha); t.append(i) } if (!r && C.convite && (modo === "ap" || !pr)) t.append(convite(C.convite)); p.textContent = r ? T(r.texto) : tx(modo === "ap" || !pr ? "toque" : "abre"); if (p.textContent) { p.innerHTML = p.innerHTML.replace(/[^\s<>]+-[^\s<>]+/g, '<span class="md-j">$&</span>'); t.append(p) }
      const n = el("p", "md-n"); n.textContent = f ? T(f[0].legenda) || tx("legenda") : tx("nota");
      if (r) {
        l.append(t);
        if (f) {   // uma ou mais fotos, deitadas ou em pé. A que não abrir some sem deixar vazio
          const F = el("div", "md-fs"), vale = f.slice(); l.append(F);
          f.forEach((q, i) => { const h = el("button", "md-f f" + i + (q.h > q.w ? " pe" : "")), im = el("img"); h.type = "button"; h.setAttribute("aria-label", tx("verFoto") + ", " + T(q.alt)); im.alt = T(q.alt); im.decoding = "async"; im.draggable = false; if (q.w) { im.width = q.w; im.height = q.h } if (vira(q)) im.style.transform = "scaleX(-1)"; im.onload = () => h.classList.toggle("pe", im.naturalHeight > im.naturalWidth);
            im.onerror = () => { h.remove(); vale.splice(vale.indexOf(q), 1); F.classList.toggle("dupla", vale.length > 1); if (!vale.length) { F.remove(); l.classList.remove("foto"); n.textContent = tx("nota") } }; im.src = url(q.arq); h.append(im); h.addEventListener("click", () => abreFoto(vale, vale.indexOf(q), h)); F.append(h) });
          F.classList.toggle("dupla", vale.length > 1);
        }
      } else if (C.lados) {   // dos dois lados do nome, o apartamento anterior e o próximo, pelo número
        const s = (c, n, d, v) => { const e = el("button", "md-s " + c, ico(d) + "<span></span>"); e.type = "button"; e.lastChild.textContent = v.n; e.setAttribute("aria-label", tx(n) + ", " + v.n); e.addEventListener("click", v.faz); return e }; l.append(s("md-an", "anterior", "M15 5l-7 7 7 7", C.lados[0]), t, s("md-px", "proximo", "M9 5l7 7-7 7", C.lados[1]));
      } else l.append(t);
      fi.append(l, n); if (foco) { const e = fi.querySelector("." + foco.replace(" pe", "").split(" ").pop()) || cv; e.focus({ preventScroll: true }) }
    }
    let gr = null, lgAntes = 0;
    function abreFoto(fs, i, de) {
      fechaFoto(true); const q = el("figure", "md-gr"), im = el("img"), x = el("button", "md-x", ico("M6 6l12 12M18 6L6 18")), c = el("figcaption"), t = el("span"), poe = k => { i = (i + k + fs.length) % fs.length; im.src = url(fs[i].arq); im.style.transform = vira(fs[i]) ? "scaleX(-1)" : ""; im.alt = T(fs[i].alt); t.textContent = T(fs[i].legenda) || tx("legenda") }; gr = { q, de, poe: fs.length > 1 ? poe : null, sai: window.rmVoltar ? window.rmVoltar(() => fechaFoto()) : null }; im.draggable = false; poe(0);
      const passaF = (n, d, k) => { const b = el("button", "md-s", ico(d)); b.type = "button"; b.setAttribute("aria-label", tx(n)); b.addEventListener("click", () => poe(k)); return b }; if (gr.poe) { c.append(passaF("fotoAntes", "M15 5l-7 7 7 7", -1), t, passaF("fotoDepois", "M9 5l7 7-7 7", 1)); let x0 = null; im.style.touchAction = "pan-y"; im.addEventListener("pointerdown", e => { x0 = e.clientX }); im.addEventListener("pointerup", e => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) poe(e.clientX < x0 ? 1 : -1); x0 = null }) } else c.append(t); x.type = "button"; x.setAttribute("aria-label", tx("fechaFoto")); x.addEventListener("click", () => fechaFoto()); q.append(im, c, x); raiz.append(q); ap.inert = true; rotulo(); bV.hidden = true; av.classList.add("so"); palco.classList.add("md-fg"); q.offsetWidth; q.classList.add("on"); x.focus({ preventScroll: true });
      let topo = 0; for (let e = raiz; e && e !== document.body; e = e.parentElement) topo = Math.max(topo, parseFloat(getComputedStyle(e).scrollMarginTop) || 0); topo += parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0; raiz.style.scrollMarginTop = topo + "px"; const r = raiz.getBoundingClientRect(); if (r.top < topo - 2) gr.rolou = true, raiz.scrollIntoView({ block: "start", behavior: calmo() ? "auto" : "smooth" });
    }
    function fechaFoto(ja) { if (!gr) return; const { q, de, rolou, sai } = gr; gr = null; if (sai) sai(); ap.inert = false; rotulo(); bV.hidden = !!C.fixo && sel < 0 && st.z < 1.05; av.classList.remove("so"); palco.classList.remove("md-fg"); q.classList.remove("on"); ja ? q.remove() : setTimeout(() => q.remove(), 320); if (!ja && de.isConnected) { de.focus({ preventScroll: true }); if (rolou) de.scrollIntoView({ block: "nearest", behavior: calmo() ? "auto" : "smooth" }) } }

    /* ---------- dedo, mouse e teclado ---------- */
    const foi = () => dica.classList.add("foi"), dedos = new Map(); let pn = null, arrastou = 0, parou = false;
    const grausPx = () => prende(57.3 / (3.4 * S * LS / cam.dist), .1, .6);   // o apartamento acompanha o dedo
    const local = e => { const r = raiz.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] };
    // aproxima mantendo parado o ponto que está sob os dedos
    function zoomEm(z, a, b) { b = b || a; const u = (a[0] - X0) / S, v = (a[1] - Y0) / S; st.z = prende(z, 1, ZM); const s = escala(st.A) * st.z, m = meio(), bx = moldura(st.A, CAN), fo = folga(bx, s, st.z), uc = (bx[0] + bx[2]) / 2, vc = (bx[1] + bx[3]) / 2, ox = prende(b[0] - u * s + uc * s - m[0], -fo[0], fo[0]), oy = prende(b[1] - v * s + vc * s - m[1], -fo[1], fo[1]); st.F = solo(st.A, uc - ox / s, vc - oy / s, .4); an = iner = null; enquadra(); pede() }
    const alinha = () => { const f = st.A / PASSO; if (Math.abs(f - Math.round(f)) > .001) assenta(0) };   // nunca parar entre dois quadros
    function assenta(v) { const livre = st.A + prende(v * TAU, -110, 110) * (calmo() ? 0 : 1), fim = Math.round(livre / PASSO) * PASSO; if (calmo()) { st.A = fim; pede(); return } iner = { t: performance.now(), de: st.A, fim }; pede() }
    ap.addEventListener("pointerdown", e => {
      if (modo !== "ap" || e.button > 0) return; dedos.set(e.pointerId, local(e)); arrastou = 0; parou = !!iner && Math.abs(iner.fim - st.A) > 3; if (iner) { iner = null; pede() }   // encostar o dedo para o giro, e esse toque não abre cômodo
      if (dedos.size === 1) { pi = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: null, A: st.A, h: [] } }
      else if (dedos.size === 2) { const [a, b] = [...dedos.values()]; pn = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, z: st.z, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; pi = null; an = iner = null; dedos.forEach((_, id) => { try { ap.setPointerCapture(id) } catch (x) { } }) }
    });
    ap.addEventListener("pointermove", e => {
      if (!dedos.has(e.pointerId)) return; if (e.pointerType === "mouse" && !e.buttons) return solta1(e); dedos.set(e.pointerId, local(e));
      if (pn && dedos.size >= 2) { const [a, b] = [...dedos.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; zoomEm(st.z * d / pn.d, pn.m, m); pn.d = d || 1; pn.m = m; arrastou = 1; foi(); return }
      if (!pi || e.pointerId !== pi.id) return;
      if (pi.x0 === null) { const dx = e.clientX - pi.x; if (Math.abs(dx) < 5 || e.pointerType === "touch" && Math.abs(e.clientY - pi.y) > Math.abs(dx) * 1.6) return; pi.x0 = e.clientX; an = iner = null; pi.A = st.A; pi.g = grausPx(); arrastou = 1; ap.classList.add("pega"); foi(); try { ap.setPointerCapture(e.pointerId) } catch (x) { } }
      const A = pi.A - SG * (e.clientX - pi.x0) * pi.g; rumo = A >= st.A ? 1 : -1; st.A = A; const t = performance.now(); pi.h.push([t, A]); while (pi.h.length > 2 && t - pi.h[0][0] > 90) pi.h.shift(); pede();
    });
    function solta1(e) {
      if (!dedos.delete(e.pointerId)) return; if (pn) { if (dedos.size < 2) { pn = null; assenta(0); if (C.fixo) rotulo(); if (dedos.size === 1) { dedos.clear() } } return }
      if (!pi || pi.id !== e.pointerId) return; const q = pi; pi = null; ap.classList.remove("pega"); if (q.x0 === null) { if (!an) alinha(); return } const h = q.h, n = h.length, t = performance.now(); assenta(n > 1 && t - h[n - 1][0] < 60 ? (h[n - 1][1] - h[0][1]) / Math.max(8, h[n - 1][0] - h[0][0]) : 0);
    }
    ap.addEventListener("pointerup", solta1); ap.addEventListener("pointercancel", solta1);
    ap.addEventListener("click", e => { if ((arrastou || parou) && e.detail) { e.preventDefault(); e.stopPropagation() } arrastou = 0; parou = false }, true);
    ap.addEventListener("touchmove", e => { if (e.touches.length > 1) e.preventDefault() }, { passive: false }); ap.addEventListener("gesturestart", e => e.preventDefault());
    ap.addEventListener("wheel", e => { if (!e.ctrlKey && !palco.closest(".mq-cheia")) return; if (modo !== "ap" || !e.deltaY || (e.deltaY > 0 && st.z <= 1.001 && !e.ctrlKey)) return; e.preventDefault(); zoomEm(st.z * Math.exp(-e.deltaY * (e.deltaMode ? 20 : 1) * (e.ctrlKey ? .01 : .0016)), local(e)); alinha(); if (C.fixo) rotulo() }, { passive: false });
    function tecla(e) {
      if (e.altKey || e.ctrlKey || e.metaKey || document.querySelector("#waModal.open")) return; const k = e.key;
      if (k === "Escape") { if (gr) fechaFoto(); else if (modo === "ap") volta1(); else if (modo === "indo") fechaAp(); else return } else if (gr && gr.poe && (k === "ArrowLeft" || k === "ArrowRight")) gr.poe(k === "ArrowLeft" ? -1 : 1); else if (modo !== "ap" || gr || fi.contains(e.target)) return;
      else if (k === "ArrowLeft" || k === "ArrowRight") { foi(); const alvo = (an ? an.at.A : st.A) + SG * (k === "ArrowLeft" ? 2 : -2) * PASSO, z = an ? an.at.z : st.z, F = an ? an.at.F : st.F; anima({ A: Math.round(alvo / PASSO) * PASSO, z, F }, 320) } else if (k === "+" || k === "=" || k === "-") { const m = meio(); zoomEm(st.z * (k === "-" ? 1 / 1.3 : 1.3), m); alinha(); if (C.fixo) rotulo() } else return;
      e.preventDefault(); e.stopPropagation();
    }
    // o navegador rola a caixa por dentro quando o foco cai num ponto da beirada. O palco nunca pode andar
    ouve(palco, "scroll", e => { if (e.target === palco || raiz.contains(e.target)) e.target.scrollTop = e.target.scrollLeft = 0 }, true);
    ouve(window, "online", denovo); ouve(raiz, "keydown", tecla); if (C.fixo) ouve(document, "keydown", e => { if (e.key === "Escape" && e.target === document.body && !e.defaultPrevented && (gr || modo === "ap" && (sel >= 0 || st.z > 1.05))) tecla(e) }); fi.addEventListener("keydown", tecla);

    /* ---------- começa e termina ---------- */
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => { mede(); if (gr && lgAntes && lgAntes !== innerWidth) requestAnimationFrame(() => { if (gr) raiz.scrollIntoView({ block: "start" }) }); lgAntes = innerWidth }); ro.observe(raiz); solta.push(() => ro.disconnect()) } else ouve(window, "resize", mede);
    function larga() { vivo = false; soltaPasso(); palco.classList.remove("md-fg"); cancelAnimationFrame(raf); solta.forEach(f => f()); Q.forEach(q => { some(q.g); some(q.m) }); if (maior) some(maior.m) }
    function fecha() { if (!vivo) return; larga(); raiz.remove(); fi.remove(); palco.classList.remove("md-palco"); if (aqui === eu1) aqui = null; if (C.aoFechar) C.aoFechar() }
    function passa() { fechaFoto(true); larga(); [ap, bV, av, sAn, sPx, fi].forEach(e => e.remove()); return { raiz, pr } }   // deixa só a foto do prédio para o próximo lugar
    const eu1 = { fecha, passa, volta: () => gr ? fechaFoto() : modo === "ap" ? volta1() : fechaAp(), estado: () => ({ modo, lugar: EU, A: st.A, z: st.z, sel, S, W, H, lado, prontos: Q.filter(q => q.m).length, cheios: Q.filter(q => q.g).length, movendo: !!(an || iner), pontos: (B.pos || []).map(p => p.slice()), moldura: (b => [X0 + b[0] * S, Y0 + b[1] * S, X0 + b[2] * S, Y0 + b[3] * S])(moldura(st.A, CAN)) }) };
    modo = pr ? "pred" : ""; mede(); ficha(); if (!pr) { bV.hidden = false; rotulo(); raiz.dataset.abre = { es: "Abriendo", en: "Opening" }[lg] || "Abrindo" } if (!pr || her) abreAp(her ? her.foco : C.foco); return eu1;
  }

  function varios(palco, G) {
    const um = k => Object.assign({}, G.lugares[k], { ficha: G.ficha, base: G.base, idioma: G.idioma, aoFechar: G.aoFechar, vizinhos: { i: k, lista: G.lugares, textos: G.textos, vai(n, foco) { const her = aqui.passa(); her.foco = foco; aqui = monta(palco, um(n), her) } } });
    return aqui = monta(palco, um(0));
  }

  window.MaqueteDentro = {
    abre(palco, config) { if (aqui) aqui.fecha(); if (config && config.lugares) return varios(palco, config); aqui = monta(palco, config || window.DENTRO_302); return aqui },
    fecha() { if (aqui) aqui.fecha() },
    volta() { if (aqui) aqui.volta() },   // um passo por vez: foto, cômodo, prédio
    estado() { return aqui && aqui.estado() }
  };
})();
