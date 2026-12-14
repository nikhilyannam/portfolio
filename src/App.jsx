import { useEffect, useRef, useState } from "react";

const EMAIL = "nikhilyannam19@gmail.com";
const GITHUB = "https://github.com/nikhilyannam";
const LINKEDIN = "https://linkedin.com/in/nikhilyannam";

const jobs = [
  { hash: "a3d9f1", title: "Web Developer", org: "OSU3D, Oregon State University", when: "Apr 2025 – present", points: [
    "Maintain and extend osu3d.io, a full-stack app that serves 600+ OSU users and powers 3D print and job tracking across campus.",
    "Integrated 4 printers (Bambu Lab H2C, Snapmaker U1, Qidi Plus 4, Elegoo Saturn 4 Ultra), widening the hardware users can choose when submitting jobs.",
    "Merged 30+ pull requests in SvelteKit, JavaScript and Supabase that improve the reliability of print submissions, data handling and job tracking." ] },
  { hash: "7be204", title: "AI Trainer", org: "Handshake AI, remote", when: "Jun 2026 – present", points: [
    "Score model outputs across audio, visual and text tasks on 2 contract projects, using detailed rubrics for accuracy, instruction adherence and logic.",
    "Write timestamped captions of motion and speech in video to produce precise multimodal training data.",
    "Diagnose reasoning errors and failure cases, and document them to improve output reliability." ] },
  { hash: "c51e8a", title: "Returns Processor", org: "Amazon, Hillsboro, OR", when: "Jul – Sep 2025", points: [
    "Processed 50+ returns per hour in internal inventory systems, validating item data for every unit.",
    "Assessed item condition against standardized rules and assigned resale, repack or resolution with high accuracy." ] },
];

const projects = [
  { name: "nba-game-predictor", status: "in progress", stack: ["Python", "pandas", "scikit-learn", "XGBoost", "SHAP"], points: [
    "Estimates team win probabilities from 5 seasons of historical data.",
    "Features include Elo ratings, rolling team efficiency, rest days and back-to-backs, with chronological splits to prevent leakage.",
    "Building a pipeline and dashboard that log pre-game picks and grade them with Brier scores." ] },
  { name: "exercise-tracker", status: "shipped", stack: ["React", "Express", "Node.js", "MongoDB"], points: [
    "Full-stack app to create, view, update and delete workout records.",
    "REST API with MongoDB persistence for sets, reps, weight, units and dates." ] },
  { name: "parked", status: "shipped", stack: ["JavaScript", "GPS", "Google Maps"], points: [
    "Remembers where you parked and tracks your distance to the spot live.",
    "Visual meter dial and Google Maps integration, built without a framework." ] },
];

const skills = {
  languages: "C, C++, Python, Java, JavaScript, SQL, HTML/CSS",
  frameworks: "SvelteKit, React, Node.js, Express",
  tools: "Git, VS Code, Supabase, Google Cloud Platform",
  libraries: "pandas, NumPy, Matplotlib",
  coursework: "Data Structures & Algorithms, Web Development, Discrete Math, Linear Algebra, Calculus I–III, Intro CS I–II, Technical Writing",
  clubs: "ACM, AI Club, Badminton Club",
};

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Typed({ text }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (reduced() || !("IntersectionObserver" in window)) { setN(text.length); return; }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true));
    io.observe(ref.current);
    return () => io.disconnect();
  }, [text]);
  useEffect(() => {
    if (!seen || n >= text.length) return;
    const t = setTimeout(() => setN(n + 1), 55);
    return () => clearTimeout(t);
  }, [seen, n, text]);
  return (
    <span ref={ref} aria-label={text} onMouseEnter={() => !reduced() && n >= text.length && setN(0)}>
      {text.slice(0, n)}
      <span className="ghost">{text.slice(n)}</span>
    </span>
  );
}

function Space() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, g = c.getContext("2d");
    const mouse = { x: -999, y: -999 };
    let dots = [], raf;
    const make = (x, y, life = Infinity, s = 0.6) => ({ x, y, life, vx: (Math.random() - 0.5) * s, vy: (Math.random() - 0.5) * s });
    const size = () => {
      c.width = window.innerWidth; c.height = window.innerHeight;
      const count = Math.min(130, Math.floor(c.width * c.height / 9000));
      dots = Array.from({ length: count }, () => make(Math.random() * c.width, Math.random() * c.height));
    };
    const line = (a, b, max, color) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > max) return;
      g.strokeStyle = `rgba(${color},${1 - d / max})`;
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    };
    const draw = () => {
      g.clearRect(0, 0, c.width, c.height);
      dots = dots.filter((p) => --p.life > 0);
      if (!reduced() && Math.random() < 0.02) dots.push({ x: Math.random() * c.width, y: 0, vx: 9, vy: 6, life: 80, color: "#ffffff" });
      dots.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (d > 0 && d < 110) { p.x += ((p.x - mouse.x) / d) * 3; p.y += ((p.y - mouse.y) / d) * 3; }
        if (p.x < 0 || p.x > c.width) p.vx *= -1;
        if (p.y < 0 || p.y > c.height) p.vy *= -1;
        g.fillStyle = p.color || "#dbe4ff";
        g.fillRect(p.x, p.y, p.color ? 4 : 2, p.color ? 4 : 2);
        for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 100, "120,140,255");
        line(p, mouse, 180, "94,234,212");
      });
      if (!reduced()) raf = requestAnimationFrame(draw);
    };
    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const burst = (e) => {
      if (reduced()) return;
      for (let i = 0; i < 45; i++) dots.push({ ...make(e.clientX, e.clientY, 60, 12), color: ["#5eead4", "#f472b6", "#fde047"][i % 3] });
    };
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--p", max > 0 ? window.scrollY / max : 0);
    };
    size(); draw();
    window.addEventListener("scroll", scroll);
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", burst);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", burst);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}

function Rotator() {
  const words = ["full-stack web apps.", "ML predictors.", "tools for 600+ users."];
  const [t, setT] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => setT((v) => v + 1), 70);
    return () => clearInterval(id);
  }, []);
  if (reduced()) return <>I build {words[0]}</>;
  let k = t % words.reduce((a, w) => a + w.length * 2 + 20, 0), i = 0;
  while (k >= words[i].length * 2 + 20) k -= words[i++].length * 2 + 20;
  const w = words[i];
  const n = Math.max(0, Math.min(k, w.length, w.length * 2 + 20 - k));
  return <>I build {w.slice(0, n)}|</>;
}

function Count({ to, suffix = "" }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= to) return;
    const id = setTimeout(() => setN(Math.min(to, n + Math.ceil(to / 40))), 35);
    return () => clearTimeout(id);
  }, [n, to]);
  return <b>{n}{suffix}</b>;
}

const tilt = (e) => {
  if (reduced()) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
};
const flat = (e) => (e.currentTarget.style.transform = "");
const pull = (e) => {
  if (reduced()) return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.35}px,${(e.clientY - r.top - r.height / 2) * 0.5}px) scale(1.12)`;
};
const magnet = { onMouseMove: pull, onMouseLeave: flat };
const hover = { onMouseMove: tilt, onMouseLeave: flat };

export default function App() {
  const go = (id) => document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  return (
    <>
      <style>{css}</style>
      <Space />
      <div className="progress" />
      <main>
        <nav>
          {["experience", "projects", "skills", "contact"].map((s) => (
            <button key={s} {...magnet} onClick={() => go(s)}>{s}</button>
          ))}
        </nav>
        <header>
          <h1><Typed text="Nikhil Yannam" /></h1>
          <p className="lead"><Rotator /></p>
          <p>hi. i'm nikhil. i like to build cool things ^_^</p>
          <div className="stats">
            <div className="glass" {...hover}><Count to={600} suffix="+" />users served</div>
            <div className="glass" {...hover}><Count to={30} suffix="+" />pull requests merged</div>
            <div className="glass" {...hover}><Count to={4} />printers integrated</div>
          </div>
        </header>
        <div className="marquee" aria-hidden="true">
          <p>{(skills.languages + ", " + skills.frameworks + ", " + skills.tools + ", ").repeat(4)}</p>
        </div>

        <section id="experience">
          <h2><Typed text="Experience" /></h2>
          {jobs.map((j) => (
            <article className="glass" key={j.hash} {...hover}>
              <h3>{j.title}</h3>
              <p className="meta">{j.org} | {j.when}</p>
              <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </section>

        <section id="projects">
          <h2><Typed text="Projects" /></h2>
          <div className="grid">
            {projects.map((p) => (
              <article className="glass" key={p.name} {...hover}>
                <h3><Typed text={p.name} /></h3>
                <p className="meta">{p.status}</p>
                <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2><Typed text="Skills" /></h2>
          {Object.entries(skills).map(([k, v]) => (
            <div className="glass" key={k} {...hover}><h3>{k}</h3><p>{v}</p></div>
          ))}
        </section>

        <section id="contact">
          <h2><Typed text="Let's connect" /></h2>
          <p className="links">
            <a {...magnet} href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a {...magnet} href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
            <a {...magnet} href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </section>
      </main>
    </>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{background:radial-gradient(ellipse at 70% 10%,#1d1b4b,#070a18 60%) fixed #070a18;color:#dbe4ff;font:16px/1.65 'Space Grotesk',system-ui,sans-serif}
canvas{position:fixed;inset:0;pointer-events:none}
main{position:relative;max-width:900px;margin:auto;padding:0 20px 100px}
nav{position:sticky;top:12px;z-index:2;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:8px}
button{background:rgba(255,255,255,.07);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:6px 16px;color:inherit;font:inherit;text-transform:capitalize;cursor:pointer;transition:.2s}
button:hover{background:#5eead4;color:#070a18;transform:scale(1.1)}
header{min-height:80vh;display:flex;flex-direction:column;justify-content:center}
h1{font-size:clamp(46px,11vw,104px);line-height:1.05}
.lead{font-size:clamp(22px,4vw,32px);color:#5eead4;margin:12px 0}
.ghost{visibility:hidden}
section{padding:48px 0;scroll-margin-top:60px}
h2{font-size:38px;margin-bottom:20px}
h3{font-size:20px;text-transform:capitalize}
.glass{background:rgba(255,255,255,.055);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.13);border-radius:16px;padding:22px;margin-bottom:14px;transition:transform .15s,border-color .2s,box-shadow .2s}
.glass:hover{border-color:#5eead4;box-shadow:0 0 32px rgba(94,234,212,.25)}
.grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
.meta{color:#9aa8d4;font-size:14px}
ul{padding-left:18px;margin-top:8px}
.links{display:flex;flex-wrap:wrap;gap:24px}
a{color:#5eead4}
:focus-visible{outline:2px solid #5eead4;outline-offset:3px}
.progress{position:fixed;top:0;left:0;z-index:5;height:4px;width:100%;transform-origin:left;transform:scaleX(var(--p,0));background:linear-gradient(90deg,#5eead4,#f472b6,#fde047)}
.stats{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-top:28px}
.stats b{display:block;font-size:36px;color:#5eead4}
.marquee{overflow:hidden;white-space:nowrap;color:#f472b6;font-size:22px;padding:14px 0}
.marquee p{display:inline-block;animation:slide 60s linear infinite}
.marquee:hover p{animation-play-state:paused}
@keyframes slide{to{transform:translateX(-50%)}}
h1{animation:glow 3s ease-in-out infinite}
@keyframes glow{50%{text-shadow:0 0 30px #5eead4,0 0 60px #6366f1}}
a{display:inline-block;transition:transform .15s}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;
