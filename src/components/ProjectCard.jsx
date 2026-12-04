import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectMedia from './ProjectMedia.jsx'

function getExternalUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : ''
  } catch {
    return ''
  }
}

function ProjectAction({ href, children }) {
  const safeHref = getExternalUrl(href)
  if (!safeHref) return null
  return (
    <a className="project-action" href={safeHref} target="_blank" rel="noreferrer">
      {children} <ExternalLink size={13} aria-hidden="true" />
    </a>
  )
}

function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <div className="project-art">
        <ProjectMedia
          className="project-cover-image"
          src={project.coverImage}
          alt={`${project.title} project cover`}
          placeholder="Add a project cover image"
        />
        <span className="project-art-index">PROJECT / {String(index + 1).padStart(2, '0')}</span>
        <span className="project-category">{project.category}</span>
      </div>
      <div className="project-card-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {(project.technologies || []).map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-actions">
          <Link className="project-action project-action-primary" to={`/projects/${project.slug}`}>
            View details <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
          <ProjectAction href={project.githubUrl}>GitHub</ProjectAction>
          <ProjectAction href={project.demoUrl}>Live demo</ProjectAction>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
