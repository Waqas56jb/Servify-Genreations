import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Briefcase, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { img } from '../utils/format.js'
import { Logo } from '../components/ui/index.jsx'

const providerRoles = ['Doctor', 'Home helper', 'Nutritionist']
const roleKey = { Doctor: 'doctor', 'Home helper': 'worker', Nutritionist: 'nutritionist' }

export default function Login() {
  const [params] = useSearchParams()
  const [role, setRole] = useState(params.get('role') === 'provider' ? 'provider' : 'client')
  const [providerRole, setProviderRole] = useState('Doctor')
  const [mode, setMode] = useState('signin')
  const { signIn } = useApp()
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    if (role === 'client') {
      signIn()
      navigate('/dashboard')
    }
  }

  return (
    <div className="auth">
      <div className="auth__visual">
        <img src={img('1516307365426-bea591f05011', 1400, 1800)} alt="" />
        <div className="auth__quote">
          <Sparkles size={20} />
          <p>“Servify brought a doctor to my father’s bedside within the hour.”</p>
          <span>— Hina S., Lahore</span>
        </div>
      </div>

      <div className="auth__panel">
        <Logo />
        <h1>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h1>
        <p className="muted">Sign in to hire, chat and manage your orders.</p>

        <div className="segmented segmented--full" role="tablist">
          <button className={role === 'client' ? 'is-active' : ''} onClick={() => setRole('client')}>
            <HeartHandshake size={18} /> I want to hire
          </button>
          <button className={role === 'provider' ? 'is-active' : ''} onClick={() => setRole('provider')}>
            <Briefcase size={18} /> I’m a provider
          </button>
        </div>

        {role === 'provider' && (
          <div className="chips">
            {providerRoles.map((r) => (
              <button key={r} className={`chip ${providerRole === r ? 'is-active' : ''}`} onClick={() => setProviderRole(r)}>{r}</button>
            ))}
          </div>
        )}

        <form className="auth__form" onSubmit={submit}>
          {mode === 'signup' && (
            <label className="field"><span>Full name</span><input className="input" placeholder="Your name" required /></label>
          )}
          <label className="field"><span>Phone or email</span><input className="input" placeholder="+92 300 1234567" defaultValue="ahmed.raza@example.com" required /></label>
          <label className="field"><span>Password</span><input className="input" type="password" defaultValue="demo-password" required /></label>

          {role === 'provider' ? (
            <>
              <div className="notice notice--soft">
                <ShieldCheck size={20} />
                <p>Create your <strong>{providerRole}</strong> profile, set your fee and upload your documents. Our team verifies every provider before the profile goes live.</p>
              </div>
              <button type="button" className="btn btn--orange btn--block btn--lg" onClick={() => navigate(`/pro/join?role=${roleKey[providerRole]}`)}>
                Continue as {providerRole.toLowerCase()}
              </button>
            </>
          ) : (
            <button className="btn btn--orange btn--block btn--lg">{mode === 'signin' ? 'Sign in' : 'Create account'}</button>
          )}
        </form>

        <p className="muted auth__switch">
          {mode === 'signin' ? 'New to Servify? ' : 'Already have an account? '}
          <button className="link" onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}>
            {mode === 'signin' ? 'Create an account' : 'Sign in'}
          </button>
        </p>
        <Link to="/" className="link auth__home">← Back to home</Link>
      </div>
    </div>
  )
}
