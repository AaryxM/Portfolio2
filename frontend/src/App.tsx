import { lazy, Suspense } from 'react'
import NeuralCanvas from '@/components/canvas/NeuralCanvas'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import { useTheme } from '@/hooks/useTheme'

// Code-split below-fold sections
const About        = lazy(() => import('@/components/sections/About'))
const Projects     = lazy(() => import('@/components/sections/Projects'))
const Skills       = lazy(() => import('@/components/sections/Skills'))
const Experience   = lazy(() => import('@/components/sections/Experience'))
const Achievements = lazy(() => import('@/components/sections/Achievements'))
const Contact      = lazy(() => import('@/components/sections/Contact'))

function SectionLoader() {
  return (
    <div className="flex justify-center py-24">
      <div className="relative w-8 h-8">
        <div className="w-8 h-8 rounded-full border-2 border-[var(--node)]/20" />
        <div className="absolute inset-0 w-8 h-8 rounded-full border-2 border-transparent
                        border-t-[var(--node)] animate-spin" />
      </div>
    </div>
  )
}

export default function App() {
  const { isDark, toggle } = useTheme()

  return (
    <div className="relative min-h-screen bg-[var(--bg)]">
      {/* Generative neural-net background — subtle violet/cyan nodes */}
      <NeuralCanvas isDark={isDark} />

      {/* Navigation */}
      <Navbar isDark={isDark} onToggleTheme={toggle} />

      <main id="main-content">
        <Hero />

        <Suspense fallback={<SectionLoader />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Skills />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Experience />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Achievements />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
