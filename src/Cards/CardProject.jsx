import "./CardProject.css"

export function CardProject({ img, name, desc, techs, github, demo, featured }) {
  const slug = name.replace(/\s+/g, '-').replace(/[^\w-]/g, '').toLowerCase()

  return (
    <article className={`card-project ${featured ? 'card-project--featured' : ''}`}>
      <figure className="cp-thumb">
        <img
          src={img}
          alt={`Captura del proyecto ${name} — desarrollado por Elvis Cayllahua (TheUchy)`}
          width={960}
          height={470}
          loading="lazy"
          decoding="async"
        />
        <div className="cp-overlay" aria-hidden="true" />
      </figure>
      <div className="cp-body">
        <h3 className="cp-name">{name}</h3>
        <p className="cp-desc">{desc}</p>
        <ul className="cp-techs" aria-label={`Tecnologías utilizadas en ${name}`}>
          {techs.map(t => <li key={t} className="cp-tag">{t}</li>)}
        </ul>
        <div className="cp-links">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer"
               id={`cp-code-${slug}`}
               className="cp-link cp-link--code" aria-label={`Ver código de ${name} en GitHub`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              Código
            </a>
          )}
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer"
               id={`cp-demo-${slug}`}
               className="cp-link cp-link--demo" aria-label={`Ver demostración de ${name}`}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Ver demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
