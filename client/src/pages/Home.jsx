import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowUpRight, BadgeCheck, Banknote, HandCoins, HeartHandshake, Lock, MessageCircle, PhoneCall,
  Search, ShieldCheck, Sparkles, Star, Type, Users,
} from 'lucide-react'
import { categories, listedProviders } from '../data/providers.js'
import { img } from '../utils/format.js'
import { openAssistant } from '../utils/assistant.js'
import ProviderCard from '../components/provider/ProviderCard.jsx'
import { PillButton, SectionHead } from '../components/ui/index.jsx'

const catStyle = { doctor: 'orange', worker: 'dark', nutritionist: 'cream' }

const steps = [
  { icon: Search, title: 'Find', text: 'Browse verified profiles with real ratings, fees and distance.' },
  { icon: MessageCircle, title: 'Chat', text: 'A private chat opens the moment you contact a pro.' },
  { icon: HandCoins, title: 'Negotiate', text: 'Propose your own price. They accept or counter — you decide.' },
  { icon: Lock, title: 'Lock the order', text: 'Accept their offer and the order is locked with a clear price.' },
  { icon: Star, title: 'Done & review', text: 'Pay after the work is done, then rate each other.' },
]

const elderly = [
  { icon: Type, title: 'Large, clear text', text: 'Switch on large text in settings — every page stays easy to read.' },
  { icon: Users, title: 'Book for parents', text: 'Children abroad can book and chat on behalf of their parents.' },
  { icon: PhoneCall, title: 'Human support', text: 'Prefer to talk? Our team helps you book over the phone.' },
  { icon: ShieldCheck, title: 'Verified & safe', text: 'Licence, ID and police checks for every single provider.' },
]

const testimonials = [
  { name: 'Rukhsana Begum', role: 'Booked a geriatric doctor', image: '1438761681033-6461ffad8d80', text: 'I am 68 and live alone. Servify sends a doctor to my door and the text is big enough for me to read without glasses.' },
  { name: 'Bilal Chaudhry', role: 'Books for his parents from Dubai', image: '1500648767791-00dcc994a43e', text: 'I book cleaning and a companion for my parents from abroad and chat with them in one place. Total peace of mind.' },
  { name: 'Sadia Noor', role: 'Diabetes diet plan', image: '1517841905240-472988babdf9', text: 'The nutritionist made a plan with normal desi food. My father\u2019s sugar is finally under control.' },
]

export default function Home() {
  const [cat, setCat] = useState('doctor')
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const search = (e) => {
    e.preventDefault()
    navigate(`/explore?cat=${cat}${q ? `&q=${encodeURIComponent(q)}` : ''}`)
  }

  const top = listedProviders().sort((a, b) => b.rating * 100 + b.reviewsCount / 10 - (a.rating * 100 + a.reviewsCount / 10)).slice(0, 8)

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="tag"><Sparkles size={15} /> Elderly-first care · Verified pros</span>
            <h1>
              Care at home,<br />for the people<br /><span className="accent">you love.</span>
            </h1>
            <p className="hero__lead">
              Hire trusted doctors, home helpers and nutritionists near you. Chat, agree a fair price, and pay only when the work is done.
            </p>

            <form className="search" onSubmit={search}>
              <div className="search__tabs" role="tablist">
                {categories.map((c) => (
                  <button
                    type="button" key={c.key} role="tab" aria-selected={cat === c.key}
                    className={cat === c.key ? 'is-active' : ''} onClick={() => setCat(c.key)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="search__row">
                <Search size={20} className="muted" />
                <input
                  value={q} onChange={(e) => setQ(e.target.value)}
                  placeholder={cat === 'doctor' ? 'e.g. heart specialist, home check-up' : cat === 'worker' ? 'e.g. cleaning, cooking, companion' : 'e.g. diabetes diet, weight loss'}
                  aria-label="Search"
                />
                <button className="btn btn--orange">Search</button>
              </div>
            </form>

            <div className="hero__proof">
              <div className="faces">
                {['1438761681033-6461ffad8d80', '1500648767791-00dcc994a43e', '1517841905240-472988babdf9', '1552058544-f2b08422138a'].map((id) => (
                  <img key={id} src={img(id, 96, 96)} alt="" />
                ))}
              </div>
              <div>
                <strong>12,000+ families</strong>
                <span className="muted"> trust Servify · <Star size={14} className="stars__on" /> 4.9 average</span>
              </div>
            </div>
          </div>

          <div className="hero__visual">
            <div className="arch arch--orange">
              <img src={img('1576765608535-5f04d1e3f289', 1600, 1900)} alt="Doctor caring for an elderly woman at home" />
            </div>
            <div className="float float--a">
              <img src={img('1559839734-2b71ea197ec2', 96, 96)} alt="" />
              <div>
                <strong>Dr. Ayesha is on the way</strong>
                <span>Arriving in 25 min</span>
              </div>
            </div>
            <div className="float float--b">
              <span className="float__icon"><BadgeCheck size={20} /></span>
              <div>
                <strong>Order locked</strong>
                <span>$55 · Cash after visit</span>
              </div>
            </div>
            <div className="float float--c">
              <strong>4.9</strong>
              <span><Star size={14} className="stars__on" /> 2,400+ reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="container stats">
        {[
          ['500+', 'Verified professionals'],
          ['12k+', 'Families served'],
          ['25 min', 'Average arrival time'],
          ['4.9★', 'Average rating'],
        ].map(([n, l]) => (
          <div key={l}><strong>{n}</strong><span>{l}</span></div>
        ))}
      </section>

      {/* ---------- Categories ---------- */}
      <section className="container section">
        <SectionHead eyebrow="Our services" title="Everything your home needs," accent="in one place." />
        <div className="cats">
          {categories.map((c) => (
            <Link key={c.key} to={c.path} className={`cat cat--${catStyle[c.key]}`}>
              <div className="cat__text">
                <span className="tag tag--glass">{listedProviders().filter((p) => p.category === c.key).length} verified pros</span>
                <h3>{c.label}</h3>
                <p>{c.tagline}</p>
                <span className="cat__go">Explore <ArrowUpRight size={18} /></span>
              </div>
              <div className="cat__img">
                <img src={img(c.image, 900, 900)} alt={c.label} loading="lazy" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Top rated ---------- */}
      <section className="container section">
        <SectionHead
          eyebrow="Top rated near you" title="Loved by families" accent="this month"
          action={<Link to="/explore?sort=rating" className="btn btn--ghost">View all <ArrowUpRight size={18} /></Link>}
        />
        <div className="grid-cards">
          {top.map((p) => <ProviderCard key={p.id} provider={p} />)}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="how">
        <div className="container how__grid">
          <div>
            <span className="eyebrow eyebrow--light">How hiring works</span>
            <h2>Fair prices, <span className="accent">agreed together.</span></h2>
            <p className="how__lead">No fixed rates forced on you. Offer what you think is fair, chat it out, and lock the order when you both agree.</p>
            <ol className="steps">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title}>
                  <span className="steps__icon"><Icon size={20} /></span>
                  <div>
                    <strong>{i + 1}. {title}</strong>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mock-chat" aria-hidden="true">
            <div className="mock-chat__head">
              <img src={img('1559839734-2b71ea197ec2', 96, 96)} alt="" />
              <div><strong>Dr. Ayesha Malik</strong><span>Online · replies in ~10 min</span></div>
            </div>
            <div className="bubble bubble--them">My home visit fee is $60. I can come tomorrow at 11 AM.</div>
            <div className="bubble bubble--me bubble--offer">
              <span>Your price</span><strong>$45</strong>
            </div>
            <div className="offer-mini">
              <span>Counter offer</span>
              <strong>$55</strong>
              <small>Home visit & full check-up</small>
              <div className="offer-mini__btns"><b>Accept</b><i>Decline</i></div>
            </div>
            <div className="bubble bubble--sys"><Lock size={14} /> Order SV-1043 locked at $55</div>
          </div>
        </div>
      </section>

      {/* ---------- AI assistant ---------- */}
      <section className="container section">
        <div className="ai-banner">
          <div>
            <span className="tag tag--glass"><Sparkles size={15} /> New · AI care assistant</span>
            <h2>Not sure who to hire? <span className="accent">Just ask.</span></h2>
            <p>Servi recommends the best-rated, nearest and most trusted professionals in seconds — in plain language.</p>
            <div className="ai-banner__chips">
              {['Best doctor near me for my mother', 'Cleaner available today', 'Diet plan for high cholesterol'].map((s) => (
                <button key={s} className="chip chip--glass" onClick={() => openAssistant(s)}>{s}</button>
              ))}
            </div>
            <PillButton variant="light" onClick={() => openAssistant()}>Ask Servi</PillButton>
          </div>
          <div className="ai-banner__img">
            <img src={img('1584515933487-779824d29309', 1000, 1000)} alt="Holding hands" loading="lazy" />
          </div>
        </div>
      </section>

      {/* ---------- Elderly first ---------- */}
      <section className="container section">
        <SectionHead eyebrow="Designed for elders" title="Simple enough for everyone," accent="from 8 to 80." />
        <div className="features">
          {elderly.map(({ icon: Icon, title, text }) => (
            <div key={title} className="feature">
              <span className="feature__icon"><Icon size={22} /></span>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Payments ---------- */}
      <section className="container section">
        <div className="pay-strip">
          <span className="feature__icon"><Banknote size={22} /></span>
          <div>
            <strong>Pay after the job is done.</strong>
            <span className="muted"> Cash for home visits, bank transfer for online consults. Secure card payments are coming soon.</span>
          </div>
          <HeartHandshake size={28} className="accent" />
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="container section">
        <SectionHead eyebrow="Real stories" title="Families who" accent="feel at ease." />
        <div className="quotes">
          {testimonials.map((t) => (
            <figure key={t.name} className="quote">
              <div className="quote__stars">★★★★★</div>
              <blockquote>“{t.text}”</blockquote>
              <figcaption>
                <img src={img(t.image, 96, 96)} alt="" />
                <div><strong>{t.name}</strong><span className="muted">{t.role}</span></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="container section">
        <div className="cta">
          <div>
            <h2>Are you a doctor, helper or nutritionist?</h2>
            <p>Create a strong profile, set your own fee and get hired by families near you.</p>
          </div>
          <div className="cta__btns">
            <PillButton to="/pro/join" variant="light">Join as a provider</PillButton>
            <Link to="/explore" className="btn btn--outline-light">Find a professional</Link>
          </div>
        </div>
      </section>
    </>
  )
}
