import { ArrowUpRight, BriefcaseBusiness, GraduationCap, Medal, Sparkles } from 'lucide-react'
import PageHeading from '../components/PageHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { experienceSections } from '../data/experience.js'

const sectionIcons = [GraduationCap, BriefcaseBusiness, BriefcaseBusiness, Sparkles, Medal]

function Experience() {
  return (
    <div className="page-enter">
      <section className="page-container interior-page">
        <PageHeading
          eyebrow="THE PATH SO FAR"
          title={<>Experience &amp; <span className="gradient-text">education.</span></>}
          description="A timeline for the milestones, learning, and work that shape my journey."
        />
        <div className="experience-intro">
          <span className="experience-line" />
          <p>Personal history is kept as a clear placeholder until verified details are added.</p>
          <span className="eyebrow">EDITABLE CONTENT / src/data/experience.js</span>
        </div>
        <div className="experience-sections">
          {experienceSections.map((section, index) => {
            const Icon = sectionIcons[index]
            return (
              <Reveal className="experience-section" key={section.title} delay={index * 45}>
                <div className="experience-section-icon"><Icon size={19} aria-hidden="true" /></div>
                <div className="experience-section-content">
                  <div className="experience-section-heading">
                    <div>
                      <span className="eyebrow">0{index + 1} / JOURNEY</span>
                      <h2>{section.title}</h2>
                    </div>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </div>
                  {section.entries.length ? (
                    <div className="timeline">
                      {section.entries.map((entry) => (
                        <article className="timeline-entry" key={`${entry.title}-${entry.date}`}>
                          <span className="timeline-dot" />
                          <span className="timeline-date">{entry.date}</span>
                          <h3>{entry.title}</h3>
                          <p className="timeline-organization">{entry.organization}</p>
                          {entry.description && <p>{entry.description}</p>}
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="experience-placeholder">{section.description}</p>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Experience
