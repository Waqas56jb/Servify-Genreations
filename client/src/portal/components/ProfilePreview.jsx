import { BadgeCheck, Camera, MapPin, Video } from 'lucide-react'
import { categoryByKey } from '../../data/providers.js'
import { img, money } from '../../utils/format.js'

// Read-only copy of the public provider card, updated live while the provider types.
export default function ProfilePreview({ profile: p, title = 'Live preview' }) {
  const cfg = categoryByKey[p.category]
  return (
    <div className="preview">
      <span className="preview__label">{title}</span>
      <article className="pcard pcard--static">
        <div className="pcard__media">
          {p.image ? <img src={img(p.image, 640, 600)} alt="" /> : <div className="preview__ph"><Camera size={34} /><span>Your photo</span></div>}
          <span className={`pcard__avail ${p.availableToday ? 'is-on' : ''}`}><i /> {p.availableToday ? 'Available today' : 'Offline'}</span>
        </div>
        <div className="pcard__body">
          <div className="pcard__top">
            <span className="chip chip--soft">{p.specialty}</span>
            <span className="rating rating--new">New</span>
          </div>
          <span className="pcard__name">{p.name || 'Your name'} <BadgeCheck size={18} className="verified" /></span>
          <p className="pcard__title muted">{p.title || 'Your professional title'}</p>
          <p className="pcard__meta muted">
            {p.online ? <Video size={15} /> : <MapPin size={15} />}
            {p.online ? 'Online consultation' : p.area.startsWith(',') ? 'Your area' : p.area.split(',')[0]}
            <span className="dot" /> {p.experience} yrs exp.
          </p>
          <div className="pcard__foot">
            <div className="pcard__price"><strong>{money(p.price || 0)}</strong><span className="muted">/{cfg.priceUnit}</span></div>
            <span className="btn btn--dark btn--sm">Hire</span>
          </div>
        </div>
      </article>
      {p.bio && <p className="preview__bio muted">“{p.bio.slice(0, 140)}{p.bio.length > 140 ? '…' : ''}”</p>}
    </div>
  )
}
