'use client'
import { useEffect, useRef, useState } from 'react'
import GalaxyCanvas from '@/components/GalaxyCanvas'

const LINKS = {
  linkedin: 'https://www.linkedin.com/in/usman-zahoor-14ba27318',
  github: 'https://github.com/usmanzahoor505-del',
  email: 'usmanzahoor50512@gmail.com',
  whatsapp: 'https://wa.me/923141595442',
  phoneDisplay: '+92 314 1595442',
  location: 'Shakriyal, Rawalpindi, Pakistan',
}

const SKILLS = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Next.js', 'ReactJS', 'React Native', 'Flutter'] },
  { group: 'Backend & APIs', items: ['Node.js', 'C# / ASP.NET MVC', 'ASP.NET Web APIs'] },
  { group: 'Databases', items: ['Supabase', 'MySQL'] },
  { group: 'Languages', items: ['Python', 'Java', 'C#', 'JavaScript', 'SQL'] },
]

const EXPERIENCE = [
  {
    role: 'Full Stack Developer',
    org: 'Soft Skills Engineering',
    period: 'Currently Employed',
    points: ['Building and shipping full-stack web products end to end across frontend and backend.'],
  },
  {
    role: 'Software Engineering Intern',
    org: 'High Tech Software House',
    period: '1-Month Remote Internship',
    points: [
      'Contributed to real-world software projects using core web technologies.',
      'Built and optimized responsive interface components with HTML, CSS and JavaScript.',
    ],
  },
]

const PROJECTS = [
  {
    name: 'TradeMaster Pro',
    tag: 'Web Platform & Trading Bot',
    desc: 'Automated trading website and web-bot system for managing active financial logistics, with an intelligent AI bot wired into a modern, high-performance frontend.',
    tech: ['Next.js', 'C#', 'AI Automation'],
  },
  {
    name: 'Sara AI Assistant',
    tag: 'AI & Automation System',
    desc: 'Advanced AI assistant with multi-platform automation — WhatsApp Automation, Application Automation and YouTube Automation workflows for streamlined operations.',
    tech: ['AI', 'Automation', 'WhatsApp API'],
  },
  {
    name: 'E-Commerce Web Store',
    tag: 'uzquetta.com',
    desc: 'Designed and deployed a personalized, fully operational online store facilitating smooth retail and commercial operations.',
    tech: ['ReactJS', 'Node.js'],
  },
  {
    name: 'GnnPro WD Calculator',
    tag: 'Web Application',
    desc: 'Efficient utility and matrix-calculation tool tailored for specialized client business logistics.',
    tech: ['ReactJS', 'Node.js', 'Supabase'],
  },
  {
    name: 'ZeeTech Home Services',
    tag: 'Mobile Application',
    desc: 'Mobile app dedicated to managing home-based service provisions and workflow automation.',
    tech: ['Flutter', 'Java'],
  },
  {
    name: 'Easy Rent App',
    tag: 'Final Year Project',
    desc: 'Comprehensive cross-platform rental platform built as a university capstone, integrating mobile clients with robust backend services.',
    tech: ['React Native', 'ASP.NET Web APIs'],
  },
  {
    name: 'Flight Management System',
    tag: 'Desktop Application',
    desc: 'Structural desktop client to manage corporate operations, scheduling and flight itineraries.',
    tech: ['C# WinForms', 'ASP.NET'],
  },
]

const EDUCATION = [
  { degree: 'BS Computer Science (BSCS)', school: 'Barani Institute of Information Technology (BIIT) / AAUR', period: 'Currently in 8th Semester' },
  { degree: 'Intermediate (FSc)', school: 'Concordia College Rawalpindi', period: '2020 – 2022' },
  { degree: 'Matriculation (Computer Science)', school: 'New Siddeeq Public School', period: '2018 – 2020' },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('in')
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function Home() {
  useReveal()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <GalaxyCanvas />

      <nav className={`nav${scrolled ? ' nav-solid' : ''}`}>
        <a href="#top" className="logo">USMAN&nbsp;ZAHOOR</a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero-inner" data-reveal>
            <span className="kicker">Full Stack Developer</span>
            <h1 className="hero-name">USMAN ZAHOOR</h1>
            <p className="hero-sub">
              I build web, mobile and AI automation systems — from modern React &amp;
              Next.js frontends to Node.js and C#/ASP.NET backends.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
              <a className="btn btn-ghost" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon /> LinkedIn
              </a>
              <a className="btn btn-ghost" href={LINKS.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon /> GitHub
              </a>
            </div>
            <div className="hero-meta">{LINKS.location}</div>
          </div>
          <div className="scroll-hint" aria-hidden="true"><span /></div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <h2 className="sec-title" data-reveal>About</h2>
          <p className="about-text" data-reveal>
            I&apos;m a Full Stack Developer pursuing a BS in Computer Science, focused on
            building responsive, high-performance products. I enjoy working across the
            stack — crafting clean React &amp; Next.js interfaces, wiring up Node.js and
            ASP.NET services, and integrating AI &amp; automation into real-world workflows.
            I&apos;m driven to keep learning and to deliver dependable software in dynamic teams.
          </p>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <h2 className="sec-title" data-reveal>Skills</h2>
          <div className="skills-grid">
            {SKILLS.map((s) => (
              <div className="skill-card" data-reveal key={s.group}>
                <h3>{s.group}</h3>
                <div className="chips">
                  {s.items.map((i) => <span className="chip" key={i}>{i}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="work" className="section">
          <h2 className="sec-title" data-reveal>Experience</h2>
          <div className="timeline">
            {EXPERIENCE.map((e, i) => (
              <div className="tl-item" data-reveal key={i}>
                <div className="tl-dot" />
                <div className="tl-body">
                  <div className="tl-top">
                    <h3>{e.role}</h3>
                    <span className="tl-period">{e.period}</span>
                  </div>
                  <div className="tl-org">{e.org}</div>
                  <ul>{e.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <h2 className="sec-title" data-reveal>Projects</h2>
          <div className="proj-grid">
            {PROJECTS.map((p, i) => (
              <article className="proj-card" data-reveal key={i} style={{ transitionDelay: `${(i % 3) * 60}ms` }}>
                <div className="proj-head">
                  <h3>{p.name}</h3>
                  <span className="proj-tag">{p.tag}</span>
                </div>
                <p>{p.desc}</p>
                <div className="chips">
                  {p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section">
          <h2 className="sec-title" data-reveal>Education</h2>
          <div className="edu-list">
            {EDUCATION.map((e, i) => (
              <div className="edu-item" data-reveal key={i}>
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-school">{e.school}</div>
                <div className="edu-period">{e.period}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact">
          <h2 className="sec-title" data-reveal>Let&apos;s work together</h2>
          <p className="about-text" data-reveal>
            Have a project in mind or a role to fill? Tap below to message me directly on WhatsApp.
          </p>
          <div className="contact-actions" data-reveal>
            <a className="btn btn-primary lg" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> {LINKS.phoneDisplay}
            </a>
            <a className="btn btn-ghost lg" href={`mailto:${LINKS.email}`}>
              <MailIcon /> {LINKS.email}
            </a>
          </div>
          <div className="contact-socials" data-reveal>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
            <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
          </div>
        </section>

        <footer className="footer">
          © {new Date().getFullYear()} Usman Zahoor · Full Stack Developer
        </footer>
      </main>
    </>
  )
}

/* ---- inline icons ---- */
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.33 4.95L2 22l5.3-1.39c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2zm0 18.02c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.1 8.1 0 0 1-1.24-4.31c0-4.49 3.65-8.14 8.14-8.14 4.49 0 8.14 3.65 8.14 8.14 0 4.49-3.65 8.14-8.14 8.14zm4.47-6.1c-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.78.96-.14.16-.29.18-.53.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.29.36-.43.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42l-.47-.01c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2.01 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.57.18 1.1.16 1.51.1.46-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
    </svg>
  )
}
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.64h.05c.53-1 1.82-2.05 3.75-2.05C20.4 8.59 22 10.5 22 14.06V21h-4v-6.1c0-1.45-.03-3.32-2.02-3.32-2.02 0-2.33 1.58-2.33 3.21V21H9z" />
    </svg>
  )
}
function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49l-.01-1.7c-2.78.62-3.37-1.36-3.37-1.36-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
    </svg>
  )
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
    </svg>
  )
}
