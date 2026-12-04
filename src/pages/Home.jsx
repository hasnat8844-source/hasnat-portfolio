import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Eye, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import CvDownload from '../components/CvDownload.jsx'
import ProfileVisual from '../components/ProfileVisual.jsx'
import Reveal from '../components/Reveal.jsx'
import SocialLinks from '../components/SocialLinks.jsx'

const focusAreas = [
  { icon: BrainCircuit, title: 'Artificial Intelligence', text: 'Learning systems that solve practical problems.' },
  { icon: Eye, title: 'Computer Vision', text: 'Making visual data useful and understandable.' },
  { icon: Sparkles, title: 'Modern Software', text: 'Bringing intelligent ideas into real products.' },
]

function Home() {
  return (
    <div className="page-enter">
      <section className="home-hero page-container" id="top">
        <div className="hero-copy">
          <Reveal>
            <span className="eyebrow hero-eyebrow"><span className="status-dot" /> AI & COMPUTER VISION DEVELOPER</span>
            <h1>Hello, I&apos;m <span className="gradient-text">Muhammad Hasnat</span><span className="heading-period">.</span></h1>
            <p className="hero-role">AI &amp; Computer Vision Developer</p>
            <p className="hero-description">
              I build intelligent solutions using Artificial Intelligence, Machine Learning,
              Computer Vision, Deep Learning, and modern software technologies.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/projects">
                View my projects <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <CvDownload />
            </div>
            <SocialLinks className="hero-socials" />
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
            <span className="eyebrow"><span className="eyebrow-mark" /> WHAT I DO</span>
            <h2>Curiosity meets <span className="gradient-text">capability.</span></h2>
            <p>Exploring the intersection of intelligent technology and useful experiences.</p>
          </Reveal>
          <div className="focus-grid">
            {focusAreas.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 80}>
                <article className="focus-card">
                  <span className="focus-icon"><Icon size={20} aria-hidden="true" /></span>
                  <span className="focus-card-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Link to={index === 2 ? '/projects' : '/skills'} aria-label={`Explore ${title}`}>
                    Explore <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta-section section-block">
        <div className="page-container">
          <Reveal className="home-cta">
            <div>
              <span className="eyebrow"><span className="eyebrow-mark" /> HAVE A CHALLENGE?</span>
              <h2>Let&apos;s build something <span className="gradient-text">meaningful.</span></h2>
              <p>Share what you&apos;re working on and let&apos;s explore where intelligent technology can take it.</p>
            </div>
            <Link to="/contact" className="button button-primary">Start a conversation <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default Home
