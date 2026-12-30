import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { getProvider } from '../../data/providers.js'
import { formatDateTime, money } from '../../utils/format.js'
import { Avatar, StatusBadge } from '../ui/index.jsx'

export default function OrderRow({ order }) {
  const p = getProvider(order.providerId)
  return (
    <Link to={`/dashboard/orders/${order.id}`} className="order-row">
      <Avatar id={p.image} name={p.name} size={52} />
      <div className="order-row__main">
        <strong>{order.service}</strong>
        <span className="muted">{p.name} · {formatDateTime(order.scheduledAt)}</span>
      </div>
      <div className="order-row__side">
        <strong>{money(order.amount)}</strong>
        <StatusBadge status={order.status} />
      </div>
      <ChevronRight size={20} className="muted order-row__chev" />
    </Link>
  )
}
