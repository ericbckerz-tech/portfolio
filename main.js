(function(){
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var P=[["index.html","Início"],["musica.html","Música"],["sobre.html","Sobre"],["historia.html","História"],["contato.html","Contato"]];
var cur=location.pathname.split("/").pop()||"index.html";
var ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/></svg>';
var hd=document.getElementById("hd");
if(hd){var l="";P.forEach(function(p){l+='<li><a href="'+p[0]+'"'+(p[0]===cur?' aria-current="page"':"")+">"+p[1]+"</a></li>"});
hd.innerHTML='<div class="wrap"><nav aria-label="Principal"><a class="tag" href="index.html">Seu Nome</a><ul id="menu">'+l+'</ul><div class="acts"><button class="ib" id="th" type="button" aria-label="Alternar modo claro e escuro">'+ic+'</button><button class="burger" id="bg" type="button" aria-label="Abrir menu" aria-expanded="false"><i></i><i></i></button></div></nav></div>'}
var ft=document.getElementById("ft");
if(ft){var f="";P.forEach(function(p){f+='<a href="'+p[0]+'">'+p[1]+"</a>"});
ft.innerHTML='<div class="wrap"><span>© 2026 Seu Nome. Todos os direitos reservados.</span><nav aria-label="Rodapé">'+f+'<a href="#">Instagram</a><a href="#">YouTube</a></nav></div>'}
// Tema
var R=document.documentElement;
function eff(){return R.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")}
var th=document.getElementById("th");
if(th)th.addEventListener("click",function(){var n=eff()==="dark"?"light":"dark";R.dataset.theme=n;try{localStorage.setItem("tema",n)}catch(e){}});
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
if(cv&&!reduce&&matchMedia("(pointer:fine)").matches){var cx=cv.getContext("2d"),Q=[],K=["#FFE500","#FF2D78","#19D3FF"],ci=0,W,H;
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener("resize",rs);
addEventListener("pointermove",function(e){ci=(ci+.05)%3;for(var i=0;i<3;i++)Q.push({x:e.clientX+(Math.random()-.5)*14,y:e.clientY+(Math.random()-.5)*14,r:Math.random()*3+1,a:.9,c:K[Math.floor(ci)]})});
(function f(){cx.clearRect(0,0,W,H);for(var i=Q.length-1;i>=0;i--){var p=Q[i];p.a-=.018;p.y+=.45;if(p.a<=0){Q.splice(i,1);continue}cx.globalAlpha=p.a;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()}requestAnimationFrame(f)})()}
// Shows (lista reutilizável)
var sw=document.getElementById("shows");
if(sw){var S=[["00","MÊS","Cidade, SC","Nome do local"],["00","MÊS","Cidade, SC","Nome do local"],["00","MÊS","Cidade, SC","Nome do local"]],h3="";
S.forEach(function(s){h3+='<li><div class="dt">'+s[0]+"<small>"+s[1]+"</small></div><div><b>"+s[2]+"</b>"+s[3]+'</div><a class="btn" href="#">Ingressos</a></li>'});sw.innerHTML=h3}
})();
