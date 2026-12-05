/* =====================================================================
   CONFIGURAÇÃO DO SITE — edite só aqui (agenda, WhatsApp, links e clipes)
   ===================================================================== */
var SITE={
  // WhatsApp (botão flutuante). Só números, com 55 + DDD.
  whatsapp:"5547988927232",
  whatsappMsg:"Olá! Vim pelo site do Hip Hop BC.",
  // Links das redes. Deixe "" para manter o botão sem link ainda.
  links:{"spotify":"","youtube":"","apple music":"","instagram":"","e-mail":""},
  // Clipes: cole o link ou o ID do YouTube. Sem "youtube" fica o quadro de exemplo.
  clipes:[
    {titulo:"Clipe um",youtube:""},
    {titulo:"Clipe dois",youtube:""}
  ],
  // Agenda: tipo "batalha" aparece na Home e em Batalhas; "show" aparece em Música.
  // data = AAAA-MM-DD. Datas que já passaram somem sozinhas. link e botao são opcionais.
  eventos:[
    {tipo:"batalha",data:"2026-12-18",hora:"20h",titulo:"Batalha de rima — Edição 00",local:"Nome do local",link:"",botao:""},
    {tipo:"batalha",data:"2027-01-15",hora:"20h",titulo:"Batalha de rima — Edição 00",local:"Nome do local",link:"",botao:""},
    {tipo:"batalha",data:"2027-02-12",hora:"20h",titulo:"Batalha de rima — Edição 00",local:"Nome do local",link:"",botao:""},
    {tipo:"show",data:"2026-12-27",hora:"22h",titulo:"Show — Cidade, SC",local:"Nome do local",link:"",botao:"Ingressos"},
    {tipo:"show",data:"2027-01-30",hora:"22h",titulo:"Show — Cidade, SC",local:"Nome do local",link:"",botao:"Ingressos"},
    {tipo:"show",data:"2027-03-06",hora:"22h",titulo:"Show — Cidade, SC",local:"Nome do local",link:"",botao:"Ingressos"}
  ]
};
(function(){
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var P=[["index.html","Início"],["batalhas.html","Batalhas"],["musica.html","Música"],["sobre.html","Sobre"],["historia.html","História"],["contato.html","Contato"]];
var cur=location.pathname.split("/").pop()||"index.html";
var hd=document.getElementById("hd");
if(hd){var l="";P.forEach(function(p){l+='<li><a href="'+p[0]+'"'+(p[0]===cur?' aria-current="page"':"")+">"+p[1]+"</a></li>"});
hd.innerHTML='<div class="wrap"><nav aria-label="Principal"><a class="tag" href="index.html">Hip Hop BC</a><ul id="menu">'+l+'</ul><div class="acts"><button class="burger" id="bg" type="button" aria-label="Abrir menu" aria-expanded="false"><i></i><i></i></button></div></nav></div>'}
var ft=document.getElementById("ft");
if(ft){var f="";P.forEach(function(p){f+='<a href="'+p[0]+'">'+p[1]+"</a>"});
ft.innerHTML='<div class="wrap"><span>© 2026 Hip Hop BC. Todos os direitos reservados.</span><nav aria-label="Rodapé">'+f+'<a href="#">Instagram</a><a href="#">YouTube</a></nav></div>'}
// Menu
var bg=document.getElementById("bg"),mn=document.getElementById("menu");
if(bg){bg.addEventListener("click",function(){var o=mn.classList.toggle("open");bg.setAttribute("aria-expanded",String(o))});
mn.addEventListener("click",function(e){if(e.target.tagName==="A"){mn.classList.remove("open");bg.setAttribute("aria-expanded","false")}});
addEventListener("keydown",function(e){if(e.key==="Escape"){mn.classList.remove("open");bg.setAttribute("aria-expanded","false")}})}
// Letras do nome
document.querySelectorAll("[data-split]").forEach(function(el,k){var h="";[].forEach.call(el.textContent,function(c,i){h+='<span class="ltr" style="--i:'+(i+k*4)+'">'+c+"</span>"});el.innerHTML=h});
// Fitas
document.querySelectorAll("[data-mq]").forEach(function(el){var h="";el.dataset.mq.split("|").forEach(function(w){h+="<span>"+w+"</span>"});el.innerHTML="<div>"+h+h+h+h+"</div>"});
// Faixas
var trk=document.getElementById("trk"),vin=document.getElementById("vinyl");
if(trk){var T=[["Faixa um","3:24"],["Faixa dois","2:58"],["Faixa três","3:41"],["Faixa quatro","4:05"]],th2="";
T.forEach(function(t){th2+='<li><button class="pl" type="button" aria-label="Tocar '+t[0]+'"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg></button><b>'+t[0]+'</b><span class="eq"><i></i><i></i><i></i><i></i></span><small>'+t[1]+"</small></li>"});
trk.innerHTML=th2;
trk.addEventListener("click",function(e){var li=e.target.closest("li");if(!li)return;var was=li.classList.contains("on");trk.querySelectorAll("li").forEach(function(x){x.classList.remove("on")});if(!was)li.classList.add("on");if(vin)vin.classList.toggle("fast",!was)})}
// Linha do tempo
var tl=document.getElementById("tl");
if(tl){var fill=tl.querySelector(".fill");function prog(){var r=tl.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height));fill.style.height=p*100+"%"}addEventListener("scroll",prog,{passive:true});prog()}
// Revelação
document.querySelectorAll(".el,.cy,.lk,.dk").forEach(function(el,i){el.style.transitionDelay=(i%5)*.08+"s"});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv,.ev").forEach(function(el){io.observe(el)});
// Spray
var cv=document.getElementById("spray");
if(cv&&!reduce&&matchMedia("(pointer:fine)").matches){var cx=cv.getContext("2d"),Q=[],K=["#D9B25A","#F0D58A","#F2EEE6"],ci=0,W,H;
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener("resize",rs);
addEventListener("pointermove",function(e){ci=(ci+.05)%3;for(var i=0;i<3;i++)Q.push({x:e.clientX+(Math.random()-.5)*14,y:e.clientY+(Math.random()-.5)*14,r:Math.random()*3+1,a:.9,c:K[Math.floor(ci)]})});
(function f(){cx.clearRect(0,0,W,H);for(var i=Q.length-1;i>=0;i--){var p=Q[i];p.a-=.018;p.y+=.45;if(p.a<=0){Q.splice(i,1);continue}cx.globalAlpha=p.a;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()}requestAnimationFrame(f)})()}
// Agenda (lê SITE.eventos; filtro por data-tipo, limite por data-limit)
document.querySelectorAll(".shows").forEach(function(sw){var tp=sw.dataset.tipo,lim=+sw.dataset.limit||99,b=sw.dataset.btn||"Ingressos",r=sw.dataset.href||"#",h="",hoje=new Date();hoje.setHours(0,0,0,0);
var M=["JAN","FEV","MAR","ABR","MAI","JUN","JUL","AGO","SET","OUT","NOV","DEZ"];
var L=SITE.eventos.map(function(e){var p=e.data.split("-");e._d=new Date(+p[0],+p[1]-1,+p[2]);return e}).filter(function(e){return(!tp||e.tipo===tp)&&e._d>=hoje}).sort(function(a,c){return a._d-c._d}).slice(0,lim);
function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
L.forEach(function(e){var ext=/^https?:/.test(e.link||"");
h+='<li><div class="dt">'+("0"+e._d.getDate()).slice(-2)+'<small>'+M[e._d.getMonth()]+'</small></div><div><b>'+esc(e.titulo)+'</b>'+esc(e.local)+(e.hora?" · "+esc(e.hora):"")+'</div><a class="btn" href="'+esc(e.link||r)+'"'+(ext?' target="_blank" rel="noopener"':"")+'>'+esc(e.botao||b)+'</a></li>'});
sw.innerHTML=h||'<li style="grid-template-columns:1fr;text-align:center"><div><b>Novas datas em breve</b>Acompanhe pelo Instagram ou chame no WhatsApp.</div></li>'});
// Fundo animado, trilhos laterais e equalizador
if(!document.querySelector(".bg")){var b=document.createElement("div");b.className="bg";b.setAttribute("aria-hidden","true");
var sp="";for(var i=0;i<18;i++)sp+='<s class="sp t'+(i%5)+'" style="left:'+((i*37+11)%96)+'%;top:'+((i*53+7)%92)+'%;--z:'+(16+(i*13)%44)+'px;--d:'+(16+(i*7)%22)+'s;animation-delay:-'+((i*5)%20)+'s;--dx:'+((i%2?1:-1)*(20+(i*9)%50))+'px"></s>';
var a="RIMA ✦ FLOW ✦ BEAT ✦ RESPEITO ✦ ",c="BATALHA ✦ ROLÊ ✦ CULTURA ✦ ";
b.innerHTML='<div class="dots"></div><div class="lines"></div><i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i><div class="words"><span class="w1">'+a+a+'</span><span class="w2">'+c+c+c+'</span></div>'+sp;
document.body.insertBefore(b,document.body.firstChild);
var rl=document.createElement("div");rl.className="rail l";rl.setAttribute("aria-hidden","true");rl.textContent="hip hop bc ✦ balneário camboriú ✦ respeita a história";document.body.appendChild(rl);
var rr=rl.cloneNode(true);rr.className="rail r";document.body.appendChild(rr)}
document.querySelectorAll(".end").forEach(function(el){var q="";for(var i=0;i<44;i++)q+='<i style="--h:'+(.25+((i*29)%70)/100)+';--d:'+(.7+((i*13)%14)/10)+'s;animation-delay:-'+((i*7)%10)/10+'s"></i>';var d=document.createElement("div");d.className="eqs";d.setAttribute("aria-hidden","true");d.innerHTML=q;el.appendChild(d)});

// ===== v4: mais fundo animado, texturas e imagens laterais =====
(function(){
var bgEl=document.querySelector(".bg");
if(bgEl&&!bgEl.dataset.v4){bgEl.dataset.v4="1";
var h='<div class="wall"></div><i class="ht a"></i><i class="ht b"></i><div class="sweep"></div>'+
'<div class="rg a"><i></i><i></i><i></i></div><div class="rg b"><i></i><i></i><i></i></div>'+
'<svg class="brush" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-60 200 C180 60 380 340 640 190 S960 120 1080 240"/><path pathLength="1" d="M-60 560 C220 700 420 420 700 600 S980 700 1080 520"/><path pathLength="1" d="M-60 900 C200 780 460 980 720 860 S980 820 1080 930"/></svg>';
// Tags de graffiti
var TG=["rima","flow","BC","respeito","1973","mic check","SC","beat","quebrada","✌"];
TG.forEach(function(w,i){h+='<span class="tg'+(i%3===0?" f":"")+(i>3?" hm":"")+'" style="left:'+((i*29+6)%84)+'%;top:'+((i*41+9)%86)+'%;--r:'+((i%2?-1:1)*(4+i*3))+'deg;--dx:'+((i%2?1:-1)*(30+i*9))+'px;--dy:'+(i%2?-40:36)+'px;--du:'+(22+(i*5)%16)+'s">'+w+'</span>'});
// Ícones subindo
var IC=['<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><circle cx="16" cy="11" r="2"/><path d="M7 19l2-4h6l2 4"/>',
'<rect x="8" y="9" width="8" height="12" rx="2"/><path d="M10 9V6h4v3M12 3v1M17 4l1-1M18 7h2M7 4 6 3"/>',
'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3a9 9 0 0 1 9 9"/>',
'<path d="M3 18h18M4 18 3 8l5 4 4-7 4 7 5-4-1 10"/>',
'<rect x="2" y="7" width="20" height="13" rx="2"/><circle cx="7.5" cy="14" r="3"/><circle cx="16.5" cy="14" r="3"/><path d="M6 7l2-4h8l2 4"/>',
'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'];
for(var i=0;i<12;i++)h+='<svg class="ico'+(i%4===1?" m":"")+(i>5?" hm":"")+'" viewBox="0 0 24 24" aria-hidden="true" style="left:'+((i*23+5)%92)+'%;--z:'+(34+(i*11)%36)+'px;--du:'+(34+(i*9)%30)+'s;animation-delay:-'+((i*7)%34)+'s;--dx:'+((i%2?1:-1)*(30+(i*17)%90))+'px;--r:'+((i%2?1:-1)*(90+i*25))+'deg">'+IC[i%IC.length]+'</svg>';
// Brilhos
for(i=0;i<16;i++)h+='<span class="tw'+(i>7?" hm":"")+'" style="left:'+((i*31+13)%96)+'%;top:'+((i*47+5)%94)+'%;--z:'+(10+(i*5)%16)+'px;--du:'+(3+(i*7)%50/10)+'s;animation-delay:-'+((i*3)%7)+'s">✦</span>';
// Tinta escorrendo
for(i=0;i<9;i++)h+='<i class="drip'+(i>4?" hm":"")+'" style="left:'+((i*43+8)%94)+'%;--h:'+(50+(i*37)%110)+'px;--du:'+(7+(i*3)%7)+'s;animation-delay:-'+((i*5)%11)+'s"></i>';
bgEl.insertAdjacentHTML("beforeend",h)}
// Selos giratórios nas seções
var ST=["rima • flow • respeito • beat • ","batalha • roda • cultura • mic • ","hip hop bc • santa catarina • "];
document.querySelectorAll("main>section:not(.hero):not(.top):not(.end)").forEach(function(s,i){var id="sp"+i;
s.insertAdjacentHTML("afterbegin",'<div class="seal '+(i%2?"l":"r")+'" aria-hidden="true"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="98"/><defs><path id="'+id+'" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"/></defs><text><textPath href="#'+id+'">'+ST[i%ST.length]+'</textPath></text><text class="c" x="100" y="122">✦</text></svg></div>')});
// ---- Imagens com texto nas laterais (edite aqui; troque as fotos em assets/img) ----
var SIDE_L=[["foto-1","A roda","rima na rua, sem script"],["foto-3","O som","beat, flow e muita atitude"],["foto-5","No mic","improviso total"]];
var SIDE_R=[["foto-4","A cidade","entre os prédios e a quebrada"],["foto-2","A plateia","todo mundo na roda"],["foto-6","O muro","arte, cor e rima"]];
var pg=(location.pathname.split("/").pop()||"index.html"),pi=0;
["index.html","batalhas.html","musica.html","sobre.html","historia.html","contato.html"].forEach(function(n,k){if(n===pg)pi=k});
function mk(side,A){var o=A.slice(pi%A.length).concat(A.slice(0,pi%A.length)),h="";
o.forEach(function(c,i){h+='<figure class="sc'+(i?"":" on")+'"><div class="im"><img src="assets/img/'+c[0]+'.svg" alt="" loading="lazy" width="800" height="600"></div><figcaption><b>'+c[1]+'</b><span>'+c[2]+'</span></figcaption></figure>'});
var d=document.createElement("div");d.className="side "+side;d.setAttribute("aria-hidden","true");d.innerHTML=h;document.body.appendChild(d);return d}
var sides=[mk("l",SIDE_L),mk("r",SIDE_R.slice().reverse())];
var last=-1;
function pick(){var m=document.documentElement.scrollHeight-innerHeight,p=m>0?scrollY/m:0,k=Math.min(2,Math.floor(p*3));if(k===last)return;last=k;
sides.forEach(function(sd){var cs=sd.children;for(var j=0;j<cs.length;j++){cs[j].classList.toggle("on",j===k);cs[j].classList.toggle("gone",j<k)}})}
addEventListener("scroll",pick,{passive:true});addEventListener("resize",pick);pick();
})();
})();

// ===== v6: WhatsApp flutuante, clipes e links das redes =====
(function(){
// Botão flutuante de WhatsApp
var wa=document.createElement("a");wa.className="wa";wa.target="_blank";wa.rel="noopener";wa.setAttribute("aria-label","Chamar no WhatsApp");
wa.href="https://wa.me/"+SITE.whatsapp+"?text="+encodeURIComponent(SITE.whatsappMsg);
wa.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c.3 2.8 2.7 5.2 5.5 5.5l1.4-1.5-2-1-.9.9c-1-.4-2-1.4-2.4-2.4l.9-.9-1-2z"/></svg><span>Chama no zap</span>';
document.body.appendChild(wa);
// Links das redes (só nos que ainda estão com href="#")
document.querySelectorAll('a[href="#"]').forEach(function(a){var t=a.textContent.trim().toLowerCase();
Object.keys(SITE.links).forEach(function(k){var u=SITE.links[k];if(!u||t.indexOf(k)!==0)return;
a.href=k==="e-mail"&&u.indexOf("@")>0&&u.indexOf("mailto:")!==0?"mailto:"+u:u;if(k!=="e-mail"){a.target="_blank";a.rel="noopener"}})});
// Clipes do YouTube (carregam só no clique)
var vs=document.querySelector(".vids");
var C=SITE.clipes.map(function(c){var m=String(c.youtube||"").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})|^([\w-]{11})$/);return m?{t:c.titulo,id:m[1]||m[2]}:null}).filter(Boolean);
if(vs&&C.length){vs.innerHTML="";C.forEach(function(c){var d=document.createElement("div");d.className="vid yt";
var bt=document.createElement("button");bt.type="button";bt.className="vf";bt.setAttribute("aria-label","Assistir "+c.t);bt.style.backgroundImage="url(https://i.ytimg.com/vi/"+c.id+"/hqdefault.jpg)";
bt.innerHTML='<span class="pp"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg></span><b></b>';bt.querySelector("b").textContent=c.t;
bt.addEventListener("click",function(){var f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+c.id+"?autoplay=1&rel=0";f.title=c.t;f.allow="autoplay; encrypted-media; picture-in-picture";f.allowFullscreen=true;f.loading="lazy";d.innerHTML="";d.appendChild(f)});
d.appendChild(bt);vs.appendChild(d)})}
})();
