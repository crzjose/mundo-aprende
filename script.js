const menuBtn=document.getElementById("menuBtn"),nav=document.getElementById("nav");
menuBtn.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuBtn.setAttribute("aria-expanded",String(open));menuBtn.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");menuBtn.textContent="☰";}));
document.getElementById("year").textContent=new Date().getFullYear();
document.querySelectorAll("#filters button").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll("#filters button").forEach(b=>b.classList.remove("active"));btn.classList.add("active");const f=btn.dataset.filter;document.querySelectorAll(".course-card").forEach(card=>card.hidden=f!=="all"&&card.dataset.kind!==f);}));
/* CAMBIA ESTE VALOR POR TU WHATSAPP: 52 + número, sin +, espacios ni guiones. */
const WHATSAPP_NUMBER="5210000000000";
const wa=document.getElementById("whatsappLink");
wa.href="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, quiero información sobre los cursos y planes de Mundo Aprende.");
wa.addEventListener("click",e=>{if(WHATSAPP_NUMBER==="5210000000000"){e.preventDefault();alert("Configura tu número de WhatsApp en script.js antes de publicar.");}});
