import { useState } from 'react'
import { CheckCircle2, FileUp, Landmark, Plus, Trash2, X } from 'lucide-react'
import { categoryByKey } from '../../data/providers.js'
import { DAYS, LANGUAGES } from '../profile.js'
import PhotoUpload from './PhotoUpload.jsx'

const Field = ({ label, hint, children, wide }) => (
  <label className={`field ${wide ? 'field--wide' : ''}`}>
    <span>{label}</span>
    {children}
    {hint && <small className="muted">{hint}</small>}
  </label>
)

const toggleIn = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

/* ---------- 1. Basic info ---------- */
export function BasicSection({ pro, setProfile }) {
  const p = pro.profile
  return (
    <div className="form-sec">
      <PhotoUpload value={p.image} role={pro.role} onChange={(image) => setProfile({ image })} />
      <div className="form-grid">
        <Field label="Full name (as on CNIC)">
          <input className="input" value={p.name} onChange={(e) => setProfile({ name: e.target.value })} placeholder="e.g. Ayesha Malik" />
        </Field>
        <Field label="Gender">
          <select className="select" value={p.gender} onChange={(e) => setProfile({ gender: e.target.value })}>
            <option>Female</option><option>Male</option>
          </select>
        </Field>
        <Field label="City">
          <select className="select" value={p.city} onChange={(e) => setProfile({ city: e.target.value })}>
            {['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar'].map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label={pro.role === 'nutritionist' ? 'Area (shown as your base)' : 'Area / neighbourhood'}>
          <input className="input" value={p.area} onChange={(e) => setProfile({ area: e.target.value })} placeholder="e.g. Model Town" />
        </Field>
      </div>
      <div className="field">
        <span>Languages you speak</span>
        <div className="chips">
          {LANGUAGES.map((l) => (
            <button type="button" key={l} className={`chip ${p.languages.includes(l) ? 'is-active' : ''}`} onClick={() => setProfile({ languages: toggleIn(p.languages, l) })}>{l}</button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- 2. Professional ---------- */
export function ProfessionalSection({ pro, setProfile }) {
  const p = pro.profile
  const cfg = categoryByKey[pro.role]
  const [tag, setTag] = useState('')

  const setEdu = (i, patch) => setProfile({ education: p.education.map((e, j) => (j === i ? { ...e, ...patch } : e)) })
  const addTag = () => {
    const t = tag.trim()
    if (t && !p.tags.includes(t) && p.tags.length < 6) setProfile({ tags: [...p.tags, t] })
    setTag('')
  }

  return (
    <div className="form-sec">
      <div className="form-grid">
        <Field label="Professional title" hint="Shown under your name on every card." wide>
          <input className="input" value={p.title} onChange={(e) => setProfile({ title: e.target.value })} placeholder={cfg.portal.titlePlaceholder} />
        </Field>
        <Field label={pro.role === 'worker' ? 'Main service' : 'Specialty'}>
          <select className="select" value={p.specialty} onChange={(e) => setProfile({ specialty: e.target.value })}>
            {cfg.specialties.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Years of experience">
          <input className="input" type="number" min="0" max="60" value={p.experience} onChange={(e) => setProfile({ experience: e.target.value })} />
        </Field>
        {cfg.portal.licenceLabel && (
          <Field label={cfg.portal.licenceLabel + (pro.role === 'doctor' ? '' : ' (optional)')} wide>
            <input className="input" value={p.licenceNo} onChange={(e) => setProfile({ licenceNo: e.target.value })} placeholder={pro.role === 'doctor' ? 'e.g. 12345-P' : 'e.g. PNDS-0421'} />
          </Field>
        )}
      </div>

      <Field label="About you" hint={`${p.bio.trim().length}/40 characters minimum — explain your experience, how you work and who you help.`} wide>
        <textarea rows="5" value={p.bio} onChange={(e) => setProfile({ bio: e.target.value })} placeholder="I have 10 years of experience caring for elderly patients at home…" />
      </Field>

      <div className="field">
        <span>Skills & highlights <small className="muted">(up to 6)</small></span>
        <div className="chips">
          {p.tags.map((t) => (
            <span key={t} className="chip chip--soft">{t}
              <button type="button" onClick={() => setProfile({ tags: p.tags.filter((x) => x !== t) })} aria-label={`Remove ${t}`}><X size={14} /></button>
            </span>
          ))}
        </div>
        <div className="inline-add">
          <input className="input" value={tag} onChange={(e) => setTag(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())} placeholder={pro.role === 'doctor' ? 'e.g. Home ECG' : pro.role === 'worker' ? 'e.g. Own supplies' : 'e.g. Desi meal plans'} />
          <button type="button" className="btn btn--outline" onClick={addTag}><Plus size={18} /> Add</button>
        </div>
      </div>

      <div className="field">
        <span>{cfg.portal.educationLabel}</span>
        <small className="muted">{cfg.portal.educationHint}</small>
        <div className="rows">
          {p.education.map((e, i) => (
            <div className="row-edit" key={i}>
              <input className="input" value={e.degree} onChange={(ev) => setEdu(i, { degree: ev.target.value })} placeholder={pro.role === 'worker' ? 'Training / certificate' : 'Degree (e.g. MBBS)'} />
              <input className="input" value={e.school} onChange={(ev) => setEdu(i, { school: ev.target.value })} placeholder={pro.role === 'worker' ? 'Organisation' : 'University / institute'} />
              <input className="input row-edit__year" value={e.year} onChange={(ev) => setEdu(i, { year: ev.target.value.replace(/\D/g, '').slice(0, 4) })} placeholder="Year" inputMode="numeric" />
              <button type="button" className="icon-btn" onClick={() => setProfile({ education: p.education.filter((_, j) => j !== i) })} aria-label="Remove"><Trash2 size={17} /></button>
            </div>
          ))}
        </div>
        <button type="button" className="btn btn--soft btn--sm add-row" onClick={() => setProfile({ education: [...p.education, { degree: '', school: '', year: '' }] })}>
          <Plus size={16} /> Add another
        </button>
      </div>
    </div>
  )
}

/* ---------- 3. Services, pricing, availability ---------- */
export function ServicesSection({ pro, setProfile }) {
  const p = pro.profile
  const cfg = categoryByKey[pro.role]
  const setSvc = (i, patch) => setProfile({ services: p.services.map((s, j) => (j === i ? { ...s, ...patch } : s)) })

  return (
    <div className="form-sec">
      <div className="form-grid">
        <Field label={`${cfg.portal.priceLabel} (USD)`} hint={`Shown as your starting price: $${p.price || 0}/${cfg.priceUnit}. Clients can propose their own price in chat.`}>
          <div className="input-prefix"><b>$</b><input type="number" min="1" value={p.price} onChange={(e) => setProfile({ price: e.target.value })} /></div>
        </Field>
        {cfg.portal.showRadius && (
          <Field label={`Travel radius · ${p.radiusKm} km`} hint="How far you are willing to travel for a job.">
            <input type="range" className="range" min="2" max="30" value={p.radiusKm} onChange={(e) => setProfile({ radiusKm: Number(e.target.value) })} />
          </Field>
        )}
      </div>

      <div className="field">
        <span>Packages / services</span>
        <small className="muted">Like gig packages — name, price and duration.</small>
        <div className="rows">
          {p.services.map((s, i) => (
            <div className="row-edit row-edit--svc" key={i}>
              <input className="input" value={s.name} onChange={(e) => setSvc(i, { name: e.target.value })} placeholder="Service name" />
              <div className="input-prefix"><b>$</b><input type="number" min="1" value={s.price} onChange={(e) => setSvc(i, { price: e.target.value })} aria-label="Price" /></div>
              <input className="input" value={s.duration} onChange={(e) => setSvc(i, { duration: e.target.value })} placeholder="Duration" />
              <button type="button" className="icon-btn" onClick={() => setProfile({ services: p.services.filter((_, j) => j !== i) })} aria-label="Remove"><Trash2 size={17} /></button>
            </div>
          ))}
        </div>
        {p.services.length < 5 && (
          <button type="button" className="btn btn--soft btn--sm add-row" onClick={() => setProfile({ services: [...p.services, { name: '', price: p.price, duration: '' }] })}>
            <Plus size={16} /> Add package
          </button>
        )}
      </div>

      <div className="field">
        <span>Working days</span>
        <div className="day-pick">
          {DAYS.map((d) => (
            <button type="button" key={d} className={p.days.includes(d) ? 'is-on' : ''} onClick={() => setProfile({ days: DAYS.filter((x) => (x === d ? !p.days.includes(d) : p.days.includes(x))) })}>{d}</button>
          ))}
        </div>
      </div>
      <div className="form-grid">
        <Field label="From"><input className="input" type="time" value={p.from} onChange={(e) => setProfile({ from: e.target.value })} /></Field>
        <Field label="To"><input className="input" type="time" value={p.to} onChange={(e) => setProfile({ to: e.target.value })} /></Field>
      </div>
      <label className="switch-row switch-row--card">
        <span><strong>I have experience with elderly clients</strong><small className="muted">You’ll appear in “elderly care” filters and AI suggestions.</small></span>
        <input type="checkbox" className="switch" checked={p.elderlyCare} onChange={(e) => setProfile({ elderlyCare: e.target.checked })} />
      </label>
    </div>
  )
}

/* ---------- 4. Verification (KYC) & payout ---------- */
export function VerificationSection({ pro, updatePro }) {
  const cfg = categoryByKey[pro.role]
  const setKyc = (key, file) => updatePro({ kyc: { ...pro.kyc, [key]: file ? { name: file.name, size: file.size } : undefined } })
  const setPayout = (patch) => updatePro({ payout: { ...pro.payout, ...patch } })

  return (
    <div className="form-sec">
      <div className="notice notice--soft">
        <CheckCircle2 size={20} />
        <p>Documents are only seen by the Servify verification team — never shown on your public profile.</p>
      </div>
      <div className="docs">
        {cfg.portal.credentials.map((c) => {
          const f = pro.kyc[c.key]
          return (
            <label key={c.key} className={`doc ${f ? 'is-done' : ''}`}>
              <span className="doc__icon">{f ? <CheckCircle2 size={22} /> : <FileUp size={22} />}</span>
              <span className="doc__text">
                <strong>{c.label}{c.optional && <small className="muted"> · optional</small>}</strong>
                <small className="muted">{f ? `${f.name} · ${Math.max(1, Math.round(f.size / 1024))} KB` : 'JPG, PNG or PDF · max 10 MB'}</small>
              </span>
              <span className="btn btn--outline btn--sm">{f ? 'Replace' : 'Upload'}</span>
              <input type="file" accept="image/*,.pdf" hidden onChange={(e) => setKyc(c.key, e.target.files?.[0])} />
            </label>
          )
        })}
      </div>

      <div className="field">
        <span><Landmark size={17} className="accent" /> Payout details</span>
        <small className="muted">
          {pro.role === 'nutritionist'
            ? 'Clients transfer your fee to this account after each consultation.'
            : 'You collect cash after each job. This account is used for card payments once Stripe launches.'}
        </small>
      </div>
      <div className="form-grid">
        <Field label="Bank / wallet">
          <select className="select" value={pro.payout.bank || 'Meezan Bank'} onChange={(e) => setPayout({ bank: e.target.value })}>
            {['Meezan Bank', 'HBL', 'UBL', 'MCB', 'Allied Bank', 'Bank Alfalah', 'JazzCash', 'Easypaisa'].map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
        <Field label="Account title">
          <input className="input" value={pro.payout.title} onChange={(e) => setPayout({ title: e.target.value })} placeholder="Name on the account" />
        </Field>
        <Field label="Account number / IBAN" wide>
          <input className="input" value={pro.payout.account} onChange={(e) => setPayout({ account: e.target.value })} placeholder="PK00 XXXX 0000 0000 0000 0000" />
        </Field>
      </div>
    </div>
  )
}
