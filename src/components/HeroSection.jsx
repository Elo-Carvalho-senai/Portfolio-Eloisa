import { ArrowDownRight, Compass, Cpu } from 'lucide-react'
import { HERO_DATA } from '../data/portfolioData'
import Reveal from './Reveal'

function HeroMicroSketches() {
  return (
    <svg
      viewBox="0 0 1100 220"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
    >
      {/* Top-left tiny stippled circuit/botanical clusters inspired by scientific plates */}
      <g stroke="#171714" strokeWidth="0.9" opacity="0.5">
        <circle cx="230" cy="24" r="1.5" fill="#171714" />
        <circle cx="242" cy="18" r="1.2" fill="#171714" />
        <circle cx="250" cy="29" r="1.5" fill="#171714" />
        <path d="M230 24L242 18L250 29" strokeDasharray="2 2" />

        <circle cx="448" cy="20" r="1.5" fill="#171714" />
        <circle cx="458" cy="28" r="1.2" fill="#171714" />
        <circle cx="468" cy="17" r="1.4" fill="#171714" />
        <path d="M448 20L458 28L468 17" strokeDasharray="2 2" />
      </g>

      {/* Delicate scientific branching sketch near the baseline divider */}
      <g stroke="#52514D" strokeWidth="0.95" opacity="0.65">
        <path d="M510 218C516 196 528 182 544 170" />
        <path d="M525 191C515 182 505 178 496 177" />
        <path d="M532 181C542 183 552 180 561 174" />
        <path d="M520 198C532 199 542 196 550 190" />
        <circle cx="544" cy="170" r="2.2" fill="#171714" />
        <circle cx="496" cy="177" r="1.8" fill="#F0EFEA" stroke="#171714" />
        <circle cx="561" cy="174" r="1.8" fill="#171714" />
        <circle cx="550" cy="190" r="1.5" fill="#171714" />
      </g>

      {/* Faint diagonal technical drafting rays */}
      <g stroke="#85847F" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.45">
        <path d="M88 218L178 138" />
        <path d="M775 218L880 124" />
        <circle cx="880" cy="124" r="2.5" fill="#85847F" />
      </g>
    </svg>
  )
}

function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-ink pb-10 pt-24 sm:pb-12 sm:pt-28 md:pt-24"
    >
      <HeroMicroSketches />

      <div className="relative z-10">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 font-body text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
            <span className="inline-flex items-center gap-2">
              <Cpu className="h-3.5 w-3.5 text-ink" strokeWidth={1.5} aria-hidden="true" />
              <span>SENAI-SP &middot; Desenvolvimento de Sistemas</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Compass className="h-3.5 w-3.5 text-ink" strokeWidth={1.5} aria-hidden="true" />
              <span>Robótica &middot; Web &middot; IoT</span>
            </span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.45rem,7.8vw,6.3rem)] uppercase leading-[0.95] tracking-[0.03em] text-ink"
          >
            {HERO_DATA.name}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-2xl font-body text-base leading-relaxed text-ink sm:text-lg">
              {HERO_DATA.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projetos"
                className="group inline-flex items-center gap-2.5 border border-ink bg-ink px-4 py-2.5 font-body text-xs uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-paper hover:text-ink"
              >
                <span>Explorar projetos</span>
                <ArrowDownRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>

              <a
                href="#trajetoria"
                className="font-body text-xs uppercase tracking-[0.14em] text-ink underline decoration-muted underline-offset-4 transition-colors hover:decoration-ink"
              >
                Conexões &amp; IoT
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default HeroSection
