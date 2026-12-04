function SkillCard({ skill }) {
  const Icon = skill.icon

  return (
    <span className="skill-card">
      <Icon size={16} aria-hidden="true" />
      <span>{skill.name}</span>
    </span>
  )
}

export default SkillCard
