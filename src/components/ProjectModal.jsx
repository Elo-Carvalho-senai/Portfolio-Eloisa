import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    const previouslyFocused = document.activeElement
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 sm:p-6 md:pl-20"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="animate-modal-in relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-ink bg-paper p-6 sm:p-10"
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-muted/45 pb-5">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-secondary">
              Ficha técnica &middot; {project.number} &middot; {project.category}
            </p>
            <h3
              id="modal-project-title"
              className="mt-2 font-display text-2xl leading-snug text-ink sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink bg-paper text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <figure className="mb-8 border border-ink/85 bg-paper-dark">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-full w-full object-cover grayscale contrast-[1.08]"
            />
          </div>
        </figure>

        <div className="space-y-6 font-body text-sm leading-relaxed text-ink">
          {project.sections.map((section) => (
            <div key={section.heading} className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-ink-secondary">
                {section.heading}
              </h4>

              {section.paragraphs?.map((paragraph, index) => (
                <p key={index} className="text-ink">
                  {paragraph}
                </p>
              ))}

              {section.items && section.inlineList ? (
                <ul className="flex flex-wrap gap-2 pt-1">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="border border-muted/70 bg-paper-dark/60 px-2.5 py-1 text-xs text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.items && !section.inlineList ? (
                <ul className="space-y-1.5 pl-4 text-ink">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="relative before:absolute before:-left-4 before:text-muted before:content-['—']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.groups ? (
                <div className="space-y-3 pt-1">
                  {section.groups.map((group) => (
                    <div key={group.label}>
                      <p className="mb-1.5 text-xs italic text-ink-secondary">{group.label}</p>
                      <ul className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="border border-muted/70 bg-paper-dark/60 px-2.5 py-1 text-xs text-ink"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-muted/45 pt-5">
          <div className="flex flex-wrap gap-4">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2 font-body text-xs uppercase tracking-[0.14em] text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="font-body text-xs uppercase tracking-[0.14em] text-ink-secondary underline decoration-muted underline-offset-4 hover:text-ink hover:decoration-ink"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProjectModal
