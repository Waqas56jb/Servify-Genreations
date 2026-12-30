import { Compass } from 'lucide-react'
import { EmptyState, PillButton } from '../components/ui/index.jsx'

export default function NotFound() {
  return (
    <div className="container section">
      <EmptyState icon={Compass} title="Page not found" text="The page you are looking for doesn’t exist." action={<PillButton to="/">Back to home</PillButton>} />
    </div>
  )
}
