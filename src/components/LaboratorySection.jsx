import { useState } from 'react'
import { Award, Bot, Cpu, Database, Globe, Network } from 'lucide-react'
import Reveal from './Reveal'

const TRAJECTORY_NODES = [
  {
    id: 'robotica',
    label: 'Robótica Educacional',
    tag: 'INÍCIO',
    x: 130,
    y: 165,
    icon: Bot,
    summary:
      'Ponto de partida na equipe de robótica da escola: união de programação, criatividade e construção de soluções.',
  },
  {
    id: 'competicoes',
    label: 'Competições Internacionais',
    tag: 'BRASIL',
    x: 265,
    y: 265,
    icon: Award,
    summary:
      'Representação do Brasil em competições internacionais, desenvolvendo pensamento crítico, autonomia e trabalho em equipe.',
  },
  {
    id: 'senai',
    label: 'SENAI-SP',
    tag: 'FORMAÇÃO',
    x: 445,
    y: 175,
    icon: Network,
    summary:
      'Estudante de Desenvolvimento de Sistemas, ampliando a base em programação, engenharia de software e arquitetura.',
  },
  {
    id: 'iot',
    label: 'Arduino & IoT',
    tag: 'HARDWARE',
    x: 645,
    y: 265,
    icon: Cpu,
    summary:
      'C++, sensores DHT11, entradas digitais e sinais analógicos: tecnologia funcionando na prática entre código e hardware.',
  },
  {
    id: 'web',
    label: 'Interfaces Web',
    tag: 'FRONT-END',
    x: 695,
    y: 108,
    icon: Globe,
    summary:
      'React, Vite e Tailwind CSS com foco em organização em componentes, identidade visual e acessibilidade (96/100 Lighthouse).',
  },
  {
    id: 'backend',
    label: 'APIs & Banco de Dados',
    tag: 'BACK-END',
    x: 825,
    y: 192,
    icon: Database,
    summary:
      'Node.js, Express, MySQL, Sequelize, EventEmitter, Nodemailer e testes automatizados com Jest.',
  },
]

const EDGES = [
  { from: 'robotica', to: 'competicoes', path: 'M130 165 Q 165 255 265 265' },
  { from: 'robotica', to: 'senai', path: 'M130 165 Q 285 95 445 175' },
  { from: 'competicoes', to: 'senai', path: 'M265 265 Q 375 245 445 175' },
  { from: 'senai', to: 'iot', path: 'M445 175 Q 520 265 645 265' },
  { from: 'senai', to: 'web', path: 'M445 175 Q 560 92 695 108' },
  { from: 'iot', to: 'backend', path: 'M645 265 Q 755 265 825 192' },
  { from: 'web', to: 'backend', path: 'M695 108 Q 785 120 825 192' },
]

function LaboratorySection() {
  const [selectedId, setSelectedId] = useState('senai')
  const selectedNode = TRAJECTORY_NODES.find((node) => node.id === selectedId) ?? TRAJECTORY_NODES[2]
  const SelectedIcon = selectedNode.icon

  return (
    <section
      id="trajetoria"
      aria-labelledby="trajetoria-titulo"
      className="border-b border-muted/45 py-16 sm:py-20"
    >
      <Reveal>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-secondary">
              02 &mdash; Rede de conexões
            </p>
            <h2 id="trajetoria-titulo" className="mt-2 font-display text-3xl text-ink sm:text-4xl">
              Laboratório &amp; Trajetória
            </h2>
          </div>
          <p className="max-w-md font-body text-xs leading-relaxed text-ink-secondary">
            Esboço interativo de nós e conexões entre robótica, desenvolvimento de software e Internet das Coisas.
          </p>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="border border-muted/45 bg-paper-dark/30 p-4 sm:p-6">
          <svg
            viewBox="0 0 940 330"
            fill="none"
            role="img"
            aria-label="Diagrama em rede conectando Robótica Educacional, Competições Internacionais, SENAI-SP, Arduino e IoT, Interfaces Web e APIs com Banco de Dados."
            className="h-auto w-full overflow-visible"
          >
            {/* Subtle scientific arcs in the background */}
            <g stroke="#85847F" strokeWidth="0.7" strokeDasharray="2 4" opacity="0.45">
              <path d="M40 280 Q 120 75 305 90" />
              <path d="M290 78 Q 450 38 615 98" />
              <path d="M680 295 Q 810 315 895 140" />
              <circle cx="305" cy="90" r="2.2" fill="#85847F" />
              <circle cx="615" cy="98" r="2.2" fill="#85847F" />
              <circle cx="895" cy="140" r="2.2" fill="#85847F" />
            </g>

            {/* Primary interactive trajectory edges */}
            {EDGES.map((edge) => {
              const isConnected = edge.from === selectedId || edge.to === selectedId

              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={edge.path}
                  stroke={isConnected ? '#171714' : '#85847F'}
                  strokeWidth={isConnected ? 1.5 : 1}
                  strokeDasharray="4 4"
                  className={isConnected ? 'animate-dash-flow transition-colors duration-300' : 'transition-colors duration-300'}
                />
              )
            })}

            {/* Interactive nodes */}
            {TRAJECTORY_NODES.map((node) => {
              const isSelected = node.id === selectedId

              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${node.label}: ${node.summary}`}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setSelectedId(node.id)
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 18 : 13}
                    fill="transparent"
                    stroke={isSelected ? '#171714' : '#85847F'}
                    strokeWidth={isSelected ? 1.1 : 0.7}
                    strokeDasharray="2 2"
                    className="transition-all duration-300"
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 6.5 : 4.5}
                    fill={isSelected ? '#171714' : '#F0EFEA'}
                    stroke="#171714"
                    strokeWidth="1.5"
                    className="transition-all duration-300"
                  />
                  <text
                    x={node.x}
                    y={node.y - 24}
                    textAnchor="middle"
                    fill="#171714"
                    fontFamily="Libre Baskerville, Georgia, serif"
                    fontSize="12"
                    fontWeight={isSelected ? '700' : '400'}
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 28}
                    textAnchor="middle"
                    fill="#52514D"
                    fontFamily="monospace"
                    fontSize="9.5"
                    letterSpacing="1.4"
                  >
                    {node.tag}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* Active node inspection strip */}
          <div
            aria-live="polite"
            className="mt-4 flex flex-col justify-between gap-4 border-t border-muted/45 pt-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-ink bg-ink text-paper">
                <SelectedIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base text-ink">
                  {selectedNode.label}{' '}
                  <span className="font-body text-xs uppercase tracking-[0.15em] text-ink-secondary">
                    &middot; {selectedNode.tag}
                  </span>
                </p>
                <p className="mt-1 font-body text-sm text-ink-secondary">{selectedNode.summary}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:justify-end">
              {TRAJECTORY_NODES.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`border px-2.5 py-1 font-body text-[11px] transition-colors ${
                    node.id === selectedId
                      ? 'border-ink bg-ink text-paper'
                      : 'border-muted/60 bg-paper text-ink-secondary hover:border-ink hover:text-ink'
                  }`}
                >
                  {node.tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default LaboratorySection
