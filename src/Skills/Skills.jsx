import { CardSkill } from '../Cards/CardSkill'
import html       from './../assets/iconos/html.webp'
import css        from './../assets/iconos/css.webp'
import javaScript from './../assets/iconos/JavaScript.webp'
import astro      from './../assets/iconos/Astro.webp'
import python     from './../assets/iconos/python.webp'
import ReactIcon  from './../assets/iconos/React.webp'
import Figma      from './../assets/iconos/Figma.webp'
import './Skills.css'

const skillsByCategory = [
  {
    cat: 'Backend',
    items: [
      { name: 'Spring Boot', nivel: 'Intermedio',     icon: 'fa-brands fa-java',      iconColor: '#6db33f' },
      { name: 'Python',      nivel: 'Intermedio',     img: python },
      { name: 'Java',        nivel: 'Intermedio',     icon: 'fa-brands fa-java',      iconColor: '#e76f00' },
      { name: 'Node.js',     nivel: 'Principiante', icon: 'fa-brands fa-node-js',   iconColor: '#68a063' },
    ],
  },
  {
    cat: 'Frontend',
    items: [
      { name: 'HTML5',      nivel: 'Intermedio',   img: html },
      { name: 'CSS3',       nivel: 'Intermedio',   img: css },
      { name: 'Astro',      nivel: 'Intermedio', img: astro },
      { name: 'JavaScript', nivel: 'Principiante',   img: javaScript },
      { name: 'React',      nivel: 'Principiante',   img: ReactIcon },
      { name: 'Angular',    nivel: 'Principiante', icon: 'fa-brands fa-angular',   iconColor: '#dd0031' },
    ],
  },
  {
    cat: 'Móvil',
    items: [
      { name: 'React Native', nivel: 'Principiante', icon: 'fa-brands fa-react',     iconColor: '#61dafb' },
      { name: 'Kotlin',       nivel: 'Principiante', icon: 'fa-solid fa-mobile-alt', iconColor: '#7f52ff' },
    ],
  },
  {
    cat: 'Base de datos',
    items: [
      { name: 'MySQL',      nivel: 'Intermedio',   icon: 'fa-solid fa-database', iconColor: '#4479a1' },
      { name: 'SQLite',     nivel: 'Intermedio', icon: 'fa-solid fa-database', iconColor: '#0f80cc' },
      { name: 'PostgreSQL', nivel: 'Principiante',   icon: 'fa-solid fa-database', iconColor: '#336791' },
    ],
  },
  {
    cat: 'Herramientas',
    items: [
      { name: 'Figma',   nivel: 'Intermedio',   img: Figma },
      { name: 'Vercel',  nivel: 'Intermedio',   icon: 'fa-solid fa-triangle', iconColor: '#888' },
      { name: 'Render',  nivel: 'Intermedio',   icon: 'fa-solid fa-cloud',   iconColor: '#46e3b7' },
      { name: 'CapCut',  nivel: 'Intermedio',   icon: 'fa-solid fa-video',   iconColor: '#000' },
      { name: 'Docker',  nivel: 'Principiante', icon: 'fa-brands fa-docker', iconColor: '#2496ed' },
      { name: 'GitHub',  nivel: 'Principiante',   icon: 'fa-brands fa-github', iconColor: '#888' },
    ],
  },
]

// Flat list for marquee
const allSkills = skillsByCategory.flatMap(c => c.items)
const marqueeItems = [...allSkills, ...allSkills]

export function Skills() {
  return (
    <section id="habilidades" className="skills-section">
      <header className="skills-header reveal">
        <span className="section-label">Stack tecnológico</span>
        <h2 className="section-heading">Mis <em>habilidades</em></h2>
        <p className="section-sub">Tecnologías y herramientas con las que construyo soluciones reales.</p>
      </header>

      {/* Infinite marquee */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          <div className="marquee-content">
            {marqueeItems.map((s, i) => (
              <div key={i} className="marquee-chip">
                {s.img
                  ? <img src={s.img} alt="" />
                  : <i className={s.icon} style={{ color: s.iconColor || 'var(--accent)' }} />
                }
                <span>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="skills-categories">
        {skillsByCategory.map((cat, ci) => (
          <section key={cat.cat} className="skills-cat reveal" style={{ transitionDelay: `${ci * 0.08}s` }}>
            <h3 className="skills-cat__title">{cat.cat}</h3>
            <div className="skills-cat__grid">
              {cat.items.map(s => (
                <CardSkill key={s.name} {...s} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}