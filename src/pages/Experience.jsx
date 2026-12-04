import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { professionalExperience } from '../data/experience.js'

function Experience() {
  return (
    <div className="page-enter">
      <section className="page-container interior-page">
        <PageHeading
          eyebrow="EXPERIENCE"
          title={<>Learning through <span className="gradient-text">practice.</span></>}
          description="Professional experience, supported by the supplied Solfreaks certificate. Academic projects and training are kept in their own sections."
        />
        <Reveal className="experience-record">
          <div className="experience-record-index">
            <span>01 / PROFESSIONAL</span>
            <span>2026</span>
          </div>
          <div className="experience-record-copy">
            <span className="eyebrow">PROFESSIONAL EXPERIENCE</span>
            <h2>{professionalExperience.title}</h2>
            <p className="experience-organization">{professionalExperience.organization}</p>
            <p className="experience-dates">{professionalExperience.dates}</p>
            <p className="experience-description">{professionalExperience.description}</p>
            <span className="eyebrow experience-project-label">PROJECTS NAMED IN THE CERTIFICATE</span>
            <ul className="experience-projects">
              {professionalExperience.projects.map((project) => <li key={project}>{project}</li>)}
            </ul>
          </div>
          <figure className="experience-document">
            <a
              href={`${import.meta.env.BASE_URL}${professionalExperience.certificate}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open redacted Solfreaks experience certificate"
            >
              <img
                src={`${import.meta.env.BASE_URL}${professionalExperience.certificate}`}
                alt="Solfreaks experience certificate for the AI and Android internship. The government ID number has been redacted."
                loading="lazy"
              />
              <span className="document-open">OPEN CERTIFICATE <ArrowUpRight size={14} aria-hidden="true" /></span>
            </a>
            <figcaption>Public copy · personal identifier redacted</figcaption>
          </figure>
        </Reveal>
        <div className="education-record">
          <div className="education-record-icon"><GraduationCap size={19} aria-hidden="true" /></div>
          <div>
            <span className="eyebrow">EDUCATION</span>
            <h2>Computer Science – Artificial Intelligence</h2>
            <p>View the supplied degree and institution details on the Education page.</p>
          </div>
          <Link to="/education" className="text-link">Education details <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  )
}

export default Experience
