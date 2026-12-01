import { Code2, Cpu, Database, Layers, Wrench } from 'lucide-react'
import { SKILLS_DATA } from '../data/portfolioData'
import Reveal from './Reveal'

const SKILL_ICONS = {
  'Linguagens de programação': Code2,
  Desenvolvimento: Layers,
  'Banco de dados': Database,
  'Hardware e IoT': Cpu,
  Ferramentas: Wrench,
}

function SkillsSection() {
  return (
    <section
      id="conhecimentos"
      aria-labelledby="conhecimentos-titulo"
      className="border-b border-muted/45 py-16 sm:py-20"
    >
      <Reveal>
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-secondary">
              03 &mdash; Repertório técnico
            </p>
            <h2 id="conhecimentos-titulo" className="mt-2 font-display text-3xl text-ink sm:text-4xl">
              Conhecimentos e ferramentas
            </h2>
          </div>
          <p className="font-body text-xs uppercase tracking-[0.16em] text-ink-secondary">
            {SKILLS_DATA.length} áreas de atuação
          </p>
        </div>
      </Reveal>

      <div className="relative border-y border-muted/45">
        {/* Vertical timeline rail matching the reference Writing list */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-3.5 top-0 hidden w-px bg-muted/45 sm:block"
        />

        <ul className="divide-y divide-muted/40">
          {SKILLS_DATA.map((group, index) => {
            const Icon = SKILL_ICONS[group.category] ?? Code2
            const isFilled = index < 4

            return (
              <li
                key={group.category}
                className="group relative grid grid-cols-1 gap-3 py-5 transition-colors duration-200 hover:bg-paper-dark/45 sm:grid-cols-12 sm:items-center sm:gap-6 sm:pl-11 sm:pr-3"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-[9px] top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border border-ink transition-transform duration-300 group-hover:scale-125 sm:block ${
                    isFilled ? 'bg-ink' : 'bg-paper'
                  }`}
                />

                <div className="flex items-center gap-2.5 sm:col-span-4">
                  <Icon
                    className="h-4 w-4 shrink-0 text-ink-secondary transition-colors group-hover:text-ink"
                    strokeWidth={1.45}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg text-ink">{group.category}</h3>
                </div>

                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 font-body text-sm text-ink sm:col-span-6">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="relative pl-3.5 before:absolute before:left-0 before:text-muted before:content-['·']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <span className="hidden text-right font-body text-[11px] uppercase tracking-[0.16em] text-ink-secondary sm:col-span-2 sm:block">
                  {String(group.items.length).padStart(2, '0')} itens
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default SkillsSection
