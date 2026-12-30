import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowLeftRight, Bookmark, ClipboardList, LayoutGrid, LogOut, MessageCircle, Search, Settings, Wallet } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { Avatar, Logo } from '../ui/index.jsx'

const links = [
  { to: '/dashboard', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/dashboard/messages', label: 'Messages', icon: MessageCircle },
  { to: '/dashboard/orders', label: 'Orders', icon: ClipboardList },
  { to: '/dashboard/payments', label: 'Payments', icon: Wallet },
  { to: '/dashboard/saved', label: 'Saved', icon: Bookmark },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
]

export default function DashboardLayout() {
  const { user, conversations, orders, signOut, signedIn, pro } = useApp()
  const { pathname } = useLocation()
  if (!signedIn) return <Navigate to="/login" replace />
  const pendingOffers = conversations.filter((c) => c.messages.at(-1)?.type === 'offer' && c.messages.at(-1)?.status === 'pending').length
  const activeOrders = orders.filter((o) => o.status === 'confirmed' || o.status === 'completed').length
  const badges = { '/dashboard/messages': pendingOffers, '/dashboard/orders': activeOrders }
  const inChat = /^\/dashboard\/messages\/.+/.test(pathname)

  return (
    <div className={`dash ${inChat ? 'dash--chat' : ''}`}>
      <aside className="dash__side">
        <Logo light />
        <Link to="/explore" className="dash__find">
          <Search size={18} /> Find a pro
        </Link>
        <nav className="dash__nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}>
              <Icon size={20} />
              <span>{label}</span>
              {badges[to] > 0 && <em className="badge">{badges[to]}</em>}
            </NavLink>
          ))}
        </nav>
        <Link to={pro ? '/pro' : '/pro/join'} className="mode-switch">
          <ArrowLeftRight size={18} />
          <span><small>Hiring mode</small>Switch to provider</span>
        </Link>
        <div className="dash__me">
          <Avatar id={user.image} name={user.name} size={40} />
          <div>
            <strong>{user.name}</strong>
            <span>{user.city}</span>
          </div>
          <Link to="/" onClick={signOut} className="dash__logout" aria-label="Sign out">
            <LogOut size={18} />
          </Link>
        </div>
      </aside>

      <div className="dash__main">
        <header className="dash__top">
          <Logo />
          <Link to="/dashboard/settings">
            <Avatar id={user.image} name={user.name} size={38} />
          </Link>
        </header>
        <Outlet />
      </div>

      {/* Mobile bottom navigation with the orange centre button from the design reference */}
      <nav className="tabbar">
        <NavLink to="/dashboard" end><LayoutGrid size={22} /><span>Home</span></NavLink>
        <NavLink to="/dashboard/messages">
          <MessageCircle size={22} />
          {pendingOffers > 0 && <em className="badge">{pendingOffers}</em>}
          <span>Chats</span>
        </NavLink>
        <Link to="/explore" className="tabbar__fab" aria-label="Find a pro"><Search size={24} /></Link>
        <NavLink to="/dashboard/orders"><ClipboardList size={22} /><span>Orders</span></NavLink>
        <NavLink to="/dashboard/settings"><Settings size={22} /><span>Account</span></NavLink>
      </nav>
    </div>
  )
}
