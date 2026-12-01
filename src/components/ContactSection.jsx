import { useState } from 'react'
import { ArrowUpRight, BookOpen, Check, Copy, Mail } from 'lucide-react'
import { CONTACT_DATA } from '../data/portfolioData'
import Reveal from './Reveal'

function GitHubMark({ className = 'h-4 w-4', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

const CONTACT_ICONS = {
  'E-mail': Mail,
  GitHub: GitHubMark,
  Lattes: BookOpen,
}

function ContactSection() {
  const [copied, setCopied] = useState(false)

  const emailItem = CONTACT_DATA.links.find((item) => item.label === 'E-mail')

  async function handleCopyEmail() {
    if (!emailItem) return
    try {
      await navigator.clipboard.writeText(emailItem.display)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="pb-12 pt-16 sm:pt-20">
      <Reveal>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-secondary">
              05 &mdash; Canais
            </p>
            <h2 id="contato-titulo" className="mt-2 font-display text-3xl text-ink sm:text-4xl">
              {CONTACT_DATA.title}
            </h2>
          </div>

          {emailItem ? (
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex w-fit items-center gap-2 border border-ink/75 bg-paper px-3.5 py-2 font-body text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                  <span>E-mail copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Copiar e-mail</span>
                </>
              )}
            </button>
          ) : null}
        </div>
      </Reveal>

      <Reveal delay={80}>
        <ul className="divide-y divide-muted/45 border-y border-muted/45">
          {CONTACT_DATA.links.map((item) => {
            const Icon = CONTACT_ICONS[item.label] ?? Mail

            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="group grid grid-cols-1 gap-2 py-5 transition-colors duration-200 hover:bg-paper-dark/55 sm:grid-cols-12 sm:items-center sm:px-3"
                >
                  <span className="inline-flex items-center gap-2.5 font-display text-lg text-ink sm:col-span-3">
                    <Icon className="h-4 w-4 text-ink-secondary transition-colors group-hover:text-ink" strokeWidth={1.5} aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>

                  <span className="break-all font-body text-sm text-ink underline decoration-muted underline-offset-4 transition-colors group-hover:decoration-ink sm:col-span-8">
                    {item.display}
                  </span>

                  <span
                    aria-hidden="true"
                    className="hidden justify-end text-ink-secondary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink sm:col-span-1 sm:flex"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  {item.external ? <span className="sr-only"> (abre em nova aba)</span> : null}
                </a>
              </li>
            )
          })}
        </ul>
      </Reveal>

      <footer className="mt-16 flex flex-col gap-2 border-t border-muted/35 pt-6 font-body text-xs text-ink-secondary sm:flex-row sm:items-center sm:justify-between">
        <p>Eloísa Carvalho &middot; Portfólio</p>
        <p>SENAI-SP &middot; Desenvolvimento de Sistemas</p>
      </footer>
    </section>
  )
}

export default ContactSection
