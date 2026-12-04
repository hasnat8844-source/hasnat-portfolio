import PageHeading from '../components/PageHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import SkillCard from '../components/SkillCard.jsx'
import { skillGroups } from '../data/skills.js'

function Skills() {
  return (
    <div className="page-enter">
      <section className="page-container interior-page">
        <PageHeading
          eyebrow="TECHNICAL SKILLS"
          title={<>A working <span className="gradient-text">toolkit.</span></>}
          description="A practical mix of AI/ML, web development, and Flutter app development, grounded in projects and internship experience."
        />
        <p className="skills-hint">
          Skills are grouped by area without self-assigned proficiency ratings.
        </p>
        <div className="skill-groups">
          {skillGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon
            return (
              <section className="skill-group" key={group.name}>
                <Reveal className="skill-group-heading">
                  <div>
                            <span className="eyebrow">0{groupIndex + 1} / SKILL SET</span>
                    <h2>{group.name}</h2>
                  </div>
                  <p>{group.description}</p>
                </Reveal>
                {group.skills.length ? (
                  <div className="skills-grid">
                    {group.skills.map((skill, index) => (
                      <Reveal key={skill.name} delay={index * 35}>
                        <SkillCard skill={skill} />
                      </Reveal>
                    ))}
                  </div>
                ) : (
                  <Reveal className="skills-unverified">
                    <GroupIcon size={17} aria-hidden="true" />
                    <p>{group.description}</p>
                  </Reveal>
                )}
              </section>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Skills
