import project_1      from "./../assets/image_projects/project_1.webp"
import Cards          from "./../assets/image_projects/Cards.webp"
import clon_instagram from "./../assets/image_projects/clon_instagram.webp"
import formulario     from "./../assets/image_projects/formulario.webp"
import naruto         from "./../assets/image_projects/naruto.webp"
import Photography    from "./../assets/image_projects/Photography.webp"
import "./Projects.css"
import { CardProject } from "../Cards/CardProject"

const projects = [
  {
    id: 'aseo360',
    img: project_1, name: "Aseo360",
    desc: "Sistema de ventas e inventario para negocios. Gestión de productos, clientes, ventas y reportes. Backend con Spring Boot y base de datos PostgreSQL.",
    techs: ["Spring Boot", "Java", "PostgreSQL", "React"],
    github: "https://github.com/Xtheuchy",
    demo: null,
  },
  {
    id: 'educoin',
    img: Cards, name: "EduCoin",
    desc: "Plataforma educativa con sistema de recompensas en monedas digitales. Gestión de usuarios con roles (Docente/Alumno/Admin) y autenticación JWT.",
    techs: ["Spring Boot", "Java", "PostgreSQL"],
    github: "https://github.com/Xtheuchy",
    demo: null,
  },
  {
    id: 'herogoen',
    img: clon_instagram, name: "HeroGoen",
    desc: "Asistente personal de IA. Integración con modelos de lenguaje para respuestas contextuales y gestión de tareas personales.",
    techs: ["Python", "React", "API IA"],
    github: "https://github.com/Xtheuchy",
    demo: null,
  },
  {
    id: 'sgt',
    img: formulario, name: "SGT — Torneos de Robótica",
    desc: "Sistema de Gestión de Torneos de Robótica. Registro de equipos, brackets automáticos, resultados en tiempo real y panel de administración.",
    techs: ["Spring Boot", "Java", "MySQL", "React"],
    github: "https://github.com/Xtheuchy",
    demo: null,
  },
  {
    id: 'ganaderia',
    img: naruto, name: "Aplicación Ganadería",
    desc: "App móvil para gestión ganadera. Control de animales, salud, reproducción, vacunaciones y alertas automatizadas. Arquitectura offline-first con SQLite.",
    techs: ["React Native", "SQLite", "Node.js"],
    github: "https://github.com/Xtheuchy",
    demo: null,
  },
  {
    id: 'photography',
    img: Photography, name: "Photography Portfolio",
    desc: "Portafolio fotográfico minimalista con galería editorial. Diseño responsive centrado en la imagen como protagonista.",
    techs: ["HTML", "CSS"],
    github: "https://github.com/Xtheuchy",
    demo: null,
  },
]

export function Projects() {
  return (
    <section id="Proyectos" className="projects-section" aria-labelledby="proyectos-heading">
      <header className="projects-header reveal">
        <span className="section-label">Trabajo reciente</span>
        <h2 id="proyectos-heading" className="section-heading">Mis <em>proyectos</em></h2>
        <p className="section-sub">Una selección de proyectos que muestran mi evolución como desarrollador web.</p>
      </header>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <div key={p.id}
            className={`reveal ${p.featured ? 'col-span-2' : ''}`}
            style={{ transitionDelay: `${i * 0.08}s` }}>
            <CardProject {...p} />
          </div>
        ))}
      </div>
    </section>
  )
}
