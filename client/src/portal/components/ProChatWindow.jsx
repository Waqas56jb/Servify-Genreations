import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, FileText, Send, X } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { money } from '../../utils/format.js'
import { clientOf } from '../profile.js'
import { Avatar } from '../../components/ui/index.jsx'
import MessageBubble from '../../components/chat/MessageBubble.jsx'

// Provider side of a chat: reply, and create formal offers (Fiverr-style) the client can accept.
export default function ProChatWindow({ convo }) {
  const { pro, user, proSendText, proSendOffer, typing, proOrders } = useApp()
  const who = clientOf(convo, user)
  const services = pro.profile.services.filter((s) => s.name.trim())
  const [text, setText] = useState('')
  const [offerOpen, setOfferOpen] = useState(false)
  const [offer, setOffer] = useState({ service: services[0]?.name || '', amount: services[0]?.price || pro.profile.price, note: '' })
  const endRef = useRef(null)
  const order = proOrders.find((o) => o.convoId === convo.id && o.status !== 'cancelled')
  const lastProposal = [...convo.messages].reverse().find((m) => m.type === 'proposal')
  const lastIdx = convo.messages.lastIndexOf(lastProposal)
  const offeredSince = convo.messages.slice(lastIdx + 1).some((m) => m.type === 'offer')

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [convo.messages.length, typing[convo.id]])

  useEffect(() => {
    setOfferOpen(false)
  }, [convo.id])

  const openOffer = (preset) => {
    setOffer({
      service: preset?.service || services[0]?.name || '',
      amount: preset?.amount ?? services[0]?.price ?? pro.profile.price,
      note: '',
    })
    setOfferOpen(true)
  }

  const sendOffer = (e) => {
    e.preventDefault()
    proSendOffer(convo.id, Number(offer.amount), offer.service, offer.note.trim())
    setOfferOpen(false)
  }

  const sendText = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    proSendText(convo.id, text.trim())
    setText('')
  }

  return (
    <section className="chat">
      <header className="chat__head">
        <Link to="/pro/requests" className="icon-btn chat__back" aria-label="Back to requests"><ArrowLeft size={20} /></Link>
        <Avatar id={who.image} name={who.name} size={46} />
        <div className="chat__who">
          <strong>{who.name}</strong>
          <span className="muted">{typing[convo.id] ? 'typing…' : 'Client · Servify'}</span>
        </div>
        {!order && <button className="btn btn--orange btn--sm" onClick={() => openOffer()}><FileText size={16} /> Create offer</button>}
      </header>

      {order && (
        <Link to={`/pro/orders/${order.id}`} className="chat__order">
          <span>Order <strong>{order.id}</strong> · {order.service}</span>
          <strong>{money(order.amount)}</strong>
        </Link>
      )}

      <div className="chat__body">
        {convo.messages.map((m) => (
          <MessageBubble
            key={m.id} m={m} viewer="provider" otherName={who.name}
            canUseProposal={!order && m === lastProposal && !offeredSince}
            onUseProposal={(p) => openOffer({ amount: p.amount, service: p.service })}
          />
        ))}
        {typing[convo.id] && <div className="msg msg--them"><p className="bubble-text typing"><i /><i /><i /></p></div>}
        <div ref={endRef} />
      </div>

      {offerOpen ? (
        <form className="composer composer--offer" onSubmit={sendOffer}>
          <div className="composer__offer">
            <div className="composer__offer-top">
              <span><FileText size={18} /> Create an offer for {who.name.split(' ')[0]}</span>
              <button type="button" className="icon-btn icon-btn--ghost" onClick={() => setOfferOpen(false)} aria-label="Close"><X size={18} /></button>
            </div>
            <div className="offer-form">
              <select className="select" value={offer.service} onChange={(e) => {
                const s = services.find((x) => x.name === e.target.value)
                setOffer({ ...offer, service: e.target.value, amount: s?.price ?? offer.amount })
              }}>
                {services.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
              </select>
              <div className="offer-input">
                <button type="button" onClick={() => setOffer({ ...offer, amount: Math.max(1, Number(offer.amount) - 5) })}>−</button>
                <div><b>$</b><input type="number" min="1" value={offer.amount} onChange={(e) => setOffer({ ...offer, amount: e.target.value })} aria-label="Offer amount" /></div>
                <button type="button" onClick={() => setOffer({ ...offer, amount: Number(offer.amount) + 5 })}>+</button>
              </div>
              <input className="input" value={offer.note} onChange={(e) => setOffer({ ...offer, note: e.target.value })} placeholder="Note (optional) — e.g. includes BP & sugar test" />
            </div>
            {lastProposal && !offeredSince && <small className="muted">Client offered {money(lastProposal.amount)}. When they accept your offer, the order is locked.</small>}
            <button className="btn btn--orange btn--block">Send offer · {money(offer.amount || 0)}</button>
          </div>
        </form>
      ) : (
        <form className="composer" onSubmit={sendText}>
          <div className="composer__row">
            {!order && (
              <button type="button" className="btn btn--soft composer__price" onClick={() => openOffer()}>
                <FileText size={18} /> <span>Offer</span>
              </button>
            )}
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Reply to the client…" aria-label="Message" />
            <button className="send-btn" aria-label="Send"><Send size={18} /></button>
          </div>
        </form>
      )}
    </section>
  )
}
