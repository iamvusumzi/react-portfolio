import { useState, useEffect } from 'react'
import { GitHubIcon, LinkedInIcon, EmailIcon, VMIcon } from './Icons'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Experience', href: '#experience' },

]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY

      // Force 'home' when near top of page
      if (scrollY < 150) {
        setActiveSection('home')
        return
      }

      const sectionIds = navLinks.map((link) => link.href.replace('#', ''))
      const navOffset = 100 // Navbar offset threshold

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i]
        const section = document.getElementById(id)
        if (section) {
          const sectionTop = section.offsetTop - navOffset
          if (scrollY >= sectionTop) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '')
    setActiveSection(id)
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-nav border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#home"
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-2 no-underline"
          >
            <VMIcon size={22} className="text-primary" />
            <span className="text-dark text-base">
              Vusumzi{' '}
              <span className="font-bold">Msengana</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 no-underline ${activeSection === link.href.replace('#', '')
                  ? 'text-primary'
                  : 'text-body hover:text-dark hover:bg-background'
                  }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Side — Social + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/iamvusumzi"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-body hover:text-dark rounded-lg hover:bg-background transition-all duration-200"
              aria-label="GitHub"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href="https://linkedin.com/in/iamvusumzi"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-body hover:text-dark rounded-lg hover:bg-background transition-all duration-200"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href="#contact"
              className="p-2 text-body hover:text-dark rounded-lg hover:bg-background transition-all duration-200"
              aria-label="Contact"
            >
              <EmailIcon size={18} />
            </a>
            <a
              href="#contact"
              className="ml-1 inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-dark transition-all duration-200 shadow-sm hover:shadow-md no-underline"
            >
              Let's Connect
              <span className="text-xs">→</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-body hover:text-dark rounded-lg bg-transparent border-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-up">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-4 py-3 rounded-lg font-medium no-underline transition-colors ${activeSection === link.href.replace('#', '')
                    ? 'text-primary bg-primary-light'
                    : 'text-body hover:text-primary hover:bg-primary-light'
                    }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3 pt-4 mt-4 border-t border-border px-4">
              <a
                href="https://github.com/iamvusumzi"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-body hover:text-dark"
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href="https://linkedin.com/in/iamvusumzi"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-body hover:text-dark"
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href="#contact"
                className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-full no-underline"
              >
                Let's Connect →
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
