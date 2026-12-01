import { Award, Plus } from 'lucide-react'
import aboutRobotics from '../assets/about-robotics.jpg'
import { ABOUT_DATA } from '../data/portfolioData'
import Reveal from './Reveal'

function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="border-b border-muted/45 py-16 sm:py-20"
    >
      <Reveal>
        <div className="mb-10">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-secondary">
            04 &mdash; Perfil
          </p>
          <h2 id="sobre-titulo" className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            {ABOUT_DATA.title}
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <Reveal className="lg:col-span-5">
          <figure className="border border-ink/85 bg-paper-dark p-3">
            <div className="aspect-[3/4] w-full overflow-hidden">
              <img
                src={aboutRobotics}
                alt="Fotografia em preto e branco de um mecanismo de robótica educacional com perfis de alumínio, engrenagens metálicas e sensor óptico em bancada de laboratório."
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover grayscale contrast-[1.08]"
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-2 border-t border-muted/45 pt-3 font-body text-xs leading-relaxed text-ink-secondary">
              <Award className="h-3.5 w-3.5 shrink-0 text-ink" strokeWidth={1.5} aria-hidden="true" />
              <span>Robótica educacional e competições internacionais representando o Brasil</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={90} className="space-y-6 font-body text-base leading-[1.85] text-ink lg:col-span-7">
          {ABOUT_DATA.paragraphs.map((paragraph, index) => (
            <p key={index} className="max-w-prose">
              {paragraph}
            </p>
          ))}

          <div className="pt-4">
            <a
              href="#contato"
              className="group inline-flex items-center border border-ink bg-ink text-paper transition-colors duration-300 hover:bg-paper hover:text-ink"
            >
              <span className="px-5 py-3 font-body text-xs uppercase tracking-[0.18em]">
                Entrar em contato
              </span>
              <span
                aria-hidden="true"
                className="flex h-full items-center border-l border-paper/25 px-3.5 py-3 transition-colors group-hover:border-ink/25"
              >
                <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" strokeWidth={1.6} />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AboutSection
