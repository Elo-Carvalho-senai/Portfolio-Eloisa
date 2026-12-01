import { ArrowUpRight, Cpu, Globe, MailCheck, Plus, Server } from 'lucide-react'
import Reveal from './Reveal'

const PROJECT_ICONS = {
  'projetos-iot': Cpu,
  'festival-sabores': Globe,
  'sistema-notificacoes': MailCheck,
  'api-notificacoes': Server,
}

function ProjectItem({ project, index, onOpenDetail }) {
  const Icon = PROJECT_ICONS[project.id] ?? Cpu

  return (
    <Reveal delay={index * 70}>
      <article aria-labelledby={`project-${project.id}`} className="group flex flex-col">
        <button
          type="button"
          onClick={() => onOpenDetail(project)}
          aria-label={`Abrir ficha completa de ${project.title}`}
          className="relative mb-4 block w-full cursor-pointer overflow-hidden border border-ink/85 bg-paper-dark text-left transition-colors hover:border-ink"
        >
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover grayscale contrast-[1.08] transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
          </div>

          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-ink bg-paper/95 px-2.5 py-1 font-body text-[11px] uppercase tracking-[0.12em] text-ink opacity-90 transition-all duration-300 group-hover:bg-ink group-hover:text-paper group-hover:opacity-100"
          >
            <Plus className="h-3 w-3" strokeWidth={1.6} />
            <span>Ficha técnica</span>
          </span>
        </button>

        <div className="flex items-start justify-between gap-4 border-b border-muted/45 pb-3">
          <div className="min-w-0">
            <h3
              id={`project-${project.id}`}
              className="font-display text-xl leading-snug text-ink sm:text-[1.35rem]"
            >
              <button
                type="button"
                onClick={() => onOpenDetail(project)}
                className="text-left underline-offset-4 transition-colors hover:underline"
              >
                {project.title}
              </button>
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-2 pt-0.5 text-right font-body text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
            <Icon className="h-3.5 w-3.5 text-ink" strokeWidth={1.5} aria-hidden="true" />
            <span>{project.category}</span>
            <span className="text-muted">&middot;</span>
            <span>{project.number}</span>
          </div>
        </div>

        <p className="mt-3 font-body text-sm leading-relaxed text-ink">
          {project.summary}
        </p>

        {project.contributionSummary ? (
          <p className="mt-2 font-body text-xs leading-relaxed text-ink-secondary">
            {project.contributionSummary}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
          <ul className="flex flex-wrap gap-1.5" aria-label="Principais tecnologias">
            {project.highlights.map((tech) => (
              <li
                key={tech}
                className="border border-muted/65 bg-paper-dark/45 px-2 py-0.5 font-body text-[11px] text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenDetail(project)}
              className="inline-flex items-center gap-1 font-body text-xs font-bold uppercase tracking-[0.12em] text-ink underline decoration-muted underline-offset-4 transition-colors hover:decoration-ink"
            >
              <span>Ver detalhes</span>
              <Plus className="h-3 w-3" strokeWidth={1.7} aria-hidden="true" />
            </button>

            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 font-body text-xs font-bold uppercase tracking-[0.12em] text-ink underline decoration-muted underline-offset-4 transition-colors hover:decoration-ink"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default ProjectItem
