import { ExternalLinkIcon, ArrowRightIcon } from './Icons'
import { projects } from '../data'

const categoryStyles = {
  orange: 'bg-badge-orange-bg text-badge-orange-text',
  blue: 'bg-badge-blue-bg text-badge-blue-text',
  green: 'bg-badge-green-bg text-badge-green-text',
}

export default function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="section-badge mb-4">Selected Work</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-dark tracking-tight">
              Products I've built
            </h2>
          </div>
          <a
            href="https://github.com/iamvusumzi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors no-underline"
          >
            View all projects <ArrowRightIcon size={14} />
          </a>
        </div>

        {/* Project Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-card-hover transition-all duration-300 group"
            >
              {/* Card Content */}
              <div className="p-4 sm:p-6 pb-3 sm:pb-4">
                <span
                  className={`inline-block px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider rounded-full mb-4 ${categoryStyles[project.categoryColor]}`}
                >
                  {project.category}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-dark mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-body leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Preview Area */}
              <div
                className="mx-4 sm:mx-6 h-24 sm:h-32 rounded-xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
                }}
              >
                <div className="w-3/4 h-20 bg-white/60 backdrop-blur-sm rounded-lg shadow-sm border border-white/80 group-hover:scale-105 transition-transform duration-300" />
              </div>

              {/* Tech Stack Bar */}
              <div className="p-4 sm:p-6 pt-3 sm:pt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-muted hover:text-primary rounded-lg hover:bg-primary-light transition-all duration-200"
                  aria-label={`View ${project.title} live project (opens in new tab)`}
                >
                  <ExternalLinkIcon size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
