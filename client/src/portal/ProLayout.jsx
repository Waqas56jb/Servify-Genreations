import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowLeftRight, ClipboardList, Inbox, LayoutGrid, Settings, Star, UserCog, Wallet } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { categoryByKey } from '../data/providers.js'
import { Avatar, Logo } from '../components/ui/index.jsx'

const links = [
  { to: '/pro', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/pro/requests', label: 'Requests & chat', icon: Inbox },
  { to: '/pro/orders', label: 'Orders', icon: ClipboardList },
  { to: '/pro/earnings', label: 'Earnings', icon: Wallet },
  { to: '/pro/reviews', label: 'Reviews', icon: Star },
  { to: '/pro/profile', label: 'Edit profile', icon: UserCog },
  { to: '/pro/settings', label: 'Settings', icon: Settings },
]

export default function ProLayout() {
  const { pro, proConversations, proOrders, updatePro } = useApp()
  const { pathname } = useLocation()

  if (!pro) return <Navigate to="/pro/join" replace />
  if (pro.status === 'draft') return <Navigate to="/pro/onboarding" replace />

  const cfg = categoryByKey[pro.role]
  const waiting = proConversations.filter((c) => {
    const last = c.messages.at(-1)
    return last?.from === 'client'
  }).length
  const active = proOrders.filter((o) => o.status === 'confirmed').length
  const badges = { '/pro/requests': waiting, '/pro/orders': active }
  const inChat = /^\/pro\/requests\/.+/.test(pathname)

  return (
    <div className={`dash dash--pro ${inChat ? 'dash--chat' : ''}`}>
      <aside className="dash__side">
        <div className="pro-brand">
          <Logo light />
          <span className="pro-brand__tag">Pro</span>
        </div>
        <label className="avail">
          <span>
            <strong>{pro.accepting ? 'Accepting requests' : 'Not accepting'}</strong>
            <small>{pro.accepting ? 'Shown as available today' : 'Hidden from “available today”'}</small>
          </span>
          <input type="checkbox" className="switch" checked={pro.accepting} onChange={(e) => updatePro({ accepting: e.target.checked })} />
        </label>
        <nav className="dash__nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}>
              <Icon size={20} />
              <span>{label}</span>
              {badges[to] > 0 && <em className="badge">{badges[to]}</em>}
            </NavLink>
          ))}
        </nav>
        <Link to="/dashboard" className="mode-switch">
          <ArrowLeftRight size={18} />
          <span><small>Provider mode</small>Switch to hiring</span>
        </Link>
        <div className="dash__me">
          <Avatar id={pro.profile.image} name={pro.profile.name} size={40} />
          <div>
            <strong>{pro.profile.name}</strong>
            <span>{cfg.singular} · {pro.status === 'approved' ? 'Verified' : 'In review'}</span>
          </div>
        </div>
      </aside>

      <div className="dash__main">
        <header className="dash__top">
          <div className="pro-brand"><Logo /><span className="pro-brand__tag">Pro</span></div>
          <Link to="/pro/settings"><Avatar id={pro.profile.image} name={pro.profile.name} size={38} /></Link>
        </header>
        <Outlet />
      </div>

      <nav className="tabbar">
        <NavLink to="/pro" end><LayoutGrid size={22} /><span>Home</span></NavLink>
        <NavLink to="/pro/requests"><Inbox size={22} />{waiting > 0 && <em className="badge">{waiting}</em>}<span>Requests</span></NavLink>
        <Link to="/pro/profile" className="tabbar__fab" aria-label="Edit profile"><UserCog size={24} /></Link>
        <NavLink to="/pro/orders"><ClipboardList size={22} />{active > 0 && <em className="badge">{active}</em>}<span>Orders</span></NavLink>
        <NavLink to="/pro/settings"><Settings size={22} /><span>Account</span></NavLink>
      </nav>
    </div>
  )
}
