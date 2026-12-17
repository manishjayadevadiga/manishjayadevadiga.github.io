import React, { useCallback, useEffect, useRef, useState } from "react";
import { Github, RefreshCw } from "lucide-react";

const USER = "manishjayadevadiga";
const API = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;
const REFRESH_MS = 5 * 60 * 1000;
const fmt = (d, o) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

export default function GitActivity() {
  const [days, setDays] = useState(null);
  const [failed, setFailed] = useState(false);
  const [hover, setHover] = useState(null);
  const [seen, setSeen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const card = useRef(null), scroller = useRef(null), lastFetch = useRef(0), busy = useRef(false);

  const loadActivity = useCallback(async (manual = false) => {
    if (busy.current) return;
    busy.current = true;
    setRefreshing(true);
    const controller = new AbortController();
    try {
      const response = await fetch(`${API}&_=${Date.now()}`, {
        signal: controller.signal,
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" }
      });
      if (!response.ok) throw new Error(`GitHub contributions API returned ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data.contributions) || !data.contributions.length) throw new Error("No contribution data returned");
      setDays([...data.contributions].sort((a, b) => a.date.localeCompare(b.date)));
      setFailed(false);
      setLastUpdated(new Date());
      lastFetch.current = Date.now();
    } catch (error) {
      if (error.name !== "AbortError") setFailed(true);
    } finally {
      busy.current = false;
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadActivity();
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") loadActivity();
    }, REFRESH_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible" && Date.now() - lastFetch.current >= REFRESH_MS) loadActivity();
    };
    document.addEventListener("visibilitychange", onVisible);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.15 });
    if (card.current) io.observe(card.current);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
      io.disconnect();
    };
  }, [loadActivity]);

  useEffect(() => {
    if (days && scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [days]);

  let body = <p className="git-note">{failed ? (days ? "Couldn’t refresh just now. Showing the latest data we have." : "The activity graph couldn’t load right now. You can see it on GitHub.") : "Loading activity…"}</p>;
  if (days) {
    const offset = new Date(days[0].date + "T00:00:00Z").getUTCDay();
    const weeks = Math.ceil((days.length + offset) / 7);
    const months = [];
    let last = -3;
    days.forEach((d, i) => {
      const w = Math.floor((i + offset) / 7);
      if ((i === 0 || d.date.endsWith("-01")) && w - last >= 3 && w < weeks - 1) { months.push([w, fmt(d.date, { month: "short" })]); last = w; }
    });
    const total = days.reduce((sum, d) => sum + d.count, 0);
    body = <>
      <p className="git-total"><b>{total.toLocaleString("en-IN")}</b> {total === 1 ? "contribution" : "contributions"} in the last year</p>
      <div className="git-scroll" ref={scroller}>
        <svg className={seen ? "git-grid on" : "git-grid"} viewBox={`0 0 ${weeks * 16} ${7 * 16 + 22}`} role="img" aria-label={`${total} GitHub contributions in the last year`} onPointerLeave={() => setHover(null)}>
          {months.map(([w, month]) => <text key={w} x={w * 16} y="12">{month}</text>)}
          {days.map((day, i) => {
            const week = Math.floor((i + offset) / 7);
            return <rect key={day.date} className={"l" + day.level} x={week * 16} y={22 + ((i + offset) % 7) * 16} width="13" height="13" rx="4" style={{ animationDelay: week * 18 + "ms" }} onPointerEnter={() => setHover(day)} onPointerDown={() => setHover(day)} />;
          })}
        </svg>
      </div>
      <div className="git-foot">
        <span>{hover ? `${plural(hover.count, "contribution")} on ${fmt(hover.date, { day: "numeric", month: "short", year: "numeric" })}` : "Hover or tap a day for its contribution count"}</span>
        <span className="git-legend" aria-label="Contribution intensity: no contributions, low, moderate, high, highest"><span className="git-legend-label">Less</span><span className="git-legend-levels">{[0, 1, 2, 3, 4].map((level) => <i key={level} className={"l" + level} title={["No contributions", "Low activity", "Moderate activity", "High activity", "Highest activity"][level]} aria-label={["No contributions", "Low activity", "Moderate activity", "High activity", "Highest activity"][level]} />)}</span><span className="git-legend-label">More</span></span>
      </div>
    </>;
  }

  return (
    <section className="section wrap" id="activity">
      <div className="heading"><h2>GitHub activity</h2><p>My public contributions over the past year, refreshed automatically every 5 minutes.</p></div>
      <div className="git-card" ref={card} aria-busy={refreshing}>
        {body}
        <div className="git-controls">
          <span className="git-updated">{lastUpdated ? `Last checked ${lastUpdated.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}` : "Waiting for activity data"}</span>
          <button className="git-refresh" type="button" onClick={() => loadActivity(true)} disabled={refreshing} aria-label="Refresh GitHub activity">
            <RefreshCw size={15} className={refreshing ? "git-spinning" : ""} /> {refreshing ? "Refreshing…" : "Refresh"}
          </button>
        </div>
        <a className="btn btn-blue git-link" href={`https://github.com/${USER}`} target="_blank" rel="noreferrer"><Github size={17} /> View my GitHub</a>
      </div>
    </section>
  );
}
