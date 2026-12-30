import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Banknote, CalendarClock, Check, Lock, MapPin, MessageCircle, Star, Video } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { formatDateTime, money } from '../../utils/format.js'
import { clientOf } from '../profile.js'
import ReviewForm from '../../components/orders/ReviewForm.jsx'
import { Avatar, EmptyState, StatusBadge, Stars } from '../../components/ui/index.jsx'

export default function ProOrderDetail() {
  const { orderId } = useParams()
  const { pro, user, proOrders, completeOrder, proReviewClient } = useApp()
  const o = proOrders.find((x) => x.id === orderId)

  if (!o) return <div className="page"><EmptyState title="Order not found" action={<Link to="/pro/orders" className="btn btn--dark">Back to orders</Link>} /></div>

  const who = clientOf(o, user)
  const online = pro.role === 'nutritionist'
  const done = ['completed', 'reviewed'].includes(o.status)
  const cash = o.paymentMethod === 'Cash'

  const steps = [
    { title: 'Offer accepted · order locked', text: `Agreed at ${money(o.amount)}`, done: true, icon: Lock },
    { title: online ? 'Online consultation' : 'Visit the client', text: formatDateTime(o.scheduledAt), done, icon: online ? Video : MapPin },
    { title: cash ? 'Collect cash' : 'Receive bank transfer', text: done ? `${money(o.amount)} received` : `${money(o.amount)} after the ${online ? 'consultation' : 'job'}`, done, icon: Banknote },
    { title: 'Reviews', text: o.clientReview && o.providerReview ? 'Both reviews posted' : 'Client and you review each other', done: !!(o.clientReview && o.providerReview), icon: Star },
  ]

  return (
    <div className="page">
      <Link to="/pro/orders" className="back"><ArrowLeft size={18} /> All orders</Link>
      <div className="order-hero">
        <div className="order-hero__left">
          <Avatar id={who.image} name={who.name} size={64} />
          <div>
            <span className="muted">Order {o.id}</span>
            <h1>{o.service}</h1>
            <span className="muted">Client: <strong>{who.name}</strong></span>
          </div>
        </div>
        <div className="order-hero__right"><strong>{money(o.amount)}</strong><StatusBadge status={o.status} /></div>
      </div>

      <div className="od-grid">
        <div className="panel">
          <h3>Progress</h3>
          {o.status === 'cancelled' ? <p className="muted">This order was cancelled by the client.</p> : (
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
              <p className="muted">After the {online ? 'consultation' : 'job'}, confirm you {cash ? 'collected the cash' : 'received the transfer'}. The client is then asked to review you.</p>
              <div className="od-actions__btns">
                <button className="btn btn--orange" onClick={() => completeOrder(o.id)}>
                  <Check size={18} /> {cash ? `Job done · cash ${money(o.amount)} collected` : `Done · ${money(o.amount)} received`}
                </button>
                {o.convoId && <Link to={`/pro/requests/${o.convoId}`} className="btn btn--outline"><MessageCircle size={18} /> Message client</Link>}
              </div>
            </div>
          )}

          {done && (
            <div className="both-reviews">
              <div className="rev">
                <span className="muted">{who.name.split(' ')[0]}’s review of you</span>
                {o.clientReview ? (
                  <><Stars value={o.clientReview.rating} /><p>“{o.clientReview.text}”</p></>
                ) : <p className="muted">Waiting for the client’s review…</p>}
              </div>
              <div className="rev">
                <span className="muted">Your review of {who.name.split(' ')[0]}</span>
                {o.providerReview ? (
                  <><Stars value={o.providerReview.rating} /><p>“{o.providerReview.text}”</p></>
                ) : <p className="muted">Not reviewed yet.</p>}
              </div>
            </div>
          )}
          {done && !o.providerReview && <ReviewForm name={who.name} placeholder="Was the client respectful, clear and on time? This helps other providers." onSubmit={(r, t) => proReviewClient(o.id, r, t)} />}
        </div>

        <div className="panel od-summary">
          <h3>Summary</h3>
          <dl>
            <div><dt><CalendarClock size={16} /> Scheduled</dt><dd>{formatDateTime(o.scheduledAt)}</dd></div>
            <div><dt>{online ? <Video size={16} /> : <MapPin size={16} />} Where</dt><dd>{online ? 'Video call' : o.client ? `${pro.profile.city} · address in chat` : `${user.address}, ${user.city}`}</dd></div>
            <div><dt><Banknote size={16} /> Payment</dt><dd>{o.paymentMethod}</dd></div>
            <div><dt>Your fee</dt><dd>{money(o.amount)}</dd></div>
            <div><dt>Servify commission</dt><dd>$0 · launch offer</dd></div>
            <div className="od-total"><dt>You receive</dt><dd>{money(o.amount)}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  )
}
