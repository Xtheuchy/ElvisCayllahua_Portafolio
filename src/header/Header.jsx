import { useEffect, useRef, useState } from 'react'
import Typed from 'typed.js'
import { ThemeToggle } from '../ThemeToggle/ThemeToggle'
import './Header.css'
import new_logo    from './../assets/new_logo.webp'
import new_logo_sm from './../assets/new_logo_sm.webp'

const navLinks = [
  { href: '#inicio', id: 'inicio', label: 'Inicio' },
  { href: '#habilidades', id: 'habilidades', label: 'Habilidades' },
  { href: '#Proyectos', id: 'Proyectos', label: 'Proyectos' },
  { href: '#Services', id: 'Services', label: 'Servicios' },
  { href: '#About', id: 'About', label: 'Sobre mí' },
]

export function Header() {
  const typedRef = useRef(null)
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('inicio')

  useEffect(() => {
    const el = typedRef.current
    if (!el) return
    el.textContent = ''
    const typed = new Typed(el, {
      strings: [
        'Desarrollador Web Full-Stack',
        'Spring Boot & Java',
        'React & React Native',
        'Creador de Contenido Tech · TheUchy',
      ],
      typeSpeed: 75,
      backSpeed: 45,
      loop: true,
      backDelay: 2200,
    })
    return () => typed.destroy()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section ScrollSpy for clear navigation orientation
  useEffect(() => {
    const sections = navLinks
      .map(l => document.getElementById(l.id))
      .filter(Boolean)
    if (!sections.length) return

    const io = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    )

    sections.forEach(sec => io.observe(sec))
    return () => io.disconnect()
  }, [])

  // Close mobile menu on Escape, outside click, or desktop resize
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = e => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onPointerDown = e => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  return (
    <header className="site-header" id="inicio">
      {/* ── Navbar ── */}
      <nav ref={navRef} className={`navbar ${scrolled || menuOpen ? 'navbar--scrolled' : ''}`} aria-label="Navegación principal">
        <div className="navbar-inner">
          <a href="#inicio" className="nav-logo" id="nav-logo" aria-label="EC. — Inicio, Elvis Cayllahua (TheUchy)" onClick={() => setMenuOpen(false)}>
            EC<span className="logo-dot">.</span>
          </a>

          <ul id="nav-menu" className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`} role="list">
            {navLinks.map((l, i) => {
              const isActive = activeId === l.id
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    id={`nav-link-${l.id}`}
                    className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => {
                      setActiveId(l.id)
                      setMenuOpen(false)
                    }}
                  >
                    <span className="nav-num" aria-hidden="true">0{i + 1}</span>{l.label}
                  </a>
                </li>
              )
            })}
            <li className="nav-mobile-cta-item">
              <a href="mailto:elviscayllahuacondori@gmail.com" className="nav-cta nav-cta--mobile" onClick={() => setMenuOpen(false)}>
                Contactar
              </a>
            </li>
          </ul>

          <div className="nav-right">
            <ThemeToggle />
            <a href="mailto:elviscayllahuacondori@gmail.com" className="nav-cta nav-cta--desktop" id="nav-contactar">
              Contactar
            </a>
            <button
              type="button"
              id="nav-hamburger"
              className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`}
              aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={menuOpen}
              aria-controls="nav-menu"
              onClick={() => setMenuOpen(v => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <div className="hero">
        {/* Left */}
        <div className="hero-left">
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>TheUchy · Disponible para trabajar</span>
          </div>

          <h1 className="hero-name">
            ELVIS<br /><span className="hero-name--accent">CAYLLAHUA</span>
          </h1>

          <p className="hero-role">
            <span ref={typedRef}>Desarrollador Web Full-Stack</span>
          </p>

          <p className="hero-bio">
            Desarrollador web y estudiante de <strong>Gestión de Sistemas</strong> en Zegel, apasionado por
            construir software real. Trabajo con <strong>Spring Boot</strong>, <strong>React</strong> y
            más tecnologías mientras creo proyectos que resuelven problemas concretos.
          </p>

          <div className="hero-actions">
            <a href="#Proyectos" className="btn-primary" id="hero-proyectos">
              Ver proyectos
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#About" className="btn-ghost" id="hero-sobre-mi">Sobre mí</a>
          </div>

          <dl className="hero-stats">
            {[['6to', 'Ciclo · Zegel'], ['5+', 'Sistemas creados'], ['2', 'Plataformas de contenido']].map(([v, l]) => (
              <div className="hero-stat" key={l}>
                <dt className="stat-val">{v}</dt>
                <dd className="stat-lbl">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right */}
        <div className="hero-right">
          <figure className="hero-img-wrap">
            <img
              src={new_logo}
              srcSet={`${new_logo_sm} 400w, ${new_logo} 640w`}
              sizes="(max-width: 480px) 200px, (max-width: 900px) 240px, 320px"
              alt="Avatar de TheUchy — Elvis Cayllahua, desarrollador web Full-Stack"
              className="hero-img"
              width={320}
              height={400}
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-img-ring" aria-hidden="true" />
            <div className="hero-img-corner tl" aria-hidden="true" />
            <div className="hero-img-corner br" aria-hidden="true" />
          </figure>
          <div className="hero-badge" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
              <path d="M23 12l-5.45 6.5L16 17.21 20.39 12 16 6.79l1.55-1.29zM8 6.79L6.45 5.5 1 12l5.45 6.5L8 17.21 3.61 12zm.45 14.61l1.93.52L15.55 2.6l-1.93-.52z" />
            </svg>
            <span>Java Dev</span>
          </div>
        </div>
      </div>

      {/* ── Scroll hint ── */}
      <div className="scroll-hint" aria-hidden="true">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </header>
  )
}
