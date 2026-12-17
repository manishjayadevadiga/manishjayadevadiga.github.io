import React from "react";
import { AppWindow, ArchiveRestore, Calculator, Cloud, Cog, Cpu, Database, FileCog, FileText, Files, HardDrive, Network, PenTool, Scale, ScanLine, Server, Terminal, Waypoints, Webhook, Workflow } from "lucide-react";

// A string is a logo file in public/skills/. A component is used where no logo is available.
const groups = [
  ["Programming", [["C#", "csharp"], ["SQL", Database], ["JavaScript", "javascript"], ["Python", "python"]]],
  ["Web development", [["HTML", "html5"], ["CSS", "css3"], ["JavaScript", "javascript"], ["React", "react"], ["Node.js", "nodejs"], ["REST APIs", Webhook]]],
  ["Application development", [[".NET Framework", "dot-net"], ["ASP.NET", "dot-net"], ["Windows Forms", AppWindow], ["Console applications", Terminal], ["Windows Services", Cog]]],
  ["Databases", [["SQL Server", "microsoftsqlserver"], ["MongoDB", "mongodb"], ["Firebase", "firebase"]]],
  ["Cloud and IoT", [["AWS", "amazonwebservices"], ["EC2", Server], ["VPC", Network], ["S3", HardDrive], ["ELB", Waypoints], ["Auto Scaling", Scale], ["ESP32", Cpu]]],
  ["Developer tools", [["Visual Studio", "visualstudio"], ["VS Code", "vscode"], ["SSMS", "microsoftsqlserver"], ["Git", "git"], ["GitLab", "gitlab"]]],
  ["Enterprise tools", [["Quadient Inspire Designer", PenTool], ["Inspire Gateway", Cloud], ["iTextSharp", FileText], ["Syncfusion", FileCog]]],
  ["Automation and domain", [["Workflow automation", Workflow], ["Purging and backup automation", ArchiveRestore], ["Rate Management portals", Calculator], ["ILM", Files], ["DOP", FileCog], ["Scanning procedures", ScanLine]]],
  ["Data science", [["Pandas", "pandas"], ["NumPy", "numpy"], ["Scikit-learn", "scikitlearn"], ["Matplotlib", "matplotlib"]]],
];

export default function Skills() {
  return (
    <div className="skill-groups">{groups.map(([title, items]) => (
      <article key={title}>
        <h3>{title}</h3>
        <ul>{items.map(([name, I]) => (
          <li key={name}>
            <span className="skill-logo" aria-hidden="true">
              {typeof I === "string" ? <img src={`/skills/${I}.svg`} alt="" width="26" height="26" loading="lazy" /> : <I size={22} />}
            </span>
            {name}
          </li>))}</ul>
      </article>))}</div>
  );
}
