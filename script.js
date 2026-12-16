const starterProjects=[
{title:"Team Task Tracker & Automated Reporting System",description:"A desktop workflow tool for tracking team tasks and sending automated daily email reports.",tech:["C#",".NET Framework","Windows Forms","SQL Server","SMTP"],kind:"dashboard"},
{title:"High Availability AWS Infrastructure",description:"A resilient cloud architecture designed around load balancing, scalable compute and reliable storage.",tech:["AWS","EC2","VPC","ELB","Auto Scaling","S3"],kind:"cloud"},
{title:"Real-Time Bus Tracking System",description:"A connected transport application bringing live GPS updates from an ESP32 device to a web interface.",tech:["React","Node.js","MongoDB","Firebase","ESP32"],kind:"bus"}
];
const $=id=>document.getElementById(id);
const drawings={
dashboard:'<svg viewBox="0 0 220 130" fill="none"><rect x="34" y="18" width="152" height="92" rx="10" fill="#fff" stroke="#cbdaf6" stroke-width="2"/><rect x="47" y="31" width="53" height="9" rx="3" fill="#4285f4"/><rect x="47" y="49" width="125" height="6" rx="3" fill="#e7edf7"/><rect x="47" y="62" width="75" height="6" rx="3" fill="#e7edf7"/><rect x="47" y="79" width="29" height="17" rx="4" fill="#fbbc05"/><rect x="84" y="79" width="29" height="17" rx="4" fill="#34a853"/><rect x="121" y="79" width="29" height="17" rx="4" fill="#ea4335"/></svg>',
cloud:'<svg viewBox="0 0 220 130" fill="none"><path d="M68 85h83a21 21 0 0 0 1-42 35 35 0 0 0-67-4 24 24 0 0 0-17 46Z" fill="#fff" stroke="#f2c9bd" stroke-width="2"/><rect x="80" y="57" width="61" height="37" rx="6" fill="#fff" stroke="#ea4335" stroke-width="2"/><path d="M94 69h33m-33 9h22" stroke="#ea4335" stroke-width="3" stroke-linecap="round"/><circle cx="55" cy="40" r="6" fill="#fbbc05"/><circle cx="167" cy="88" r="6" fill="#4285f4"/></svg>',
bus:'<svg viewBox="0 0 220 130" fill="none"><path d="M53 32h102a10 10 0 0 1 10 10v51H43V42a10 10 0 0 1 10-10Z" fill="#fff" stroke="#b8d9c1" stroke-width="2"/><path d="M54 44h100v27H54z" fill="#e8f5eb"/><path d="M65 53h29v10H65zm39 0h38v10h-38z" fill="#34a853" opacity=".75"/><circle cx="66" cy="94" r="9" fill="#fff" stroke="#34a853" stroke-width="3"/><circle cx="143" cy="94" r="9" fill="#fff" stroke="#34a853" stroke-width="3"/><path d="M179 25c0 13-16 29-16 29s-16-16-16-29a16 16 0 1 1 32 0Z" fill="#34a853"/><circle cx="163" cy="25" r="5" fill="#fff"/></svg>'
};
function safeUrl(value){try{const url=new URL(value);return["http:","https:"].includes(url.protocol)?url.href:""}catch{return""}}
function renderProjects(){const grid=$("projectGrid");if(!grid)return;starterProjects.forEach((project,index)=>{const card=document.createElement("article");card.className="project-card reveal";const number=document.createElement("span");number.className="project-number";number.textContent="PROJECT / 0"+(index+1);const visual=document.createElement("div");visual.className="project-visual";visual.innerHTML=drawings[project.kind];const content=document.createElement("div");content.className="project-content";const title=document.createElement("h3");title.textContent=project.title;const description=document.createElement("p");description.textContent=project.description;const tech=document.createElement("div");tech.className="project-tech";project.tech.forEach(item=>{const tag=document.createElement("span");tag.textContent=item;tech.append(tag)});content.append(title,description,tech);const links=document.createElement("div");links.className="project-links";for(const[label,value]of[["Live demo ↗",project.demo],["GitHub ↗",project.github]]){const href=safeUrl(value);if(!href)continue;const link=document.createElement("a");link.href=href;link.target="_blank";link.rel="noopener noreferrer";link.textContent=label;links.append(link)}if(links.childElementCount)content.append(links);card.append(number,content,visual);grid.append(card)})}
const nav=$("mainNav"),menu=$("menuToggle");
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false")}));
const progress=$("scrollProgress");
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max?scrollY/max*100:0)+"%"}
addEventListener("scroll",updateProgress,{passive:true});updateProgress();$("year").textContent=new Date().getFullYear();renderProjects();
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll(".section-label,.story-quote,.story-copy,.story-facts,.section-intro,.project-card,.timeline-item,.education-item,.certification,.toolkit-grid article,.beyond-visual,.beyond-copy,.contact-panel").forEach((element,index)=>{element.classList.add("reveal");element.style.transitionDelay=(index%3)*60+"ms";observer.observe(element)})}else document.querySelectorAll(".reveal").forEach(element=>element.classList.add("visible"));


/* Intro loader: brief branded entry, then reveal the portfolio. */
(function(){
 const loader=document.getElementById("pageLoader");
 if(!loader)return;
 const finish=()=>{loader.classList.add("is-done");document.body.classList.add("page-ready");};
 if(document.readyState==="complete")setTimeout(finish,450);
 else window.addEventListener("load",()=>setTimeout(finish,450),{once:true});
 setTimeout(finish,2600);
})();

/* Cursor-following timeline marker for work and education. */
(function(){
 const tracks=document.querySelectorAll(".experience-timeline,.education-timeline");
 tracks.forEach(track=>{
  const marker=track.querySelector(".timeline-cursor");
  if(!marker)return;
  const move=e=>{
   const rect=track.getBoundingClientRect();
   const y=Math.max(12,Math.min(rect.height-12,e.clientY-rect.top));
   marker.style.transform="translateY("+y+"px)";
   marker.classList.add("is-following");
  };
  const reset=()=>marker.classList.remove("is-following");
  track.addEventListener("pointermove",move,{passive:true});
  track.addEventListener("pointerleave",reset);
  track.addEventListener("focusin",e=>{
   const item=e.target.closest(".timeline-item,.education-item");
   if(!item)return;
   const y=item.offsetTop+Math.min(item.offsetHeight/2,38);
   marker.style.transform="translateY("+y+"px)";
   marker.classList.add("is-following");
  });
  track.addEventListener("focusout",reset);
 });
})();

/* Scroll-triggered timeline and illustration choreography. */
(function(){
 const targets=document.querySelectorAll(".timeline-item,.education-item,.certificate-card,.work-visual-strip img,.collaboration-art img");
 if(!("IntersectionObserver"in window)){targets.forEach(el=>el.classList.add("motion-in"));return;}
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("motion-in");observer.unobserve(entry.target);}
  });
 },{threshold:.14});
 targets.forEach((el,i)=>{el.style.setProperty("--motion-delay",(i%4)*100+"ms");observer.observe(el);});
})();
