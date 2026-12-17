import { useEffect, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Check, Code2, Database, Mail, Menu, Moon, Server, ShieldCheck, Sun, X } from 'lucide-react'

type Experience = { role: string; company: string; date: string; location: string; intro: string; points: string[]; current?: boolean }

const experience: Experience[] = [
  {
    role: 'Independent Engineering & Upskilling', company: 'Professional Development', date: 'Aug 2026 — Present', location: 'Bengaluru, India', current: true,
    intro: 'Focused learning and hands-on building across backend engineering and modern web development.',
    points: ['Deepening skills in data structures, system design, design patterns, and distributed systems with Java and Spring Boot.', 'Building Node.js backend systems for an early-stage startup.', 'Designing and developing web experiences for an early-stage startup.'],
  },
  {
    role: 'Senior Software Engineer', company: 'Tech Mahindra', date: 'Jan 2025 — Apr 2026', location: 'Bengaluru, India',
    intro: 'Led delivery of enterprise microservice features and strengthened application security across production environments.',
    points: ['Led a two-engineer team through the design, API development, testing, review, and production release of a priority-2 feature.', 'Upgraded Spring Framework and Log4j2 across four enterprise applications, resolving 200+ security vulnerabilities.', 'Introduced SonarLint and SonarQube practices to resolve code smells, security hotspots, and technical debt.', 'Documented feature specifications across DEV, QA, UAT, and PROD, reducing new engineer onboarding time by 20%.'],
  },
  {
    role: 'Java Developer', company: 'Infosys', date: 'May 2021 — Dec 2024', location: 'Bengaluru, India',
    intro: 'Built and maintained backend services for a global network-as-a-service platform.',
    points: ['Optimized 12+ REST endpoints, reducing average response time from 850 ms to 765 ms.', 'Migrated 200+ legacy Gremlin queries to Cypher, improving maintainability and accelerating feature development.', 'Delivered scalable microservices integrating Oracle, OrientDB, and Neo4j for complex network topology management.', 'Introduced feature-driven development with JUnit and Mockito, reaching 85%+ test coverage on new features.'],
  },
  {
    role: 'Senior Systems Engineer', company: 'Cognizant', date: 'Nov 2019 — May 2021', location: 'Bengaluru, India',
    intro: 'Improved operational reliability through automation, incident response, and practical team documentation.',
    points: ['Built a Python patch-compliance reporting framework covering 100+ Windows servers and saving 10 hours per patch cycle.', 'Investigated P1/P2 network and server incidents, completed root-cause analysis, and added preventive measures.', 'Created 5+ knowledge-base articles, helping reduce mean time to resolution by 15%.'],
  },
]

const skillGroups = [
  { icon: Code2, label: 'Languages', skills: ['Java', 'JavaScript', 'Python', 'SQL'] },
  { icon: Server, label: 'Backend & APIs', skills: ['Spring Boot', 'Spring Cloud', 'Spring Security', 'Microservices', 'REST APIs', 'JUnit', 'Mockito'] },
  { icon: Database, label: 'Data', skills: ['Oracle', 'PostgreSQL', 'MySQL', 'Neo4j', 'OrientDB'] },
  { icon: ShieldCheck, label: 'Tools & Practices', skills: ['Docker', 'Jenkins', 'GitLab', 'AWS', 'SonarQube', 'Maven', 'Agile', 'TDD', 'CI/CD'] },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [openRoles, setOpenRoles] = useState<string[]>(['Tech Mahindra'])
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={dark ? 'site dark' : 'site'}>
      <header className="header">
        <a href="#home" className="brand" onClick={closeMenu} aria-label="Nithin Madhu home">NM<span>.</span></a>
        <nav id="main-navigation" className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#projects" onClick={closeMenu}>Projects</a><a href="#skills" onClick={closeMenu}>Skills</a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          <a className="header-contact" href="mailto:madhunithin8@gmail.com">Let’s talk <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER <span className="eyebrow-line" /> BENGALURU, IN</div>
            <h1>I make complex<br />systems feel <span className="serif-accent">simple.</span></h1>
            <p className="hero-description">I’m <strong>Nithin Madhu</strong> — a backend engineer building dependable services, useful APIs, and products people can trust.</p>
            <div className="hero-cta"><a href="#experience" className="button button-dark">See what I do <ArrowDownRight size={17} /></a><a className="text-link" href="/Nithin-Madhu-Resume.pdf" download>Résumé <ArrowDown size={15} /></a></div>
            <div className="hero-footnote"><span className="line" /> JAVA · SPRING · DISTRIBUTED SYSTEMS</div>
          </div>
          <div className="hero-visual reveal" role="img" aria-label="A chart showing an API response time improvement from 850 to 765 milliseconds">
            <div className="visual-topline"><span>FIELD NOTE / 01</span><span className="visual-live"><i /> PERFORMANCE</span></div>
            <div className="visual-chart">
              <div className="chart-orbit orbit-one" /><div className="chart-orbit orbit-two" />
              <svg viewBox="0 0 480 300" role="presentation" className="chart-svg"><path className="chart-gridline" d="M40 65H440M40 125H440M40 185H440M40 245H440" /><path className="chart-line chart-line-old" d="M40 67C100 74 112 99 163 116S229 167 282 176 350 201 440 221" /><path className="chart-line chart-line-new" d="M40 108C97 112 112 139 163 151S229 198 282 205 350 228 440 245" /><circle className="chart-point" cx="440" cy="221" r="5" /><circle className="chart-point chart-point-new" cx="440" cy="245" r="5" /></svg>
              <div className="chart-note"><span>−10%</span><small>AVERAGE RESPONSE TIME</small></div>
              <div className="chart-legend"><span><i className="legend-old" /> BEFORE</span><span><i className="legend-new" /> AFTER</span></div>
            </div>
            <div className="visual-bottomline"><span>NEO4J QUERY OPTIMIZATION</span><span>850 <b>→</b> 765 ms</span></div>
            <div className="visual-sticker">MAKE IT<br /><em>reliable.</em></div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="section-kicker"><span>01</span><span className="kicker-line" /> A LITTLE ABOUT ME</div>
          <div className="intro-grid"><h2>Engineering with<br /><span className="serif-accent">intention.</span></h2><div className="intro-body"><p>I’m a backend engineer with <strong>6+ years of experience</strong> designing, building, and improving distributed systems. My work spans Java and Spring microservices, REST APIs, graph databases, and production reliability.</p><p>I care about the details that make software dependable: clear interfaces, useful tests, secure defaults, and a team that can move with confidence.</p><a className="inline-link" href="mailto:madhunithin8@gmail.com">A little more about working together <ArrowUpRight size={16} /></a></div></div>
          <div className="metric-row"><div className="metric"><strong>6<span>+</span></strong><small>YEARS IN SOFTWARE</small></div><div className="metric"><strong>12<span>+</span></strong><small>APIs OPTIMIZED</small></div><div className="metric"><strong>200<span>+</span></strong><small>VULNERABILITIES RESOLVED</small></div><div className="metric"><strong>85<span>%</span></strong><small>TEST COVERAGE ACHIEVED</small></div></div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <div className="section-kicker"><span>02</span><span className="kicker-line" /> THE JOURNEY</div>
          <div className="section-heading reveal"><h2>Experience that<br /><span className="serif-accent">moves things forward.</span></h2><p>From production operations to high-performance microservices, every chapter has been about making systems better.</p></div>
          <div className="timeline reveal">{experience.map((item) => { const expanded = openRoles.includes(item.company); return <article className={`timeline-item ${expanded ? 'expanded' : ''}`} key={item.company}><div className="timeline-side"><span className={item.current ? 'timeline-marker active' : 'timeline-marker'} /><span className="timeline-date">{item.date}</span></div><div className="timeline-content"><button type="button" className="timeline-trigger" aria-expanded={expanded} onClick={() => setOpenRoles((roles) => expanded ? roles.filter((role) => role !== item.company) : [...roles, item.company])}><span className="role-copy"><span className="role-title-row"><span className="role-title">{item.role}</span>{item.current && <span className="current-pill"><span className="status-dot" /> CURRENT</span>}</span><span className="company">{item.company}<span> · </span>{item.location}</span></span><span className={expanded ? 'timeline-toggle is-open' : 'timeline-toggle'}>{expanded ? '−' : '+'}</span></button>{expanded && <div className="role-details"><p className="role-intro">{item.intro}</p><ul>{item.points.map(point => <li key={point}><Check size={15} />{point}</li>)}</ul></div>}</div></article> })}</div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <div className="section-kicker"><span>03</span><span className="kicker-line" /> SELECTED PROJECTS</div>
          <div className="section-heading projects-heading"><h2>Built with care.<br /><span className="serif-accent">Made to be useful.</span></h2><p>Side projects that explore secure architecture, service boundaries, and the developer experience.</p></div>
          <div className="project-grid">
            <article className="project-card bookstore reveal"><div className="project-visual"><div className="book-stack"><div className="book book-one"><span>THE<br />SYSTEMS<br />BOOK</span><i /></div><div className="book book-two"><span>READ<br />BETTER</span><i /></div><div className="book book-three"><span>BUILD<br />THINGS</span><i /></div></div><div className="visual-caption">A SMALL WORLD OF STORIES</div><span className="project-index">01 / 02</span></div><div className="project-info"><div className="project-type">FULL-STACK · MICROSERVICES</div><div className="project-title-row"><h3>Bookstore Application</h3></div><p>A service-based bookstore with secure, role-aware access and a responsive server-rendered storefront.</p><div className="tag-list"><span>Spring Boot</span><span>Spring Cloud</span><span>Keycloak</span><span>Docker</span><span>PostgreSQL</span></div><div className="project-details"><div><b>03</b><small>INDEPENDENT SERVICES</small></div><div><b>OAuth 2.0</b><small>AUTHENTICATION</small></div><div><b>OpenAPI</b><small>DOCUMENTED APIs</small></div></div></div></article>
            <article className="project-card auth reveal"><div className="project-visual"><div className="auth-orbit orbit-a" /><div className="auth-orbit orbit-b" /><div className="auth-lock"><ShieldCheck size={35} /><span>JWT</span></div><div className="token token-left">ACCESS TOKEN</div><div className="token token-right">REFRESH TOKEN</div><div className="visual-caption">TRUST, BUILT INTO THE FLOW</div><span className="project-index">02 / 02</span></div><div className="project-info"><div className="project-type">SECURITY · API DESIGN</div><div className="project-title-row"><h3>Secure Authentication Service</h3></div><p>A stateless authentication service with refresh-token flow, role-based authorization, and protected endpoints.</p><div className="tag-list"><span>Spring Security</span><span>JWT</span><span>Spring Data JPA</span><span>PostgreSQL</span><span>Docker</span></div><div className="project-details"><div><b>Stateless</b><small>SESSION DESIGN</small></div><div><b>RBAC</b><small>ACCESS CONTROL</small></div><div><b>Swagger</b><small>API EXPLORATION</small></div></div></div></article>
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <div className="section-kicker"><span>04</span><span className="kicker-line" /> THE TOOLKIT</div>
          <div className="section-heading reveal"><h2>Good tools.<br /><span className="serif-accent">Better outcomes.</span></h2><p>A practical toolkit built around clear APIs, reliable services, and teams that ship with confidence.</p></div>
          <div className="skill-grid reveal">{skillGroups.map(({icon: Icon,label,skills}) => <article className="skill-card" key={label}><div className="skill-icon"><Icon size={19} /></div><h3>{label}</h3><div className="skill-tags">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div>
          <div className="education-row"><div className="edu-label">EDUCATION</div><div><h3>M.Tech, Software Engineering <span>(part time)</span></h3><p>BITS Pilani · 2022 — 2025</p></div><div className="edu-rule" /><div><h3>B.E., Electronics & Communication</h3><p>Dayananda Sagar College of Engineering · 2015 — 2019</p></div></div>
          <div className="cert-row"><div className="edu-label">CERTIFICATIONS</div><span>Google Prompting Essentials</span><span>Neo4j Certified Professional</span><span>JavaScript Data Structures & Algorithms · freeCodeCamp</span></div>
        </section>

        <section className="contact-section section-wrap" id="contact"><div className="contact-card reveal"><div className="contact-orb" /><div className="section-kicker"><span>05</span><span className="kicker-line" /> WHAT’S NEXT</div><div className="contact-content"><div><h2>Let’s make<br /><span className="serif-accent">something matter.</span></h2><p>Have a challenging system, a thoughtful product, or a team that values good engineering? I’d like to hear about it.</p></div><a className="contact-button" href="mailto:madhunithin8@gmail.com">Start a conversation <ArrowUpRight size={18} /></a></div><div className="contact-bottom"><a href="mailto:madhunithin8@gmail.com"><Mail size={16} /> madhunithin8@gmail.com</a><span>BENGALURU, INDIA · IST</span></div></div></section>
      </main>
      <footer className="footer"><a className="brand" href="#home">NM<span>.</span></a><span>DESIGNED & BUILT WITH INTENTION · © {new Date().getFullYear()} NITHIN MADHU</span><div><a aria-label="LinkedIn profile" href="https://linkedin.com/in/nithinmadhu7" target="_blank" rel="noreferrer"><b className="social-text">in</b></a><a aria-label="GitHub profile" href="https://github.com/Nithin-Madhu" target="_blank" rel="noreferrer"><b className="social-text">GH</b></a><a aria-label="Email Nithin" href="mailto:madhunithin8@gmail.com"><Mail size={17} /></a></div></footer>
    </div>
  )
}

export default App


