import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Briefcase, Menu, MessageCircle, X } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { categories } from '../../data/providers.js'
import { Avatar, Logo } from '../ui/index.jsx'

export default function Navbar() {
  const { user, signedIn, pro } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Logo />
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {categories.map((c) => (
            <NavLink key={c.key} to={c.path}>{c.label}</NavLink>
          ))}
          <NavLink to="/explore">Explore all</NavLink>
          <NavLink to={pro ? '/pro' : '/pro/join'} className="nav__pro"><Briefcase size={17} /> For providers</NavLink>
          <div className="nav__mobile-extra">
            {signedIn ? (
              <Link to="/dashboard" className="btn btn--dark">My dashboard</Link>
            ) : (
              <Link to="/login" className="btn btn--dark">Sign in</Link>
            )}
          </div>
        </nav>
        <div className="nav__right">
          {signedIn ? (
            <>
              <Link to="/dashboard/messages" className="icon-btn nav__msg" aria-label="Messages">
                <MessageCircle size={20} />
              </Link>
              <Link to="/dashboard" className="nav__user">
                <Avatar id={user.image} name={user.name} size={38} />
                <span>{user.name.split(' ')[0]}</span>
              </Link>
            </>
          ) : (
            <Link to="/login" className="btn btn--dark btn--sm">Sign in</Link>
          )}
          <button className="icon-btn nav__toggle" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}
