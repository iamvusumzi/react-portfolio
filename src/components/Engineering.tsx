import { ExternalLinkIcon } from './Icons'
import {
  TbArrowDown,
  TbClockHour3,
  TbLambda,
} from 'react-icons/tb'
import { HiOutlineQueueList } from 'react-icons/hi2'
import { SiPostgresql } from 'react-icons/si'

/* ── Architecture diagram nodes ───────────────────────────── */

const architectureFlow = [
  {
    step: '01',
    name: 'EventBridge',
    type: 'Schedule / Bus',
    icon: <TbClockHour3 size={18} color="#F26522" />,
    bg: '#FFF3EC',
  },
  {
    step: '02',
    name: 'AWS Lambda',
    type: 'Ingestor',
    icon: <TbLambda size={18} color="#FF9900" />,
    bg: '#FFF8EC',
  },
  {
    step: '03',
    name: 'Amazon SQS',
    type: 'Buffer Queue',
    icon: <HiOutlineQueueList size={18} color="#8B5CF6" />,
    bg: '#F5F3FF',
  },
  {
    step: '04',
    name: 'AWS Lambda',
    type: 'Worker / Processor',
    icon: <TbLambda size={18} color="#FF9900" />,
    bg: '#FFF8EC',
  },
  {
    step: '05',
    name: 'PostgreSQL',
    type: 'Database',
    icon: <SiPostgresql size={18} color="#4169E1" />,
    bg: '#EEF2FF',
  },
]

export default function Engineering() {
  return (
    <section id="engineering" className="py-20 sm:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[55%_1fr] gap-12 lg:gap-16 items-start animate-fade-up">
          {/* Left Column (55%) */}
          <div className="flex flex-col h-full">
            <div>
              {/* Eyebrow */}
              <div className="section-badge mb-4">ENGINEERING</div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark tracking-tight mb-6">
                Engineering software from concept to production.
              </h2>

              {/* Supporting Text */}
              <p className="text-base sm:text-lg text-body leading-relaxed max-w-xl mb-10">
                I believe great software starts long before the first line of
                code. Every product begins with understanding the problem,
                designing a maintainable architecture, and selecting
                technologies that balance simplicity, scalability and long-term
                sustainability.
              </p>
            </div>

            {/* Principles Inline Connected List */}
            <div className="mt-8">

              <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-all duration-300">
                <h4 className="text-lg font-bold text-dark mb-2">
                  Architecture Collection
                </h4>
                <p className="text-xs sm:text-sm text-body leading-relaxed mb-6">
                  I document the architecture behind my projects, including
                  system diagrams, technology decisions and implementation notes.
                </p>
                <a
                  href="https://github.com/iamvusumzi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-xs sm:text-sm font-semibold rounded-full hover:bg-primary-dark transition-all duration-200 shadow-sm hover:shadow-md no-underline"
                >
                  Explore Architecture Repository
                  <ExternalLinkIcon size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (45%) */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-24">
            {/* Featured Architecture Card */}
            <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-card hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300">
              {/* Card Header */}
              <div className="mb-6">
                <span className="text-[0.65rem] font-bold text-primary uppercase tracking-widest">
                  Featured Architecture
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-dark mt-1 mb-1">
                  BidCure Platform
                </h3>
                <p className="text-xs sm:text-sm text-body m-0">
                  AI-powered procurement platform built on AWS.
                </p>
              </div>

              {/* Engineering Flow Illustration */}
              <div className="bg-background rounded-xl border border-border/80 p-4 sm:p-5">
                <div className="space-y-1.5">
                  {architectureFlow.map((node, index) => (
                    <div key={node.name}>
                      {/* Node Box */}
                      <div className="bg-white rounded-lg border border-border/80 px-3.5 py-2.5 flex items-center justify-between shadow-sm hover:border-primary/30 transition-colors">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: node.bg }}
                          >
                            {node.icon}
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-semibold text-dark leading-tight">
                              {node.name}
                            </div>
                          </div>
                        </div>
                        <span className="text-[0.65rem] font-mono text-muted bg-background px-2 py-0.5 rounded border border-border/50">
                          {node.type}
                        </span>
                      </div>

                      {/* Connecting Line + Down Arrow */}
                      {index < architectureFlow.length - 1 && (
                        <div className="flex justify-center my-1 text-muted">
                          <TbArrowDown size={14} className="opacity-60" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Architecture Collection Callout Card */}

          </div>
        </div>
      </div>
    </section>
  )
}
