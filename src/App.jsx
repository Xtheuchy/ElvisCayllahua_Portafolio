import { useEffect } from 'react'
import { Header }   from './header/Header'
import { Skills }   from './Skills/Skills'
import { Projects } from './Projects/Projects'
import { Services } from './services/Services'
import { About }    from './About/About'
import { Footer }   from './Footer/Footer'

export function App() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'))
    const revealVisibleOrPassed = () => {
      const vh = window.innerHeight || 800
      elements.forEach(el => {
        const rect = el.getBoundingClientRect()
        if (rect.top < vh * 0.98) {
          el.classList.add('visible')
        }
      })
    }

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
    )

    elements.forEach(el => io.observe(el))
    revealVisibleOrPassed()
    window.addEventListener('hashchange', revealVisibleOrPassed)

    return () => {
      io.disconnect()
      window.removeEventListener('hashchange', revealVisibleOrPassed)
    }
  }, [])

  return (
    <>
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
      <Header />
      <main id="main-content">
        <Skills />
        <Projects />
        <Services />
        <About />
      </main>
      <Footer />
    </>
  )
}
