import { ArrowUpRight, BrainCircuit, Code2, Eye, GitBranch } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import Reveal from '../components/Reveal.jsx'

const highlights = [
  {
    icon: BrainCircuit,
    title: 'Applied machine learning',
    text: 'Tabular classification workflows, preprocessing, model comparison, and evaluation.',
  },
  {
    icon: Eye,
    title: 'Computer vision',
    text: 'Image processing and image-classification projects using OpenCV and deep-learning tools.',
  },
  {
    icon: Code2,
    title: 'Web & app development',
    text: 'Responsive React websites and Flutter app features contributed during internship.',
  },
  {
    icon: GitBranch,
    title: 'Practical, documented work',
    text: 'Public notebooks and READMEs make project scope, techniques, and limitations inspectable.',
  },
]

function About() {
  return (
    <div className="page-enter">
      <section className="page-container interior-page">
        <PageHeading
          eyebrow="ABOUT"
          title={<>A practice in <span className="gradient-text">curiosity.</span></>}
          description="An introduction to the questions I explore, the way I approach a project, and the work I hope to do next."
        />
        <div className="about-editorial">
          <Reveal className="about-side-note">
            <span>MUHAMMAD HASNAT ABBASI</span>
            <span>AI/ML · WEB · APP DEVELOPER</span>
            <span>01 — PROFILE</span>
          </Reveal>
          <Reveal className="about-copy" delay={80}>
            <h2>From a question to a <em>working experiment.</em></h2>
            <p>
              My academic background is a Bachelor of Science in Computer Science – Artificial
              Intelligence at BIMS, PMAS Arid Agriculture University in Rawalpindi. My interests
              include machine learning, deep learning, NLP, and computer vision.
            </p>
            <p>
              I&apos;ve explored these areas through academic and personal projects, and completed
              practical AI training at TechBloom. My AI and Android internship at Solfreaks
              provided experience contributing to AI-enabled mobile-app work.
            </p>
            <p>
              My approach is to understand the data, build a repeatable workflow, compare results,
              and document limitations. I&apos;m seeking junior developer roles with IT companies
              and software houses, where I can contribute across web, Flutter app, and AI/ML work.
              I also welcome new client projects.
            </p>
            <Link className="text-link about-project-link" to="/projects">
              Read the project notes <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-block about-interests">
        <div className="page-container">
          <Reveal className="section-title">
            <span className="eyebrow">PROFESSIONAL HIGHLIGHTS</span>
            <h2>What the work reflects</h2>
            <p>Areas of practice visible in my public projects, without inflated metrics or claims.</p>
          </Reveal>
          <div className="interest-list">
            {highlights.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 80}>
                <article className="interest-row">
                  <span className="interest-index">0{index + 1}</span>
                  <Icon size={19} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="about-note" delay={100}>
            <span className="eyebrow">A NOTE ON SCOPE</span>
            <p>
              Public repositories currently focus on AI/ML notebooks. This portfolio demonstrates
              my web work, and my Flutter experience includes internship contributions. I welcome
              new client projects without claiming unpublished client work.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default About
