import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Cloud, Code2, Download, Github, Linkedin, Mail, MapPin, Menu, ShieldCheck, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const githubUrl = import.meta.env.VITE_GITHUB_URL || "https://github.com/";
const linkedInUrl = import.meta.env.VITE_LINKEDIN_URL || "https://www.linkedin.com/";

const navItems = ["About", "Skills", "Projects", "Experience", "Certifications", "Leadership", "Contact"];

const fallbackProjects = [
  {
    title: "Masala Box - Online Tiffin Service",
    description: "Full-stack Django application for online tiffin discovery, ordering, vendor operations, and admin workflows.",
    features: ["User Module", "Vendor Module", "Admin Module", "Dashboard System", "Payment Integration", "Responsive Design"],
    tech: ["HTML", "CSS", "JavaScript", "Python", "Django", "SQLite"],
    imageLabel: "Masala Box",
    githubUrl,
  },
  {
    title: "Cloud-Based Placement Management System",
    description: "AWS-hosted placement portal with student, recruiter, placement officer, and admin dashboards.",
    features: ["Student Portal", "Recruiter Portal", "Placement Officer Dashboard", "Admin Dashboard", "AWS S3 Resume Storage", "Token-Based Recruiter Access", "AWS STS Integration"],
    tech: ["Flask", "AWS EC2", "AWS S3", "AWS STS", "Gunicorn", "Nginx"],
    imageLabel: "Placement Cloud",
    githubUrl,
  },
];

const skills = {
  Programming: ["Python", "Java", "C++", "C", "SQL"],
  "Web Development": ["HTML", "CSS", "JavaScript", "Bootstrap", "Django", "Flask", "React"],
  Cloud: ["AWS EC2", "AWS S3", "AWS EKS", "AWS VPC", "AWS STS"],
  Databases: ["MySQL", "SQLite", "MongoDB"],
  Tools: ["Git", "GitHub", "Excel", "Pandas", "NumPy"],
  "Soft Skills": ["Problem Solving", "Communication", "Collaboration", "Ownership"],
};

const skillLevels = [
  ["Python", 88],
  ["Django / Flask", 82],
  ["React", 76],
  ["AWS Cloud", 78],
  ["SQL / MongoDB", 80],
];

const fadeIn = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

function useTyping(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const timeout = setTimeout(() => {
      if (!deleting && text.length < word.length) setText(word.slice(0, text.length + 1));
      else if (!deleting && text.length === word.length) setDeleting(true);
      else if (deleting && text.length > 0) setText(word.slice(0, text.length - 1));
      else {
        setDeleting(false);
        setWordIndex((current) => (current + 1) % words.length);
      }
    }, deleting ? 42 : 88);

    return () => clearTimeout(timeout);
  }, [deleting, text, wordIndex, words]);

  return text;
}

function Section({ id, title, kicker, children }) {
  return (
    <motion.section id={id} className="section" variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }}>
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {children}
    </motion.section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState(fallbackProjects);
  const [showTop, setShowTop] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");
  const typingText = useTyping(useMemo(() => ["Full Stack Developer", "Cloud Computing Enthusiast", "Backend Engineering Learner"], []));

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    fetch(`${apiBaseUrl}/api/projects`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("API unavailable"))))
      .then((data) => {
        if (Array.isArray(data.projects) && data.projects.length) setProjects(data.projects);
      })
      .catch(() => setProjects(fallbackProjects));

    const onScroll = () => setShowTop(window.scrollY > 650);
    window.addEventListener("scroll", onScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const submitContact = async (event) => {
    event.preventDefault();
    setStatus("Sending...");
    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Unable to send message");
      setForm({ name: "", email: "", subject: "", message: "" });
      setStatus("Message sent successfully. Thank you!");
    } catch {
      setStatus("Backend unavailable. Please email me directly.");
    }
  };

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <motion.div animate={{ scale: [1, 1.1, 1], rotate: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.2 }} className="loader-mark">
              SR
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="navbar">
        <a href="#home" className="brand">Saanvi Rawat</a>
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>
          ))}
        </nav>
        <button className="icon-button mobile-only" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <Menu size={20} />
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          <button className="icon-button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <X size={20} />
          </button>
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
        </div>
      )}

      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <motion.p className="kicker" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>MCA Student | Full Stack Developer | Cloud Computing Enthusiast</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>Saanvi Rawat</motion.h1>
            <motion.p className="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>{typingText}<span /></motion.p>
            <motion.p className="hero-summary" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
              MCA candidate with experience in full-stack web development, cloud deployment, and secure application development. Skilled in Python, Django, Flask, SQL, AWS, and modern web technologies.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
              <a className="primary-button" href="/Saanvi_Rawat_Resume.pdf" download><Download size={18} /> Resume</a>
              <a className="secondary-button" href="#contact"><Mail size={18} /> Contact</a>
              <a className="icon-button" aria-label="GitHub" href={githubUrl}><Github size={20} /></a>
              <a className="icon-button" aria-label="LinkedIn" href={linkedInUrl}><Linkedin size={20} /></a>
            </motion.div>
          </div>
          <motion.div className="hero-panel" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 }}>
            <div className="avatar">SR</div>
            <div>
              <p>Open to internships, placement drives, and software engineering roles.</p>
              <span><MapPin size={16} /> Noida, India</span>
            </div>
          </motion.div>
        </section>

        <Section id="about" kicker="About" title="Backend-minded developer with cloud curiosity.">
          <div className="about-grid">
            <p>
              I enjoy building secure, scalable systems that connect clean interfaces with reliable backend logic. My work spans Django, Flask, SQL, AWS deployment, and modern frontend development.
            </p>
            <div className="education-list">
              <div><strong>Master of Computer Applications</strong><span>Jaypee Institute of Information Technology | 2025 - Present</span></div>
              <div><strong>Bachelor of Computer Applications</strong><span>Guru Gobind Singh Indraprastha University | CGPA 8.1</span></div>
            </div>
          </div>
        </Section>

        <Section id="skills" kicker="Skills" title="Technical toolkit for full-stack delivery.">
          <div className="skill-layout">
            <div className="skill-groups">
              {Object.entries(skills).map(([group, items]) => (
                <motion.div className="glass-card" key={group} whileHover={{ y: -6 }}>
                  <h3>{group}</h3>
                  <div className="chips">{items.map((item) => <span key={item}>{item}</span>)}</div>
                </motion.div>
              ))}
            </div>
            <div className="progress-panel">
              {skillLevels.map(([label, level]) => (
                <div className="progress-row" key={label}>
                  <span>{label}</span>
                  <div><motion.i initial={{ width: 0 }} whileInView={{ width: `${level}%` }} viewport={{ once: true }} transition={{ duration: 1 }} /></div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="projects" kicker="Projects" title="Recruiter-ready project highlights.">
          <div className="project-grid">
            {projects.map((project) => (
              <motion.article className="project-card" key={project.title} whileHover={{ y: -8 }}>
                <div className="project-image"><Code2 size={38} /><span>{project.imageLabel || project.title}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <div className="chips">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <a className="secondary-button" href={project.githubUrl || githubUrl}><Github size={17} /> GitHub</a>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="experience" kicker="Experience" title="Practical ownership beyond code.">
          <div className="glass-card wide-card">
            <h3>Social Media Management Internship</h3>
            <p>Managed social media content strategy, improved engagement through reels and analytics, and increased audience reach through consistent execution.</p>
          </div>
        </Section>

        <Section id="certifications" kicker="Certifications" title="Learning validated by industry programs.">
          <div className="cert-grid">
            <div className="glass-card"><ShieldCheck /> Cisco Cybersecurity Introduction</div>
            <div className="glass-card"><Cloud /> IBM Cloud Computing Fundamentals</div>
          </div>
        </Section>

        <Section id="leadership" kicker="Leadership" title="Campus leadership and event coordination.">
          <div className="timeline">
            {["Placement Coordinator at BCIIT", "Senior Member of College Cultural Club", "Organiser of College Cultural Events", "Representative in Intercollege Innovation Events"].map((item) => (
              <div className="timeline-item" key={item}>{item}</div>
            ))}
          </div>
        </Section>

        <Section id="contact" kicker="Contact" title="Let us build the next opportunity.">
          <div className="contact-grid">
            <div className="contact-info">
              <a href="mailto:rawatsaanvi23@gmail.com"><Mail size={18} /> rawatsaanvi23@gmail.com</a>
              <span><MapPin size={18} /> Noida, India</span>
            </div>
            <form onSubmit={submitContact} className="contact-form">
              <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <input required placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
              <textarea required placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              <button className="primary-button" type="submit">Send Message</button>
              {status && <p className="form-status">{status}</p>}
            </form>
          </div>
        </Section>
      </main>

      <footer>
        <span>© 2026 Saanvi Rawat. Built with React, Express, and MongoDB.</span>
        <div><a href={githubUrl}>GitHub</a><a href={linkedInUrl}>LinkedIn</a></div>
      </footer>

      {showTop && (
        <button className="back-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ArrowUp size={20} />
        </button>
      )}
    </>
  );
}

export default App;
