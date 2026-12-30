import { CheckCircle2, HandCoins, Lock, XCircle } from 'lucide-react'
import { formatTime, money } from '../../utils/format.js'

const offerStatus = {
  accepted: { icon: CheckCircle2, text: 'Accepted · order locked' },
  declined: { icon: XCircle, text: 'Declined' },
  countered: { icon: HandCoins, text: 'You sent a counter offer' },
}

export default function MessageBubble({ m, providerName, onAccept, onDecline }) {
  if (m.from === 'system') {
    return (
      <div className="msg-sys">
        {m.text.startsWith('Order') ? <Lock size={14} /> : null}
        <span>{m.text}</span>
      </div>
    )
  }

  if (m.type === 'offer') {
    const st = offerStatus[m.status]
    return (
      <div className="msg msg--them">
        <div className={`offer-card offer-card--${m.status}`}>
          <span className="offer-card__label">Offer from {providerName.split(' ').slice(0, 2).join(' ')}</span>
          <strong className="offer-card__amount">{money(m.amount)}</strong>
          <span className="offer-card__service">{m.service}</span>
          {m.text && <p>{m.text}</p>}
          {m.status === 'pending' ? (
            <div className="offer-card__btns">
              <button className="btn btn--orange btn--sm" onClick={() => onAccept(m.id)}>Accept & lock</button>
              <button className="btn btn--ghost btn--sm" onClick={() => onDecline(m.id)}>Decline</button>
            </div>
          ) : (
            st && <span className="offer-card__status"><st.icon size={16} /> {st.text}</span>
          )}
        </div>
        <time>{formatTime(m.ts)}</time>
      </div>
    )
  }

  if (m.type === 'proposal') {
    return (
      <div className="msg msg--me">
        <div className="proposal">
          <span>Your offer</span>
          <strong>{money(m.amount)}</strong>
          {m.text && <p>{m.text}</p>}
        </div>
        <time>{formatTime(m.ts)}</time>
      </div>
    )
  }

  return (
    <div className={`msg ${m.from === 'client' ? 'msg--me' : 'msg--them'}`}>
      <p className="bubble-text">{m.text}</p>
      <time>{formatTime(m.ts)}</time>
    </div>
  )
}
