import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { Header }   from './header/Header'
import { Skills }   from './Skills/Skills'
import { Projects } from './Projects/Projects'
import { Services } from './services/Services'
import { About }    from './About/About'
import { Footer }   from './Footer/Footer'
import './index.css'

function App() {
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main>
        <Skills />
        <Projects />
        <Services />
        <About />
      </main>
      <Footer />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode><App /></StrictMode>
)
