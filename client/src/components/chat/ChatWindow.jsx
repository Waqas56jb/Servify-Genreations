import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, BadgeCheck, HandCoins, Send, X } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { categoryByKey, getProvider } from '../../data/providers.js'
import { money } from '../../utils/format.js'
import { Avatar } from '../ui/index.jsx'
import MessageBubble from './MessageBubble.jsx'

export default function ChatWindow({ convo }) {
  const { sendText, sendProposal, acceptOffer, declineOffer, typing, orders } = useApp()
  const p = getProvider(convo.providerId)
  const cfg = categoryByKey[p.category]
  const [text, setText] = useState('')
  const [offerMode, setOfferMode] = useState(false)
  const lastOffer = [...convo.messages].reverse().find((m) => m.type === 'offer')
  const [amount, setAmount] = useState(lastOffer?.amount ?? p.services[0].price)
  const endRef = useRef(null)
  const order = orders.find((o) => o.convoId === convo.id && o.status !== 'cancelled')

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [convo.messages.length, typing[convo.id]])

  useEffect(() => {
    setOfferMode(false)
    setAmount(lastOffer?.amount ?? p.services[0].price)
  }, [convo.id])

  const submit = (e) => {
    e.preventDefault()
    if (offerMode) {
      sendProposal(convo.id, Number(amount), text.trim())
      setOfferMode(false)
    } else if (text.trim()) {
      sendText(convo.id, text.trim())
    }
    setText('')
  }

  return (
    <section className="chat">
      <header className="chat__head">
        <Link to="/dashboard/messages" className="icon-btn chat__back" aria-label="Back to chats"><ArrowLeft size={20} /></Link>
        <Avatar id={p.image} name={p.name} size={46} />
        <div className="chat__who">
          <strong>{p.name} <BadgeCheck size={16} className="verified" /></strong>
          <span className="muted">{typing[convo.id] ? 'typing…' : `${p.specialty} · replies ${p.responseTime}`}</span>
        </div>
        <Link to={`/provider/${p.id}`} className="btn btn--outline btn--sm chat__profile">View profile</Link>
      </header>

      {order && (
        <Link to={`/dashboard/orders/${order.id}`} className="chat__order">
          <span>Order <strong>{order.id}</strong> · {order.service}</span>
          <strong>{money(order.amount)}</strong>
        </Link>
      )}

      <div className="chat__body">
        {convo.messages.map((m) => (
          <MessageBubble
            key={m.id} m={m} viewer="client" otherName={p.name}
            onAccept={(id) => acceptOffer(convo.id, id)}
            onDecline={(id) => declineOffer(convo.id, id)}
          />
        ))}
        {typing[convo.id] && <div className="msg msg--them"><p className="bubble-text typing"><i /><i /><i /></p></div>}
        <div ref={endRef} />
      </div>

      <form className={`composer ${offerMode ? 'composer--offer' : ''}`} onSubmit={submit}>
        {offerMode && (
          <div className="composer__offer">
            <div className="composer__offer-top">
              <span><HandCoins size={18} /> Propose your price</span>
              <button type="button" className="icon-btn icon-btn--ghost" onClick={() => setOfferMode(false)} aria-label="Cancel offer"><X size={18} /></button>
            </div>
            <div className="offer-input">
              <button type="button" onClick={() => setAmount((v) => Math.max(1, Number(v) - 5))}>−</button>
              <div><b>$</b><input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} aria-label="Offer amount" /></div>
              <button type="button" onClick={() => setAmount((v) => Number(v) + 5)}>+</button>
            </div>
            <small className="muted">Listed from {money(p.price)}/{cfg.priceUnit}. {p.name.split(' ').slice(-1)} can accept or counter.</small>
          </div>
        )}
        <div className="composer__row">
          {!offerMode && (
            <button type="button" className="btn btn--soft composer__price" onClick={() => setOfferMode(true)}>
              <HandCoins size={18} /> <span>Offer price</span>
            </button>
          )}
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={offerMode ? 'Add a note (optional)…' : 'Type a message…'} aria-label="Message" />
          <button className="send-btn" aria-label="Send"><Send size={18} /></button>
        </div>
      </form>
    </section>
  )
}
