import React from "react";

const INK = "#14213D", BLUE = "#2B59C3", GOLD = "#FFB627", TEAL = "#0F9D8A", CORAL = "#F0625D", SKIN = "#B97854";

/* Security-print rosette, like the fine line work on bank cards */
export function Guilloche({ className = "", stroke = "currentColor" }) {
  const paths = [];
  for (let k = 0; k < 14; k++) {
    let d = "";
    for (let i = 0; i <= 360; i++) {
      const t = (i / 360) * Math.PI * 2;
      const r = 150 + 38 * Math.sin(9 * t + k * 0.22) + k * 2.5;
      d += (i ? "L" : "M") + (200 + r * Math.cos(t)).toFixed(1) + " " + (200 + r * Math.sin(t)).toFixed(1);
    }
    paths.push(<path key={k} d={d + "Z"} />);
  }
  return <svg className={className} viewBox="0 0 400 400" fill="none" stroke={stroke} strokeWidth=".6" aria-hidden="true">{paths}</svg>;
}

export function Developer() {
  return (
    <svg viewBox="0 0 320 250" role="img" aria-label="Illustration of a developer working on a laptop">
      <circle cx="160" cy="120" r="115" fill="#DDE7FB" />
      <circle className="a-pulse" cx="60" cy="58" r="17" fill={GOLD} />
      <g className="a-float"><rect x="226" y="35" width="76" height="52" rx="10" fill="#fff" />
      <path d="M243 51l-10 10 10 10m42-20l10 10-10 10m-15-24l-11 28" stroke={TEAL} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      <path d="M103 210c0-55 23-84 57-84s57 29 57 84z" fill={BLUE} />
      <rect x="149" y="104" width="22" height="30" rx="10" fill="#A66644" />
      <rect x="124" y="39" width="72" height="84" rx="34" fill={SKIN} />
      <path d="M120 84c-8-42 13-64 43-64 32 0 47 20 39 59-10-19-17-27-23-31-16 14-37 17-55 13z" fill={INK} />
      <circle className="a-blink" cx="146" cy="82" r="4" fill={INK} /><circle className="a-blink" cx="175" cy="82" r="4" fill={INK} />
      <path d="M148 101q12 10 25 0" stroke="#6E3526" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M92 144h136l-10 76H102z" fill={INK} />
      <circle className="a-pulse" cx="160" cy="181" r="12" fill={GOLD} />
      <rect x="35" y="218" width="250" height="10" rx="5" fill={INK} />
      <path d="M248 218v-31h31v31z" fill={CORAL} />
      <path className="a-sway" d="M263 187c-27-8-27-38-18-46 17 10 22 25 18 46zm2 0c24-12 30-35 24-48-19 6-29 25-24 48z" fill={TEAL} />
    </svg>
  );
}

export function TasksArt() {
  return (
    <svg viewBox="0 0 400 260" aria-hidden="true">
      <rect width="400" height="260" fill="#DDE7FB" />
      <rect x="62" y="36" width="246" height="190" rx="16" fill="#fff" />
      <rect x="92" y="65" width="110" height="13" rx="6.5" fill={INK} />
      {[0, 1, 2].map(i => (
        <g key={i} transform={`translate(92 ${104 + i * 38})`}>
          <rect width="25" height="25" rx="7" fill={i < 2 ? TEAL : "#E6ECF7"} />
          {i < 2 && <path className="a-draw" pathLength="1" d="M7 13l4 5 8-10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="39" y="7" width={[145, 112, 132][i]} height="11" rx="5.5" fill="#C9D6EE" />
        </g>
      ))}
      <g className="a-float"><g transform="translate(264 145) rotate(-9)">
        <rect width="105" height="74" rx="12" fill={GOLD} />
        <path d="M13 17l40 30 39-30" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g></g>
    </svg>
  );
}

export function CloudArt() {
  return (
    <svg viewBox="0 0 400 260" aria-hidden="true">
      <rect width="400" height="260" fill="#FFF0CC" />
      <path className="a-float" d="M135 122h136a48 48 0 0 0 3-96 70 70 0 0 0-132-4 51 51 0 0 0-7 100z" fill="#fff" />
      <path d="M200 112v35M200 147H95v30M200 147h105v30M200 147v30" stroke={INK} strokeWidth="3.5" strokeDasharray="9 5" className="a-flow" fill="none" />
      <circle cx="205" cy="71" r="30" fill={BLUE} />
      <path d="M191 72l10 11 19-23" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[95, 200, 305].map((x, i) => (
        <g key={x} transform={`translate(${x - 39} 174)`}>
          <rect width="78" height="65" rx="11" fill={INK} />
          <rect x="13" y="16" width="52" height="9" rx="4.5" fill="#34466E" />
          <rect x="13" y="37" width="34" height="9" rx="4.5" fill="#34466E" />
          <circle className="a-blink-light" style={{ animationDelay: i * 0.45 + "s" }} cx="60" cy="42" r="6" fill={[TEAL, GOLD, CORAL][i]} />
        </g>
      ))}
    </svg>
  );
}

export function BusArt() {
  return (
    <svg viewBox="0 0 400 260" aria-hidden="true">
      <rect width="400" height="260" fill="#D7F0EA" />
      <path d="M0 225C90 225 70 180 165 185S265 235 400 160" stroke="#fff" strokeWidth="34" fill="none" />
      <path d="M0 225C90 225 70 180 165 185S265 235 400 160" stroke={TEAL} strokeWidth="3" strokeDasharray="9 11" className="a-road" fill="none" />
      <g className="a-bus"><rect x="70" y="70" width="205" height="112" rx="23" fill={GOLD} />
      {[0, 1, 2].map(i => <rect key={i} x={92 + i * 57} y="93" width="45" height="39" rx="9" fill="#fff" />)}
      <rect x="70" y="145" width="205" height="10" fill={INK} />
      {[120, 226].map(x => <g key={x}><circle cx={x} cy="184" r="25" fill={INK} /><circle cx={x} cy="184" r="10" fill="#C9D6EE" /></g>)}
      </g><g className="a-hop"><path d="M322 135s-39-43-39-72a39 39 0 0 1 78 0c0 29-39 72-39 72z" fill={CORAL} />
      <circle cx="322" cy="62" r="15" fill="#fff" /></g>
    </svg>
  );
}

export function CertArt({ kind }) {
  return (
    <svg viewBox="0 0 400 250" aria-hidden="true">
      <rect width="400" height="250" fill={kind === "rocket" ? "#FFE1DF" : "#DDE7FB"} />
      <path d="M160 150l-31 85 34-17 24 28 27-82zm80 0l31 85-34-17-24 28-27-82z" fill={INK} />
      <circle className="a-ring" cx="200" cy="115" r="91" fill="none" stroke={GOLD} strokeWidth="3" />
      <circle cx="200" cy="115" r="91" fill={GOLD} />
      <circle cx="200" cy="115" r="73" fill="#fff" />
      {kind === "rocket" ? (
        <g className="a-float">
          <path d="M200 58c38 31 39 77 19 107h-38c-20-30-19-76 19-107z" fill={BLUE} />
          <circle cx="200" cy="108" r="17" fill="#fff" stroke={INK} strokeWidth="5" />
          <path d="M180 133l-28 34 32-7zm40 0l28 34-32-7z" fill={CORAL} />
        </g>
      ) : (
        <g className="a-float">
          <path d="M162 152h82a31 31 0 0 0 2-62 44 44 0 0 0-84-3 33 33 0 0 0 0 65z" fill={BLUE} />
          <path d="M181 118l15 16 29-33" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}

export function CreativeArt() {
  return (
    <svg viewBox="0 0 360 320" aria-hidden="true">
      <path d="M179 29C83 29 22 91 25 168c3 80 71 127 147 122 45-3 21-48 55-61 40-16 105 15 108-65 3-78-56-135-156-135z" fill="#fff" />
      <circle className="a-pulse" style={{ animationDelay: "0.0s" }} cx="102" cy="111" r="29" fill={CORAL} /><circle className="a-pulse" style={{ animationDelay: "0.4s" }} cx="188" cy="86" r="29" fill={GOLD} />
      <circle className="a-pulse" style={{ animationDelay: "0.8s" }} cx="265" cy="131" r="29" fill={TEAL} /><circle className="a-pulse" style={{ animationDelay: "1.2000000000000002s" }} cx="95" cy="205" r="29" fill={BLUE} />
      <g className="a-brush"><g transform="translate(167 273) rotate(-42)">
        <rect y="-13" width="174" height="26" rx="13" fill={INK} />
        <path d="M172-18h33c27 0 39 10 58 18-19 8-31 18-58 18h-33z" fill={GOLD} />
      </g></g>
    </svg>
  );
}

export function MailIllustration() {
  return (
    <svg viewBox="0 0 360 290" aria-hidden="true">
      <circle cx="180" cy="145" r="132" fill="#3B6AD4" />
      <g className="a-letter"><rect x="107" y="38" width="150" height="160" rx="14" fill="#fff" />
      <path d="M135 78h94M135 103h70M135 128h85" stroke="#C9D6EE" strokeWidth="10" strokeLinecap="round" /></g>
      <path d="M62 123l120 82 120-82v120a18 18 0 0 1-18 18H80a18 18 0 0 1-18-18z" fill={GOLD} />
      <path d="M68 254l114-91 114 91" fill="#F2A400" />
      <path className="a-plane" d="M278 25l71-15-40 72-7-34z" fill={CORAL} />
      <path d="M237 108c17-33 37-49 65-60" stroke="#fff" strokeWidth="3" strokeDasharray="5 8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* One scene per role in the experience timeline */
export function RoleArt({ kind }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill={{ lead: "#FFF0CC", learn: "#DDE7FB", data: "#D7F0EA" }[kind]} />
      {kind === "lead" && <g>
        <path className="a-flow" d="M100 75L45 145M100 75v70M100 75l55 70" stroke={INK} strokeWidth="3" strokeDasharray="9 5" />
        <circle className="a-pulse" cx="100" cy="66" r="38" fill={GOLD} />
        <circle cx="100" cy="54" r="15" fill={SKIN} /><path d="M76 92a24 24 0 0 1 48 0z" fill={BLUE} />
        {[45, 100, 155].map((x, i) => <g key={x} className="a-float" style={{ animationDelay: i * 0.5 + "s" }}>
          <circle cx={x} cy="152" r="24" fill={[TEAL, CORAL, BLUE][i]} />
          <circle cx={x} cy="145" r="9" fill="#fff" /><path d={`M${x - 15} 168a15 15 0 0 1 30 0z`} fill="#fff" />
        </g>)}
      </g>}
      {kind === "learn" && <g>
        <rect x="25" y="42" width="150" height="116" rx="14" fill={INK} />
        {[[46, 72, 70, TEAL], [64, 94, 88, GOLD], [64, 116, 58, CORAL], [46, 138, 98, "#5E86E8"]].map(([x, y, w, c], i) =>
          <rect key={y} className="a-type" style={{ animationDelay: i * 0.35 + "s" }} x={x} y={y - 6} width={w} height="10" rx="5" fill={c} />)}
      </g>}
      {kind === "data" && <g>
        {[48, 76, 104, 132].map((h, i) => <rect key={h} className="a-bar" style={{ animationDelay: i * 0.25 + "s" }} x={31 + i * 38} y={172 - h} width="26" height={h} rx="8" fill={[BLUE, GOLD, CORAL, TEAL][i]} />)}
        <path className="a-draw" pathLength="1" d="M30 101L75 75l37 10 57-58" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>}
    </svg>
  );
}
