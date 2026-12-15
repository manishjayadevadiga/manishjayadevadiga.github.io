const starterProjects=[
{id:"task",title:"Team Task Tracker & Automated Reporting System",description:"A team task tracking tool with automated daily email reports and streamlined workflows.",tech:["C#",".NET Framework","Windows Forms","SQL Server","SMTP"],kind:"dashboard"},
{id:"aws",title:"High Availability AWS Infrastructure",description:"A resilient cloud architecture using EC2, VPC, load balancing, Auto Scaling and S3.",tech:["AWS","EC2","VPC","ELB","Auto Scaling","S3"],kind:"cloud"},
{id:"bus",title:"Real-Time Bus Tracking System",description:"A full-stack application for live GPS bus tracking using ESP32 and Firebase updates.",tech:["React","Node.js","MongoDB","Firebase","ESP32"],kind:"bus"}
];
const $=id=>document.getElementById(id);
function art(kind){
 const cards={
 dashboard:["01","TASK AUTOMATION"],
 cloud:["02","CLOUD INFRASTRUCTURE"],
 bus:["03","REAL-TIME SYSTEM"]
 };
 const [number,label]=cards[kind]||["","PROJECT"];
 return '<span class="project-visual-index">'+number+'</span><span class="project-visual-type">'+label+'</span>';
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
if("IntersectionObserver" in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.08});
 document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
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
