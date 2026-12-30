import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { categories } from '../../data/providers.js'
import { Logo } from '../ui/index.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>Doctors, home help and nutritionists — verified, nearby and easy to hire. Built with elders first.</p>
        </div>
        <div>
          <h4>Services</h4>
          {categories.map((c) => (
            <Link key={c.key} to={c.path}>{c.label}</Link>
          ))}
          <Link to="/explore">Explore all</Link>
        </div>
        <div>
          <h4>Account</h4>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/dashboard/orders">My orders</Link>
          <Link to="/dashboard/messages">Messages</Link>
          <Link to="/pro/join">Join as a provider</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <span><Phone size={15} /> +92 300 0000000</span>
          <span><Mail size={15} /> hello@servifygenerations.org</span>
          <span><MapPin size={15} /> Lahore, Pakistan</span>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Servify Generations. All rights reserved.</span>
        <span>Privacy · Terms · Safety</span>
      </div>
    </footer>
  )
}
