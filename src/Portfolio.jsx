import { useState, useEffect, useRef } from "react";
import React from "react";
import frontImg from "./assets/AromalFront.jpg";
import sideImg from "./assets/developer.avif";
import appreciationImg from "./assets/Appreciation.jpeg";
import deloitteImg from "./assets/deloitte.pdf"; 
import infoparl from "./assets/infoparl.jpeg";
import pythonImg from "./assets/Python for Data Science.pdf"
import emailjs from "@emailjs/browser";
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Fraunces:ital,wght@0,300;0,700;1,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #070b14;
    --bg2: #0d1321;
    --surface: #111827;
    --border: #1e2a3a;
    --accent: #38bdf8;
    --accent2: #0ea5e9;
    --accent-glow: rgba(56,189,248,0.15);
    --text: #e2e8f0;
    --muted: #64748b;
    --heading: #f8fafc;
    --mono: 'JetBrains Mono', monospace;
    --sans: 'Space Grotesk', sans-serif;
    --serif: 'Fraunces', serif;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: var(--sans);
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }

  .sidebar {
    position: fixed;
    top: 0; left: 0; bottom: 0;
    width: 280px;
    background: var(--bg2);
    border-right: 1px solid var(--border);
    z-index: 100;
    display: flex;
    flex-direction: column;
    padding: 32px 0;
    transition: transform 0.3s cubic-bezier(.4,0,.2,1);
  }

  .sidebar-overlay {
    display: none;
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.7);
    z-index: 99;
  }

  @media (max-width: 1024px) {
    .sidebar { transform: translateX(-100%); }
    .sidebar.open { transform: translateX(0); }
    .sidebar-overlay.open { display: block; }
    .main-content { margin-left: 0 !important; }
  }

  .main-content { margin-left: 280px; }

  .nav-link {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 24px;
    color: var(--muted);
    font-size: 14px; font-weight: 500;
    letter-spacing: 0.03em;
    cursor: pointer;
    transition: all 0.2s;
    border-left: 2px solid transparent;
    text-decoration: none;
    font-family: var(--mono);
  }
  .nav-link:hover { color: var(--text); background: rgba(56,189,248,0.05); }
  .nav-link.active { color: var(--accent); border-left-color: var(--accent); background: var(--accent-glow); }

  .social-icon {
    width: 36px; height: 36px;
    display: flex; align-items: center; justify-content: center;
    border-radius: 8px;
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--muted);
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }
  .social-icon:hover { color: var(--accent); border-color: var(--accent); background: var(--accent-glow); transform: translateY(-2px); }

  section { min-height: 100vh; padding: 80px 60px; }
  @media (max-width: 768px) { section { padding: 60px 24px; } }

  .section-label {
    font-family: var(--mono);
    font-size: 11px; letter-spacing: 0.15em;
    color: var(--accent); text-transform: uppercase;
    margin-bottom: 8px;
  }

  .section-title {
    font-family: var(--serif);
    font-size: clamp(36px, 5vw, 52px);
    font-weight: 700; color: var(--heading);
    line-height: 1.1; margin-bottom: 16px;
  }

  .section-divider {
    width: 40px; height: 2px;
    background: var(--accent); margin-bottom: 24px;
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 28px;
    transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
  }
  .card:hover {
    border-color: var(--accent);
    transform: translateY(-4px);
    box-shadow: 0 8px 32px rgba(56,189,248,0.08);
  }

  .skill-pill {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 8px 16px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 100px;
    font-family: var(--mono); font-size: 13px;
    color: var(--text);
    cursor: default;
    transition: all 0.25s;
  }
  .skill-pill:hover {
    border-color: var(--accent);
    color: var(--accent);
    background: var(--accent-glow);
    transform: scale(1.04) translateY(-2px);
  }

  .timeline-item {
    position: relative;
    padding-left: 28px;
    margin-bottom: 36px;
  }
  .timeline-item::before {
    content: '';
    position: absolute; left: 0; top: 6px;
    width: 8px; height: 8px;
    background: var(--accent); border-radius: 50%;
    box-shadow: 0 0 8px var(--accent);
  }
  .timeline-item::after {
    content: '';
    position: absolute; left: 3px; top: 18px; bottom: -24px;
    width: 2px; background: var(--border);
  }
  .timeline-item:last-child::after { display: none; }

  .hero-bg {
    position: absolute; inset: 0; overflow: hidden;
  }
  .hero-orb {
    position: absolute; border-radius: 50%;
    filter: blur(80px); pointer-events: none;
  }

  .typed-cursor {
    display: inline-block;
    width: 3px; height: 1.1em;
    background: var(--accent);
    margin-left: 4px;
    border-radius: 1px;
    vertical-align: middle;
    animation: blink 1s step-end infinite;
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

  .fade-up {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s cubic-bezier(.4,0,.2,1), transform 0.7s cubic-bezier(.4,0,.2,1);
  }
  .fade-up.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .tag {
    font-family: var(--mono); font-size: 11px;
    color: var(--accent); background: var(--accent-glow);
    border: 1px solid rgba(56,189,248,0.3);
    border-radius: 4px; padding: 2px 8px;
    display: inline-block;
  }

  .btn-primary {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 12px 28px;
    background: var(--accent);
    color: var(--bg);
    font-family: var(--mono); font-size: 13px; font-weight: 700;
    letter-spacing: 0.05em;
    border-radius: 8px; border: none; cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }
  .btn-primary:hover { background: #7dd3fc; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(56,189,248,0.3); }

  .btn-outline {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 11px 27px;
    background: transparent;
    color: var(--accent);
    font-family: var(--mono); font-size: 13px; font-weight: 600;
    border: 1px solid var(--accent); border-radius: 8px; cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }
  .btn-outline:hover { background: var(--accent-glow); transform: translateY(-2px); }

  .contact-input {
    width: 100%; padding: 12px 16px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 8px; color: var(--text);
    font-family: var(--sans); font-size: 14px;
    transition: border-color 0.2s;
    outline: none;
  }
  .contact-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(56,189,248,0.1); }
  .contact-input::placeholder { color: var(--muted); }

  .portfolio-item {
    position: relative; overflow: hidden;
    border-radius: 12px; cursor: pointer;
    border: 1px solid var(--border);
  }
  .portfolio-item img {
    width: 100%; display: block;
    transition: transform 0.5s cubic-bezier(.4,0,.2,1);
  }
  .portfolio-item:hover img { transform: scale(1.06); }
  .portfolio-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(7,11,20,0.95) 0%, rgba(7,11,20,0.4) 60%, transparent 100%);
    opacity: 0;
    transition: opacity 0.3s;
    display: flex; flex-direction: column;
    justify-content: flex-end; padding: 24px;
  }
  .portfolio-item:hover .portfolio-overlay { opacity: 1; }

  .mobile-menu-btn {
    display: none;
    position: fixed; top: 16px; right: 16px;
    z-index: 200;
    width: 44px; height: 44px;
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: 10px;
    align-items: center; justify-content: center;
    cursor: pointer; color: var(--text);
    transition: all 0.2s;
  }
  @media (max-width: 1024px) { .mobile-menu-btn { display: flex; } }

  .info-row {
    display: flex; align-items: flex-start; gap: 12px;
    padding: 12px 0; border-bottom: 1px solid var(--border);
  }
  .info-row:last-child { border-bottom: none; }

  .service-icon {
    width: 52px; height: 52px;
    display: flex; align-items: center; justify-content: center;
    background: var(--accent-glow); border: 1px solid rgba(56,189,248,0.3);
    border-radius: 12px; color: var(--accent); font-size: 22px;
    transition: all 0.3s; flex-shrink: 0;
  }
  .card:hover .service-icon { background: var(--accent); color: var(--bg); }

  .filter-btn {
    padding: 6px 18px;
    font-family: var(--mono); font-size: 12px;
    letter-spacing: 0.05em; text-transform: uppercase;
    background: transparent; border: 1px solid var(--border);
    border-radius: 100px; color: var(--muted); cursor: pointer;
    transition: all 0.2s;
  }
  .filter-btn:hover { border-color: var(--accent); color: var(--accent); }
  .filter-btn.active { background: var(--accent); border-color: var(--accent); color: var(--bg); }

  .glow-text { text-shadow: 0 0 30px rgba(56,189,248,0.4); }
`;

// --- Typed Text Hook ---
function useTyped(words, speed = 100, backSpeed = 60, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[idx % words.length];
    let timeout;
    if (!deleting) {
      if (display.length < word.length) {
        timeout = setTimeout(() => setDisplay(word.slice(0, display.length + 1)), speed);
      } else {
        timeout = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(display.slice(0, -1)), backSpeed);
      } else {
        setDeleting(false);
        setIdx(i => i + 1);
      }
    }
    return () => clearTimeout(timeout);
  }, [display, deleting, idx, words, speed, backSpeed, pause]);

  return display;
}

// --- Scroll Reveal Hook ---
function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add("visible"); obs.disconnect(); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// --- FadeUp wrapper ---
function FadeUp({ children, delay = 0, style = {} }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="fade-up" style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

// ===================== NAV =====================
const navItems = [
  { id: "hero", label: "Home", icon: "⌂" },
  { id: "about", label: "About", icon: "◈" },
  { id: "skills", label: "Skills", icon: "⟡" },
  { id: "resume", label: "Resume", icon: "◻" },
  { id: "portfolio", label: "Portfolio", icon: "◫" },
  { id: "services", label: "Services", icon: "⬡" },
  { id: "contact", label: "Contact", icon: "✉" },
];

// ===================== HERO =====================
function Hero() {
  const typed = useTyped(["MCA Graduate", "Freelancer", "Tech Enthusiast"]);
  return (
    <section id="hero" style={{ position: "relative", display: "flex", alignItems: "center", padding: "0 60px", background: "var(--bg)" }}>
      <div className="hero-bg">
        <div className="hero-orb" style={{ width: 600, height: 600, background: "rgba(56,189,248,0.06)", top: -100, right: -200 }} />
        <div className="hero-orb" style={{ width: 400, height: 400, background: "rgba(14,165,233,0.04)", bottom: 0, left: -100 }} />
        {/* Grid lines */}
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.03 }}>
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#38bdf8" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 680 }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)", letterSpacing: "0.2em", marginBottom: 20, opacity: 0.8 }}>
          {"<"} HELLO WORLD {"/>"}
        </div>

        <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(44px, 7vw, 80px)", fontWeight: 700, color: "var(--heading)", lineHeight: 1.05, marginBottom: 16 }} className="glow-text">
          Aromal C A<br />
        </h1>

        <div style={{ fontFamily: "var(--mono)", fontSize: "clamp(18px, 2.5vw, 26px)", color: "var(--text)", marginBottom: 32, minHeight: "2em", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: "var(--muted)" }}>I'm a</span>
          <span style={{ color: "var(--accent)" }}>{typed}</span>
          <span className="typed-cursor" />
        </div>

        <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.7, maxWidth: 520, marginBottom: 40 }}>
          Passionate technologist from Kerala, turning ideas into reality through innovation and code. MCA graduate specializing in full-stack web development.
        </p>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <a href="#contact" className="btn-primary">Get in Touch</a>
          <a href="#portfolio" className="btn-outline">View Work</a>
        </div>

        <div style={{ marginTop: 48, display: "flex", gap: 12 }}>
          {[
            { href: "https://github.com/settings/profile", label: "⌥" },
            { href: "https://www.linkedin.com/in/aromalca/", label: "in" },
          ].map(s => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="social-icon" style={{ fontFamily: "var(--mono)", fontSize: 13, fontWeight: 700 }}>
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== ABOUT =====================
function About() {
  const info = [
    { label: "Birthday", value: "1 October 2001" },
    { label: "Phone", value: "+91 9656237711" },
    { label: "Email", value: "aromalcaji123@gmail.com" },
    { label: "City", value: "Thalayolaparambu, Kerala" },
    { label: "Degree", value: "Master of Computer Applications" },
  ];

  return (
    <section id="about" style={{ background: "var(--bg2)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div className="section-label">01. About Me</div>
          <h2 className="section-title">Who I Am</h2>
          <div className="section-divider" />
        </FadeUp>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 60, alignItems: "start", marginTop: 40 }}>
          <FadeUp delay={100}>
             <div style={{
  width: "100%", aspectRatio: "3/4", maxWidth: 300,
  background: "var(--surface)", borderRadius: 16,
  border: "1px solid var(--border)", overflow: "hidden",
  position: "relative"
}}>
  <img src={frontImg} alt="Aromal C A" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
  <div style={{ position: "absolute", bottom: 24, left: 24, right: 24, background: "rgba(7,11,20,0.9)", borderRadius: 10, padding: "12px 16px", border: "1px solid var(--border)" }}>
    <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", marginBottom: 4 }}>STATUS</div>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", display: "inline-block", boxShadow: "0 0 6px #4ade80" }} />
      <span style={{ fontSize: 13, color: "var(--text)" }}>Open to opportunities</span>
    </div>
  </div>
</div>
          </FadeUp>

          <FadeUp delay={200}>
            <div>
              <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: 16 }}>
                I'm a passionate and curious technologist who loves turning ideas into reality through innovation and code. I enjoy exploring different areas of technology — from development and design to systems and data.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: 36 }}>
                I believe in building solutions that not only work but also make an impact. Whether it's crafting an application, optimizing a system, or diving into a new concept, I approach every project with creativity and dedication.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
                {info.map((item, i) => (
                  <div key={i} className="info-row">
                    <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", minWidth: 80, paddingTop: 2 }}>{item.label}</span>
                    <span style={{ fontSize: 14, color: "var(--text)" }}>{item.value}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 28 }}>
                <a href="assets/AromalCollResume.pdf" download className="btn-primary">
                  ↓ Download Resume
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// ===================== SKILLS =====================
const skills = [
  { name: "Python", cat: "lang" },
  { name: "PHP", cat: "lang" },
  { name: "Java", cat: "lang" },
  { name: "Node.js", cat: "framework" },
  { name: "Express.js", cat: "framework" },
  { name: "React.js", cat: "framework" },
  { name: "Bootstrap", cat: "framework" },
  { name: "HTML5", cat: "frontend" },
  { name: "CSS3", cat: "frontend" },
  { name: "MySQL", cat: "db" },
];

const catColors = {
  lang: { bg: "rgba(56,189,248,0.08)", border: "rgba(56,189,248,0.3)", dot: "#38bdf8" },
  framework: { bg: "rgba(167,139,250,0.08)", border: "rgba(167,139,250,0.3)", dot: "#a78bfa" },
  frontend: { bg: "rgba(74,222,128,0.08)", border: "rgba(74,222,128,0.3)", dot: "#4ade80" },
  db: { bg: "rgba(251,146,60,0.08)", border: "rgba(251,146,60,0.3)", dot: "#fb923c" },
};

function Skills() {
  return (
    <section id="skills" style={{ background: "var(--bg)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div className="section-label">02. Tech Stack</div>
          <h2 className="section-title">Skills</h2>
          <div className="section-divider" />
          <p style={{ color: "var(--muted)", marginBottom: 48, maxWidth: 600 }}>
            A versatile technologist skilled across multiple domains — from programming and backend development to frontend and databases.
          </p>
        </FadeUp>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {skills.map((s, i) => {
            const c = catColors[s.cat];
            return (
              <FadeUp key={s.name} delay={i * 60}>
                <span className="skill-pill" style={{ background: c.bg, borderColor: c.border }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot, display: "inline-block", flexShrink: 0 }} />
                  {s.name}
                </span>
              </FadeUp>
            );
          })}
        </div>

        <div style={{ marginTop: 60, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {[
            { label: "Languages", items: ["JS", "Python", "PHP", "Java"], color: "#38bdf8" },
            { label: "Frameworks", items: ["Node", "Express", "React", "Bootstrap"], color: "#a78bfa" },
            { label: "Frontend", items: ["HTML5", "CSS3", "Responsive", "UX"], color: "#4ade80" },
            { label: "Databases", items: ["MongoDB", "MySQL", "Schema Design", "Queries"], color: "#fb923c" },
          ].map((group, i) => (
            <FadeUp key={group.label} delay={i * 100}>
              <div className="card" style={{ textAlign: "center" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${group.color}22`, border: `1px solid ${group.color}44`, margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ width: 16, height: 16, borderRadius: "50%", background: group.color, display: "block" }} />
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: group.color, marginBottom: 8 }}>{group.label}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.8 }}>{group.items.join(" · ")}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== RESUME =====================
function Resume() {
  return (
    <section id="resume" style={{ background: "var(--bg2)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div className="section-label">03. Experience</div>
          <h2 className="section-title">Resume</h2>
          <div className="section-divider" />
          <p style={{ color: "var(--muted)", marginBottom: 48, maxWidth: 600 }}>
            A quick overview of my educational background, key projects, and technical journey.
          </p>
        </FadeUp>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          {/* Education */}
          <FadeUp delay={100}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--accent-glow)", border: "1px solid rgba(56,189,248,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🎓</div>
                <h3 style={{ fontFamily: "var(--sans)", fontWeight: 700, fontSize: 20, color: "var(--heading)" }}>Education</h3>
              </div>

              <div className="timeline-item">
                <span className="tag">2023 – 2025</span>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: "var(--heading)", margin: "10px 0 4px" }}>Master of Computer Applications</h4>
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)", marginBottom: 10 }}>Nirmala College, Muvattupuzha</div>
                <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7 }}>
                  Built a strong foundation in programming, software engineering, database systems, and computer networks. Strengthened problem-solving abilities and deepened understanding of modern computing concepts.
                </p>
              </div>

              <div className="timeline-item">
                <span className="tag">2020 – 2023</span>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: "var(--heading)", margin: "10px 0 4px" }}>Bachelor of  Computer Application (BCA)</h4>
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)", marginBottom: 10 }}>Swamy Saswathikananda College, Poothotta</div>
                <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7 }}>
                  Introduced to fundamental programming, algorithms, and data structures. Developed analytical thinking and technical reasoning skills that inspired advanced studies.
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Projects */}
          {/* Projects */}
          <FadeUp delay={200}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⚡</div>
                <h3 style={{ fontFamily: "var(--sans)", fontWeight: 700, fontSize: 20, color: "var(--heading)" }}>Projects</h3>
              </div>

              <div className="timeline-item">
                <span className="tag">2025</span>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: "var(--heading)", margin: "10px 0 4px" }}>Ecosphere – MERN Stack Platform</h4>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "#a78bfa", marginBottom: 10 }}>React.js · Node.js · Express.js · MongoDB</div>
                <ul style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.8, paddingLeft: 18 }}>
                  <li>Supported eco-friendly startups by improving product visibility and user engagement</li>
                  <li>Gathered user requirements and assisted in presenting solutions effectively</li>
                </ul>
              </div>

              <div className="timeline-item">
                <span className="tag">2024</span>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: "var(--heading)", margin: "10px 0 4px" }}>Driving School Management System</h4>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "#a78bfa", marginBottom: 10 }}>HTML · CSS · JavaScript</div>
                <ul style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.8, paddingLeft: 18 }}>
                  <li>Automated student enrollment and scheduling to improve customer experience</li>
                  <li>Enhanced communication between administrators and clients</li>
                </ul>
              </div>

              <div className="timeline-item">
                <span className="tag">2024</span>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: "var(--heading)", margin: "10px 0 4px" }}>Media Player – React.js</h4>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "#a78bfa", marginBottom: 10 }}>React.js</div>
                <ul style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.8, paddingLeft: 18 }}>
                  <li>Built a responsive user interface focusing on usability and interaction</li>
                  <li>Implemented CRUD operations for efficient data management</li>
                </ul>
              </div>
            </div>
          </FadeUp>
<FadeUp delay={200}>
          {/* Experience */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>💼</div>
                <h3 style={{ fontFamily: "var(--sans)", fontWeight: 700, fontSize: 20, color: "var(--heading)" }}>Experience</h3>
              </div>
          <div className="timeline-item">
  <span className="tag">4 Months</span>
  <h4>District Collector Intern</h4>
  <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)" }}>
    District Collectorate, Ernakulam
  </div>
  <ul>
    <li>Administrative coordination and interdepartmental communication</li>
    <li>Interacted with officials and public stakeholders</li>
    <li>Supported documentation, reporting, and data organization</li>
  </ul>
</div>
</FadeUp>
        </div>
      </div>
    </section>
  );
}

// ===================== PORTFOLIO =====================
const portfolioItems = [
  { title: "Ecosphere", filter: "projects", tech: ["React", "Node.js", "MongoDB"], desc: "Supported eco-friendly startups by improving product visibility and user engagement", emoji: "🌿" },
  { title: "Driving School Management System", filter: "projects", tech: ["HTML", "CSS", "JavaScript"], desc: "Automated student enrollment and scheduling to improve customer experience", emoji: "🚗" },
  { title: "Media Player", filter: "projects", tech: ["React.js"], desc: "Responsive media player with CRUD operations for efficient data management", emoji: "🎵" },

  // ── Certificates ──
 { title: "Appreciation Certificate", filter: "certificates", image: appreciationImg, tech: ["Recognition"], desc: "Certificate of appreciation for outstanding contribution.", emoji: "🏆" },
{ title: "Deloitte", filter: "certificates", image: deloitteImg, tech: ["Industry", "Training"], desc: "Deloitte virtual experience programme certificate.", emoji: "🏢" },
{ title: "Infopark", filter: "certificates", image: infoparl, tech: ["Tech Park", "Workshop"], desc: "Certificate from Infopark programme participation.", emoji: "🖥️" },
{ title: "Python for Data Science", filter: "certificates", image: pythonImg, tech: ["Python", "Data Science"], desc: "Certified completion of Python for Data Science course.", emoji: "🐍" },];

function Portfolio() {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? portfolioItems : portfolioItems.filter(p => p.filter === filter);

  return (
    <section id="portfolio" style={{ background: "var(--bg)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div className="section-label">04. Work</div>
          <h2 className="section-title">Portfolio</h2>
          <div className="section-divider" />
          <p style={{ color: "var(--muted)", marginBottom: 36, maxWidth: 600 }}>
            Showcasing academic and personal projects that reflect my passion for technology and problem-solving.
          </p>

          <div style={{ display: "flex", gap: 10, marginBottom: 40 }}>
            {["all", "projects", "certificates"].map(f => (
              <button key={f} className={`filter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
                {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </FadeUp>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
          {visible.map((item, i) => (
            <FadeUp key={item.title} delay={i * 120}>
              <div className="portfolio-item">
                <div style={{ background: "var(--surface)", aspectRatio: "16/10", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
                  <div style={{ fontSize: 64 }}>{item.emoji}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--muted)" }}>{item.tech.join(" · ")}</div>
                </div>
                <div className="portfolio-overlay">
                  <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                    {item.tech.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{item.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginBottom: 14 }}>{item.desc}</p>
{item.filter === "certificates" ? (
  
      <a
href={item.image}
    download={item.title}
    className="btn-outline"
    style={{ fontSize: 12, padding: "8px 20px" }}
  >
    Download ↓
  </a>
) : (
  <a
    href={item.link}
    target="_blank"
    rel="noopener noreferrer"
    className="btn-outline"
    style={{ fontSize: 12, padding: "8px 20px" }}
  >
    View on GitHub →
  </a>
)}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== SERVICES =====================
const services = [
  { icon: "💼", title: "Web Development", desc: "I create responsive websites and functional projects using full stack technologies including React, Node.js, and modern databases." },
  { icon: "🛠", title: "Support & Maintenance", desc: "I provide ongoing support for projects, helping with updates, troubleshooting issues, and making sure everything runs smoothly." },
  { icon: "🖥", title: "Hardware Services", desc: "I work with computer hardware to set up, troubleshoot, and enhance PCs, making sure everything performs reliably." },
];

function Services() {
  return (
    <section id="services" style={{ background: "var(--bg2)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div className="section-label">05. Services</div>
          <h2 className="section-title">What I Do</h2>
          <div className="section-divider" />
          <p style={{ color: "var(--muted)", marginBottom: 48, maxWidth: 600 }}>
            I help bring ideas to life — whether it's designing something cool, building projects, or making things look and work better.
          </p>
        </FadeUp>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
          {services.map((s, i) => (
            <FadeUp key={s.title} delay={i * 120}>
              <div className="card">
                <div className="service-icon" style={{ marginBottom: 20, fontSize: 26 }}>{s.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--heading)", marginBottom: 12 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== CONTACT =====================
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");

const handleSubmit = (e) => {
  e.preventDefault();

  emailjs.send(
    "service_jop6zvh",      // service id
    "template_ktvtr7z",     // template id
    {
      name: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message,

    },
    "nkK0rm1XwvAzuEpLo"
  )
  .then(() => {
    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });
  })
  .catch(() => {
    setStatus("error");
  });
};
  return (
    <section id="contact" style={{ background: "var(--bg)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div className="section-label">06. Contact</div>
          <h2 className="section-title">Get In Touch</h2>
          <div className="section-divider" />
          <p style={{ color: "var(--muted)", marginBottom: 48, maxWidth: 600 }}>
            Got a project in mind or need any help? Feel free to reach out — I'm always open to collaborating and answering questions.
          </p>
        </FadeUp>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 48 }}>
          <FadeUp delay={100}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { icon: "📍", label: "Address", value: "Thalayolaparambu, Kottayam, Kerala, India" },
                { icon: "📞", label: "Phone", value: "+91 9656237711" },
                { icon: "✉️", label: "Email", value: "aromalcaji123@gmail.com" },
              ].map(item => (
                <div key={item.label} className="card" style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 22 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", marginBottom: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 14, color: "var(--text)" }}>{item.value}</div>
                  </div>
                </div>
              ))}

              <div className="card" style={{ marginTop: 8 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", marginBottom: 14 }}>SOCIAL LINKS</div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {[
                    { label: "GitHub", href: "https://github.com/settings/profile" },
                    { label: "LinkedIn", href: "https://www.linkedin.com/in/aromalca/" },
                  ].map(s => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: 12, padding: "6px 14px" }}>
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={200}>
            <div className="card">
              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 6 }}>YOUR NAME</label>
                    <input className="contact-input" type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Doe" required />
                  </div>
                  <div>
                    <label style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 6 }}>YOUR EMAIL</label>
                    <input className="contact-input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="john@example.com" required />
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 6 }}>SUBJECT</label>
                  <input className="contact-input" type="text" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="Project Inquiry" required />
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 6 }}>MESSAGE</label>
                  <textarea className="contact-input" rows={6} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project..." required style={{ resize: "vertical" }} />
                </div>

                {status === "success" && <div style={{ color: "#4ade80", fontFamily: "var(--mono)", fontSize: 13, marginBottom: 16 }}>✓ Message sent successfully!</div>}
                {status === "error" && <div style={{ color: "#f87171", fontFamily: "var(--mono)", fontSize: 13, marginBottom: 16 }}>✗ Something went wrong. Please try again.</div>}

                <button type="submit" className="btn-primary" disabled={status === "loading"} style={{ width: "100%", justifyContent: "center" }}>
                  {status === "loading" ? "Sending..." : "Send Message →"}
                </button>
              </form>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// ===================== APP =====================
export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const sections = navItems.map(n => document.getElementById(n.id)).filter(Boolean);
      const scrollY = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (scrollY >= sections[i].offsetTop) { setActiveSection(sections[i].id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setSidebarOpen(false);
  };

  return (
    <>
      <style>{STYLES}</style>

      {/* Mobile Toggle */}
      <button className="mobile-menu-btn" onClick={() => setSidebarOpen(o => !o)} aria-label="Toggle menu">
        {sidebarOpen ? "✕" : "☰"}
      </button>

      {/* Sidebar Overlay */}
      <div className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        {/* Avatar */}
        <div style={{ textAlign: "center", padding: "0 24px 28px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", border: "2px solid var(--accent)", margin: "0 auto 12px", overflow: "hidden" }}>
  <img src={sideImg} alt="Aromal" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
</div>
          <div style={{ fontFamily: "var(--serif)", fontWeight: 700, fontSize: 16, color: "var(--heading)" }}>Aromal C A</div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--accent)", letterSpacing: "0.1em", marginTop: 4 }}>DEVELOPER · FREELANCER</div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "20px 0" }}>
          {navItems.map(item => (
            <a key={item.id} className={`nav-link ${activeSection === item.id ? "active" : ""}`} href={`#${item.id}`}  onClick={e => { e.preventDefault(); scrollTo(item.id); }}
>
              <span style={{ width: 20, textAlign: "center", fontSize: 14 }}>{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Social */}
        <div style={{ padding: "20px 24px", borderTop: "1px solid var(--border)", display: "flex", gap: 8, justifyContent: "center" }}>
          {[
            { href: "https://github.com/settings/profile", label: "GH" },
            { href: "https://www.linkedin.com/in/aromalca/", label: "LI" },
          ].map(s => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="social-icon" style={{ fontFamily: "var(--mono)", fontSize: 11, fontWeight: 700 }}>
              {s.label}
            </a>
          ))}
        </div>

        {/* Footer */}
        <div style={{ padding: "12px 24px", textAlign: "center" }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)" }}>© 2026 AROMAL</div>
        </div>
      </aside>

      {/* Main */}
      <main className="main-content">
        <Hero />
        <About />
        <Skills />
        <Resume />
        <Portfolio />
        <Services />
        <Contact />

        <footer style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", padding: "24px 60px", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--muted)" }}>
            © 2025 <span style={{ color: "var(--accent)" }}>Aromal C A</span> — All Rights Reserved
          </p>
        </footer>
      </main>
    </>
  );
}