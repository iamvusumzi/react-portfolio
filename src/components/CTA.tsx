import { ArrowRightIcon, DownloadIcon } from './Icons'

export default function CTA() {
  return (
    <section id="contact" className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-background rounded-2xl sm:rounded-3xl border border-border p-6 sm:p-12 lg:p-16">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-dark tracking-tight mb-3 sm:mb-4">
                Have an idea in mind?
              </h2>
              <p className="text-sm sm:text-base text-body leading-relaxed max-w-md">
                I'm open to interesting projects and opportunities.
                Let's build something amazing together.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://linkedin.com/in/iamvusumzi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all duration-200 shadow-md hover:shadow-lg no-underline text-sm whitespace-nowrap"
              >
                Let's Connect <ArrowRightIcon size={14} />
              </a>
              <a
                href="https://cvdesignr.com/p/6977b5b267b30"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-dark font-semibold hover:text-primary transition-colors no-underline text-sm whitespace-nowrap"
              >
                <DownloadIcon size={16} />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
