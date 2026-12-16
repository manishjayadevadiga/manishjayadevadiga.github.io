import React, { useEffect, useRef, useState } from "react";
import { Github } from "lucide-react";

const USER = "manishjayadevadiga";
const API = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;
const fmt = (d, o) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

export default function GitActivity() {
  const [days, setDays] = useState(null);
  const [failed, setFailed] = useState(false);
  const [hover, setHover] = useState(null);
  const [seen, setSeen] = useState(false);
  const card = useRef(null), scroller = useRef(null);

  useEffect(() => {
    const c = new AbortController();
    fetch(API, { signal: c.signal })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(j => {
        if (!Array.isArray(j.contributions) || !j.contributions.length) throw new Error("empty");
        setDays([...j.contributions].sort((a, b) => a.date.localeCompare(b.date)));
      })
      .catch(e => { if (e.name !== "AbortError") setFailed(true); });
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(card.current);
    return () => { c.abort(); io.disconnect(); };
  }, []);
  useEffect(() => { if (days && scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth; }, [days]);

  let body = <p className="git-note">{failed ? "The activity graph couldn’t load right now. You can see it on GitHub." : "Loading activity…"}</p>;
  if (days) {
    const offset = new Date(days[0].date + "T00:00:00Z").getUTCDay();
    const weeks = Math.ceil((days.length + offset) / 7);
    const months = [];
    let last = -3;
    days.forEach((d, i) => {
      const w = Math.floor((i + offset) / 7);
      if ((i === 0 || d.date.endsWith("-01")) && w - last >= 3 && w < weeks - 1) { months.push([w, fmt(d.date, { month: "short" })]); last = w; }
    });
    const total = days.reduce((s, d) => s + d.count, 0);
    body = <>
      <p className="git-total"><b>{total.toLocaleString("en-IN")}</b> {total === 1 ? "contribution" : "contributions"} in the last year</p>
      <div className="git-scroll" ref={scroller}>
        <svg className={seen ? "git-grid on" : "git-grid"} viewBox={`0 0 ${weeks * 16} ${7 * 16 + 22}`} role="img" aria-label={`${total} GitHub contributions in the last year`} onPointerLeave={() => setHover(null)}>
          {months.map(([w, m]) => <text key={w} x={w * 16} y="12">{m}</text>)}
          {days.map((d, i) => {
            const w = Math.floor((i + offset) / 7);
            return <rect key={d.date} className={"l" + d.level} x={w * 16} y={22 + ((i + offset) % 7) * 16} width="13" height="13" rx="4" style={{ animationDelay: w * 18 + "ms" }} onPointerEnter={() => setHover(d)} onPointerDown={() => setHover(d)} />;
          })}
        </svg>
      </div>
      <div className="git-foot">
        <span>{hover ? `${plural(hover.count, "contribution")} on ${fmt(hover.date, { day: "numeric", month: "short", year: "numeric" })}` : "Hover or tap a day for details"}</span>
        <span className="git-legend">Less {[0, 1, 2, 3, 4].map(l => <i key={l} className={"l" + l} />)} More</span>
      </div>
    </>;
  }

  return (
    <section className="section wrap" id="activity">
      <div className="heading"><h2>GitHub activity</h2><p>My public contributions over the past year, updated automatically.</p></div>
      <div className="git-card" ref={card}>
        {body}
        <a className="btn btn-blue git-link" href={`https://github.com/${USER}`} target="_blank" rel="noreferrer"><Github size={17} /> View my GitHub</a>
      </div>
    </section>
  );
}
