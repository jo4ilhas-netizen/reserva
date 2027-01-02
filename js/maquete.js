/* Maquete do Reserva Araucária. Desenho próprio em canvas, sem biblioteca e sem preço.
   Medidas em metros, tiradas das pranchas A07 e A09 (10/03/2025) e do mapa de vagas (08/12/2026).
   x: 0 = Avenida Amendoeira (norte), 54 = Avenida Inajá (sul). y: 0 = Avenida Araucária (oeste), 10 = fundos (leste). z: altura.
   O status das unidades vem de js/dados.js, que segue js/corretor-mes.js, o mesmo do espelho. */
(function () {
  "use strict";
  const host = document.querySelector("[data-maquete]"); if (!host || host.dataset.pronta) return; host.dataset.pronta = 1;
  const BASE = host.dataset.base || "", html = document.documentElement;
  // português, espanhol e inglês, no idioma da página
  const LI = { es: 1, en: 2 }[host.dataset.idioma || html.getAttribute("data-lang-force") || ""] || 0, T = (...a) => a[LI];
  const UN = {}; window.EMPREENDIMENTOS.araucaria.unidades.forEach(u => UN[u.un] = u);
  const DECO = "302", DECO_ABRE = new Date(2026, 11, 28);   // decorado, inaugura em 28/12/2026
  const livre = u => u !== DECO && !!UN[u] && UN[u].status === "disponivel", abre = u => livre(u) || u === DECO;
  const fin = u => u.slice(1), andar = u => +u[0];

  /* ---------- medidas ---------- */
  const TIPO = { "01": [46.9, 54, 0, 10], "02": [37.29, 46.9, 0, 4.4], "03": [27.73, 37.29, 0, 4.4], "04": [18.17, 27.73, 0, 4.4], "05": [8.3, 18.17, 0, 4.4], "06": [0, 8.3, 0, 10], "07": [18.17, 27.73, 5.65, 10], "08": [27.73, 37.29, 5.65, 10], "09": [37.29, 46.9, 5.65, 10] };
  const COB = { "601": [43.34, 51.98, 2.05, 9.95], "602": [37.29, 43.34, 2.05, 8.65], "603": [27.72, 37.29, 2.05, 8.65] };
  // frente e fundos: j = janelas [centro, largura, alta?], s = sacadas [início, fim], r = ripado de madeira [início, fim], p = pilar
  const FRENTE = {
    "06": { j: [[1.7, 1.75]], s: [[3.54, 7.43]], p: [[7.5, 8.3]] },
    "05": { r: [[8.4, 10.15]], j: [[11.15, 1.75], [14.33, 1.75]], s: [[15.84, 17.4]], p: [[17.45, 18.17]] },
    "04": { p: [[18.17, 18.95]], s: [[19, 20.55]], j: [[22, 1.75], [25.2, 1.75]], r: [[26.75, 27.73]] },
    "03": { r: [[27.73, 28.65]], j: [[30.25, 1.75], [33.5, 1.75]], s: [[34.9, 36.47]], p: [[36.55, 37.29]] },
    "02": { p: [[37.29, 38.05]], s: [[38.15, 39.7]], j: [[41.15, 1.75], [44.3, 1.75]], r: [[45.25, 46.9]] },
    "01": { p: [[46.9, 47.45]], s: [[47.55, 50.6]], j: [[52.25, 1.75]] }
  };
  const FUNDOS = {
    "06": { j: [[4.74, .6, 1], [6.53, 1.2, 1]] },
    "07": { j: [[19.82, 1.2], [21.25, 1.2], [22.85, 1, 1], [25.76, 1.8]] },
    "08": { j: [[30.28, 1.8], [33.45, 1.75], [35.7, 1.2, 1]] },
    "09": { j: [[38.9, 1.2, 1], [41.2, 1.75], [44.3, 1.8]] },
    "01": { j: [[47.8, 1.2, 1], [49.2, .6, 1]] }
  };
  const LADO = { r: [[4.5, 6.5]], g: [[7.5, 9.3]] };
  const VIDRO6 = { "603": [[28.6, 31], [32.3, 34], [35, 36.8]], "602": [[38.4, 40.6], [41.3, 42.9]], "601": [[44.6, 48.6], [49.6, 51.5]] };
  // plantas já publicadas no site. r = recorte da imagem, a = área do apartamento, ia = área que a imagem cobre, x = partes que saem do retângulo (hall, área de serviço), fx/fy = espelhado
  const PF = { f: "flat-planta.jpg", r: [19, 17, 1562, 666] };
  const PLANTA = {
    "01": { f: "2s-planta-final01.jpg", r: [0, 130, 1538, 1800], ia: [45.6, 54, 0, 10], x: [[45.73, 46.9, 4.29, 5.76]] }, "06": { f: "2s-planta-final06.jpg", r: [38, 27, 1232, 1197], ia: [0, 10.2, 0, 10], x: [[8.3, 10.2, 8.33, 10], [8.3, 9.53, 4.27, 5.75]] },
    "03": PF, "05": PF, "02": { ...PF, fx: 1 }, "04": { ...PF, fx: 1 }, "08": { ...PF, fy: 1 }, "09": { ...PF, fx: 1, fy: 1 },
    "601": { f: "cob-601-humanizada.jpg", r: [44, 60, 1481, 1265], a: [43.34, 54, 0, 10], ia: [42.305, 54, 0, 10], x: [[42.305, 43.34, 8.46, 10]] }, "603": { f: "cob-603-humanizada.jpg", r: [45, 47, 1497, 1302], a: [27.72, 37.29, 0, 8.65] }
  };
  // vagas [x0, x1, y0, y1]. Só livre ou reservada; de quem é cada uma não entra no site.
  const VAGAS_G1 = { "28": [.2, 3, 6.85, 11.7], "29": [3, 5.55, 6.85, 11.7], "30": [5.55, 8.2, 6.85, 11.7], "27": [8.25, 13.2, .25, 2.65], "26": [13.2, 18.15, .25, 2.65], "13": [48.65, 53.8, 9.15, 11.6], "14A": [48.65, 53.8, 6.75, 9.1], "14B": [50.1, 52.5, .4, 5.2] };
  for (let i = 0; i < 11; i++) VAGAS_G1[25 - i] = [21.28 + i * 2.487, 21.28 + (i + 1) * 2.487, .25, 5];
  const VAGAS_T = { "12A": [-3.2, 1.85, 5.78, 8.2], "12B": [1.9, 6.9, 5.78, 8.2], "11A": [-3.2, 1.85, 3.3, 5.72], "11B": [1.9, 6.9, 3.3, 5.72] };
  ["10", "9", "8", "7", "6"].forEach((v, i) => VAGAS_T[v] = [2.5 + i * 2.51, 2.5 + (i + 1) * 2.51, -3, 1.8]);
  ["5", "4", "3", "2", "1"].forEach((v, i) => { VAGAS_T[v + "B"] = [19.2 + i * 2.51, 19.2 + (i + 1) * 2.51, 6.8, 11.7]; VAGAS_T[v + "A"] = [19.2 + i * 2.51, 19.2 + (i + 1) * 2.51, 1.95, 6.7] });
  const VAGAS_LIVRES = ["14A", "14B", "2A", "2B", "3A", "3B", "4A", "4B", "7", "8", "9", "10", "11A", "11B", "12A", "12B"];
  const SALAS = { "Sala 01": [42.05, 52.1, 2.9, 11.9, T("Espaço Reserva Mariscal, escritório da construtora, previsto para 2027", "Espacio Reserva Mariscal, oficina de la constructora, previsto para 2027", "Espaço Reserva Mariscal, the developer's office, expected in 2027")], "Sala 02": [36.9, 42.05, 2.9, 11.9, T("Indisponível", "No disponible", "Not available")], "Sala 03": [31.83, 36.9, 2.9, 11.9, T("Vendida", "Vendido", "Sold")] };

  /* ---------- textos ---------- */
  const ONDE = {
    "01": T("Na ponta direita do prédio, na esquina com a Avenida Inajá. Uma suíte e a sacada ficam para a frente e a outra suíte para a lateral.", "En el extremo derecho del edificio, en la esquina con la Avenida Inajá. Una suite y el balcón dan al frente y la otra suite al lateral.", "At the right end of the building, on the corner of Avenida Inajá. One suite and the balcony face the front and the other suite faces the side."),
    "06": T("Na ponta esquerda do prédio, na esquina com a Avenida Amendoeira. Uma suíte e a sacada ficam para a frente e a outra suíte para a lateral.", "En el extremo izquierdo del edificio, en la esquina con la Avenida Amendoeira. Una suite y el balcón dan al frente y la otra suite al lateral.", "At the left end of the building, on the corner of Avenida Amendoeira. One suite and the balcony face the front and the other suite faces the side."),
    f: T("De frente para a Avenida Araucária, do lado em que o sol se põe.", "Con frente a la Avenida Araucária, del lado donde se pone el sol.", "Facing Avenida Araucária, on the side where the sun sets."), b: T("Nos fundos do prédio, do lado em que o sol nasce.", "En la parte de atrás del edificio, del lado donde sale el sol.", "At the back of the building, on the side where the sun rises."),
    "601": T("Na ponta direita do último andar, com terraço para a Avenida Araucária e para a Avenida Inajá.", "En el extremo derecho del último piso, con terraza hacia la Avenida Araucária y la Avenida Inajá.", "At the right end of the top floor, with a terrace facing Avenida Araucária and Avenida Inajá."),
    "602": T("No último andar, entre as outras duas coberturas, com terraço para a Avenida Araucária.", "En el último piso, entre los otros dos penthouses, con terraza hacia la Avenida Araucária.", "On the top floor, between the other two penthouses, with a terrace facing Avenida Araucária."),
    "603": T("No último andar, ao lado do salão gourmet, com terraço para a Avenida Araucária.", "En el último piso, junto al salón gourmet, con terraza hacia la Avenida Araucária.", "On the top floor, next to the gourmet lounge, with a terrace facing Avenida Araucária.")
  };
  const onde = u => ONDE[u] || ONDE[fin(u)] || (+fin(u) >= 7 ? ONDE.b : ONDE.f);
  const nm = v => LI === 2 ? v.toFixed(2) : v.toFixed(2).replace(".", ",");
  const nSu = n => n + (n > 1 ? T(" suítes", " suites", " suites") : T(" suíte", " suite", " suite")), nDo = n => n + (n > 1 ? T(" dormitórios", " dormitorios", " bedrooms") : T(" dormitório", " dormitorio", " bedroom"));
  const tipo = d => d.un === "603" ? T("Cobertura com 1 suíte e 1 dormitório", "Penthouse con 1 suite y 1 dormitorio", "Penthouse with 1 suite and 1 bedroom") : d.tipo === "Flat" ? T("Apartamento de 1 dormitório", "Departamento de 1 dormitorio", "1-bedroom apartment") : d.tipo === "Cobertura" ? T("Cobertura com ", "Penthouse con ", "Penthouse with ") + (d.suites ? nSu(d.suites) : nDo(d.dorms || 1)) : d.suites ? nSu(d.suites) : d.tipo;

  /* ---------- interface ---------- */
  host.classList.add("mq");
  const ico = (d, x) => '<svg viewBox="0 0 24 24" aria-hidden="true"' + (x || "") + '><path d="' + d + '"/></svg>', ROT = "M4.2 12.6A8 8 0 1 0 6.6 6.4L4 8.9M4 4.4v4.5h4.5";
  const toqueTela = matchMedia("(pointer:coarse)").matches;
  host.innerHTML =
    '<div class="mq-abas" role="group" aria-label="' + T("Partes do prédio", "Partes del edificio", "Parts of the building") + '">' + [["apt", T("Apartamentos", "Departamentos", "Apartments")], ["roof", "Rooftop"], ["g1", T("Garagem", "Cocheras", "Garage")], ["ter", T("Térreo", "Planta baja", "Ground floor")]].map((a, i) => '<button type="button" data-m="' + a[0] + '" aria-pressed="' + !i + '">' + a[1] + "</button>").join("") + "</div>" +
    '<div class="mq-palco"><canvas class="mq-cv" tabindex="0" role="img"></canvas>' +
    '<div class="mq-lados" role="group" aria-label="' + T("Lado do prédio", "Lado del edificio", "Side of the building") + '"><button type="button" data-l="o" aria-pressed="true">' + T("Frente", "Frente", "Front") + '</button><button type="button" data-l="l" aria-pressed="false">' + T("Fundos", "Atrás", "Back") + "</button></div>" +
    '<button type="button" class="mq-tela"></button>' +
    '<div class="mq-par mq-gira"><button type="button" class="mq-e" aria-label="' + T("Girar para a esquerda", "Girar a la izquierda", "Rotate left") + '">' + ico(ROT) + '</button><button type="button" class="mq-d" aria-label="' + T("Girar para a direita", "Girar a la derecha", "Rotate right") + '">' + ico(ROT, ' style="transform:scaleX(-1)"') + "</button></div>" +
    '<div class="mq-par mq-zoom"><button type="button" class="mq-mais" aria-label="' + T("Aproximar", "Acercar", "Zoom in") + '">' + ico("M12 5v14M5 12h14") + '</button><button type="button" class="mq-menos" aria-label="' + T("Afastar", "Alejar", "Zoom out") + '">' + ico("M5 12h14") + "</button></div>" +
    '<p class="mq-dica">' + (toqueTela ? T("Arraste para girar.<br>Com dois dedos, aproxime.", "Arrastra para girar.<br>Con dos dedos, acerca.", "Drag to rotate.<br>Pinch to zoom in.") : T("Arraste para girar", "Arrastra para girar", "Drag to rotate")) + '</p>' +
    '<button type="button" class="mq-volta" hidden></button><a class="mq-ir" hidden></a></div>' +
    '<div class="mq-lat"><div class="mq-dfi"></div><div class="mq-dl"></div><div class="mq-lg"></div><div class="mq-fi" role="group" aria-label="' + T("Tipo de apartamento", "Tipo de departamento", "Apartment type") + '"></div>' +
    '<div class="mq-col mq-c1"><div class="mq-res"><button type="button" class="mq-ant">' + ico("M15 5l-7 7 7 7") + "<span>" + T("Anterior", "Anterior", "Previous") + '</span></button><div class="mq-rt" aria-live="polite"></div><button type="button" class="mq-prox">' + ico("M9 5l7 7-7 7") + "<span>" + T("Próximo", "Siguiente", "Next") + '</span></button></div><div class="mq-pn" hidden></div></div>' +
    '<div class="mq-col mq-c2"><div class="mq-sol"><button type="button" class="mq-st" aria-expanded="false"><span></span>' + ico("M6 9l6 6 6-6") + '</button><div class="mq-sc"><span class="mq-est" role="group" aria-label="' + T("Estação do ano", "Estación del año", "Season") + '"><button type="button" data-e="v">' + T("Verão", "Verano", "Summer") + '</button><button type="button" data-e="i">' + T("Inverno", "Invierno", "Winter") + '</button></span><input type="range" min="0" max="100" value="76" aria-label="' + T("Hora do dia", "Hora del día", "Time of day") + '"><output class="mq-hora" aria-live="off"></output></div><p class="mq-nota mq-solx" hidden></p><p class="mq-nota mq-solap" hidden></p><p class="mq-nota">' + T("Calculado para 21 de dezembro e 21 de junho, sem a sombra dos prédios vizinhos.", "Calculado para el 21 de diciembre y el 21 de junio, sin la sombra de los edificios vecinos.", "Calculated for 21 December and 21 June, not counting shade from neighbouring buildings.") + '</p></div>' +
    '<div class="mq-esc"><div class="mq-ch" role="group"></div></div></div>' +
    '<p class="mq-ob">' + T("Maquete e plantas ilustrativas. Disponibilidade sujeita a alteração sem aviso.", "Maqueta y planos ilustrativos. Disponibilidad sujeta a cambios sin aviso.", "Illustrative model and floor plans. Availability subject to change without notice.") + "</p></div>";

  // com a imagem realista por cima, o desenho serve só para calcular etiquetas e toque. Este "papel" aceita tudo e não pinta nada
  function mudo(real) { const o = {}, nada = () => { }; for (const n in real) if (typeof real[n] === "function") o[n] = nada; o.createLinearGradient = o.createRadialGradient = () => ({ addColorStop: nada }); o.measureText = t => { real.font = o.font || real.font; return real.measureText(t) }; return o }
  const $ = q => host.querySelector(q), cv = $(".mq-cv"), gT = cv.getContext("2d"), gN = mudo(gT), pn = $(".mq-pn"), ch = $(".mq-ch"), faixa = $(".mq-sol input"), hora = $(".mq-hora"), volta = $(".mq-volta"), ir = $(".mq-ir"), rt = $(".mq-rt"), tit = $(".mq-st span"), res = $(".mq-res");
  let g = gT;   // gN recebe o desenho quando a imagem realista está por cima, só para calcular etiquetas e toque
  const parado = matchMedia("(prefers-reduced-motion:reduce)"), calmo = () => parado.matches || html.classList.contains("a11y-calmo");

  /* ---------- estado ---------- */
  const st = { ft: 1, yaw: -34, pit: 17, luz: .76, op1: 0, op0: 0, q: 0, gav: 0, luzes: calmo() ? 9 : 0, topo: 0, zm: 1, ox: 0, oy: 0 };
  const al = { ft: 1, yaw: -34, pit: 17, luz: .76, op1: 0, op0: 0, q: 0, gav: 0, topo: 0, zm: 1, ox: 0, oy: 0 };
  let modo = "apt", sel = null, aberta = null, fila = null, foco = null, fv = null, W = 0, H = 0, D = 1, k = 8, OX = 0, OY = 0, raf = 0, ult = 0, visto = calmo();
  let s = 0, c = 1, cz = 1, sz = 0, dx = 0, dy = 0, dz = 0, alvosToque = [];
  let cheia = false, nativa = false, sair = null, intro = null, filtro = "*", ladoV = "", meuSol = false, desliza = false, tampa = false;   // meuSol = a pessoa escolheu a hora, tampa = o apartamento por dentro cobre o prédio, que para de se redesenhar
  const zera = () => { al.zm = 1; al.ox = al.oy = 0 }, para = () => { if (intro !== null) { intro = null; al.yaw = st.yaw } };
  const img = {};
  function pega(n, arq, fim) { if (img[n]) return; img[n] = { ok: 0 }; const i = new Image(); i.onerror = () => { delete img[n] }; i.onload = () => { img[n].i = fim ? fim(i) : i; img[n].ok = 1; pede() }; i.src = BASE + arq }
  const reduz = r => i => { const o = document.createElement("canvas"), m = Math.min(1, 1000 / r[2]); o.width = Math.round(r[2] * m); o.height = Math.round(r[3] * m); const x = o.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(i, r[0], r[1], r[2], r[3], 0, 0, o.width, o.height); return o };
  const tinge = (cor, w) => i => { const o = document.createElement("canvas"); o.width = w; o.height = Math.round(w * i.height / i.width); const x = o.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(i, 0, 0, o.width, o.height); if (cor) { x.globalCompositeOperation = "source-in"; x.fillStyle = cor; x.fillRect(0, 0, o.width, o.height) } return o };

  /* ---------- cor e projeção ---------- */
  const hx = {}, rgb = h => hx[h] || (hx[h] = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)));
  const mix = (a, b, t) => { a = rgb(a); b = rgb(b); return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("") };
  const tom = (h, f) => f >= 0 ? mix(h, "#FFF0D2", Math.min(1, f)) : mix(h, "#34332E", Math.min(1, -f));
  /* ---------- sol ----------
     Posição do sol em Canto Grande (27,2 S, 48,5 O) em 21/12 e em 21/06, na hora de Brasília.
     A frente do prédio olha para o azimute 263 (quase oeste). Medido na foto de drone de 19/10/2026, 8h15, com o sol no azimute 83 e a sombra perpendicular ao prédio. */
  const NOR = { o: [0, -1], l: [0, 1], s: [1, 0], n: [-1, 0] };
  const RAD = Math.PI / 180, mesHoje = new Date().getMonth(); let est = mesHoje >= 9 || mesHoje <= 2 ? "v" : "i";
  function sol(e, h) {
    const dec = (e === "v" ? -23.44 : 23.44) * RAD, lat = -27.2 * RAD, H = (h - 12 + (45 - 48.5) / 15 + (e === "v" ? 2 : -2) / 60) * 15 * RAD;
    const sa = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H), leste = -Math.cos(dec) * Math.sin(H), norte = Math.cos(lat) * Math.sin(dec) - Math.sin(lat) * Math.cos(dec) * Math.cos(H);
    const eixo = a => leste * Math.sin(a * RAD) + norte * Math.cos(a * RAD); return { alt: Math.asin(sa) / RAD, x: eixo(173), y: eixo(83) };   // x e y nos eixos do prédio
  }
  const DIA = {}; ["v", "i"].forEach(e => { let a = 4, b = 20; while (sol(e, a).alt < -.8) a += 1 / 60; while (sol(e, b).alt < -.8) b -= 1 / 60; DIA[e] = [a, b] });
  const horaDe = l => DIA[est][0] + l * (DIA[est][1] - DIA[est][0]), bate = (l, s) => NOR[l][0] * s.x + NOR[l][1] * s.y;
  const hh = h => { const m = Math.round(h * 60), a = Math.floor(m / 60), b = m % 60; return LI ? a + ":" + String(b).padStart(2, "0") : a + "h" + (b ? String(b).padStart(2, "0") : "") };
  let SOL = sol(est, horaDe(.76));
  const luzDe = l => { const f = bate(l, SOL); return -.12 + (f > 0 ? .28 * Math.pow(f, .7) : 0) }, LUZ = { o: () => luzDe("o"), l: () => luzDe("l"), n: () => luzDe("n"), s: () => luzDe("s") };
  // horas de sol direto em cada fachada, de meia em meia hora
  function horas(l, e) { const r = []; let ini = null; for (let h = DIA[e][0]; h <= DIA[e][1] + .01; h += 1 / 12) { const s = sol(e, h), on = s.alt > 0 && bate(l, s) > .04; if (on && ini === null) ini = h; if (ini !== null && (!on || h + 1 / 12 > DIA[e][1] + .01)) { if (h - ini > .4) r.push([Math.round(ini * 2) / 2, Math.round(h * 2) / 2]); ini = null } } return r }
  const faixaH = r => r.map(p => T("das ", "de ", "from ") + hh(p[0]) + T(" às ", " a ", " to ") + hh(p[1])).join(T(" e ", " y ", " and "));
  function solDe(id) {
    const n = fin(id), a6 = andar(id) === 6, L = a6 || +n < 7 ? [["o", T("Sol na frente ", "Sol en el frente ", "Direct sun on the front ")]] : [["l", T("Sol nos fundos ", "Sol en la parte de atrás ", "Direct sun on the back ")]];
    if (!a6 && (n === "01" || n === "06")) L.push([n === "01" ? "s" : "n", T("Na lateral, ", "En el lateral, ", "On the side, ")]);
    return L.map(f => { const v = horas(f[0], "v"), i = horas(f[0], "i"); return f[1] + faixaH(v) + T(" no verão", " en verano", " in summer") + (i.length ? T(" e ", " y ", " and ") + faixaH(i) + T(" no inverno.", " en invierno.", " in winter.") : T(" e sem sol direto no inverno.", " y sin sol directo en invierno.", " and no direct sun in winter.")) }).join(" ") + (!a6 && (n === "08" || n === "09") ? T(" O prédio vizinho, logo atrás, pode fazer sombra em parte desse horário.", " El edificio vecino, justo detrás, puede dar sombra en parte de ese horario.", " The neighbouring building, just behind, may cast shade for part of that time.") : "");
  }
  /* ---------- volta realista ----------
     60 imagens do prédio, uma a cada 6 graus, feitas no computador com a mesma câmera da maquete (17 graus de altura, 130 m de distância).
     Entre uma imagem e outra, a mais próxima é ajustada ao ângulo do dedo. Quando a pessoa para, a imagem encaixa no ângulo exato.
     Na aba Apartamentos o prédio é sempre a imagem. O palco fica claro até a primeira chegar, e o giro espera a imagem do lado que ainda não veio.
     A maquete desenhada só aparece ali se as imagens falharem ou demorarem 7 segundos (VO.sem). */
  const FP = 17, FD = 130, FW = 84, FZ = 8.045, FT = 24.01, PASTA = "img/araucaria/volta/", VO = { m: {}, g: {}, b: {}, aqui: true, abrindo: 0, rumo: 1, lim: 0, on: false, ruim: 0, indo: 0, quer: false, tudo: false, sem: false, preso: false, bom: 0, ng: [] };
  const angulo = i => 2 + 6 * (((i % 60) + 60) % 60), snap = y => Math.round((y - 2) / 6) * 6 + 2, qual = y => ((Math.round((y - 2) / 6) % 60) + 60) % 60, dif = (i, y) => ((angulo(i) - y) % 360 + 540) % 360 - 180;
  const eco = () => !!(navigator.connection && navigator.connection.saveData), foto = () => !VO.sem, PB = () => foto() ? FP : 23, detalhe = () => modo === "apt" && foto() && !al.gav;
  function semFoto() { if (VO.sem) return; VO.sem = true; host.classList.remove("mq-espera"); geral() }
  function traz(i, t) {
    const o = VO[t]; if (o[i] || VO.ruim > 3 && !VO.on) return; if (t === "g") { VO.ng.push(i); if (VO.ng.length > 3) delete o[VO.ng.shift()] } o[i] = { ok: 0 }; VO.indo++; const im = new Image(); im.decoding = "async"; if (!VO.on) im.fetchPriority = "high";
    im.onload = () => { VO.indo--; if (!o[i]) return; o[i].i = im; VO.ruim = 0; if (t === "g") { const q = o[i], f = () => { q.ok = 1; pede() }; im.decode ? im.decode().then(f, f) : f(); return }
      const f = () => { o[i].ok = 1; abreImgs(); if (!VO.on || VO.sem) { VO.on = true; VO.sem = false; VO.bom = st.yaw + dif(i, st.yaw); host.classList.remove("mq-espera"); geral() } comeca(); traMais(); pede() }; !VO.on && im.decode ? im.decode().then(f, f) : f() };
    im.onerror = () => { delete o[i]; VO.indo--; if (t === "g") return; VO.ruim++; if (VO.ruim > 3 && (!VO.on || VO.preso)) semFoto(); if (VO.ruim < 4 || VO.on) setTimeout(traMais, Math.min(30000, 1500 * VO.ruim)) };
    im.src = BASE + PASTA + t + "/v" + String(angulo(i)).padStart(3, "0") + ".webp";
  }
  // primeiro a imagem da tela, sozinha. Depois as vizinhas, uma a cada 24 graus para o giro nunca ficar sem imagem, e por fim o resto
  // no celular, quem ainda não chegou à maquete baixa só as imagens da frente; o resto vem quando ela aparece na tela
  function traMais() {
    if (dOn || !VO.on && VO.indo) return; if (!VO.tudo) { if (!VO.on && W) traz(qual(st.yaw), "m"); return } const a = qual(st.yaw), ate = toqueTela && !visto ? 12 : 30, F = [0, 1, 2, 3, 4]; for (let d = 8; d <= ate; d += 4) F.push(d); for (let d = 5; d <= ate; d++) if (d % 4) F.push(d);
    const v = al.yaw - st.yaw, sg = Math.sign(v), nv = Math.round(Math.abs(v) / 6); if (nv > 3) for (let d = 4; d < nv + 4 && VO.indo < 4; d += 4) { const j = (a + sg * Math.min(d, nv) + 600) % 60; if (!VO.m[j]) traz(j, "m") }   // a caminho de outro lado: primeiro as do trajeto
    for (const d of F) for (const n of [a + d, a - d]) { if (VO.indo > 3) return; const j = (n + 60) % 60; if (!VO.m[j]) traz(j, "m") }
  }
  /* Imagens abertas na memória antes de aparecer. O celular abre o arquivo na hora de pintar e isso travava o giro.
     Ficam abertas só as vizinhas do ângulo atual, primeiro as do lado para onde a pessoa gira. As de trás são fechadas. */
  const PERTO = toqueTela ? 9 : 13, pronta = i => VO.b[i] && VO.b[i].i, longe = (i, a) => { const d = Math.abs(i - a) % 60; return Math.min(d, 60 - d) };
  function fecha(j) { const x = VO.b[j]; delete VO.b[j]; if (x && x.i && x.i.close) x.i.close() }
  function abreImgs() {
    if (!VO.aqui || document.hidden) return; const a = qual(st.yaw), falta = al.yaw - st.yaw, sg = Math.abs(falta) > .5 ? Math.sign(falta) : VO.rumo, F = [a];
    Object.keys(VO.b).forEach(j => { if (longe(+j, a) > PERTO + 2) fecha(j) });
    if (Math.abs(falta) > 15) { for (let d = 1; d <= PERTO; d++) F.push(a + sg * d); for (let d = 1; d <= PERTO; d++) F.push(a - sg * d) } else for (let d = 1; d <= PERTO; d++) F.push(a + sg * d, a - sg * d);
    for (const n of F) { if (VO.abrindo > 2) return; const i = (n + 120) % 60; if (tem(i) && !VO.b[i]) abreUma(i) }
  }
  // quem abre é um ajudante em paralelo (Worker), para não disputar com o dedo. Sem ele, a própria página abre
  let AJ = null, nAJ = 0; const pede1 = {};
  function ajudante() {
    if (AJ !== null) return AJ; AJ = false; if (!window.Worker || !window.createImageBitmap || !window.URL) return AJ;
    try {
      const u = URL.createObjectURL(new Blob(["const B={};onmessage=async e=>{const[n,u]=e.data;try{const b=B[u]||(B[u]=await(await fetch(u,{cache:'force-cache'})).blob());const m=await createImageBitmap(b);postMessage([n,m],[m])}catch(x){delete B[u];postMessage([n])}}"], { type: "text/javascript" })), w = new Worker(u);
      const cai = () => { AJ = false; Object.keys(pede1).forEach(n => { pede1[n](null); delete pede1[n] }) };
      w.onmessage = e => { const [n, m] = e.data, f = pede1[n]; delete pede1[n]; if (f) f(m || null); else if (m) m.close() }; w.onerror = cai; w.onmessageerror = cai; AJ = w;
    } catch (x) { AJ = false }
    return AJ;
  }
  const noAjudante = u => new Promise(ok => { const w = ajudante(); if (!w) return ok(null); const n = ++nAJ; pede1[n] = ok; setTimeout(() => { if (pede1[n]) { delete pede1[n]; ok(null) } }, 4000); w.postMessage([n, u]) });
  function abreUma(i) {
    const im = VO.m[i].i, x = VO.b[i] = {}; VO.abrindo++; const copia = () => { const o = document.createElement("canvas"); o.width = im.naturalWidth; o.height = im.naturalHeight; o.getContext("2d").drawImage(im, 0, 0); return o };
    noAjudante(im.src).then(b => b || (im.decode ? im.decode() : Promise.resolve()).then(() => window.createImageBitmap ? createImageBitmap(im).catch(copia) : copia())).then(b => { VO.abrindo--; if (VO.b[i] !== x) { if (b.close) b.close() } else { x.i = b; comeca(); if (longe(i, qual(st.yaw)) < 3) pede() } abreImgs() }, () => { VO.abrindo--; setTimeout(() => { if (VO.b[i] === x) { delete VO.b[i]; abreImgs(); pede() } }, 4000); abreImgs() });
  }
  function geral() { if (modo === "apt" && !al.gav) al.pit = sel && !foto() ? 26 : PB(); pede() }
  const pertoOk = () => { const a = qual(st.yaw); for (let d = -4; d <= 4; d++) { if (!pronta((a + d + 60) % 60)) return false } return true };
  function comeca() { if (VO.quer && pertoOk()) { VO.quer = false; if (!calmo() && foto() && modo === "apt" && !sel && !host.classList.contains("mexeu")) { intro = 0; pede() } } }
  function chegaPerto() { VO.perto = true; if (VO.pediu || !W) return; VO.pediu = true; VO.tudo = !eco(); traz(qual(al.yaw), "m"); setTimeout(() => { if (!VO.on) semFoto() }, 7000) }
  const proj = (y, q) => { const t = y * RAD, a = Math.sin(t), b = Math.cos(t), p = FP * RAD, x = q[0] - 27, w = q[1] - 5, z = q[2] - FZ, f1 = x * a + w * b, e = z * Math.sin(p) - f1 * Math.cos(p), f = FD / (FD - e); return [(x * b - w * a) * f, (z * Math.cos(p) + f1 * Math.sin(p)) * f, e] };
  const REF = [[0, 0, 0], [54, 0, 0], [54, 12, 0], [0, 12, 0], [0, 0, 17], [54, 0, 17], [54, 12, 17], [0, 12, 17], [27, 0, 0], [27, 0, 17], [27, 12, 17]];
  // leva a imagem do ângulo i para o ângulo y: a melhor correção pelos cantos do prédio, os mais próximos pesam mais
  function ajuste(i, y) {
    if (Math.abs(dif(i, y)) < .02) return [1, 0, 0, 1, 0, 0]; const M = [0, 0, 0, 0, 0, 0], B = [0, 0, 0, 0, 0, 0];
    REF.forEach(q => { const a = proj(angulo(i), q), b = proj(y, q), w = b[2] > 0 ? 1 : .15, v = [a[0], a[1], 1]; let n = 0; for (let r = 0; r < 3; r++) { for (let c = r; c < 3; c++) M[n++] += w * v[r] * v[c]; B[r] += w * v[r] * b[0]; B[r + 3] += w * v[r] * b[1] } });
    const [a, b, d, e, f, h] = M, A = e * h - f * f, C = d * f - b * h, E = b * f - d * e, det = a * A + b * C + d * E, res = o => [(A * B[o] + C * B[o + 1] + E * B[o + 2]) / det, (C * B[o] + (a * h - d * d) * B[o + 1] + (b * d - a * f) * B[o + 2]) / det, (E * B[o] + (b * d - a * f) * B[o + 1] + (a * e - b * b) * B[o + 2]) / det], X = res(0), Y = res(3);
    return [X[0], Y[0], X[1], Y[1], X[2], Y[2]];
  }
  function cola(i, alfa) {
    const px = FW * k * D, G = VO.g[i], im = G && G.ok && px > 1450 && !VO.gira ? G.i : pronta(i) || VO.m[i].i, w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, e = FW / w;
    g.save(); g.globalAlpha = alfa; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.translate(OX, OY - FZ * cz * k); g.scale(k, -k); g.transform(...ajuste(i, st.yaw)); g.translate(0, FT - h * e / 2); g.scale(e, -e); g.drawImage(im, -w / 2, -h / 2); g.restore();
  }
  const tem = i => VO.m[i] && VO.m[i].ok;
  // as duas imagens vizinhas do ângulo atual. No meio do caminho uma se dissolve na outra
  const cand = y => { const a = qual(y), b = a + (dif(a, y) > 0 ? -1 : 1); return [a, b, 2 * a - b, 2 * b - a].map(n => (n + 120) % 60) }, coberto = y => cand(y).some(tem);
  function vizinhas() { const L = cand(st.yaw), [a, b] = L, d = dif(a, st.yaw); if (pronta(a)) { const t = (Math.abs(d) - 1.8) / 2.4; return t > 0 && pronta(b) ? [a, b, t] : [a, a, 0] } let j = L.find(pronta); if (j === undefined) j = L.find(tem); return j === undefined ? null : [j, j, 0] }
  // a sombra é um borrão: calculada em um quinto do tamanho fica igual e não pesa no giro
  const gS = document.createElement("canvas").getContext("2d");
  function sombra(b) { const q = .2, w = Math.ceil(W * q), h = Math.ceil(H * q), o = g; if (gS.canvas.width !== w || gS.canvas.height !== h) { gS.canvas.width = w; gS.canvas.height = h } gS.setTransform(1, 0, 0, 1, 0, 0); gS.clearRect(0, 0, w, h); gS.shadowColor = "rgba(70,60,40,.26)"; gS.shadowBlur = 26 * q; gS.shadowOffsetX = 8 * w; gS.shadowOffsetY = 14 * q; gS.setTransform(q, 0, 0, q, -8 * w, 0); g = gS; caminho(b); g.fillStyle = "#000"; g.fill(); g = o; g.drawImage(gS.canvas, 0, 0, w / q, h / q) }
  function realista(f) {
    const v = vizinhas(); if (!v) return; g.save(); g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = f; if (f < 1) { g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over" }
    const [a, b, c1, d] = BL(); const base = [[a + .4, c1 + .4, -.8], [b - .4, c1 + .4, -.8], [b - .4, d - .4, -.8], [a + .4, d - .4, -.8]]; sombra(base); caminho(base); g.fillStyle = "#CFC6B8"; g.fill(); g.restore();
    cola(v[0], f); if (v[2] > 0) cola(v[1], f * v[2]);
  }
  const LONGE = { o: .04, l: .04, s: .217, n: .217 }, vis = l => NOR[l][0] * s + NOR[l][1] * c < -1e-4 - LONGE[l] * st.ft;
  const cam = (x, y, z) => { x += dx - 27; y += dy - 5; z += dz - FZ; const w = x * s + y * c, e = z * sz - w * cz, f = 1 + (FD / (FD - e) - 1) * st.ft; return [(x * c - y * s) * f, (z * cz + w * sz) * f + FZ * cz] };
  const P = (x, y, z) => { const q = cam(x, y, z); return [OX + q[0] * k, OY - q[1] * k] };
  function caminho(a) { g.beginPath(); for (let i = 0; i < a.length; i++) { const q = P(a[i][0], a[i][1], a[i][2]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]) } g.closePath() }
  function pol(a, cor, traco, lw) { caminho(a); if (cor) { g.fillStyle = cor; g.fill() } g.strokeStyle = traco || cor; g.lineWidth = traco ? lw || 1 : .6; if (traco || cor.length < 8) g.stroke() }
  // plano de cada fachada: u = ao longo dela, w = altura, d = para fora
  const plano = (l, r) => l === "o" ? (u, w, d) => [u, r[2] - d, w] : l === "l" ? (u, w, d) => [u, r[3] + d, w] : l === "s" ? (u, w, d) => [r[1] + d, u, w] : (u, w, d) => [r[0] - d, u, w];
  const face = (f, a, b, z0, z1, d, cor, tr, lw) => pol([f(a, z0, d), f(b, z0, d), f(b, z1, d), f(a, z1, d)], cor, tr, lw);
  function linhas(L, cor, lw) { g.beginPath(); L.forEach(a => { const p = P(...a[0]), q = P(...a[1]); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]) }); g.strokeStyle = cor; g.lineWidth = lw; g.stroke() }
  const passo = (a, b, p) => { const n = Math.max(1, Math.round((b - a) / p)), o = []; for (let i = 1; i < n; i++) o.push(a + (b - a) * i / n); return o };
  function caixa(x0, x1, y0, y1, z0, z1, cor, topo) {
    const r = [x0, x1, y0, y1];
    ["o", "l", "s", "n"].forEach(l => { if (vis(l)) { const f = plano(l, r), e = l === "o" || l === "l"; face(f, e ? x0 : y0, e ? x1 : y1, z0, z1, 0, tom(cor, LUZ[l]())) } });
    if (topo !== 0) pol([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], topo || tom(cor, .35));
  }
  // de trás para a frente: um bloco só espera por outro quando algum plano entre os dois deixa o outro mais longe
  function ordena(L) {
    const perto = (a, b) => { let r = 0; a = a.b; b = b.b; if (a[1] <= b[0] + .02) r |= s < 0 ? 2 : 1; else if (b[1] <= a[0] + .02) r |= s < 0 ? 1 : 2; if (a[3] <= b[2] + .02) r |= c < 0 ? 2 : 1; else if (b[3] <= a[2] + .02) r |= c < 0 ? 1 : 2; return r };
    const resta = L.slice(), o = [];
    while (resta.length) { let i = resta.findIndex(a => resta.every(b => a === b || perto(a, b) !== 1)); if (i < 0) i = 0; o.push(resta.splice(i, 1)[0]) }
    return o;
  }
  // imagem deitada ou em pé sobre um plano: canto de origem, canto à direita e canto abaixo
  function colaImg(i, a, b, d) { const p = P(...a), q = P(...b), r = P(...d); g.save(); g.transform((q[0] - p[0]) / i.width, (q[1] - p[1]) / i.width, (r[0] - p[0]) / i.height, (r[1] - p[1]) / i.height, p[0], p[1]); g.imageSmoothingQuality = "high"; g.drawImage(i, 0, 0); g.restore() }

  /* ---------- cores da maquete ---------- */
  const COR = { laje: "#615D55", lajeT: "#DCD5C9", mad: "#9B7759", madE: "#7C5B42", conc: "#C9C1B4", livre: "#4F5243", vend: "#A19C93", sel: "#C07F4E", deco: "#CDA765", caix: "#1B1A19", vidroV: "#A3A7A3", noite: "#FFE0A0" };
  const acesa = u => { if (u === DECO) return Math.max(0, Math.min(1, st.luzes)); const i = Object.keys(UN).filter(livre).indexOf(u); return Math.max(0, Math.min(1, st.luzes * 1.6 - i * .16)) };
  const corDe = u => u === sel && aberta === u ? COR.sel : livre(u) ? COR.livre : u === DECO ? COR.deco : COR.vend;
  const tomDe = (u, l) => { const f = LUZ[l](); return tom(corDe(u), abre(u) ? f : Math.min(.03, f * .6)) };
  const vidro = (u, l) => abre(u) ? mix("#B9BDA8", COR.noite, acesa(u)) : tom(COR.vidroV, LUZ[l]() * .5);

  function ripado(f, a, b, z0, z1, d, l, fino) { face(f, a, b, z0, z1, d, tom(COR.mad, LUZ[l]())); linhas(passo(a, b, k * D > 17 ? fino || .3 : .62).map(u => [f(u, z0, d), f(u, z1, d)]), tom(COR.madE, LUZ[l]() * .7), Math.max(.5, k * .055)) }
  function grade(f, a, b, z0, z1, d, cor) { g.globalAlpha *= .22; face(f, a, b, z0, z1, d, cor); g.globalAlpha /= .22; linhas(passo(a, b, k * D > 17 ? .22 : .45).map(u => [f(u, z0, d), f(u, z1, d)]).concat([[f(a, z1, d), f(b, z1, d)]]), cor, Math.max(.5, k * .035)) }
  function janela(f, u, l, a, b, z0, z1) {
    face(f, a - .07, b + .07, z0 - .07, z1 + .07, .01, tom(COR.caix, abre(u) ? 0 : .12)); face(f, a, b, z0, z1, .02, vidro(u, l));
    const m = (a + b) / 2, L = b - a > .9 ? [[f(m, z0, .03), f(m, z1, .03)]] : []; if (z1 - z0 > 1.3) L.push([f(a, z0 + .42, .03), f(b, z0 + .42, .03)]); if (L.length) linhas(L, COR.caix, Math.max(.6, k * .05));
  }
  function sacada(f, u, l, a, b, z, prof) {
    const z0 = z + .1, z1 = z + 2.5; g.save(); caminho([f(a, z0, 0), f(b, z0, 0), f(b, z1, 0), f(a, z1, 0)]); g.clip();
    face(f, a, b, z0, z1, 0, "#6E5644");
    pol([f(a, z0, 0), f(b, z0, 0), f(b, z0, -prof), f(a, z0, -prof)], "#C9BBA6");
    face(f, a, b, z0, z1, -prof, tom(COR.mad, -.12)); face(f, a + .3, b - .2, z0, z1 - .25, -prof + .01, vidro(u, l));
    const m = (l === "o" ? s < 0 : s > 0) ? a : b; pol([f(m, z0, 0), f(m, z1, 0), f(m, z1, -prof), f(m, z0, -prof)], tom(COR.mad, -.3)); g.restore();
    grade(f, a, b, z0, z + 1.15, .06, "#262523");
  }
  // um trecho de fachada de um apartamento, desenhado no lugar ou na gaveta aberta
  function trecho(u, l, r, z) {
    const n = fin(u), f = plano(l, r), e = l === "o" || l === "l", a = e ? r[0] : r[2], b = e ? r[1] : r[3], t = l === "o" ? FRENTE[n] : l === "l" ? FUNDOS[n] : LADO, base = tomDe(u, l);
    face(f, a, b, z, z + 2.7, 0, base);
    (t.r || []).forEach(q => ripado(f, q[0], q[1], z, z + 2.7, .04, l));
    (t.p || []).forEach(q => face(f, q[0], q[1], z, z + 2.7, .05, tom(COR.conc, LUZ[l]())));
    (t.s || []).forEach(q => sacada(f, u, l, q[0], q[1], z, 1.4));
    (t.j || []).forEach(q => janela(f, u, l, q[0] - q[1] / 2, q[0] + q[1] / 2, z + (q[2] ? 1.25 : .75), z + 2.3));
    (t.g || []).forEach(q => { janela(f, u, l, q[0], q[1], z + .12, z + 2.35); grade(f, q[0] - .1, q[1] + .1, z + .05, z + 1.1, .12, "#262523") });
    g.globalAlpha *= .15; face(f, a, b, z + 2.42, z + 2.7, .07, "#24231F"); g.globalAlpha /= .15;
    if (l === "o" && (n === "05" || n === "03")) moita(r[1], r[2] - .3, z + .15, .55);
    toque(u, [f(a, z, 0), f(b, z, 0), f(b, z + 2.7, 0), f(a, z + 2.7, 0)]);
  }
  const ladosDe = r => { const o = []; if (r[2] === 0 && vis("o")) o.push("o"); if (r[3] === 10 && vis("l")) o.push("l"); if (r[1] === 54 && vis("s")) o.push("s"); if (r[0] === 0 && vis("n")) o.push("n"); return o };
  function vazio(r, z) {   // o lugar de onde o apartamento saiu
    const L = ladosDe(r); if (!L.length) return; g.save(); g.beginPath();
    L.forEach(l => { const f = plano(l, r), e = l === "o" || l === "l", a = e ? r[0] : r[2], b = e ? r[1] : r[3]; [f(a, z, 0), f(b, z, 0), f(b, z + 2.7, 0), f(a, z + 2.7, 0)].forEach((p, i) => { const q = P(...p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]) }); g.closePath() }); g.clip("nonzero");
    pol([[r[0], r[2], z], [r[1], r[2], z], [r[1], r[3], z], [r[0], r[3], z]], "#D9CFBE");
    if (vis("o")) pol([[r[0], r[3], z], [r[1], r[3], z], [r[1], r[3], z + 2.7], [r[0], r[3], z + 2.7]], "#B7AC9A"); if (vis("l")) pol([[r[0], r[2], z], [r[1], r[2], z], [r[1], r[2], z + 2.7], [r[0], r[2], z + 2.7]], "#B7AC9A");
    if (vis("s")) pol([[r[0], r[2], z], [r[0], r[3], z], [r[0], r[3], z + 2.7], [r[0], r[2], z + 2.7]], "#A39885"); if (vis("n")) pol([[r[1], r[2], z], [r[1], r[3], z], [r[1], r[3], z + 2.7], [r[1], r[2], z + 2.7]], "#A39885");
    g.restore();
  }
  let tampas = [];
  function planta(u, a, z) {
    const p = PLANTA[u] || PLANTA[fin(u)]; a = p && p.a || a; const R = [a].concat(p && p.x || []).map(q => [[q[0], q[2], z], [q[1], q[2], z], [q[1], q[3], z], [q[0], q[3], z]]); R.forEach(q => { tampas.push(q.map(v => P(...v))); pol(q, "#FAF7F1", "#FFFFFF", Math.max(1, k * .12)) }); a = p && p.ia || a;
    if (!p) return; const n = p.f, i = img[n]; if (!i || !i.ok) return;
    const x0 = p.fx ? a[1] : a[0], x1 = p.fx ? a[0] : a[1], y0 = p.fy ? a[2] : a[3], y1 = p.fy ? a[3] : a[2]; g.save(); g.beginPath(); tampas.forEach(q => { q.forEach((v, j) => j ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1])); g.closePath() }); g.clip(); g.globalCompositeOperation = "multiply"; colaImg(i.i, [x0, y0, z], [x1, y0, z], [x0, y1, z]); g.restore();
  }
  const sai = u => { const n = fin(u), v = st.gav; return andar(u) === 6 ? [0, 0, 5.4 * v] : n === "01" ? [8.4 * v, 0, 0] : n === "06" ? [-9.6 * v, 0, 0] : +n >= 7 ? [0, 5.4 * v, 0] : [0, -5.6 * v, 0] };
  function gaveta() {
    if (!aberta || st.gav < .01) return; tampas = []; const u = aberta, m = sai(u), topo6 = andar(u) === 6, X = (PLANTA[u] || PLANTA[fin(u)] || {}).x || [];
    [dx, dy, dz] = m;
    if (topo6) { const r = PLANTA[u] && PLANTA[u].a || COB[u], z = 17.05; ordena([r].concat(X).map(q => ({ b: q, d: () => caixa(q[0], q[1], q[2], q[3], z, z + .35, COR.sel, "#EFE9DE") }))).forEach(q => q.d()); planta(u, r, z + .36) }
    else { const r = TIPO[fin(u)], z = 7.7 + (andar(u) - 3) * 3.1, L = ladosDe(r), corpo = () => ["o", "l", "s", "n"].forEach(l => { if (!vis(l)) return; const f = plano(l, r), e = l === "o" || l === "l", a = e ? r[0] : r[2], b = e ? r[1] : r[3]; if (L.includes(l)) trecho(u, l, r, z); else { face(f, a, b, z, z + 2.7, 0, tom("#D8CDBB", LUZ[l]())); toque(u, [f(a, z, 0), f(b, z, 0), f(b, z + 2.7, 0), f(a, z + 2.7, 0)]) } }); ordena([{ b: r, d: corpo }].concat(X.map(q => ({ b: q, d: () => caixa(q[0], q[1], q[2], q[3], z, z + 2.7, "#D8CDBB", 0) })))).forEach(q => q.d()); planta(u, r, z + 2.71) }
    tampas.forEach(q => alvosToque.push([u, q]));
    dx = dy = dz = 0;
  }

  /* ---------- verde, carros, chão ---------- */
  function bola(x, y, z, r, cor) { const p = P(x, y, z); g.beginPath(); g.arc(p[0], p[1], r * k, 0, 7); g.fillStyle = cor; g.fill() }
  function moita(x, y, z, r) { bola(x - r * .5, y, z, r * .6, "#6E7B52"); bola(x + r * .5, y, z + r * .1, r * .6, "#75835A"); bola(x, y, z + r * .35, r * .65, "#8A9869") }
  const FOLHA = [[0, 0, 0, 1.5], [-1.1, .3, .3, 1.1], [1.1, -.2, .2, 1.15], [-.5, -.7, .9, 1.05], [.6, .6, 1, 1.1], [0, 0, 1.6, .95]];
  function arvore(x, y, h, e) { linhas([[[x, y, 0], [x, y, h * .62]], [[x, y, h * .4], [x + .5, y, h * .6]]], "#7B6A55", Math.max(1, k * .16)); FOLHA.forEach((f, i) => bola(x + f[0] * e, y + f[1] * e, h * .62 + f[2] * e, f[3] * e, ["#65724A", "#6E7B52", "#717F55", "#7D8B5F", "#86956A", "#95A378"][i])) }
  const ARV = [[24.5, -4, 4.6, .85], [40.5, -2.6, 5, .95], [53.6, -3.1, 4.8, .95], [57, 4.6, 5, .95], [57, 8.6, 4.4, .85], [-1.6, -2.4, 4.2, .8]];
  const naFrente = a => a[0] > 54 && vis("s") || a[0] < 0 && vis("n") || a[1] < 0 && vis("o") || a[1] > 12 && vis("l");
  function carro(r, z, cor) { const h = r[1] - r[0] > r[3] - r[2], mx = (r[0] + r[1]) / 2, my = (r[2] + r[3]) / 2, a = h ? 2.1 : .87, b = h ? .87 : 2.1; caixa(mx - a, mx + a, my - b, my + b, z + .15, z + .78, cor, tom(cor, .22)); const a2 = h ? 1.15 : .74, b2 = h ? .74 : 1.15; caixa(mx - a2, mx + a2, my - b2, my + b2, z + .78, z + 1.28, "#5E615F", tom(cor, .3)) }
  const CARRO = ["#8D8B85", "#A09D96", "#7F7E79", "#B3AFA6"];
  function vagas(V, z, pref) { const ab = pref === "T" ? st.op0 : st.op1;
    Object.keys(V).forEach(v => { const r = V[v], L = VAGAS_LIVRES.includes(v), on = fila === pref + v; pol([[r[0] + .06, r[2] + .06, z], [r[1] - .06, r[2] + .06, z], [r[1] - .06, r[3] - .06, z], [r[0] + .06, r[3] - .06, z]], on ? "#E3B78F" : L ? mix("#D5CEC1", "#C3C7B4", ab) : "#D5CEC1", on ? COR.sel : L ? mix("#F6F2EA", "#4F5243", ab) : "#F6F2EA", Math.max(1, k * (L ? .13 : .1))); toque(pref + v, [[r[0], r[2], z], [r[1], r[2], z], [r[1], r[3], z], [r[0], r[3], z]]); if (L) etiq.push([pref + v, P((r[0] + r[1]) / 2, (r[2] + r[3]) / 2 + (pref === "T" ? /^12/.test(v) ? .9 : /^11/.test(v) ? -.9 : 0 : 0), z), v, on ? 2 : 1]) });
  }
  const carros = (V, z) => Object.keys(V).filter(v => !VAGAS_LIVRES.includes(v)).map((v, i) => ({ b: V[v], d: () => carro(V[v], z, CARRO[i % 4]) }));

  function casco(p) { p.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const m = q => { const h = []; q.forEach(v => { while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (v[1] - h[h.length - 2][1]) - (h[h.length - 1][1] - h[h.length - 2][1]) * (v[0] - h[h.length - 2][0]) <= 0) h.pop(); h.push(v) }); h.pop(); return h }; return m(p).concat(m(p.slice().reverse())) }
  const BF = [-8.94, 63.76, -10.91, 14.09], BL = () => (W < 560 ? [-7.6, 61.8, -8, 13.4] : [-9, 63.2, -9, 13.8]).map((v, i) => v + (BF[i] - v) * st.ft);
  function chao() {
    const q = (x0, x1, y0, y1, cor) => pol([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], cor);
    g.save(); g.shadowColor = "rgba(70,60,40,.22)"; g.shadowBlur = 26 * D; g.shadowOffsetY = 14 * D; const [X0, X1, Y0, Y1] = BL(); caixa(X0, X1, Y0, Y1, -1.1, 0, "#D3C8B6", "#E6DFD3"); g.restore();
    q(X0, X1, Y0, -5.5, "#D5CDC0"); q(X0, -5.2, -5.5, Y1, "#D5CDC0"); q(59.4, X1, -5.5, Y1, "#D5CDC0");
    linhas([[[-4.4, -4.9, 0], [58.6, -4.9, 0]], [[-4.4, -4.9, 0], [-4.4, 12, 0]], [[58.6, -4.9, 0], [58.6, 12, 0]]], "#C08A72", Math.max(1, k * .16));
    q(-5.2, 59.4, 12, 12.7, "#A9B48C"); q(-3.2, 2.3, -3.2, -.2, "#B5BF9A"); q(41, 44.4, -3, 1.8, "#B5BF9A"); q(31.8, 32.9, -3, 1.8, "#B5BF9A"); q(49.5, 57.3, -3.1, -.2, "#B5BF9A"); q(54.2, 57.1, 1.5, 9.2, "#B5BF9A"); q(19.2, 31.7, -3.1, 1.85, "#CBCFB4");
    // sombra do prédio, que muda de lado com o sol
    const alt = 17 * (1 - Math.max(st.op1 * .75, st.op0)), so = Math.max(6, SOL.alt), co = Math.min(3.2, 1 / Math.tan(so * RAD)) / Math.max(.01, Math.hypot(SOL.x, SOL.y)), sy = -SOL.y * co * alt, sx = -SOL.x * co * alt; if (alt > .5) { const b = [[0, 0], [54, 0], [54, 12], [0, 12]], h = casco(b.concat(b.map(p => [p[0] + sx, p[1] + sy]))); g.save(); caminho([[X0, Y0, 0], [X1, Y0, 0], [X1, Y1, 0], [X0, Y1, 0]]); g.clip(); g.globalAlpha = .17; caminho(h.map(p => [p[0], p[1], 0])); g.fillStyle = "#3A372E"; g.fill(); g.restore() }
    g.globalAlpha = .1; q(-.6, 54.6, -.9, 12, "#3A372E"); g.globalAlpha = 1;
  }

  /* ---------- andares ---------- */
  const ESC = T("Escada e elevador", "Escalera y ascensor", "Stairs and lift"), nSala = n => LI === 1 ? n.replace("Sala", "Local") : LI === 2 ? n.replace("Sala", "Unit") : n;
  function terreo() {
    const o = st.op0, h = 4 - 2.9 * o, L = [], piso = (r, cor) => pol([[r[0], r[2], .02], [r[1], r[2], .02], [r[1], r[3], .02], [r[0], r[3], .02]], cor);
    piso([-3.3, 31.8, -3.05, 11.9], "#E2DACD"); piso([31.8, 52.1, -3.05, 2.9], "#DAD2C5"); vagas(VAGAS_T, .04, "T");
    [[34.4, 36.9], [36.9, 39.4], [45.6, 48.1]].forEach(x => pol([[x[0], -3, .04], [x[1], -3, .04], [x[1], 1.9, .04], [x[0], 1.9, .04]], "#DAD2C5", "#F6F2EA", Math.max(1, k * .09)));
    const sala = (r, cor) => { caixa(r[0], r[1], r[2], r[3], 0, h, "#CFC7BA", "#B7AD9E"); if (o < .02) return; const e = .17, a = [r[0] + e, r[1] - e, r[2] + e, r[3] - e], z = h - 1; g.save(); caminho([[a[0], a[2], h], [a[1], a[2], h], [a[1], a[3], h], [a[0], a[3], h]]); g.clip(); pol([[a[0], a[2], z], [a[1], a[2], z], [a[1], a[3], z], [a[0], a[3], z]], cor); const y = vis("o") ? a[3] : a[2], x = s < 0 ? a[0] : a[1]; pol([[a[0], y, z], [a[1], y, z], [a[1], y, h], [a[0], y, h]], "#D9D0C2"); pol([[x, a[2], z], [x, a[3], z], [x, a[3], h], [x, a[2], h]], "#CBC1B2"); g.restore() };
    [[5.7, 9.5], [9.5, 11.9]].forEach(y => L.push({ b: [8.4, 17.3, ...y], d: () => sala([8.4, 17.3, ...y], "#EDE7DC") })); L.push( { b: [8.8, 12.1, 3.3, 5.6], d: () => sala([8.8, 12.1, 3.3, 5.6], "#F0DDBB") });
    Object.keys(SALAS).forEach(n => { const r = SALAS[n]; L.push({ b: r, d: () => { sala(r, fila === n ? "#E3B78F" : "#F1ECE3"); if (vis("o")) { const f = plano("o", r); face(f, r[0] + .12, r[1] - .12, .1, h - .1, .02, "#EFD9AE"); linhas(passo(r[0], r[1], 1.7).map(u => [f(u, .1, .03), f(u, h - .1, .03)]).concat([[f(r[0], h * .72, .03), f(r[1], h * .72, .03)]]), "#6A655B", Math.max(.6, k * .05)) } if (n === "Sala 01" && vis("s")) { const f = plano("s", r); face(f, 3, 9.5, .1, h - .1, .02, "#E6CFA2"); linhas(passo(3, 9.5, 1.6).map(u => [f(u, .1, .03), f(u, h - .1, .03)]), "#6A655B", Math.max(.6, k * .05)) } toque(n, [[r[0], r[2], h], [r[1], r[2], h], [r[1], r[3], h], [r[0], r[3], h]]) } }) });
    if (o < .6) [.6, 7.9, 18.6, 25.4, 32, 38.4, 44.6, 50.4, 53.5].forEach(x => L.push({ b: [x - .22, x + .22, .3, .75], d: () => caixa(x - .22, x + .22, .3, .75, 0, 4 * (1 - o), "#B9B1A4") }));
    carros(VAGAS_T, .04).forEach(x => L.push(x)); ordena(L).forEach(x => x.d());
    if (o > .5) { const e = (t, x, y, z) => rotulos.push([t, P(x, y, z), (o - .5) * 2]); Object.keys(SALAS).forEach(n => { const r = SALAS[n]; e(nSala(n), (r[0] + r[1]) / 2, 7.4, h - 1) }); e(T("Minimercado 24h", "Minimercado 24 h", "24-hour mini market"), 10.4, 4.4, h); e(T("Recepção", "Recepción", "Reception"), 15.6, 4, .1); e(ESC, 12.8, 7.7, h) }
  }
  function garagem() {
    const o = st.op1, zt = 7.3 - 2.2 * o, R = [-.3, 54.3, -.3, 11.95]; caixa(R[0], R[1], R[2], R[3], 4, 4.38, COR.laje, "#E2DACD");
    const par = l => { const f = plano(l, R), e = l === "o" || l === "l", a = e ? R[0] : R[2], b = e ? R[1] : R[3]; if (l === "l") face(f, a, b, 4.38, zt, 0, tom("#BDB4A6", LUZ[l]())); else if (l === "s") { ripado(f, a, 8.6, 4.38, zt, 0, l); face(f, 8.6, b, 4.38, zt, 0, "#C4CBC7"); linhas(passo(8.6, b, 1.1).map(u => [f(u, 4.38, .02), f(u, zt, .02)]), "#6A655B", Math.max(.6, k * .05)) } else ripado(f, a, b, 4.38, zt, 0, l); if (l === "o" && img.logo && img.logo.ok && o < .5) { const i = img.logo.i, w = 4.1, hh = w * i.height / i.width; g.save(); g.globalAlpha *= 1 - o * 2; colaImg(i, f(41.2, 5.86 + hh / 2, .06), f(41.2 + w, 5.86 + hh / 2, .06), f(41.2, 5.86 - hh / 2, .06)); g.restore() } };
    if (o > .01) {
      const z = 4.4; vagas(VAGAS_G1, z, "G"); const dentro = (l, a) => { if (!vis(l)) pol(a, "#D3C9B9") };
      dentro("l", [[0, 11.95, z], [54, 11.95, z], [54, 11.95, zt], [0, 11.95, zt]]); dentro("o", [[0, 0, z], [54, 0, z], [54, 0, zt], [0, 0, zt]]); dentro("n", [[0, 0, z], [0, 11.95, z], [0, 11.95, zt], [0, 0, zt]]); dentro("s", [[54, 0, z], [54, 11.95, z], [54, 11.95, zt], [54, 0, zt]]);
      pol([[8.35, 8.5, z + .01], [17.3, 8.5, z + .01], [18.7, 11.7, z + .01], [8.35, 11.7, z + .01]], "#B8AFA1"); linhas(passo(8.35, 17.6, .5).map(x => [[x, 8.5, z + .02], [x, 11.7, z + .02]]), "#A69C8C", 1);
      const L = carros(VAGAS_G1, z); L.push({ b: [8.25, 17.25, 5.7, 8.43], d: () => caixa(8.25, 17.25, 5.7, 8.43, z, z + 1.3, "#CFC7BA", "#F1ECE3") }); ordena(L).forEach(x => x.d());
      if (o > .5) { rotulos.push([T("Rampa", "Rampa", "Ramp"), P(15.2, 10.4, z), (o - .5) * 2]); rotulos.push([ESC, P(12, 6.3, z + 1.3), (o - .5) * 2]) }
    }
    ["o", "l", "s", "n"].forEach(l => { if (vis(l)) par(l) });
  }
  function apartamentos() {
    caixa(-.35, 54.35, -.35, 12, 7.3, 7.7, COR.laje, COR.lajeT);
    for (let a = 3; a <= 5; a++) {
      const z = 7.7 + (a - 3) * 3.1;
      if (vis("l")) { const f = plano("l", [0, 54, 0, 10]); g.save(); caminho([f(10.2, z, 0), f(18.17, z, 0), f(18.17, z + 2.7, 0), f(10.2, z + 2.7, 0)]); g.clip(); pol([f(10.2, z, 0), f(18.17, z, 0), f(18.17, z, -1.5), f(10.2, z, -1.5)], "#C9C1B4"); face(f, 10.2, 18.17, z, z + 2.7, -1.5, tom(COR.conc, LUZ.l() - .1)); const m = s > 0 ? 10.2 : 18.17; pol([f(m, z, 0), f(m, z + 2.7, 0), f(m, z + 2.7, -1.5), f(m, z, -1.5)], tom(COR.conc, -.2)); g.restore(); face(f, 8.3, 10.2, z, z + 2.7, 0, aberta === a + "06" ? tom(COR.conc, LUZ.l()) : tomDe(a + "06", "l")) }
      Object.keys(TIPO).forEach(n => { const u = a + n, r = TIPO[n], L = ladosDe(r); if (!L.length) return; if (u === aberta && st.gav > .01) vazio(r, z); else L.forEach(l => trecho(u, l, r, z)); const e = L.includes("o") && !(n === "01" && s < -.8) && !(n === "06" && s > .8) ? P((r[0] + r[1]) / 2, 0, z + 1.35) : L.includes("l") && Math.abs(s) < .85 ? P((r[0] + r[1]) / 2, 10, z + 1.35) : L.includes("s") ? P(54, 5, z + 1.35) : L.includes("n") ? P(0, 5, z + 1.35) : null; if (e && !(u === aberta && st.gav > .01)) etiq.push([u, e, u, livre(u) ? 1 : u === DECO ? 3 : 0, L.includes("o") || L.includes("l") ? Math.abs(P(r[0], 0, 0)[0] - P(r[1], 0, 0)[0]) : 99]) });
      caixa(-.35, 54.35, -.35, 10.35, z + 2.7, z + 3.1, COR.laje, COR.lajeT);
    }
  }
  /* os lugares do rooftop: o pino abre a foto de cada um (img/araucaria/rooftop). p = posição no desenho, o = parte da foto que fica no quadro */
  const RF = [
    { f: "piscina", m: 1, w: 2400, o: "72% 62%", p: [2.4, 3.4, 1.4], n: T("Piscina", "Piscina", "Pool"), t: T("Piscina climatizada com deck e espreguiçadeiras, no 6º andar.", "Piscina climatizada con deck y reposeras, en el 6.º piso.", "Heated pool with deck and sun loungers, on the 6th floor.") },
    { f: "prainha", w: 1400, o: "0% 20%", p: [2.4, 8.4, 1.4], n: T("Prainha", "Playita", "Kids' splash area"), t: T("A parte rasa da piscina, para as crianças, vista de cima.", "La parte baja de la piscina, para los niños, vista desde arriba.", "The shallow end of the pool, for children, seen from above.") },
    { f: "spa", m: 1, w: 2000, o: "100% 50%", p: [6.4, 1.3, 1.4], n: "Spa", t: T("O spa fica no deck do rooftop, ao lado da piscina.", "El spa está en el deck del rooftop, al lado de la piscina.", "The spa sits on the rooftop deck, next to the pool.") },
    { f: "terraco", w: 1280, o: "22% 50%", p: [13.4, .9, .1], n: T("Terraço", "Terraza", "Terrace"), t: T("Terraço aberto, ao lado do salão gourmet.", "Terraza abierta, al lado del salón gourmet.", "Open terrace, next to the gourmet lounge.") },
    { f: "salao", m: 1, w: 2400, o: "38% 60%", p: [23.5, 4.9, 3.2], n: T("Salão gourmet", "Salón gourmet", "Gourmet lounge"), t: T("Salão gourmet com mesas, bancada e sofá, aberto para o terraço.", "Salón gourmet con mesas, barra y sofá, abierto a la terraza.", "Gourmet lounge with tables, counter and sofa, open to the terrace.") }];
  let pinos = [];
  function rooftop() {
    const z = 17, L = [], add = (b, d) => L.push({ b, d });
    add([0, 7.45, 0, 10], () => {
      const zt = z + 1.35, v = (l) => { const f = plano(l, [0, 7.45, 0, 10]), e = l === "o" || l === "l"; g.globalAlpha *= .3; face(f, 0, e ? 7.45 : 10, zt, zt + 1.05, 0, "#DCEBEA"); g.globalAlpha /= .3; linhas([[f(0, zt + 1.05, 0), f(e ? 7.45 : 10, zt + 1.05, 0)]], "rgba(255,255,255,.9)", Math.max(.8, k * .06)) };
      caixa(0, 7.45, 0, 10, z, zt, COR.conc, "#D9C8AC"); ["o", "l", "n"].forEach(l => vis(l) || v(l));
      const a = (x0, x1, y0, y1, cor, t) => pol([[x0, y0, zt + .01], [x1, y0, zt + .01], [x1, y1, zt + .01], [x0, y1, zt + .01]], cor, t, Math.max(1, k * .12)); a(.35, 4.35, .5, 9.6, "#7FB3B8", "#F3EFE6"); a(.35, 4.35, 7.1, 9.6, "#A5CDCC"); linhas([[[.5, 2.6, zt + .02], [2.6, 3.3, zt + .02]], [[1.6, 5.2, zt + .02], [4, 5.9, zt + .02]]], "rgba(255,255,255,.55)", Math.max(.7, k * .07)); a(5, 7, .6, 2.6, "#7FB3B8", "#F3EFE6");
      [4.6, 5.9, 7.2, 8.5].forEach(y => { caixa(5.2, 7, y, y + .7, zt, zt + .22, "#EFEAE0", "#FBF9F5") }); ["o", "l", "n"].forEach(l => vis(l) && v(l));
    });
    add([8.35, 17.3, 5.6, 8.5], () => { caixa(8.35, 17.3, 5.6, 8.5, z, z + 6.4, "#D9D2C6"); if (vis("o") && img.rm && img.rm.ok) { const i = img.rm.i, w = 2.7; colaImg(i, [11.4, 5.58, z + 5.4], [11.4 + w, 5.58, z + 5.4], [11.4, 5.58, z + 5.4 - w]) } });
    add([9.4, 43.34, 8.66, 9.95], () => caixa(9.4, 43.34, 8.66, 9.95, z, z + 2.9, COR.conc));
    add([19.3, 27.7, 2.05, 8.65], () => { const r = [19.3, 27.7, 2.05, 8.65]; caixa(...r, z, z + 2.9, COR.conc); ["o", "n"].forEach(l => { if (!vis(l)) return; const f = plano(l, r), a = l === "o" ? 19.6 : 2.4, b = l === "o" ? 27.4 : 8.3; face(f, a, b, z + .1, z + 2.55, .02, tom("#EFD9AE", LUZ[l]() * .5)); linhas(passo(a, b, 1.55).map(u => [f(u, z + .1, .03), f(u, z + 2.55, .03)]), COR.caix, Math.max(.6, k * .06)) }); caixa(19.1, 27.7, 1.2, 8.65, z + 2.9, z + 3.2, COR.laje, "#DED7CB") });
    Object.keys(COB).forEach(u => add([COB[u][0], COB[u][1], COB[u][2], COB[u][3]], () => {
      const r = COB[u]; if (u === aberta && st.gav > .01) { const a = PLANTA[u] && PLANTA[u].a || r; pol([[a[0], a[2], z + .06], [a[1], a[2], z + .06], [a[1], a[3], z + .06], [a[0], a[3], z + .06]], "#C9BDA9"); return }
      ["o", "l", "s", "n"].forEach(l => { if (!vis(l)) return; const f = plano(l, r), e = l === "o" || l === "l", a = e ? r[0] : r[2], b = e ? r[1] : r[3]; face(f, a, b, z, z + 2.9, 0, tomDe(u, l)); if (l === "o") VIDRO6[u].forEach(q => janela(f, u, l, q[0], q[1], z + .1, z + 2.4)); if (u === "601" && l === "s") { janela(f, u, l, 7.3, 9.1, z + .1, z + 2.35); janela(f, u, l, 5.6, 6.2, z + 1.3, z + 2.3) } if (u === "601" && l === "l") janela(f, u, l, 47.1, 47.7, z + 1.3, z + 2.3); toque(u, [f(a, z, 0), f(b, z, 0), f(b, z + 2.9, 0), f(a, z + 2.9, 0)]) });
      caixa(r[0], r[1] + (u === "601" ? .5 : 0), 1.2, r[3], z + 2.9, z + 3.2, COR.laje, mix("#DED7CB", corDe(u), .42)); toque(u, [[r[0], 1.2, z + 3.2], [r[1], 1.2, z + 3.2], [r[1], r[3], z + 3.2], [r[0], r[3], z + 3.2]]);
      etiq.push([u, vis("o") ? P((r[0] + r[1]) / 2, 2.05, z + 1.6) : P((r[0] + r[1]) / 2, (1.2 + r[3]) / 2, z + 3.2), u, livre(u) ? 1 : 0, 99]);
    }));
    const pilar = (x0, x1, y0, y1, h) => add([x0, x1, y0, y1], () => { caixa(x0, x1, y0, y1, z, z + h, COR.conc); [.3, .7].forEach(t => { const x = x0 + (x1 - x0) * t, y = (y0 + y1) / 2; linhas([[[x, y, z + h], [x, y, z + h + 1.3]]], "#57544C", Math.max(1.2, k * .24)); linhas([[[x, y, z + h + .95], [x, y, z + h + 1.35]]], "#4A4842", Math.max(1.6, k * .34)) }) });
    pilar(7.5, 8.3, -.3, 0, 3.4); pilar(17.5, 18.95, -.3, .55, 3.4); pilar(36.55, 38.05, -.3, .55, 3.4); pilar(46.9, 47.6, -.3, .55, 3.4); pilar(18.2, 19.1, 9.97, 10.3, 3.4); pilar(36.5, 38.1, 9.97, 10.3, 3.4);
    [27.72, 37.29, 43.34].forEach(x => add([x - .07, x + .07, .56, 2.04], () => caixa(x - .07, x + .07, .56, 2.04, z, z + 2.3, COR.conc)));
    const muro = (x0, x1, y0, y1, l) => add([x0, x1, y0, y1], () => { caixa(x0, x1, y0, y1, z, z + .5, COR.conc); const r = [x0, x1, y0, y1], e = l === "o" || l === "l"; grade(plano(l, r), e ? x0 : y0, e ? x1 : y1, z + .5, z + 1.15, 0, "#2E2D2A") });
    [[8.35, 17.45], [19, 36.5], [38.1, 46.85], [47.65, 54]].forEach(q => muro(q[0], q[1], -.2, 0, "o")); muro(54, 54.2, 0, 10, "s"); muro(43.4, 54, 10, 10.2, "l");
    [[10.2, 2.6, .8], [16.6, 1.5, .65], [53.2, 9.2, .5], [53.3, .8, .45]].forEach(q => add([q[0] - .4, q[0] + .4, q[1] - .4, q[1] + .4], () => moita(q[0], q[1], z + .5, q[2])));
    add([12.2, 14.6, 1.6, 3.4], () => { caixa(12.2, 14.6, 2.7, 3.4, z, z + .45, "#E9E3D7", "#F7F3EB"); caixa(12.9, 13.9, 1.6, 2.2, z, z + .3, "#B08D6C") });
    ordena(L).forEach(x => x.d());
    if (st.topo > .5) RF.forEach((r, i) => rotulos.push([r.n, P(...r.p.slice(0, 2), z + r.p[2]), (st.topo - .5) * 2, i]));
  }

  /* ---------- etiquetas ---------- */
  let etiq = [], rotulos = [], ocup = [];
  const cabe = (x, y, w, h) => { if (ocup.some(o => Math.abs(o[0] - x) < (o[2] + w) / 2 + 2 && Math.abs(o[1] - y) < (o[3] + h) / 2 + 1)) return false; ocup.push([x, y, w, h]); return true };
  function toque(id, a) { alvosToque.push([id, a.map(p => P(...p))]) }
  const FN = (p, t) => p + " " + t + "px Lato,system-ui,sans-serif";
  function larg(t, tam, tp) { g.font = FN(700, tam); let w = g.measureText(t).width + tam * 1.05; if (tp) { g.font = FN(400, tam * .96); w += g.measureText(tp).width + tam * .5 } return Math.max(tam * 2.1, w) }
  // no prédio fica só o número; o tipo aparece no apartamento escolhido e no que está sob o mouse
  let pairo = ""; const tipoEt = u => !UN[u] ? "" : grupo(u) === "c" ? tipo(UN[u]) : curto(u);
  // etiquetas vizinhas se afastam para os lados, sem salto quando o prédio gira
  function afasta(es, h) {
    const dentro = e => { const b = e[1][0], m = e.w / 2 + 4; e.x = Math.max(b - 60, Math.min(b + 60, e.x)); e.x = Math.max(Math.min(m, b + m), Math.min(Math.max(W - m, b - m), e.x)) };
    es.forEach(e => { e.x = e[1][0]; dentro(e) });
    for (let n = 0; n < 40; n++) { for (let i = 0; i < es.length; i++) for (let j = i + 1; j < es.length; j++) { const a = es[i], b = es[j], f = Math.min(1, Math.max(0, (h + (st.ft > .5 ? .5 : 3) - Math.abs(a[1][1] - b[1][1])) / 4)); if (!f) continue; const q = a[1][0] - b[1][0] || i - j, s = q > 0 ? 1 : -1, falta = ((a.w + b.w) / 2 + 3) * f - s * (a.x - b.x) - (1 - f) * Math.abs(q); if (falta <= 0) continue; a.x += s * falta / 2; b.x -= s * falta / 2 } es.forEach(dentro) }
  }
  function pilula(x, y, t, cor, txt, tam, borda, tp) { const w = larg(t, tam, tp), h = tam * 1.62; g.beginPath(); if (g.roundRect) g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); else g.rect(x - w / 2, y - h / 2, w, h); g.fillStyle = cor; g.fill(); if (borda) { g.lineWidth = 1.5; g.strokeStyle = borda; g.stroke() } g.fillStyle = txt; if (tp) { g.textAlign = "left"; g.font = FN(700, tam); const a = x - w / 2 + tam * .52; g.fillText(t, a, y + tam * .04); const n = g.measureText(t).width; g.font = FN(400, tam * .96); g.fillText(tp, a + n + tam * .5, y + tam * .04); g.textAlign = "center" } else { g.font = FN(700, tam); g.fillText(t, x, y + tam * .04) } return w }
    // vista limpa: vendido não leva etiqueta. Disponível e decorado levam só o número, branco e pequeno, no mesmo traço do nome das avenidas. O tipo aparece no escolhido e sob o mouse
  const ehAp = e => !!e[0] && /^\d/.test(e[0]), ponto = e => ehAp(e) && e[3] && e[0] !== pairo;
  // lugar do rooftop: nome com um ponto cobre, que abre a foto. Se dois nomes se encostam, um deles sobe ou desce um pouco
  function pino(r, pq) {
    const t = pq ? 10.5 : 13, h = t * 2; g.font = FN(700, t); const w = g.measureText(r[0]).width + t * 2.5, x = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, r[1][0])); if (Math.abs(x - r[1][0]) > w) return;
    const y = [0, -.55, .55, -1.1, 1.1].map(q => r[1][1] + q * h).find(y => cabe(x, y, w, h)); if (y === undefined) return; g.globalAlpha = Math.max(0, Math.min(1, r[2])); pinos.push([r[3], x, y, w, h]);
    g.beginPath(); if (g.roundRect) g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); else g.rect(x - w / 2, y - h / 2, w, h); g.fillStyle = pairo === "R" + r[3] ? "#FFFFFF" : "rgba(251,249,246,.96)"; g.shadowColor = "rgba(47,46,41,.28)"; g.shadowBlur = 7 * D; g.shadowOffsetY = D; g.fill(); g.shadowColor = "transparent"; g.shadowBlur = g.shadowOffsetY = 0;
    const a = x - w / 2 + t * .95; g.beginPath(); g.arc(a, y, t * .42, 0, 7); g.fillStyle = "#9A5A30"; g.fill(); g.beginPath(); g.arc(a, y, t * .15, 0, 7); g.fillStyle = "#FFFFFF"; g.fill();
    g.fillStyle = "#3F4235"; g.textAlign = "left"; g.fillText(r[0], a + t * .8, y + t * .04); g.textAlign = "center"; g.globalAlpha = 1;
  }
  function escreve() {
    // o vendido só leva nome enquanto está escolhido
    g.textAlign = "center"; g.textBaseline = "middle"; const pq = W < 560, tam = pq ? (st.ft > .5 && st.zm < 1.3 ? 9.6 : 10.5) : 14; etiq = etiq.filter(e => { if (sel && UN[sel] && e[0] === sel && e[3] === 0) { e[2] = sel + " " + (UN[sel].status === "reservado" ? T("Reservado", "Reservado", "Reserved") : VEND); e[3] = 1 } return !(ehAp(e) && e[3] === 0) }); const tn = pq ? 9.8 : 13, comTipo = etiq.filter(e => e[3] && UN[e[0]]); comTipo.forEach(e => { e.tp = e[0] === pairo ? tipoEt(e[0]) : ""; e.w = ponto(e) ? larg(e[2], tn, "") * .92 : larg(e[2], tam, e.tp) }); afasta(comTipo, tam * 1.62); ocup = etiq.filter(e => e[3]).map(e => [e.w ? e.x : e[1][0], e[1][1], e.w || tam * 2.1, tam * 1.6]);
    etiq.sort((a, b) => a[3] - b[3]).forEach(e => { if (e[3] === 0) { if (e[4] < 30 || ocup.some(o => Math.abs(o[0] - e[1][0]) < o[2] / 2 + tam && Math.abs(o[1] - e[1][1]) < tam * 1.35)) return; if (st.ft > .5) { pilula(e[1][0], e[1][1], e[2], "rgba(214,209,201,.86)", "#3A3832", pq ? 8.8 : 11.5); return } g.font = "700 " + (pq ? 10.5 : 12.5) + "px Lato,system-ui,sans-serif"; g.lineWidth = 2.4; g.strokeStyle = "rgba(226,221,211,.5)"; g.lineJoin = "round"; g.strokeText(e[2], e[1][0], e[1][1]); g.fillStyle = "#2F2E29"; g.fillText(e[2], e[1][0], e[1][1]) } else if (pq && /^[GT]/.test(e[0]) && e[3] === 1) { g.font = "700 " + (st.q > .5 ? 13 : 10) + "px Lato,system-ui,sans-serif"; g.fillStyle = "#4F5243"; g.fillText(e[2], e[1][0], e[1][1]) } else { const fora = modo === "apt" && !passa(e[0]); if (fora) g.globalAlpha = .28; if (ponto(e)) { const dec = e[3] === 3; g.font = FN(700, e[0] === sel ? tn + 2.5 : tn); g.lineJoin = "round"; g.lineWidth = tn * .3; g.strokeStyle = dec ? "rgba(58,42,14,.78)" : "rgba(47,46,41,.55)"; g.strokeText(e[2], e.x, e[1][1]); g.fillStyle = dec ? "#F6D08A" : "#FFFFFF"; g.fillText(e[2], e.x, e[1][1]); if (fora) g.globalAlpha = 1; return } pilula(e.w ? e.x : e[1][0], e[1][1], e[2], e[3] === 2 ? "#9A5A30" : e[3] === 3 ? "#866019" : "#4F5243", "#FFFFFF", modo === "apt" || modo === "roof" ? tam : pq ? 9.5 : 12.5, "#FFFFFF", e.tp); if (fora) g.globalAlpha = 1 } });
    if (aberta && st.gav > .3) { const m = sai(aberta), r = andar(aberta) === 6 ? (PLANTA[aberta] && PLANTA[aberta].a || COB[aberta]) : TIPO[fin(aberta)], z = andar(aberta) === 6 ? 17 : 7.7 + (andar(aberta) - 3) * 3.1 + 1.35, l = andar(aberta) === 6 ? (vis("o") ? "o" : "l") : ladosDe(r)[0] || "o", f = plano(l, r); [dx, dy, dz] = m; const p = P(...f(l === "o" || l === "l" ? (r[0] + r[1]) / 2 : 5, z, 0)); dx = dy = dz = 0; g.globalAlpha = Math.min(1, (st.gav - .3) * 3); const tp = tipoEt(aberta), wa = larg(aberta, tam + 1.5, tp); pilula(Math.max(wa / 2 + 4, Math.min(W - wa / 2 - 4, p[0])), p[1], aberta, "#9A5A30", "#FFFFFF", tam + 1.5, "#FFFFFF", tp); g.globalAlpha = 1 }
    pinos = []; rotulos.forEach(r => {
      if (r[3] !== undefined) return pino(r, pq); const t = pq ? 9.5 : 12.5; g.font = "700 " + t + "px Lato,system-ui,sans-serif"; if (!cabe(r[1][0], r[1][1], g.measureText(r[0]).width + t, t * 1.62)) return; g.globalAlpha = Math.max(0, Math.min(1, r[2])); pilula(r[1][0], r[1][1], r[0], "rgba(251,249,246,.94)", "#4F5243", pq ? 9.5 : 12.5); g.globalAlpha = 1 });
    // nomes das avenidas acompanham a direção da rua
    const claro = st.ft > .5, ya = claro ? -8.7 : pq ? -6.75 : -7.3, xi = claro ? 61.3 : pq ? 60.6 : 61.3, xm = claro ? -6.7 : pq ? -6.4 : -7.1; const rua = (t, a, b, l) => { if (!vis(l)) return; const p = P(...a), q = P(...b); let an = Math.atan2(q[1] - p[1], q[0] - p[0]); if (an > Math.PI / 2) an -= Math.PI; if (an < -Math.PI / 2) an += Math.PI; const comp = Math.hypot(q[0] - p[0], q[1] - p[1]); g.font = "400 " + (pq ? 10.5 : 13.5) + "px Lato,system-ui,sans-serif"; const tw = g.measureText(t).width; if (tw > comp) return; const c = Math.cos(an) * tw / 2, s = Math.sin(an) * tw / 2, tapa = f => { const x = p[0] + (q[0] - p[0]) * f, y = p[1] + (q[1] - p[1]) * f; return [-1, 0, 1].some(i => y + i * s > H - 116 && (x + i * c < 66 || x + i * c > W - 66)) }, f = [.5, .4, .6, .3, .7].find(f => !tapa(f)); if (f === undefined) return; g.save(); g.translate(p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f); g.rotate(an); g.fillStyle = claro ? "#F4F1EA" : "#57564A"; g.fillText(t, 0, 0); g.restore() };
    rua("Avenida Araucária", [8, ya, 0], [46, ya, 0], "o"); rua("Avenida Inajá", [xi, -8, 0], [xi, 13.4, 0], "s"); rua("Avenida Amendoeira", [xm, -8, 0], [xm, 13.4, 0], "n");
  }

  /* ---------- quadro ---------- */
  function limites(P8) { let a = 1e9, b = -1e9, e = 1e9, f = -1e9; P8.forEach(p => { const q = cam(...p); a = Math.min(a, q[0]); b = Math.max(b, q[0]); e = Math.min(e, q[1]); f = Math.max(f, q[1]) }); return [a, b, e, f] }
  const cantos = b => { const o = []; for (let i = 0; i < 8; i++) o.push([b[i & 1], b[2 + (i >> 1 & 1)], b[4 + (i >> 2 & 1)]]); return o };
  function camera() {
    const t = st.yaw * Math.PI / 180, p = st.pit * Math.PI / 180; s = Math.sin(t); c = Math.cos(t); cz = Math.cos(p); sz = Math.sin(p);
    const teto = 24.8 * (1 - Math.max(st.op1, st.op0)) + 5 * Math.max(st.op1, st.op0), pq = W < 560;
    const t1 = limites((pq && !st.op0 && !st.op1 && st.ft < .5 ? cantos([-2.5, 56.5, -5, 12, 0, 0]) : cantos([...BL(), -1, 0])).concat(cantos([0, 54, 0, 12, 0, 17]).slice(0, teto > 17 ? 8 : 4), teto > 17 ? cantos([8.3, 17.3, 5.6, 8.5, 0, teto]) : []));
    const k1 = Math.min(W * .97 / (t1[1] - t1[0]), H * .95 / (t1[3] - t1[2]), W * .97 / 42), u1 = (t1[0] + t1[1]) / 2, v1 = (t1[2] + t1[3]) / 2;
    let kk = k1, u = u1, v = v1;
    if (fv && st.q > .001) { const t2 = limites(cantos(fv)), k2 = Math.max(k1, Math.min(W * (pq ? .88 : .6) / (t2[1] - t2[0]), H * (pq ? .72 : .6) / (t2[3] - t2[2]), k1 * (pq ? 3 : 2.1))); kk = Math.exp(Math.log(k1) + (Math.log(k2) - Math.log(k1)) * st.q); const w = k1 === k2 ? st.q : (1 / k1 - 1 / kk) / (1 / k1 - 1 / k2); u = u1 + ((t2[0] + t2[1]) / 2 - u1) * w; v = v1 + ((t2[2] + t2[3]) / 2 - v1) * w }
    k = kk * st.zm; OX = W / 2 - u * k + st.ox; OY = H / 2 + v * k + st.oy + (W < 560 ? .05 : W < 900 ? .045 : .012) * H * st.ft * (1 - st.q);
  }
  let solta = [];   // contorno do apartamento que está fora do prédio
  function desenha() {
    if (!W) return; SOL = sol(est, horaDe(st.luz)); const real = st.ft === 1; g = gT; g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H); if (real) g = gN; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = "round"; dx = dy = dz = 0; alvosToque = []; etiq = []; rotulos = []; camera();
    const some = e => Math.max(0, 1 - Math.max(0, e - .25) / .6), a0 = some(st.op0), a1 = some(st.op1) * a0, arv = .35 + .65 * (1 - Math.max(st.op0, st.op1 * .5));
    chao(); g.globalAlpha = arv; ARV.filter(a => !naFrente(a)).forEach(a => arvore(...a)); g.globalAlpha = 1; terreo();
    if (a0 > .01) { g.globalAlpha = a0; dz = 24 * st.op0; garagem(); g.globalAlpha = 1 }
    if (a1 > .01) { const n = alvosToque.length; g.globalAlpha = a1; dz = 24 * Math.max(st.op0, st.op1); apartamentos(); rooftop(); g.globalAlpha = 1; if (a1 < .9) { alvosToque.length = n; etiq = etiq.filter(e => /^[GT]/.test(e[0])) } }
    if (st.op0 < .5) etiq = etiq.filter(e => e[0][0] !== "T"), alvosToque = alvosToque.filter(e => e[0][0] !== "T" && e[0][0] !== "S"); if (st.op1 < .5) etiq = etiq.filter(e => e[0][0] !== "G"), alvosToque = alvosToque.filter(e => e[0][0] !== "G"); solta = [];
    dz = 0; g.globalAlpha = arv; ARV.filter(naFrente).forEach(a => arvore(...a)); g.globalAlpha = 1; if (a1 > .9 && aberta && st.gav > .01) { const n = alvosToque.length; gaveta(); solta = alvosToque.slice(n).map(e => e[1]); etiq = etiq.filter(e => !solta.some(p => dentro(e[1], p))) } g = gT; if (real) realista(1); if (!real || VO.on) escreve();
  }
  // da imagem para o desenho e de volta (Rooftop, Garagem, Térreo): o que estava na tela se dissolve no que chega
  function dissolve() {
    if (calmo() || !W || host.classList.contains("mq-espera") || !cv.animate) return; const o = document.createElement("canvas"); o.className = "mq-veu"; o.width = cv.width; o.height = cv.height; o.getContext("2d").drawImage(cv, 0, 0); o.style.height = H + "px"; host.querySelectorAll(".mq-veu").forEach(x => x.remove());
    cv.insertAdjacentElement("afterend", o); o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: "ease-in-out" }).onfinish = () => o.remove();
  }
  function anda(t) {
    raf = 0; const dt = Math.max(0, Math.min(.05, ult ? (t - ult) / 1000 : .016)); ult = t; let vivo = false;
    const TAU = { yaw: desliza ? .17 : .24, pit: .3, luz: .28, op1: .32, op0: .32, q: .34, gav: .3, topo: .3, zm: .2, ox: .2, oy: .2 };
    { const q = detalhe() ? 1 : 0; if (q !== st.ft) { dissolve(); st.ft = al.ft = q; if (q) al.pit = FP; Object.keys(TAU).forEach(n => { st[n] = al[n] }); if (foco) fv = foco.slice() } }
    // abertura: um giro lento, uma vez só, para mostrar que o prédio se mexe
    if (intro !== null) { intro = Math.min(1, intro + dt / 4.6); const p = intro * intro * (3 - 2 * intro); st.yaw = al.yaw = (W < 560 ? YM : -34) + 24 * Math.sin(p * 2 * Math.PI); if (intro === 1) intro = null; vivo = true }
    const mexe = !!(ini && giro); VO.gira = mexe || intro !== null || !calmo() && Math.abs(al.yaw - st.yaw) > .06; { const i = qual(st.yaw); if (i !== VO.lim) { VO.rumo = ((i - VO.lim + 90) % 60) - 30 < 0 ? -1 : 1; VO.lim = i; abreImgs() } } if (st.ft && VO.on && intro === null && !ini) al.yaw = snap(al.yaw);
    Object.keys(TAU).forEach(n => { const d = al[n] - st[n], fim = n === "yaw" || n === "pit" ? .05 : n === "ox" || n === "oy" ? .2 : .002; if (Math.abs(d) < fim || calmo()) st[n] = al[n]; else { st[n] += d * (1 - Math.exp(-dt / TAU[n])); vivo = true } });
    if (Math.abs(al.yaw - st.yaw) < .06) desliza = false;
    if (st.ft && VO.on) {
      // o giro só vai até onde já há imagem. Quando ela chega, continua sozinho
      if (coberto(st.yaw)) { VO.bom = st.yaw; if (Math.abs(al.yaw - st.yaw) < 1) VO.preso = false } else { st.yaw = VO.bom; VO.preso = true; if (!VO.tudo) traz(qual(VO.bom + 12 * Math.sign(al.yaw - VO.bom)), "m"); if (VO.ruim > 3) semFoto() }
      if (!tem(qual(st.yaw))) traMais(); if (!mexe && !dOn && !(sel && temD(sel)) && intro === null && Math.abs(al.yaw - st.yaw) < .06) { const i = qual(st.yaw); if (eco()) traz(i, "m"); else if (FW * k * D > 1450 && !(toqueTela && W < 560 && st.zm < 1.15)) traz(i, "g") }
    }
    if (foco) { if (!fv || st.q < .01 || calmo()) fv = foco.slice(); else { const f = 1 - Math.exp(-dt / .3); foco.forEach((v, i) => { if (Math.abs(v - fv[i]) < .01) fv[i] = v; else { fv[i] += (v - fv[i]) * f; vivo = true } }) } }
    if (visto && st.luzes < 3) { st.luzes += dt; vivo = true } if (al.gav === 0 && st.gav < .01) aberta = sel && abre(sel) ? aberta : null;
    if (!arrasta) faixa.value = Math.round(st.luz * 100); mostraHora(); desenha(); poeLado(); if (vivo) pede(); else ult = 0;
  }
  function mostraHora() { const t = hh(Math.round(horaDe(st.luz) * 6) / 6); if (hora.textContent !== t) { hora.textContent = t; faixa.setAttribute("aria-valuetext", t) } }
  function poeLado() { const l = vis("o") ? "o" : "l"; if (l !== ladoV) { ladoV = l; host.querySelectorAll(".mq-lados button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === l)) } }
  function pede() { if (!raf && !tampa) raf = requestAnimationFrame(anda) }
  function mede() { const w = $(".mq-palco").clientWidth; if (!w) return; const h = cheia ? $(".mq-palco").clientHeight : Math.round(w < 560 ? w : Math.min(w * (w < 900 ? .7 : .62), 660)), dpr = Math.min(2.5, devicePixelRatio || 1), antes = W; if (!h || w === W && h === H && dpr === D) return; if (!W && w < 560) st.yaw = al.yaw = YM; W = w; H = h; D = dpr; cv.style.height = H + "px"; cv.width = W * D; cv.height = H * D; prende(); poeZoom(); if (antes) { segue(); desenha() } else if (VO.perto) chegaPerto(); pede() }

  /* ---------- escolhas ---------- */
  const YM = -52, vira = l => { para(); giraAte(l === "o" ? (W < 560 ? YM : -34) : W < 560 ? 220 : 212); if (!meuSol) al.luz = l === "o" ? .76 : .22 };
  const giraAte = a => { desliza = false; al.yaw = st.yaw + (((a - st.yaw) % 360) + 540) % 360 - 180 };
  const VEND = T("Vendido", "Vendido", "Sold"), DECOR = T("Decorado", "Decorado", "Show apartment");
  const D1 = !!UN[DECO] && UN[DECO].status === "disponivel", DECOV = D1 ? T("Decorado, disponível", "Decorado, disponible", "Show apartment, available") : DECOR;   // o 302 segue dourado; à venda, o nome diz isso
  const LG = { apt: '<span><i style="background:#FFFFFF;box-shadow:inset 0 0 0 1.5px #4F5243"></i>' + T("Disponível", "Disponible", "Available") + '</span><span><i style="background:#F6D08A;box-shadow:inset 0 0 0 1.5px #8A5F12"></i>' + DECOV + "</span>", roof: "", g1: '<span><i style="background:#C3C7B4;box-shadow:inset 0 0 0 1.5px #4F5243"></i>' + T("Vaga livre", "Cochera libre", "Available space") + '</span><span><i style="background:#8D8B85"></i>' + T("Vaga reservada", "Cochera reservada", "Reserved space") + "</span>" }; LG.ter = LG.g1; LG.roof = LG.apt;
  const nLivres = Object.keys(UN).filter(livre), nConta = Object.keys(UN).filter(u => livre(u) || (D1 && u === DECO));
  const naFrenteAp = u => andar(u) === 6 || +fin(u) < 7, nFr = nConta.filter(naFrenteAp).length, nFu = nConta.length - nFr;
  // tipo curto e filtro
  const grupo = u => UN[u].tipo === "Cobertura" ? "c" : UN[u].tipo === "Flat" ? "f" : "s" + UN[u].suites, curto = u => { const q = grupo(u); return q === "c" ? T("Cobertura", "Penthouse", "Penthouse") : q === "f" ? nDo(1) : nSu(UN[u].suites) };
  const passa = u => filtro === "*" || !UN[u] || grupo(u) === filtro, ordem = () => (modo === "roof" ? nLivres.filter(u => andar(u) === 6) : nLivres.filter(passa).concat(passa(DECO) ? DECO : []));
  function passa1(p) { const L = ordem(); if (!L.length) return; let i = L.indexOf(sel); if (i < 0) { if (!sel) i = p > 0 ? -1 : 0; else { i = L.findIndex(u => u !== DECO && +u > +sel); if (i < 0) i = 0; if (p > 0) i-- } } const id = L[(i + p + L.length) % L.length]; escolhe(id); entra(id); if (window.rmTrack) window.rmTrack("ver_unidade", { unidade: id, empreendimento: "araucaria" }) }
  const diz = h => { rt.innerHTML = h; pn.innerHTML = ""; pn.hidden = true };
  /* ---------- ver por dentro ----------
     302 decorado, 306 e showroom abrem vistos de cima, por cima do prédio (js/maquete-dentro.js). As imagens só chegam quando a pessoa toca.
     A imagem do prédio se aproxima do apartamento e se dissolve nele. "Ver o prédio", Esc e o voltar do celular fazem o caminho contrário num passo só.
     As outras unidades, sem mobília, entram quando o número está em window.DENTRO_LIGADAS, que mora só em js/maquete-dentro-dados.js. Esse arquivo vem
     em segundo plano, depois de a maquete desenhar. Sem dados próprios (DENTRO_408, por exemplo), a unidade usa os da igual, em MOLDE. */
  const DENTRO = { "302": ["302", "302", DECOR], "306": ["306", "306", T("Disponível", "Disponible", "Available")], "Sala 01": ["SHOWROOM", T("Espaço Reserva", "Espacio Reserva", "Espaço Reserva"), T("Previsão 2027", "Previsto para 2027", "Expected in 2027")] };
  const MOLDE = { "308": "308", "309": "309", "408": "308", "409": "309", "301": "301", "401": "301", "501": "301", "601": "601", "603": "603" };
  const temD = id => !!DENTRO[id] && (!UN[id] || abre(id)), VPD = T("Ver por dentro", "Ver por dentro", "See inside"), botD = id => temD(id) ? '<button type="button" class="mq-db" data-d="' + id + '">' + VPD + "</button>" : "";
  $(".mq-dl").innerHTML = "<p>" + T("Veja por dentro", "Míralo por dentro", "See inside") + '</p><div role="group" aria-label="' + VPD + '">' + Object.keys(DENTRO).filter(temD).map(id => '<button type="button" data-d="' + id + '"><b>' + DENTRO[id][1] + "</b><small>" + DENTRO[id][2] + "</small></button>").join("") + "</div>";
  // as sem mobília numa linha só, agrupadas por tipo. No celular ela abre no toque. Sem nenhuma ligada, nada muda na página
  function poeLig() {
    const J = window.DENTRO_LIGADAS, L = [...new Set((J || (typeof RM_ARA_DENTRO !== "undefined" ? RM_ARA_DENTRO : [])).map(String))].filter(n => MOLDE[n] && !DENTRO[n] && livre(n) && (!J || window["DENTRO_" + MOLDE[n]])).sort(); if (!L.length) return; L.forEach(n => { DENTRO[n] = [MOLDE[n]] });
    const t = T("Outros apartamentos, sem mobília", "Otros departamentos, sin muebles", "Other apartments, unfurnished"), G = [["f", nDo(1)], ["s2", nSu(2)], ["c", T("Coberturas", "Penthouses", "Penthouses")]].map(([g, n]) => [n, L.filter(u => grupo(u) === g)]).filter(g => g[1].length), x = document.createElement("div"); x.className = "mq-dx";
    x.innerHTML = '<button type="button" class="mq-dxa" aria-expanded="false">' + t + ico("M6 9.5l6 6 6-6") + '</button><p>' + t + '</p><div class="mq-dxl">' + G.map(([n, us]) => '<div role="group" aria-label="' + n + '"><span>' + n + "</span>" + us.map(u => '<button type="button" data-d="' + u + '" aria-label="' + VPD + ", " + u + '">' + u + "</button>").join("") + "</div>").join("") + "</div>";
    x.firstChild.addEventListener("click", e => e.currentTarget.setAttribute("aria-expanded", x.classList.toggle("aberto"))); $(".mq-dl").append(x);
    if (sel && temD(sel) && !rt.querySelector(".mq-db")) rt.insertAdjacentHTML("beforeend", botD(sel));
  }
  // os dados de uma unidade. Quando ela usa os de outra igual, o número muda nos textos e as imagens são as mesmas
  function dadosD(id) {
    const k = DENTRO[id][0], p = window["DENTRO_" + id], d = p || window["DENTRO_" + k]; if (p || !UN[id] || k === id) return d; const re = new RegExp("\\b" + k + "\\b", "g");
    const troca = (v, c) => c === "quadros" || c === "arq" ? v : typeof v === "string" ? v.replace(re, id) : Array.isArray(v) ? v.map(x => troca(x)) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([n, x]) => [n, troca(x, n)])) : v;
    return troca(d);
  }
  let dPed = null, dOn = "", dSai = null, dVez = 0, trocando = false, sSai = null, hN = 0;
  // um passo no histórico: o voltar do celular desfaz a última escolha em vez de sair da página, e a página não pula
  const hEra = "scrollRestoration" in history ? "auto" : "", passoH = f => {
    if (!window.rmVoltar) return null; if (!hN++ && hEra) history.scrollRestoration = "manual"; const fim = () => { if (!--hN && hEra) setTimeout(() => { if (!hN) history.scrollRestoration = hEra }, 700) }, sai = window.rmVoltar(() => { fim(); f() }); return () => { fim(); sai() };
  }, soltaS = () => { if (sSai) { const f = sSai; sSai = null; f() } };
  const vem = (t, a) => new Promise((ok, no) => { const e = document.createElement(t); Object.assign(e, a); e.onload = ok; e.onerror = () => { e.remove(); no() }; document.head.append(e) });
  poeLig(); // a linha entra já no primeiro desenho, para a lista de números não descer depois
  let dDad = null; const trazDados = () => dDad || (dDad = vem("script", { src: BASE + "js/maquete-dentro-dados.js?v=8" }).then(poeLig, e => { dDad = null; throw e }));
  setTimeout(() => (window.requestIdleCallback || (f => f()))(() => trazDados().then(() => eco() || trazD()).catch(() => { }), { timeout: 2500 }), 400);
  const trazD = () => dPed || (dPed = Promise.all([vem("link", { rel: "stylesheet", href: BASE + "css/maquete-dentro.css?v=3" }), trazDados(), vem("script", { src: BASE + "js/maquete-dentro.js?v=5" })]).catch(e => { dPed = null; throw e }));
  const aCaminho = v => { host.classList.toggle("mq-vai", v); $(".mq-palco").dataset.vai = T("Abrindo", "Abriendo", "Opening") }, fechaD = () => { fechaRF(true); dVez++; aCaminho(false); if (dOn) window.MaqueteDentro.fecha() };
  // convite de visita na ficha do 302, só na página do Araucária. Na dos corretores e na que o corretor manda ao cliente, a visita é com ele
  // na página que o corretor manda ao cliente, o botão fala com o corretor
  const convida = id => HS && UN[id] ? { texto: HS.chama(id), faz: () => { if (cheia) tela(false); HS.fala(id) } } : HS || PARC || !pagina(id) ? null : id !== DECO ? { ver: chama(id), href: pagina(id) } : { wa: "visita ao apartamento " + DECO + " decorado do Reserva Araucária", texto: T("Agendar minha visita", "Agendar mi visita", "Book my visit"), ver: T("Ver todas as fotos e detalhes", "Ver todas las fotos y detalles", "See all photos and details"), href: pagina(id) };
  host.addEventListener("click", e => { if (cheia && e.target.closest("[data-wa]")) tela(false); if (e.target.closest(".md-det")) try { sessionStorage.setItem("mqVolta", location.pathname + "|" + Math.round(scrollY)) } catch (x) {} });   // a janela do WhatsApp abre por cima da página
  const area = d => nm(d.priv) + T(" m² privativos · ", " m² privados · ", " m² private area · ") + d.vagas + (d.vagas > 1 ? T(" vagas", " cocheras", " parking spaces") : T(" vaga", " cochera", " parking space"));
  const VERP = { ter: { pt: "Ver o térreo", es: "Ver la planta baja", en: "See the ground floor" }, roof: { pt: "Ver o rooftop", es: "Ver el rooftop", en: "See the rooftop" } };
  // o anterior e o próximo que também abrem por dentro, dos dois lados do nome na ficha
  const ladosD = id => { const L = UN[id] ? ordem().filter(temD).sort() : [], i = L.indexOf(id); return i < 0 || L.length < 2 ? null : [-1, 1].map(k => { const n = L[(i + k + L.length) % L.length]; return { n, faz: () => troca(n) } }) };
  // de um apartamento direto para outro: o que estava na tela fica por baixo até o próximo chegar
  function troca(id) {
    const v = $(".md-cv"), t = document.createElement("div"), c = document.createElement("canvas"); t.className = "md-tapa"; c.width = v.width; c.height = v.height; c.getContext("2d").drawImage(v, 0, 0); t.append(c); $(".mq-palco").append(t);
    trocando = true; escolhe(id); trocando = false; porDentro(id, rt.querySelector(".mq-db"), t); if (window.rmTrack) window.rmTrack("ver_unidade", { unidade: id, empreendimento: "araucaria" });
  }
  // o primeiro quadro começa a chegar assim que o dedo encosta no número
  const aqueceu = {};
  function aquece(id) {
    if (!UN[id] || aqueceu[id] || eco() || !temD(id)) return; const d = dadosD(id); if (!d || !d.quadros) return; const h = cheia || W > 760 || innerWidth > innerHeight ? H : Math.max(H, Math.min(innerHeight * .66, W * 1.4)), p = d.quadros.passo || 6, n = Math.round(360 / p), i = ((Math.round((W / h < .95 && d.giroEmPe !== undefined ? d.giroEmPe : d.giro) / p) % n) + n) % n;
    aqueceu[id] = 1; fetch(BASE + "img/araucaria/dentro/" + d.quadros.pasta + String(i * p).padStart(3, "0") + d.quadros.fim).catch(() => { delete aqueceu[id] });
  }
  async function porDentro(id, b, tapa) {
    if (!temD(id)) aCaminho(false); if (dOn || !temD(id) || b && b.getAttribute("aria-busy")) return; para(); const eu = ++dVez, palco = $(".mq-palco"); if (b) b.setAttribute("aria-busy", "true");
    try { await trazD() } catch (e) { if (eu === dVez) aCaminho(false); if (b) { const t = b.querySelector("small") || (b.closest(".mq-dxl") ? b.parentNode.firstChild : b), era = t.dataset.era || (t.dataset.era = t.textContent); clearTimeout(t.vez); t.textContent = T("Sem conexão, tente de novo", "Sin conexión, prueba otra vez", "No connection, try again"); t.vez = setTimeout(() => { t.textContent = era }, 2600) } return } finally { if (b) b.removeAttribute("aria-busy") }
    if (eu !== dVez || dOn) { if (tapa) tapa.remove(); return } dOn = id; host.classList.add("mq-dentro", "mexeu"); aCaminho(false); const outros = [...palco.children].filter(x => x !== tapa && !x.classList.contains("mq-tela")), h0 = palco.offsetHeight, D3 = dadosD(id); outros.forEach(x => { x.inert = true });
    // no celular o palco cresce. A altura muda junto com a passagem, sem pulo, e o apartamento não é redesenhado no caminho
    let raiz = null, h1 = 0, cresce = false; const estica = (a, b, fim) => { const x = palco.animate([{ minHeight: a + "px" }, { minHeight: b + "px" }], { duration: 280, easing: "cubic-bezier(.4,0,.2,1)" }); if (fim) x.onfinish = fim };
    window.MaqueteDentro.abre(palco, Object.assign({}, D3, { ficha: $(".mq-dfi"), base: BASE + "img/araucaria/dentro/", idioma: ["pt", "es", "en"][LI], foco: true, convite: convida(id), linha: UN[id] && id !== DECO ? area(UN[id]) : "", lados: ladosD(id), textos: VERP[modo] ? Object.assign({}, D3.textos, { predio: VERP[modo] }) : D3.textos,
      aoComodo(i) { host.classList.toggle("mq-comodo", i >= 0) },
      aoPronto() { if (cresce) { palco.style.minHeight = ""; estica(h0, h1, () => { raiz.style.height = "" }) } if (tapa) setTimeout(() => tapa.remove(), 320); setTimeout(() => { if (eu === dVez && dOn === id && host.classList.contains("mq-dentro")) tampa = true }, 340) },
      aoSair() { tampa = false; const a = palco.offsetHeight; if (tapa) tapa.remove(); palco.style.minHeight = cheia ? "" : H + "px"; if (!cheia && a !== H && !calmo() && palco.animate) { raiz.style.height = raiz.offsetHeight + "px"; estica(a, H) } host.classList.remove("mq-dentro", "mq-comodo"); inteiro() },
      aoFechar() {
        dOn = ""; tampa = false; palco.style.minHeight = ""; if (tapa) tapa.remove(); host.classList.remove("mq-dentro", "mq-comodo"); outros.forEach(x => { x.inert = false }); if (dSai) { const f = dSai; dSai = null; f() } mede(); traMais(); pede(); if (trocando) return;
        const f = document.activeElement; if (f && f !== document.body && f !== document.documentElement && f.tagName !== "DIALOG") return;   // trocou de aba pelo teclado: o foco fica lá
        const v = [...host.querySelectorAll('[data-u="' + id + '"],[data-d="' + id + '"]')].filter(x => x.offsetParent).pop() || cv; v.focus({ preventScroll: true });
      } }));
    raiz = palco.querySelector(".md"); h1 = palco.offsetHeight; cresce = !tapa && h1 !== h0 && !calmo() && !!palco.animate; if (cresce) { raiz.style.height = h1 + "px"; palco.style.minHeight = h0 + "px" }
    dSai = passoH(() => { dSai = null; window.MaqueteDentro.volta() });
    if (!cheia && !tapa) { const r = palco.getBoundingClientRect(), j = host.closest("dialog"); if (r.top < (j ? j.getBoundingClientRect().top : 0) || r.top + h1 > innerHeight) host.scrollIntoView({ behavior: calmo() ? "instant" : "smooth", block: "start" }) }
  }
  // enquanto o 3D está a caminho (mq-vai), os botões da ficha que ele vai cobrir não aparecem. Se faltar rede, voltam
  // escolher um apartamento na maquete já entra nele. Ao fechar, volta direto para o prédio inteiro
  const entra = id => { const v = dVez, vai = () => { if (v === dVez && (sel === id || fila === id)) porDentro(id, rt.querySelector(".mq-db")) }; if (temD(id)) { aCaminho(true); vai() } else if (MOLDE[id] && UN[id] && abre(id)) { aCaminho(true); trazDados().then(vai, () => { if (v === dVez) aCaminho(false) }) } };
  // a maquete sumiu (outra vista, janela fechada): a visão por dentro fecha junto. Esc na janela dos corretores volta um passo por vez
  if (window.ResizeObserver) new ResizeObserver(() => { if (!host.offsetWidth) { fechaD(); soltaS() } }).observe(host);
  if (host.closest("dialog")) host.closest("dialog").addEventListener("cancel", e => { if (rf) { e.preventDefault(); fechaRF() } else if (dOn) { e.preventDefault(); window.MaqueteDentro.volta() } else if (sel || fila) { e.preventDefault(); muda(modo) } });
  host.addEventListener("click", e => { const b = e.target.closest("[data-d]"), id = b && b.dataset.d; if (!b) return; if (UN[id] && id !== sel) { escolhe(id); porDentro(id, rt.querySelector(".mq-db")) } else porDentro(id, b) });
  host.addEventListener("pointerdown", e => { const b = e.target.closest("[data-d],[data-u]"); if (b) aquece(b.dataset.d || b.dataset.u) });
  /* ---------- fotos do rooftop ---------- */
  let rf = null; const urlRF = (r, m) => BASE + "img/araucaria/rooftop/" + r.f + (m ? "-m" : "") + ".jpg?v=1", trazRF = i => { const r = RF[i], m = new Image(); m.sizes = tamRF(); if (r.m) m.srcset = urlRF(r, 1) + " 1600w, " + urlRF(r) + " " + r.w + "w"; m.src = urlRF(r); return m }, tamRF = () => Math.round(Math.max(W, H * 1.3)) + "px";
  function abreRF(i) {
    if (!rf) {
      para(); const q = document.createElement("figure"); q.className = "mq-rf"; q.innerHTML = '<div class="mq-rff"></div><button type="button" class="mq-rfv">' + ico("M14.5 5.5L8 12l6.5 6.5") + T("Voltar ao rooftop", "Volver al rooftop", "Back to the rooftop") + '</button><figcaption><button type="button" class="mq-rfa" aria-label="' + T("Foto anterior", "Foto anterior", "Previous photo") + '">' + ico("M14.5 5.5L8 12l6.5 6.5") + '</button><div aria-live="polite"><b></b><p></p><small>' + T("Imagem ilustrativa", "Imagen ilustrativa", "Illustrative image") + '</small></div><button type="button" class="mq-rfp" aria-label="' + T("Próxima foto", "Foto siguiente", "Next photo") + '">' + ico("M9.5 5.5L16 12l-6.5 6.5") + "</button></figcaption>";
      const outros = [...$(".mq-palco").children].filter(x => !x.classList.contains("mq-tela")); outros.forEach(x => { x.inert = true }); $(".mq-palco").append(q); rf = { q, outros, i: -1, sai: passoH(() => { if (rf) { rf.sai = null; fechaRF() } }) }; host.classList.add("mq-foto", "mexeu");
      q.querySelector(".mq-rfv").onclick = () => fechaRF(); q.querySelector(".mq-rfa").onclick = () => abreRF(rf.i - 1); q.querySelector(".mq-rfp").onclick = () => abreRF(rf.i + 1);
      let x0 = null; const f = q.firstChild; f.addEventListener("pointerdown", e => { x0 = e.isPrimary ? [e.clientX, e.clientY] : null }); f.addEventListener("pointerup", e => { if (!x0 || !rf) return; const d = e.clientX - x0[0]; if (Math.abs(d) > 40 && Math.abs(d) > Math.abs(e.clientY - x0[1]) * 1.4) abreRF(rf.i + (d < 0 ? 1 : -1)); x0 = null }); f.addEventListener("pointercancel", () => { x0 = null });
      requestAnimationFrame(() => q.classList.add("on")); q.querySelector(".mq-rfv").focus({ preventScroll: true }); if (!cheia) {   // a foto inteira na tela, sem o botão de voltar atrás do cabeçalho
        const r = $(".mq-palco").getBoundingClientRect(), j = host.closest("dialog"), alto = j ? j.getBoundingClientRect().top : W < 560 ? 118 : 132, d = r.top < alto ? r.top - alto : Math.min(Math.max(0, r.bottom - innerHeight), r.top - alto);
        if (d && j) host.scrollIntoView({ behavior: calmo() ? "instant" : "smooth", block: "start" }); else if (d) scrollBy({ top: d, behavior: calmo() ? "instant" : "smooth" });
      }
    }
    i = (i + RF.length) % RF.length; rf.i = i; const r = RF[i], m = trazRF(i), cx = rf.q.firstChild; m.alt = r.n + ". " + r.t; m.draggable = false; m.style.objectPosition = r.o; cx.append(m);
    const entra = () => { if (!rf || rf.i !== i) return m.remove(); m.classList.add("on"); setTimeout(() => { [...cx.children].forEach(x => { if (x !== m && x.classList.contains("on")) x.remove() }) }, 500) }; m.decode ? m.decode().then(entra, entra) : m.onload = entra;
    rf.q.querySelector("b").textContent = r.n; rf.q.querySelector("p").textContent = r.t; [1, -1].forEach(k => trazRF((i + k + RF.length) % RF.length)); if (window.rmTrack) window.rmTrack("ver_rooftop", { lugar: r.f });
  }
  function fechaRF(ja) {
    if (!rf) return; const { q, outros, sai } = rf, foco = q.contains(document.activeElement); rf = null; outros.forEach(x => { x.inert = false }); host.classList.remove("mq-foto"); q.inert = true; q.classList.remove("on"); if (ja || calmo()) q.remove(); else setTimeout(() => q.remove(), 320); if (sai) sai(); if (foco) cv.focus({ preventScroll: true });
  }
  host.addEventListener("click", e => { if (e.target.closest("[data-rf]")) abreRF(0) });
  const POS = '<p class="mq-onde">' + T("Posição das vagas em 08/12/2026.", "Posición de las cocheras al 08/12/2026.", "Parking status as of 8 December 2026.") + "</p>";   // atualizar junto com VAGAS_LIVRES
  const ABRE = {
    apt: "<p class=\"mq-cv1\">" + T("Toque em um número para ver o apartamento.", "Toca un número para ver el departamento.", "Tap a number to see the apartment.") + "</p><b class=\"mq-gr\">" + T(nConta.length + " apartamentos disponíveis", nConta.length + " departamentos disponibles", nConta.length + " apartments available") + "</b><p class=\"mq-gr\">" + (nFr && nFu ? T(nFr + " de frente e " + nFu + " nos fundos. ", nFr + " al frente y " + nFu + " en la parte de atrás. ", nFr + " at the front and " + nFu + " at the back. ") : "") + T("Toque em um número para ver o apartamento.", "Toca un número para ver el departamento.", "Tap a number to see the apartment.") + "</p>",
    roof: "<b>Rooftop</b><p>" + T("Piscina climatizada com prainha, spa e salão gourmet no 6º andar, o mesmo das coberturas.", "Piscina climatizada con playita, spa y salón gourmet en el 6.º piso, el mismo de los penthouses.", "Heated pool with a children's splash area, spa and gourmet lounge on the 6th floor, the same floor as the penthouses.") + '</p><button type="button" class="mq-db" data-rf>' + T("Ver as fotos do rooftop", "Ver las fotos del rooftop", "See the rooftop photos") + "</button>",
    g1: "<b>" + T("Garagem G1", "Cocheras G1", "Garage G1") + "</b><p>" + T("Fica no 2º pavimento, logo abaixo dos apartamentos. Toque em uma vaga livre.", "Está en el 2.º nivel, justo debajo de los departamentos. Toca una cochera libre.", "On the 2nd level, just below the apartments. Tap an available space.") + "</p>" + POS,
    ter: "<b>" + T("Térreo", "Planta baja", "Ground floor") + "</b><p>" + T("Recepção, minimercado 24h só para moradores, três salas comerciais e vagas. No térreo, as vagas A e B ficam em fila, uma atrás da outra.", "Recepción, minimercado 24 h solo para residentes, tres locales comerciales y cocheras. En la planta baja, las cocheras A y B quedan en fila, una detrás de la otra.", "Reception, 24-hour residents-only mini market, three commercial units and parking. On the ground floor, spaces A and B are in line, one behind the other.") + "</p>" + POS
  };
  const botao = (id, t, x) => '<button type="button" data-u="' + id + (UN[id] ? '" data-un="' + id : "") + '" aria-pressed="' + (id === sel || id === fila) + '" aria-label="' + x + (UN[id] ? ", " + curto(id) : "") + '">' + t + (UN[id] ? "<small>" + (id === DECO ? DECOR : curto(id)) + "</small>" : "") + "</button>";
  const ehCob = id => /^60/.test(id);
  // página do apartamento, com fotos e informações
  const PG = window.EMPREENDIMENTOS.araucaria.paginas || {}, pagina = id => (livre(id) || id === DECO) && PG[id] ? BASE + PG[id].replace(/\.html$/, ["", "-es", "-en"][LI] + ".html") : "";
  const alvo = host.dataset.alvo ? ' target="' + host.dataset.alvo + '" rel="noopener"' : "", chama = id => T("Imagens e informações " + (ehCob(id) ? "da " : "do "), "Imágenes e información del ", "Images and details of ") + id;
  /* ---------- enviar o apartamento ----------
     O link abre a página já no apartamento (?apto=308): o prédio se aproxima e a vista por dentro abre. Se a visita veio pelo link de um corretor, o nome dele segue junto.
     Na página dos corretores (data-corretor), ele põe o nome e o WhatsApp e o cliente fala com ele. Nada fica gravado. */
  // Na página que o corretor manda ao cliente (js/hotsite.js), host.rmHS diz o que cada botão faz: valor e visita vão para o WhatsApp do corretor, e o link enviado é o da página dele.
  const HS = host.rmHS || null;
  const PARC = host.hasAttribute("data-corretor"), cor = { n: "", f: "" }; let avisou = false;
  const acoes = a => '<div class="mq-ac">' + a + (PARC ? '<div class="mq-cor"><p>' + "Mande " + (ehCob(sel) ? "esta cobertura" : "este apartamento") + " ao cliente. Com o seu nome e WhatsApp, quem abrir o link fala com você." + '</p><input data-c="n" maxlength="40" autocomplete="name" placeholder="Seu nome" aria-label="Seu nome" value="' + cor.n.replace(/[&"<>]/g, "") + '"><input data-c="f" inputmode="tel" autocomplete="tel-national" placeholder="WhatsApp com DDD" aria-label="Seu WhatsApp com DDD" value="' + cor.f.replace(/[&"<>]/g, "") + '"><p class="mq-av" role="alert"></p></div>' : "") + '<button type="button" class="mq-env">' + (PARC ? "Enviar ao cliente" : (ehCob(sel) ? T("Enviar esta cobertura", "Enviar este penthouse", "Share this penthouse") : T("Enviar este apartamento", "Enviar este departamento", "Share this apartment"))) + "</button></div>";
  function envia(b) {
    const u = HS ? new URL(HS.link(sel), location.href) : new URL(BASE + ["araucaria.html", "araucaria-es.html", "araucaria-en.html"][LI], location.href); if (!HS) u.searchParams.set("apto", sel);
    if (PARC) {
      const n = cor.n.trim().replace(/\s+/g, " "); let f = cor.f.replace(/\D/g, ""); if (f.length === 10 || f.length === 11) f = "55" + f; const av = pn.querySelector(".mq-av"), ok = n.length > 1 && /^55\d{10,11}$/.test(f);
      if (!ok && (n || f)) { av.textContent = "Confira o nome e o WhatsApp com DDD."; return } if (!ok && !avisou) { avisou = true; av.textContent = "Sem os seus dados, o cliente fala com a construtora. Preencha, ou toque de novo para enviar assim."; pn.querySelector("[data-c=n]").focus({ preventScroll: true }); return }
      if (ok) { u.searchParams.set("n", n); u.searchParams.set("f", f) }
    } else if (!HS) try { const q = new URLSearchParams(location.search), x = JSON.parse((window.RM_COR || {})["rm-corretor-x"] || "null"), k = (window.RM_COR || {})["rm-corretor"]; if (k) u.searchParams.set("c", k); else if (x && x.nome && x.fone) { u.searchParams.set("n", x.nome); u.searchParams.set("f", x.fone) } } catch (e) { }
    const t = ehCob(sel) ? T("Reserva Araucária, cobertura " + sel + ". Veja onde ela fica no prédio e como é por dentro.", "Reserva Araucária, penthouse " + sel + ". Mira dónde queda en el edificio y cómo es por dentro.", "Reserva Araucária, penthouse " + sel + ". See where it sits in the building and what it looks like inside.") : T("Reserva Araucária, apto " + sel + ". Veja onde ele fica no prédio e como é por dentro.", "Reserva Araucária, depto. " + sel + ". Mira dónde queda en el edificio y cómo es por dentro.", "Reserva Araucária, apt. " + sel + ". See where it sits in the building and what it looks like inside."), era = b.dataset.t || (b.dataset.t = b.textContent);
    const feito = () => { b.textContent = T("Link copiado", "Enlace copiado", "Link copied"); setTimeout(() => { b.textContent = era }, 2200) }, copia = () => { const p = () => prompt(T("Copie o link", "Copia el enlace", "Copy the link"), u.href); if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(u.href).then(feito, p); else p() };
    if (window.rmTrack) window.rmTrack("envia_unidade", { unidade: sel, empreendimento: "araucaria" });
    if (navigator.share && matchMedia("(pointer:coarse)").matches) navigator.share({ title: "Reserva Araucária", text: t, url: u.href }).catch(e => { if (e && e.name !== "AbortError") copia() }); else copia();
  }
  pn.addEventListener("input", e => { const c = e.target.dataset.c; if (c) { cor[c] = e.target.value; pn.querySelector(".mq-av").textContent = "" } });
  pn.addEventListener("click", e => { const b = e.target.closest(".mq-env"); if (!b || !sel) return; if (b.classList.contains("mq-ft")) fotos(); else envia(b) });
  // as fotos abrem por cima da página, então a tela cheia fecha antes
  function fotos() { const u = sel; if (!HS || !HS.temFotos(u)) return; if (cheia) tela(false); cv.blur(); HS.fotos(u) }
  if (HS) ir.addEventListener("click", e => { if (sel) { e.preventDefault(); HS.fala(sel) } });
  function poeLink() {
    if (HS) { const t = sel && abre(sel) ? HS.chama(sel) : ""; ir.hidden = !t; if (t) { ir.href = HS.wa(sel); ir.target = "_blank"; ir.rel = "noopener"; ir.textContent = t } else ir.removeAttribute("href"); return }
    const u = sel ? pagina(sel) : ""; ir.hidden = !u; if (u) { ir.href = u; ir.textContent = chama(sel); if (host.dataset.alvo) { ir.target = host.dataset.alvo; ir.rel = "noopener" } } else ir.removeAttribute("href") }
  function lista() {
    const L = modo === "g1" ? VAGAS_LIVRES.filter(v => VAGAS_G1[v]).map(v => botao("G" + v, v, T("Vaga " + v + ", livre", "Cochera " + v + ", libre", "Space " + v + ", available"))) : modo === "ter" ? VAGAS_LIVRES.filter(v => VAGAS_T[v]).map(v => botao("T" + v, v, T("Vaga " + v + ", livre", "Cochera " + v + ", libre", "Space " + v + ", available"))).concat(Object.keys(SALAS).map(n => botao(n, nSala(n), nSala(n) + ", " + SALAS[n][4]))) : modo === "roof" ? nLivres.filter(u => andar(u) === 6).map(u => botao(u, u, T("Cobertura " + u + ", disponível", "Penthouse " + u + ", disponible", "Penthouse " + u + ", available"))) : ordem().filter(u => u !== DECO).map(u => botao(u, u, T("Apartamento " + u + ", disponível", "Departamento " + u + ", disponible", "Apartment " + u + ", available"))).concat(passa(DECO) ? botao(DECO, DECO, T("Apartamento ", "Departamento ", "Apartment ") + DECO + ", " + DECOV.toLowerCase()) : []);
    ch.innerHTML = L.join(""); ch.setAttribute("aria-label", modo === "g1" ? T("Vagas livres da garagem G1", "Cocheras libres del nivel G1", "Available spaces on level G1") : modo === "ter" ? T("Vagas livres e salas do térreo", "Cocheras libres y locales de la planta baja", "Available spaces and ground floor units") : T("Apartamentos disponíveis e decorado", "Departamentos disponibles y decorado", "Available apartments and show apartment")); { const p = $(".mq-solap"), on = !!sel && livre(sel); p.hidden = !on; p.textContent = on ? solDe(sel) : "" } $(".mq-lg").innerHTML = LG[modo]; host.classList.toggle("mq-predio", modo === "apt" || modo === "roof"); host.classList.toggle("mq-livre", !sel && !fila);
    const ap = modo === "apt" || modo === "roof", GR = [...new Set(nLivres.map(grupo))].sort((a, b) => "fsc".indexOf(a[0]) - "fsc".indexOf(b[0]));
    $(".mq-fi").hidden = modo !== "apt"; $(".mq-fi").innerHTML = ["*"].concat(GR).map(q => '<button type="button" data-f="' + q + '" aria-pressed="' + (q === filtro) + '">' + (q === "*" ? T("Todos", "Todos", "All") : curto(nLivres.find(u => grupo(u) === q))) + "</button>").join("");
    $(".mq-sol").hidden = !ap; tit.textContent = sel ? T("Veja o sol no apartamento", "Mira el sol en el departamento", "See the sun on the apartment") : T("Veja o sol no prédio", "Mira el sol en el edificio", "See the sun on the building"); res.classList.toggle("mq-so", !ap); $(".mq-lados").hidden = !ap || !!sel; poeZoom();
    volta.hidden = !(sel || fila); volta.textContent = modo === "g1" || modo === "ter" ? T("Ver o andar inteiro", "Ver el piso completo", "See the whole floor") : modo === "roof" ? T("Ver o rooftop inteiro", "Ver todo el rooftop", "See the whole rooftop") : T("Ver o prédio inteiro", "Ver el edificio completo", "See the whole building"); poeLink(); host.querySelectorAll(".mq-abas button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === modo));
    cv.setAttribute("aria-label", T("Maquete do Reserva Araucária. Disponíveis ", "Maqueta del Reserva Araucária. Disponibles ", "Model of Reserva Araucária. Available ") + nConta.join(", ") + T(". O " + DECO + " é o decorado.", ". El " + DECO + " es el decorado.", ". " + DECO + " is the show apartment."));
  }
  function limpa() { soltaS(); sel = fila = null; al.q = 0; al.gav = 0; zera() }
  const TOPO = [0, 28, 0, 10, 17, 21];
  // do apartamento de volta ao prédio inteiro, no mesmo lado em que ele fica
  function inteiro() { limpa(); if (modo === "apt") al.pit = PB(); if (modo === "roof") { foco = TOPO; al.q = al.topo = 1; giraAte(26) } viraSol(); resumo(); lista(); pede() }
  // com um tipo escolhido, o resumo conta e nomeia só os daquele tipo
  function resumo() {
    const L = nConta.filter(passa), n = L.length, q = filtro[0]; if (modo !== "apt" || filtro === "*" || !n) return diz(ABRE[modo]);
    const t = q === "f" ? n + (n > 1 ? T(" apartamentos de 1\u00a0dormitório", " departamentos de 1\u00a0dormitorio", " one-bedroom apartments") : T(" apartamento de 1 dormitório", " departamento de 1 dormitorio", " one-bedroom apartment")) : q === "c" ? n + (n > 1 ? T(" coberturas", " penthouses", " penthouses") : T(" cobertura", " penthouse", " penthouse")) : n + (n > 1 ? T(" apartamentos de ", " departamentos de ", " apartments with ") : T(" apartamento de ", " departamento de ", " apartment with ")) + curto(L[0]);
    diz("<p class=\"mq-cv1\">" + T("Toque em um número para ver o apartamento.", "Toca un número para ver el departamento.", "Tap a number to see the apartment.") + "</p><b class=\"mq-gr\">" + t + "</b><p class=\"mq-gr\">" + (n > 1 ? L.slice(0, -1).join(", ") + T(" e ", " y ", " and ") + L[n - 1] : L[0]) + ".<br>" + (toqueTela ? T("Toque em um para ver o apartamento.", "Toca uno para ver el departamento.", "Tap one to see the apartment.") : T("Clique em um para ver o apartamento.", "Haz clic en uno para ver el departamento.", "Click one to see the apartment.")) + "</p>");
  }
  function muda(m) { fechaD(); para(); if (m !== modo) { filtro = "*"; host.classList.add("mexeu") } modo = m; limpa(); al.op1 = m === "g1" ? 1 : 0; al.op0 = m === "ter" ? 1 : 0; al.topo = m === "roof" ? 1 : 0; al.pit = m === "g1" || m === "ter" ? (W < 560 ? 58 : 50) : m === "roof" ? 40 : PB(); if (m === "apt") vira(ordem().some(u => livre(u) && naFrenteAp(u)) ? "o" : "l"); else { giraAte(m === "roof" ? 26 : W < 560 ? -62 : -16); if (!meuSol) al.luz = .76 } if (m === "roof") { foco = TOPO; al.q = 1 } viraSol(); resumo(); lista(); pede() }
  function escolhe(id) {
    fechaD(); para(); zera(); if (!sSai && !temD(id) && (UN[id] || SALAS[id] || /^[GT]\d/.test(id))) sSai = passoH(() => { sSai = null; muda(modo) });
    if (/^[GT]\d/.test(id) || SALAS[id]) {
      $(".mq-lat").scrollTop = 0; fila = id; sel = null; const S = SALAS[id], v = id.slice(1), G = id[0] === "G", r = S || (G ? VAGAS_G1 : VAGAS_T)[v], L = VAGAS_LIVRES.includes(v), z = G ? 4.4 : 0; foco = [r[0] - 7, r[1] + 7, r[2] - 4, r[3] + 4, z, z + 1]; al.q = 1;
      diz(S ? "<b>" + nSala(id) + "</b><p>" + S[4] + T(". Fica no térreo, com vitrine para a Avenida Araucária", ". En la planta baja, con vitrina hacia la Avenida Araucária", ". On the ground floor, with a shop window facing Avenida Araucária") + (id === "Sala 01" ? T(" e para a Avenida Inajá", " y la Avenida Inajá", " and Avenida Inajá") : "") + ".</p>" + botD(id) : "<b>" + T("Vaga ", "Cochera ", "Space ") + v + "</b><p>" + (G ? T("Garagem G1, no 2º pavimento", "Cocheras G1, en el 2.º nivel", "Garage G1, on the 2nd level") : T("No térreo", "En la planta baja", "On the ground floor")) + ". " + (L ? T("Está livre. A escolha vale depois de confirmada por escrito.", "Está libre. La elección es válida una vez confirmada por escrito.", "Available. Your choice is valid once confirmed in writing.") : T("Já está reservada.", "Ya está reservada.", "Already reserved.")) + "</p>" + POS); lista(); pede(); return;
    }
    // L = puxa o apartamento para fora no desenho, só quando faltam as imagens
    const d = UN[id]; if (!d) return; host.classList.add("mexeu"); const livreA = abre(id), L = livreA && !foto() && !temD(id), n = fin(id), a6 = andar(id) === 6; if (modo !== "apt" && !(modo === "roof" && a6)) { modo = "apt"; al.op1 = al.op0 = 0; al.topo = 0 } if (!passa(id)) filtro = "*";
    fila = null; if (sel !== id) { sel = id; if (!L) al.gav = 0; if (L) { if (aberta !== id) st.gav = 0; aberta = id; al.gav = 1; const p = PLANTA[id] || PLANTA[n]; if (p) pega(p.f, "img/araucaria/" + p.f, reduz(p.r)) } }
    const r = a6 ? PLANTA[id] && PLANTA[id].a || COB[id] : TIPO[n], z = a6 ? 17 : 7.7 + (andar(id) - 3) * 3.1, b = !a6 && +n >= 7;
    giraAte(a6 ? -30 : n === "01" ? -46 : n === "06" ? 46 : b ? (n === "07" ? 154 : 206) : n === "05" ? 24 : -26); al.pit = L ? 42 : foto() && modo === "apt" ? FP : modo === "roof" ? 40 : 26; if (!meuSol) al.luz = b ? .22 : .76; al.topo = 0;
    foco = L ? (a6 ? [r[0] - 1, r[1] + 1, r[2] - 1, r[3], z, z + 6] : n === "01" ? [r[0] - 3, r[1] + 8.6, 0, 10, z - 1, z + 3] : n === "06" ? [-9.8, 11, 0, 10, z - 1, z + 3] : b ? [r[0] - 1, r[1] + 1, 7, 15.6, z - 1, z + 3] : [r[0] - 1, r[1] + 1, -5.8, 3, z - 1, z + 3]) : [r[0] - 6, r[1] + 6, r[2] - 2, r[3] + 2, z - 5, z + 6]; al.q = 1;
    const url = pagina(id), nome = "<b>" + T("Apto ", "Depto. ", "Apt. ") + id;
    const st0 = id === DECO ? DECOV : livreA ? "" : d.status === "reservado" ? T("Reservado", "Reservado", "Reserved") : VEND;
    rt.innerHTML = nome + (st0 ? " <small>" + st0 + "</small>" : "") + "</b><p>" + tipo(d) + "</p>" + (id === DECO ? "" : "<p>" + area(d) + "</p>") + botD(id); pn.hidden = false;
    const deco = id === DECO ? "<p>" + T("Interiores da VOO Arquitetura. ", "Interiores de VOO Arquitetura. ", "Interiors by VOO Arquitetura. ") + (d.status === "vendido" ? '<span class="mq-vd">' + T("Esta unidade já foi vendida. ", "Esta unidad ya está vendida. ", "This unit has already been sold. ") + "</span>" : D1 ? T("Está à venda, entregue mobiliado e decorado. ", "Está en venta y se entrega amueblado y decorado. ", "It is for sale, delivered furnished and decorated. ") : "") + (new Date() < DECO_ABRE ? T("Está pronto e abre para visitas em 28 de dezembro.", "Está listo y abre para visitas el 28 de diciembre.", "It is ready and opens for visits on 28 December.") : T("Está aberto para visitas.", "Está abierto para visitas.", "It is open for visits.")) + "</p>" : "";
    pn.innerHTML = deco + '<p class="mq-onde">' + onde(id) + "</p>" + (livreA ? '<p class="mq-onde mq-sp">' + solDe(id) + "</p>" + acoes(HS ? HS.temFotos(id) ? '<button type="button" class="mq-env mq-ft">' + T("Fotos e planta", "Fotos y plano", "Photos and floor plan") + "</button>" : "" : url ? '<a href="' + url + '"' + alvo + ">" + chama(id) + "</a>" : "") : ""); lista(); $(".mq-lat").scrollTop = 0; pede();
  }
  host.querySelector(".mq-abas").addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (b) { muda(b.dataset.m); host.querySelector(".mq-lat").scrollTop = 0 } });
  ch.addEventListener("click", e => { const b = e.target.closest("[data-u]"); if (!b) return; const id = b.dataset.u; if (id === sel || id === fila) volta.click(); else { escolhe(id); entra(id) } const n = ch.querySelector('[data-u="' + id + '"]'); if (n) n.focus({ preventScroll: true }) });
  volta.addEventListener("click", () => { const era = sel || fila, tinha = document.activeElement === volta; muda(modo); if (tinha) (ch.querySelector('[data-u="' + era + '"]') || cv).focus({ preventScroll: true }) });
  $(".mq-st").addEventListener("click", e => { const b = e.currentTarget, on = $(".mq-sol").classList.toggle("aberto"); b.setAttribute("aria-expanded", on); if (!on) { meuSol = false; solL = ""; al.luz = vis("o") ? .76 : .22; poeSolx(); geral() } });
  addEventListener("online", () => { VO.ruim = 0; traMais() });
  // mexer no sol mantém a imagem do prédio: ele vira para o lado iluminado e o texto diz onde o sol bate naquela hora.
  let solL = ""; const solMeu = () => { if (!meuSol) { meuSol = true; para() } };
  function poeSolx() {
    const p = $(".mq-solx"); p.hidden = !meuSol; if (!meuSol) return; const h = Math.round(horaDe(al.luz) * 6) / 6, s = sol(est, h), F = [["o", T("na frente", "en el frente", "the front")], ["l", T("nos fundos", "en la parte de atrás", "the back")], ["s", T("na lateral da Avenida Inajá", "en el lateral de la Avenida Inajá", "the Avenida Inajá side")], ["n", T("na lateral da Avenida Amendoeira", "en el lateral de la Avenida Amendoeira", "the Avenida Amendoeira side")]].filter(f => s.alt > 0 && bate(f[0], s) > .04);
    p.textContent = F.length ? T("Às " + hh(h) + ", o sol bate ", "A las " + hh(h) + ", el sol da ", "At " + hh(h) + ", the sun reaches ") + F.map(f => f[1]).join(T(" e ", " y ", " and ")) + "." : s.alt > 45 ? T("Sol alto, quase sem luz direta nas fachadas.", "Sol alto, casi sin luz directa en las fachadas.", "The sun is high, with almost no direct light on the facades.") : T("Sol no horizonte, sem luz direta nas fachadas.", "Sol en el horizonte, sin luz directa en las fachadas.", "The sun is on the horizon, with no direct light on the facades.");
    const l = F.length && /[ol]/.test(F[0][0]) ? F[0][0] : ""; if (l && l !== solL) { solL = l; if (detalhe() && !sel && l !== (Math.cos(al.yaw * RAD) > 0 ? "o" : "l")) giraAte(l === "o" ? (W < 560 ? YM : -34) : W < 560 ? 220 : 212) }
  }
  // de volta ao prédio com uma hora escolhida, ele mostra o lado em que o sol bate, como diz o texto
  function viraSol() { if (meuSol) { solL = ""; poeSolx() } }
  const poeEst = e => { est = e; host.querySelectorAll(".mq-est button").forEach(b => b.setAttribute("aria-pressed", b.dataset.e === e)); pede() }; host.querySelector(".mq-est").addEventListener("click", e => { const b = e.target.closest("[data-e]"); if (b) { solMeu(); poeEst(b.dataset.e); poeSolx() } });
  let arrasta = false; faixa.addEventListener("input", () => { arrasta = true; solMeu(); al.luz = st.luz = faixa.value / 100; poeSolx(); pede() }); ["change", "pointerup", "pointercancel", "blur"].forEach(n => faixa.addEventListener(n, () => { arrasta = false }));
  $(".mq-e").addEventListener("click", () => { desliza = false; al.yaw = Math.round((al.yaw + 40) / 10) * 10; pede() }); $(".mq-d").addEventListener("click", () => { desliza = false; al.yaw = Math.round((al.yaw - 40) / 10) * 10; pede() });
  cv.addEventListener("keydown", e => { const d = { ArrowLeft: 15, ArrowRight: -15 }[e.key]; if (d) { al.yaw += d; e.preventDefault(); pede() } else if (e.key === "+" || e.key === "=" || e.key === "-") { e.preventDefault(); e.key === "-" ? $(".mq-menos").click() : zoom(1.5) } else if (e.key === "Escape" && (sel || fila)) { e.preventDefault(); e.stopPropagation(); volta.click() } });

  /* ---------- aproximar ----------
     zm = quanto a pessoa aproximou, ox/oy = quanto arrastou o desenho. O ponto debaixo dos dedos ou do mouse fica parado. */
  const ZMAX = () => sel || fila ? 2.2 : 3.2;
  const prende = () => { const a = (al.zm - 1) * W * .5, b = (al.zm - 1) * H * .5; al.ox = Math.max(-a, Math.min(a, al.ox)); al.oy = Math.max(-b, Math.min(b, al.oy)) };
  const segue = () => { st.zm = al.zm; st.ox = al.ox; st.oy = al.oy };
  function zoom(f, x, y, ja) { let z = Math.max(1, Math.min(ZMAX(), al.zm * f)); if (f < 1 && z < 1.06) z = 1; const X = x === undefined ? 0 : x - W / 2, Y = y === undefined ? 0 : y - H / 2, r = z / al.zm; al.ox = X - (X - al.ox) * r; al.oy = Y - (Y - al.oy) * r; al.zm = z; prende(); if (ja) segue(); host.classList.add("mexeu"); poeZoom(); pede() }
  function poeZoom() { $(".mq-mais").setAttribute("aria-disabled", al.zm >= ZMAX() - .01); $(".mq-menos").setAttribute("aria-disabled", al.zm <= 1 && !sel && !fila); cv.style.touchAction = al.zm > 1 && (cheia || H < innerHeight * .75) ? "none" : "pan-y" }
  $(".mq-mais").addEventListener("click", () => zoom(1.5)); $(".mq-menos").addEventListener("click", () => { if (al.zm > 1) zoom(1 / 1.5); else if (sel || fila) { muda(modo) } });
  host.querySelector(".mq-lados").addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (!b) return; host.classList.add("mexeu"); zera(); poeZoom(); vira(b.dataset.l); pede() });
  $(".mq-ant").addEventListener("click", () => passa1(-1)); $(".mq-prox").addEventListener("click", () => passa1(1));
  $(".mq-fi").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; filtro = b.dataset.f; if (sel && !passa(sel)) muda(modo); else lista(); if (!sel) { resumo(); zera(); poeZoom(); vira(ordem().some(u => livre(u) && naFrenteAp(u)) ? "o" : "l"); if (filtro === "*") viraSol() } host.classList.add("mexeu"); const n = $('.mq-fi [data-f="' + filtro + '"]'); if (n) n.focus({ preventScroll: true }); pede() });

  /* ---------- tela cheia ----------
     No iPhone a página não pode pedir a tela inteira do aparelho, então a maquete cobre a página. */
  // com a tela cheia aberta, teclado e leitor de tela ficam só na maquete
  let fundo = [];
  function isola(on) {
    fundo.forEach(x => { x.inert = false }); fundo = []; ["role", "aria-modal", "aria-label"].forEach(a => host.removeAttribute(a)); if (!on) return;
    host.setAttribute("role", "dialog"); host.setAttribute("aria-modal", "true"); host.setAttribute("aria-label", T("Maquete do Reserva Araucária", "Maqueta del Reserva Araucária", "Model of Reserva Araucária"));
    const fim = host.closest("dialog") || document.body; for (let n = host; n && n !== fim; n = n.parentElement) [...n.parentElement.children].forEach(x => { if (x !== n && !x.inert && !/^(SCRIPT|STYLE|LINK)$/.test(x.tagName)) { x.inert = true; fundo.push(x) } });
  }
  function tela(on) {
    if (on === cheia) return; cheia = on; host.classList.toggle("mq-cheia", on); html.style.overflow = on ? "hidden" : ""; poeTela(); isola(on); zera(); poeZoom();
    if (on) { try { const p = host.requestFullscreen && host.requestFullscreen(); if (p && p.then) p.then(() => { nativa = true; if (!cheia) document.exitFullscreen() }, () => { }) } catch (e) { } if (window.rmVoltar) sair = window.rmVoltar(() => tela(false)) }
    else { if (nativa && document.fullscreenElement) document.exitFullscreen().catch(() => { }); nativa = false; if (sair) { const f = sair; sair = null; f() } host.scrollIntoView({ behavior: "instant", block: "start" }) } mede();
  }
  function poeTela() { const b = $(".mq-tela"), t = cheia ? T("Sair da tela cheia", "Salir de pantalla completa", "Exit full screen") : T("Ver em tela cheia", "Ver en pantalla completa", "View full screen"); b.innerHTML = ico(cheia ? "M6 6l12 12M18 6L6 18" : "M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"); b.setAttribute("aria-label", t); b.title = t }
  $(".mq-tela").addEventListener("click", () => tela(!cheia)); document.addEventListener("fullscreenchange", () => { if (nativa && cheia && !document.fullscreenElement) tela(false) });
  host.addEventListener("keydown", e => { if (rf && !e.defaultPrevented && /^(Escape|ArrowLeft|ArrowRight)$/.test(e.key)) { e.preventDefault(); e.stopPropagation(); if (e.key === "Escape") fechaRF(); else abreRF(rf.i + (e.key === "ArrowLeft" ? -1 : 1)); return } if (e.key === "Escape" && !e.defaultPrevented && !dOn && (sel || fila)) { e.preventDefault(); e.stopPropagation(); volta.click() } else if (e.key === "Escape" && cheia && !document.fullscreenElement) { e.preventDefault(); e.stopPropagation(); tela(false) } });
  ["pointerdown", "keydown"].forEach(n => host.addEventListener(n, para, true));

  /* ---------- dedo e mouse ---------- */
  function dentro(p, a) { return emPol(p, a) }
  const emPol = (p, a) => { let r = false; for (let i = 0, j = a.length - 1; i < a.length; j = i++) if (a[i][1] > p[1] !== a[j][1] > p[1] && p[0] < (a[j][0] - a[i][0]) * (p[1] - a[i][1]) / (a[j][1] - a[i][1]) + a[i][0]) r = !r; return r };
  function achaPino(x, y, dedo) { const f = dedo ? 10 : 2, L = pinos.filter(p => Math.abs(x - p[1]) < p[3] / 2 + f && Math.abs(y - p[2]) < p[4] / 2 + f).sort((a, b) => Math.hypot(a[1] - x, a[2] - y) - Math.hypot(b[1] - x, b[2] - y)); return L.length ? "R" + L[0][0] : null }
  function acha(x, y, dedo) { if (modo === "roof" && !sel) { const r = achaPino(x, y, dedo); if (r) return r } if (aberta && st.gav > .5 && solta.some(p => dentro([x, y], p))) return aberta; const e = etiq.filter(e => e[3]).map(e => [e[0], Math.hypot(e[1][0] - x, (e[1][1] - y) * 1.4)]).sort((a, b) => a[1] - b[1])[0]; if (e && e[1] < (dedo ? 20 : 13)) return e[0]; for (let i = alvosToque.length - 1; i >= 0; i--) if (dentro([x, y], alvosToque[i][1])) return alvosToque[i][0]; return null }
  let ini = null, mov = 0, giro = false, rasto = [], rato = true, pinca = null, parou = false; const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] };
  const dedos = new Map(), par = () => { const [a, b] = [...dedos.values()]; return { d: Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 } }, solto = e => { dedos.delete(e.pointerId); if (dedos.size < 2) pinca = null; ini = null; pede() };
  cv.addEventListener("pointerdown", e => {
    if (e.isPrimary) { rato = e.pointerType === "mouse"; dedos.clear(); pinca = null } if (e.pointerType !== "mouse") dedos.set(e.pointerId, pos(e));
    parou = !calmo() && Math.abs(al.yaw - st.yaw) > 4; if (Math.abs(al.yaw - st.yaw) > .06) { al.yaw = st.yaw; desliza = false }   // encostar o dedo para o giro, e esse toque não escolhe nada
    if (!parou && dedos.size < 2 && !e.button) { const id = acha(...pos(e), !rato); if (id && id[0] === "R") trazRF(+id[1]); else if (id) aquece(id) }
    if (dedos.size === 2) { pinca = par(); ini = null; mov = 99; return } if (!e.isPrimary || e.button) { ini = null; return } ini = [e.clientX, st.yaw, e.clientY, al.ox, al.oy]; mov = 0; giro = false
  });
  cv.addEventListener("pointerleave", () => { if (pairo) { pairo = ""; pede() } });
  cv.addEventListener("pointermove", e => {
    if (dedos.has(e.pointerId)) dedos.set(e.pointerId, pos(e));
    if (pinca && dedos.size === 2) { const n = par(); al.ox += n.x - pinca.x; al.oy += n.y - pinca.y; zoom(n.d / pinca.d, n.x, n.y, true); pinca = n; return }
    if (!ini) { if (e.pointerType === "mouse") { const a = acha(...pos(e)); cv.style.cursor = a ? "pointer" : "grab"; const n = UN[a] || /^R\d/.test(a || "") ? a : ""; if (n !== pairo) { pairo = n; pede() } } return } if (e.pointerType === "mouse" && !e.buttons) { ini = null; return }
    const d = e.clientX - ini[0], v = e.clientY - ini[2], lim = e.pointerType === "mouse" ? 4 : 6; mov = Math.max(mov, Math.hypot(d, v)); if (!giro) { if (Math.abs(d) > lim || al.zm > 1 && mov > lim) { giro = true; ini = [e.clientX, st.yaw, e.clientY, al.ox, al.oy]; rasto = [[e.timeStamp, e.clientX]] } return } rasto.push([e.timeStamp, e.clientX]); if (rasto.length > 6) rasto.shift();
    host.classList.add("mexeu"); try { cv.setPointerCapture(e.pointerId) } catch (x) { }
    if (al.zm > 1) { al.ox = ini[3] + d; al.oy = ini[4] + v; prende(); segue() } else { al.yaw = ini[1] + d * (W < 560 ? .5 : .32); if (!VO.preso) st.yaw = al.yaw } pede()
  });
  // ao soltar, o prédio segue na mesma velocidade do dedo e assenta, com a mesma conta do apartamento por dentro (constante de 0,17 s)
  cv.addEventListener("pointerup", e => { if (!ini || !giro || al.zm > 1 || calmo() || rasto.length < 2) return; const R = rasto.filter(r => e.timeStamp - r[0] < 110); if (R.length < 2) return; const dt = Math.max(16, e.timeStamp - R[0][0]) / 1000, v = (R[R.length - 1][1] - R[0][1]) / dt * (W < 560 ? .5 : .32); al.yaw = st.yaw + Math.max(-110, Math.min(110, v * .17)); desliza = true });
  cv.addEventListener("pointerup", solto); cv.addEventListener("pointercancel", solto);
  ["touchstart", "touchmove"].forEach(n => cv.addEventListener(n, e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault() }, { passive: false })); cv.addEventListener("gesturestart", e => e.preventDefault());
  // a roda do mouse continua rolando a página. Só aproxima na tela cheia, com Ctrl ou com a pinça do touchpad
  cv.addEventListener("wheel", e => { if (!cheia && !e.ctrlKey) return; e.preventDefault(); para(); zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * (e.ctrlKey ? .012 : .004)), ...pos(e), true) }, { passive: false });
  // escolhe no clique, e não ao soltar o dedo: o botão que nasce embaixo do dedo não recebe o mesmo toque
  cv.addEventListener("click", e => { if (parou && e.detail) { parou = false; return } if (mov > (rato ? 4 : 9)) return; const id = acha(...pos(e), !rato); if (!id) return; if (/^R\d/.test(id)) return abreRF(+id[1]); if (id === sel && (temD(id) || !ir.hidden)) temD(id) ? porDentro(id, rt.querySelector(".mq-db")) : HS ? fotos() : ir.click(); else if (id !== sel && id !== fila) { escolhe(id); entra(id); if (UN[id] && window.rmTrack) window.rmTrack("ver_unidade", { unidade: id, empreendimento: "araucaria" }) } });

  pega("logo", "img/logos/araucaria-logo-cobre.png", tinge("#FFE3AE", 420)); pega("rm", "img/logo-rm-simbolo.png", tinge("", 260));
  host.classList.add("mq-espera"); $(".mq-palco").dataset.abre = T("Abrindo o prédio", "Abriendo el edificio", "Opening the building"); poeEst(est); diz(ABRE.apt); poeTela(); lista(); if (window.ResizeObserver) new ResizeObserver(mede).observe($(".mq-palco")); else addEventListener("resize", mede); mede(); if (document.fonts && document.fonts.load) document.fonts.load("700 14px Lato").then(pede, () => { });
  // as imagens começam a chegar quando a maquete está perto da tela
  if ("IntersectionObserver" in window) { const io = new IntersectionObserver(x => { if (x[0].isIntersecting) { io.disconnect(); chegaPerto() } }, { rootMargin: "900px 0px" }); io.observe(cv) } else chegaPerto();
  // longe da tela, as imagens abertas são fechadas para não ocupar a memória do celular
  if ("IntersectionObserver" in window) new IntersectionObserver(x => { VO.aqui = x[x.length - 1].isIntersecting; if (VO.aqui) abreImgs(); else Object.keys(VO.b).forEach(j => fecha(j)) }, { rootMargin: "1200px 0px" }).observe(cv);
  document.addEventListener("visibilitychange", () => { if (document.hidden) Object.keys(VO.b).forEach(j => fecha(j)); else { abreImgs(); pede() } });
  // ?apto=308 aproxima o prédio e entra no apartamento, como no toque. Se a pessoa já rolou para outra parte da página, fica só a escolha. ?dentro=1 faz o mesmo
  const QA = PARC ? "" : new URLSearchParams(location.search).get("apto") || "", chega = () => { if (UN[QA] && !sel && !fila) setTimeout(() => { if (sel || fila || dOn) return; escolhe(QA); aCaminho(temD(QA) || !!MOLDE[QA] && abre(QA)); const d = temD(QA) ? null : trazDados().catch(() => { }); aquece(QA); setTimeout(() => Promise.resolve(d).then(() => { const r = cv.getBoundingClientRect(); if (sel === QA && r.bottom > H * .4 && r.top < innerHeight - H * .4) porDentro(QA); else if (sel === QA) aCaminho(false) }), calmo() ? 0 : 1100) }, calmo() ? 0 : 1300) };
  if ("IntersectionObserver" in window && !visto) { const io = new IntersectionObserver(x => { if (x[0].isIntersecting) { visto = true; io.disconnect(); traMais(); if (!UN[QA] && !calmo() && modo === "apt" && !sel && !host.classList.contains("mexeu")) { if (VO.ruim && !VO.on) intro = 0; else if (!eco()) { VO.quer = true; comeca(); setTimeout(() => { VO.quer = false }, 9000) } } pede(); chega() } }, { threshold: .35 }); io.observe(cv) } else { visto = true; chega() }
})();
