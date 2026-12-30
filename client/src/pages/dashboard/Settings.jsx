import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeftRight, Bell, Check, LogOut, MessageSquare, RotateCcw, Type } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { Avatar } from '../../components/ui/index.jsx'

export default function Settings() {
  const { user, settings, updateUser, updateSettings, resetDemo, signOut, pro } = useApp()
  const [form, setForm] = useState(user)
  const [savedMsg, setSavedMsg] = useState(false)
  const navigate = useNavigate()

  const save = (e) => {
    e.preventDefault()
    updateUser(form)
    setSavedMsg(true)
    setTimeout(() => setSavedMsg(false), 2000)
  }

  const field = (key, label, type = 'text') => (
    <label className="field">
      <span>{label}</span>
      <input className="input" type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  )

  const toggles = [
    { key: 'largeText', icon: Type, title: 'Large text', text: 'Bigger, easier-to-read text on every page' },
    { key: 'notifications', icon: Bell, title: 'Notifications', text: 'Offers, order updates and reminders' },
    { key: 'smsAlerts', icon: MessageSquare, title: 'SMS alerts', text: 'Get a text when a professional is on the way' },
  ]

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <span className="eyebrow">Account</span>
          <h1>Settings</h1>
        </div>
      </div>

      <div className="settings-grid">
        <form className="panel" onSubmit={save}>
          <div className="profile-row">
            <Avatar id={user.image} name={user.name} size={72} />
            <div><strong>{user.name}</strong><span className="muted">Client account</span></div>
          </div>
          <div className="form-grid">
            {field('name', 'Full name')}
            {field('phone', 'Phone', 'tel')}
            {field('email', 'Email', 'email')}
            {field('city', 'City')}
          </div>
          {field('address', 'Home address (for visits)')}
          <button className="btn btn--dark">{savedMsg ? <><Check size={18} /> Saved</> : 'Save changes'}</button>
        </form>

        <div className="settings-side">
          <div className="panel">
            <h3>Preferences</h3>
            {toggles.map(({ key, icon: Icon, title, text }) => (
              <label key={key} className="pref">
                <span className="pref__icon"><Icon size={20} /></span>
                <span className="pref__text"><strong>{title}</strong><small className="muted">{text}</small></span>
                <input type="checkbox" className="switch" checked={settings[key]} onChange={(e) => updateSettings({ [key]: e.target.checked })} />
              </label>
            ))}
          </div>

          <div className="panel">
            <h3>Provider account</h3>
            <p className="muted">{pro ? 'Manage your profile, requests and earnings.' : 'Are you a doctor, home helper or nutritionist? Offer your services on Servify.'}</p>
            <Link to={pro ? '/pro' : '/pro/join'} className="btn btn--outline"><ArrowLeftRight size={18} /> {pro ? 'Switch to provider mode' : 'Become a provider'}</Link>
          </div>

          <div className="panel">
            <h3>Demo data</h3>
            <p className="muted">Restore the sample chats and orders.</p>
            <div className="od-actions__btns">
              <button className="btn btn--outline" onClick={resetDemo}><RotateCcw size={18} /> Reset demo</button>
              <button className="btn btn--outline" onClick={() => { signOut(); navigate('/') }}><LogOut size={18} /> Sign out</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
