import { CardService } from "../Cards/CardService"
import './Services.css'

const services = [
  {
    num: '01', icon: 'server',
    title: 'Desarrollo Backend & APIs',
    desc: 'Construcción de lógicas de negocio robustas y escalables con Spring Boot (Java) y Python. Diseño de APIs seguras e integración con bases de datos PostgreSQL y MySQL.',
  },
  {
    num: '02', icon: 'code',
    title: 'Desarrollo Frontend & Web',
    desc: 'Creación de interfaces de usuario dinámicas, rápidas y responsivas utilizando React, Angular y JavaScript moderno, enfocadas en una excelente usabilidad.',
  },
  {
    num: '03', icon: 'mobile',
    title: 'Desarrollo Móvil',
    desc: 'Desarrollo de aplicaciones móviles multiplataforma y nativas con React Native y Kotlin. Implementación de arquitecturas offline-first con SQLite.',
  },
]

export function Services() {
  return (
    <section id="Services" className="services-section" aria-labelledby="servicios-heading">
      <header className="services-header reveal">
        <span className="section-label">Lo que ofrezco</span>
        <h2 id="servicios-heading" className="section-heading">Mis <em>servicios</em></h2>
        <p className="section-sub">Áreas donde puedo ayudarte a construir y mejorar tu presencia digital.</p>
      </header>
      <div className="services-grid">
        {services.map((s, i) => (
          <div key={s.num} className="reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
            <CardService {...s} />
          </div>
        ))}
      </div>
    </section>
  )
}
