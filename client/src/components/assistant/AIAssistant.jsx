import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Send, Sparkles, X } from 'lucide-react'
import { askAssistant } from '../../utils/assistant.js'
import { img, money } from '../../utils/format.js'
import { priceLabel } from '../../data/providers.js'

const suggestions = [
  'Best doctor near me for my father',
  'Heart specialist with top rating',
  'Affordable cleaner available today',
  'Diet plan for diabetes',
]

const welcome = {
  from: 'bot',
  text: 'Assalam o Alaikum! I\u2019m Servi, your care assistant. Tell me what you need and I\u2019ll find the best-rated, nearest professional for you.',
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([welcome])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const bodyRef = useRef(null)
  const { pathname } = useLocation()

  const ask = (text) => {
    const q = text.trim()
    if (!q) return
    setMessages((m) => [...m, { from: 'me', text: q }])
    setInput('')
    setThinking(true)
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', ...askAssistant(q) }])
      setThinking(false)
    }, 900)
  }

  useEffect(() => {
    const handler = (e) => {
      setOpen(true)
      if (e.detail?.prompt) ask(e.detail.prompt)
    }
    window.addEventListener('servify:assistant', handler)
    return () => window.removeEventListener('servify:assistant', handler)
  }, [])

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, thinking, open])

  // Keep the chat screen clear on mobile.
  if (/^\/dashboard\/messages\/.+/.test(pathname) && !open) return null
  if (pathname.startsWith('/pro')) return null // the assistant is for clients who are hiring

  return (
    <>
      <button className={`ai-fab ${open ? 'is-hidden' : ''}`} onClick={() => setOpen(true)} aria-label="Open AI assistant">
        <Sparkles size={22} />
        <span>Ask AI</span>
      </button>

      <section className={`ai ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <header className="ai__head">
          <span className="ai__avatar"><Sparkles size={20} /></span>
          <div>
            <strong>Servi · AI care assistant</strong>
            <span>Finds the best match for you</span>
          </div>
          <button className="icon-btn icon-btn--ghost" onClick={() => setOpen(false)} aria-label="Close">
            <X size={20} />
          </button>
        </header>

        <div className="ai__body" ref={bodyRef}>
          {messages.map((m, i) => (
            <div key={i} className={`ai__msg ai__msg--${m.from}`}>
              <p>{m.text}</p>
              {m.results?.map((p) => (
                <Link key={p.id} to={`/provider/${p.id}`} className="ai__result" onClick={() => setOpen(false)}>
                  <img src={img(p.image, 120, 120)} alt="" />
                  <div>
                    <strong>{p.name}</strong>
                    <span>{p.specialty} · {p.reviewsCount ? `★ ${p.rating}` : "New"} · {p.online ? 'Online' : `${p.distanceKm} km`}</span>
                  </div>
                  <em>{money(p.price)}<small>{priceLabel(p)}</small></em>
                </Link>
              ))}
            </div>
          ))}
          {thinking && (
            <div className="ai__msg ai__msg--bot">
              <p className="typing"><i /><i /><i /></p>
            </div>
          )}
          {messages.length === 1 && (
            <div className="ai__chips">
              {suggestions.map((s) => (
                <button key={s} className="chip" onClick={() => ask(s)}>{s}</button>
              ))}
            </div>
          )}
        </div>

        <form className="ai__input" onSubmit={(e) => { e.preventDefault(); ask(input) }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything…" aria-label="Ask the assistant" />
          <button className="send-btn" aria-label="Send"><Send size={18} /></button>
        </form>
      </section>
    </>
  )
}
