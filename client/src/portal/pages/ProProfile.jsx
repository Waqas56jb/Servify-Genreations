import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Eye } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { toPublic } from '../profile.js'
import { BasicSection, ProfessionalSection, ServicesSection, VerificationSection } from '../components/ProfileSections.jsx'
import ProfilePreview from '../components/ProfilePreview.jsx'

const tabs = ['Basic info', 'Professional', 'Services & pricing', 'Verification']

// Edits save instantly; approved profiles update on the public site right away.
export default function ProProfile() {
  const { pro, allOrders, updatePro, updateProProfile } = useApp()
  const [tab, setTab] = useState(0)

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <span className="eyebrow">Your profile</span>
          <h1>Edit profile</h1>
          <p className="muted saved-note"><Check size={15} /> Changes save automatically{pro.status === 'approved' ? ' and go live on your public profile.' : '.'}</p>
        </div>
        {pro.status === 'approved' && <Link to={`/provider/${pro.id}`} className="btn btn--outline"><Eye size={18} /> View public profile</Link>}
      </div>

      <div className="segmented">
        {tabs.map((t, i) => (
          <button key={t} className={tab === i ? 'is-active' : ''} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>

      <div className="edit-grid">
        <div className="panel">
          {tab === 0 && <BasicSection pro={pro} setProfile={updateProProfile} />}
          {tab === 1 && <ProfessionalSection pro={pro} setProfile={updateProProfile} />}
          {tab === 2 && <ServicesSection pro={pro} setProfile={updateProProfile} />}
          {tab === 3 && <VerificationSection pro={pro} updatePro={updatePro} />}
        </div>
        <aside className="edit-grid__side">
          <ProfilePreview profile={toPublic(pro, allOrders)} />
        </aside>
      </div>
    </div>
  )
}
