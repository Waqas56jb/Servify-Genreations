import { Link } from 'react-router-dom'
import { ArrowUpRight, BadgeCheck, CalendarClock, Clock, Eye, Inbox, ShieldCheck, Star, Wallet } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { categoryByKey } from '../../data/providers.js'
import { formatDateTime, greeting, money, timeAgo } from '../../utils/format.js'
import { clientOf, toPublic } from '../profile.js'
import ProfilePreview from '../components/ProfilePreview.jsx'
import { Avatar, EmptyState, StatusBadge } from '../../components/ui/index.jsx'

export default function ProOverview() {
  const { pro, user, proConversations, proOrders, allOrders, approvePro } = useApp()
  const cfg = categoryByKey[pro.role]
  const pub = toPublic(pro, allOrders)
  const earned = proOrders.filter((o) => ['completed', 'reviewed'].includes(o.status)).reduce((s, o) => s + o.amount, 0)
  const upcoming = proOrders.filter((o) => o.status === 'confirmed').sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))
  const requests = proConversations
    .filter((c) => c.messages.at(-1)?.from === 'client')
    .sort((a, b) => new Date(b.messages.at(-1).ts) - new Date(a.messages.at(-1).ts))
  const toReview = proOrders.filter((o) => ['completed', 'reviewed'].includes(o.status) && !o.providerReview && o.client)

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <span className="eyebrow">{greeting()}</span>
          <h1>{pro.profile.name.split(' ')[0]}, <span className="accent">here’s your practice today.</span></h1>
        </div>
        {pro.status === 'approved' && (
          <Link to={`/provider/${pro.id}`} className="btn btn--outline"><Eye size={18} /> View public profile</Link>
        )}
      </div>

      {pro.status === 'pending' && (
        <div className="status-banner status-banner--pending">
          <span className="status-banner__icon"><Clock size={24} /></span>
          <div>
            <strong>Your profile is under review</strong>
            <p>Our team is verifying your documents — usually within 24 hours. You’ll be notified once you’re live.</p>
          </div>
          <button className="btn btn--dark btn--sm" onClick={approvePro} title="The admin panel will do this later">
            <ShieldCheck size={16} /> Demo: approve now
          </button>
        </div>
      )}
      {pro.status === 'approved' && (
        <div className="status-banner status-banner--live">
          <span className="status-banner__icon"><BadgeCheck size={24} /></span>
          <div>
            <strong>You’re live on Servify{pro.paused ? ' — profile paused' : ''}</strong>
            <p>{pro.paused ? 'Your profile is hidden from search. Turn it back on in Settings.' : `Families can find you under ${cfg.label} and hire you directly.`}</p>
          </div>
          <Link to={`/provider/${pro.id}`} className="btn btn--light btn--sm">See profile <ArrowUpRight size={16} /></Link>
        </div>
      )}

      <div className="tiles">
        <div className="tile"><Wallet size={22} /><strong>{money(earned)}</strong><span>Total earned</span></div>
        <div className="tile"><CalendarClock size={22} /><strong>{upcoming.length}</strong><span>Upcoming jobs</span></div>
        <div className="tile"><Star size={22} /><strong>{pub.reviewsCount ? pub.rating.toFixed(1) : '—'}</strong><span>{pub.reviewsCount} reviews</span></div>
        <div className="tile"><Inbox size={22} /><strong>{requests.length}</strong><span>Need your reply</span></div>
      </div>

      <div className="ov-grid">
        <div className="ov-col">
          <div className="panel">
            <div className="panel__head">
              <h3>New requests</h3>
              <Link to="/pro/requests" className="link">Open inbox</Link>
            </div>
            {requests.length ? (
              <ul className="mini-chats">
                {requests.map((c) => {
                  const last = c.messages.at(-1)
                  const who = clientOf(c, user)
                  return (
                    <li key={c.id}>
                      <Link to={`/pro/requests/${c.id}`}>
                        <Avatar id={who.image} name={who.name} size={44} />
                        <div>
                          <strong>{who.name}</strong>
                          <span className={last.type === 'proposal' ? 'accent' : 'muted'}>{last.type === 'proposal' ? `Offered ${money(last.amount)} — reply with your offer` : last.text}</span>
                        </div>
                        <small className="muted">{timeAgo(last.ts)}</small>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <EmptyState icon={Inbox} title={pro.status === 'approved' ? 'All caught up' : 'Requests appear after approval'} text={pro.status === 'approved' ? 'New client messages will show up here.' : 'Once your profile is live, families can message you.'} />
            )}
          </div>

          <div className="panel">
            <div className="panel__head">
              <h3>Upcoming jobs</h3>
              <Link to="/pro/orders" className="link">All orders</Link>
            </div>
            {upcoming.length ? upcoming.map((o) => (
              <Link key={o.id} to={`/pro/orders/${o.id}`} className="order-row">
                <Avatar id={clientOf(o, user).image} name={clientOf(o, user).name} size={52} />
                <div className="order-row__main">
                  <strong>{o.service}</strong>
                  <span className="muted">{clientOf(o, user).name} · {formatDateTime(o.scheduledAt)}</span>
                </div>
                <div className="order-row__side"><strong>{money(o.amount)}</strong><StatusBadge status={o.status} /></div>
              </Link>
            )) : <p className="muted">No upcoming jobs yet.</p>}
          </div>
        </div>

        <div className="ov-col">
          <ProfilePreview profile={pub} title="How clients see you" />
          {toReview.length > 0 && (
            <div className="panel panel--soft">
              <h3>Review your clients</h3>
              <p className="muted">Reviews help other providers and keep the community safe.</p>
              {toReview.map((o) => (
                <Link key={o.id} to={`/pro/orders/${o.id}`} className="btn btn--outline btn--block">Review {o.client.name}</Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
