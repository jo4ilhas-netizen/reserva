/* Idioma das páginas públicas (início, Mariscal, Araucária, construtora, Por que Mariscal, Um dia em Bombinhas).
   Cada página tem endereço próprio por idioma: mariscal.html (pt), mariscal-es.html, mariscal-en.html; início em /, es.html, en.html.
   As versões es/en são geradas por ferramentas/gerar-idiomas.ps1 e trazem <html data-lang-force="es|en">.
   Na versão em português: ?lang=, escolha salva (rm-lang) ou idioma do navegador levam à versão certa. Robôs de busca ficam no português.
   Carregar no <head>, logo depois dos <link rel="alternate" hreflang>. */
/* Toque em um link antes de dados.js carregar: o corretor do endereço segue junto. Depois disso quem cuida é RM_LEVA, em dados.js. Nada é guardado */
(function(){
  var p=new URLSearchParams(location.search), k=(p.get("n")&&p.get("f"))?["n","f","cr"]:p.get("c")?["c"]:null; if(!k) return;
  addEventListener("click",function(e){
    if(window.RM_LEVA) return; var a=e.target&&e.target.closest&&e.target.closest("a[href]"); if(!a) return;
    var r=a.getAttribute("href"); if(!r||r.charAt(0)==="#") return;
    try{ var u=new URL(r,location.href); if(u.origin!==location.origin||!/(\/|\.html)$/.test(u.pathname)||/\/(links|bio)\.html$/.test(u.pathname)||u.searchParams.has("n")||u.searchParams.has("c")) return;
      k.forEach(function(x){ if(p.get(x)) u.searchParams.set(x,p.get(x)); }); a.setAttribute("href",r.split(/[?#]/)[0]+u.search+u.hash); }catch(x){}
  },true);
})();
(function(){
  var h=document.documentElement, F=h.getAttribute("data-lang-force")||"";
  var S={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  var alt={};
  Array.prototype.forEach.call(document.querySelectorAll('link[rel="alternate"][hreflang]'),function(l){
    var k=l.getAttribute("hreflang").slice(0,2).toLowerCase(); if((k==="pt"||k==="es"||k==="en")&&!alt[k]) alt[k]=l.href;
  });
  var PAGES=["index","mariscal","araucaria","construtora","por-que-mariscal","um-dia-em-bombinhas","bombinhas"];
  var sp=new URLSearchParams(location.search), q=(sp.get("lang")||"").toLowerCase();
  if(!/^(pt|es|en)$/.test(q)) q="";
  if(q) S.set("rm-lang",q);
  sp.delete("lang");
  var rest=sp.toString(), tail=(rest?"?"+rest:"")+location.hash;
  var bot=/bot|crawl|spider|slurp|mediapartners|lighthouse|inspect|preview|headless/i.test(navigator.userAgent||"");
  var target;
  if(F){ target=q||F; }
  else{
    var nl=(navigator.language||"").toLowerCase();
    target=q||S.get("rm-lang")||(bot?"pt":(nl.indexOf("es")===0?"es":nl.indexOf("pt")===0||!nl?"pt":"en"));
  }
  if(target!==(F||"pt")&&alt[target]){ location.replace(alt[target]+tail); return; }
  if(F) S.set("rm-lang",F);
  window.RM_FORCE=F||"pt";
  /* quem fica nesta página vê o idioma dela: robôs de busca (que usam navegador em inglês) leem o português e não uma tradução automática */
  window.RM_FORCED=!!F||target===(F||"pt");
  /* troca de idioma pelo seletor: guarda a escolha e abre o endereço daquele idioma */
  window.RM_GO=function(l){ S.set("rm-lang",l); if(alt[l]) location.href=alt[l]+tail; };
  /* nas versões es/en, links para as outras páginas públicas seguem no mesmo idioma */
  window.RM_HREF=function(href){
    if(!F||!href||/^[#?]/.test(href)) return href;
    var m=String(href).match(/^(?:https:\/\/reservamariscal\.com\.br)?\/?([a-z-]*?)(?:\.html)?((?:[?#].*)?)$/);
    if(!m) return href;
    var b=m[1]||"index"; if(PAGES.indexOf(b)<0) return href;
    return (b==="index"?F:b+"-"+F)+".html"+(m[2]||"");
  };
  /* links montados pelos scripts (menu, rodapé) também apontam para a versão no mesmo idioma */
  function fix(root){
    if(!root.querySelectorAll) return;
    var list=root.matches&&root.matches("a[href]")?[root]:[];
    Array.prototype.push.apply(list,root.querySelectorAll("a[href]"));
    list.forEach(function(a){ var r=a.getAttribute("href"), n=window.RM_HREF(r); if(n!==r) a.setAttribute("href",n); });
  }
  if(F) document.addEventListener("DOMContentLoaded",function(){
    fix(document.body);
    new MutationObserver(function(ms){ ms.forEach(function(m){ Array.prototype.forEach.call(m.addedNodes,function(n){ if(n.nodeType===1) fix(n); }); }); }).observe(document.body,{childList:true,subtree:true});
  });
  if(F) document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[href]"); if(!a||a.target==="_blank") return;
    var raw=a.getAttribute("href"); if(!raw||raw.charAt(0)==="#"||/^(mailto|tel|whatsapp|javascript):/.test(raw)) return;
    var n=window.RM_HREF(raw); if(n!==raw){ e.preventDefault(); location.href=n; }
  },true);
})();
