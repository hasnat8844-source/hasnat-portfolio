import { ArrowUpRight, BrainCircuit, Compass, Lightbulb, Target } from 'lucide-react'
import PageHeading from '../components/PageHeading.jsx'
import ProfileVisual from '../components/ProfileVisual.jsx'
import Reveal from '../components/Reveal.jsx'

const interests = [
  { icon: BrainCircuit, title: 'Intelligent systems', text: 'Artificial intelligence, machine learning, and deep learning.' },
  { icon: Lightbulb, title: 'Visual understanding', text: 'Computer vision, image processing, and object detection.' },
  { icon: Compass, title: 'Product thinking', text: 'Turning technical possibilities into useful, human-centered tools.' },
]

function About() {
  return (
    <div className="page-enter">
      <section className="page-container interior-page">
        <PageHeading
          eyebrow="A LITTLE ABOUT ME"
          title={<>Who am <span className="gradient-text">I?</span></>}
          description="A curious builder drawn to the ways intelligent technology can make a practical difference."
        />
        <div className="about-layout">
          <Reveal className="about-visual">
            <ProfileVisual />
          </Reveal>
          <Reveal className="about-copy" delay={100}>
            <span className="about-small-label">MUHAMMAD HASNAT / DEVELOPER</span>
            <h2>Building at the edge of <span className="gradient-text">intelligence.</span></h2>
            <p>
              I&apos;m Muhammad Hasnat, an AI and Computer Vision Developer. I build intelligent
              solutions using Artificial Intelligence, Machine Learning, Computer Vision,
              Deep Learning, and modern software technologies.
            </p>
            <p>
              My focus is on exploring how these fields can come together to solve real problems
              — from understanding visual information to creating thoughtful software experiences.
            </p>
            <div className="about-facts">
              <div><span>BACKGROUND</span><strong>AI · Vision · Software</strong></div>
              <div><span>CURRENT INTEREST</span><strong>Applied intelligence</strong></div>
            </div>
            <div className="about-signature">
              <span className="signature-name">Muhammad Hasnat</span>
              <span className="signature-caption">Curious by design <ArrowUpRight size={13} /></span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-block about-interests">
        <div className="page-container">
          <Reveal className="section-title">
            <span className="eyebrow"><span className="eyebrow-mark" /> WHAT DRIVES ME</span>
            <h2>Interests &amp; direction</h2>
            <p>A few themes that shape the work I want to do next.</p>
          </Reveal>
          <div className="interest-grid">
            {interests.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 80}>
                <article className="interest-card">
                  <Icon size={21} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="about-stats" delay={100}>
            <div className="stats-intro">
              <span className="eyebrow"><span className="eyebrow-mark" /> THE JOURNEY SO FAR</span>
              <h3>Milestones, <span className="gradient-text">your way.</span></h3>
              <p>Replace these placeholders with your verified experience and completed project counts.</p>
            </div>
            <div className="stat-item"><strong>—</strong><span>Years of experience</span></div>
            <div className="stat-item"><strong>—</strong><span>Completed projects</span></div>
            <Target className="stats-decoration" size={30} aria-hidden="true" />
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default About
