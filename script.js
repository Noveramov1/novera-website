document.addEventListener("DOMContentLoaded",()=>{
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
 if(toggle&&nav) toggle.addEventListener("click",()=>{
   const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));
 });
 const theme=document.querySelector("#themeSelect");
 const saved=localStorage.getItem("novera-theme");
 if(saved) document.documentElement.dataset.theme=saved;
 if(theme){theme.value=saved||"midnight";theme.addEventListener("change",()=>{
   const value=theme.value; if(value==="midnight") delete document.documentElement.dataset.theme;
   else document.documentElement.dataset.theme=value;
   localStorage.setItem("novera-theme",value);
 });}
 document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
});
