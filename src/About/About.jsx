import mi_perfil from '../assets/mi_perfil.webp'
import { Icon } from '../components/Icon'
import './About.css'

const socials = [
  { href: 'https://github.com/theuchy',          icon: 'github',   label: 'GitHub — TheUchy' },
  { href: 'https://www.youtube.com/@theuchy',    icon: 'youtube',  label: 'YouTube — TheUchy' },
  { href: 'https://www.tiktok.com/@xtheuchy',    icon: 'tiktok',   label: 'TikTok — TheUchy' },
  { href: 'https://www.facebook.com/@XTHEUCHYX', icon: 'facebook', label: 'Facebook — TheUchy' },
]

const chips = [
  { val: '6to', lbl: 'Ciclo · Zegel' },
  { val: '5+',  lbl: 'Sistemas' },
  { val: '2',   lbl: 'Canales tech' },
]

export function About() {
  return (
    <section id="About" className="about-section" aria-labelledby="sobre-mi-heading">
      {/* Image col */}
      <div className="about-img-col reveal">
        <figure className="about-img-frame">
          <img
            src={mi_perfil}
            alt="Foto de perfil de Elvis Victor Cayllahua Condori (TheUchy), desarrollador web"
            width={290}
            height={387}
            loading="lazy"
            decoding="async"
          />
          <div className="about-img-deco tl" aria-hidden="true" />
          <div className="about-img-deco br" aria-hidden="true" />
        </figure>
        <dl className="about-chips" aria-label="Estadísticas">
          {chips.map(({ val, lbl }) => (
            <div key={lbl} className="about-chip">
              <dt className="chip-val">{val}</dt>
              <dd className="chip-lbl">{lbl}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Content col */}
      <div className="about-content reveal reveal-delay-2">
        <span className="section-label">Conóceme</span>
        <h2 id="sobre-mi-heading" className="section-heading">Sobre <em>mí</em></h2>

        <article className="about-text">
          <p>
            Soy <strong>Elvis Victor Cayllahua Condori</strong>, conocido en el entorno digital como{' '}
            <strong className="accent-text">TheUchy</strong>. Actualmente curso el sexto ciclo de{' '}
            <strong>Gestión de Sistemas de Información</strong> en Zegel.
          </p>
          <p>
            Me enfoco en el desarrollo web y de software con un fuerte interés en el backend utilizando{' '}
            <strong>Spring Boot</strong> y <strong>Python</strong>. También construyo interfaces web con{' '}
            <strong>React</strong> y Angular, y exploro el desarrollo móvil multiplataforma con{' '}
            <strong>React Native</strong> y Kotlin.
          </p>
          <p>
            Disfruto aprender creando soluciones reales. He desarrollado plataformas como el sistema de torneos{' '}
            <strong>SGT</strong>, el software de inventario <strong>Aseo360</strong>, una aplicación de{' '}
            <strong>Ganadería</strong> offline-first, el asistente IA <strong>HeroGoen</strong> y el entorno educativo{' '}
            <strong>EduCoin</strong>.
          </p>
          <p>
            A la par, comparto mi proceso como creador de contenido tech en YouTube y TikTok bajo un formato{' '}
            <strong>faceless</strong>, subiendo tutoriales de código, noticias y experimentos con Inteligencia Artificial.
          </p>
        </article>

        <div className="about-socials">
          <p className="socials-label">Encuéntrame en</p>
          <ul className="socials-list" aria-label="Redes sociales">
            {socials.map(s => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer me"
                   id={`social-link-${s.label.split(' ')[0].toLowerCase()}`}
                   className="social-link" aria-label={s.label}>
                  <Icon name={s.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a href="mailto:elviscayllahuacondori@gmail.com" className="btn-primary" id="about-email">
          Enviarme un mensaje
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </a>
      </div>
    </section>
  )
}
