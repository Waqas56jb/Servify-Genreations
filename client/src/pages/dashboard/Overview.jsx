import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarClock, ClipboardList, Heart, MessageCircle, Sparkles, Wallet } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { getProvider, listedProviders } from '../../data/providers.js'
import { formatDateTime, greeting, img, money, timeAgo } from '../../utils/format.js'
import { openAssistant } from '../../utils/assistant.js'
import OrderRow from '../../components/orders/OrderRow.jsx'
import ProviderCard from '../../components/provider/ProviderCard.jsx'
import { Avatar, EmptyState, PillButton } from '../../components/ui/index.jsx'

export default function Overview() {
  const { user, orders, conversations, saved } = useApp()
  const active = orders.filter((o) => o.status === 'confirmed')
  const next = orders
    .filter((o) => o.status === 'confirmed')
    .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))[0]
  const paid = orders.filter((o) => o.status === 'completed' || o.status === 'reviewed')
  const spent = paid.reduce((s, o) => s + o.amount, 0)
  const needsReview = orders.filter((o) => o.status === 'completed')
  const recentChats = [...conversations].sort((a, b) => new Date(b.messages.at(-1).ts) - new Date(a.messages.at(-1).ts)).slice(0, 3)
  const recommended = listedProviders().filter((p) => p.elderlyCare && !saved.includes(p.id)).slice(0, 3)
  const nextPro = next && getProvider(next.providerId)

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <span className="eyebrow">{greeting()}</span>
          <h1>{user.name.split(' ')[0]}, <span className="accent">how can we help today?</span></h1>
        </div>
        <PillButton to="/explore" variant="orange">Hire someone</PillButton>
      </div>

      <div className="tiles">
        <Link to="/dashboard/orders" className="tile"><ClipboardList size={22} /><strong>{active.length}</strong><span>Active orders</span></Link>
        <Link to="/dashboard/payments" className="tile"><Wallet size={22} /><strong>{money(spent)}</strong><span>Total spent</span></Link>
        <Link to="/dashboard/messages" className="tile"><MessageCircle size={22} /><strong>{conversations.length}</strong><span>Conversations</span></Link>
        <Link to="/dashboard/saved" className="tile"><Heart size={22} /><strong>{saved.length}</strong><span>Saved pros</span></Link>
      </div>

      <div className="ov-grid">
        <div className="ov-col">
          {next ? (
            <div className="next-card">
              <div className="next-card__text">
                <span className="tag tag--glass"><CalendarClock size={15} /> Next booking</span>
                <h2>{next.service}</h2>
                <p>{formatDateTime(next.scheduledAt)}</p>
                <div className="next-card__pro">
                  <Avatar id={nextPro.image} name={nextPro.name} size={44} />
                  <div><strong>{nextPro.name}</strong><span>{money(next.amount)} · {next.paymentMethod}</span></div>
                </div>
                <div className="next-card__btns">
                  <Link to={`/dashboard/orders/${next.id}`} className="btn btn--light btn--sm">View order</Link>
                  {next.convoId && <Link to={`/dashboard/messages/${next.convoId}`} className="btn btn--outline-light btn--sm">Message</Link>}
                </div>
              </div>
              <img src={img(nextPro.image, 500, 600)} alt="" className="next-card__img" />
            </div>
          ) : (
            <div className="panel">
              <EmptyState icon={CalendarClock} title="No upcoming bookings" text="Find a professional and send an offer to get started." action={<Link to="/explore" className="btn btn--dark">Explore</Link>} />
            </div>
          )}

          {needsReview.length > 0 && (
            <div className="panel panel--soft">
              <h3>Waiting for your review</h3>
              {needsReview.map((o) => <OrderRow key={o.id} order={o} />)}
            </div>
          )}

          <div className="panel">
            <div className="panel__head">
              <h3>Active orders</h3>
              <Link to="/dashboard/orders" className="link">All orders</Link>
            </div>
            {active.length ? active.map((o) => <OrderRow key={o.id} order={o} />) : <p className="muted">No active orders.</p>}
          </div>
        </div>

        <div className="ov-col">
          <div className="panel">
            <div className="panel__head">
              <h3>Recent messages</h3>
              <Link to="/dashboard/messages" className="link">Open chats</Link>
            </div>
            <ul className="mini-chats">
              {recentChats.map((c) => {
                const p = getProvider(c.providerId)
                const last = c.messages.at(-1)
                return (
                  <li key={c.id}>
                    <Link to={`/dashboard/messages/${c.id}`}>
                      <Avatar id={p.image} name={p.name} size={44} />
                      <div>
                        <strong>{p.name}</strong>
                        <span className="muted">{last.type === 'offer' ? `Offer: ${money(last.amount)}` : last.type === 'proposal' ? `You offered ${money(last.amount)}` : last.text}</span>
                      </div>
                      <small className="muted">{timeAgo(last.ts)}</small>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          <button className="ai-card" onClick={() => openAssistant()}>
            <span className="ai-card__icon"><Sparkles size={22} /></span>
            <div>
              <strong>Ask Servi, your AI assistant</strong>
              <span>“Find the best-rated doctor near me”</span>
            </div>
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>

      <div className="panel__head panel__head--out">
        <h3>Recommended for elders</h3>
        <Link to="/explore" className="link">See more</Link>
      </div>
      <div className="grid-cards grid-cards--3">
        {recommended.map((p) => <ProviderCard key={p.id} provider={p} />)}
      </div>
    </div>
  )
}
