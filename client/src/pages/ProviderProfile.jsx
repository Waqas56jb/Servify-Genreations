import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, BadgeCheck, Banknote, Briefcase, CalendarDays, Clock, GraduationCap, Heart, Languages,
  MapPin, MessageCircle, ShieldCheck, Star, Video,
} from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { categoryByKey, getProvider, listedProviders } from '../data/providers.js'
import { formatDate, img, money } from '../utils/format.js'
import ProviderCard from '../components/provider/ProviderCard.jsx'
import { EmptyState, Rating, Stars } from '../components/ui/index.jsx'

const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// Keyed by id so state (selected service, offer) resets when moving between profiles.
export default function ProviderProfilePage() {
  const { id } = useParams()
  return <ProviderProfile key={id} />
}

function ProviderProfile() {
  const { id } = useParams()
  const p = getProvider(id)
  const navigate = useNavigate()
  const { saved, toggleSaved, startConversation, sendProposal } = useApp()
  const [service, setService] = useState(p?.services[0].name)
  const chosen = p?.services.find((s) => s.name === service)
  const [price, setPrice] = useState(chosen?.price ?? 0)
  const [note, setNote] = useState('')

  if (!p) {
    return (
      <div className="container section">
        <EmptyState title="Profile not found" text="This professional may no longer be available." action={<Link to="/explore" className="btn btn--dark">Explore professionals</Link>} />
      </div>
    )
  }

  const cfg = categoryByKey[p.category]
  const isSaved = saved.includes(p.id)
  const similar = listedProviders().filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4)

  const pickService = (s) => {
    setService(s.name)
    setPrice(s.price)
  }

  const sendOffer = (e) => {
    e.preventDefault()
    const convoId = startConversation(p.id)
    sendProposal(convoId, Number(price), note || `I'd like to book "${service}". My offer is $${price}.`, service)
    navigate(`/dashboard/messages/${convoId}`)
  }

  const message = () => navigate(`/dashboard/messages/${startConversation(p.id)}`)

  return (
    <div className="profile">
      <div className="container">
        <button className="back" onClick={() => navigate(-1)}><ArrowLeft size={18} /> Back</button>
      </div>

      <section className="container profile__grid">
        <div className="profile__main">
          {/* Header */}
          <div className="profile__head">
            <div className="profile__photo arch arch--orange">
              <img src={img(p.image, 900, 1000)} alt={p.name} />
            </div>
            <div className="profile__info">
              <span className="chip chip--soft">{cfg.singular} · {p.specialty}</span>
              <h1>{p.name} <BadgeCheck size={28} className="verified" /></h1>
              <p className="profile__title">{p.title}</p>
              <p className="muted profile__loc">
                {p.online ? <Video size={17} /> : <MapPin size={17} />}
                {p.online ? `${p.area} · consults online` : `${p.area} · ${p.distanceKm} km away`}
              </p>
              <div className="profile__stats">
                <div><strong><Star size={18} className="stars__on" /> {p.reviewsCount ? p.rating : 'New'}</strong><span>{p.reviewsCount} reviews</span></div>
                <div><strong>{p.jobs.toLocaleString()}</strong><span>jobs done</span></div>
                <div><strong>{p.experience} yrs</strong><span>experience</span></div>
                <div><strong>{p.responseTime}</strong><span>response</span></div>
              </div>
              <div className="profile__tags">
                {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                {p.elderlyCare && <span className="chip chip--orange">Elderly care</span>}
              </div>
              <div className="profile__quick">
                <button className="btn btn--outline" onClick={message}><MessageCircle size={18} /> Message</button>
                <button className={`btn btn--outline ${isSaved ? 'is-saved' : ''}`} onClick={() => toggleSaved(p.id)}>
                  <Heart size={18} /> {isSaved ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="panel">
            <h2>About</h2>
            <p className="profile__bio">{p.bio}</p>
            <div className="facts">
              <div><Languages size={18} /><span>{p.languages.join(', ')}</span></div>
              <div><Clock size={18} /><span>{p.hours}</span></div>
              <div><Briefcase size={18} /><span>{cfg.mode}</span></div>
              <div><Banknote size={18} /><span>{cfg.payment}</span></div>
            </div>
          </div>

          {/* Services */}
          <div className="panel">
            <h2>Services & fees</h2>
            <p className="muted">Prices are a starting point — you can propose your own in the offer box.</p>
            <div className="services">
              {p.services.map((s) => (
                <button key={s.name} className={`service ${service === s.name ? 'is-active' : ''}`} onClick={() => pickService(s)}>
                  <div>
                    <strong>{s.name}</strong>
                    <span className="muted">{s.duration}</span>
                  </div>
                  <em>{money(s.price)}</em>
                </button>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="panel">
            <h2>{p.category === 'worker' ? 'Checks & training' : 'Education & qualifications'}</h2>
            <ul className="edu">
              {p.education.map((e) => (
                <li key={e.degree}>
                  <span className="edu__icon">{p.category === 'worker' ? <ShieldCheck size={20} /> : <GraduationCap size={20} />}</span>
                  <div>
                    <strong>{e.degree}</strong>
                    <span className="muted">{e.school} · {e.year}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Availability */}
          <div className="panel">
            <h2>Availability</h2>
            <div className="week">
              {week.map((d) => (
                <span key={d} className={p.days.includes(d) ? 'is-on' : ''}>{d}</span>
              ))}
            </div>
            <p className="muted"><CalendarDays size={16} /> {p.hours}</p>
          </div>

          {/* Reviews */}
          <div className="panel">
            <div className="reviews__head">
              <h2>Reviews</h2>
              <Rating value={p.rating} count={p.reviewsCount} />
            </div>
            {p.reviewsCount === 0 && <p className="muted">No reviews yet — be the first to hire {p.name.split(' ')[0]}.</p>}
            <div className="bars" hidden={p.reviewsCount === 0}>
              {[[5, 82], [4, 14], [3, 3], [2, 1], [1, 0]].map(([n, pct]) => (
                <div key={n} className="bars__row">
                  <span>{n} ★</span>
                  <div className="bars__track"><i style={{ width: `${pct}%` }} /></div>
                  <span className="muted">{pct}%</span>
                </div>
              ))}
            </div>
            <ul className="reviews">
              {p.reviews.map((r) => (
                <li key={r.id}>
                  <img src={img(r.image, 96, 96)} alt="" />
                  <div>
                    <div className="reviews__meta"><strong>{r.name}</strong><span className="muted">{formatDate(r.date)}</span></div>
                    <Stars value={r.rating} size={14} />
                    <p>{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Booking card */}
        <aside className="book">
          <form className="book__card" onSubmit={sendOffer} id="book">
            <div className="book__price">
              <span className="muted">Starting at</span>
              <strong>{money(p.price)}<small>/{cfg.priceUnit}</small></strong>
            </div>
            <label className="field">
              <span>Service</span>
              <select className="select" value={service} onChange={(e) => pickService(p.services.find((s) => s.name === e.target.value))}>
                {p.services.map((s) => <option key={s.name} value={s.name}>{s.name} — {money(s.price)}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Your offer</span>
              <div className="offer-input">
                <button type="button" onClick={() => setPrice((v) => Math.max(1, Number(v) - 5))} aria-label="Lower">−</button>
                <div><b>$</b><input type="number" min="1" value={price} onChange={(e) => setPrice(e.target.value)} aria-label="Offer amount" /></div>
                <button type="button" onClick={() => setPrice((v) => Number(v) + 5)} aria-label="Raise">+</button>
              </div>
              <small className="muted">Listed price {money(chosen.price)} · {p.name.split(' ').slice(-1)} can accept or counter.</small>
            </label>
            <label className="field">
              <span>Message (optional)</span>
              <textarea rows="3" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. My mother is 75 and needs a BP check tomorrow morning." />
            </label>
            <button className="btn btn--orange btn--block btn--lg">Send offer & chat</button>
            <button type="button" className="btn btn--outline btn--block" onClick={message}><MessageCircle size={18} /> Just message</button>
            <ul className="book__notes muted">
              <li><ShieldCheck size={16} /> Verified identity & credentials</li>
              <li><Banknote size={16} /> {cfg.payment} — nothing to pay now</li>
            </ul>
          </form>
        </aside>
      </section>

      {similar.length > 0 && (
        <section className="container section">
          <h2 className="h-sm">Similar {cfg.label.toLowerCase()}</h2>
          <div className="grid-cards">{similar.map((x) => <ProviderCard key={x.id} provider={x} />)}</div>
        </section>
      )}

      <div className="book-bar">
        <div><strong>{money(p.price)}</strong><span className="muted">/{cfg.priceUnit}</span></div>
        <button className="icon-btn" onClick={message} aria-label="Message"><MessageCircle size={20} /></button>
        <a href="#book" className="btn btn--orange">Make an offer</a>
      </div>
    </div>
  )
}
