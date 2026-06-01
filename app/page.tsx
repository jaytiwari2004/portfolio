"use client";
import { useState, useEffect } from "react";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ["home", "about", "skills", "experience", "projects", "certifications", "contact"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navLinks = ["About", "Skills", "Experience", "Projects", "Certifications", "Contact"];

  return (
    <div style={{ fontFamily: "'Sora', sans-serif", background: "#060b14", color: "#e2e8f0", minHeight: "100vh" }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0d1629; }
        ::-webkit-scrollbar-thumb { background: #3b82f6; border-radius: 2px; }
        ::selection { background: #1d4ed8; color: #fff; }

        .nav-link {
          font-size: 13px;
          font-weight: 500;
          color: #94a3b8;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: pointer;
          transition: color 0.2s;
          padding: 6px 0;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: #3b82f6;
          transition: width 0.3s;
        }
        .nav-link:hover, .nav-link.active { color: #fff; }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }

        .skill-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(59, 130, 246, 0.08);
          border: 1px solid rgba(59, 130, 246, 0.2);
          color: #93c5fd;
          font-size: 13px;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 999px;
          transition: all 0.2s;
        }
        .skill-pill:hover {
          background: rgba(59, 130, 246, 0.18);
          border-color: rgba(59, 130, 246, 0.5);
          color: #bfdbfe;
          transform: translateY(-1px);
        }

        .card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          transition: border-color 0.3s, transform 0.3s;
        }
        .card:hover {
          border-color: rgba(59, 130, 246, 0.3);
          transform: translateY(-4px);
        }

        .tag {
          display: inline-block;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.25);
          color: #a5b4fc;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 10px;
          border-radius: 999px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .cert-badge {
          background: rgba(16, 185, 129, 0.07);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 12px;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 14px;
          transition: all 0.2s;
        }
        .cert-badge:hover {
          background: rgba(16, 185, 129, 0.12);
          border-color: rgba(16, 185, 129, 0.4);
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #3b82f6;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          padding: 12px 28px;
          border-radius: 8px;
          cursor: pointer;
          border: none;
          transition: background 0.2s, transform 0.15s;
          letter-spacing: 0.02em;
          text-decoration: none;
        }
        .btn-primary:hover { background: #2563eb; transform: translateY(-1px); }

        .btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: #93c5fd;
          font-size: 14px;
          font-weight: 600;
          padding: 12px 28px;
          border-radius: 8px;
          border: 1.5px solid rgba(59,130,246,0.4);
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.02em;
          text-decoration: none;
        }
        .btn-outline:hover { background: rgba(59,130,246,0.1); border-color: #3b82f6; color: #bfdbfe; transform: translateY(-1px); }

        .section-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #3b82f6;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          font-weight: 500;
        }

        .timeline-line {
          position: absolute;
          left: 20px;
          top: 40px;
          bottom: 0;
          width: 1px;
          background: linear-gradient(to bottom, rgba(59,130,246,0.4), transparent);
        }

        .dot {
          width: 10px; height: 10px;
          background: #3b82f6;
          border-radius: 50%;
          border: 2px solid #060b14;
          box-shadow: 0 0 0 3px rgba(59,130,246,0.2);
          flex-shrink: 0;
        }

        .glow-text {
          background: linear-gradient(135deg, #ffffff 0%, #93c5fd 50%, #6366f1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        @media (max-width: 768px) {
          .mobile-menu {
            position: fixed; top: 64px; left: 0; right: 0;
            background: rgba(6, 11, 20, 0.98);
            border-bottom: 1px solid rgba(255,255,255,0.07);
            padding: 20px 24px;
            z-index: 99;
            backdrop-filter: blur(20px);
          }
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(6,11,20,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        transition: "all 0.3s",
        padding: "0 24px",
        height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <div onClick={() => scrollTo("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, background: "#3b82f6", borderRadius: 9,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 16, color: "#fff"
          }}>AT</div>
          <span style={{ fontWeight: 700, fontSize: 16, color: "#fff", letterSpacing: "-0.02em" }}>Abhishek Tiwari</span>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="desktop-nav">
          {navLinks.map(link => (
            <span
              key={link}
              className={`nav-link ${activeSection === link.toLowerCase() ? "active" : ""}`}
              onClick={() => scrollTo(link.toLowerCase())}
            >{link}</span>
          ))}
          <a href="mailto:Jaytiwari55798@gmail.com" className="btn-primary" style={{ padding: "8px 18px", fontSize: 12, marginLeft: 8 }}>
            Hire Me →
          </a>
        </div>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          background: "none", border: "none", cursor: "pointer", color: "#e2e8f0",
          fontSize: 24, display: "none"
        }} className="hamburger" aria-label="Toggle menu">
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map(link => (
            <div key={link} onClick={() => scrollTo(link.toLowerCase())} style={{
              padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)",
              cursor: "pointer", color: "#94a3b8", fontSize: 14, fontWeight: 500
            }}>{link}</div>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "0 24px", maxWidth: 1100, margin: "0 auto", position: "relative",
        paddingTop: 80
      }}>
        {/* Background glow */}
        <div style={{
          position: "absolute", top: "20%", right: "10%",
          width: 400, height: 400,
          background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
          pointerEvents: "none", borderRadius: "50%"
        }} />

        <div style={{ maxWidth: 700 }}>
          <div className="section-label" style={{ marginBottom: 20 }}>// Hello, World</div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 24, letterSpacing: "-0.03em" }}>
            <span className="glow-text">Full Stack</span>
            <br />Developer
          </h1>
          <p style={{ fontSize: 18, color: "#64748b", lineHeight: 1.7, marginBottom: 36, maxWidth: 520 }}>
            B.Tech CSE (Cyber Security) student at Oriental College of Technology, Bhopal. Building scalable Java & Spring Boot backends with intuitive React frontends.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 52 }}>
            <a href="mailto:Jaytiwari55798@gmail.com" className="btn-primary">Get In Touch →</a>
            <a href="https://github.com/jaytiwari2004" target="_blank" rel="noreferrer" className="btn-outline">GitHub ↗</a>
          </div>

          {/* Quick Stats */}
          <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
            {[["3+", "Internships"], ["2+", "Projects"], ["5", "Certifications"], ["7.5", "CGPA"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>{n}</div>
                <div style={{ fontSize: 12, color: "#475569", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "#334155", fontSize: 11, letterSpacing: "0.1em" }}>
          <span style={{ textTransform: "uppercase" }}>Scroll</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #334155, transparent)" }} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div className="section-label" style={{ marginBottom: 12 }}>// 01. About</div>
        <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 48, letterSpacing: "-0.02em" }}>Who I Am</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          <div className="card" style={{ padding: 32 }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>🎓</div>
            <h3 style={{ fontWeight: 700, marginBottom: 10, fontSize: 18 }}>Education</h3>
            <p style={{ color: "#64748b", lineHeight: 1.7, fontSize: 14 }}>
              B.Tech in CSE (Cyber Security) at Oriental College of Technology, Bhopal — CGPA 7.5, graduating June 2026.
            </p>
          </div>
          <div className="card" style={{ padding: 32 }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>💻</div>
            <h3 style={{ fontWeight: 700, marginBottom: 10, fontSize: 18 }}>Focus Area</h3>
            <p style={{ color: "#64748b", lineHeight: 1.7, fontSize: 14 }}>
              Passionate about building production-grade backend systems with Spring Boot & REST APIs, paired with clean React interfaces.
            </p>
          </div>
          <div className="card" style={{ padding: 32 }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>🔐</div>
            <h3 style={{ fontWeight: 700, marginBottom: 10, fontSize: 18 }}>Cybersecurity</h3>
            <p style={{ color: "#64748b", lineHeight: 1.7, fontSize: 14 }}>
              Cisco-certified in Cybersecurity, CyberOps & CCNA — bridging the gap between secure architecture and modern development.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div className="section-label" style={{ marginBottom: 12 }}>// 02. Skills</div>
        <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 48, letterSpacing: "-0.02em" }}>Tech Stack</h2>

        {[
          {
            label: "Backend", color: "#3b82f6",
            items: ["Java", "Spring Boot", "Spring Core", "Hibernate", "REST APIs", "JPA", "Maven", "Tomcat"]
          },
          {
            label: "Frontend & Web", color: "#6366f1",
            items: ["HTML", "CSS", "JavaScript", "React", "Next.js"]
          },
          {
            label: "Database", color: "#10b981",
            items: ["MySQL", "H2", "MongoDB", "SQL"]
          },
          {
            label: "Tools & DevOps", color: "#f59e0b",
            items: ["Git", "Postman", "Maven", "Tomcat"]
          },
          {
            label: "Core CS", color: "#ec4899",
            items: ["Data Structures & Algorithms", "OOP", "Networking", "Cyber Security"]
          },
        ].map(({ label, color, items }) => (
          <div key={label} style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14, fontFamily: "'JetBrains Mono', monospace" }}>{label}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {items.map(skill => (
                <span key={skill} className="skill-pill">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div className="section-label" style={{ marginBottom: 12 }}>// 03. Experience</div>
        <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 48, letterSpacing: "-0.02em" }}>Work Experience</h2>

        <div style={{ position: "relative", paddingLeft: 48 }}>
          <div className="timeline-line" />

          {[
            {
              role: "Full Stack Developer Intern",
              company: "Webintegratorz Technologies",
              location: "Indore",
              period: "Sep 2025 – Dec 2025",
              desc: ["Worked on both frontend and backend tasks while learning full-stack development.", "Contributed to Java-based backend modules and built responsive web interfaces using HTML, CSS, and JavaScript."],
              color: "#3b82f6"
            },
            {
              role: "Virtual Intern (Java & Backend)",
              company: "ShadowFox",
              location: "Remote",
              period: "Dec 2024 – Feb 2025",
              desc: ["Completed virtual internship focused on Java and backend development tasks.", "Worked on beginner to advanced-level projects to strengthen practical skills."],
              color: "#6366f1"
            },
            {
              role: "Intern",
              company: "All India IT Association",
              location: "India",
              period: "2024",
              desc: ["Completed an internship focused on enhancing technical and professional skills through IT-based projects and learning modules."],
              color: "#10b981"
            },
          ].map((exp, i) => (
            <div key={i} style={{ display: "flex", gap: 20, marginBottom: 40, position: "relative" }}>
              <div className="dot" style={{ marginTop: 6, background: exp.color }} />
              <div className="card" style={{ padding: 28, flex: 1 }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: "#f1f5f9", marginBottom: 4 }}>{exp.role}</h3>
                    <span style={{ color: exp.color, fontSize: 14, fontWeight: 600 }}>{exp.company}</span>
                    <span style={{ color: "#475569", fontSize: 13, marginLeft: 8 }}>· {exp.location}</span>
                  </div>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
                    color: "#475569", background: "rgba(255,255,255,0.04)",
                    padding: "4px 10px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.07)",
                    alignSelf: "flex-start"
                  }}>{exp.period}</span>
                </div>
                <ul style={{ paddingLeft: 16, color: "#64748b", fontSize: 14, lineHeight: 1.8 }}>
                  {exp.desc.map((d, j) => <li key={j}>{d}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div className="section-label" style={{ marginBottom: 12 }}>// 04. Projects</div>
        <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 48, letterSpacing: "-0.02em" }}>Featured Projects</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {[
            {
              name: "HomeServo",
              sub: "Full Stack Service Booking Platform",
              status: "In Progress",
              statusColor: "#f59e0b",
              desc: "A web application allowing users to book home services (plumbers, electricians, gasmen) directly from home.",
              stack: ["Spring Boot", "REST APIs", "MySQL", "React"],
              icon: "🏠"
            },
            {
              name: "Mini Bazar",
              sub: "Full Stack Web Application",
              status: "Completed",
              statusColor: "#10b981",
              desc: "Complete e-commerce backend using Spring Boot for product management and APIs, with a React-based interactive frontend.",
              stack: ["Spring Boot", "React", "H2 Database", "Postman"],
              icon: "🛒"
            }
          ].map(proj => (
            <div key={proj.name} className="card" style={{ padding: 32 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div style={{ fontSize: 36 }}>{proj.icon}</div>
                <span style={{
                  background: `${proj.statusColor}18`,
                  border: `1px solid ${proj.statusColor}40`,
                  color: proj.statusColor,
                  fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 999,
                  letterSpacing: "0.06em", textTransform: "uppercase"
                }}>{proj.status}</span>
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4, letterSpacing: "-0.01em" }}>{proj.name}</h3>
              <p style={{ fontSize: 13, color: "#475569", marginBottom: 14, fontWeight: 500 }}>{proj.sub}</p>
              <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>{proj.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {proj.stack.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div className="section-label" style={{ marginBottom: 12 }}>// 05. Certifications</div>
        <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 48, letterSpacing: "-0.02em" }}>Certificates</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {[
            { name: "Introduction to Cybersecurity", issuer: "Cisco", icon: "🔐" },
            { name: "CyberOps Associate", issuer: "Cisco", icon: "🛡️" },
            { name: "CCNA", issuer: "Cisco", icon: "🌐" },
            { name: "SQL", issuer: "Online Platform", icon: "🗄️" },
            { name: "Java Programming", issuer: "Online Platform", icon: "☕" },
          ].map(cert => (
            <div key={cert.name} className="cert-badge">
              <div style={{ fontSize: 28 }}>{cert.icon}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#e2e8f0" }}>{cert.name}</div>
                <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>{cert.issuer}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(59,130,246,0.06) 0%, rgba(99,102,241,0.06) 100%)",
          border: "1px solid rgba(59,130,246,0.15)",
          borderRadius: 24, padding: "64px 48px", textAlign: "center"
        }}>
          <div className="section-label" style={{ marginBottom: 16 }}>// 06. Contact</div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: 20, letterSpacing: "-0.02em" }}>Let's Build Something Together</h2>
          <p style={{ color: "#64748b", fontSize: 16, lineHeight: 1.7, marginBottom: 40, maxWidth: 500, margin: "0 auto 40px" }}>
            Open to full-time roles, internships, and freelance projects. Let's connect and create something great.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:Jaytiwari55798@gmail.com" className="btn-primary">
              ✉ Jaytiwari55798@gmail.com
            </a>
            <a href="https://linkedin.com/in/abhishek-tiwari" target="_blank" rel="noreferrer" className="btn-outline">
              LinkedIn ↗
            </a>
            <a href="https://github.com/jaytiwari2004" target="_blank" rel="noreferrer" className="btn-outline">
              GitHub ↗
            </a>
          </div>
          <div style={{ marginTop: 24, fontSize: 14, color: "#334155" }}>📞 8109470520</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "32px 24px", textAlign: "center", color: "#334155", fontSize: 13 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          Designed & Built by <span style={{ color: "#3b82f6" }}>Abhishek Tiwari</span> · {new Date().getFullYear()}
        </span>
      </footer>
    </div>
  );
}