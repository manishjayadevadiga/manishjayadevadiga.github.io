const starterProjects=[
{id:"task",title:"Team Task Tracker & Automated Reporting System",description:"A team task tracking tool with automated daily email reports and streamlined workflows.",tech:["C#",".NET Framework","Windows Forms","SQL Server","SMTP"],kind:"dashboard"},
{id:"aws",title:"High Availability AWS Infrastructure",description:"A resilient cloud architecture using EC2, VPC, load balancing, Auto Scaling and S3.",tech:["AWS","EC2","VPC","ELB","Auto Scaling","S3"],kind:"cloud"},
{id:"bus",title:"Real-Time Bus Tracking System",description:"A full-stack application for live GPS bus tracking using ESP32 and Firebase updates.",tech:["React","Node.js","MongoDB","Firebase","ESP32"],kind:"bus"}
];
const $=id=>document.getElementById(id);
function art(kind){
 const drawings={
 dashboard:'<svg viewBox="0 0 170 82" aria-hidden="true"><rect x="24" y="12" width="122" height="58" rx="7" fill="#fff" stroke="#dfe5e8" stroke-width="2"/><path d="M24 27h122" stroke="#e7ebed" stroke-width="2"/><circle cx="34" cy="20" r="2.5" fill="#ea4335"/><circle cx="43" cy="20" r="2.5" fill="#fbbc05"/><rect x="36" y="37" width="35" height="24" rx="3" fill="#4285f4" opacity=".13"/><path d="M43 54l7-7 6 5 8-10" fill="none" stroke="#4285f4" stroke-width="2.5" stroke-linecap="round"/><path d="M82 39h30M82 47h44M82 55h25" stroke="#aeb8bd" stroke-width="3" stroke-linecap="round"/><path d="M70 70v6m30-6v6m-43 0h86" stroke="#aeb8bd" stroke-width="2" stroke-linecap="round"/></svg>',
 cloud:'<svg viewBox="0 0 170 82" aria-hidden="true"><path d="M51 58H39a15 15 0 010-30 24 24 0 0146-5 19 19 0 0110 35H51z" fill="#4285f4" opacity=".12" stroke="#4285f4" stroke-width="2"/><rect x="93" y="18" width="38" height="19" rx="4" fill="#fff" stroke="#34a853" stroke-width="2"/><rect x="93" y="45" width="38" height="19" rx="4" fill="#fff" stroke="#ea4335" stroke-width="2"/><path d="M112 37v8M85 27h8m-8 27h8" stroke="#aeb8bd" stroke-width="2"/><circle cx="101" cy="27" r="2" fill="#34a853"/><circle cx="101" cy="54" r="2" fill="#ea4335"/></svg>',
 bus:'<svg viewBox="0 0 170 82" aria-hidden="true"><path d="M26 48q0-23 24-23h60q20 0 20 23v12H26z" fill="#fbbc04" opacity=".18" stroke="#d9a400" stroke-width="2"/><path d="M37 32h35v17H37zM78 32h39v17H78z" fill="#4285f4" opacity=".18"/><circle cx="48" cy="61" r="7" fill="#fff" stroke="#59656c" stroke-width="3"/><circle cx="108" cy="61" r="7" fill="#fff" stroke="#59656c" stroke-width="3"/><path d="M138 18l-9 10 9 10m-9-10h20" fill="none" stroke="#34a853" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="31" cy="17" r="4" fill="#ea4335"/></svg>'
 };
 return drawings[kind]||drawings.dashboard;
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

