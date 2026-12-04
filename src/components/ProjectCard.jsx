import { ArrowUpRight, BrainCircuit, ExternalLink, GitFork, Star } from 'lucide-react'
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
    <a className="project-action" href={safeHref} target="_blank" rel="noopener noreferrer">
      {children} <ExternalLink size={13} aria-hidden="true" />
    </a>
  )
}

function ProjectCard({ project, index, layout = 'split', headingLevel = 'h2' }) {
  const Icon = project.icon || BrainCircuit
  const Heading = headingLevel

  return (
    <article className={`project-entry project-entry-${layout}`}>
      <figure className="project-art">
        {project.coverImage ? (
          <ProjectMedia
            className={`project-cover-image${project.coverFit === 'contain' ? ' project-cover-image-contain' : ''}`}
            src={project.coverImage}
            alt={project.coverAlt || project.screenshots?.[0]?.alt || `${project.title} image from its repository`}
            placeholder={`${project.title} repository image unavailable`}
          />
        ) : (
          <div
            className={`project-art-illustration concept-${project.visual || 'study'}`}
            role="img"
            aria-label={`${project.title}: conceptual illustration, not an application screenshot`}
          >
            <span className="concept-index">FIELD NOTE / {String(index + 1).padStart(2, '0')}</span>
            <span className="concept-orbit concept-orbit-one" />
            <span className="concept-orbit concept-orbit-two" />
            <span className="concept-mark"><Icon size={50} strokeWidth={1.15} aria-hidden="true" /></span>
            <span className="concept-coordinate">CONCEPTUAL ART<br />NOT A SCREENSHOT</span>
          </div>
        )}
        <figcaption className="project-art-caption">
          {project.coverLabel || (project.coverImage ? 'GitHub notebook output' : 'Interpretive visual · no screenshot supplied')}
          <span>{project.category}</span>
        </figcaption>
      </figure>
      <div className="project-entry-content">
        <span className="project-entry-index">
          {project.featuredOrder !== undefined && project.featuredOrder < Number.MAX_SAFE_INTEGER
            ? `FEATURED / ${String(project.featuredOrder + 1).padStart(2, '0')}`
            : `${project.featured ? 'FEATURED' : 'REPOSITORY'} / ${String(index + 1).padStart(2, '0')}`}
        </span>
        <Heading>{project.title}</Heading>
        <p className="project-description">{project.description}</p>
        {project.language && <p className="project-repository-language">GitHub language · {project.language}</p>}
        {typeof project.stars === 'number' && (
          <div className="project-repository-stats">
            <span><Star size={13} aria-hidden="true" /> {project.stars} stars</span>
            <span><GitFork size={13} aria-hidden="true" /> {project.forks} forks</span>
            {project.updatedAt && (
              <time dateTime={project.updatedAt}>
                Updated {new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(project.updatedAt))}
              </time>
            )}
          </div>
        )}
        <div className="project-tags">
          {(project.technologies || []).slice(0, 7).map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-actions">
          {project.slug && (
            <Link className="project-action project-action-primary" to={`/projects/${project.slug}`}>
              Project notes <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          )}
          <ProjectAction href={project.githubUrl}>GitHub repository</ProjectAction>
          {project.demoUrl && <ProjectAction href={project.demoUrl}>Live demo</ProjectAction>}
          {project.homepageUrl && <ProjectAction href={project.homepageUrl}>Project homepage</ProjectAction>}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
