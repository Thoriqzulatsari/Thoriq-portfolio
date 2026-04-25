// Portfolio components
const { useState, useEffect, useRef } = React;

// =========================================
// Inline SVG icons (original, simple geometry)
// =========================================
const Icon = {
  github: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M9 19c-4 1.5-4-2-6-2.5"/><path d="M15 22v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22"/></svg>,
  linkedin: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><rect x="2" y="2" width="20" height="20" rx="4"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 1 1 4 0v4M11 13v4"/></svg>,
  mail: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  download: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M12 4v12m0 0 4-4m-4 4-4-4M4 20h16"/></svg>,
  arrow: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M5 12h14m-6-6 6 6-6 6"/></svg>,
  external: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M14 5h5v5M19 5l-9 9M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4"/></svg>,
  shield: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M12 3 4 6v6c0 4.5 3.4 8.5 8 9 4.6-.5 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>,
  bug: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><rect x="7" y="8" width="10" height="12" rx="5"/><path d="M12 8V5m-3 3-2-2m8 2 2-2M5 13H3m18 0h-2M5 19H3m18 0h-2M9 4l1 1m4-1-1 1"/></svg>,
  network: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v3M12 10l-5.5 7M12 10l5.5 7"/></svg>,
  layers: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5M3 18l9 5 9-5"/></svg>,
  spark: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z"/></svg>,
  terminal: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>,
  code: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4 10 20"/></svg>,
  cube: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z"/><path d="m3 8 9 5 9-5M12 13v10"/></svg>,
  py: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M9 4h6a3 3 0 0 1 3 3v4H9a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-3"/><circle cx="10.5" cy="6.5" r=".6" fill="currentColor"/><circle cx="13.5" cy="17.5" r=".6" fill="currentColor"/></svg>,
  php: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><ellipse cx="12" cy="12" rx="10" ry="6"/><path d="M7 9v6m0-3h2a1.5 1.5 0 0 0 0-3H7Zm10-3v6m0-3h2a1.5 1.5 0 0 0 0-3h-2Zm-5 0v6m0-3h-1m1 0h2"/></svg>,
  laravel: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="m3 7 4-2 4 2v5l-4 2-4-2V7Zm8 5 4-2 4 2v5l-4 2-4-2v-5Z"/><path d="M7 5v5l4 2M15 10l-4 2"/></svg>,
  html: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M5 3h14l-1.5 17L12 22l-5.5-2L5 3Z"/><path d="M9 8h6l-.4 4H9.5l.2 3 2.3.7 2.4-.7.2-2"/></svg>,
  css: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M5 3h14l-1.5 17L12 22l-5.5-2L5 3Z"/><path d="M9.2 8H15l-.3 3-5.4.1.2 2.5 4.6 1.4 1-3"/></svg>,
  js: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M10 10v6a1.5 1.5 0 0 1-3 0M14 16c0 1 1 1.5 2 1.5s2-.5 2-1.5-1-1.3-2-1.7-2-.7-2-1.7 1-1.5 2-1.5 2 .5 2 1.5"/></svg>,
  linux: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M9 4c-2 1-2 4-1 7s-3 5-3 8c0 2 2 3 4 3h6c2 0 4-1 4-3 0-3-4-5-3-8s1-6-1-7-4 0-6 0Z"/><circle cx="10" cy="10" r=".7" fill="currentColor"/><circle cx="14" cy="10" r=".7" fill="currentColor"/></svg>,
  burp: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M12 3v6m0 0a4 4 0 1 0 4 4M12 9a4 4 0 0 1 4 4m-8 0a4 4 0 0 0 4 4"/><circle cx="12" cy="13" r="1.4" fill="currentColor"/></svg>,
  wave: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M3 12h2l2-7 4 14 3-10 2 5h5"/></svg>,
};

// =========================================
// Reveal-on-scroll wrapper
// =========================================
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setTimeout(() => setShown(true), delay);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

// =========================================
// Background: orbs + grid
// =========================================
function Background({ orbCount = 4 }) {
  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 bg-deep">
      <div className="absolute inset-0 grid-lines"></div>
      {orbCount >= 1 && <div className="orb orb-cyan float-slow" style={{width: 520, height: 520, top: "-8%", left: "-6%"}}></div>}
      {orbCount >= 2 && <div className="orb orb-violet float-med" style={{width: 620, height: 620, top: "10%", right: "-12%"}}></div>}
      {orbCount >= 3 && <div className="orb orb-pink float-fast" style={{width: 460, height: 460, top: "55%", left: "20%", opacity: 0.35}}></div>}
      {orbCount >= 4 && <div className="orb orb-cyan float-med" style={{width: 380, height: 380, bottom: "-6%", right: "10%", opacity: 0.4}}></div>}
    </div>
  );
}

// =========================================
// Cursor glow
// =========================================
function CursorGlow({ enabled }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    let raf;
    let tx = 0, ty = 0, x = 0, y = 0;
    const move = (e) => { tx = e.clientX; ty = e.clientY; };
    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, [enabled]);
  if (!enabled) return null;
  return <div ref={ref} className="cursor-glow"></div>;
}

// =========================================
// Nav
// =========================================
function Nav() {
  return (
    <nav className="nav-pill">
      <div className="brand"><span className="brand-dot"></span>TZA</div>
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#experience">Experience</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}

// =========================================
// Hero
// =========================================
function Hero({ accent }) {
  return (
    <section className="section pt-[180px] md:pt-[200px] pb-[60px]" id="hero">
      <div className="container-x relative">
        <Reveal>
          <div className="flex items-center gap-3 mb-8">
            <span className="eyebrow"><span className="dot"></span>Available for opportunities</span>
            <span className="eyebrow font-mono" style={{color: "rgba(220,232,250,0.7)"}}>Bekasi · ID</span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="name-xl glow-text">
            THORIQ ZUL<br/>ATSARI<span style={{color: accent}}>.</span>
          </h1>
        </Reveal>

        <div className="grid md:grid-cols-12 gap-10 mt-10 items-end">
          <div className="md:col-span-7">
            <Reveal delay={220}>
              <p className="font-mono text-[13px] tracking-[0.18em] uppercase mb-4" style={{color: "rgba(180, 220, 255, 0.7)"}}>
                Cyber Security Enthusiast<span style={{margin: "0 10px", color: accent}}>/</span>
                Web Developer<span style={{margin: "0 10px", color: accent}}>/</span>
                CTF Player
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p className="text-[19px] md:text-[21px] leading-[1.55]" style={{color: "rgba(220, 230, 248, 0.78)", maxWidth: 560}}>
                I build secure systems, analyze vulnerabilities, and craft modern web applications — at the intersection of offensive security and product engineering.
              </p>
            </Reveal>
            <Reveal delay={380}>
              <div className="flex flex-wrap gap-3 mt-9">
                <a href="#projects" className="btn-primary">
                  <span>View Projects</span>
                  <Icon.arrow width="16" height="16"/>
                </a>
                <a href="#" className="btn-ghost" onClick={(e)=>e.preventDefault()}>
                  <Icon.download width="16" height="16"/>
                  <span>Download CV</span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={420}>
              <div className="glass p-6 relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full" style={{background: `radial-gradient(circle, ${accent}33, transparent 70%)`}}></div>
                <div className="flex items-center justify-between mb-5">
                  <div className="font-mono text-[11px] tracking-[0.18em] uppercase" style={{color: "rgba(180,220,255,0.7)"}}>~/whoami</div>
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{background: "#ff5f57"}}></span>
                    <span className="w-2 h-2 rounded-full" style={{background: "#febc2e"}}></span>
                    <span className="w-2 h-2 rounded-full" style={{background: "#28c840"}}></span>
                  </div>
                </div>
                <div className="font-mono text-[13px] leading-[1.7] space-y-1">
                  <div><span style={{color: accent}}>$</span> <span style={{color: "rgba(220,230,250,0.55)"}}>cat</span> profile.json</div>
                  <div style={{color: "rgba(220,230,250,0.85)"}}>{"{"}</div>
                  <div className="pl-4"><span style={{color: "#9bd1ff"}}>"role"</span>: <span style={{color: "#c8b5ff"}}>"Security Engineer"</span>,</div>
                  <div className="pl-4"><span style={{color: "#9bd1ff"}}>"focus"</span>: [<span style={{color: "#c8b5ff"}}>"red-team"</span>, <span style={{color: "#c8b5ff"}}>"webapp"</span>],</div>
                  <div className="pl-4"><span style={{color: "#9bd1ff"}}>"stack"</span>: <span style={{color: "#c8b5ff"}}>"Python · Laravel"</span>,</div>
                  <div className="pl-4"><span style={{color: "#9bd1ff"}}>"ctf_rank"</span>: <span style={{color: "#a6f0c0"}}>"top 5%"</span></div>
                  <div style={{color: "rgba(220,230,250,0.85)"}}>{"}"}</div>
                  <div className="pt-2"><span style={{color: accent}}>$</span> <span className="inline-block w-2 h-4 align-middle" style={{background: accent, animation: "pulse 1s infinite"}}></span></div>
                </div>
                <div className="grid grid-cols-3 gap-3 mt-6 pt-6" style={{borderTop: "1px solid rgba(255,255,255,0.06)"}}>
                  <div><div className="stat-num">14+</div><div className="font-mono text-[10.5px] uppercase tracking-[0.12em]" style={{color: "rgba(180,200,230,0.55)"}}>CTFs</div></div>
                  <div><div className="stat-num">20+</div><div className="font-mono text-[10.5px] uppercase tracking-[0.12em]" style={{color: "rgba(180,200,230,0.55)"}}>Projects</div></div>
                  <div><div className="stat-num">3</div><div className="font-mono text-[10.5px] uppercase tracking-[0.12em]" style={{color: "rgba(180,200,230,0.55)"}}>Internships</div></div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <Reveal delay={600}>
          <div className="mt-20 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase" style={{color: "rgba(180,200,230,0.45)"}}>
            <span className="w-12 h-px" style={{background: "linear-gradient(90deg, rgba(180,220,255,0.4), transparent)"}}></span>
            scroll to explore
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// =========================================
// Tech Stack
// =========================================
function TechStack() {
  const items = [
    {name: "HTML5", icon: <Icon.html width="22" height="22"/>},
    {name: "CSS3", icon: <Icon.css width="22" height="22"/>},
    {name: "JavaScript", icon: <Icon.js width="22" height="22"/>},
    {name: "Python", icon: <Icon.py width="22" height="22"/>},
    {name: "PHP", icon: <Icon.php width="22" height="22"/>},
    {name: "Laravel", icon: <Icon.laravel width="22" height="22"/>},
    {name: "Networking", icon: <Icon.network width="22" height="22"/>},
    {name: "CyberSec", icon: <Icon.shield width="22" height="22"/>},
  ];
  return (
    <section className="section py-20" id="stack">
      <div className="container-x">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
            <div>
              <span className="eyebrow"><span className="dot"></span>Tech stack · 01</span>
              <h2 className="h-section"><span className="grad">Tools of the trade</span></h2>
            </div>
            <p className="lead">A working set across web, scripting, and security — chosen to ship and to break, in equal measure.</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {items.map((it, i) => (
            <Reveal key={it.name} delay={i * 60}>
              <div className="glass glow-card tech-tile relative">
                <div className="card-glow"></div>
                <div className="tech-icon" style={{color: "rgba(200, 230, 255, 0.92)"}}>{it.icon}</div>
                <div className="tech-name">{it.name}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// =========================================
// About
// =========================================
function About() {
  return (
    <section className="section" id="about">
      <div className="container-x">
        <div className="grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <Reveal>
              <span className="eyebrow"><span className="dot"></span>About · 02</span>
              <h2 className="h-section"><span className="grad">Engineer by craft, hacker by curiosity.</span></h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={120}>
              <div className="glass p-8 md:p-10 relative">
                <p className="text-[18px] leading-[1.65]" style={{color: "rgba(228, 236, 252, 0.82)"}}>
                  I'm a cybersecurity-focused student with hands-on experience in <em style={{color: "#cfe6ff", fontStyle: "normal"}}>networking</em>, <em style={{color: "#cfe6ff", fontStyle: "normal"}}>ethical hacking</em>, and <em style={{color: "#cfe6ff", fontStyle: "normal"}}>system development</em>. I move between offensive and defensive sides — auditing web apps, mapping infrastructure, and shipping production-ready software when the find demands a fix.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8 pt-8" style={{borderTop: "1px solid rgba(255,255,255,0.06)"}}>
                  {[
                    {k: "Focus", v: "AppSec · Web · Networking"},
                    {k: "Currently", v: "Studying & researching"},
                    {k: "Languages", v: "EN · ID"},
                    {k: "CTF Teams", v: "Active competitor"},
                  ].map(d => (
                    <div key={d.k}>
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] mb-1.5" style={{color: "rgba(180,200,230,0.5)"}}>{d.k}</div>
                      <div className="text-[14.5px]" style={{color: "rgba(220,230,250,0.92)"}}>{d.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================
// Projects
// =========================================
function Projects() {
  const projects = [
    {
      n: "01",
      title: "AI-Powered Cyber Security Audit Platform",
      desc: "End-to-end audit dashboard that ingests scan output, classifies findings with an LLM-backed analyzer, and produces remediation plans for engineering teams.",
      tags: ["Laravel", "Python", "OpenAI", "Postgres"],
      icon: <Icon.shield width="22" height="22"/>,
      featured: true,
    },
    {
      n: "02",
      title: "Malware Detection System",
      desc: "Static + behavioral analysis pipeline that fingerprints suspicious binaries and scores them against a curated threat-intel set in near real time.",
      tags: ["Python", "YARA", "Sklearn"],
      icon: <Icon.bug width="22" height="22"/>,
    },
    {
      n: "03",
      title: "Network Topology Design",
      desc: "Resilient multi-VLAN topology with redundant gateways, IDS placement, and segmented IoT — documented end-to-end with failure-mode analysis.",
      tags: ["Cisco", "OSPF", "VLAN", "IDS"],
      icon: <Icon.network width="22" height="22"/>,
    },
    {
      n: "04",
      title: "PUSH Management System",
      desc: "Internal management platform for distributing tasks, tracking SLAs, and surfacing operational health across teams via a single glass dashboard.",
      tags: ["Laravel", "MySQL", "TailwindCSS"],
      icon: <Icon.layers width="22" height="22"/>,
    },
  ];
  return (
    <section className="section" id="projects">
      <div className="container-x">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <span className="eyebrow"><span className="dot"></span>Selected work · 03</span>
              <h2 className="h-section"><span className="grad">Things I've built<br/>and broken.</span></h2>
            </div>
            <p className="lead">Four projects, picked for what they say about how I think — security as a system property, not a checkbox.</p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.n} delay={i * 80} className={p.featured ? "md:col-span-2" : ""}>
              <article className={`glass glow-card p-6 md:p-7 relative h-full flex ${p.featured ? "md:flex-row flex-col gap-7" : "flex-col gap-6"}`}>
                <div className="card-glow"></div>
                <div className={p.featured ? "md:w-[44%] flex-shrink-0" : ""}>
                  <div className="proj-placeholder">
                    <div className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.18em] uppercase" style={{color: "rgba(200, 230, 255, 0.5)"}}>{p.n} / project</div>
                    <div className="absolute bottom-3 right-3 w-9 h-9 glass-soft flex items-center justify-center" style={{borderRadius: 10, color: "rgba(200, 230, 255, 0.92)"}}>{p.icon}</div>
                    <div className="ph-label">// preview placeholder</div>
                  </div>
                </div>
                <div className="flex-1 flex flex-col">
                  <h3 className="font-display text-[22px] md:text-[26px] leading-[1.15] mb-3" style={{color: "#f4f7ff", letterSpacing: "-0.015em"}}>{p.title}</h3>
                  <p className="text-[15px] leading-[1.6] mb-5" style={{color: "rgba(220, 230, 250, 0.65)"}}>{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map(t => <span key={t} className="chip">{t}</span>)}
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <a href="#" onClick={(e)=>e.preventDefault()} className="inline-flex items-center gap-2 text-[14px] font-medium group" style={{color: "rgba(200, 230, 255, 0.95)"}}>
                      <span>View Details</span>
                      <Icon.arrow width="14" height="14" style={{transition: "transform 0.25s"}}/>
                    </a>
                    <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{color: "rgba(180,200,230,0.4)"}}>{p.featured ? "featured" : "case study"}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// =========================================
// Experience timeline
// =========================================
function Experience() {
  const items = [
    {
      role: "Graphic Designer",
      org: "Memora Studio",
      period: "2024 — Present",
      desc: "Crafted brand systems, marketing collateral, and motion-leaning visual identities for studio clients across SE Asia.",
      tags: ["Branding", "Visual ID"],
    },
    {
      role: "UI/UX Leader Intern",
      org: "GasGawe",
      period: "2024",
      desc: "Led product design for a service-marketplace MVP — interviewed users, owned the flow library, and shipped a unified design system to the build team.",
      tags: ["Product", "Design Systems"],
    },
    {
      role: "Intern",
      org: "Bapenda Bekasi",
      period: "2023",
      desc: "Worked alongside the IT team on internal tooling and process documentation, with light exposure to network operations.",
      tags: ["Government", "Tooling"],
    },
  ];
  return (
    <section className="section" id="experience">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <span className="eyebrow"><span className="dot"></span>Experience · 04</span>
            <h2 className="h-section"><span className="grad">A path through design, product, and security.</span></h2>
          </div>
        </Reveal>
        <div className="relative">
          <div className="tl-line"></div>
          <div className="space-y-5">
            {items.map((it, i) => (
              <Reveal key={it.org} delay={i * 100}>
                <div className="relative pl-16">
                  <div className="tl-dot"></div>
                  <div className="glass glow-card p-6 md:p-7 relative">
                    <div className="card-glow"></div>
                    <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                      <div>
                        <div className="font-display text-[22px] leading-[1.2]" style={{color: "#f4f7ff", letterSpacing: "-0.015em"}}>{it.role}</div>
                        <div className="text-[14px] mt-1" style={{color: "rgba(180, 220, 255, 0.85)"}}>{it.org}</div>
                      </div>
                      <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{color: "rgba(180,200,230,0.55)"}}>{it.period}</span>
                    </div>
                    <p className="text-[14.5px] leading-[1.6] mb-4" style={{color: "rgba(220, 230, 250, 0.65)"}}>{it.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {it.tags.map(t => <span key={t} className="chip">{t}</span>)}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================
// Skills
// =========================================
function Skills() {
  const skills = [
    {name: "Networking", icon: <Icon.network width="14" height="14"/>},
    {name: "Cyber Security", icon: <Icon.shield width="14" height="14"/>},
    {name: "Web Development", icon: <Icon.code width="14" height="14"/>},
    {name: "Python", icon: <Icon.py width="14" height="14"/>},
    {name: "Linux", icon: <Icon.linux width="14" height="14"/>},
    {name: "Burp Suite", icon: <Icon.burp width="14" height="14"/>},
    {name: "Wireshark", icon: <Icon.wave width="14" height="14"/>},
  ];
  return (
    <section className="section" id="skills">
      <div className="container-x">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <span className="eyebrow"><span className="dot"></span>Skills · 05</span>
            <h2 className="h-section"><span className="grad">Areas I work in daily.</span></h2>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="glass-strong p-8 md:p-10 relative overflow-hidden">
            <div className="absolute -top-24 -left-24 w-72 h-72 orb orb-cyan" style={{opacity: 0.25}}></div>
            <div className="absolute -bottom-24 -right-24 w-72 h-72 orb orb-violet" style={{opacity: 0.25}}></div>
            <div className="relative flex flex-wrap gap-3">
              {skills.map(s => (
                <span key={s.name} className="badge">
                  <span className="pulse"></span>
                  <span style={{color: "rgba(180, 220, 255, 0.78)"}}>{s.icon}</span>
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// =========================================
// Contact
// =========================================
function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container-x">
        <Reveal>
          <div className="glass-strong p-10 md:p-16 relative overflow-hidden text-center">
            <div className="absolute inset-0" style={{background: "radial-gradient(ellipse at 50% 0%, rgba(120,200,255,0.18), transparent 60%)"}}></div>
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] orb orb-violet" style={{opacity: 0.3}}></div>
            <div className="relative">
              <span className="eyebrow"><span className="dot"></span>Contact · 06</span>
              <h2 className="h-section mt-4"><span className="grad">Let's build<br/>something resilient.</span></h2>
              <p className="lead mx-auto mt-4">Open to internships, collaborations, and CTF teamups. The fastest route is email.</p>

              <a href="mailto:thoriqatsari@gmail.com" className="inline-flex items-center gap-3 mt-10 group">
                <span className="font-display text-[28px] md:text-[40px]" style={{color: "#f4f7ff", letterSpacing: "-0.02em"}}>thoriqatsari@gmail.com</span>
                <span className="w-10 h-10 glass-soft flex items-center justify-center" style={{borderRadius: 12, color: "rgba(200,230,255,0.95)"}}>
                  <Icon.arrow width="16" height="16"/>
                </span>
              </a>

              <div className="mt-10 flex justify-center">
                <a href="#" onClick={(e)=>e.preventDefault()} className="btn-ghost">
                  <Icon.linkedin width="16" height="16"/>
                  <span>Connect on LinkedIn</span>
                  <Icon.external width="13" height="13" style={{opacity: 0.6}}/>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// =========================================
// Footer
// =========================================
function Footer() {
  return (
    <footer className="relative pb-10 pt-6">
      <div className="container-x">
        <div className="glass-soft px-6 py-5 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <span className="brand-dot" style={{display: "inline-block", width: 8, height: 8, borderRadius: 2, background: "linear-gradient(135deg, oklch(0.85 0.15 200), oklch(0.7 0.22 290))"}}></span>
            <span className="font-display text-[14px]" style={{color: "#f4f7ff"}}>Thoriq Zul Atsari</span>
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{color: "rgba(180,200,230,0.4)"}}>Portfolio · v1</span>
          </div>
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{color: "rgba(180,200,230,0.5)"}}>
            © 2026 — Crafted with care
          </div>
        </div>
      </div>
    </footer>
  );
}

// Export to window
Object.assign(window, {
  Background, CursorGlow, Nav, Hero, TechStack, About, Projects, Experience, Skills, Contact, Footer, Reveal, Icon,
});
