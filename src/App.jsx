import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, BrainCircuit, Database, Server, Sparkles, ExternalLink, Download,
  Terminal, Cpu, Layers3, Send
} from "lucide-react";

const profile = {
  name: "Adarsh Mishra",
  role: "Full Stack MERN & ML Developer",
  tagline: "I’m a full-stack developer focused on building practical web applications.",
  email: "1adarshom@gmail.com",
  github: "https://github.com/Adarsh7706", // TODO: add your GitHub profile
  linkedin: "https://www.linkedin.com/in/adarsh-mishra-71b77b362/", // TODO: add your LinkedIn profile
  resume: "/resume.pdf" // Add your resume as public/resume.pdf
};

const skills = [
  { name: "React.js", group: "Frontend", level: "Building interfaces", icon: Code2 },
  { name: "JavaScript", group: "Frontend", level: "Interactive applications", icon: Terminal },
  { name: "HTML & CSS", group: "Frontend", level: "Responsive UI", icon: Layers3 },
  { name: "Tailwind CSS", group: "Frontend", level: "Rapid styling", icon: Sparkles },
  { name: "Node.js", group: "Backend", level: "Server-side development", icon: Server },
  { name: "Express.js", group: "Backend", level: "REST API development", icon: Code2 },
  { name: "MongoDB", group: "Database", level: "Data modeling", icon: Database },
  { name: "Python", group: "AI / ML", level: "Data & scripting", icon: Terminal },
  { name: "Machine Learning", group: "AI / ML", level: "Model development", icon: BrainCircuit }
];

const projects = [
  {
    number: "01",
    title: "Hotel Privya",
    type: "Full Stack · MERN",
    description: "A hotel management and guest-booking experience with room discovery, booking workflows, housekeeping operations and admin tools.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    image: "/hotel.jpg",
    accent: "violet",
    live: "https://hotel-privyafronend.onrender.com/", // TODO: replace with https://www.hotelprivya.com/
    code: "#" // TODO: replace with repository URL
  },
  {
    number: "02",
    title: "Lubexa Pumps",
    type: "Full Stack · Business Website",
    description: "A product-focused web experience for a pump business, with company information, product discovery and enquiry-oriented pages.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    image: "/lubexa.jpg",
    accent: "cyan",
    live: "https://lubexapump.in", // TODO: add the deployed website URL
    code: "#" // TODO: add the repository URL
  },
  {
    number: "03",
    title: "School Management System",
    type: "Full Stack · MERN",
    description: "A school management platform for organizing student records, attendance, classes and day-to-day administrative workflows.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: "/school.jpg",
    accent: "orange",
    live: "https://school-management-frontend-7x3u.onrender.com/", // TODO: add a demo or notebook URL
    code: "#" // TODO: add the repository or notebook URL
  }
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function SectionHeading({ eyebrow, title, detail }) {
  return (
    <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"]];
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Adarsh Mishra home"><span className="brand-mark">A<span>.</span></span><span>ADARSH<span className="brand-muted"> / PORTFOLIO</span></span></a>
      <nav className={open ? "nav nav-open" : "nav"}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-grid" />
      <div className="hero-copy">
        <motion.div className="availability" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <span className="availability-pulse" /> OPEN TO OPPORTUNITIES
        </motion.div>
        <motion.p className="hero-kicker" initial="hidden" animate="visible" variants={reveal}>HELLO, I'M {profile.name.toUpperCase()}</motion.p>
        <motion.h1 initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.1 }}>
          I build web apps<br /><span className="gradient-text">that solve real problems.</span>
        </motion.h1>
        <motion.p className="hero-description" initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.22 }}>
          {profile.tagline} I work across the interface, APIs and data that bring an idea to life.
        </motion.p>
        <motion.div className="hero-actions" initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.34 }}>
          <a className="button button-primary" href="#projects">View my work <ArrowUpRight size={17} /></a>
          <a className="button button-ghost" href="#contact">Get in touch <ArrowRight size={16} /></a>
        </motion.div>
        <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
          <span className="social-line" /><span>BASED IN INDIA · AVAILABLE WORLDWIDE</span>
        </motion.div>
      </div>
      <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.82, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}>
        <div className="core-card">
          <img className="profile-photo" src="/photo.jpeg" alt="Adarsh Mishra" />
          <div className="profile-photo-overlay">
            <span>Adarsh Mishra</span>
            <small>Full-stack developer</small>
          </div>
        </div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap content-section" id="about">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Developer by craft.<br /><span className="muted-heading">Problem-solver by nature.</span></>} detail="I enjoy turning ideas into useful, thoughtful and well-engineered digital products." />
      <div className="about-grid">
        <motion.div className="about-main glass-panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="panel-index">01 / INTRODUCTION</span>
          <h3>Hey, I'm Adarsh <span className="wave">✳</span></h3>
          <p>I'm a developer focused on building modern web applications with the MERN stack and exploring how machine learning can make products smarter. I enjoy working across the stack — from shaping a clean user interface to designing APIs and connecting data.</p>
          <p>My approach is simple: stay curious, keep learning, and build things that solve real problems.</p>
          <a className="text-link" href="#contact">Let's build something <ArrowUpRight size={16} /></a>
        </motion.div>
        <motion.div className="about-side" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="stat-card glass-panel"><span className="stat-icon"><Layers3 /></span><strong>Full Stack</strong><span>From frontend to backend</span></div>
          <div className="stat-card glass-panel"><span className="stat-icon stat-icon-cyan"><BrainCircuit /></span><strong>AI / ML</strong><span>Learning intelligent systems</span></div>
          <div className="quote-card"><Sparkles size={19} /><p>“Build with curiosity. Improve with every iteration.”</p><span>MY DEVELOPER MINDSET</span></div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-wrap content-section" id="skills">
      <SectionHeading eyebrow="MY TOOLKIT" title={<>Technologies I work <span className="gradient-text">with.</span></>} detail="A growing toolkit for building end-to-end applications and exploring intelligent solutions." />
      <div className="skills-grid">
        {skills.map((skill, i) => {
          const Icon = skill.icon;
          return <motion.div className="skill-card glass-panel" key={skill.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.045 }}>
            <div className="skill-icon"><Icon size={20} /></div><span className="skill-group">{skill.group}</span><h3>{skill.name}</h3><p>{skill.level}</p><span className="skill-arrow"><ArrowUpRight size={15} /></span>
          </motion.div>;
        })}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.article className={`project-card project-${project.accent}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.08 }}>
      <div className="project-visual">
        <img className="project-image" src={project.image} alt={`${project.title} website preview`} />
        <span className="project-number">{project.number}</span>
        <span className="project-type">{project.type}</span>
      </div>
      <div className="project-info">
        <div className="project-title-row"><h3>{project.title}</h3><button className="expand-button" onClick={() => setExpanded(!expanded)} aria-label="Toggle project details">{expanded ? <X size={18} /> : <ArrowUpRight size={18} />}</button></div>
        <p>{project.description}</p>
        <AnimatePresence>{expanded && <motion.div className="project-extra" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><strong>Project focus</strong><span>Responsive experience · Practical workflows · Maintainable code</span></motion.div>}</AnimatePresence>
        <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="project-links"><a href={project.live} target="_blank" rel="noreferrer">Live preview <ExternalLink size={14} /></a><a href={project.code} target="_blank" rel="noreferrer">Source code <Github size={14} /></a></div>
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <section className="section-wrap content-section" id="projects">
      <SectionHeading eyebrow="SELECTED WORK" title={<>Ideas turned into <span className="gradient-text">reality.</span></>} detail="A few projects that represent my interest in product development, practical problem-solving and machine learning." />
      <div className="projects-list">{projects.map((project, i) => <ProjectCard key={project.number} project={project} index={i} />)}</div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSent(false);
    setError("");
    try {
      const response = await fetch("https://formspree.io/f/xljbqrvy", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          _subject: `Portfolio enquiry from ${form.name}`
        })
      });
      const result = await response.json();
      if (!response.ok || result.ok === false) {
        const serviceError = Array.isArray(result.errors)
          ? result.errors.map(item => item.message).filter(Boolean).join(" ")
          : "";
        throw new Error(serviceError || result.error || "Your message could not be sent. Please try again.");
      }
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };
  return (
    <section className="section-wrap content-section contact-section" id="contact">
      <SectionHeading eyebrow="LET'S CONNECT" title={<>Have an idea? Let's make it <span className="gradient-text">happen.</span></>} detail="Have a project, opportunity or just want to talk tech? My inbox is open." />
      <div className="contact-grid">
        <div className="contact-copy">
          <span className="contact-orb"><Send size={25} /></span>
          <h3>Let's create<br /><span className="gradient-text">something meaningful.</span></h3>
          <p>I'm interested in opportunities where I can build, learn and contribute. Drop a message and let's start a conversation.</p>
          <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}<ArrowUpRight size={16} /></a>
          <div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a></div>
        </div>
        <form className="contact-form glass-panel" onSubmit={submit}>
          <label>Your name<input name="name" value={form.name} onChange={update} placeholder="John Doe" required /></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="john@example.com" required /></label>
          <label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Tell me a little about your idea..." rows="4" required /></label>
          <button className="button button-primary form-submit" type="submit" disabled={sending}>{sending ? "Sending..." : "Send message"} {!sending && <ArrowUpRight size={17} />}</button>
          {sent && <span className="form-note" role="status"><Mail size={15} /> Thanks—your message has been sent.</span>}
          {error && <span className="form-error" role="alert">{error}</span>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">A<span>.</span></span><span>ADARSH<span className="brand-muted"> / PORTFOLIO</span></span></a><span>DESIGNED & BUILT WITH <span className="footer-heart">♥</span> BY ADARSH MISHRA</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>;
}

export default function App() {
  return <><div className="ambient ambient-one" /><div className="ambient ambient-two" /><Header /><main><Hero /><About /><Skills /><Projects /><Contact /></main><Footer /></>;
}
