import { ArrowRightIcon } from './Icons'
import { FaSlack } from 'react-icons/fa'
import { SiPostgresql } from 'react-icons/si'
import { TbLambda, TbClockHour3 } from 'react-icons/tb'
import { HiOutlineQueueList } from 'react-icons/hi2'

/* ── Flow data ──────────────────────────────────────────────── */

interface ArchNode {
  name: string
  role: string
  color: string
  bgColor: string
}

const pipelineRow: ArchNode[] = [
  { name: 'EventBridge', role: 'Schedule', color: '#F26522', bgColor: '#FFF3EC' },
  { name: 'Lambda', role: 'Ingestor', color: '#FF9900', bgColor: '#FFF8EC' },
  { name: 'SQS', role: 'Queue', color: '#8B5CF6', bgColor: '#F5F3FF' },
]

const workerNode: ArchNode = {
  name: 'Worker',
  role: 'Processor',
  color: '#FF9900',
  bgColor: '#FFF8EC',
}

const outputs: ArchNode[] = [
  { name: 'PostgreSQL', role: 'Database', color: '#4169E1', bgColor: '#EEF2FF' },
  { name: 'Slack', role: 'Notifications', color: '#E11D48', bgColor: '#FFF1F2' },
]

function iconFor(name: string, size = 24) {
  switch (name) {
    case 'EventBridge':
      return <TbClockHour3 size={size} />
    case 'Lambda':
    case 'Worker':
      return <TbLambda size={size} />
    case 'SQS':
      return <HiOutlineQueueList size={size} />
    case 'PostgreSQL':
      return <SiPostgresql size={size} />
    case 'Slack':
      return <FaSlack size={size} />
    default:
      return <TbLambda size={size} />
  }
}

/* ── Arrow connector ────────────────────────────────────────── */

function FlowArrow() {
  return (
    <div className="h-10 sm:h-14 flex items-center justify-center text-muted">
      <svg
        width="20"
        height="10"
        viewBox="0 0 28 12"
        fill="none"
        className="text-muted"
      >
        <path
          d="M0 6h24M20 1l5 5-5 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

/* ── Node card ──────────────────────────────────────────────── */

function ArchCard({ node }: { node: ArchNode }) {
  return (
    <div className="flex flex-col items-center gap-1.5 group cursor-default">
      <div
        className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
        style={{ backgroundColor: node.bgColor, color: node.color }}
      >
        {iconFor(node.name)}
      </div>
      <span className="text-xs font-bold text-dark text-center">
        {node.name}
      </span>
      <span className="text-[0.6rem] text-muted text-center">
        ({node.role})
      </span>
    </div>
  )
}

/* ── Main component ─────────────────────────────────────────── */

export default function Architecture() {
  return (
    <section id="architecture" className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left Content */}
          <div>
            <div className="section-badge mb-4">System Architecture</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-dark tracking-tight mb-4 sm:mb-6">
              Designing scalable,
              <br />
              cloud-native systems
            </h2>
            <p className="text-sm sm:text-base text-body leading-relaxed mb-6 sm:mb-8 max-w-md">
              I architect distributed systems on AWS using serverless and
              managed services to deliver reliability, scalability and cost
              efficiency.
            </p>
            <a
              href="https://github.com/iamvusumzi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors no-underline"
            >
              See more architectures <ArrowRightIcon size={14} />
            </a>
          </div>

          {/* Right — Flow Diagram */}
          <div className="flex flex-col items-center w-full overflow-x-auto pb-4">
            <div className="flex items-start gap-2 sm:gap-3">
              {/* Pipeline nodes: EventBridge → Lambda → SQS → */}
              {pipelineRow.map((node) => (
                <div key={node.name} className="flex items-start gap-2 sm:gap-3">
                  <ArchCard node={node} />
                  <FlowArrow />
                </div>
              ))}

              {/* ── Worker column with downward split to PostgreSQL & Slack ── */}
              <div className="flex flex-col items-start">
                <ArchCard node={workerNode} />

                {/* Split connector SVG */}
                <svg
                  width="180"
                  height="36"
                  viewBox="0 0 180 36"
                  fill="none"
                  className="text-muted my-1 -ml-[62px]"
                >
                  {/* Centre stem down */}
                  <path d="M90 0v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  {/* Branch left to PostgreSQL */}
                  <path d="M90 12 H35 V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M30 23l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Branch right to Slack */}
                  <path d="M90 12 H145 V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M140 23l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

                {/* Bottom: PostgreSQL & Slack side by side */}
                <div className="flex w-[180px] justify-between items-start -ml-[62px]">
                  <div className="w-[70px] flex justify-center">
                    <ArchCard node={outputs[0]} />
                  </div>
                  <div className="w-[70px] flex justify-center">
                    <ArchCard node={outputs[1]} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
