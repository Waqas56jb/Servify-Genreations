import { useState } from 'react'
import { Star } from 'lucide-react'

export default function ReviewForm({ onSubmit, name, placeholder = "Share a few words to help other families…" }) {
  const [rating, setRating] = useState(5)
  const [hover, setHover] = useState(0)
  const [text, setText] = useState('')

  return (
    <form className="review-form" onSubmit={(e) => { e.preventDefault(); onSubmit(rating, text || 'Great service, thank you!') }}>
      <h3>How was your experience with {name}?</h3>
      <div className="star-pick" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((i) => (
          <button type="button" key={i} onMouseEnter={() => setHover(i)} onClick={() => setRating(i)} aria-label={`${i} stars`}>
            <Star size={34} className={i <= (hover || rating) ? 'stars__on' : 'stars__off'} />
          </button>
        ))}
      </div>
      <textarea rows="3" value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} />
      <button className="btn btn--orange btn--block">Submit review</button>
    </form>
  )
}
