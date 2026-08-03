import { ArrowRightIcon, DownloadIcon } from './Icons'
import {
  SiTypescript,
  SiPython,
  SiReact,
  SiDocker,
  SiPostgresql,
  SiTerraform,
  SiGooglegemini,
  SiNodedotjs,
} from 'react-icons/si'
import { FaJava, FaAws } from 'react-icons/fa'
import {
  TbWorld,
  TbCloud,
  TbShieldLock,
  TbBrain,
  TbDatabase,
  TbServer,
} from 'react-icons/tb'
import { HiOutlineQueueList } from 'react-icons/hi2'

const coreTechnologies = [
  { name: 'AWS', icon: <FaAws size={14} color="#FF9900" /> },
  { name: 'Java', icon: <FaJava size={14} color="#ED8B00" /> },
  { name: 'Python', icon: <SiPython size={14} color="#3776AB" /> },
  { name: 'NodeJS', icon: <SiNodedotjs size={14} color="#61DAFB" /> },
  { name: 'React', icon: <SiReact size={14} color="#61DAFB" /> },
  { name: 'TypeScript', icon: <SiTypescript size={14} color="#3178C6" /> },
  { name: 'Terraform', icon: <SiTerraform size={14} color="#7B42BC" /> },
  { name: 'Docker', icon: <SiDocker size={14} color="#2496ED" /> },
  { name: 'PostgreSQL', icon: <SiPostgresql size={14} color="#4169E1" /> },
  { name: 'AI', icon: <SiGooglegemini size={14} color="#F26522" /> },
]

/* ── Architecture diagram data ────────────────────────── */

interface ArchNode {
  id: string
  label: string
  sublabel: string
  icon: React.ReactNode
  color: string
  bg: string
}

const layers: { title: string; nodes: ArchNode[] }[] = [
  {
    title: 'CLIENT',
    nodes: [
      {
        id: 'users',
        label: 'Users',
        sublabel: 'Web & Mobile',
        icon: <TbWorld size={20} />,
        color: '#F26522',
        bg: '#FFF3EC',
      },
      {
        id: 'cdn',
        label: 'CDN',
        sublabel: 'CloudFront',
        icon: <TbCloud size={20} />,
        color: '#FF9900',
        bg: '#FFF8EC',
      },
    ],
  },
  {
    title: 'SERVICES',
    nodes: [
      {
        id: 'auth',
        label: 'Auth',
        sublabel: 'Cognito',
        icon: <TbShieldLock size={20} />,
        color: '#10B981',
        bg: '#ECFDF5',
      },
      {
        id: 'api',
        label: 'API',
        sublabel: 'Gateway',
        icon: <TbServer size={20} />,
        color: '#3B82F6',
        bg: '#EFF6FF',
      },
      {
        id: 'ai',
        label: 'AI',
        sublabel: 'LLM Engine',
        icon: <TbBrain size={20} />,
        color: '#8B5CF6',
        bg: '#F5F3FF',
      },
    ],
  },
  {
    title: 'DATA',
    nodes: [
      {
        id: 'db',
        label: 'Database',
        sublabel: 'PostgreSQL',
        icon: <TbDatabase size={20} />,
        color: '#4169E1',
        bg: '#EEF2FF',
      },
      {
        id: 'queue',
        label: 'Queue',
        sublabel: 'SQS',
        icon: <HiOutlineQueueList size={20} />,
        color: '#E11D48',
        bg: '#FFF1F2',
      },
    ],
  },
]

function ArchNodeCard({ node, delay }: { node: ArchNode; delay: number }) {
  return (
    <div
      className="flex flex-col items-center gap-1 group cursor-default"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-md"
        style={{ backgroundColor: node.bg, color: node.color }}
      >
        {node.icon}
      </div>
      <span className="text-[0.65rem] font-bold text-dark leading-tight text-center">
        {node.label}
      </span>
      <span className="text-[0.55rem] text-muted text-center leading-tight">
        {node.sublabel}
      </span>
    </div>
  )
}

function ConnectionLine({ direction = 'down' }: { direction?: 'down' | 'right' }) {
  if (direction === 'right') {
    return (
      <div className="flex items-center px-1">
        <svg width="24" height="8" viewBox="0 0 24 8" fill="none" className="text-border">
          <path
            d="M0 4h20M16 1l4 3-4 3"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    )
  }
  return (
    <div className="flex justify-center py-1">
      <div className="relative">
        <svg width="8" height="20" viewBox="0 0 8 20" fill="none" className="text-border">
          <path
            d="M4 0v16M1 13l3 3 3-3"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {/* Animated data pulse */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full opacity-0"
          style={{
            backgroundColor: '#F26522',
            animation: 'dataPulse 2.5s ease-in-out infinite',
            animationDelay: `${Math.random() * 2}s`,
          }}
        />
      </div>
    </div>
  )
}

function ArchitectureShowcase() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Background glow */}
      <div className="absolute inset-0 -m-4 bg-gradient-to-br from-primary-light/40 via-transparent to-badge-blue-bg/30 rounded-3xl blur-xl" />

      {/* Main card */}
      <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl border border-border/60 p-5 shadow-card">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
            <span className="text-[0.6rem] font-bold text-primary uppercase tracking-widest">
              System Architecture
            </span>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <div className="w-2 h-2 rounded-full bg-yellow-400" />
            <div className="w-2 h-2 rounded-full bg-red-400" />
          </div>
        </div>

        {/* Layers */}
        <div className="flex flex-col gap-1">
          {layers.map((layer, layerIdx) => (
            <div key={layer.title}>
              {/* Layer label */}
              <div className="flex items-center gap-2 mb-2">
                <div className="h-px flex-1 bg-border/50" />
                <span className="text-[0.5rem] font-bold text-muted uppercase tracking-[0.15em]">
                  {layer.title}
                </span>
                <div className="h-px flex-1 bg-border/50" />
              </div>

              {/* Nodes row */}
              <div className="flex items-center justify-center gap-2">
                {layer.nodes.map((node, nodeIdx) => (
                  <div key={node.id} className="flex items-center gap-2">
                    <ArchNodeCard node={node} delay={layerIdx * 200 + nodeIdx * 100} />
                    {nodeIdx < layer.nodes.length - 1 && (
                      <ConnectionLine direction="right" />
                    )}
                  </div>
                ))}
              </div>

              {/* Down arrows between layers */}
              {layerIdx < layers.length - 1 && (
                <div className="flex justify-center gap-12">
                  <ConnectionLine direction="down" />
                  <ConnectionLine direction="down" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom status bar */}
        <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse-soft" />
            <span className="text-[0.55rem] text-muted font-medium">All systems operational</span>
          </div>
          <span className="text-[0.55rem] text-muted">99.9% uptime</span>
        </div>
      </div>

      {/* Floating badge — Infrastructure as Code */}
      <div className="absolute -top-3 -right-3 bg-white rounded-xl shadow-float px-3 py-2 animate-float z-10">
        <div className="flex items-center gap-1.5">
          <SiTerraform size={12} color="#7B42BC" />
          <span className="text-[0.6rem] font-bold text-dark">IaC</span>
        </div>
      </div>

      {/* Floating badge — Containerized */}
      <div className="absolute -bottom-3 -left-3 bg-white rounded-xl shadow-float px-3 py-2 animate-float-delayed z-10">
        <div className="flex items-center gap-1.5">
          <SiDocker size={12} color="#2496ED" />
          <span className="text-[0.6rem] font-bold text-dark">Containerized</span>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 overflow-hidden min-h-screen flex flex-col justify-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-up text-center lg:text-left">
            {/* Tagline Badge */}

            {/* Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-dark mb-4 sm:mb-6">
              I’m Vusumzi, a <span className="text-primary">software</span> engineer.
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-body leading-relaxed max-w-lg mx-auto lg:mx-0 mb-6 sm:mb-8">
              I design and build cloud-native software, scalable backend
              systems, and modern web applications—from architecture and
              infrastructure to production deployment.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all duration-200 shadow-md hover:shadow-lg no-underline text-xs sm:text-sm"
              >
                <ArrowRightIcon size={16} />
                View My Work
              </a>
              <a
                href="https://cvdesignr.com/p/6977b5b267b30"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-white text-dark font-semibold rounded-full border border-border hover:border-dark/30 transition-all duration-200 no-underline text-xs sm:text-sm"
              >
                <DownloadIcon size={16} />
                Download CV
              </a>
            </div>
          </div>

          {/* Right — Architecture Showcase (hidden on mobile) */}
          <div className="hidden lg:flex relative justify-center">
            <ArchitectureShowcase />
          </div>
        </div>

        {/* Core Technologies Strip */}
        <div className="mt-10 pt-8 sm:mt-16 sm:pt-12 border-t border-border">
          <p className="text-[0.65rem] sm:text-xs font-bold text-muted uppercase tracking-widest mb-4 sm:mb-6 text-center lg:text-left">
            Core Technologies
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
            {coreTechnologies.map((tech) => (
              <div
                key={tech.name}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-background rounded-lg border border-border hover:border-primary/30 hover:bg-primary-light transition-all duration-200 cursor-default"
              >
                {tech.icon}
                <span className="text-xs sm:text-sm font-medium text-dark">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
