/* Formulário "Entre em contato" das páginas dos prédios (mariscal.html, araucaria.html).
   Site estático: nada é gravado nem enviado a servidor. Ao enviar, monta a mensagem e abre o WhatsApp
   (ou o e-mail, se a pessoa preferir). Mesma regra de corretor dos botões de WhatsApp (js/empreendimento.js):
   quem veio pelo link de um corretor fala com ele; o WhatsApp do corretor fica só nesta visita (sessionStorage).
   Textos em pt/es/en conforme <html lang>, trocando junto quando o idioma muda.
   Na página: <section class="ct" id="contato" data-ct-emp="Reserva Mariscal" [data-ct-reg="R2-46.545"]> com <div id="ctBox">. */
(function(){
const sec=document.getElementById("contato"), box=document.getElementById("ctBox");
if(!sec||!box) return;
const EMP=sec.dataset.ctEmp||"Reserva Mariscal", REG=sec.dataset.ctReg||"";
const EMAIL="contato@reservamariscal.com.br";

const T={
  pt:{
    eyebrow:"Contato", titulo:"Conte o que você procura.", apoio:"Respondemos pelo canal que preferir. Se você já tem corretor, seguimos com ele.", menu:"Contato",
    nome:"Seu nome", faixa:"Quanto pretende investir", tipo:"O imóvel é para", canal:"Como prefere o contato",
    F:["Até R$ 1,5 milhão","R$ 1,5 a 2,5 milhões","R$ 2,5 a 4 milhões","Acima de R$ 4 milhões"],
    P:["Morar","Veraneio","Renda com aluguel","Revenda"],
    C:["WhatsApp","Ligação","E-mail"],
    enviar:"Enviar", enviarWa:"Enviar pelo WhatsApp", enviarMail:"Enviar por e-mail",
    priv:"Seus dados não ficam gravados no site. Eles vão só na mensagem que você envia.", privLink:"Política de privacidade",
    reg:r=>`Incorporação registrada sob o ${r}.`,
    eNome:"Escreva o seu nome.", eFaixa:"Escolha uma faixa de investimento.", eTipo:"Escolha para que é o imóvel.", eCanal:"Escolha como prefere o contato.",
    okWa:"Abrimos o WhatsApp com a sua mensagem. É só enviar.", okMail:"Abrimos o seu e-mail com a mensagem pronta. É só enviar.",
    mF:["até R$ 1,5 milhão","entre R$ 1,5 e 2,5 milhões","entre R$ 2,5 e 4 milhões","acima de R$ 4 milhões"],
    mP:["para morar","para veraneio","para ter renda com aluguel","para revenda"],
    mC:["Prefiro seguir por aqui no WhatsApp.","Prefiro contato por ligação.","Prefiro contato por e-mail."],
    msg:(n,f,p,c)=>`Olá! Sou ${n}. Vi o site e tenho interesse no ${EMP}. Penso em investir ${f}, ${p}. ${c}`,
    viaCorretor:n=>`Cheguei pelo link do corretor ${n}.`,
    assunto:n=>`Interesse no ${EMP}, ${n}`
  },
  es:{
    eyebrow:"Contacto", titulo:"Cuéntanos qué buscas.", apoio:"Te respondemos por el canal que prefieras. Si ya tienes corredor, seguimos con él.", menu:"Contacto",
    nome:"Tu nombre", faixa:"Cuánto piensas invertir", tipo:"El inmueble es para", canal:"Cómo prefieres el contacto",
    F:["Hasta R$ 1,5 millones","R$ 1,5 a 2,5 millones","R$ 2,5 a 4 millones","Más de R$ 4 millones"],
    P:["Vivir","Veraneo","Ingresos por alquiler","Reventa"],
    C:["WhatsApp","Llamada","Correo"],
    enviar:"Enviar", enviarWa:"Enviar por WhatsApp", enviarMail:"Enviar por correo",
    priv:"Tus datos no quedan guardados en el sitio. Solo van en el mensaje que envías.", privLink:"Política de privacidad",
    reg:r=>`Incorporación registrada bajo el ${r}.`,
    eNome:"Escribe tu nombre.", eFaixa:"Elige un rango de inversión.", eTipo:"Elige para qué es el inmueble.", eCanal:"Elige cómo prefieres el contacto.",
    okWa:"Abrimos WhatsApp con tu mensaje. Solo tienes que enviarlo.", okMail:"Abrimos tu correo con el mensaje listo. Solo tienes que enviarlo.",
    mF:["hasta R$ 1,5 millones","entre R$ 1,5 y 2,5 millones","entre R$ 2,5 y 4 millones","más de R$ 4 millones"],
    mP:["para vivir","para veranear","para tener ingresos por alquiler","para revender"],
    mC:["Prefiero seguir por WhatsApp.","Prefiero que me llamen.","Prefiero contacto por correo electrónico."],
    msg:(n,f,p,c)=>`¡Hola! Soy ${n}. Vi el sitio y me interesa el ${EMP}. Pienso invertir ${f}, ${p}. ${c}`,
    viaCorretor:n=>`Llegué por el enlace del corredor ${n}.`,
    assunto:n=>`Interés en el ${EMP}, ${n}`
  },
  en:{
    eyebrow:"Contact", titulo:"Tell us what you are looking for.", apoio:"We reply the way you prefer. If you already have a broker, we carry on with them.", menu:"Contact",
    nome:"Your name", faixa:"How much do you plan to invest", tipo:"The property is for", canal:"How should we reach you",
    F:["Up to R$ 1.5 million","R$ 1.5 to 2.5 million","R$ 2.5 to 4 million","Over R$ 4 million"],
    P:["Living","Holidays","Rental income","Resale"],
    C:["WhatsApp","Phone call","Email"],
    enviar:"Send", enviarWa:"Send via WhatsApp", enviarMail:"Send by email",
    priv:"Your details are not stored on this site. They only go in the message you send.", privLink:"Privacy policy",
    reg:r=>`Development registered under ${r}.`,
    eNome:"Please write your name.", eFaixa:"Choose an investment range.", eTipo:"Choose what the property is for.", eCanal:"Choose how we should reach you.",
    okWa:"WhatsApp is open with your message. Just send it.", okMail:"Your email is open with the message ready. Just send it.",
    mF:["up to R$ 1.5 million","between R$ 1.5 and 2.5 million","between R$ 2.5 and 4 million","over R$ 4 million"],
    mP:["for a home to live in","for a holiday home","for rental income","for resale"],
    mC:["I'd like to continue here on WhatsApp.","I'd prefer a phone call.","I'd prefer to be contacted by email."],
    msg:(n,f,p,c)=>`Hello! I'm ${n}. I saw the website and I'm interested in ${EMP}. I plan to invest ${f}, ${p}. ${c}`,
    viaCorretor:n=>`I came through broker ${n}'s link.`,
    assunto:n=>`Interest in ${EMP}, ${n}`
  }
};
const L=()=>({es:"es",en:"en"}[(document.documentElement.lang||"pt").slice(0,2).toLowerCase()]||"pt");

/* corretor: mesma leitura de js/empreendimento.js (que já gravou na sessão o que veio no link) */
const SS={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}}};
function corretor(){
  const C=window.CONTATO||{}, p=new URLSearchParams(location.search);
  const cKey=(p.get("c")||SS.get("rm-corretor")||"").toLowerCase();
  const c=(C.corretores||{})[cKey];
  if(c) return c;
  const n=p.get("n"), f=(p.get("f")||"").replace(/\D/g,"");
  if(n&&f.length>=12&&f.length<=13) return {nome:n.slice(0,40),fone:f};
  try{ return JSON.parse(SS.get("rm-corretor-x")||"null"); }catch(e){ return null; }
}
const comercial=()=>(window.CONTATO&&window.CONTATO.comercial)||"554797326550";

/* formulário */
const chips=(name,n)=>Array.from({length:n},(_,i)=>`<label class="ct-chip"><input type="radio" name="${name}" value="${i}"><span data-ctx="${name}" data-i="${i}"></span></label>`).join("");
const grupo=(name,n)=>`<fieldset class="ct-grupo" id="ct-g-${name}" aria-describedby="ct-e-${name}"><legend data-ct="${name}"></legend><div class="ct-chips">${chips(name,n)}</div><p class="ct-err" id="ct-e-${name}"></p></fieldset>`;
box.innerHTML=`<form class="ct-form" id="ctForm" novalidate>
  <div class="ct-campo"><label for="ctNome" data-ct="nome"></label><input id="ctNome" name="nome" type="text" autocomplete="name" maxlength="60" required aria-describedby="ct-e-nome"><p class="ct-err" id="ct-e-nome"></p></div>
  ${grupo("faixa",4)}${grupo("tipo",4)}${grupo("canal",3)}
  <button class="btn btn-copper ct-enviar" type="submit" data-ct="enviar"></button>
  <p class="ct-ok" id="ctOk" role="status" aria-live="polite"></p>
  <p class="ct-priv"><span data-ct="priv"></span> <a href="politica-de-privacidade.html" data-ct="privLink"></a></p>
  ${REG?`<p class="ct-reg" data-ct="reg"></p>`:""}
</form>`;
const form=box.querySelector("#ctForm"), nome=form.querySelector("#ctNome"), btn=form.querySelector(".ct-enviar"), ok=form.querySelector("#ctOk");
const val=name=>{ const r=form.querySelector(`input[name="${name}"]:checked`); return r?+r.value:-1; };
const KEY={F:"faixa",P:"tipo",C:"canal"};

function botao(){ const t=T[L()], c=val("canal"); btn.textContent=c===2?t.enviarMail:c>=0?t.enviarWa:t.enviar; }
function aplicar(){
  const t=T[L()];
  sec.querySelectorAll("[data-ct]").forEach(el=>{ const k=el.dataset.ct, v=t[k]; if(k==="reg") el.textContent=t.reg(REG); else if(typeof v==="string") el.textContent=v; });
  /* política de privacidade no idioma da página */
  const pl=form.querySelector('a[data-ct="privLink"]'); if(pl) pl.setAttribute("href",L()==="pt"?"politica-de-privacidade.html":"politica-de-privacidade-"+L()+".html");
  sec.querySelectorAll("[data-ctx]").forEach(el=>{ const arr=t[Object.keys(KEY).find(k=>KEY[k]===el.dataset.ctx)]; el.textContent=arr[+el.dataset.i]; });
  document.querySelectorAll('nav.menu a[href="#contato"]').forEach(a=>a.textContent=t.menu);
  form.querySelectorAll(".ct-err").forEach(p=>{ if(p.dataset.k) p.textContent=t[p.dataset.k]; });
  if(ok.dataset.k) ok.textContent=t[ok.dataset.k];
  botao();
}
function erro(id,k){ const p=form.querySelector("#ct-e-"+id); p.dataset.k=k||""; p.textContent=k?T[L()][k]:""; const alvo=id==="nome"?nome:form.querySelector("#ct-g-"+id); alvo.classList.toggle("ct-inv",!!k); if(id==="nome") nome.setAttribute("aria-invalid",k?"true":"false"); }

form.addEventListener("change",e=>{ const n=e.target.name; if(n&&n!=="nome") erro(n,""); if(n==="canal") botao(); ok.textContent=""; ok.dataset.k=""; });
nome.addEventListener("input",()=>{ if(nome.value.trim()) erro("nome",""); });

form.addEventListener("submit",e=>{
  e.preventDefault();
  const n=nome.value.trim().replace(/\s+/g," "), f=val("faixa"), p=val("tipo"), c=val("canal");
  erro("nome",n?"":"eNome"); erro("faixa",f>=0?"":"eFaixa"); erro("tipo",p>=0?"":"eTipo"); erro("canal",c>=0?"":"eCanal");
  if(!n){ nome.focus(); return; }
  const falta=[["faixa",f],["tipo",p],["canal",c]].find(x=>x[1]<0);
  if(falta){ const r=form.querySelector(`input[name="${falta[0]}"]`); r&&r.focus(); return; }
  const t=T[L()], texto=t.msg(n,t.mF[f],t.mP[p],t.mC[c]), b=corretor();
  if(c===2){
    const corpo=texto+(b&&b.nome?" "+t.viaCorretor(b.nome):"");
    location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent(t.assunto(n))+"&body="+encodeURIComponent(corpo);
    ok.dataset.k="okMail";
  }else{
    window.open("https://wa.me/"+((b&&b.fone)||comercial())+"?text="+encodeURIComponent(texto),"_blank","noopener");
    ok.dataset.k="okWa";
  }
  ok.textContent=t[ok.dataset.k];
});

aplicar();
new MutationObserver(aplicar).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
