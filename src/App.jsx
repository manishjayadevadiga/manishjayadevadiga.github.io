import React, { useEffect, useState } from "react";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Code2, Cloud, Database, Layers, Menu, X, GraduationCap } from "lucide-react";
import { certificates } from "./certificates.js";
import { Guilloche, Developer, TasksArt, CloudArt, BusArt, CertArt, CreativeArt, MailIllustration, RoleArt } from "./art.jsx";

const projects = [
 {title:"Team Task Tracker & Automated Reporting System",desc:"A desktop workflow tool for tracking team tasks and sending automated daily email reports.",tech:["C#",".NET Framework","Windows Forms","SQL Server","SMTP"],type:"dashboard",number:"01"},
 {title:"High Availability AWS Infrastructure",desc:"A resilient cloud architecture designed around load balancing, scalable compute and reliable storage.",tech:["AWS","EC2","VPC","ELB","Auto Scaling","S3"],type:"cloud",number:"02"},
 {title:"Real-Time Bus Tracking System",desc:"A connected transport application bringing live GPS updates from an ESP32 device to a web interface.",tech:["React","Node.js","MongoDB","Firebase","ESP32"],type:"bus",number:"03"}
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

const art = { dashboard: TasksArt, cloud: CloudArt, bus: BusArt };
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
      <div className="lanyard" />
      <div className="id-card">
        <div className="id-slot" />
        <div className="id-photo"><Developer /></div>
        <h2>Manish Jaya Devadiga</h2>
        <p>Junior Software Developer</p>
        <div className="id-row">
          <span className="chip" aria-hidden="true"><i /><i /><i /></span>
          <span className="id-stack">C#, .NET, SQL Server, AWS</span>
        </div>
      </div>
    </div>
  );
}

function CertCard({ cert, onOpen }) {
  return (
    <article className="cert">
      {cert.image
        ? <button className="cert-img" onClick={() => onOpen(cert)} aria-label={"View certificate: " + cert.title}><img src={cert.image} alt={cert.title + " certificate"} loading="lazy" /></button>
        : <div className="cert-img"><CertArt kind={cert.art} /></div>}
      <div className="cert-body">
        <h3>{cert.title}</h3>
        <b>{cert.issuer}</b>
        <p>{cert.about}</p>
        <small className="cert-issued">Issued: {cert.issued}</small>
        {cert.credentialId && <small className="credential-id">Credential ID: <strong>{cert.credentialId}</strong></small>}
        {cert.link && <a href={cert.link} {...ext}>Verify certificate <ArrowUpRight size={15} /></a>}
      </div>
    </article>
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
    document.querySelectorAll(".heading, .about, .project, .role, .education article, .cert, .skills article, .beyond-grid, .contact").forEach(el => {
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
  const links = [["story", "About"], ["work", "Projects"], ["journey", "Experience"], ["education", "Education"], ["certificates", "Credentials"], ["toolkit", "Skills"]];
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
          <h1>Hi, I’m Manish. I build software that makes work simpler.</h1>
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
              <span>{e.company.includes("Exposys") ? "EXPOSYS DATA LABS" : "MPi · MANIPAL"}</span>
            </div>
            <div className="role-body">
              <time>{e.date.replace(" — ", " to ").toLowerCase().replace(/\\b(oct|aug|sep|now)\\b/g, m => m[0].toUpperCase() + m.slice(1))}</time>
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

      <section className="section tint" id="certificates"><div className="wrap">
        <Heading title="Certificates">Credentials earned through structured learning and hands-on cloud training.</Heading>
        <div className="certs">{certificates.map(c => <CertCard key={c.title} cert={c} onOpen={setOpen} />)}</div>
        <a className="linkedin-credentials" href={linkedin} {...ext}><Linkedin size={17} /> See credentials on LinkedIn <ArrowUpRight size={15} /></a>
      </div></section>

      <section className="section wrap" id="toolkit">
        <Heading title="Skills and tools">What I use at work and in my own projects.</Heading>
        <div className="skills">{skills.map(s => (
          <article key={s.title}>
            <span className={"skill-icon " + s.color}><s.icon size={22} /></span>
            <div><h3>{s.title}</h3><p>{s.text.replaceAll(" · ", ", ")}</p></div>
          </article>))}</div>
      </section>

      <section className="section beyond"><div className="wrap beyond-grid">
        <div className="beyond-art"><CreativeArt /></div>
        <div>
          <h2>Beyond the code</h2>
          <p>Long before my first developer role, I was learning to lead teams, work with people and express ideas creatively.</p>
          <dl>
            <div><dt>IEEE</dt><dd>Student Committee Member</dd></div>
            <div><dt>Leadership</dt><dd>School and college pupil leader</dd></div>
            <div><dt>Recognition</dt><dd>Student of the Year</dd></div>
            <div><dt>Sport</dt><dd>Sports Champion</dd></div>
            <div><dt>Art and design</dt><dd>Multiple inter- and intra-school drawing and painting wins</dd></div>
          </dl>
        </div>
      </div></section>

 useEffect, useState } from "react";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Code2, Cloud, Database, Layers, Menu, X, GraduationCap } from "lucide-react";
import { certificates } from "./certificates.js";
import { Guilloche, Developer, TasksArt, CloudArt, BusArt, CertArt, CreativeArt, MailIllustration, RoleArt } from "./art.jsx";

const projects = [
 {title:"Team Task Tracker & Automated Reporting System",desc:"A desktop workflow tool for tracking team tasks and sending automated daily email reports.",tech:["C#",".NET Framework","Windows Forms","SQL Server","SMTP"],type:"dashboard",number:"01"},
 {title:"High Availability AWS Infrastructure",desc:"A resilient cloud architecture designed around load balancing, scalable compute and reliable storage.",tech:["AWS","EC2","VPC","ELB","Auto Scaling","S3"],type:"cloud",number:"02"},
 {title:"Real-Time Bus Tracking System",desc:"A connected transport application bringing live GPS updates from an ESP32 device to a web interface.",tech:["React","Node.js","MongoDB","Firebase","ESP32"],type:"bus",number:"03"}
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

const art = { dashboard: TasksArt, cloud: CloudArt, bus: BusArt };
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
      <div className="lanyard" />
      <div className="id-card">
        <div className="id-slot" />
        <div className="id-photo"><Developer /></div>
        <h2>Manish Jaya Devadiga</h2>
        <p>Junior Software Developer</p>
        <div className="id-row">
          <span className="chip" aria-hidden="true"><i /><i /><i /></span>
          <span className="id-stack">C#, .NET, SQL Server, AWS</span>
        </div>
      </div>
    </div>
  );
}

function CertCard({ cert, onOpen }) {
  return (
    <article className="cert">
      {cert.image
        ? <button className="cert-img" onClick={() => onOpen(cert)} aria-label={"View certificate: " + cert.title}><img src={cert.image} alt={cert.title + " certificate"} loading="lazy" /></button>
        : <div className="cert-img"><CertArt kind={cert.art} /></div>}
      <div className="cert-body">
        <h3>{cert.title}</h3>
        <b>{cert.issuer}</b>
        <p>{cert.about}</p>
        {cert.link && <a href={cert.link} {...ext}>Verify certificate <ArrowUpRight size={15} /></a>}
      </div>
    </article>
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
    document.querySelectorAll(".heading, .about, .project, .role, .education article, .cert, .skills article, .beyond-grid, .contact").forEach(el => {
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
  const links = [["story", "About"], ["work", "Projects"], ["journey", "Experience"], ["education", "Education"], ["certificates", "Credentials"], ["toolkit", "Skills"]];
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
          <h1>Hi, I’m Manish. I build software that makes work simpler.</h1>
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
              <span>{e.company.includes("Exposys") ? "EXPOSYS DATA LABS" : "MPi · MANIPAL"}</span>
            </div>
            <div className="role-body">
              <time>{e.date.replace(" — ", " to ").toLowerCase().replace(/\\b(oct|aug|sep|now)\\b/g, m => m[0].toUpperCase() + m.slice(1))}</time>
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

      <section className="section tint" id="certificates"><div className="wrap">
        <Heading title="Certificates">Credentials earned through structured learning and hands-on cloud training.</Heading>
        <div className="certs">{certificates.map(c => <CertCard key={c.title} cert={c} onOpen={setOpen} />)}</div>
      </div></section>

      <section className="section wrap" id="toolkit">
        <Heading title="Skills and tools">What I use at work and in my own projects.</Heading>
        <div className="skills">{skills.map(s => (
          <article key={s.title}>
            <span className={"skill-icon " + s.color}><s.icon size={22} /></span>
            <div><h3>{s.title}</h3><p>{s.text.replaceAll(" · ", ", ")}</p></div>
          </article>))}</div>
      </section>

      <section className="section beyond"><div className="wrap beyond-grid">
        <div className="beyond-art"><CreativeArt /></div>
        <div>
          <h2>Beyond the code</h2>
          <p>Long before my first developer role, I was learning to lead teams, work with people and express ideas creatively.</p>
          <dl>
            <div><dt>IEEE</dt><dd>Student Committee Member</dd></div>
            <div><dt>Leadership</dt><dd>School and college pupil leader</dd></div>
            <div><dt>Recognition</dt><dd>Student of the Year</dd></div>
            <div><dt>Sport</dt><dd>Sports Champion</dd></div>
            <div><dt>Art and design</dt><dd>Multiple inter- and intra-school drawing and painting wins</dd></div>
          </dl>
        </div>
      </div></section>

      <section className="section wrap" id="contact"><div className="contact">
        <div>
          <h2>Have an idea? Let’s talk.</h2>
          <p>I’m happy to connect about software, interesting opportunities or ideas worth building. I’m based in Udupi, Karnataka.</p>
          <div className="actions">
            <a className="btn btn-gold" href={emailUrl} {...ext}><Mail size={17} /> Write me an email</a>
            <a className="btn btn-line" {...resume}><Download size={17} /> Download resume</a>
          </div>
          <div className="contact-logos">
            <a href={"mailto:" + email} aria-label="Email" title="Email"><Mail /></a>
            <a href={linkedin} {...ext} aria-label="LinkedIn" title="LinkedIn"><Linkedin /></a>
            <a href={github} {...ext} aria-label="GitHub" title="GitHub"><Github /></a>
          </div>
        </div>
        <div className="contact-art"><MailIllustration /></div>
      </div></section>
    </main>
    <footer className="footer wrap"><span>Designed with curiosity. Built with care.</span><span>© {new Date().getFullYear()} Manish Jaya Devadiga</span></footer>
    {open && <div className="modal" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
      <button aria-label="Close" autoFocus><X /></button>
      <img src={open.image} alt={open.title + " certificate"} onClick={e => e.stopPropagation()} />
    </div>}
  </>;
}
