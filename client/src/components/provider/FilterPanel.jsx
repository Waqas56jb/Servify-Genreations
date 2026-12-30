import { X } from 'lucide-react'
import { categoryByKey } from '../../data/providers.js'

export const defaultFilters = {
  specialties: [],
  maxPrice: 100,
  minRating: 0,
  maxDistance: 50,
  availableToday: false,
  elderlyCare: false,
  gender: 'Any',
}

const Toggle = ({ label, checked, onChange }) => (
  <label className="switch-row">
    <span>{label}</span>
    <input type="checkbox" className="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
  </label>
)

export default function FilterPanel({ category, filters, setFilters, open, onClose, resultCount }) {
  const set = (patch) => setFilters((f) => ({ ...f, ...patch }))
  const specialties = category === 'all'
    ? []
    : categoryByKey[category].specialties
  const toggleSpec = (s) =>
    set({ specialties: filters.specialties.includes(s) ? filters.specialties.filter((x) => x !== s) : [...filters.specialties, s] })

  return (
    <>
      <div className={`filters-backdrop ${open ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`filters ${open ? 'is-open' : ''}`}>
        <div className="filters__head">
          <h3>Filters</h3>
          <button className="link" onClick={() => setFilters(defaultFilters)}>Reset</button>
          <button className="icon-btn filters__close" onClick={onClose} aria-label="Close filters"><X size={20} /></button>
        </div>

        {specialties.length > 0 && (
          <div className="filters__group">
            <h4>Specialty</h4>
            <div className="chips">
              {specialties.map((s) => (
                <button key={s} className={`chip ${filters.specialties.includes(s) ? 'is-active' : ''}`} onClick={() => toggleSpec(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="filters__group">
          <h4>Max price <span className="accent">${filters.maxPrice}</span></h4>
          <input type="range" min="5" max="100" step="5" value={filters.maxPrice} onChange={(e) => set({ maxPrice: +e.target.value })} className="range" />
          <div className="range__labels muted"><span>$5</span><span>$100+</span></div>
        </div>

        <div className="filters__group">
          <h4>Rating</h4>
          <div className="chips">
            {[0, 4.5, 4.7, 4.8].map((r) => (
              <button key={r} className={`chip ${filters.minRating === r ? 'is-active' : ''}`} onClick={() => set({ minRating: r })}>
                {r === 0 ? 'Any' : `${r}+ ★`}
              </button>
            ))}
          </div>
        </div>

        {category !== 'nutritionist' && (
          <div className="filters__group">
            <h4>Distance</h4>
            <div className="chips">
              {[3, 5, 10, 50].map((d) => (
                <button key={d} className={`chip ${filters.maxDistance === d ? 'is-active' : ''}`} onClick={() => set({ maxDistance: d })}>
                  {d === 50 ? 'Any' : `Within ${d} km`}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="filters__group">
          <h4>Gender</h4>
          <div className="chips">
            {['Any', 'Female', 'Male'].map((g) => (
              <button key={g} className={`chip ${filters.gender === g ? 'is-active' : ''}`} onClick={() => set({ gender: g })}>{g}</button>
            ))}
          </div>
        </div>

        <div className="filters__group">
          <Toggle label="Available today" checked={filters.availableToday} onChange={(v) => set({ availableToday: v })} />
          <Toggle label="Elderly care experience" checked={filters.elderlyCare} onChange={(v) => set({ elderlyCare: v })} />
        </div>

        <button className="btn btn--dark btn--block filters__apply" onClick={onClose}>
          Show {resultCount} results
        </button>
      </aside>
    </>
  )
}
