const experiences = [
  {
    title: 'Founder & Lead Engineer',
    company: 'BidCure',
    period: '2026 — Present',
    bullets: [
      'Architected and developed an AI-powered procurement platform that aggregates South African tender opportunities into a searchable web application.',
      'Built a serverless data ingestion pipeline using AWS Lambda, EventBridge, S3 and CloudFront to automate tender collection and publication.',
      'Implemented document processing pipelines to extract procurement requirements and lay the foundation for AI-assisted compliance analysis.',
      'Designed the product from concept to production, including system architecture, infrastructure, frontend, backend and deployment.',
    ],
    active: true,
  },
  {
    title: 'Software Development Engineer (SDE1)',
    company: 'Amazon Development Centre (AWS)',
    period: 'Jul 2022 — Mar 2024',
    bullets: [
      'Maintained and evolved AWS internal tools used by EC2 Managed Fleets organisation.',
      'Migrated a legacy Ruby on Rails application to a modern React + TypeScript console backed by Python Flask APIs.',
      'Owned Java services for ticket tracking and operational workflows.',
      'Implemented CI/CD pipelines with 100% test coverage and automated deployments.',
      'Acted as Scrum Master in a rotational capacity and participated in on-call rotations.',
    ],
    active: false,
  },
  {
    title: 'Tutor',
    company: 'University of the Western Cape',
    period: 'Sep 2021 — Nov 2021',
    bullets: [
      'Tutored first-year students in Statistics, providing academic support and guidance.',
    ],
    active: false,
  },
]

const stats = [
  { value: '2+', label: 'Years of', sublabel: 'Experience' },
  { value: '6+', label: 'Projects', sublabel: 'Delivered' },
]

const specialties = [
  { title: 'Cloud Native', subtitle: 'AWS Specialist', color: '#F26522' },
  { title: 'AI Driven', subtitle: 'Building with LLMs', color: '#3B82F6' },
]

export default function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="section-badge mb-4">Experience</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-dark tracking-tight">
            Professional Experience
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="space-y-6 sm:space-y-10">
              {experiences.map((exp, i) => (
                <div key={i} className="relative pl-6 sm:pl-8">
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-0 top-1.5 w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 ${exp.active
                      ? 'border-primary bg-primary'
                      : 'border-muted bg-white'
                      }`}
                  />

                  {/* Timeline line */}
                  {i < experiences.length - 1 && (
                    <div className="absolute left-[7px] top-6 w-0.5 h-full bg-border" />
                  )}

                  {/* Content */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                      <h3 className="text-base sm:text-lg font-bold text-dark">
                        {exp.title}
                      </h3>
                      <span className="text-sm text-muted font-medium whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-body mb-3">{exp.company}</p>

                    <ul className="space-y-2 list-none p-0 m-0">
                      {exp.bullets.map((bullet, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2 text-xs sm:text-sm text-body"
                        >
                          <span className="mt-2 w-1 h-1 rounded-full bg-muted shrink-0" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.value}
                  className="bg-white rounded-2xl border border-border p-5 text-center hover:shadow-card transition-shadow duration-200"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-body">{stat.label}</div>
                  <div className="text-xs text-body font-medium">
                    {stat.sublabel}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {specialties.map((spec) => (
                <div
                  key={spec.title}
                  className="bg-white rounded-2xl border border-border p-5 text-center hover:shadow-card transition-shadow duration-200"
                >
                  <div
                    className="text-base sm:text-lg font-extrabold mb-1"
                    style={{ color: spec.color }}
                  >
                    {spec.title}
                  </div>
                  <div className="text-xs text-body">{spec.subtitle}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
