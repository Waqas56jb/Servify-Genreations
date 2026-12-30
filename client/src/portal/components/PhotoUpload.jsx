import { useRef } from 'react'
import { Camera, Check } from 'lucide-react'
import { img } from '../../utils/format.js'
import { samplePhotos } from '../profile.js'

// Resizes the chosen photo to a 480px square JPEG so it stays small enough to save.
const toSquareDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const image = new Image()
      image.onerror = reject
      image.onload = () => {
        const size = 480
        const side = Math.min(image.width, image.height)
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = size
        canvas.getContext('2d').drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      image.src = reader.result
    }
    reader.readAsDataURL(file)
  })

export default function PhotoUpload({ value, onChange, role }) {
  const input = useRef(null)

  const pick = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      onChange(await toSquareDataUrl(file))
    } catch {
      alert('Could not read that image. Please try a JPG or PNG.')
    }
    e.target.value = ''
  }

  return (
    <div className="photo-up">
      <button type="button" className="photo-up__main" onClick={() => input.current.click()}>
        {value ? <img src={img(value, 300, 300)} alt="Profile" /> : <Camera size={30} />}
        <span>{value ? 'Change photo' : 'Upload photo'}</span>
      </button>
      <input ref={input} type="file" accept="image/*" hidden onChange={pick} />
      <div className="photo-up__side">
        <strong>Profile photo</strong>
        <p className="muted">A clear, friendly face photo builds trust. JPG or PNG.</p>
        <span className="muted small">No photo handy? Use a sample:</span>
        <div className="photo-up__samples">
          {samplePhotos[role].map((id) => (
            <button type="button" key={id} onClick={() => onChange(id)} className={value === id ? 'is-active' : ''} aria-label="Use sample photo">
              <img src={img(id, 120, 120)} alt="" />
              {value === id && <Check size={14} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
