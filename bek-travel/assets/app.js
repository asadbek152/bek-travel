(()=>{const R={USD:1,UZS:12700,EUR:.92},TG="bektravel",WA="998900000000";
let lang="uz",cur="UZS";try{lang=localStorage.getItem("l")||"uz";cur=localStorage.getItem("c")||"UZS"}catch(e){}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=u=>new Intl.NumberFormat(lang=="uz"?"uz-UZ":"en-US",{style:"currency",currency:cur,maximumFractionDigits:cur=="UZS"?0:2}).format(u*R[cur]);
const msg=()=>{const t=$("#calc");if(!t)return(lang=="uz"?"Salom! Tur haqida maʼlumot olmoqchiman.":"Hello! I’d like information about a tour.");
const a=+$("#ca").value||0,k=+$("#ck").value||0,d=$("#cd").value||"-";
return lang=="uz"?`Salom! "${t.dataset.name}" turiga band qilmoqchiman. Sana: ${d}. Kattalar: ${a}, bolalar: ${k}.`:`Hello! I’d like to book "${t.dataset.name}". Date: ${d}. Adults: ${a}, children: ${k}.`};
function calc(){const t=$("#calc");if(!t)return;const a=Math.max(1,+$("#ca").value||1),k=Math.max(0,+$("#ck").value||0);$("#ct").textContent=fmt(a*+t.dataset.a+k*+t.dataset.k)}
function links(){$$("[data-tg]").forEach(e=>e.href="https://t.me/"+TG+"?text="+encodeURIComponent(msg()));$$("[data-wa]").forEach(e=>e.href="https://wa.me/"+WA+"?text="+encodeURIComponent(msg()))}
function all(){document.documentElement.lang=lang;$$("[data-usd]").forEach(e=>e.textContent=fmt(+e.dataset.usd));$("#lang").value=lang;$("#cur").value=cur;calc();links();filter()}
let f={d:"",b:0,a:2};
function filter(){const cards=$$("[data-card]");if(!cards.length)return;let n=0;cards.forEach(c=>{const ok=(!f.d||c.dataset.d==f.d)&&(!f.b||+c.dataset.a*f.a<=f.b);c.hidden=!ok;if(ok)n++});$("#empty").hidden=n>0;$("#count").textContent=n}
$("#lang").onchange=e=>{lang=e.target.value;try{localStorage.setItem("l",lang)}catch(x){}all()};
$("#cur").onchange=e=>{cur=e.target.value;try{localStorage.setItem("c",cur)}catch(x){}all()};
["#ca","#ck","#cd"].forEach(s=>{const e=$(s);if(e)e.oninput=()=>{calc();links()}});
const sf=$("#sf");if(sf)sf.onsubmit=e=>{e.preventDefault();f={d:$("#fd").value,b:+$("#fb").value,a:Math.max(1,+$("#fa").value||1)};filter();$("#tours").scrollIntoView({behavior:"smooth"})};
$$("[data-f]").forEach(b=>b.onclick=()=>{f.d=b.dataset.f;$("#fd").value=f.d;filter();$("#tours").scrollIntoView({behavior:"smooth"})});
const nf=$("#nf");if(nf)nf.onsubmit=e=>{e.preventDefault();$("#nm").hidden=false;$("#ne").value=""};
all()})();
