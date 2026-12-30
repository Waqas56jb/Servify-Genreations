import { Link } from 'react-router-dom'
import { Banknote, CreditCard, Landmark, Receipt } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { formatDate, money } from '../../utils/format.js'
import { clientOf } from '../profile.js'
import { Avatar, EmptyState } from '../../components/ui/index.jsx'

export default function ProEarnings() {
  const { pro, user, proOrders } = useApp()
  const paid = proOrders.filter((o) => ['completed', 'reviewed'].includes(o.status)).sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
  const upcoming = proOrders.filter((o) => o.status === 'confirmed')
  const total = paid.reduce((s, o) => s + o.amount, 0)
  const month = paid.filter((o) => new Date(o.completedAt) > new Date(Date.now() - 30 * 86400000)).reduce((s, o) => s + o.amount, 0)
  const pending = upcoming.reduce((s, o) => s + o.amount, 0)

  return (
    <div className="page">
      <div className="page__head">
        <div><span className="eyebrow">Earnings</span><h1>Your income, <span className="accent">at a glance.</span></h1></div>
      </div>

      <div className="pay-cards">
        <div className="pay-card pay-card--dark"><span>Total earned</span><strong>{money(total)}</strong><small>{paid.length} completed jobs</small></div>
        <div className="pay-card pay-card--orange"><span>Last 30 days</span><strong>{money(month)}</strong><small>0% commission during launch</small></div>
        <div className="pay-card"><span>Upcoming</span><strong>{money(pending)}</strong><small>{upcoming.length} booked job{upcoming.length === 1 ? '' : 's'}</small></div>
      </div>

      <div className="panel">
        <h3>How you get paid</h3>
        <div className="methods">
          <div className={`method ${pro.role !== 'nutritionist' ? 'is-on' : ''}`}><Banknote size={22} /><div><strong>Cash from client</strong><span className="muted">Collected after home visits</span></div><em>{pro.role !== 'nutritionist' ? 'Active' : 'Not used'}</em></div>
          <div className="method is-on"><Landmark size={22} /><div><strong>{pro.payout.bank || 'Meezan Bank'}</strong><span className="muted">{pro.payout.title} · ****{pro.payout.account.replace(/\s/g, '').slice(-4)}</span></div><em>Active</em></div>
          <div className="method"><CreditCard size={22} /><div><strong>Card payments · Stripe</strong><span className="muted">Held safely, paid out weekly</span></div><em>Coming soon</em></div>
        </div>
        <Link to="/pro/settings" className="link">Update payout details</Link>
      </div>

      <div className="panel">
        <h3>History</h3>
        {paid.length ? (
          <div className="tx">
            <div className="tx__row tx__row--head"><span>Client</span><span>Date</span><span>Method</span><span>Amount</span></div>
            {paid.map((o) => {
              const who = clientOf(o, user)
              return (
                <Link to={`/pro/orders/${o.id}`} key={o.id} className="tx__row">
                  <span className="tx__who"><Avatar id={who.image} name={who.name} size={40} /><span><strong>{who.name}</strong><small className="muted">{o.service}</small></span></span>
                  <span className="muted">{formatDate(o.completedAt)}</span>
                  <span><span className="chip chip--soft">{o.paymentMethod}</span></span>
                  <strong>{money(o.amount)}</strong>
                </Link>
              )
            })}
          </div>
        ) : <EmptyState icon={Receipt} title="No earnings yet" text="Completed jobs will appear here." />}
      </div>
    </div>
  )
}
