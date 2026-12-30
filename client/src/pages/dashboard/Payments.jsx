import { Link } from 'react-router-dom'
import { Banknote, CreditCard, Landmark, Receipt } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { getProvider } from '../../data/providers.js'
import { formatDate, money } from '../../utils/format.js'
import { Avatar, EmptyState } from '../../components/ui/index.jsx'

export default function Payments() {
  const { orders } = useApp()
  const paid = orders
    .filter((o) => o.status === 'completed' || o.status === 'reviewed')
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
  const due = orders.filter((o) => o.status === 'confirmed')
  const total = paid.reduce((s, o) => s + o.amount, 0)
  const month = paid.filter((o) => new Date(o.completedAt) > new Date(Date.now() - 30 * 86400000)).reduce((s, o) => s + o.amount, 0)
  const dueTotal = due.reduce((s, o) => s + o.amount, 0)

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <span className="eyebrow">Payments</span>
          <h1>Money, <span className="accent">kept simple.</span></h1>
        </div>
      </div>

      <div className="pay-cards">
        <div className="pay-card pay-card--dark"><span>Total spent</span><strong>{money(total)}</strong><small>{paid.length} payments</small></div>
        <div className="pay-card pay-card--orange"><span>Last 30 days</span><strong>{money(month)}</strong><small>Across all services</small></div>
        <div className="pay-card"><span>Due after work</span><strong>{money(dueTotal)}</strong><small>{due.length} active order{due.length === 1 ? '' : 's'}</small></div>
      </div>

      <div className="panel">
        <h3>Payment methods</h3>
        <div className="methods">
          <div className="method is-on"><Banknote size={22} /><div><strong>Cash after visit</strong><span className="muted">Doctors & home help</span></div><em>Active</em></div>
          <div className="method is-on"><Landmark size={22} /><div><strong>Bank transfer</strong><span className="muted">Online nutrition consults</span></div><em>Active</em></div>
          <div className="method"><CreditCard size={22} /><div><strong>Card · Stripe</strong><span className="muted">Held safely until you approve</span></div><em>Coming soon</em></div>
        </div>
      </div>

      <div className="panel">
        <h3>History</h3>
        {paid.length ? (
          <div className="tx">
            <div className="tx__row tx__row--head"><span>Professional</span><span>Date</span><span>Method</span><span>Amount</span></div>
            {paid.map((o) => {
              const p = getProvider(o.providerId)
              return (
                <Link to={`/dashboard/orders/${o.id}`} key={o.id} className="tx__row">
                  <span className="tx__who"><Avatar id={p.image} name={p.name} size={40} /><span><strong>{p.name}</strong><small className="muted">{o.service}</small></span></span>
                  <span className="muted">{formatDate(o.completedAt)}</span>
                  <span><span className="chip chip--soft">{o.paymentMethod}</span></span>
                  <strong>{money(o.amount)}</strong>
                </Link>
              )
            })}
          </div>
        ) : (
          <EmptyState icon={Receipt} title="No payments yet" text="Completed orders will appear here." />
        )}
      </div>
    </div>
  )
}
