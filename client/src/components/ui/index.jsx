import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { img } from '../../utils/format.js'

export function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Servify home">
      <span className="logo__mark">S</span>
      <span className="logo__text">servify</span>
    </Link>
  )
}

export function Avatar({ id, name, size = 44 }) {
  return (
    <img
      className="avatar"
      src={img(id, size * 3, size * 3)}
      alt={name}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      loading="lazy"
    />
  )
}

export function Stars({ value, size = 16 }) {
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} className={i <= Math.round(value) ? 'stars__on' : 'stars__off'} />
      ))}
    </span>
  )
}

export function Rating({ value, count }) {
  if (count === 0) return <span className="rating rating--new">New</span>
  return (
    <span className="rating">
      <Star size={16} className="stars__on" />
      <strong>{value.toFixed(1)}</strong>
      {count != null && <span className="muted">({count})</span>}
    </span>
  )
}

const statusText = {
  confirmed: 'Order locked',
  completed: 'Awaiting review',
  reviewed: 'Completed',
  cancelled: 'Cancelled',
}

export function StatusBadge({ status }) {
  return <span className={`status status--${status}`}>{statusText[status] || status}</span>
}

// Dark pill button with an orange circle arrow, as in the design reference.
export function PillButton({ to, onClick, children, variant = 'dark', type = 'button', className = '' }) {
  const content = (
    <>
      <span className="pill__icon">
        <ArrowRight size={18} />
      </span>
      <span className="pill__label">{children}</span>
    </>
  )
  const cls = `pill pill--${variant} ${className}`
  return to ? (
    <Link to={to} className={cls}>{content}</Link>
  ) : (
    <button type={type} onClick={onClick} className={cls}>{content}</button>
  )
}

export function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="empty">
      {Icon && (
        <span className="empty__icon">
          <Icon size={28} />
        </span>
      )}
      <h3>{title}</h3>
      {text && <p className="muted">{text}</p>}
      {action}
    </div>
  )
}

export function SectionHead({ eyebrow, title, accent, text, action }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>
          {title} {accent && <span className="accent">{accent}</span>}
        </h2>
        {text && <p className="muted">{text}</p>}
      </div>
      {action}
    </div>
  )
}
