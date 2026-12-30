import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { BadgeCheck, Check, HandCoins, MessageCircle, ShieldCheck, Wallet } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { categories } from '../../data/providers.js'
import { img } from '../../utils/format.js'
import { Logo } from '../../components/ui/index.jsx'

const perks = [
  { icon: Wallet, text: 'Set your own fee — keep 100% during launch' },
  { icon: HandCoins, text: 'Agree prices with clients in chat' },
  { icon: MessageCircle, text: 'Get requests from families near you' },
  { icon: BadgeCheck, text: 'Verified badge builds instant trust' },
]

const roleCopy = {
  doctor: 'Home visits & follow-ups',
  worker: 'Cleaning, cooking & care',
  nutritionist: 'Online diet consultations',
}

export default function Join() {
  const { pro, createProAccount } = useApp()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [role, setRole] = useState(['doctor', 'worker', 'nutritionist'].includes(params.get('role')) ? params.get('role') : 'doctor')
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: 'Lahore', password: '' })
  const [agree, setAgree] = useState(false)

  if (pro) return <Navigate to={pro.status === 'draft' ? '/pro/onboarding' : '/pro'} replace />

  const submit = (e) => {
    e.preventDefault()
    createProAccount({ role, ...form })
    navigate('/pro/onboarding')
  }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <div className="join">
      <aside className="join__side">
        <Logo light />
        <div>
          <span className="eyebrow eyebrow--light">Servify for professionals</span>
          <h1>Grow your practice. <span className="accent">On your terms.</span></h1>
          <ul className="join__perks">
            {perks.map(({ icon: Icon, text }) => (
              <li key={text}><span><Icon size={18} /></span>{text}</li>
            ))}
          </ul>
        </div>
        <div className="join__faces">
          {['1559839734-2b71ea197ec2', '1488426862026-3ee34a7d66df', '1573496359142-b8d87734a5a2', '1612349317150-e413f6a5b16d'].map((id) => (
            <img key={id} src={img(id, 96, 96)} alt="" />
          ))}
          <span>Join 500+ verified professionals</span>
        </div>
      </aside>

      <main className="join__main">
        <div className="join__top">
          <Logo />
          <Link to="/" className="link">Back to site</Link>
        </div>
        <h2>Create your provider account</h2>
        <p className="muted">Takes about 5 minutes. You can save and finish your profile later.</p>

        <div className="role-pick">
          {categories.map((c) => (
            <button type="button" key={c.key} className={`role-card ${role === c.key ? 'is-active' : ''}`} onClick={() => setRole(c.key)}>
              <img src={img(c.image, 200, 200)} alt="" />
              <span>
                <strong>{c.singular}</strong>
                <small>{roleCopy[c.key]}</small>
              </span>
              <i>{role === c.key && <Check size={14} />}</i>
            </button>
          ))}
        </div>

        <form className="join__form" onSubmit={submit}>
          <div className="form-grid">
            <label className="field field--wide"><span>Full name</span><input className="input" required value={form.name} onChange={set('name')} placeholder="As on your CNIC" /></label>
            <label className="field"><span>Phone</span><input className="input" required type="tel" value={form.phone} onChange={set('phone')} placeholder="+92 300 1234567" /></label>
            <label className="field"><span>Email</span><input className="input" required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
            <label className="field">
              <span>City</span>
              <select className="select" value={form.city} onChange={set('city')}>
                {['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="field"><span>Password</span><input className="input" required type="password" minLength={6} value={form.password} onChange={set('password')} placeholder="At least 6 characters" /></label>
          </div>
          <label className="check">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span>I agree to the provider terms and consent to identity verification.</span>
          </label>
          <button className="btn btn--orange btn--lg btn--block" disabled={!agree}>Create account & build profile</button>
          <p className="muted small join__safe"><ShieldCheck size={15} /> Your documents are reviewed privately by our verification team.</p>
        </form>
      </main>
    </div>
  )
}
