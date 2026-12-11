import './CardService.css'

export function CardService({ num, icon, title, desc }) {
  return (
    <article className="card-service">
      <span className="cs-num" aria-hidden="true">{num}</span>
      <div className="cs-icon-wrap">
        <i className={icon} aria-hidden="true" />
      </div>
      <h3 className="cs-title">{title}</h3>
      <p className="cs-desc">{desc}</p>
      <div className="cs-line" aria-hidden="true" />
    </article>
  )
}