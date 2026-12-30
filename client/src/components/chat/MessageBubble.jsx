import { CheckCircle2, Clock, HandCoins, Lock, Replace, XCircle } from 'lucide-react'
import { formatTime, money } from '../../utils/format.js'

const offerStatus = {
  client: {
    accepted: { icon: CheckCircle2, text: 'Accepted · order locked' },
    declined: { icon: XCircle, text: 'Declined' },
    countered: { icon: HandCoins, text: 'You sent a counter offer' },
    replaced: { icon: Replace, text: 'Replaced by a newer offer' },
  },
  provider: {
    pending: { icon: Clock, text: 'Waiting for the client to accept' },
    accepted: { icon: CheckCircle2, text: 'Accepted · order locked' },
    declined: { icon: XCircle, text: 'Declined by client' },
    countered: { icon: HandCoins, text: 'Client sent a counter offer' },
    replaced: { icon: Replace, text: 'Replaced by your newer offer' },
  },
}

// `viewer` decides which side is "me": the client (hiring) or the provider (portal).
export default function MessageBubble({ m, viewer = 'client', otherName, onAccept, onDecline, onUseProposal, canUseProposal }) {
  if (m.from === 'system') {
    return (
      <div className="msg-sys">
        {m.text.startsWith('Order') ? <Lock size={14} /> : null}
        <span>{m.text}</span>
      </div>
    )
  }

  const mine = m.from === viewer
  const side = mine ? 'msg--me' : 'msg--them'
  const first = otherName?.split(' ').slice(0, 2).join(' ')

  if (m.type === 'offer') {
    const st = offerStatus[viewer][m.status]
    const actionable = viewer === 'client' && m.status === 'pending'
    return (
      <div className={`msg ${side}`}>
        <div className={`offer-card offer-card--${m.status} ${mine ? 'offer-card--mine' : ''}`}>
          <span className="offer-card__label">{mine ? 'Your offer' : `Offer from ${first}`}</span>
          <strong className="offer-card__amount">{money(m.amount)}</strong>
          <span className="offer-card__service">{m.service}</span>
          {m.text && <p>{m.text}</p>}
          {actionable ? (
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
      <div className={`msg ${side}`}>
        <div className={`proposal ${mine ? '' : 'proposal--them'}`}>
          <span>{mine ? 'Your offer' : `${first}’s price`}</span>
          <strong>{money(m.amount)}</strong>
          {m.service && !mine && <small>{m.service}</small>}
          {m.text && <p>{m.text}</p>}
          {canUseProposal && (
            <button className="btn btn--orange btn--sm proposal__use" onClick={() => onUseProposal(m)}>Send offer at {money(m.amount)}</button>
          )}
        </div>
        <time>{formatTime(m.ts)}</time>
      </div>
    )
  }

  return (
    <div className={`msg ${side}`}>
      <p className="bubble-text">{m.text}</p>
      <time>{formatTime(m.ts)}</time>
    </div>
  )
}
