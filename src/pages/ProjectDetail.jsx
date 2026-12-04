import { ArrowLeft, ArrowUpRight, Check, ExternalLink, Play, Sparkles } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import ProjectMedia from '../components/ProjectMedia.jsx'
import Reveal from '../components/Reveal.jsx'
import { projects } from '../data/projects.js'

function ExternalProjectLink({ href, children, primary = false }) {
  let safeHref = ''
  try {
    const url = new URL(href)
    if (url.protocol === 'https:') safeHref = url.href
  } catch {
    return null
  }

  if (!safeHref) return null
  return (
    <a
      className={`button${primary ? ' button-primary' : ' button-quiet'}`}
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children} <ExternalLink size={15} aria-hidden="true" />
    </a>
  )
}

function getProjectVideo(videoUrl) {
  if (!videoUrl) return null

  if (videoUrl.startsWith('/') && !videoUrl.startsWith('//') && /\.(mp4|webm|ogg)$/i.test(videoUrl)) {
    return { type: 'file', src: videoUrl }
  }

  try {
    const url = new URL(videoUrl)
    if (url.protocol !== 'https:') return null

    if (url.hostname === 'youtu.be') {
      const videoId = url.pathname.slice(1)
      return /^[\w-]{11}$/.test(videoId)
        ? { type: 'embed', src: `https://www.youtube-nocookie.com/embed/${videoId}` }
        : { type: 'link', src: url.href }
    }

    if (url.hostname === 'youtube.com' || url.hostname === 'www.youtube.com') {
      const videoId = url.searchParams.get('v')
      return videoId && /^[\w-]{11}$/.test(videoId)
        ? { type: 'embed', src: `https://www.youtube-nocookie.com/embed/${videoId}` }
        : { type: 'link', src: url.href }
    }

    if (url.hostname === 'vimeo.com' || url.hostname === 'www.vimeo.com') {
      const videoId = url.pathname.match(/^\/(\d+)\/?$/)?.[1]
      return videoId
        ? { type: 'embed', src: `https://player.vimeo.com/video/${videoId}` }
        : { type: 'link', src: url.href }
    }

    if (/\.(mp4|webm|ogg)$/i.test(url.pathname)) {
      return { type: 'file', src: url.href }
    }

    return { type: 'link', src: url.href }
  } catch {
    return null
  }
}

function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <div className="page-enter">
        <section className="page-container interior-page project-not-found">
          <PageHeading
            eyebrow="PROJECT NOT FOUND"
            title={<>This project isn&apos;t <span className="gradient-text">published.</span></>}
            description="It may have moved, or its verified details have not been added to the project catalog yet."
          />
          <Link className="button button-primary" to="/projects">
            <ArrowLeft size={15} aria-hidden="true" /> Back to projects
          </Link>
        </section>
      </div>
    )
  }

  const screenshots = project.screenshots || []
  const features = project.features || []
  const video = getProjectVideo(project.videoUrl)

  return (
    <div className="page-enter">
      <section className="page-container interior-page project-detail">
        <Link className="back-link" to="/projects"><ArrowLeft size={14} /> All projects</Link>
        <PageHeading
          eyebrow={project.category}
          title={project.title}
          description={project.description}
        />
        <Reveal className="project-detail-cover">
          <ProjectMedia
            className={`project-detail-cover-image${project.coverFit === 'contain' ? ' project-detail-cover-image-contain' : ''}`}
            src={project.coverImage}
            alt={project.coverAlt || `${project.title} cover`}
            placeholder="No project cover image is available"
          />
          <span className="project-detail-cover-label"><Sparkles size={14} /> PROJECT OVERVIEW</span>
        </Reveal>

        <div className="project-detail-layout">
          <div className="project-detail-main">
            <Reveal className="project-story-grid">
              <article className="project-story-card">
                <span className="eyebrow"><span className="eyebrow-mark" /> THE CHALLENGE</span>
                <h2>The problem</h2>
                <p>{project.problem || 'Add the verified problem statement for this project in src/data/projects.js.'}</p>
              </article>
              <article className="project-story-card">
                <span className="eyebrow"><span className="eyebrow-mark" /> THE APPROACH</span>
                <h2>The solution</h2>
                <p>{project.solution || 'Add details about the solution you implemented in src/data/projects.js.'}</p>
              </article>
            </Reveal>

            <Reveal className="project-detail-section">
              <div className="detail-section-heading">
                <span className="eyebrow"><span className="eyebrow-mark" /> WHAT IT DOES</span>
                <h2>Key features</h2>
              </div>
              {features.length ? (
                <ul className="project-feature-list">
                  {features.map((feature) => (
                    <li key={feature}><span><Check size={13} /></span>{feature}</li>
                  ))}
                </ul>
              ) : <p className="project-detail-placeholder">Add verified project features in <code>src/data/projects.js</code>.</p>}
            </Reveal>

            <Reveal className="project-detail-section">
              <div className="detail-section-heading">
                <span className="eyebrow"><span className="eyebrow-mark" /> BEHIND THE BUILD</span>
                <h2>Project screenshots</h2>
              </div>
              {screenshots.length ? (
                <div className="project-gallery">
                  {screenshots.map((screenshot, index) => (
                    <figure className="project-gallery-item" key={`${screenshot.src}-${index}`}>
                      <ProjectMedia
                        className="project-gallery-image"
                        src={screenshot.src}
                        alt={screenshot.alt || `${project.title} screenshot`}
                        placeholder="Screenshot unavailable"
                      />
                      {screenshot.caption && <figcaption>{screenshot.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              ) : <p className="project-detail-placeholder">No additional screenshots are available for this repository.</p>}
              {video?.type === 'file' && (
                <video className="project-video" controls playsInline preload="none" aria-label={`${project.title} demo video`}>
                  <source src={video.src} />
                  Your browser does not support embedded video.
                </video>
              )}
              {video?.type === 'embed' && (
                <iframe
                  className="project-video-embed"
                  src={video.src}
                  title={`${project.title} demo video`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
              {video?.type === 'link' && (
                <a className="project-video-link" href={video.src} target="_blank" rel="noreferrer">
                  <span><Play size={15} fill="currentColor" /></span>
                  Watch project demo <ArrowUpRight size={14} />
                </a>
              )}
            </Reveal>
          </div>

          <aside className="project-detail-sidebar">
            <Reveal className="project-info-card">
              <span className="eyebrow"><span className="eyebrow-mark" /> PROJECT INFO</span>
              <div className="project-info-row">
                <span>Category</span>
                <strong>{project.category}</strong>
              </div>
              {project.completionDate && (
                <div className="project-info-row">
                  <span>Completed</span>
                  <strong>{project.completionDate}</strong>
                </div>
              )}
              <div className="project-info-divider" />
              <span className="project-info-label">TECHNOLOGIES</span>
              <div className="project-tags">
                {(project.technologies || []).map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="project-detail-actions">
                <ExternalProjectLink href={project.demoUrl} primary>Live demo</ExternalProjectLink>
                <ExternalProjectLink href={project.githubUrl}>GitHub repository</ExternalProjectLink>
              </div>
              {!project.demoUrl && !project.githubUrl && (
                <p className="project-detail-placeholder">Links are shown when real project URLs are configured.</p>
              )}
            </Reveal>
          </aside>
        </div>
      </section>
    </div>
  )
}

export default ProjectDetail
