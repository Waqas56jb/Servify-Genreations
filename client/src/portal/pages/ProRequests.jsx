import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Inbox, Search } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { money, timeAgo } from '../../utils/format.js'
import { clientOf } from '../profile.js'
import ProChatWindow from '../components/ProChatWindow.jsx'
import { Avatar, EmptyState } from '../../components/ui/index.jsx'

const preview = (m) => {
  if (m.type === 'proposal') return `Offered ${money(m.amount)} · reply with an offer`
  if (m.type === 'offer') return `Your offer ${money(m.amount)}${m.status === 'pending' ? ' · waiting' : ''}`
  return m.from === 'provider' ? `You: ${m.text}` : m.text
}

export default function ProRequests() {
  const { convoId } = useParams()
  const { proConversations, user, pro } = useApp()
  const [q, setQ] = useState('')
  const [tab, setTab] = useState('all')
  const sorted = [...proConversations]
    .sort((a, b) => new Date(b.messages.at(-1).ts) - new Date(a.messages.at(-1).ts))
    .filter((c) => clientOf(c, user).name.toLowerCase().includes(q.toLowerCase()))
    .filter((c) => tab === 'all' || c.messages.at(-1).from === 'client')
  const active = proConversations.find((c) => c.id === convoId)

  return (
    <div className={`inbox ${active ? 'inbox--open' : ''}`}>
      <aside className="inbox__list">
        <div className="inbox__head">
          <h1>Requests</h1>
          <div className="inbox__search">
            <Search size={18} className="muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search clients" aria-label="Search clients" />
          </div>
          <div className="segmented segmented--full">
            <button className={tab === 'all' ? 'is-active' : ''} onClick={() => setTab('all')}>All</button>
            <button className={tab === 'reply' ? 'is-active' : ''} onClick={() => setTab('reply')}>Needs reply</button>
          </div>
        </div>
        <ul>
          {sorted.map((c) => {
            const who = clientOf(c, user)
            const last = c.messages.at(-1)
            return (
              <li key={c.id}>
                <Link to={`/pro/requests/${c.id}`} className={`thread ${c.id === convoId ? 'is-active' : ''}`}>
                  <Avatar id={who.image} name={who.name} size={50} />
                  <div className="thread__main">
                    <div className="thread__top"><strong>{who.name}</strong><small className="muted">{timeAgo(last.ts)}</small></div>
                    <span className={`thread__preview ${last.from === 'client' ? 'is-pending' : ''}`}>{preview(last)}</span>
                  </div>
                </Link>
              </li>
            )
          })}
          {!sorted.length && <li className="muted inbox__none">{pro.status === 'approved' ? 'No conversations here.' : 'Requests arrive once your profile is approved.'}</li>}
        </ul>
      </aside>

      <div className="inbox__chat">
        {active ? (
          <ProChatWindow convo={active} />
        ) : (
          <EmptyState icon={Inbox} title="Select a request" text="Reply to clients, answer their price proposals and send offers to lock orders." />
        )}
      </div>
    </div>
  )
}
