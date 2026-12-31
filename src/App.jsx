import { useEffect, useRef, useState } from "react";
import { MotionConfig, animate, motion, useInView, useScroll, useSpring } from "framer-motion";
import {
  FiArrowUpRight,
  FiAlertCircle,
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiCpu,
  FiDownload,
  FiFolder,
  FiGitBranch,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMenu,
  FiMoon,
  FiSend,
  FiStar,
  FiSun,
  FiX,
} from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { about, certificates, journey, profile, projects, skills, stats } from "./data";

const EASE = [0.22, 1, 0.36, 1];
const YEAR = new Date().getFullYear();
const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: EASE },
};

const NAV = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["journey", "Journey"],
  ["github", "GitHub"],
  ["contact", "Contact"],
];

const SOCIALS = [
  { href: profile.socials.github, label: "GitHub", icon: <FiGithub /> },
  { href: profile.socials.linkedin, label: "LinkedIn", icon: <FiLinkedin /> },
  { href: profile.socials.x, label: "X", icon: <FaXTwitter /> },
  { href: profile.socials.email, label: "Email", icon: <FiMail /> },
];

/* ---------- helpers ---------- */

function useTypewriter(words, { type = 70, erase = 40, hold = 1600 } = {}) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), hold);
    else if (deleting && text === "")
      t = setTimeout(() => {
        setDeleting(false);
        setI((n) => n + 1);
      }, 250);
    else
      t = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? erase : type
      );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, type, erase, hold]);

  return text;
}

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark"
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

function useGitHubRepos(user) {
  const [repos, setRepos] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=100`, {
      signal: ctrl.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => setRepos(data.filter((r) => !r.fork)))
      .catch((e) => {
        if (e?.name !== "AbortError") setError(true);
      });
    return () => ctrl.abort();
  }, [user]);

  return { repos, error };
}

function CountUp({ to, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => setN(Number(v.toFixed(decimals))),
    });
    return () => controls.stop();
  }, [decimals, inView, to]);

  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      <span className="stat-suffix">{suffix}</span>
    </span>
  );
}

const STAT_ICONS = {
  projects: <FiFolder />,
  cgpa: <FiBookOpen />,
  technologies: <FiCpu />,
  certifications: <FiAward />,
};

function Stats({ liveProjects }) {
  return (
    <div className="stats">
      {stats.map((s, idx) => {
        const value = s.key === "projects" && liveProjects ? liveProjects : s.value;
        return (
          <motion.div
            className="card stat"
            key={s.key}
            {...reveal}
            transition={{ ...reveal.transition, delay: idx * 0.08 }}
          >
            <div className="stat-icon">{STAT_ICONS[s.key]}</div>
            <strong className="stat-value">
              <CountUp to={value} decimals={s.decimals} suffix={s.suffix} />
            </strong>
            <span className="stat-label">{s.label}</span>
            <span className="stat-note">{s.note}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

function SectionHeading({ eyebrow, title, children, centered }) {
  return (
    <motion.div className={`section-heading${centered ? " centered" : ""}`} {...reveal}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </motion.div>
  );
}

/* ---------- sections ---------- */

function Navbar() {
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="logo" aria-label="Home">
          <span className="logo-mark">CE</span>
          <span className="logo-text">chanaka.tech</span>
        </a>
        <nav className={`nav-links${open ? " open" : ""}`}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <a className="btn btn-primary btn-sm nav-cta" href={profile.resume} download>
            Resume
          </a>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ liveProjects }) {
  const role = useTypewriter(profile.roles);
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.09 }}
        >
          {[
            <div className="badge" key="b">
              <span className="badge-dot" /> {profile.availability}
            </div>,
            <p className="hero-greeting" key="g">{profile.greeting}</p>,
            <h1 key="h">
              {first} <span className="gradient-text">{rest.join(" ")}</span>
            </h1>,
            <div className="hero-role" key="r">
              <span className="role-prefix">&gt;</span>
              <span>{role}</span>
              <span className="caret">_</span>
            </div>,
            <p className="hero-description" key="d">{profile.description}</p>,
            <div className="hero-buttons" key="btn">
              <a href="#projects" className="btn btn-primary">
                View projects <FiArrowUpRight />
              </a>
              <a href={profile.resume} download className="btn btn-ghost">
                <FiDownload /> Download CV
              </a>
            </div>,
            <div className="hero-socials" key="s">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.label === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  {s.icon}
                </a>
              ))}
            </div>,
          ].map((child) => (
            <motion.div
              key={child.key}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
              }}
            >
              {child}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: EASE }}
        >
          <div className="portrait-arch" aria-hidden="true" />
          <div className="portrait-ring" aria-hidden="true" />
          <img
            className="portrait"
            src={profile.photo}
            alt={`${profile.name} – software developer and IT undergraduate in Sri Lanka`}
            width="720"
            height="879"
            fetchPriority="high"
          />

          <motion.div
            className="float-card float-edu"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          >
            <span className="float-icon">
              <FiAward />
            </span>
            <div>
              <strong>IT Undergraduate</strong>
              <span>University of Moratuwa · ITUM</span>
            </div>
          </motion.div>

          <motion.div
            className="terminal float-code"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease: EASE }}
          >
            <div className="terminal-bar">
              <span /> <span /> <span />
              <em>chanaka.js</em>
            </div>
            <pre>
              <code>
                <span className="tk-k">const</span> <span className="tk-v">stack</span> = [{"\n"}
                {"  "}<span className="tk-s">"Java"</span>, <span className="tk-s">"Spring Boot"</span>,{"\n"}
                {"  "}<span className="tk-s">"React"</span>, <span className="tk-s">"Python"</span>{"\n"}
                {"];"}
              </code>
            </pre>
          </motion.div>
        </motion.div>
      </div>

      <div className="container">
        <Stats liveProjects={liveProjects} />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div>
          <SectionHeading
            eyebrow="About me"
            title={
              <>
                Building software that <span className="gradient-text">works end to end</span>
              </>
            }
          />
          <motion.div className="about-text" {...reveal}>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </motion.div>
        </div>
        <motion.div className="facts" {...reveal}>
          {about.facts.map((f) => (
            <div className="card fact" key={f.label}>
              <span>{f.label}</span>
              <strong>{f.value}</strong>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="Tech stack"
          title={
            <>
              Tools I <span className="gradient-text">build with</span>
            </>
          }
        >
          From Spring Boot APIs and React interfaces to MongoDB, Postman and Docker.
        </SectionHeading>
        <div className="skills-grid">
          {skills.map((s, idx) => (
            <motion.div
              className="card skill-card"
              key={s.group}
              {...reveal}
              transition={{ ...reveal.transition, delay: (idx % 3) * 0.08 }}
            >
              <h3>{s.group}</h3>
              <div className="chips">
                {s.items.map((it) => (
                  <span className="chip" key={it}>
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Featured projects"
          title={
            <>
              Things I've <span className="gradient-text">built</span>
            </>
          }
        >
          A mix of team and personal work across backend, frontend and machine learning.
        </SectionHeading>
        <div className="projects-grid">
          {projects.map((p, idx) => (
            <motion.article
              className={`card project-card${p.featured ? " featured" : ""}`}
              key={p.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: (idx % 2) * 0.08 }}
            >
              <div className="project-top">
                <span className="project-index">0{idx + 1}</span>
                <span className="project-type">{p.type}</span>
              </div>
              <h3>{p.title}</h3>
              <p className="project-desc">{p.description}</p>
              <ul className="project-points">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="project-footer">
                <div className="chips">
                  {p.tech.map((t) => (
                    <span className="chip chip-sm" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                {p.github ? (
                  <a className="project-link" href={p.github} target="_blank" rel="noreferrer">
                    <FiGithub /> Code <FiArrowUpRight />
                  </a>
                ) : (
                  <span className="project-link muted">Private team repo</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section" id="journey">
      <div className="container journey-grid">
        <div>
          <SectionHeading
            eyebrow="My journey"
            title={
              <>
                My <span className="gradient-text">education</span>
              </>
            }
          />
          <motion.div className="certs" {...reveal}>
            <h3 className="certs-title">
              <FiAward /> Certificates
            </h3>
            {certificates.map((c) => (
              <a className="card cert" key={c.title} href={c.url} target="_blank" rel="noreferrer">
                <div>
                  <strong>{c.title}</strong>
                  <span>{c.issuer}</span>
                </div>
                <FiArrowUpRight />
              </a>
            ))}
          </motion.div>
        </div>
        <ol className="timeline">
          {journey.map((j, idx) => (
            <motion.li
              key={j.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: idx * 0.08 }}
            >
              <span className="timeline-dot" />
              {j.period && <span className="timeline-period">{j.period}</span>}
              <h3>{j.title}</h3>
              <p className="timeline-place">{j.place}</p>
              {j.detail && <p>{j.detail}</p>}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function GitHubRepos({ repos: allRepos, error }) {
  const repos = allRepos?.slice(0, 6);

  return (
    <section className="section" id="github">
      <div className="container">
        <div className="github-head">
          <SectionHeading
            eyebrow="GitHub"
            title={
              <>
                Latest <span className="gradient-text">repositories</span>
              </>
            }
          >
            Pulled live from github.com/{profile.githubUser}.
          </SectionHeading>
          <a
            className="btn btn-ghost"
            href={`${profile.socials.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
          >
            View all <FiArrowUpRight />
          </a>
        </div>

        {error && (
          <p className="muted-note">
            Couldn't load repositories right now.{" "}
            <a href={profile.socials.github} target="_blank" rel="noreferrer">
              Visit my GitHub profile →
            </a>
          </p>
        )}

        <div className="repo-grid">
          {!repos && !error &&
            Array.from({ length: 6 }, (_, i) => <div className="card repo skeleton" key={i} />)}
          {repos?.map((r, idx) => (
            <motion.a
              className="card repo"
              key={r.id}
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              {...reveal}
              transition={{ ...reveal.transition, delay: (idx % 3) * 0.06 }}
            >
              <div className="repo-top">
                <FiFolder className="repo-icon" />
                <FiArrowUpRight className="repo-arrow" />
              </div>
              <h4>{r.name}</h4>
              <p>{r.description || "No description yet."}</p>
              <div className="repo-meta">
                <span>
                  <span className="lang-dot" />
                  {r.language || "—"}
                </span>
                <span>
                  <FiStar /> {r.stargazers_count}
                </span>
                <span>
                  <FiGitBranch /> {r.forks_count}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

const EMPTY_FORM = { name: "", email: "", subject: "", message: "", botcheck: false };

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  // idle | sending | sent | error
  const [status, setStatus] = useState("idle");
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: `Portfolio: ${form.subject || `Message from ${form.name}`}`,
          from_name: `${form.name} (via portfolio)`,
          name: form.name,
          email: form.email, // Web3Forms sets this as Reply-To, so you can just hit Reply
          message: form.message,
          botcheck: form.botcheck, // honeypot: bots tick it, humans never see it
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
      setStatus("sent");
      setForm(EMPTY_FORM);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container contact-grid">
        <div>
          <SectionHeading
            eyebrow="Get in touch"
            title={
              <>
                Let's <span className="gradient-text">work together</span>
              </>
            }
          >
            I'm looking for a software engineering internship where I can contribute to full-stack
            development. Get in touch about a role or project.
          </SectionHeading>
          <motion.div className="contact-list" {...reveal}>
            <a href={profile.socials.email} className="contact-item">
              <FiMail /> {profile.email}
            </a>
            <span className="contact-item">
              <FiMapPin /> {profile.location}
            </span>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="contact-item">
              <FiLinkedin /> linkedin.com/in/chanaka-ekanayake
            </a>
          </motion.div>
        </div>
        <motion.form className="card contact-form" onSubmit={submit} {...reveal}>
          <div className="form-row">
            <label>
              Name
              <input
                required
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={update("name")}
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@company.com"
              />
            </label>
          </div>
          <input
            type="checkbox"
            className="honeypot"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            checked={form.botcheck}
            onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.checked }))}
          />
          <label>
            Subject
            <input
              name="subject"
              value={form.subject}
              onChange={update("subject")}
              placeholder="Internship opportunity"
            />
          </label>
          <label>
            Message
            <textarea
              required
              name="message"
              rows={5}
              value={form.message}
              onChange={update("message")}
              placeholder="Tell me a bit about the role or project…"
            />
          </label>
          <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? (
              "Sending…"
            ) : (
              <>
                Send message <FiSend />
              </>
            )}
          </button>
          <p className={`form-status ${status}`} role="status" aria-live="polite">
            {status === "sent" && (
              <>
                <FiCheckCircle /> Thanks! Your message was sent — I'll get back to you soon.
              </>
            )}
            {status === "error" && (
              <>
                <FiAlertCircle /> Couldn't send right now. Please email me directly at{" "}
                <a href={profile.socials.email}>{profile.email}</a>.
              </>
            )}
          </p>
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {YEAR} {profile.name}. Built with React & Vite.
        </span>
        <div className="hero-socials">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const { repos, error } = useGitHubRepos(profile.githubUser);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="page-bg" aria-hidden="true">
        <div className="grid-lines" />
        <div className="glow glow-1" />
        <div className="glow glow-2" />
      </div>
      <Navbar />
      <main>
        <Hero liveProjects={repos?.length} />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <GitHubRepos repos={repos} error={error} />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
