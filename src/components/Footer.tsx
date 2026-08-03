import { VMIcon } from './Icons'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
]

const connectLinks = [
  { label: 'GitHub', href: 'https://github.com/iamvusumzi' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/iamvusumzi' },
  { label: "Let's Build Tech", href: 'https://letsbuildtech.co.za' },
]

const technologies = ['AWS', 'Python', 'Java', 'React', 'TypeScript', 'Terraform']

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 pb-8 sm:pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="flex items-center gap-2 text-base sm:text-lg no-underline text-white mb-3"
            >
              <VMIcon size={20} className="text-primary" />
              <span>
                Vusumzi <span className="font-bold">Msengana</span>
              </span>
            </a>
            <p className="text-xs sm:text-sm text-white/50 leading-relaxed">
              Software Engineer designing scalable systems that solve real-world problems.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 list-none p-0 m-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-primary transition-colors no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5 list-none p-0 m-0">
              {connectLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 hover:text-primary transition-colors no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">
              Technologies
            </h4>
            <ul className="space-y-2.5 list-none p-0 m-0">
              {technologies.map((tech) => (
                <li key={tech}>
                  <span className="text-sm text-white/60">{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pt-6 sm:pt-8">
          <p className="text-xs text-white/40 m-0">
            © {currentYear} Vusumzi Msengana. All rights reserved.
          </p>
          <p className="text-xs text-white/40 m-0">
            Built with <span className="text-primary">❤️</span> by Vusumzi Msengana
          </p>
        </div>
      </div>
    </footer>
  )
}
