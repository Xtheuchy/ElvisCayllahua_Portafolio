import { Icon } from '../components/Icon'
import './CardService.css'

export function CardService({ num, icon, title, desc }) {
  return (
    <article className="card-service">
      <span className="cs-num" data-num={num} aria-hidden="true" />
      <div className="cs-icon-wrap">
        <Icon name={icon} size={22} color="var(--accent)" />
      </div>
      <h3 className="cs-title">{title}</h3>
      <p className="cs-desc">{desc}</p>
      <div className="cs-line" aria-hidden="true" />
    </article>
  )
}
