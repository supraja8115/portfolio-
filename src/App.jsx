import { useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

/* ============================================================
   DATA
   ============================================================ */
const STATS = [
  { value: '2+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Shipped' },
  { value: 'A', label: 'PG-DAC Grade' },
  { value: '5+', label: 'Certifications' },
];

const SKILLS = [
  { name: 'ReactJS / Redux', level: 88 },
  { name: 'JavaScript (ES6+)', level: 86 },
  { name: 'Java (Core, 8+, Streams)', level: 85 },
  { name: 'Spring Boot & Security', level: 82 },
  { name: 'REST APIs & Microservices', level: 84 },
  { name: 'MySQL / PostgreSQL / Mongo', level: 80 },
  { name: 'HTML5 / CSS3 / Tailwind', level: 90 },
  { name: 'Git / Maven / Docker', level: 78 },
];

const SERVICES = [
  {
    icon: 'fa-layer-group',
    title: 'Full-Stack Development',
    desc: 'React frontends paired with Spring Boot or Node.js backends — REST APIs, JWT authentication, Hibernate/JPA layers, and Docker/CI-CD deployment pipelines.',
  },
  {
    icon: 'fa-shield-halved',
    title: 'Backend & Secure APIs',
    desc: 'Secure, well-tested RESTful APIs and microservices with Spring Security, JWT-based auth, and optimized SQL — joins, stored procedures and transactions.',
  },
  {
    icon: 'fa-desktop',
    title: 'Frontend Engineering',
    desc: 'Responsive, accessible, high-performance UIs built with ReactJS, Redux, Tailwind CSS and Bootstrap — pixel-accurate components that work on every device.',
  },
  {
    icon: 'fa-robot',
    title: 'AI-Enhanced Web Apps',
    desc: 'Integrating AI tooling and third-party APIs into web products to ship smarter, faster, and more intuitive user experiences.',
  },
];

const EXPERIENCE = [
  {
    role: 'Full-Stack Developer',
    company: 'Shipra Web Technologies Pvt Ltd',
    location: 'Navi Mumbai, Maharashtra',
    period: 'Jan 2024 – May 2025',
    points: [
      'Designed and implemented RESTful APIs for frontend and third-party application integration.',
      'Developed reusable business logic using Core Java, OOP, Collections, Streams & Lambda expressions.',
      'Implemented database operations with Hibernate/JPA on MySQL & PostgreSQL.',
      'Created and optimized SQL queries, joins, stored procedures and DB transactions.',
      'Implemented application security using Spring Security and JWT-based authentication & authorization.',
      'Worked on microservices-based applications — service communication and API integration.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    company: 'Cognizant Technology Solutions',
    location: 'Bangalore',
    period: 'Mar 2022 – Dec 2022',
    points: [
      'Conducted comprehensive testing of website modules — frontend and backend — to identify defects and ensure a smooth user experience.',
      'Assisted in developing automated test scripts for a web application using Selenium and Java.',
      'Performed manual UI validation and API testing using Postman.',
    ],
  },
];

const PROJECTS = [
  {
    title: 'Personal Portfolio Website',
    stack: ['ReactJS', 'Tailwind CSS', 'EmailJS', 'JavaScript'],
    description:
      'Responsive personal portfolio with EmailJS-powered contact form, GitHub integration, smooth animations and a mobile-first layout — hosted on GitHub Pages.',
    link: 'https://github.com/supraja8115',
    image:
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Back Button Media — Live Client Website',
    stack: ['ReactJS', 'Redux', 'Tailwind CSS', 'JavaScript'],
    description:
      'Frontend Developer (Trainee) on a live production site. Built reusable React components with Tailwind CSS, ensured UI/UX consistency and collaborated in an Agile team.',
    link: 'https://backbuttonmedia.com/',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
  },
];

const EDUCATION = [
  {
    degree: 'PG-Diploma in Advanced Computing (PG-DAC)',
    school: 'CDAC',
    period: '2023 – 2024',
    grade: 'Grade A',
  },
  {
    degree: 'B.E. in Computer Science',
    school: 'GITAM University, Bangalore',
    period: '2018 – 2022',
    grade: 'CGPA 7.31',
  },
];

const CERTIFICATIONS = [
  'Master AI for Web App Development — Simplilearn',
  'React & Redux Certification — Knowledge Gate',
  'Full-Stack Web Development Workshop',
  'Web Design Internship — Universal IT Solution, Ujjain',
];

const GALLERY = [
  {
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    caption: 'Neural Networks & AI Systems',
    tag: 'AI',
  },
  {
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    caption: 'Circuit Design & Hardware',
    tag: 'Engineering',
  },
  {
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80',
    caption: 'Clean Code & Architecture',
    tag: 'Development',
  },
  {
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    caption: 'Machine Learning Models',
    tag: 'AI',
  },
  {
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    caption: 'Cyber Security & Encryption',
    tag: 'Security',
  },
  {
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    caption: 'Global Tech Infrastructure',
    tag: 'Cloud',
  },
  {
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    caption: 'Data Streams & Analytics',
    tag: 'Data',
  },
  {
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=800&q=80',
    caption: 'Artificial Intelligence',
    tag: 'AI',
  },
];

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="nav-brand">
          Supraja<span className="dot">.</span>M
        </Link>
        <input type="checkbox" id="nav-toggle" className="nav-toggle" />
        <label htmlFor="nav-toggle" className="nav-burger" aria-label="Menu">
          <span></span><span></span><span></span>
        </label>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#contact" className="nav-cta">Hire Me</a></li>
        </ul>
      </div>
    </nav>
  );
}

/* ============================================================
   HOME PAGE
   ============================================================ */
function Home() {
  return (
    <>
      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="pulse-dot" />
              Full-Stack Engineer · AI-Enhanced Web Apps kjjj
            </span>
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Supraja Mathapati</span>
            </h1>
            <p className="hero-subtitle">
              I build secure, scalable web applications end to end — from pixel-perfect
              React interfaces to JWT-secured Spring Boot microservices. Passionate about
              applying AI tooling to ship smarter, faster products.
            </p>
            <div className="hero-ctas">
           <a
  href="/Supraja_Resume.pdf"
  download="Supraja_Mathapati_Resume.pdf"
  className="btn-primary"
  aria-label="Download Supraja Mathapati's Resume"
>
  <i className="bi bi-download" /> Download Resume
</a>
              <a href="#contact" className="btn-ghost">
                Get in Touch <i className="bi bi-arrow-right" />
              </a>
            </div>
            <div className="hero-meta">
              <span><i className="bi bi-geo-alt-fill" /> Bangalore, India</span>
              <span><i className="bi bi-envelope-fill" /> suprajamathapati2001@gmail.com</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-orbit" aria-hidden="true">
              <span className="orbit-ring" />
              <span className="orbit-ring delay-1" />
              <span className="orbit-ring delay-2" />
            </div>
            <div className="hero-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80"
                alt="AI neural network visualization"
                className="hero-img"
              />
            </div>
            <div className="hero-badge badge-1">
              <i className="bi bi-cpu" /> AI-Ready
            </div>
            <div className="hero-badge badge-2">
              <i className="bi bi-code-slash" /> Full-Stack
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="container">
          <div className="stats-strip">
            {STATS.map((s) => (
              <div className="stat-item" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">About Me</span>
            <h2 className="section-title">Engineering with passion, learning without limits</h2>
            <div className="underline" />
          </div>
          <div className="about-grid">
            <div className="about-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=80"
                alt="Developer workspace"
                className="about-img"
              />
              <div className="about-img-badge">
                <i className="bi bi-mortarboard-fill" />
                <div>
                  <strong>PG-DAC Grade A</strong>
                  <span>CDAC 2024</span>
                </div>
              </div>
            </div>
            <div className="about-text">
              <p>
                I'm a Full-Stack Engineer with hands-on experience designing RESTful APIs,
                integrating third-party services, implementing secure authentication,
                debugging production issues, and improving application performance across
                the Java/Spring Boot and modern JavaScript ecosystems.
              </p>
              <p>
                A PG-DAC graduate from CDAC (Grade A) and a B.E. Computer Science alumna of
                GITAM University, Bangalore — I've continued sharpening my craft through
                certifications in <strong>AI for Web App Development</strong>, React &amp;
                Redux, and full-stack engineering. I thrive in Agile teams and turn complex
                problems into clean, maintainable solutions.
              </p>
              <div className="about-highlights">
                <div className="highlight-item">
                  <i className="bi bi-check-circle-fill" />
                  <span>Spring Boot &amp; Microservices</span>
                </div>
                <div className="highlight-item">
                  <i className="bi bi-check-circle-fill" />
                  <span>React + Redux + Tailwind</span>
                </div>
                <div className="highlight-item">
                  <i className="bi bi-check-circle-fill" />
                  <span>Spring Security &amp; JWT Auth</span>
                </div>
                <div className="highlight-item">
                  <i className="bi bi-check-circle-fill" />
                  <span>AI-Enhanced Web Apps</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Skills</span>
            <h2 className="section-title">Technical Arsenal</h2>
            <div className="underline" />
          </div>
          <div className="skills-grid">
            {SKILLS.map((s) => (
              <div className="skill-item" key={s.name}>
                <div className="skill-head">
                  <span>{s.name}</span>
                  <span className="skill-pct">{s.level}%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="work" className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Services</span>
            <h2 className="section-title">What I Do</h2>
            <div className="underline" />
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div className="service-card" key={s.title}>
                <div className="service-icon">
                  <i className={`fas ${s.icon}`} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Portfolio</span>
            <h2 className="section-title">Featured Projects</h2>
            <div className="underline" />
          </div>
          <div className="projects-grid">
            {PROJECTS.map((p) => (
              <div className="project-card" key={p.title}>
                <div className="project-img-wrap">
                  <img src={p.image} alt={p.title} className="project-img" />
                  <div className="project-img-overlay">
                    <a href={p.link} target="_blank" rel="noreferrer" className="project-arrow">
                      <i className="bi bi-arrow-up-right" />
                    </a>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-tags">
                    {p.stack.map((s) => (
                      <span key={s} className="tag">{s}</span>
                    ))}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <a href={p.link} target="_blank" rel="noreferrer" className="project-link">
                    View Project <i className="bi bi-arrow-right" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Career</span>
            <h2 className="section-title">Experience</h2>
            <div className="underline" />
          </div>
          <div className="timeline">
            {EXPERIENCE.map((e) => (
              <div className="timeline-item" key={e.role + e.company}>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-head">
                    <div>
                      <h3>{e.role}</h3>
                      <p className="timeline-company">{e.company}</p>
                    </div>
                    <span className="timeline-period">{e.period}</span>
                  </div>
                  <p className="timeline-loc">
                    <i className="bi bi-geo-alt" /> {e.location}
                  </p>
                  <ul className="timeline-points">
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Gallery</span>
            <h2 className="section-title">Visual Stories — AI, Code &amp; Cloud</h2>
            <div className="underline" />
          </div>
          <div className="gallery-grid">
            {GALLERY.map((g, i) => (
              <div className={`gallery-item ${i === 0 || i === 5 ? 'featured' : ''}`} key={g.caption}>
                <img src={g.image} alt={g.caption} loading="lazy" />
                <div className="gallery-overlay">
                  <span className="gallery-tag">{g.tag}</span>
                  <h4>{g.caption}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION + CERTS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Learning</span>
            <h2 className="section-title">Education &amp; Certifications</h2>
            <div className="underline" />
          </div>
          <div className="edu-cert-grid">
            <div>
              <h3 className="sub-heading">Education</h3>
              {EDUCATION.map((ed) => (
                <div className="edu-card" key={ed.degree}>
                  <div className="edu-head">
                    <h4>{ed.degree}</h4>
                    <span className="tag">{ed.period}</span>
                  </div>
                  <p className="edu-school">{ed.school}</p>
                  <span className="grade-badge">{ed.grade}</span>
                </div>
              ))}
            </div>
            <div>
              <h3 className="sub-heading">Certifications</h3>
              <ul className="cert-list">
                {CERTIFICATIONS.map((c) => (
                  <li key={c}>
                    <i className="bi bi-patch-check-fill" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Contact</span>
            <h2 className="section-title">Let's Work Together</h2>
            <div className="underline" />
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <p>
                Have a project, role, or idea in mind? I'd love to hear about it. I'm open to
                full-time, contract, and freelance opportunities — onsite, hybrid, or remote.
              </p>
              <div className="contact-item">
                <div className="contact-icon"><i className="bi bi-envelope-fill" /></div>
                <div>
                  <span>Email</span>
                  <a href="mailto:suprajamathapati2001@gmail.com">
                    suprajamathapati2001@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><i className="bi bi-telephone-fill" /></div>
                <div>
                  <span>Phone</span>
                  <a href="tel:+918310997598">+91 83109 97598</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><i className="bi bi-geo-alt-fill" /></div>
                <div>
                  <span>Location</span>
                  <p>Bangalore, India</p>
                </div>
              </div>
              <div className="contact-socials">
                <a href="https://github.com/supraja8115" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <i className="bi bi-github" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <i className="bi bi-linkedin" />
                </a>
                <a href="mailto:suprajamathapati2001@gmail.com" aria-label="Email">
                  <i className="bi bi-envelope-fill" />
                </a>
              </div>
            </div>
            <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Thanks! Your message has been recorded.'); e.target.reset(); }}>
              <div className="form-row">
                <div className="form-field">
                  <label>Your Name</label>
                  <input type="text" required placeholder="John Doe" />
                </div>
                <div className="form-field">
                  <label>Email Address</label>
                  <input type="email" required placeholder="john@example.com" />
                </div>
              </div>
              <div className="form-field">
                <label>Subject</label>
                <input type="text" placeholder="Project / Role / Collaboration" />
              </div>
              <div className="form-field">
                <label>Message</label>
                <textarea rows="5" required placeholder="Tell me about your project or role..." />
              </div>
              <button type="submit" className="btn-primary">
                Send Message <i className="bi bi-send-fill" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-logo">Supraja<span className="dot">.</span>M</h3>
            <p className="footer-text">
              Full-Stack Engineer building secure, scalable web applications — from React
              interfaces to JWT-secured Spring Boot microservices.
            </p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#gallery">Gallery</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <i className="bi bi-envelope-fill" />
                <a href="mailto:suprajamathapati2001@gmail.com">suprajamathapati2001@gmail.com</a>
              </li>
              <li>
                <i className="bi bi-telephone-fill" />
                <a href="tel:+918310997598">+91 83109 97598</a>
              </li>
              <li>
                <i className="bi bi-geo-alt-fill" />
                Bangalore, India
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <div className="footer-socials">
              <a href="https://github.com/supraja8115" target="_blank" rel="noreferrer" aria-label="GitHub">
                <i className="bi bi-github" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="bi bi-linkedin" />
              </a>
              <a href="mailto:suprajamathapati2001@gmail.com" aria-label="Email">
                <i className="bi bi-envelope-fill" />
              </a>
            </div>
            <div className="footer-availability">
              <span className="status-dot" /> Available for opportunities
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Supraja Mathapati · Crafted with React &amp; passion.</p>
          <p>Built for AI-driven teams.</p>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   APP
   ============================================================ */
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}