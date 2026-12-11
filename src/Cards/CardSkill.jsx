import { Icon } from '../components/Icon'
import './CardSkill.css'

const levelConfig = {
  'Avanzado':     { label: 'Avanzado',     cls: 'lvl-avanzado' },
  'Intermedio':   { label: 'Intermedio',   cls: 'lvl-intermedio' },
  'Principiante': { label: 'Principiante', cls: 'lvl-principiante' },
}

export function CardSkill({ name, nivel, img, icon, iconColor }) {
  const cfg = levelConfig[nivel] || levelConfig['Principiante']

  return (
    <li className="card-skill">
      <div className="cs-icon" style={iconColor ? { background: iconColor + '1a' } : {}}>
        {img
          ? <img src={img} alt="" width={28} height={28} loading="lazy" decoding="async" />
          : <Icon name={icon} size={24} color={iconColor || 'var(--accent)'} />
        }
      </div>
      <div className="cs-info">
        <span className="cs-name">{name}</span>
        <span className={`cs-badge ${cfg.cls}`}>{cfg.label}</span>
      </div>
    </li>
  )
}
