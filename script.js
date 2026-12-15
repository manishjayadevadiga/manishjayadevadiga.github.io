const starterProjects=[
{id:"task",title:"Team Task Tracker & Automated Reporting System",description:"A team task tracking tool with automated daily email reports and streamlined workflows.",tech:["C#",".NET Framework","Windows Forms","SQL Server","SMTP"],kind:"dashboard"},
{id:"aws",title:"High Availability AWS Infrastructure",description:"A resilient cloud architecture using EC2, VPC, load balancing, Auto Scaling and S3.",tech:["AWS","EC2","VPC","ELB","Auto Scaling","S3"],kind:"cloud"},
{id:"bus",title:"Real-Time Bus Tracking System",description:"A full-stack application for live GPS bus tracking using ESP32 and Firebase updates.",tech:["React","Node.js","MongoDB","Firebase","ESP32"],kind:"bus"}
];
const $=id=>document.getElementById(id);
function art(kind){
 const images={
  dashboard:{src:"https://mint.gg/free-3d-models/png/programmer-character.png?v=2026-12-09",alt:"3D programmer character holding a laptop"},
  cloud:{src:"https://mint.gg/free-3d-models/png/office-worker-sitting-at-desk.png?v=2026-12-09",alt:"3D professional working at a desk"},
  bus:{src:"https://mint.gg/free-3d-models/png/student-with-backpack.png?v=2026-12-09",alt:"3D student character with a backpack"}
 };
 const item=images[kind]||images.dashboard;
 return '<img src="'+item.src+'" alt="'+item.alt+'" loading="lazy">';
}
function safeUrl(value){
 try{const url=new URL(value);return ["http:","https:"].includes(url.protocol)?url.href:""}catch{return ""}
}
function renderProjects(){
 const grid=$("projectGrid");if(!grid)return;
 grid.replaceChildren();
 starterProjects.forEach(project=>{
  const card=document.createElement("article");card.className="project-card col-12 col-md-6 col-lg-4";
  const visual=document.createElement("div");visual.className="project-visual";visual.innerHTML=art(project.kind);
  const content=document.createElement("div");content.className="project-content";
  const title=document.createElement("h3");title.textContent=project.title;
  const description=document.createElement("p");description.textContent=project.description;
  const tech=document.createElement("div");tech.className="project-tech";
  project.tech.forEach(item=>{const tag=document.createElement("span");tag.textContent=item;tech.append(tag)});
  content.append(title,description,tech);
  const links=document.createElement("div");links.className="project-links";
  for(const [label,value] of [["Live demo ↗",project.demo],["GitHub ↗",project.github]]){
   const url=safeUrl(value);if(!url)continue;
   const link=document.createElement("a");link.href=url;link.target="_blank";link.rel="noopener noreferrer";link.textContent=label;links.append(link);
  }
  if(links.childElementCount)content.append(links);
  card.append(visual,content);grid.append(card);
 });
}
$("year").textContent=new Date().getFullYear();
const nav=$("mainNav"),menu=$("menuToggle");
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>nav.classList.remove("open")));
// Scroll reveals with a gentle stagger for grouped content.
if("IntersectionObserver" in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.08});
 document.querySelectorAll(".reveal").forEach((el,index)=>{el.style.transitionDelay=(index%3)*75+"ms";observer.observe(el)});
}else{document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"))}
const progress=$("scrollProgress"),fill=$("storyLineFill");
function updateScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;
 if(progress)progress.style.width=(max?scrollY/max*100:0)+"%";
 const track=document.querySelector(".story-track");
 if(track&&fill){const rect=track.getBoundingClientRect();fill.style.height=Math.max(0,Math.min(100,(innerHeight*.55-rect.top)/track.offsetHeight*100))+"%"}
}
addEventListener("scroll",updateScroll,{passive:true});updateScroll();
renderProjects();

// Pointer-responsive project cards: subtle tilt and a moving light, disabled on touch/reduced motion.
const motionOK=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(motionOK && window.matchMedia("(hover: hover) and (pointer: fine)").matches){
 document.querySelectorAll(".project-card").forEach(card=>{
  card.addEventListener("pointermove",event=>{
   const rect=card.getBoundingClientRect();
   const x=(event.clientX-rect.left)/rect.width;
   const y=(event.clientY-rect.top)/rect.height;
   card.style.setProperty("--mx",(x*100)+"%");
   card.style.setProperty("--my",(y*100)+"%");
   card.style.transform="perspective(900px) rotateX("+((.5-y)*3)+"deg) rotateY("+((x-.5)*4)+"deg) translateY(-4px)";
  });
  card.addEventListener("pointerleave",()=>{card.style.transform="";card.style.setProperty("--mx","50%");card.style.setProperty("--my","50%")});
 });
}

// Highlight the navigation item for the section currently in view.
if("IntersectionObserver" in window){
 const sectionObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    document.querySelectorAll(".navbar-nav .nav-link").forEach(link=>{
     link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id);
    });
   }
  });
 },{rootMargin:"-35% 0px -55% 0px"});
 document.querySelectorAll("main section[id]").forEach(section=>sectionObserver.observe(section));
}

// The profile panel responds gently to pointer movement on desktop.
const profilePanel=document.querySelector(".profile-panel");
if(profilePanel&&motionOK&&window.matchMedia("(hover: hover) and (pointer: fine)").matches){
 profilePanel.addEventListener("pointermove",event=>{
  const rect=profilePanel.getBoundingClientRect();
  const x=(event.clientX-rect.left)/rect.width-.5;
  const y=(event.clientY-rect.top)/rect.height-.5;
  profilePanel.style.transform="perspective(1000px) rotateX("+(-y*2)+"deg) rotateY("+(x*2)+"deg)";
 });
 profilePanel.addEventListener("pointerleave",()=>profilePanel.style.transform="");
}

