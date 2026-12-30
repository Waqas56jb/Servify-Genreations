import { Link, useNavigate } from 'react-router-dom'
import { BadgeCheck, Heart, MapPin, MessageCircle, Video } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { categoryByKey } from '../../data/providers.js'
import { img, money } from '../../utils/format.js'
import { Rating } from '../ui/index.jsx'

export default function ProviderCard({ provider: p }) {
  const { saved, toggleSaved, startConversation } = useApp()
  const navigate = useNavigate()
  const isSaved = saved.includes(p.id)
  const cfg = categoryByKey[p.category]

  const message = () => navigate(`/dashboard/messages/${startConversation(p.id)}`)

  return (
    <article className="pcard">
      <Link to={`/provider/${p.id}`} className="pcard__media">
        <img src={img(p.image, 640, 600)} alt={p.name} loading="lazy" />
        <span className={`pcard__avail ${p.availableToday ? 'is-on' : ''}`}>
          <i /> {p.availableToday ? 'Available today' : 'Next: ' + p.days[0]}
        </span>
      </Link>
      <button
        className={`pcard__save ${isSaved ? 'is-saved' : ''}`}
        onClick={() => toggleSaved(p.id)}
        aria-label={isSaved ? 'Remove from saved' : 'Save'}
      >
        <Heart size={18} />
      </button>

      <div className="pcard__body">
        <div className="pcard__top">
          <span className="chip chip--soft">{p.specialty}</span>
          <Rating value={p.rating} count={p.reviewsCount} />
        </div>
        <Link to={`/provider/${p.id}`} className="pcard__name">
          {p.name} {p.verified && <BadgeCheck size={18} className="verified" />}
        </Link>
        <p className="pcard__title muted">{p.title}</p>
        <p className="pcard__meta muted">
          {p.online ? <Video size={15} /> : <MapPin size={15} />}
          {p.online ? 'Online consultation' : `${p.distanceKm} km · ${p.area.split(',')[0]}`}
          <span className="dot" />
          {p.experience} yrs exp.
        </p>
        <div className="pcard__foot">
          <div className="pcard__price">
            <strong>{money(p.price)}</strong>
            <span className="muted">/{cfg.priceUnit}</span>
          </div>
          <div className="pcard__actions">
            <button className="icon-btn" onClick={message} aria-label={`Message ${p.name}`}>
              <MessageCircle size={18} />
            </button>
            <Link to={`/provider/${p.id}`} className="btn btn--dark btn--sm">
              Hire
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
