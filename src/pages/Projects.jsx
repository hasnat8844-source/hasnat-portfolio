import { useEffect, useMemo, useState } from 'react'
import { RefreshCw, Search } from 'lucide-react'
import PageHeading from '../components/PageHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { projects } from '../data/projects.js'
import usePublicRepositories from '../hooks/usePublicRepositories.js'

const pageSize = 6

function getHttpsUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : ''
  } catch {
    return ''
  }
}

function createProjectList(repositories) {
  return repositories.map((repository) => {
    const configuredProject = projects.find(
      (project) => project.repoName.toLocaleLowerCase() === repository.name.toLocaleLowerCase(),
    )
    const isPortfolioRepository = repository.name.toLocaleLowerCase() === 'hasnat-portfolio'
    const discoveredTechnologies = [repository.language, ...repository.topics].filter(Boolean)

    return {
      ...configuredProject,
      id: repository.id,
      repoName: repository.name,
      coverImage: configuredProject?.coverImage || (
        isPortfolioRepository ? `${import.meta.env.BASE_URL}projects/portfolio-site-preview.svg` : ''
      ),
      coverAlt: configuredProject?.coverAlt || (
        isPortfolioRepository ? 'Preview of the portfolio website for web, mobile app, and AI development' : ''
      ),
      coverLabel: isPortfolioRepository ? 'Portfolio website preview' : '',
      title: configuredProject?.title || repository.name,
      category: configuredProject?.category || repository.language || 'Repository',
      description: configuredProject?.description || repository.description ||
        'No description is published in this repository metadata.',
      technologies: configuredProject
        ? [...new Set([...configuredProject.technologies, ...repository.topics])]
        : [...new Set(discoveredTechnologies)],
      githubUrl: repository.url,
      homepageUrl: getHttpsUrl(repository.homepage),
      language: repository.language,
      topics: repository.topics,
      stars: repository.stars,
      forks: repository.forks,
      updatedAt: repository.updatedAt,
      featuredOrder: configuredProject ? projects.indexOf(configuredProject) : Number.MAX_SAFE_INTEGER,
    }
  })
}

function compareRepositories(first, second, sortBy) {
  if (sortBy === 'featured' && first.featuredOrder !== second.featuredOrder) {
    return first.featuredOrder - second.featuredOrder
  }
  if (sortBy === 'stars' && first.stars !== second.stars) return second.stars - first.stars
  const updatedDifference = new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime()
  return Number.isNaN(updatedDifference) ? first.title.localeCompare(second.title) : updatedDifference
}

function ProjectSkeleton() {
  return (
    <div className="repository-skeletons" role="status" aria-label="Loading public repositories">
      <span className="sr-only">Loading public GitHub repositories…</span>
      {Array.from({ length: 3 }, (_, index) => (
        <div className={`repository-skeleton repository-skeleton-${index + 1}`} key={index}>
          <div />
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  )
}

function Projects() {
  const { repositories, loading, refreshing, stale, error, warning, fetchedAt, retry } = usePublicRepositories()
  const [activeTechnology, setActiveTechnology] = useState('All')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [visibleCount, setVisibleCount] = useState(pageSize)

  const allProjects = useMemo(() => createProjectList(repositories), [repositories])
  const technologies = useMemo(
    () => [...new Set(allProjects.flatMap((project) => [
      project.language,
      ...project.topics,
      ...project.technologies,
    ]).filter(Boolean))].sort((first, second) => first.localeCompare(second)),
    [allProjects],
  )
  const filteredProjects = useMemo(() => {
    const searchTerm = search.trim().toLocaleLowerCase()

    return allProjects
      .filter((project) => {
        const searchableContent = [
          project.title,
          project.repoName,
          project.description,
          project.category,
          project.language,
          ...project.topics,
          ...project.technologies,
        ].join(' ').toLocaleLowerCase()
        const matchesSearch = !searchTerm || searchableContent.includes(searchTerm)
        const matchesTechnology = activeTechnology === 'All' ||
          [project.language, ...project.topics, ...project.technologies]
            .some((technology) => technology.toLocaleLowerCase() === activeTechnology.toLocaleLowerCase())

        return matchesSearch && matchesTechnology
      })
      .sort((first, second) => compareRepositories(first, second, sortBy))
  }, [activeTechnology, allProjects, search, sortBy])

  useEffect(() => {
    setVisibleCount(pageSize)
  }, [activeTechnology, search, sortBy])

  const visibleProjects = filteredProjects.slice(0, visibleCount)
  const totalStars = repositories.reduce((total, repository) => total + repository.stars, 0)
  const totalForks = repositories.reduce((total, repository) => total + repository.forks, 0)
  const lastUpdated = fetchedAt
    ? new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(fetchedAt)
    : ''

  return (
    <div className="page-enter">
      <section className="page-container interior-page">
        <PageHeading
          eyebrow="PUBLIC WORK / LIVE FROM GITHUB"
          title={<>Repositories, <span className="gradient-text">in practice.</span></>}
          description="A live index of my public GitHub repositories, enriched with verified project notes where available. Search, filter by technology, or sort by recent activity and stars."
        />
        <div className="repository-statistics" aria-label="GitHub repository statistics">
          <div><strong>{loading ? '—' : repositories.length}</strong><span>PUBLIC REPOSITORIES</span></div>
          <div><strong>{loading ? '—' : totalStars}</strong><span>STARS</span></div>
          <div><strong>{loading ? '—' : totalForks}</strong><span>FORKS</span></div>
        </div>

        {stale && (
          <p className="repository-notice" role="status">
            GitHub could not refresh the listing; showing {lastUpdated ? `saved data from ${lastUpdated}` : 'the verified repository snapshot'}.
          </p>
        )}
        {error && (
          <div className="repository-error" role="alert">
            <p>{error}</p>
            <button type="button" className="text-link" onClick={retry}>
              Retry GitHub request <RefreshCw size={14} aria-hidden="true" />
            </button>
          </div>
        )}
        {warning && !error && <p className="repository-notice" role="status">{warning}</p>}

        <div className="repository-controls">
          <div className="project-search">
            <Search size={16} aria-hidden="true" />
            <label className="sr-only" htmlFor="project-search">Search public repositories</label>
            <input
              id="project-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects, topics, technologies..."
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} aria-label="Clear repository search">
                Clear
              </button>
            )}
          </div>
          <label className="repository-select">
            <span>TECHNOLOGY</span>
            <select value={activeTechnology} onChange={(event) => setActiveTechnology(event.target.value)}>
              <option value="All">All technologies</option>
              {technologies.map((technology) => <option key={technology} value={technology}>{technology}</option>)}
            </select>
          </label>
          <label className="repository-select">
            <span>SORT BY</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="featured">Featured selection</option>
              <option value="updated">Recently updated</option>
              <option value="stars">Most stars</option>
            </select>
          </label>
          <p className="repository-result-count" aria-live="polite">
            {loading ? 'Loading repositories' : `${filteredProjects.length} repositories`}
          </p>
        </div>

        {loading ? (
          <ProjectSkeleton />
        ) : filteredProjects.length > 0 ? (
          <>
            <div className="projects-showcase">
              <Reveal className="projects-feature">
                <ProjectCard project={visibleProjects[0]} index={0} layout="feature" />
              </Reveal>
              {visibleProjects.length > 1 && (
                <div className="project-pair">
                  {visibleProjects.slice(1, 3).map((project, index) => (
                    <Reveal key={project.id} delay={index * 70}>
                      <ProjectCard project={project} index={index + 1} layout="split" />
                    </Reveal>
                  ))}
                </div>
              )}
              {visibleProjects.length > 3 && (
                <div className="project-rows">
                  {visibleProjects.slice(3).map((project, index) => (
                    <Reveal key={project.id}>
                      <ProjectCard project={project} index={index + 3} layout="row" />
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
            {filteredProjects.length > visibleCount && (
              <button className="button button-quiet repository-load-more" type="button" onClick={() => setVisibleCount((count) => count + pageSize)}>
                Load more repositories <span>{Math.min(visibleCount, filteredProjects.length)} / {filteredProjects.length}</span>
              </button>
            )}
          </>
        ) : (
          <div className="empty-projects">
            <h2>{error ? 'GitHub projects are unavailable' : 'No matching repositories'}</h2>
            <p>{error ? 'Retry the request or come back when GitHub is reachable.' : 'Try another search or technology filter.'}</p>
          </div>
        )}
        {refreshing && <p className="repository-refreshing" role="status">Refreshing repository data from GitHub…</p>}
      </section>
    </div>
  )
}

export default Projects
