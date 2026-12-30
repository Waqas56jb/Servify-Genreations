import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { getProvider } from '../../data/providers.js'
import ProviderCard from '../../components/provider/ProviderCard.jsx'
import { EmptyState } from '../../components/ui/index.jsx'

export default function Saved() {
  const { saved } = useApp()
  const list = saved.map(getProvider).filter(Boolean)

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <span className="eyebrow">Saved</span>
          <h1>Your favourite <span className="accent">professionals</span></h1>
        </div>
      </div>
      {list.length ? (
        <div className="grid-cards grid-cards--3">{list.map((p) => <ProviderCard key={p.id} provider={p} />)}</div>
      ) : (
        <div className="panel">
          <EmptyState icon={Heart} title="No saved professionals" text="Tap the heart on any profile to keep it here." action={<Link to="/explore" className="btn btn--dark">Explore</Link>} />
        </div>
      )}
    </div>
  )
}
