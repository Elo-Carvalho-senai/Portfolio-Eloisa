import { useState } from 'react'
import { PROJECTS_DATA } from '../data/portfolioData'
import ProjectItem from './ProjectItem'
import ProjectModal from './ProjectModal'
import Reveal from './Reveal'

const FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'iot', label: 'IoT & Arduino' },
  { id: 'web', label: 'Web & APIs' },
]

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.filterGroup === activeFilter)

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="border-b border-muted/45 py-16 sm:py-20"
    >
      <Reveal>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-secondary">
              01 &mdash; Trabalhos selecionados
            </p>
            <h2 id="projetos-titulo" className="mt-2 font-display text-3xl text-ink sm:text-4xl">
              Projetos
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar projetos por área"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`border px-3 py-1.5 font-body text-xs uppercase tracking-[0.12em] transition-colors duration-200 ${
                    isActive
                      ? 'border-ink bg-ink text-paper'
                      : 'border-muted/65 bg-paper text-ink-secondary hover:border-ink hover:text-ink'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:gap-x-12">
        {filteredProjects.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            index={index}
            onOpenDetail={setSelectedProject}
          />
        ))}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}

export default ProjectsSection
