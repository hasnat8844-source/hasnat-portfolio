import { useState } from 'react'
import PageHeading from '../components/PageHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import SkillCard from '../components/SkillCard.jsx'
import { skillGroups } from '../data/skills.js'

function Skills() {
  const [levels, setLevels] = useState({})

  function updateLevel(skillName, level) {
    setLevels((currentLevels) => ({ ...currentLevels, [skillName]: level }))
  }

  return (
    <div className="page-enter">
      <section className="page-container interior-page">
        <PageHeading
          eyebrow="TOOLS OF THE TRADE"
          title={<>Skills &amp; <span className="gradient-text">toolkit.</span></>}
          description="Technologies I work with and explore across AI, computer vision, and software development."
        />
        <p className="skills-hint">Proficiency levels are intentionally unset. Choose a level on each card to personalize this view.</p>
        <div className="skill-groups">
          {skillGroups.map((group, groupIndex) => (
            <section className="skill-group" key={group.name}>
              <Reveal className="skill-group-heading">
                <div>
                  <span className="eyebrow"><span className="eyebrow-mark" /> 0{groupIndex + 1} / SKILL SET</span>
                  <h2>{group.name}</h2>
                </div>
                <p>{group.description}</p>
              </Reveal>
              <div className="skills-grid">
                {group.skills.map((skill, index) => (
                  <Reveal key={skill.name} delay={index * 45}>
                    <SkillCard skill={skill} value={levels[skill.name] || ''} onChange={updateLevel} />
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Skills
