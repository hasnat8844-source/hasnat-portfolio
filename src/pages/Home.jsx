import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Eye, Github } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CvDownload from '../components/CvDownload.jsx'
import ProfileVisual from '../components/ProfileVisual.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { projects } from '../data/projects.js'
import { contactDetails } from '../data/socialLinks.js'

const focusAreas = [
  { icon: BrainCircuit, title: 'Applied machine learning', text: 'Tabular classification, model comparison, and evaluation.' },
  { icon: Eye, title: 'Computer vision', text: 'Image processing, detection, and visual classification.' },
  { icon: Code2, title: 'Web & app development', text: 'Responsive React websites and cross-platform Flutter apps.' },
]

const rotatingFocus = [
  'Artificial Intelligence',
  'Machine Learning',
  'Computer Vision',
  'Web Development',
  'Flutter App Development',
]

function AnimatedFocus() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % rotatingFocus.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <p className="hero-focus">
      <span className="eyebrow">EXPLORING /</span>
      <span className="hero-focus-term" aria-hidden="true" key={rotatingFocus[activeIndex]}>
        {rotatingFocus[activeIndex]}
      </span>
      <span className="sr-only">
        Artificial Intelligence, Machine Learning, Computer Vision, Web Development, and Flutter App Development
      </span>
    </p>
  )
}

function Home() {
  return (
    <div className="page-enter">
      <section className="home-hero page-container" id="top">
        <div className="hero-copy">
          <Reveal>
            <span className="eyebrow hero-eyebrow">MUHAMMAD HASNAT ABBASI / AI · WEB · APP DEVELOPER</span>
            <h1 className="hero-name">
              <span className="hero-name-line">Web, mobile,</span>
              <span className="hero-name-line">and intelligent</span>
              <span className="hero-name-line"><em>software.</em></span>
            </h1>
            <p className="hero-role">AI/ML · Web · Flutter App Developer</p>
            <AnimatedFocus />
            <p className="hero-description">
              I build responsive websites, Flutter mobile apps, and practical AI projects. I&apos;m
              open to junior roles with IT companies and software houses, and to client work on
              useful digital products.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/projects">
                Explore projects <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <CvDownload />
              <Link className="hero-contact-link" to="/contact">Contact <ArrowUpRight size={14} aria-hidden="true" /></Link>
            </div>
            <div className="hero-meta">
              <span>PROJECT INDEX / LIVE PUBLIC REPOSITORIES</span>
              {contactDetails.github && (
                <a className="hero-github-link" href={contactDetails.github} target="_blank" rel="noopener noreferrer">
                  <Github size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>
        </div>
        <Reveal className="hero-art-wrap" delay={130}>
          <ProfileVisual />
        </Reveal>
        <a className="scroll-cue" href="#what-i-do" aria-label="Scroll to explore">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-cue-icon"><ArrowDown size={15} /></span>
        </a>
      </section>

      <section className="focus-section section-block" id="what-i-do">
        <div className="page-container">
          <Reveal className="focus-heading">
            <span className="eyebrow">AREAS OF FOCUS</span>
            <h2>Learning by <span className="gradient-text">building.</span></h2>
            <p>My work spans machine learning, computer vision, responsive web development, and cross-platform Flutter apps.</p>
          </Reveal>
          <div className="focus-grid">
            {focusAreas.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 80}>
                <article className="focus-card">
                    <span className="focus-card-number">0{index + 1}</span>
                    <span className="focus-icon"><Icon size={19} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Link to="/skills" aria-label={`Explore ${title}`}>
                    Explore <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-projects section-block" id="projects">
        <div className="page-container">
          <Reveal className="home-projects-heading">
            <div>
              <span className="eyebrow">SELECTED PROJECTS</span>
              <h2>Work, grounded in <span className="gradient-text">practice.</span></h2>
            </div>
            <Link className="text-link" to="/projects">Explore all projects <ArrowUpRight size={15} /></Link>
          </Reveal>
          <Reveal className="home-project-feature">
            <ProjectCard project={projects[0]} index={0} layout="feature" headingLevel="h3" />
          </Reveal>
          <div className="project-pair home-project-pair">
            {projects.slice(1, 3).map((project, index) => (
              <Reveal key={project.slug} delay={index * 70}>
                <ProjectCard project={project} index={index + 1} layout="split" headingLevel="h3" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta-section section-block">
        <div className="page-container">
          <Reveal className="home-cta">
            <div>
              <span className="eyebrow">OPEN TO ROLES & CLIENT PROJECTS</span>
              <h2>Have a web, app, or <span className="gradient-text">AI idea?</span></h2>
              <p>
                I&apos;m seeking junior roles with IT companies and software houses, and welcome
                client projects for websites and Flutter mobile apps.
              </p>
            </div>
            <Link to="/contact" className="button button-primary">Contact me <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default Home
