(function(){
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
// Faixa de palavras
var mq=document.getElementById("mq"),ws=["Responsivo","Rápido","Moderno","Sob medida","Otimizado para o Google","Fácil de atualizar"],t="";
ws.forEach(function(w){t+="<span>"+w+"</span>"});if(mq)mq.innerHTML="<div>"+t+t+"</div>";
// Exemplos de sites
var W=[{n:"Clínica Aurora",t:"Site institucional",u:"clinicaaurora.com.br",c:"#0E9F8A",d:"#E3F5F1"},{n:"Forno & Brasa",t:"Landing page",u:"fornoebrasa.com.br",c:"#E2572B",d:"#FCE9E1"},{n:"Casa Vértice",t:"Loja virtual",u:"casavertice.com.br",c:"#6B4EFF",d:"#ECE8FF"}],wh="";
W.forEach(function(w){wh+='<figure class="work reveal"><div class="browser"><div class="bar"><i></i><i></i><i></i><span>'+w.u+'</span></div><div class="screen"><div class="pg" style="--c:'+w.c+';--d:'+w.d+'"><div class="ph"><b></b><u></u><u></u><u></u></div><div class="hero2"><s></s><s></s><em></em></div><div class="row"><u></u><u></u><u></u></div><div class="band"></div><div class="row"><u></u><u></u><u></u></div><div class="hero2"><s></s><s></s></div><div class="band"></div></div></div></div><figcaption><b>'+w.n+'</b><span>'+w.t+'</span></figcaption></figure>'});
var wk=document.getElementById("works");if(wk)wk.innerHTML=wh;
// Inclinação do navegador do hero e luz nos planos
var mock=document.getElementById("mock");
if(mock&&!reduce)addEventListener("pointermove",function(e){var x=(e.clientX/innerWidth-.5)*2,y=(e.clientY/innerHeight-.5)*2;mock.style.transform="rotateY("+x*7+"deg) rotateX("+(-y*6)+"deg)"});
document.querySelectorAll(".plan").forEach(function(p){p.addEventListener("pointermove",function(e){var r=p.getBoundingClientRect();p.style.setProperty("--x",(e.clientX-r.left)+"px");p.style.setProperty("--y",(e.clientY-r.top)+"px")})});
// Briefing para WhatsApp
if(document.getElementById("brief")){
var Q=[{k:'Seu nome',t:'Qual é o seu nome?',f:'text',r:1,ph:'Nome e sobrenome'},{k:'Negócio',t:'Qual é o nome do seu negócio ou projeto?',f:'text',r:1},{k:'Tipo de site',t:'Que tipo de site você precisa?',f:'one',r:1,o:['Landing page','Site institucional','Loja virtual','Portfólio','Sistema ou painel','Não sei, quero uma sugestão']},{k:'Ramo de atuação',t:'Qual é o ramo ou o assunto do site?',f:'text',ph:'Ex.: clínica, restaurante, advocacia'},{k:'Objetivo',t:'Qual é o principal objetivo do site?',s:'Escolha quantos quiser.',f:'many',o:['Receber contatos no WhatsApp','Vender online','Apresentar a empresa','Mostrar trabalhos','Agendar serviços']},{k:'Páginas e seções',t:'O que não pode faltar no site?',s:'Escolha quantas quiser.',f:'many',o:['Início','Sobre','Serviços','Galeria','Depoimentos','Perguntas frequentes','Blog','Contato']},{k:'Funcionalidades',t:'Precisa de alguma funcionalidade?',f:'many',o:['Botão de WhatsApp','Formulário de contato','Agendamento','Pagamento online','Área de login','Redes sociais integradas']},{k:'Logo',t:'Você já tem logo?',f:'one',o:['Sim, tenho','Não, preciso de uma','Quero redesenhar']},{k:'Domínio',t:'Você já tem domínio ou site?',f:'one',o:['Tenho domínio','Tenho um site antigo','Ainda não tenho nada']},{k:'Estilo',t:'Qual estilo combina mais?',f:'many',o:['Minimalista','Moderno','Elegante','Colorido','Escuro','Clássico']},{k:'Referências',t:'Tem sites que você admira?',f:'area',ph:'Links ou nomes, e o que você gosta neles'},{k:'Plano de interesse',t:'Qual plano te interessa?',f:'one',o:['Landing page','Site profissional','Loja ou sistema','Ainda não sei']},{k:'Prazo',t:'Para quando você precisa?',f:'one',o:['Sem pressa','Em até 1 mês','Urgente, em até 2 semanas']},{k:'Observações',t:'Quer acrescentar mais alguma coisa?',f:'area',ph:'Ideias, detalhes, o que não pode faltar...'}];
var br=document.getElementById('brief'),pg=document.getElementById('prog'),er=document.getElementById('err'),h='';
Q.forEach(function(q,i){var s=q.s?'<small>'+q.s+'</small>':'',t=q.t+(q.r?' *':'');
if(q.f==='text')h+='<div class="q"><label class="t" for="f'+i+'">'+t+s+'</label><input class="fld" id="f'+i+'" type="text" autocomplete="off" placeholder="'+(q.ph||'')+'"></div>';
else if(q.f==='area')h+='<div class="q"><label class="t" for="f'+i+'">'+t+s+'</label><textarea class="fld" id="f'+i+'" placeholder="'+(q.ph||'')+'"></textarea></div>';
else{var ty=q.f==='one'?'radio':'checkbox';h+='<fieldset class="q"><legend>'+t+s+'</legend><div class="chips">'+q.o.map(function(o){return '<label class="chip"><input type="'+ty+'" name="f'+i+'" value="'+o+'"><span>'+o+'</span></label>'}).join('')+'</div></fieldset>'}});
document.getElementById('qs').innerHTML=h;
function val(i){var q=Q[i];if(q.f==='text'||q.f==='area')return document.getElementById('f'+i).value.trim();var a=[];br.querySelectorAll('input[name="f'+i+'"]:checked').forEach(function(x){a.push(x.value)});return a.join(', ')}
function upd(){var n=0;Q.forEach(function(q,i){if(val(i))n++});pg.style.width=(n/Q.length*100)+'%'}
br.addEventListener('input',upd);br.addEventListener('change',upd);
var pi=0;Q.forEach(function(q,i){if(q.k==='Plano de interesse')pi=i});
document.querySelectorAll('[data-p]').forEach(function(a){a.addEventListener('click',function(){var x=br.querySelector('input[name="f'+pi+'"][value="'+a.dataset.p+'"]');if(x){x.checked=true;upd()}})});
var pm=new URLSearchParams(location.search).get('plano');if(pm){var px=br.querySelector('input[name="f'+pi+'"][value="'+pm+'"]');if(px){px.checked=true;upd()}}
br.addEventListener('submit',function(e){e.preventDefault();var miss=[],m='Olá! Vim pelo seu portfólio e gostaria de pedir um site. Seguem as respostas do briefing:\n\n';
Q.forEach(function(q,i){var v=val(i);if(!v&&q.r)miss.push(i);if(v)m+='*'+q.k+':* '+v+'\n'});
if(miss.length){er.textContent='Faltou responder: '+miss.map(function(i){return Q[i].k}).join(', ')+'.';var f=br.querySelector('[id="f'+miss[0]+'"],[name="f'+miss[0]+'"]');if(f)f.focus();return}
m+='\nAguardo o seu retorno!';
var u='https://wa.me/5547988927232?text='+encodeURIComponent(m);
er.innerHTML='<a href="'+u+'" target="_blank" rel="noopener">O WhatsApp não abriu? Toque aqui.</a>';
window.open(u,'_blank')});
}
// Tema claro/escuro e menu mobile
var root=document.documentElement,tb=document.getElementById("theme");
function isDark(){var t=root.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme:dark)").matches}
try{var sv0=localStorage.getItem("tema");if(sv0)root.setAttribute("data-theme",sv0)}catch(e){}
tb.addEventListener("click",function(){var n=isDark()?"light":"dark";root.setAttribute("data-theme",n);tb.style.transform="rotate("+(n==="dark"?180:0)+"deg)";try{localStorage.setItem("tema",n)}catch(e){}});
var bg=document.getElementById("burger"),mn=document.getElementById("menu");
bg.addEventListener("click",function(){var o=mn.classList.toggle("open");bg.setAttribute("aria-expanded",String(o))});
mn.addEventListener("click",function(e){if(e.target.tagName==="A"){mn.classList.remove("open");bg.setAttribute("aria-expanded","false")}});
// Ícones dos serviços
var ic=['<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 14h8"/>','<path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6M4 21h16"/>','<path d="M5 8h14l-1 12H6L5 8ZM9 8a3 3 0 0 1 6 0"/>','<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/>'];
document.querySelectorAll('.rs h3').forEach(function(h,i){h.innerHTML='<span class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+ic[i]+'</svg></span><span>'+h.textContent+'</span>'});
// Contadores e parallax das formas
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,n=+el.dataset.n,s=el.dataset.s||'',t0=performance.now();io2.unobserve(el);if(reduce)return;(function f(t){var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
document.querySelectorAll('[data-n]').forEach(function(el){io2.observe(el)});
var sp=document.querySelectorAll('[data-sp]');
if(!reduce)addEventListener('scroll',function(){var y=scrollY;sp.forEach(function(el){el.style.translate='0 '+(y*el.dataset.sp)+'px'})},{passive:true});
// Botão flutuante do WhatsApp
var wa=document.getElementById('wa');addEventListener('scroll',function(){wa.classList.toggle('show',scrollY>400)},{passive:true});
// Revelação ao rolar
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el,i){el.style.transitionDelay=(el.classList.contains("work")||el.classList.contains("plan")?(i%3)*.12:0)+"s";io.observe(el)});
})();
