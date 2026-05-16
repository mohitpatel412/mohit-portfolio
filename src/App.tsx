import './App.css'
import type { ReactNode } from 'react'
import { certifications, experience, heroMetrics, projects, skills } from './data/portfolioData'
import { icons, metricIconMap } from './components/icons'

function SectionHeading({
  icon,
  title,
  subtitle,
}: {
  icon: ReactNode
  title: string
  subtitle: string
}) {
  return (
    <div className="section-head">
      <h2>
        <span className="heading-icon svg-icon">{icon}</span>
        {title}
      </h2>
      <p>{subtitle}</p>
    </div>
  )
}

function App() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <p className="logo">Mohit Patel</p>
          <p className="role-tag">SDE II @ Autodesk</p>
        </div>
        <nav className="topbar-nav">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="topbar-actions">
          <a className="resume-btn" href="/Mohit-Patel-Resume.pdf" download="Mohit-Patel-Resume.pdf">
            Download Resume
          </a>
          <a className="header-cta" href="mailto:mohitpatel040102@gmail.com">
            Let&apos;s Talk
          </a>
        </div>
      </header>

      <main className="container">
        <section className="hero block">
          <div className="hero-copy">
            <p className="kicker">Pune, India | Frontend + Full-stack Engineer</p>
            <h1>Shipping measurable product impact through React architecture and delivery systems.</h1>
            <p>
              Promoted in 22 months by consistently improving user experience speed, engineering productivity, and release reliability.
            </p>
            <div className="cta-row">
              <a href="mailto:mohitpatel040102@gmail.com">Email</a>
              <a href="https://www.linkedin.com/in/mohit04patel/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/mohitpatel412" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>
          <div className="hero-metrics">
            {heroMetrics.map((metric) => (
              <article key={metric.label}>
                <span>{metric.value}</span>
                <p>
                  <span className="inline-icon svg-icon metric-icon">{metricIconMap[metric.icon]}</span>
                  {metric.label}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="experience">
          <SectionHeading
            icon={icons.experience}
            title="Experience Journey"
            subtitle="From test reliability foundations to owning performance and architecture."
          />
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.role}>
                <div className="year">{item.year}</div>
                <div className="marker" aria-hidden="true"></div>
                <div className="timeline-card">
                  <div className="timeline-top">
                    <p className="title">{item.role}</p>
                    <span className="impact-pill">{item.impact}</span>
                  </div>
                  <p className="meta">
                    {item.company} | {item.duration}
                  </p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="projects">
          <SectionHeading
            icon={icons.projects}
            title="Featured Projects"
            subtitle="Systems I built with clear technical depth and measurable outcomes."
          />
          <div className="project-rail">
            {projects.map((project, index) => (
              <article className="project-row" key={project.title}>
                <p className="project-index">0{index + 1}</p>
                <div className="project-body">
                  <div className="project-head">
                    <p className="title">{project.title}</p>
                    <span className="project-highlight">{project.highlight}</span>
                  </div>
                  <p className="meta">{project.stack}</p>
                  <p className="project-summary">{project.points[0]}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                    <span className="inline-icon svg-icon link-icon">{icons.link}</span>
                    Open Repository
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="skills">
          <SectionHeading
            icon={icons.skills}
            title="Core Skills"
            subtitle="Frontend systems, delivery tooling, and reliability engineering."
          />
          <div className="skills">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="block" id="certifications">
          <SectionHeading
            icon={icons.cert}
            title="Certifications"
            subtitle="Foundational certifications across frontend, backend, and JavaScript systems."
          />
          <ol className="cert-rail">
            {certifications.map((cert) => (
              <li key={cert.title}>
                <p>{cert.title}</p>
                <a href={cert.link} target="_blank" rel="noreferrer">
                  <span className="inline-icon svg-icon verify-icon">{icons.external}</span>
                  Verify
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="block contact" id="contact">
          <SectionHeading
            icon={icons.contact}
            title="Let's Build"
            subtitle="Open to frontend/full-stack roles where product impact and engineering quality both matter."
          />
          <div className="contact-strip">
            <span className="prompt">mohit@portfolio:~$</span>
            <a href="mailto:mohitpatel040102@gmail.com">
              <span className="inline-icon svg-icon email-icon">{icons.email}</span>email
            </a>
            <a href="tel:+919617958444">
              <span className="inline-icon svg-icon phone-icon">{icons.phone}</span>call
            </a>
            <a href="https://www.linkedin.com/in/mohit04patel/" target="_blank" rel="noreferrer">
              <span className="inline-icon svg-icon linkedin-icon">{icons.linkedin}</span>linkedin
            </a>
            <a href="https://github.com/mohitpatel412" target="_blank" rel="noreferrer">
              <span className="inline-icon svg-icon github-icon">{icons.github}</span>github
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
