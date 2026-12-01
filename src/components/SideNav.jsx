import { useEffect, useState } from 'react'
import { Cpu, FolderGit2, Home, Mail, Network, User } from 'lucide-react'
import { NAV_ITEMS } from '../data/portfolioData'

const ICON_MAP = {
  inicio: Home,
  projetos: FolderGit2,
  trajetoria: Network,
  conhecimentos: Cpu,
  sobre: User,
  contato: Mail,
}

function SideNav() {
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-muted/30 bg-ink text-paper md:inset-y-0 md:right-auto md:w-14 md:border-b-0 md:border-r md:border-muted/20">
      <nav
        aria-label="Navegação principal"
        className="flex h-14 items-center justify-between px-4 md:h-full md:flex-col md:justify-between md:px-0 md:py-7"
      >
        <a
          href="#inicio"
          aria-label="Voltar ao início — Eloísa Carvalho"
          className="flex h-9 w-9 items-center justify-center border border-paper/35 font-display text-xs tracking-wider text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
        >
          EC
        </a>

        <ul className="flex items-center gap-1 sm:gap-2 md:flex-col md:gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            const Icon = ICON_MAP[item.id] ?? Home

            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  aria-label={item.label}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setActiveSection(item.id)}
                  className="group relative flex h-10 w-10 items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-2 right-2 h-0.5 bg-paper transition-all duration-300 md:bottom-2 md:left-0 md:right-auto md:top-2 md:h-auto md:w-0.5 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-45'
                    }`}
                  />

                  <Icon
                    strokeWidth={1.45}
                    aria-hidden="true"
                    className={`h-[17px] w-[17px] transition-all duration-300 ${
                      isActive
                        ? 'scale-105 text-paper'
                        : 'text-paper/55 group-hover:scale-105 group-hover:text-paper'
                    }`}
                  />

                  <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap border border-ink bg-paper px-2.5 py-1 font-body text-[11px] text-ink opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:translate-x-0.5 group-focus-visible:opacity-100 md:block">
                    {item.label}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        <span
          aria-hidden="true"
          className="hidden font-body text-[10px] tracking-[0.22em] text-muted md:block md:[writing-mode:vertical-rl] md:rotate-180"
        >
          2026
        </span>
      </nav>
    </header>
  )
}

export default SideNav
