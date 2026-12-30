import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, ClipboardList } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { formatDateTime, money } from '../../utils/format.js'
import { clientOf } from '../profile.js'
import { Avatar, EmptyState, StatusBadge } from '../../components/ui/index.jsx'

const tabs = [
  { key: 'upcoming', label: 'Upcoming', match: (o) => o.status === 'confirmed' },
  { key: 'done', label: 'Completed', match: (o) => o.status === 'completed' || o.status === 'reviewed' },
  { key: 'cancelled', label: 'Cancelled', match: (o) => o.status === 'cancelled' },
  { key: 'all', label: 'All', match: () => true },
]

export default function ProOrders() {
  const { proOrders, user } = useApp()
  const [tab, setTab] = useState('upcoming')
  const list = proOrders.filter(tabs.find((t) => t.key === tab).match).sort((a, b) => new Date(b.scheduledAt) - new Date(a.scheduledAt))

  return (
    <div className="page">
      <div className="page__head">
        <div><span className="eyebrow">Orders</span><h1>Your jobs</h1></div>
      </div>
      <div className="segmented">
        {tabs.map((t) => (
          <button key={t.key} className={tab === t.key ? 'is-active' : ''} onClick={() => setTab(t.key)}>
            {t.label} <em>{proOrders.filter(t.match).length}</em>
          </button>
        ))}
      </div>
      <div className="panel">
        {list.length ? list.map((o) => {
          const who = clientOf(o, user)
          return (
            <Link key={o.id} to={`/pro/orders/${o.id}`} className="order-row">
              <Avatar id={who.image} name={who.name} size={52} />
              <div className="order-row__main">
                <strong>{o.service}</strong>
                <span className="muted">{who.name} · {formatDateTime(o.scheduledAt)}</span>
              </div>
              <div className="order-row__side">
                <strong>{money(o.amount)}</strong>
                {o.status === 'reviewed' && !o.providerReview ? <span className="status status--completed">Review client</span> : <StatusBadge status={o.status} />}
              </div>
              <ChevronRight size={20} className="muted order-row__chev" />
            </Link>
          )
        }) : (
          <EmptyState icon={ClipboardList} title="No orders here" text="When a client accepts your offer, the order appears here." />
        )}
      </div>
    </div>
  )
}
