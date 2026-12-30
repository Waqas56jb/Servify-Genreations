import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Eye, Send } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { categories, categoryByKey } from '../../data/providers.js'
import { missingFor, toPublic } from '../profile.js'
import { BasicSection, ProfessionalSection, ServicesSection, VerificationSection } from '../components/ProfileSections.jsx'
import ProfilePreview from '../components/ProfilePreview.jsx'
import { Logo } from '../../components/ui/index.jsx'

const steps = [
  { title: 'Basic info', text: 'Photo, name and where you work' },
  { title: 'Professional', text: 'Title, bio and qualifications' },
  { title: 'Services & pricing', text: 'Packages, fee and availability' },
  { title: 'Verification', text: 'Documents and payout account' },
  { title: 'Review & submit', text: 'Check how clients will see you' },
]

export default function Onboarding() {
  const { pro, updatePro, updateProProfile, setProRole, submitPro } = useApp()
  const navigate = useNavigate()
  const [tried, setTried] = useState(false)

  if (!pro) return <Navigate to="/pro/join" replace />
  if (pro.status !== 'draft') return <Navigate to="/pro" replace />

  const step = pro.step || 0
  const missing = step < 4 ? missingFor(step, pro) : [0, 1, 2, 3].flatMap((s) => missingFor(s, pro))
  const cfg = categoryByKey[pro.role]

  const go = (n) => {
    setTried(false)
    updatePro({ step: n })
    window.scrollTo({ top: 0 })
  }
  const next = () => {
    if (missing.length) return setTried(true)
    go(step + 1)
  }
  const submit = () => {
    if (missing.length) return setTried(true)
    submitPro()
    navigate('/pro')
  }

  return (
    <div className="onb">
      <header className="onb__top">
        <Logo />
        <span className="muted onb__saved"><Check size={15} /> Progress saved automatically</span>
        <Link to="/" className="btn btn--ghost btn--sm">Exit</Link>
      </header>

      <div className="onb__grid">
        <aside className="onb__steps">
          <div className="onb__role">
            <span className="muted small">Signing up as</span>
            <div className="segmented segmented--full">
              {categories.map((c) => (
                <button key={c.key} className={pro.role === c.key ? 'is-active' : ''} onClick={() => pro.role !== c.key && setProRole(c.key)}>{c.singular.split(' ')[0]}</button>
              ))}
            </div>
          </div>
          <ol>
            {steps.map((s, i) => {
              const done = i < step && (i === 4 || !missingFor(i, pro).length)
              return (
                <li key={s.title} className={`${i === step ? 'is-current' : ''} ${done ? 'is-done' : ''}`}>
                  <button onClick={() => i <= step && go(i)} disabled={i > step}>
                    <span className="onb__num">{done ? <Check size={16} /> : i + 1}</span>
                    <span><strong>{s.title}</strong><small>{s.text}</small></span>
                  </button>
                </li>
              )
            })}
          </ol>
        </aside>

        <main className="onb__main">
          <div className="onb__progress"><i style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
          <span className="eyebrow">Step {step + 1} of {steps.length} · {cfg.singular}</span>
          <h1>{steps[step].title}</h1>
          <p className="muted">{steps[step].text}</p>

          <div className="onb__card">
            {step === 0 && <BasicSection pro={pro} setProfile={updateProProfile} />}
            {step === 1 && <ProfessionalSection pro={pro} setProfile={updateProProfile} />}
            {step === 2 && <ServicesSection pro={pro} setProfile={updateProProfile} />}
            {step === 3 && <VerificationSection pro={pro} updatePro={updatePro} />}
            {step === 4 && (
              <div className="form-sec">
                <div className="review-sum">
                  <div><span className="muted">Title</span><strong>{pro.profile.title}</strong></div>
                  <div><span className="muted">{cfg.portal.priceLabel}</span><strong>${pro.profile.price}/{cfg.priceUnit}</strong></div>
                  <div><span className="muted">Packages</span><strong>{pro.profile.services.length}</strong></div>
                  <div><span className="muted">Working days</span><strong>{pro.profile.days.join(', ')}</strong></div>
                  <div><span className="muted">Documents</span><strong>{Object.values(pro.kyc).filter(Boolean).length} uploaded</strong></div>
                  <div><span className="muted">Payout</span><strong>{pro.payout.bank || 'Meezan Bank'} · {pro.payout.title}</strong></div>
                </div>
                <div className="notice">
                  <Eye size={20} />
                  <p>After you submit, our team checks your documents (usually within 24 hours). Once approved, your profile goes live and families can hire you.</p>
                </div>
              </div>
            )}

            {tried && missing.length > 0 && (
              <div className="missing">
                <strong>Please complete:</strong>
                <ul>{missing.map((m) => <li key={m}>{m}</li>)}</ul>
              </div>
            )}

            <div className="onb__nav">
              {step > 0 ? <button className="btn btn--outline" onClick={() => go(step - 1)}><ArrowLeft size={18} /> Back</button> : <span />}
              {step < 4 ? (
                <button className="btn btn--dark" onClick={next}>Continue <ArrowRight size={18} /></button>
              ) : (
                <button className="btn btn--orange btn--lg" onClick={submit}><Send size={18} /> Submit for review</button>
              )}
            </div>
          </div>
        </main>

        <aside className="onb__preview">
          <ProfilePreview profile={toPublic(pro)} />
        </aside>
      </div>
    </div>
  )
}
