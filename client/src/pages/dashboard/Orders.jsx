import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import OrderRow from '../../components/orders/OrderRow.jsx'
import { EmptyState } from '../../components/ui/index.jsx'

const tabs = [
  { key: 'active', label: 'Active', match: (o) => o.status === 'confirmed' || o.status === 'completed' },
  { key: 'done', label: 'Completed', match: (o) => o.status === 'reviewed' },
  { key: 'cancelled', label: 'Cancelled', match: (o) => o.status === 'cancelled' },
  { key: 'all', label: 'All', match: () => true },
]

export default function Orders() {
  const { orders } = useApp()
  const [tab, setTab] = useState('active')
  const list = orders
    .filter(tabs.find((t) => t.key === tab).match)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <span className="eyebrow">Orders</span>
          <h1>Your bookings</h1>
        </div>
      </div>

      <div className="segmented" role="tablist">
        {tabs.map((t) => (
          <button key={t.key} className={tab === t.key ? 'is-active' : ''} onClick={() => setTab(t.key)}>
            {t.label} <em>{orders.filter(t.match).length}</em>
          </button>
        ))}
      </div>

      <div className="panel">
        {list.length ? (
          list.map((o) => <OrderRow key={o.id} order={o} />)
        ) : (
          <EmptyState icon={ClipboardList} title="Nothing here yet" text="When you accept an offer, your order appears here." action={<Link to="/explore" className="btn btn--dark">Hire someone</Link>} />
        )}
      </div>
    </div>
  )
}
