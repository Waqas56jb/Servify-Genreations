import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeftRight, EyeOff, Inbox, Trash2, Type } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { categoryByKey } from '../../data/providers.js'
import { Avatar } from '../../components/ui/index.jsx'

export default function ProSettings() {
  const { pro, settings, updatePro, updateSettings, deletePro } = useApp()
  const navigate = useNavigate()
  const cfg = categoryByKey[pro.role]
  const setAccount = (patch) => updatePro({ account: { ...pro.account, ...patch } })

  const remove = () => {
    if (!window.confirm('Delete your provider account? Your profile will be removed from Servify.')) return
    deletePro()
    navigate('/pro/join')
  }

  return (
    <div className="page">
      <div className="page__head">
        <div><span className="eyebrow">Account</span><h1>Provider settings</h1></div>
      </div>

      <div className="settings-grid">
        <div className="panel">
          <div className="profile-row">
            <Avatar id={pro.profile.image} name={pro.profile.name} size={72} />
            <div>
              <strong>{pro.profile.name}</strong>
              <span className="muted">{cfg.singular} · {pro.status === 'approved' ? 'Verified' : 'Under review'}</span>
            </div>
          </div>
          <div className="form-grid">
            <label className="field"><span>Email</span><input className="input" type="email" value={pro.account.email} onChange={(e) => setAccount({ email: e.target.value })} /></label>
            <label className="field"><span>Phone</span><input className="input" type="tel" value={pro.account.phone} onChange={(e) => setAccount({ phone: e.target.value })} /></label>
          </div>
          <Link to="/pro/profile" className="btn btn--dark">Edit public profile</Link>
        </div>

        <div className="settings-side">
          <div className="panel">
            <h3>Availability</h3>
            <label className="pref">
              <span className="pref__icon"><Inbox size={20} /></span>
              <span className="pref__text"><strong>Accepting new requests</strong><small className="muted">Shows “Available today” on your card</small></span>
              <input type="checkbox" className="switch" checked={pro.accepting} onChange={(e) => updatePro({ accepting: e.target.checked })} />
            </label>
            <label className="pref">
              <span className="pref__icon"><EyeOff size={20} /></span>
              <span className="pref__text"><strong>Pause my profile</strong><small className="muted">Hide from search while you’re away</small></span>
              <input type="checkbox" className="switch" checked={!!pro.paused} onChange={(e) => updatePro({ paused: e.target.checked })} />
            </label>
            <label className="pref">
              <span className="pref__icon"><Type size={20} /></span>
              <span className="pref__text"><strong>Large text</strong><small className="muted">Bigger, easier-to-read text</small></span>
              <input type="checkbox" className="switch" checked={settings.largeText} onChange={(e) => updateSettings({ largeText: e.target.checked })} />
            </label>
          </div>

          <div className="panel">
            <h3>Switch account</h3>
            <p className="muted">Use the same login to hire other professionals.</p>
            <Link to="/dashboard" className="btn btn--outline"><ArrowLeftRight size={18} /> Switch to hiring mode</Link>
          </div>

          <div className="panel">
            <h3>Danger zone</h3>
            <button className="btn btn--outline danger" onClick={remove}><Trash2 size={18} /> Delete provider account</button>
          </div>
        </div>
      </div>
    </div>
  )
}
