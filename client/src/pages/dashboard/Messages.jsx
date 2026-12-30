import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MessageCircle, Search } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { getProvider } from '../../data/providers.js'
import { money, timeAgo } from '../../utils/format.js'
import ChatWindow from '../../components/chat/ChatWindow.jsx'
import { Avatar, EmptyState } from '../../components/ui/index.jsx'

const preview = (m) => {
  if (m.type === 'offer') return `💼 Offer ${money(m.amount)}${m.status === 'pending' ? ' · waiting for you' : ''}`
  if (m.type === 'proposal') return `You offered ${money(m.amount)}`
  return m.from === 'client' ? `You: ${m.text}` : m.text
}

export default function Messages() {
  const { convoId } = useParams()
  const { conversations } = useApp()
  const [q, setQ] = useState('')
  const sorted = [...conversations]
    .sort((a, b) => new Date(b.messages.at(-1).ts) - new Date(a.messages.at(-1).ts))
    .filter((c) => getProvider(c.providerId).name.toLowerCase().includes(q.toLowerCase()))
  const active = conversations.find((c) => c.id === convoId)

  return (
    <div className={`inbox ${active ? 'inbox--open' : ''}`}>
      <aside className="inbox__list">
        <div className="inbox__head">
          <h1>Messages</h1>
          <div className="inbox__search">
            <Search size={18} className="muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search chats" aria-label="Search chats" />
          </div>
        </div>
        <ul>
          {sorted.map((c) => {
            const p = getProvider(c.providerId)
            const last = c.messages.at(-1)
            const pending = last.type === 'offer' && last.status === 'pending'
            return (
              <li key={c.id}>
                <Link to={`/dashboard/messages/${c.id}`} className={`thread ${c.id === convoId ? 'is-active' : ''}`}>
                  <Avatar id={p.image} name={p.name} size={50} />
                  <div className="thread__main">
                    <div className="thread__top">
                      <strong>{p.name}</strong>
                      <small className="muted">{timeAgo(last.ts)}</small>
                    </div>
                    <span className={`thread__preview ${pending ? 'is-pending' : ''}`}>{preview(last)}</span>
                  </div>
                </Link>
              </li>
            )
          })}
          {!sorted.length && <li className="muted inbox__none">No chats found.</li>}
        </ul>
      </aside>

      <div className="inbox__chat">
        {active ? (
          <ChatWindow convo={active} />
        ) : (
          <EmptyState
            icon={MessageCircle} title="Select a conversation"
            text="Chats open automatically when you contact or send an offer to a professional."
            action={<Link to="/explore" className="btn btn--dark">Find a professional</Link>}
          />
        )}
      </div>
    </div>
  )
}
