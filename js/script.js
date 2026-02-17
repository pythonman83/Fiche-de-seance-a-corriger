(function(){
"use strict";
var bar=document.getElementById("rpb"),nav=document.getElementById("nav"),btt=document.getElementById("btt");
var ticking=false;
function onScroll(){
if(!ticking){window.requestAnimationFrame(function(){
var sY=window.scrollY,dH=document.documentElement.scrollHeight-window.innerHeight;
bar.style.width=(dH>0?Math.round(sY/dH*100):0)+"%";
bar.setAttribute("aria-valuenow",dH>0?Math.round(sY/dH*100):0);
nav.classList.toggle("scrolled",sY>60);
btt.classList.toggle("v",sY>400);
ticking=false;
});ticking=true;}
}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
btt.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});

/* Corrigé — protégé par code formateur */
/*
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  POUR CHANGER LE CODE D'ACCÈS :                              ║
 * ║  1. Allez sur : https://emn178.github.io/online-tools/sha256.html ║
 * ║  2. Tapez votre nouveau code et copiez le hash généré        ║
 * ║  3. Remplacez la valeur de HASH ci-dessous                   ║
 * ║                                                              ║
 * ║  Code actuel par défaut : MODE83                             ║
 * ╚══════════════════════════════════════════════════════════════╝
 */
var HASH="02c51cb0ed97da04384b07f1bd3bf09a2dc391d90e778b787a62d1daeb21072d";
var maxAttempts=5,attempts=0,unlocked=false;
var btn=document.getElementById("btnCorrige"),box=document.getElementById("corrigeBox");
var modal=document.getElementById("modalOverlay"),codeIn=document.getElementById("codeInput");
var codeErr=document.getElementById("codeError"),codeAtt=document.getElementById("codeAttempts");
var closeBtn=document.getElementById("modalClose"),submitBtn=document.getElementById("codeSubmit");

async function sha256(m){var e=new TextEncoder().encode(m);var h=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(h)).map(function(b){return b.toString(16).padStart(2,"0")}).join("");}

function openModal(){modal.style.display="flex";codeIn.value="";codeErr.style.display="none";codeAtt.style.display="none";setTimeout(function(){codeIn.focus();},100);document.body.style.overflow="hidden";}
function closeModal(){modal.style.display="none";document.body.style.overflow="";}

btn.addEventListener("click",function(){
  if(unlocked){
    var open=box.classList.toggle("show");
    btn.setAttribute("aria-expanded",open?"true":"false");
    btn.innerHTML=open?"&#128274; Masquer le corrigé":"&#128275; Révéler le corrigé (18 erreurs)";
    if(open){box.scrollIntoView({behavior:"smooth",block:"start"});}
  }else{
    if(attempts>=maxAttempts){
      codeErr.textContent="⛔ Trop de tentatives — Accès bloqué. Rechargez la page.";
      codeErr.style.display="block";openModal();codeIn.disabled=true;submitBtn.disabled=true;
      submitBtn.style.opacity=".4";submitBtn.style.cursor="not-allowed";return;
    }
    openModal();
  }
});

submitBtn.addEventListener("click",async function(){
  if(attempts>=maxAttempts)return;
  var v=codeIn.value.trim();
  if(!v){codeIn.style.borderColor="var(--red-l)";return;}
  var h=await sha256(v);
  if(h===HASH){
    unlocked=true;closeModal();
    box.classList.add("show");
    btn.setAttribute("aria-expanded","true");
    btn.innerHTML="&#128274; Masquer le corrigé";
    btn.style.background="#047857";
    box.scrollIntoView({behavior:"smooth",block:"start"});
  }else{
    attempts++;
    codeErr.style.display="block";
    codeIn.style.borderColor="var(--red-l)";
    codeIn.value="";codeIn.focus();
    var rest=maxAttempts-attempts;
    if(rest>0){codeAtt.style.display="block";codeAtt.textContent="Tentative "+attempts+"/"+maxAttempts+" — "+rest+" essai"+(rest>1?"s":"")+" restant"+(rest>1?"s":"");}
    else{codeErr.textContent="⛔ Trop de tentatives — Accès bloqué. Rechargez la page.";codeAtt.style.display="none";codeIn.disabled=true;submitBtn.disabled=true;submitBtn.style.opacity=".4";submitBtn.style.cursor="not-allowed";}
    /* Shake animation */
    codeIn.style.animation="none";codeIn.offsetHeight;codeIn.style.animation="shake .4s ease";
  }
});

codeIn.addEventListener("keydown",function(e){if(e.key==="Enter")submitBtn.click();});
closeBtn.addEventListener("click",closeModal);
modal.addEventListener("click",function(e){if(e.target===modal)closeModal();});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&modal.style.display==="flex")closeModal();});

/* Fade */
if("IntersectionObserver" in window){
var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vis");obs.unobserve(e.target);}});},{threshold:0.08,rootMargin:"0px 0px -30px 0px"});
document.querySelectorAll(".fu").forEach(function(el){obs.observe(el);});
}else{document.querySelectorAll(".fu").forEach(function(el){el.classList.add("vis");});}

/* Close mobile nav */
var menu=document.getElementById("nm"),links=document.querySelectorAll("#nm .nav-link");
links.forEach(function(l){l.addEventListener("click",function(){if(menu.classList.contains("show")){try{bootstrap.Collapse.getOrCreateInstance(menu).hide();}catch(e){}}});});
})();