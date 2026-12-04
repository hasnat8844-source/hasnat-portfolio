function SkillCard({ skill, value, onChange }) {
  const Icon = skill.icon

  return (
    <article className="skill-card">
      <div className="skill-card-top">
        <span className="skill-icon"><Icon size={19} aria-hidden="true" /></span>
        <span className="skill-indicator" aria-hidden="true" />
      </div>
      <h3>{skill.name}</h3>
      <label className="skill-level-label" htmlFor={`level-${skill.name.replace(/\W/g, '-')}`}>
        Your level <span>(editable)</span>
      </label>
      <select
        id={`level-${skill.name.replace(/\W/g, '-')}`}
        value={value}
        onChange={(event) => onChange(skill.name, event.target.value)}
      >
        <option value="">Not set</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>
      {value && (
        <div className="skill-progress-track" aria-label={`${value} level`}>
          <span className={`skill-progress-fill level-${value.toLowerCase()}`} />
        </div>
      )}
    </article>
  )
}

export default SkillCard
