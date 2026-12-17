import React from "react";
import { ArrowUpRight, Award, Cpu, Medal, Users } from "lucide-react";
import { CreativeArt } from "./art.jsx";

const items = [
  ["leader", Users, "Leadership", "School and college pupil leader"],
  ["ieee", Cpu, "IEEE", "Student committee member"],
  ["award", Award, "Recognition", "Student of the Year"],
  ["sport", Medal, "Sport", "Sports champion"],
];

export default function Beyond({ contactUrl }) {
  return (
    <section className="section life" id="beyond"><div className="wrap">
      <div className="heading"><h2>Curiosity isn’t limited to code.</h2><p>Leadership, sport and art have shaped how I collaborate, solve problems and see the world. They’re part of the developer I am today.</p></div>
      <div className="life-grid">
        <article className="life-tile art">
          <div className="life-art"><CreativeArt /></div>
          <div><h3>Art and design</h3><p>Multiple inter-school and intra-school drawing and painting wins</p></div>
        </article>
        {items.map(([k, I, t, d], i) => (
          <article key={k} className={"life-tile " + k}>
            <span className="life-icon" style={{ animationDelay: i * 0.45 + "s" }}><I size={34} strokeWidth={1.8} /></span>
            <I className="life-ghost" size={170} strokeWidth={1} aria-hidden="true" />
            <div><h3>{t}</h3><p>{d}</p></div>
          </article>))}
      </div>
      <div className="life-cta">
        <div><h3>Have a project in mind?</h3><p>I’m always up for building something useful or creative.</p></div>
        <a className="btn btn-gold" href={contactUrl} target="_blank" rel="noreferrer">Let’s talk <ArrowUpRight size={18} /></a>
      </div>
    </div></section>
  );
}
