import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import PageHeading from '../components/PageHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { projectCategories, projects } from '../data/projects.js'

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const filteredProjects = useMemo(
    () => projects.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory
      const searchTerm = search.trim().toLocaleLowerCase()
      const searchableContent = [
        project.title,
        project.description,
        project.category,
        ...project.technologies,
      ].join(' ').toLocaleLowerCase()
      return matchesCategory && (!searchTerm || searchableContent.includes(searchTerm))
    }),
    [activeCategory, search],
  )

  return (
    <div className="page-enter">
      <section className="page-container interior-page">
        <PageHeading
          eyebrow="SELECTED WORK"
          title={<>Projects &amp; <span className="gradient-text">experiments.</span></>}
          description="Explore verified work across intelligent applications, computer vision, and software."
        />
        <Reveal className="projects-toolbar">
          <div className="project-filters" role="group" aria-label="Filter projects by category">
            <button
              type="button"
              className={`filter-button${activeCategory === 'All' ? ' filter-active' : ''}`}
              onClick={() => setActiveCategory('All')}
              aria-pressed={activeCategory === 'All'}
            >
              All
            </button>
            {projectCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={`filter-button${activeCategory === category ? ' filter-active' : ''}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="project-count"><span>{String(filteredProjects.length).padStart(2, '0')}</span> PROJECTS</span>
        </Reveal>
        <Reveal className="project-search">
          <Search size={16} aria-hidden="true" />
          <label className="sr-only" htmlFor="project-search">Search projects</label>
          <input
            id="project-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects, technologies..."
          />
          {search && (
            <button type="button" onClick={() => setSearch('')} aria-label="Clear project search">
              Clear
            </button>
          )}
        </Reveal>
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * 90}>
              <ProjectCard project={project} index={projects.indexOf(project)} />
            </Reveal>
          ))}
        </div>
        {filteredProjects.length === 0 && (
          <div className="empty-projects">
            <h2>{projects.length === 0 ? 'Project gallery coming soon' : 'No matching projects'}</h2>
            <p>
              {projects.length === 0
                ? <>Add verified project details to <code>src/data/projects.js</code> to publish your work here.</>
                : 'Try a different search term or category.'}
            </p>
          </div>
        )}
      </section>
    </div>
  )
}

export default Projects
