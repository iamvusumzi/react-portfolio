import { createFileRoute } from '@tanstack/react-router'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Engineering from '../components/Engineering'
import Experience from '../components/Experience'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Engineering />
        <Experience />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
