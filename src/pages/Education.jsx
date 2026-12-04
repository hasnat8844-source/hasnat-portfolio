import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { education } from '../data/experience.js'

function Education() {
  return (
    <div className="page-enter">
      <section className="page-container interior-page education-page">
        <PageHeading
          eyebrow="EDUCATION"
          title={<>A foundation in <span className="gradient-text">artificial intelligence.</span></>}
          description="Academic background and field of study, presented without adding dates or completion details that were not supplied."
        />
        <Reveal className="education-feature">
          <div className="education-feature-index">
            <span>01 / DEGREE</span>
            <GraduationCap size={24} aria-hidden="true" />
          </div>
          <div className="education-feature-copy">
            <span className="eyebrow">COMPUTER SCIENCE</span>
            <h2>{education.degree}</h2>
            <p>{education.institution}</p>
          </div>
          <Link className="text-link" to="/certificates">
            View training certificates <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal className="education-note">
          <span className="eyebrow">AREAS OF INTEREST</span>
          <p>Artificial intelligence, machine learning, deep learning, natural language processing, and computer vision.</p>
        </Reveal>
      </section>
    </div>
  )
}

export default Education
