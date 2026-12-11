import React, { useEffect, useRef, useState } from 'react'
import Typed from 'typed.js'
import { ThemeToggle } from '../ThemeToggle/ThemeToggle'
import './Header.css'
import new_logo from './../assets/new_logo.webp'

export function Header() {
  const typedRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ['Full-Stack Developer', 'Spring Boot & Java', 'React & React Native', 'Creador de Contenido Tech'],
      typeSpeed: 75, backSpeed: 45, loop: true, backDelay: 2200,
    })
    return () => typed.destroy()
  }, [])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const navLinks = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#habilidades', label: 'Habilidades' },
    { href: '#Proyectos', label: 'Proyectos' },
    { href: '#Services', label: 'Servicios' },
    { href: '#About', label: 'Sobre mí' },
  ]

  return (
    <header className="site-header" id="inicio">
      {/* ── Navbar ── */}
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Navegación principal">
        <a href="#inicio" className="nav-logo" id="nav-logo" aria-label="Inicio">
          EC<span className="logo-dot">.</span>
        </a>

        <ul className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`} role="list">
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} id={`nav-link-${l.href.replace('#', '')}`} className="nav-link" onClick={() => setMenuOpen(false)}>
                <span className="nav-num">0{i + 1}</span>{l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <ThemeToggle />
          <a href="mailto:elviscayllahua@gmail.com" className="nav-cta" id="nav-contactar">
            Contactar
          </a>
          <button
            id="nav-hamburger"
            className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`}
            aria-label="Abrir menú" aria-expanded={menuOpen}
            onClick={() => setMenuOpen(v => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <div className="hero">
        {/* Left */}
        <div className="hero-left">
          <div className="hero-eyebrow reveal">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Disponible para trabajar</span>
          </div>

          <h1 className="hero-name reveal reveal-delay-1">
            ELVIS<br /><span className="hero-name--accent">CAYLLAHUA</span>
          </h1>

          <p className="hero-role reveal reveal-delay-2">
            <span ref={typedRef} />
          </p>

          <p className="hero-bio reveal reveal-delay-3">
            Estudiante de <strong>Gestión de Sistemas</strong> en Zegel, apasionado por
            construir software real. Aprendo <strong>Spring Boot</strong>, <strong>React</strong> y
            más tecnologías mientras creo proyectos que resuelven problemas concretos.
          </p>

          <div className="hero-actions reveal reveal-delay-4">
            <a href="#Proyectos" className="btn-primary" id="hero-proyectos">
              Ver proyectos
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#About" className="btn-ghost" id="hero-sobre-mi">Sobre mí</a>
          </div>

          <dl className="hero-stats reveal reveal-delay-5">
            {[['5to', 'Ciclo · Zegel'], ['5+', 'Sistemas creados'], ['2', 'Plataformas de contenido']].map(([v, l]) => (
              <div className="hero-stat" key={l}>
                <dt className="stat-val">{v}</dt>
                <dd className="stat-lbl">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right */}
        <div className="hero-right reveal reveal-delay-2">
          <figure className="hero-img-wrap">
            <img src={new_logo} alt="Elvis Cayllahua — foto de perfil" className="hero-img" />
            <div className="hero-img-ring" aria-hidden="true" />
            <div className="hero-img-corner tl" aria-hidden="true" />
            <div className="hero-img-corner br" aria-hidden="true" />
          </figure>
          <div className="hero-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <rect x="0" fill="none" width="24" height="24"></rect> <g> <path d="M23 12l-5.45 6.5L16 17.21 20.39 12 16 6.79l1.55-1.29zM8 6.79L6.45 5.5 1 12l5.45 6.5L8 17.21 3.61 12zm.45 14.61l1.93.52L15.55 2.6l-1.93-.52z"></path> </g> </g></svg>           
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