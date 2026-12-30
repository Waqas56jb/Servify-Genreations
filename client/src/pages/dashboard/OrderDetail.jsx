import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Banknote, CalendarClock, Check, CreditCard, Lock, MapPin, MessageCircle, Star, Video } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { categoryByKey, getProvider } from '../../data/providers.js'
import { formatDateTime, money } from '../../utils/format.js'
import ReviewForm from '../../components/orders/ReviewForm.jsx'
import { Avatar, EmptyState, StatusBadge, Stars } from '../../components/ui/index.jsx'

export default function OrderDetail() {
  const { orderId } = useParams()
  const { orders, user, completeOrder, submitReview, cancelOrder } = useApp()
  const o = orders.find((x) => x.id === orderId)

  if (!o) {
    return <div className="page"><EmptyState title="Order not found" action={<Link to="/dashboard/orders" className="btn btn--dark">Back to orders</Link>} /></div>
  }

  const p = getProvider(o.providerId)
  const cfg = categoryByKey[p.category]
  const done = ['completed', 'reviewed'].includes(o.status)
  const work = p.category === 'nutritionist' ? 'Online consultation' : p.category === 'doctor' ? 'Home visit' : 'Work at your home'

  const steps = [
    { title: 'Offer accepted · order locked', text: `Agreed at ${money(o.amount)}`, done: true, icon: Lock },
    { title: work, text: formatDateTime(o.scheduledAt), done, icon: p.online ? Video : MapPin },
    { title: `Payment · ${o.paymentMethod}`, text: done ? `${money(o.amount)} paid to ${p.name.split(' ')[0]}` : `Pay ${money(o.amount)} after the work`, done, icon: Banknote },
    { title: 'Reviews', text: o.status === 'reviewed' ? 'Both reviews posted' : 'Rate each other', done: o.status === 'reviewed', icon: Star },
  ]

  return (
    <div className="page">
      <Link to="/dashboard/orders" className="back"><ArrowLeft size={18} /> All orders</Link>

      <div className="order-hero">
        <div className="order-hero__left">
          <Avatar id={p.image} name={p.name} size={64} />
          <div>
            <span className="muted">Order {o.id}</span>
            <h1>{o.service}</h1>
            <Link to={`/provider/${p.id}`} className="link">{p.name} · {p.specialty}</Link>
          </div>
        </div>
        <div className="order-hero__right">
          <strong>{money(o.amount)}</strong>
          <StatusBadge status={o.status} />
        </div>
      </div>

      <div className="od-grid">
        <div className="panel">
          <h3>Progress</h3>
          {o.status === 'cancelled' ? (
            <p className="muted">This order was cancelled. No payment is due.</p>
          ) : (
            <ol className="timeline">
              {steps.map(({ title, text, done: d, icon: Icon }) => (
                <li key={title} className={d ? 'is-done' : ''}>
                  <span className="timeline__dot">{d ? <Check size={16} /> : <Icon size={16} />}</span>
                  <div><strong>{title}</strong><span className="muted">{text}</span></div>
                </li>
              ))}
            </ol>
          )}

          {o.status === 'confirmed' && (
            <div className="od-actions">
              <p className="muted">
                {p.name.split(' ')[0]} marks the job as done after {o.paymentMethod === 'Cash' ? 'collecting cash' : 'the consultation and your transfer'}. Then you can leave a review.
              </p>
              <div className="od-actions__btns">
                {o.convoId && <Link to={`/dashboard/messages/${o.convoId}`} className="btn btn--dark"><MessageCircle size={18} /> Message</Link>}
                <button className="btn btn--outline" onClick={() => cancelOrder(o.id)}>Cancel order</button>
              </div>
              <button className="link demo-link" onClick={() => completeOrder(o.id)}>Demo: simulate provider marking the job done</button>
            </div>
          )}

          {o.status === 'completed' && <ReviewForm name={p.name} onSubmit={(r, t) => submitReview(o.id, r, t)} />}

          {o.status === 'reviewed' && (
            <div className="both-reviews">
              <div className="rev">
                <span className="muted">Your review</span>
                <Stars value={o.clientReview.rating} />
                <p>“{o.clientReview.text}”</p>
                <small className="muted">— {user.name}</small>
              </div>
              <div className="rev">
                <span className="muted">{p.name.split(' ')[0]}’s review of you</span>
                {o.providerReview ? (
                  <>
                    <Stars value={o.providerReview.rating} />
                    <p>“{o.providerReview.text}”</p>
                    <small className="muted">— {p.name}</small>
                  </>
                ) : (
                  <p className="muted">Waiting for {p.name.split(' ')[0]} to review you.</p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="panel od-summary">
          <h3>Summary</h3>
          <dl>
            <div><dt><CalendarClock size={16} /> Scheduled</dt><dd>{formatDateTime(o.scheduledAt)}</dd></div>
            <div><dt>{p.online ? <Video size={16} /> : <MapPin size={16} />} Where</dt><dd>{p.online ? 'Video call' : `${user.address}, ${user.city}`}</dd></div>
            <div><dt><Banknote size={16} /> Payment</dt><dd>{o.paymentMethod}</dd></div>
            <div><dt>Service fee</dt><dd>{money(o.amount)}</dd></div>
            <div><dt>Platform fee</dt><dd>$0</dd></div>
            <div className="od-total"><dt>Total</dt><dd>{money(o.amount)}</dd></div>
          </dl>
          <div className="notice notice--soft">
            <CreditCard size={18} />
            <p>Secure card payments with Stripe are coming soon — the money will be held safely until you approve the work.</p>
          </div>
          <p className="muted small">{cfg.payment}.</p>
        </div>
      </div>
    </div>
  )
}
