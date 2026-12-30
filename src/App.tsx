import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { Navigation } from './components/Navigation'
import { About } from './components/sections/About'
import { Beyond } from './components/sections/Beyond'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Recognition } from './components/sections/Recognition'
import { Skills } from './components/sections/Skills'
import { Work } from './components/sections/Work'

/** The page renders in the browser, so a #section in the URL has to be applied after mount. */
function useInitialHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
}

export function App() {
  useInitialHash()
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="fixed left-4 top-2 z-50 -translate-y-20 rounded-md bg-text px-4 py-3 text-bg focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Experience />
          <Work />
          <Skills />
          <Recognition />
          <Beyond />
          <Contact />
        </main>
      </MotionConfig>
    </LazyMotion>
  )
}
