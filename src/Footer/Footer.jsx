import './Footer.css'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#inicio" className="footer-logo" id="footer-logo" aria-label="EC. — Volver al inicio, Elvis Cayllahua (TheUchy)">
            EC<span className="logo-dot">.</span>
          </a>
          <p className="footer-tagline">Construyendo la web,<br/>un componente a la vez.</p>
        </div>

        <nav className="footer-nav" aria-label="Navegación footer">
          <ul>
            {[['#inicio','Inicio'],['#habilidades','Habilidades'],['#Proyectos','Proyectos'],['#Services','Servicios'],['#About','Sobre mí']].map(([h,l]) => (
              <li key={h}><a href={h} id={`footer-link-${h.replace('#', '')}`}>{l}</a></li>
            ))}
          </ul>
        </nav>

        <a href="https://github.com/Xtheuchy" target="_blank" rel="noopener noreferrer me"
           id="footer-github" className="footer-github" aria-label="TheUchy — Perfil de GitHub de Elvis Cayllahua">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          TheUchy
        </a>
      </div>

      <div className="footer-bottom">
        <p>© {year} Elvis Cayllahua Condori · TheUchy. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
