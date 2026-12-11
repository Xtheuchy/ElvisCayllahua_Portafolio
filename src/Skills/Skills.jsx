import { CardSkill } from '../Cards/CardSkill'
import { Icon } from '../components/Icon'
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
      { name: 'Spring Boot', nivel: 'Intermedio',   icon: 'java',   iconColor: '#6db33f' },
      { name: 'Python',      nivel: 'Intermedio',   img: python },
      { name: 'Java',        nivel: 'Intermedio',   icon: 'java',   iconColor: '#e76f00' },
      { name: 'Node.js',     nivel: 'Principiante', icon: 'nodejs', iconColor: '#68a063' },
    ],
  },
  {
    cat: 'Frontend',
    items: [
      { name: 'HTML5',      nivel: 'Intermedio',   img: html },
      { name: 'CSS3',       nivel: 'Intermedio',   img: css },
      { name: 'Astro',      nivel: 'Intermedio',   img: astro },
      { name: 'JavaScript', nivel: 'Principiante', img: javaScript },
      { name: 'React',      nivel: 'Principiante', img: ReactIcon },
      { name: 'Angular',    nivel: 'Principiante', icon: 'angular', iconColor: '#dd0031' },
    ],
  },
  {
    cat: 'Móvil',
    items: [
      { name: 'React Native', nivel: 'Principiante', icon: 'react',  iconColor: '#61dafb' },
      { name: 'Kotlin',       nivel: 'Principiante', icon: 'mobile', iconColor: '#7f52ff' },
    ],
  },
  {
    cat: 'Base de datos',
    items: [
      { name: 'MySQL',      nivel: 'Intermedio',   icon: 'database', iconColor: '#4479a1' },
      { name: 'SQLite',     nivel: 'Intermedio',   icon: 'database', iconColor: '#0f80cc' },
      { name: 'PostgreSQL', nivel: 'Principiante', icon: 'database', iconColor: '#336791' },
    ],
  },
  {
    cat: 'Herramientas',
    items: [
      { name: 'Figma',  nivel: 'Intermedio',   img: Figma },
      { name: 'Vercel', nivel: 'Intermedio',   icon: 'vercel', iconColor: '#888888' },
      { name: 'Render', nivel: 'Intermedio',   icon: 'cloud',  iconColor: '#46e3b7' },
      { name: 'CapCut', nivel: 'Intermedio',   icon: 'video' },
      { name: 'Docker', nivel: 'Principiante', icon: 'docker', iconColor: '#2496ed' },
      { name: 'GitHub', nivel: 'Principiante', icon: 'github', iconColor: '#888888' },
    ],
  },
]

// Flat list for marquee
const allSkills = skillsByCategory.flatMap(c => c.items)
const marqueeItems = [...allSkills, ...allSkills]

export function Skills() {
  return (
    <section id="habilidades" className="skills-section" aria-labelledby="habilidades-heading">
      <header className="skills-header reveal">
        <span className="section-label">Stack tecnológico</span>
        <h2 id="habilidades-heading" className="section-heading">Mis <em>habilidades</em></h2>
        <p className="section-sub">Tecnologías y herramientas con las que construyo soluciones reales.</p>
      </header>

      {/* Infinite marquee */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          <div className="marquee-content">
            {marqueeItems.map((s, i) => (
              <div key={i} className="marquee-chip">
                {s.img
                  ? <img src={s.img} alt="" width={20} height={20} loading="lazy" decoding="async" />
                  : <Icon name={s.icon} size={18} color={s.iconColor || 'var(--accent)'} />
                }
                <span>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="skills-categories">
        {skillsByCategory.map((cat, ci) => {
          const catId = `skills-cat-${cat.cat.toLowerCase().replace(/\s+/g, '-')}`
          return (
            <section key={cat.cat} className="skills-cat reveal" aria-labelledby={catId} style={{ transitionDelay: `${ci * 0.08}s` }}>
              <h3 id={catId} className="skills-cat__title">{cat.cat}</h3>
              <ul className="skills-cat__grid" role="list">
                {cat.items.map(s => (
                  <CardSkill key={s.name} {...s} />
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </section>
  )
}
