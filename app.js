"use strict";
const repos=window.REPOSITORIES;
const $=s=>document.querySelector(s);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const anchor=(txt,url,cls)=>{const a=el("a",cls,txt);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a};
const normalize=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const categories=["Todos","Web","Aplicaciones","Académico","Pruebas","Perfil"];
let category="Todos",query="",limit=9,order="recent";
const dateFormat=new Intl.DateTimeFormat("es-GT",{year:"numeric",month:"short",timeZone:"UTC"});
function displayDate(s){return dateFormat.format(new Date(s+"T00:00:00Z"))}
function drawFilters(){
  $("#filters").replaceChildren(...categories.map(c=>{const b=el("button","filter-btn"+(category===c?" selected":""),c);b.setAttribute("type","button");b.setAttribute("aria-pressed",String(c===category));b.addEventListener("click",()=>{category=c;limit=9;drawFilters();drawRepos();$("#filters").querySelector('[aria-pressed="true"]').focus()});return b}));
}
function drawRepos(){
  const found=repos.filter(r=>(category==="Todos"||r.category===category)&&normalize([r.title,r.name,r.description,r.category,...r.tech].join(" ")).includes(normalize(query.trim())));
  found.sort((a,b)=>order==="name"?a.title.localeCompare(b.title,"es"):b.updated.localeCompare(a.updated));
  const grid=$("#repo-grid");grid.replaceChildren();
  const shown=found.slice(0,limit);
  $("#result-count").textContent=found.length===0?"0 resultados":shown.length+" de "+found.length+" repositorios";
  for(const r of shown){
    const card=el("article","repo-card"),head=el("header"),h=el("h3");
    h.append(anchor(r.title,r.url));head.append(h,el("span","category",r.category));card.append(head,el("div","repo-name",r.name),el("p","",r.description));
    const tags=el("div","tags");
    const list=r.tech.length?r.tech:(r.category==="Pruebas"?["Inicial"]:["Documentación"]);
    for(const t of list.slice(0,5))tags.append(el("span","",t));
    if(r.documented)tags.append(el("span","","README"));
    card.append(tags);const foot=el("footer");foot.append(el("span","","Actualizado "+displayDate(r.updated)),anchor("GitHub",r.url));
    if(r.demo)foot.append(anchor("Abrir",r.demo));card.append(foot);grid.append(card);
  }
  if(!found.length)grid.append(el("div","empty","No se encontraron proyectos. Prueba otro término o categoría."));
  const more=$("#show-more");more.hidden=found.length<=9;more.textContent=limit>=found.length?"Mostrar menos":"Mostrar "+(found.length-limit)+" repositorios más";
  more.setAttribute("aria-expanded",String(limit>=found.length));
}
$("#show-more").addEventListener("click",()=>{const before=limit;const count=repos.filter(r=>(category==="Todos"||r.category===category)&&normalize([r.title,r.name,r.description,r.category,...r.tech].join(" ")).includes(normalize(query.trim()))).length;limit=limit>=count?9:Number.MAX_SAFE_INTEGER;drawRepos();if(before>limit)$("#repositorios").scrollIntoView({behavior:"smooth"});else {const card=$("#repo-grid").children[before];if(card){const a=card.querySelector("a");a.focus({preventScroll:true});card.scrollIntoView({behavior:"smooth",block:"nearest"})}}});
$("#search").addEventListener("input",e=>{query=e.target.value;limit=9;drawRepos()});
$("#sort").addEventListener("change",e=>{order=e.target.value;drawRepos()});
$("#repo-count").textContent=repos.length;
const skills=[
{icon:"JV",name:"Java",label:"Programación y aplicaciones",color:"#e2b4ea",items:["Programación orientada a objetos y lógica de consola","Matrices, validación, puntuación y estructuras de datos","Proyectos académicos y documentación Java EE"],refs:["Sopa-De-Letras","MIRROR-IPC1F_2S2025"]},
{icon:"C#",name:"C# / .NET",label:"Backend y arquitectura",color:"#b7a6fc",items:["ASP.NET Core y API REST con GET y POST","Modelo-vista-controlador (MVC) y capas","Modelos, controladores y vistas Razor"],refs:["Actividad-11-de-Junio","Actividad-17-de-Junio"]},
{icon:"JS",name:"JavaScript",label:"Frontend y backend",color:"#dcc1ff",items:["Interacción web y manipulación de interfaz","React, Vite y Node.js","Rutas, controladores, autenticación y Express"],refs:["aaronmatta.github.io","PI_F-_Actividad4_Grupo7"]},
{icon:"TS",name:"TypeScript",label:"Aplicaciones web",color:"#adaaf9",items:["Aplicaciones con código tipado","Gestión de datos y persistencia local","Integración documentada con Firebase y Google Calendar"],refs:["MyTasks"]},
{icon:"<>",name:"HTML / CSS",label:"Maquetación y diseño web",color:"#e9b6db",items:["Estructura de páginas y componentes visuales","Estilos de navegación y catálogos","Interfaces interactivas para simulación"],refs:["NavbarEffect","Total-Technology","simulador-orga-0964"]},
{icon:"C++",name:"C++",label:"Programación y algoritmos",color:"#b3b4ff",items:["Programas de taller y lógica de programación","Compilación y trabajo con archivos fuente","Práctica de resolución de problemas"],refs:["Proyecto-MC1A"]},
{icon:"PY",name:"Python",label:"Cómputo y lógica",color:"#d6baf5",items:["Uso de scripts dentro del proyecto ORGA","Apoyo a la práctica de informática y lógica computacional"],refs:["simulador-orga-0964"]},
{icon:"SQL",name:"SQL",label:"Bases de datos",color:"#c8a5fa",items:["Scripts SQL de backend académico","Modelado relacional y conexión de aplicación con datos","MySQL indicado en el perfil de GitHub"],refs:["PI_F-_Actividad4_Grupo7","aaronmatta"]},
{icon:"NET",name:"Redes",label:"Infraestructura y simulación",color:"#c0b3f9",items:["Diseño de topologías en Cisco Packet Tracer","Simulación de infraestructura de red","Entregables académicos en distintas fases"],refs:["PI_F-_ProyectoFinal_Grupo7"]}
];
function drawSkills(){
 const box=$("#skills");
 for(const s of skills){const c=el("article","skill-card"),top=el("div","skill-top"),icon=el("div","skill-icon",s.icon);icon.style.color=s.color;const t=el("div");t.append(el("h3","",s.name),el("span","skill-label",s.label));top.append(icon,t);c.append(top);const list=el("ul");s.items.forEach(i=>list.append(el("li","",i)));c.append(list);const evidence=el("div","skill-evidence");evidence.append(el("strong","","Evidencia: "));s.refs.forEach((name,i)=>{if(i>0)evidence.append(document.createTextNode(" · "));const repo=repos.find(r=>r.name===name);if(repo)evidence.append(anchor(repo.title,repo.url));});c.append(evidence);box.append(c)}
}
drawFilters();drawRepos();drawSkills();
const menu=$("#menu"),nav=$("#navigation");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
const links=[...nav.querySelectorAll('a[href^="#"]')];const sections=links.map(a=>document.querySelector(a.getAttribute("href"))).filter(Boolean);
function setActive(){let active=sections[0];let marker=window.scrollY+160;sections.forEach(s=>{if(s.offsetTop<=marker)active=s});links.forEach(a=>{a.classList.toggle("active",a.getAttribute("href")==="#"+active.id);if(a.classList.contains("active"))a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}
window.addEventListener("scroll",setActive,{passive:true});setActive();
