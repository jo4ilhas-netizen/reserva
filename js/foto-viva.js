/* Foto viva: dá movimento à foto do pôr do sol no hotsite do Araucária (aprovado em 01/01/2027).
   A câmera chega devagar, o mar anda até a praia e as nuvens passam. Morro, pedras e casas ficam parados.
   É a própria foto, desenhada em WebGL. A máscara diz o que se mexe: vermelho = mar, verde = baía, azul = céu.
   Roda só com a foto na tela. Sem WebGL, com menos movimento ligado ou com o botão "Pausar movimentos", fica a foto parada. */
(function () {
  "use strict";
  const FS = `precision highp float;varying vec2 v;uniform sampler2D f,m;uniform float t,cam;uniform vec2 cv;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
void main(){
 vec2 u=.5+(v-.5)*cv,c=vec2(.345,.40),p=c+(u-c)/(1.+.085*cam);
 vec3 k=texture2D(m,p).rgb;
 float perto=clamp((p.y-.42)/.58,0.,1.);
 vec2 praia=mix(vec2(0.,-1.),normalize(vec2(-.55,-.80)),smoothstep(.45,.68,p.x));
 vec2 fl=k.r*praia*mix(.0035,.020,perto)+k.g*vec2(-.004,0.)+k.b*vec2(.011,0.);
 float per=k.b>.02&&k.r<.02?14.:5.5,of=n(p*vec2(7.,9.))*.5;
 float a=fract(t/per+of),b=fract(t/per+of+.5);
 vec2 on=(k.r*mix(.0006,.0022,perto)+k.g*.0007)*vec2(sin(p.y*190.+t*1.5+p.x*40.),cos(p.x*120.-t*1.2+p.y*70.));
 vec3 o=mix(texture2D(f,p-fl*(a-.5)+on).rgb,texture2D(f,p-fl*(b-.5)+on).rgb,abs(a*2.-1.));
 float g=pow(n(vec2(p.x*260.,p.y*520.-t*1.1)+t*.5),6.);
 o+=vec3(1.,.86,.66)*g*k.g*.55*exp(-pow(abs(p.x-.36)*6.,2.));
 o+=vec3(.5,.8,.75)*pow(n(vec2(p.x*150.+t*.7,p.y*300.-t*.9)),7.)*k.r*.22*perto;
 gl_FragColor=vec4(o,1.);}`;
  const VS = "attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";
  const calmo = matchMedia("(prefers-reduced-motion: reduce)");
  const parado = () => calmo.matches || document.documentElement.classList.contains("a11y-calmo");

  function liga(img) {
    const c = document.createElement("canvas"); c.className = "viva"; c.setAttribute("aria-hidden", "true");
    const g = c.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!g) return;
    const P = g.createProgram();
    for (const [t, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); g.attachShader(P, x); }
    g.bindAttribLocation(P, 0, "a"); g.linkProgram(P);
    if (!g.getProgramParameter(P, g.LINK_STATUS)) return;
    g.useProgram(P);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    const U = {}; ["f", "m", "t", "cam", "cv"].forEach(n => U[n] = g.getUniformLocation(P, n));
    g.uniform1i(U.f, 0); g.uniform1i(U.m, 1);
    const tex = [g.createTexture(), g.createTexture()];
    const poe = (i, fonte) => {
      g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, tex[i]);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, fonte);
      [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER].forEach(k => g.texParameteri(g.TEXTURE_2D, k, g.LINEAR));
      [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T].forEach(k => g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE));
    };
    /* Tamanho real da tela, para a foto não perder nitidez */
    let larg = 0;
    const mede = () => {
      const w = Math.round(img.clientWidth * Math.min(devicePixelRatio || 1, 3)), al = Math.round(w * img.clientHeight / img.clientWidth);
      if (!w || w === larg) return; larg = w; c.width = w; c.height = al; g.viewport(0, 0, w, al);
      const lim = Math.min(img.naturalWidth, Math.round(w * 1.15), g.getParameter(g.MAX_TEXTURE_SIZE)), d = document.createElement("canvas");
      d.width = lim; d.height = Math.round(lim * img.naturalHeight / img.naturalWidth);
      const x = d.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(img, 0, 0, d.width, d.height); poe(0, d);
      const ia = img.naturalWidth / img.naturalHeight, ca = w / al;
      g.uniform2f(U.cv, ca < ia ? ca / ia : 1, ca > ia ? ia / ca : 1);
    };
    let vendo = false, rodando = false, tempo = 0, antes = 0, perdido = false;
    const quadro = agora => {
      if (!vendo || perdido || document.hidden) { rodando = false; return; }
      if (parado()) { rodando = false; c.classList.remove("on"); return; }
      requestAnimationFrame(quadro);
      const passou = agora - antes; if (passou < 30) return;      /* 30 quadros por segundo poupam bateria */
      antes = agora; tempo += Math.min(passou, 100) / 1000;
      g.uniform1f(U.t, tempo + 20); g.uniform1f(U.cam, (1 - Math.cos(tempo * Math.PI / 6)) / 2);
      g.drawArrays(g.TRIANGLES, 0, 3); c.classList.add("on");
    };
    const anda = () => { if (!rodando && vendo && !perdido && !document.hidden && !parado()) { rodando = true; antes = performance.now(); requestAnimationFrame(quadro); } };
    const mk = new Image();
    mk.onload = () => {
      poe(1, mk); mede(); img.parentNode.insertBefore(c, img.nextSibling);
      new IntersectionObserver(e => { vendo = e[e.length - 1].isIntersecting; anda(); }, { threshold: .15 }).observe(img);
      addEventListener("resize", () => { mede(); anda(); });
      document.addEventListener("visibilitychange", anda);
      new MutationObserver(anda).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      if (calmo.addEventListener) calmo.addEventListener("change", anda);
      c.addEventListener("webglcontextlost", () => { perdido = true; c.remove(); });
    };
    mk.src = img.dataset.viva;
  }
  const img = document.querySelector("img[data-viva]");
  if (!img || !("IntersectionObserver" in window)) return;
  /* Só prepara quando a foto está chegando na tela */
  const o = new IntersectionObserver(e => {
    if (!e.some(x => x.isIntersecting)) return; o.disconnect();
    (img.decode ? img.decode() : Promise.resolve()).then(() => liga(img)).catch(() => {});
  }, { rootMargin: "300px" });
  o.observe(img);
})();
