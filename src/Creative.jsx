import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Heart, MessageCircle, Play, Share2, ThumbsUp, X, Youtube } from "lucide-react";
import { pinnedVideos } from "./videos.js";

const CHANNEL = "https://www.youtube.com/@manishjayadevadigaheroor";
const UPLOADS = "UUfsxrBX3f0hSo_N9gwRURpA"; // uploads playlist of channel UCfsxrBX3f0hSo_N9gwRURpA

// Reads the public upload list through YouTube's own player API. Resolves to [] if it can't.
function loadUploads(holder) {
  return new Promise(resolve => {
    let player, poll, done = false;
    const finish = ids => {
      if (done) return;
      done = true; clearInterval(poll); clearTimeout(limit);
      try { player?.destroy(); } catch {}
      resolve(ids);
    };
    const limit = setTimeout(() => finish([]), 10000);
    const start = () => {
      const el = document.createElement("div");
      holder.appendChild(el);
      player = new window.YT.Player(el, {
        width: 200, height: 200,
        playerVars: { listType: "playlist", list: UPLOADS },
        events: {
          onReady: () => { poll = setInterval(() => { const ids = player.getPlaylist?.(); if (ids?.length) finish(ids.slice(0, 15)); }, 300); },
          onError: () => {},
        },
      });
    };
    if (window.YT?.Player) return start();
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); start(); };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => finish([]);
    document.head.appendChild(s);
  });
}

function CameraArt() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      <rect width="320" height="200" fill="#FFF0CC" />
      <rect x="112" y="37" width="78" height="38" rx="12" fill="#14213D" />
      <rect x="55" y="56" width="210" height="122" rx="22" fill="#14213D" />
      <circle cx="160" cy="117" r="50" fill="#fff" />
      <circle className="a-pulse" cx="160" cy="117" r="35" fill="#2B59C3" />
      <circle cx="146" cy="102" r="10" fill="#fff" opacity=".75" />
      <circle className="a-blink-light" cx="236" cy="83" r="10" fill="#FFB627" />
    </svg>
  );
}
function FilmArt() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      <rect width="320" height="200" fill="#DDE7FB" />
      <g className="a-float">
        <circle cx="119" cy="61" r="38" fill="#F0625D" /><circle cx="119" cy="61" r="13" fill="#fff" />
        <circle cx="194" cy="69" r="30" fill="#FFB627" /><circle cx="194" cy="69" r="10" fill="#fff" />
      </g>
      <rect x="67" y="96" width="163" height="82" rx="18" fill="#14213D" />
      <path d="M228 127l51-28v76l-51-28z" fill="#14213D" />
      <circle className="a-blink-light" cx="101" cy="126" r="12" fill="#F0625D" />
      <rect x="128" y="120" width="72" height="12" rx="6" fill="#53617F" />
    </svg>
  );
}
function TubeArt() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      <rect width="320" height="200" fill="#FFE1DF" />
      <circle className="a-ring" cx="160" cy="100" r="78" fill="none" stroke="#F0625D" strokeWidth="3" />
      <rect className="a-pulse" x="70" y="39" width="180" height="122" rx="38" fill="#E62117" />
      <path d="M135 68l58 32-58 32z" fill="#fff" />
    </svg>
  );
}

const loves = [
  ["Photography", "Noticing light, colour and the small moments worth keeping.", CameraArt],
  ["Videography", "Shooting and editing footage until it tells a story.", FilmArt],
  ["YouTube", "Where I share what I film and create.", TubeArt],
];

const floaters = [Heart, ThumbsUp, MessageCircle, Heart, Share2, Heart, ThumbsUp, MessageCircle, Heart, ThumbsUp];
const floatColors = ["#F0625D", "#5E86E8", "#FFB627", "#FF8AA0", "#0F9D8A"];

function Video({ id, n, onPlay }) {
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const url = `https://www.youtube.com/watch?v=${id}`;
  const share = async () => {
    try {
      if (navigator.share) return await navigator.share({ url });
      await navigator.clipboard.writeText(url);
      setCopied(true); setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <div className="reel-item">
      <button type="button" className="reel-open" onClick={() => onPlay(id)} aria-label={`Play video ${n}`}>
        <span className="reel-lamp" />
        <span className="reel-frame">
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="reel-play"><Play fill="currentColor" /></span>
        </span>
      </button>
      <div className="reel-actions">
        <button type="button" className={liked ? "liked" : ""} aria-pressed={liked} onClick={() => setLiked(!liked)}>
          <Heart size={18} fill={liked ? "currentColor" : "none"} /> {liked ? "Liked" : "Like"}
          {liked && <span className="burst" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Heart key={i} size={15} fill="currentColor" style={{ "--i": i }} />)}</span>}
        </button>
        <a href={url} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Comment</a>
        <button type="button" onClick={share}>{copied ? <Check size={18} /> : <Share2 size={18} />} {copied ? "Link copied" : "Share"}</button>
      </div>
    </div>
  );
}

export default function Creative() {
  const [ids, setIds] = useState(pinnedVideos.length ? pinnedVideos : null);
  const [playing, setPlaying] = useState(null);
  const section = useRef(null), holder = useRef(null), track = useRef(null);

  useEffect(() => {
    if (pinnedVideos.length) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      loadUploads(holder.current).then(setIds);
    }, { rootMargin: "400px" });
    io.observe(section.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const k = e => e.key === "Escape" && setPlaying(null);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [playing]);

  const slide = dir => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="section creative" id="videos" ref={section}>
      <div className="floaters" aria-hidden="true">{floaters.map((I, i) => (
        <I key={i} size={20 + (i % 3) * 7} fill={I === Heart ? "currentColor" : "none"} style={{ left: `${4 + i * 9.5}%`, color: floatColors[i % 5], animationDelay: `${-i * 1.7}s`, animationDuration: `${13 + (i % 4) * 2.5}s` }} />))}</div>
      <div className="wrap">
        <div className="heading"><h2>Behind the lens</h2><p>When I’m not writing code, I’m usually taking photos, shooting video or working on my YouTube channel.</p></div>
        <div className="loves">{loves.map(([t, d, A]) => (
          <article key={t}><A /><div><h3>{t}</h3><p>{d}</p></div></article>))}</div>
        <div className="reel-head">
          <h3>From my channel</h3>
          {ids?.length > 0 && <div className="reel-arrows">
            <button type="button" onClick={() => slide(-1)} aria-label="Previous videos"><ChevronLeft /></button>
            <button type="button" onClick={() => slide(1)} aria-label="Next videos"><ChevronRight /></button>
          </div>}
        </div>
        {ids === null && <p className="reel-note">Loading videos…</p>}
        {ids?.length > 0 && <div className="reel" ref={track}>{ids.map((id, i) => <Video key={id} id={id} n={i + 1} onPlay={setPlaying} />)}</div>}
        {ids?.length === 0 && <p className="reel-note">You can watch my latest videos on my YouTube channel.</p>}
        <a className="btn btn-youtube" href={CHANNEL} target="_blank" rel="noreferrer"><Youtube size={20} /> Visit my YouTube channel</a>
        <div className="yt-holder" ref={holder} aria-hidden="true" inert="" />
      </div>
      {playing && <div className="modal" role="dialog" aria-modal="true" aria-label="Video player" onClick={() => setPlaying(null)}>
        <button aria-label="Close" autoFocus><X /></button>
        <div className="reel-player" onClick={e => e.stopPropagation()}>
          <iframe src={`https://www.youtube-nocookie.com/embed/${playing}?autoplay=1`} title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        </div>
      </div>}
    </section>
  );
}
