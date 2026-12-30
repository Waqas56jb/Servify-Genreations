import { Star } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { formatDate } from '../../utils/format.js'
import { clientOf, toPublic } from '../profile.js'
import { Avatar, EmptyState, Stars } from '../../components/ui/index.jsx'

export default function ProReviews() {
  const { pro, user, proOrders, allOrders } = useApp()
  const pub = toPublic(pro, allOrders)
  const reviewed = proOrders.filter((o) => o.clientReview).sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
  const counts = [5, 4, 3, 2, 1].map((n) => [n, reviewed.filter((o) => o.clientReview.rating === n).length])

  return (
    <div className="page">
      <div className="page__head">
        <div><span className="eyebrow">Reviews</span><h1>What clients say</h1></div>
      </div>

      <div className="rev-summary panel">
        <div className="rev-summary__score">
          <strong>{pub.reviewsCount ? pub.rating.toFixed(1) : '—'}</strong>
          <Stars value={pub.rating} size={18} />
          <span className="muted">{pub.reviewsCount} review{pub.reviewsCount === 1 ? '' : 's'}</span>
        </div>
        <div className="bars">
          {counts.map(([n, c]) => (
            <div key={n} className="bars__row">
              <span>{n} ★</span>
              <div className="bars__track"><i style={{ width: `${reviewed.length ? (c / reviewed.length) * 100 : 0}%` }} /></div>
              <span className="muted">{c}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        {reviewed.length ? (
          <ul className="reviews">
            {reviewed.map((o) => {
              const who = clientOf(o, user)
              return (
                <li key={o.id}>
                  <Avatar id={who.image} name={who.name} size={46} />
                  <div>
                    <div className="reviews__meta"><strong>{who.name}</strong><span className="muted">{formatDate(o.completedAt)} · {o.service}</span></div>
                    <Stars value={o.clientReview.rating} size={14} />
                    <p>{o.clientReview.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        ) : <EmptyState icon={Star} title="No reviews yet" text="After each completed job, clients can rate you here." />}
      </div>
    </div>
  )
}
