import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, SearchX, SlidersHorizontal, Sparkles } from 'lucide-react'
import { categories, categoryByKey, listedProviders } from '../data/providers.js'
import { img } from '../utils/format.js'
import { openAssistant } from '../utils/assistant.js'
import ProviderCard from '../components/provider/ProviderCard.jsx'
import FilterPanel, { defaultFilters } from '../components/provider/FilterPanel.jsx'
import { EmptyState } from '../components/ui/index.jsx'

const sorts = {
  recommended: (a, b) => b.rating * 20 + Math.log(1 + b.reviewsCount) * 3 - (b.distanceKm ?? 0) - (a.rating * 20 + Math.log(1 + a.reviewsCount) * 3 - (a.distanceKm ?? 0)),
  rating: (a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount,
  nearest: (a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0),
  priceLow: (a, b) => a.price - b.price,
  priceHigh: (a, b) => b.price - a.price,
  reviews: (a, b) => b.reviewsCount - a.reviewsCount,
}

// `category` is fixed when rendered from a module route (/doctors, /home-help, /nutrition).
export default function Explore({ category: fixed }) {
  const [params, setParams] = useSearchParams()
  const category = fixed || params.get('cat') || 'all'
  const [q, setQ] = useState(params.get('q') || '')
  const [sort, setSort] = useState(params.get('sort') || 'recommended')
  const [filters, setFilters] = useState(defaultFilters)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setFilters((f) => ({ ...f, specialties: [] }))
  }, [category])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const setCategory = (key) => {
    const next = new URLSearchParams(params)
    key === 'all' ? next.delete('cat') : next.set('cat', key)
    setParams(next)
  }

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    return listedProviders()
      .filter((p) => category === 'all' || p.category === category)
      .filter((p) => !term || [p.name, p.specialty, p.title, p.area, ...p.tags].join(' ').toLowerCase().includes(term))
      .filter((p) => !filters.specialties.length || filters.specialties.includes(p.specialty))
      .filter((p) => p.price <= filters.maxPrice || filters.maxPrice === 100)
      .filter((p) => p.rating >= filters.minRating)
      .filter((p) => p.distanceKm == null || p.distanceKm <= filters.maxDistance)
      .filter((p) => !filters.availableToday || p.availableToday)
      .filter((p) => !filters.elderlyCare || p.elderlyCare)
      .filter((p) => filters.gender === 'Any' || p.gender === filters.gender)
      .sort(sorts[sort])
  }, [category, q, sort, filters])

  const cfg = categoryByKey[category]
  const activeCount =
    filters.specialties.length + (filters.maxPrice < 100) + (filters.minRating > 0) + (filters.maxDistance < 50) +
    filters.availableToday + filters.elderlyCare + (filters.gender !== 'Any')

  return (
    <div className="explore">
      <section className="container explore__hero">
        <div className="explore__intro">
          <span className="eyebrow">{cfg ? `${cfg.mode} · ${cfg.payment}` : 'All services'}</span>
          <h1>{cfg ? cfg.tagline : <>Find the right <span className="accent">professional</span></>}</h1>
          <p className="muted">{cfg ? cfg.description : 'Doctors, home helpers and nutritionists — compare ratings, fees and distance, then chat to hire.'}</p>
        </div>
        {cfg && (
          <div className="explore__img">
            <img src={img(cfg.image, 1200, 800)} alt={cfg.label} />
          </div>
        )}
      </section>

      <section className="container explore__bar">
        {!fixed && (
          <div className="segmented" role="tablist">
            {[{ key: 'all', label: 'All' }, ...categories].map((c) => (
              <button key={c.key} role="tab" aria-selected={category === c.key} className={category === c.key ? 'is-active' : ''} onClick={() => setCategory(c.key)}>
                {c.label}
              </button>
            ))}
          </div>
        )}
        <div className="explore__search">
          <Search size={20} className="muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, specialty or area" aria-label="Search providers" />
        </div>
        <button className="btn btn--outline explore__filter-btn" onClick={() => setOpen(true)}>
          <SlidersHorizontal size={18} /> Filters {activeCount > 0 && <em className="badge">{activeCount}</em>}
        </button>
        <select className="select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by">
          <option value="recommended">Recommended</option>
          <option value="rating">Top rated</option>
          {category !== 'nutritionist' && <option value="nearest">Nearest</option>}
          <option value="priceLow">Price: low to high</option>
          <option value="priceHigh">Price: high to low</option>
          <option value="reviews">Most reviewed</option>
        </select>
      </section>

      <section className="container explore__layout">
        <FilterPanel
          category={category} filters={filters} setFilters={setFilters}
          open={open} onClose={() => setOpen(false)} resultCount={results.length}
        />
        <div className="explore__results">
          <div className="explore__count">
            <strong>{results.length}</strong> <span className="muted">professionals found</span>
            <button className="chip chip--ai" onClick={() => openAssistant(q || (cfg ? `best ${cfg.singular.toLowerCase()} near me` : 'best professional near me'))}>
              <Sparkles size={15} /> Ask AI to pick
            </button>
          </div>
          {results.length ? (
            <div className="grid-cards grid-cards--3">
              {results.map((p) => <ProviderCard key={p.id} provider={p} />)}
            </div>
          ) : (
            <EmptyState
              icon={SearchX} title="No matches yet" text="Try removing a filter or searching a different word."
              action={<button className="btn btn--dark" onClick={() => { setFilters(defaultFilters); setQ('') }}>Clear all</button>}
            />
          )}
          {fixed && (
            <p className="explore__other muted">
              Looking for something else? {categories.filter((c) => c.key !== fixed).map((c, i) => (
                <span key={c.key}>{i > 0 && ' · '}<Link to={c.path} className="link">{c.label}</Link></span>
              ))}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
