/* Balão de vídeo próprio (canto inferior esquerdo). Aparece depois do topo, toca sem som, abre o vídeo com botão para o WhatsApp. */
(function(){
  if(localStorage.getItem("rm-vb-off")) return;
  const T={pt:["Um Reserva decorado","Unidade 201 · vendida","Quero o meu assim"],es:["Un Reserva decorado","Unidad 201 · vendida","Quiero el mío así"],en:["A furnished Reserva","Unit 201 · sold","I want mine like this"]};
  const L=()=>({es:"es",en:"en"}[(document.documentElement.lang||"pt").slice(0,2)]||"pt");
  const V={file:"video/decorado-201.mp4",poster:"img/deco/deco-201-01.jpg",from:2.4,to:9,wa:"apartamento decorado como o 201 do Reserva Mariscal"};
  const b=document.createElement("div"); b.className="vbub"; b.setAttribute("aria-label","Vídeo");
  b.innerHTML=`<button class="vb-open"><video muted playsinline preload="none" poster="${V.poster}"></video><span class="vb-play"></span><span class="vb-t"><b></b><small></small></span></button><button class="vb-x" aria-label="Fechar">×</button>`;
  document.body.appendChild(b);
  const vid=b.querySelector("video");
  const txt=()=>{ const t=T[L()]; b.querySelector("b").textContent=t[0]; b.querySelector("small").textContent=t[1]; };
  txt(); new MutationObserver(txt).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  setTimeout(()=>{ vid.src=V.file; vid.currentTime=V.from; vid.play().catch(()=>{}); },4000);
  vid.addEventListener("timeupdate",()=>{ if(vid.currentTime>V.to) vid.currentTime=V.from; });
  const hero=document.querySelector(".hero,header.hero,#top");
  const rib=document.getElementById("ribbon");
  /* Fica como bolinha. Abre como cartão por 5 s na primeira vez e quando o mouse passa por cima. */
  b.classList.add("mini"); let intro=false, tm;
  const open=ms=>{ b.classList.remove("mini"); clearTimeout(tm); if(ms) tm=setTimeout(()=>b.classList.add("mini"),ms); };
  b.addEventListener("mouseenter",()=>open(0)); b.addEventListener("mouseleave",()=>b.classList.add("mini"));
  const show=()=>{ const on=scrollY > (hero?hero.offsetHeight*.6:400); b.classList.toggle("on", on); if(on&&!intro){ intro=true; setTimeout(()=>open(5000),600); } const rh=(rib&&rib.classList.contains("show")&&getComputedStyle(rib).display!=="none")?rib.offsetHeight:0; b.style.bottom=(rh+(innerWidth<600?12:18))+"px"; };
  addEventListener("resize",show);
  addEventListener("scroll",show,{passive:true}); show();
  b.querySelector(".vb-x").onclick=()=>{ b.remove(); localStorage.setItem("rm-vb-off","1"); };
  b.querySelector(".vb-open").onclick=()=>{ const t=T[L()]; vid.pause(); window.openVideo&&window.openVideo({file:V.file,t:t[0],vertical:true,wa:V.wa,waT:t[2]}); };
})();
