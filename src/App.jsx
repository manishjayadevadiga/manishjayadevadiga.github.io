import React, { useEffect, useState } from "react";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Code2, Cloud, Database, Layers, Menu, X, GraduationCap } from "lucide-react";
import GitActivity from "./GitActivity.jsx";
import Creative from "./Creative.jsx";
import Skills from "./Skills.jsx";
import Beyond from "./Beyond.jsx";
import { certificates } from "./certificates.js";
import { Guilloche, TasksArt, CloudArt, BusArt, MailIllustration, RoleArt } from "./art.jsx";

const projects = [
 {title:"Team Task Tracker & Automated Reporting System",desc:"A desktop workflow tool for tracking team tasks and sending automated daily email reports.",tech:["C#",".NET Framework","Windows Forms","SQL Server","SMTP"],type:"dashboard",number:"01"},
 {title:"High Availability AWS Infrastructure",desc:"A resilient cloud architecture designed around load balancing, scalable compute and reliable storage.",tech:["AWS","EC2","VPC","ELB","Auto Scaling","S3"],type:"cloud",number:"02"},
 {title:"Real-Time Bus Tracking System",desc:"A connected transport application bringing live GPS updates from an ESP32 device to a web interface.",tech:["React","Node.js","MongoDB","Firebase","ESP32"],type:"bus",number:"03"},
 {title:"ScanIQ — Smart Barcode Scanner",desc:"A browser-based barcode and QR scanner with camera and image upload, decoded content detection and food product lookup.",tech:["JavaScript","HTML5 QR Code","Open Food Facts API","Responsive UI"],type:"barcode",number:"04",live:"/barcode-scanner/",github:"https://github.com/manishjayadevadiga/manishjayadevadiga.github.io/tree/main/public/barcode-scanner"}
];
const experience = [
 {date:"OCT 2025 — NOW",role:"Junior Software Developer",company:"Manipal Payment and Identity Solutions",place:"Manipal, Karnataka",current:true,points:["Developing enterprise applications, workflow automation, Windows Services, utilities and portals using C#/.NET.","Working with SQL Server, REST APIs and document-production technologies including Quadient Inspire.","Technical Lead for three trainee engineers, supporting task planning, code reviews and technical guidance."],tags:["C# / .NET","SQL Server","REST APIs","Quadient"]},
 {date:"AUG 2024 — OCT 2025",role:"Software Trainee",company:"Manipal Payment and Identity Solutions",place:"Manipal, Karnataka",points:["Developed Windows Forms and Console application modules using C#/.NET and SQL Server.","Worked on debugging, defect resolution, database queries and enterprise application workflows."],tags:["C#",".NET Framework","Windows Forms","SQL Server"]},
 {date:"AUG 2022 — SEP 2022",role:"Data Science Intern",company:"Exposys Data Labs",place:"Bangalore",points:["Worked with data preprocessing, feature engineering and regression modelling.","Built a company-profit prediction model using Python data science libraries."],tags:["Python","Pandas","NumPy","Scikit-learn"]}
];
const education = [
 {date:"2019 — 2023",level:"UNDERGRADUATE",name:"B.E. Computer Science",school:"Shri Madhwa Vadiraja Institute of Technology and Management, Udupi",score:"7.90",unit:"CGPA"},
 {date:"2017 — 2019",level:"PRE-UNIVERSITY",name:"12th — PCMC",school:"S.V.H. Pre-University College, Udupi",score:"88.68",unit:"%"},
 {date:"2016 — 2017",level:"HIGH SCHOOL",name:"10th — SSLC",school:"S.V.H. English Medium High School, Udupi",score:"88.16",unit:"%"}
];
const skills = [
 {icon:Code2,color:"blue",label:"01 / LANGUAGE",title:"Programming",text:"C# · SQL · JavaScript · Python"},
 {icon:Layers,color:"red",label:"02 / BUILD",title:"Application development",text:".NET Framework · ASP.NET · Windows Forms · REST APIs"},
 {icon:Database,color:"yellow",label:"03 / DATA",title:"Databases",text:"SQL Server · MongoDB · Firebase"},
 {icon:Cloud,color:"green",label:"04 / CLOUD",title:"Infrastructure",text:"AWS EC2 · VPC · ELB · Auto Scaling · S3"},
 {icon:Code2,color:"blue",label:"05 / WORKFLOW",title:"Developer tools",text:"Visual Studio · VS Code · SSMS · Git · GitLab"},
 {icon:Layers,color:"red",label:"06 / SPECIALISED",title:"Document technology",text:"Quadient Inspire · iTextSharp · Syncfusion"}
];

const BarcodeArt = () => <svg viewBox="0 0 620 330" role="img" aria-label="Barcode scanner illustration"><rect width="620" height="330" rx="18" fill="#102B22"/><circle cx="500" cy="70" r="120" fill="#214A38"/><rect x="112" y="45" width="396" height="240" rx="22" fill="#F7F8F2"/><rect x="138" y="72" width="344" height="42" rx="10" fill="#E5EBDD"/><circle cx="159" cy="93" r="5" fill="#A9C76C"/><rect x="174" y="88" width="126" height="10" rx="5" fill="#AAB7A5"/><rect x="142" y="137" width="336" height="112" rx="12" fill="#EAF0E5"/><g fill="#173B2C"><rect x="174" y="155" width="5" height="68"/><rect x="184" y="155" width="3" height="68"/><rect x="193" y="155" width="8" height="68"/><rect x="207" y="155" width="4" height="68"/><rect x="217" y="155" width="3" height="68"/><rect x="226" y="155" width="9" height="68"/><rect x="241" y="155" width="4" height="68"/><rect x="251" y="155" width="7" height="68"/><rect x="265" y="155" width="3" height="68"/><rect x="274" y="155" width="8" height="68"/><rect x="288" y="155" width="4" height="68"/><rect x="299" y="155" width="3" height="68"/><rect x="308" y="155" width="8" height="68"/><rect x="322" y="155" width="4" height="68"/><rect x="332" y="155" width="7" height="68"/><rect x="345" y="155" width="3" height="68"/><rect x="354" y="155" width="9" height="68"/><rect x="369" y="155" width="4" height="68"/><rect x="379" y="155" width="7" height="68"/><rect x="392" y="155" width="3" height="68"/><rect x="401" y="155" width="8" height="68"/><rect x="415" y="155" width="4" height="68"/></g><path d="M153 188h310" stroke="#B6E56D" stroke-width="3" stroke-dasharray="7 7"/><circle cx="457" cy="245" r="31" fill="#B6E56D"/><path d="m444 245 9 9 18-20" fill="none" stroke="#173B2C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>;\nconst art = { dashboard: TasksArt, cloud: CloudArt, bus: BusArt, barcode: BarcodeArt };
const email = "manishjayadevadiga@gmail.com";
const emailUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=manishjayadevadiga%40gmail.com";
const linkedin = "https://www.linkedin.com/in/manishjayadevadiga";
const github = "https://github.com/manishjayadevadiga";
const resume = { href: "/Manish_Jaya_Devadiga_Resume.pdf", download: "Manish_Jaya_Devadiga_Resume.pdf" };
const roleArt = ["lead", "learn", "data"];

function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-mark"><Guilloche className="loader-rosette" /><b>MJD</b></div>
      <p>Manish Jaya Devadiga</p>
      <div className="loader-bar"><i /></div>
    </div>
  );
}

const ext = { target: "_blank", rel: "noreferrer" };

function IdCard() {
  const move = e => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 12).toFixed(2) + "deg");
    e.currentTarget.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 16).toFixed(2) + "deg");
  };
  const leave = e => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };
  return (
    <div className="id-stage" onPointerMove={move} onPointerLeave={leave}>
      <Guilloche className="rosette" />
      <div className="id-swing">
      <div className="lanyard" />
      <div className="id-card">
        <div className="id-slot" />
        <div className="id-photo"><img src="/manish.webp" alt="Manish Jaya Devadiga" width="800" height="641" /></div>
        <h2>Manish Jaya Devadiga</h2>
        <p>Junior Software Developer</p>
        <div className="id-row">
          <span className="chip" aria-hidden="true"><i /><i /><i /></span>
          <span className="id-stack">C#, .NET, SQL Server, AWS</span>
        </div>
      </div>
      </div>
    </div>
  );
}

const issuerBadges = {
  "EduBridge Learning": { label:"EB", accent:"#B98000", background:"#FFF4CF" },
  "Amazon Web Services (AWS)": { label:"aws", accent:"#D97706", background:"#FFF0D5" },
  "HCL GUVI": { label:"GUVI", accent:"#16834A", background:"#E4F4E9" },
  "Great Learning Academy": { label:"GL", accent:"#2767C7", background:"#E8F0FE" },
  "ASEAN Online Education (AOE)": { label:"AOE", accent:"#B64A45", background:"#FCE9E7" },
  "Coursera — University of California, Irvine": { label:"Co", accent:"#1769AA", background:"#E4F2FB" },
  "Coursera — University of Michigan": { label:"Co", accent:"#1769AA", background:"#E4F2FB" },
  "BitDegree": { label:"BD", accent:"#7054B7", background:"#F0EBFC" },
  "Google": { label:"G", accent:"#4285F4", background:"#EAF1FE" },
  "be10X": { label:"AI", accent:"#7054B7", background:"#F0EBFC" },
  "JS Academy - India": { label:"JS", accent:"#B98000", background:"#FFF4CF" },
  "Learnmall": { label:"LM", accent:"#16834A", background:"#E4F4E9" },
  "Shri Madhwa Vadiraja Institute of Technology & Management": { label:"SMV", accent:"#2767C7", background:"#E8F0FE" },
  "Indian Society for Technical Education": { label:"ISTE", accent:"#1769AA", background:"#E4F2FB" },
  "Apna College": { label:"APNA", accent:"#B64A45", background:"#FCE9E7" },
  "LearnTube.ai": { label:"LT", accent:"#7054B7", background:"#F0EBFC" },
  "upGrad": { label:"up", accent:"#B64A45", background:"#FCE9E7" },
  "Capgemini / TNS India Foundation": { label:"CAP", accent:"#1769AA", background:"#E4F2FB" },
  "MicroDegree": { label:"MD", accent:"#16834A", background:"#E4F4E9" },
  "Udemy": { label:"U", accent:"#A435F0", background:"#F4E8FF" },
  "GrowthSchool": { label:"GS", accent:"#B98000", background:"#FFF4CF" },
  "TNS India Foundation": { label:"TNS", accent:"#2767C7", background:"#E8F0FE" }
};
const issuerBadgeFor = issuer => issuerBadges[issuer] || { label:"CERT", accent:"#5B6472", background:"#EEF1F5" };

function CertCard({ cert, onOpen, index }) {
  const brand = issuerBadgeFor(cert.issuer);
  return (
    <button type="button" className={"hall-exhibit " + cert.category} onClick={() => onOpen(cert)} aria-label={"Open " + cert.title}>
      <span className="hall-wire" />
      <span className="hall-lamp" />
      <span className="hall-frame">
        {cert.image ? <img className="hall-original-art" src={cert.image} alt={cert.title + " certificate"} loading="lazy" /> : (
          <span className="hall-paper" style={{ "--brand-accent":brand.accent, "--brand-background":brand.background }}>
            <span className="hall-paper-top"><b>{brand.label}</b><i /></span>
            <strong>{cert.title}</strong><small>{cert.issuer}</small>
            <span className="hall-recipient">MANISH JAYA DEVADIGA</span><span className="hall-seal">✦</span>
          </span>
        )}
      </span>
      <span className="hall-nameplate">
        <strong>{cert.title}</strong>
        <small>{cert.issuer}{cert.issued ? " · " + cert.issued : ""}</small>
      </span>
      <span className="hall-hint">VIEW CREDENTIAL <ArrowUpRight size={12} /></span>
    </button>
  );
}

function Heading({ title, children }) {
  return <div className="heading"><h2>{title}</h2><p>{children}</p></div>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2100);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (loading || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    document.querySelectorAll(".heading, .about, .project, .role, .education article, .cert-wall, .skill-groups article, .life-tile, .life-cta, .contact").forEach(el => {
      el.classList.add("reveal"); io.observe(el);
    });
    return () => io.disconnect();
  }, [loading]);
  useEffect(() => {
    if (!open) return;
    const k = e => e.key === "Escape" && setOpen(null);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);
  const links = [["story", "About"], ["work", "Projects"], ["journey", "Experience"], ["education", "Education"], ["certificates", "Credentials"], ["toolkit", "Skills"], ["videos", "Videos"]];
  if (loading) return <Loader />;
  return <>
    <header className="header"><nav className="wrap nav">
      <a className="brand" href="#home">Manish J. Devadiga</a>
      <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu}>{menu ? <X /> : <Menu />}</button>
      <div className={"nav-links" + (menu ? " open" : "")}>
        {links.map(([id, t]) => <a key={id} href={"#" + id} onClick={() => setMenu(false)}>{t}</a>)}
        <a className="btn btn-blue" href={emailUrl} {...ext} onClick={() => setMenu(false)}>Contact me</a>
      </div>
    </nav></header>
    <main id="home">
      <section className="hero"><div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title" aria-label="Hi, I’m Manish. I build software that makes work simpler.">
            <span className="hero-title-intro"><span className="hero-word hero-word-hi">Hi,</span> <span className="hero-word hero-word-im">I’m</span> <span className="hero-word hero-word-name">Manish<span className="hero-title-period">.</span></span></span>
            <span className="hero-title-rest"><span>I build software</span> <span>that makes work simpler.</span></span>
          </h1>
          <p>Software developer at Manipal Payment and Identity Solutions. I work with C#, .NET and SQL Server to automate workflows and ship dependable applications.</p>
          <div className="actions">
            <a className="btn btn-gold" {...resume}><Download size={18} /> Download resume</a>
            <a className="btn btn-line" href="#work">See my projects</a>
            <a className="btn btn-line" href={emailUrl} {...ext}><Mail size={17} /> Email me</a>
          </div>
          <div className="socials">
            <a href={linkedin} {...ext} aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href={github} {...ext} aria-label="GitHub"><Github size={20} /></a>
          </div>
        </div>
        <IdCard />
      </div></section>

      <section className="section wrap" id="story">
        <div className="about">
          <div><h2>Stay curious. Keep building.</h2></div>
          <div>
            <p className="lead">I’m a software developer who enjoys making complex work feel simple and useful.</p>
            <p>My experience is rooted in the .NET ecosystem, enterprise applications and database-driven workflows. I work across the development cycle: understanding requirements, shaping solutions, writing code, debugging and delivering reliable features.</p>
            <p>I’m especially interested in thoughtful engineering: software that solves a real problem, is easy to maintain and makes the people using it a little more productive.</p>
          </div>
        </div>
      </section>

      <section className="section tint" id="work"><div className="wrap">
        <Heading title="Things I’ve built">Projects across automation, cloud infrastructure and connected applications.</Heading>
        <div className="projects">{projects.map(p => { const A = art[p.type]; return (
          <article className="project" key={p.title}>
            <div className="project-art"><A /></div>
            <div className="project-body">
              <h3>{p.title}</h3><p>{p.desc}</p>
              <div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
              {(p.live || p.github) && <div className="project-links">
                {p.live && <a className="project-link project-live" href={p.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}
                {p.github && <a className="project-link" href={p.github} target="_blank" rel="noreferrer"><Github size={15} /> Source code <ArrowUpRight size={15} /></a>}
              </div>}
            </div>
          </article>); })}</div>
      </div></section>

      <section className="section wrap" id="journey">
        <Heading title="Experience">The teams and environments where I’ve learned, contributed and grown.</Heading>
        <div className="roles">{experience.map((e, i) => (
          <article key={e.role} className={"role" + (e.current ? " current" : "")}>
            <div className={"role-art company-art " + (e.company.includes("Exposys") ? "exposys-art" : "mpi-art")}>
              {e.company.includes("Exposys")
                ? <img src="https://www.exposysdata.com/Pranshu%20Gupta%20LOGO%20Exposys%20data%20labs%20Blue.png" alt="Exposys Data Labs logo" loading="lazy" />
                : <img src={i === 0 ? "https://mpimanipal.com/_next/static/media/factory.9836e915.jpg" : "https://mpimanipal.com/_next/static/media/card-printing.73dfdb9a.jpg"} alt="Manipal Payment and Identity Solutions manufacturing facility" loading="lazy" />}
              {e.company.includes("Exposys") ? <span>EXPOSYS DATA LABS</span> : <div className="mpi-brand-lockup" aria-label="Manipal Payment and Identity Solutions"><strong>MPi</strong><span><b>Manipal</b><small>Payment and Identity Solutions</small></span></div>}
            </div>
            <div className="role-body">
              <time>{e.date.replace(" — ", " to ").toLowerCase().replace(/\b(oct|aug|sep|now)\b/g, m => m[0].toUpperCase() + m.slice(1))}</time>
              <h3>{e.role}</h3><h4>{e.company}, {e.place}</h4>
              <ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul>
              <div className="tags">{e.tags.map(t => <span key={t}>{t}</span>)}</div>
            </div>
          </article>))}</div>
      </section>

      <section className="section tint" id="education"><div className="wrap">
        <Heading title="Education">The academic foundations behind my work in software and technology.</Heading>
        <div className="education">{education.map(e => (
          <article key={e.name}>
            <GraduationCap size={26} />
            <div><h3>{e.name}</h3><p>{e.school}</p><small>{e.date.replace(" — ", " to ")}</small></div>
            <strong>{e.score}<small>{e.unit}</small></strong>
          </article>))}</div>
      </div></section>

      <section className="section credentials" id="certificates"><div className="wrap">
        <Heading title="Certificates & learning">A record of the skills I’ve developed through technical learning, professional courses and independent study.</Heading>
        <div className="credential-group">
          <div className="credential-group-heading">
            <div>
              <span className="credential-section-kicker"><i /> 01 / TECHNICAL</span>
              <h3>Technical Certificates</h3>
              <p>Software development, programming, cloud, networking and connected systems.</p>
            </div>
            <span className="credential-count">{certificates.filter(c => c.category === "technical").length} credentials</span>
          </div>
          <div className="credentials-grid hall-grid">{certificates.filter(c => c.category === "technical").map(c => <CertCard key={c.title} cert={c} index={certificates.indexOf(c)} onOpen={setOpen} />)}</div>
        </div>
        <div className="credential-group">
          <div className="credential-group-heading">
            <div>
              <span className="credential-section-kicker nontech"><i /> 02 / NON-TECHNICAL</span>
              <h3>Non-Technical Certificates</h3>
              <p>Marketing, visual communication and creative skills that complement my engineering work.</p>
            </div>
            <span className="credential-count">{certificates.filter(c => c.category === "nonTechnical").length} credentials</span>
          </div>
          <div className="credentials-grid hall-grid">{certificates.filter(c => c.category === "nonTechnical").map(c => <CertCard key={c.title} cert={c} index={certificates.indexOf(c)} onOpen={setOpen} />)}</div>
        </div>
        <a className="linkedin-credentials" href={linkedin} {...ext}><Linkedin size={17} /> See all credentials on LinkedIn <ArrowUpRight size={15} /></a>
      </div></section>

      <section className="section wrap" id="toolkit">
        <Heading title="Skills and tools">What I use at work and in my own projects.</Heading>
        <Skills />
      </section>

      <GitActivity />

      <Creative />

      <Beyond contactUrl={emailUrl} />

    </main>
    <footer className="footer wrap"><span>Designed with curiosity. Built with care.</span><span>© {new Date().getFullYear()} Manish Jaya Devadiga</span></footer>
    {open && <div className="modal" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
      <button aria-label="Close" autoFocus><X /></button>
      <div className="modal-cert credential-modal" onClick={e => e.stopPropagation()}>
        <div className="credential-modal-head">
          <span className="credential-modal-mark" style={{ "--brand-accent":issuerBadgeFor(open.issuer).accent, "--brand-background":issuerBadgeFor(open.issuer).background }}>
            <b>{issuerBadgeFor(open.issuer).label}</b>
          </span>
          <div><small>Credential details</small><h3>{open.title}</h3></div>
        </div>
        <div className="credential-modal-facts">
          <div><small>ISSUED BY</small><b>{open.issuer}</b></div>
          {open.issued && <div><small>ISSUED</small><b>{open.issued}</b></div>}
          {open.credentialId && <div className="credential-modal-id"><small>CREDENTIAL ID</small><b>{open.credentialId}</b></div>}
        </div>
        {open.image && <img className="credential-original-full" src={open.image} alt={open.title + " original certificate"} />}
        <p>{open.about}</p>
        {open.link && <a className="btn btn-gold" href={open.link} {...ext}>Verify certificate <ArrowUpRight size={16} /></a>}
      </div>
    </div>}
  </>;
}
