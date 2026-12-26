/* Evolução da obra: percentual acumulado mês a mês (dados em window.OBRA, js/dados.js) */
(()=>{
  const MT={es:{jan:"ene",fev:"feb",mai:"may",set:"sep",out:"oct",dez:"dic"},en:{jan:"Jan",fev:"Feb",mar:"Mar",abr:"Apr",mai:"May",jun:"Jun",jul:"Jul",ago:"Aug",set:"Sep",out:"Oct",nov:"Nov",dez:"Dec"}}[(document.documentElement.lang||"pt").slice(0,2)], tm=s=>MT?s.replace(/^[a-z]{3}/,m=>MT[m]||m):s, O0=window.OBRA, O=O0&&Object.assign({},O0,{atual:tm(O0.atual),curva:O0.curva.map(c=>[tm(c[0]),c[1]])}), box=document.getElementById("evolucao"); if(!O||!box) return;
  const C=O.curva, n=C.length, ai=Math.max(0,C.findIndex(c=>c[0]===O.atual));
  const $=id=>document.getElementById(id);
  const cel=innerWidth<=600, W=cel?400:800,H=cel?210:250,L=cel?38:34,R=14,T=14,B=30, x=i=>L+i*(W-L-R)/(n-1), y=v=>T+(100-v)*(H-T-B)/100;
  const fmt=v=>(Math.round(v)).toString().replace(".",",");
  const pts=a=>a.map(i=>`${x(i).toFixed(1)},${y(C[i][1]).toFixed(1)}`).join(" ");
  const idx=[...Array(n).keys()], feito=idx.slice(0,ai+1), prev=idx.slice(ai);
  const grid=[25,50,75,100].map(g=>`<line x1="${L}" x2="${W-R}" y1="${y(g)}" y2="${y(g)}" class="g"/><text x="${L-6}" y="${y(g)+4}" class="ty">${g}%</text>`).join("");
  const anos=["25","26","27","28"].map(a=>{const i=C.findIndex(c=>c[0].endsWith("/"+a)); return `<text x="${x(i)}" y="${H-8}" class="tx">20${a}</text><line x1="${x(i)}" x2="${x(i)}" y1="${H-B}" y2="${H-B+5}" class="g"/>`;}).join("");
  /* leitura de tela do gráfico no idioma da página */
  const lg=(document.documentElement.lang||"pt").slice(0,2), de=C[0][0], ate=C[n-1][0], pc=fmt(C[ai][1]);
  const rotulo=lg==="es"?`Avance acumulado de la obra, de ${de} a ${ate}. En ${O.atual}, ${pc}%.`:lg==="en"?`Cumulative construction progress, from ${de} to ${ate}. In ${O.atual}, ${pc}%.`:`Percentual acumulado da obra, de ${de} a ${ate}. Em ${O.atual}, ${pc}%.`;
  $("evoChart").innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${rotulo}">
    ${grid}<line x1="${L}" x2="${W-R}" y1="${y(0)}" y2="${y(0)}" class="base"/>${anos}
    <polygon class="area" points="${x(0)},${y(0)} ${pts(feito)} ${x(ai)},${y(0)}"/>
    <polyline class="prev" points="${pts(prev)}"/>
    <polyline class="feito" points="${pts(feito)}"/>
    <text x="${x(n-1)}" y="${y(100)-6}" class="tk">Chaves</text>
    <circle cx="${x(ai)}" cy="${y(C[ai][1])}" r="6" class="hoje"/>
    <g class="cur" id="evoCur"><line y1="${T}" y2="${H-B}" class="cl"/><circle r="5" class="cd"/></g>
    <rect x="${L}" y="0" width="${W-L-R}" height="${H}" fill="transparent" id="evoHit"/>
  </svg><div class="evo-tip" id="evoTip"></div>`;
  const cur=$("evoCur"), tip=$("evoTip"), rng=$("evoRange"), pct=$("evoPct"), lab=$("evoLab");
  rng.max=n-1;
  function show(i,anim){
    const v=C[i][1], done=i<=ai;
    cur.style.display=i===ai?"none":""; cur.setAttribute("transform",`translate(${x(i)},0)`); cur.querySelector("circle").setAttribute("cy",y(v));
    cur.classList.toggle("p",!done);
    const svg=$("evoChart").querySelector("svg"), sc=svg.getBoundingClientRect().width/W;
    tip.style.left=Math.min(Math.max(x(i)*sc,60),svg.getBoundingClientRect().width-60)+"px"; tip.style.top=(y(v)*sc-14)+"px";
    tip.innerHTML=`<b>${fmt(v)}%</b> ${C[i][0]}<small>${i===ai?"hoje":done?"realizado":"previsto"}</small>`;
    const LG=(document.documentElement.lang||"pt").slice(0,2), W3=LG==="es"?["de la obra ejecutada","ejecutado hasta","previsto para"]:LG==="en"?["of the build completed","completed by","planned for"]:["da obra executada","executado até","previsto para"];
    lab.textContent=i===ai?`${W3[0]} · ${O.atual}`:done?`${W3[1]} ${C[i][0]}`:`${W3[2]} ${C[i][0]}`;
    rng.value=i;
    if(anim){ const t0=performance.now(); const go=t=>{const k=Math.min(1,(t-t0)/1400), e=1-Math.pow(1-k,3); pct.textContent=fmt(v*e)+"%"; if(k<1) requestAnimationFrame(go);}; requestAnimationFrame(go); }
    else pct.textContent=fmt(v)+"%";
  }
  const hit=$("evoHit");
  const pick=e=>{ const r=hit.getBoundingClientRect(); const i=Math.round((e.clientX-r.left)/r.width*(n-1)); show(Math.max(0,Math.min(n-1,i))); };
  hit.addEventListener("pointermove",pick); hit.addEventListener("pointerdown",pick);
  hit.addEventListener("pointerleave",()=>show(ai));
  rng.addEventListener("input",()=>show(+rng.value));
  $("evoDest").textContent=O.destaque||"";
  $("evoEtapas").innerHTML=O.etapas.map(([nm,p,q])=>{
    const st=p===100?"ok":(p===null||p>0)?"and":"", lb=p===100?"Concluída":p===null?"Em andamento":p>0?p+"%":"A iniciar";
    return `<li class="${st}"><div><b>${nm}</b><small>${q}</small></div><span>${lb}</span><div class="evo-bar"><i data-w="${p===null?100:p}" style="width:0"></i></div></li>`;}).join("");
  const io=new IntersectionObserver(es=>{ if(!es.some(z=>z.isIntersecting)) return; io.disconnect(); box.classList.add("on"); show(ai,true);
    box.querySelectorAll(".evo-bar i").forEach(z=>z.style.width=z.dataset.w+"%"); },{threshold:.2});
  io.observe(box); addEventListener("resize",()=>show(+rng.value));
})();