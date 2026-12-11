import './CardSkill.css'

const levelConfig = {
  'Avanzado':     { label: 'Avanzado',     cls: 'lvl-avanzado' },
  'Intermedio':   { label: 'Intermedio',   cls: 'lvl-intermedio' },
  'Principiante': { label: 'Principiante', cls: 'lvl-principiante' },
}

export function CardSkill({ name, nivel, img, icon, iconColor }) {
  const cfg = levelConfig[nivel] || levelConfig['Principiante']

  return (
    <article className="card-skill" aria-label={`${name} — ${nivel}`}>
      <div className="cs-icon" style={iconColor ? { background: iconColor + '1a' } : {}}>
        {img
          ? <img src={img} alt={name} loading="lazy" />
          : <i className={icon} style={{ color: iconColor || 'var(--accent)', fontSize: '1.5rem' }} aria-hidden="true" />
        }
      </div>
      <div className="cs-info">
        <span className="cs-name">{name}</span>
        <span className={`cs-badge ${cfg.cls}`}>{cfg.label}</span>
      </div>
    </article>
  )
}