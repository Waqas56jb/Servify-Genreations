// Helpers for provider accounts created in the portal.
import { categoryByKey } from '../data/providers.js'

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const LANGUAGES = ['Urdu', 'English', 'Punjabi', 'Sindhi', 'Pashto', 'Saraiki', 'Balochi']

export const samplePhotos = {
  doctor: ['1612349317150-e413f6a5b16d', '1559839734-2b71ea197ec2', '1622902046580-2b47f47f5471', '1614608682850-e0d6ed316d47'],
  worker: ['1595152772835-219674b2a8a6', '1488426862026-3ee34a7d66df', '1566492031773-4f4e44671857', '1534528741775-53994a69daeb'],
  nutritionist: ['1573496359142-b8d87734a5a2', '1560250097-0b93528c311a', '1580489944761-15a19d654956', '1531123897727-8f129e1688ce'],
}

const defaultPrice = { doctor: 50, worker: 10, nutritionist: 35 }

export const emptyProfile = (role, account = {}) => {
  const cfg = categoryByKey[role]
  const price = defaultPrice[role]
  return {
    name: account.name || '',
    image: '',
    gender: 'Female',
    city: account.city || 'Lahore',
    area: '',
    languages: ['Urdu', 'English'],
    title: '',
    specialty: cfg.specialties[0],
    experience: 3,
    bio: '',
    tags: [],
    licenceNo: '',
    education: [{ degree: '', school: '', year: '' }],
    price,
    services: cfg.services.map((s) => ({ name: s.name, price: Math.round(price * s.mult), duration: s.duration })),
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    from: '09:00',
    to: '18:00',
    elderlyCare: true,
    radiusKm: 10,
  }
}

export const fmtHour = (t) => {
  if (!t) return ''
  const [h, m] = t.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${ampm}`
}

// Per-step validation for the onboarding wizard. Returns a list of missing items.
export const missingFor = (step, pro) => {
  const p = pro.profile
  const cfg = categoryByKey[pro.role]
  const m = []
  if (step === 0) {
    if (!p.name.trim()) m.push('Full name')
    if (!p.image) m.push('Profile photo')
    if (!p.area.trim()) m.push('Area / neighbourhood')
    if (!p.languages.length) m.push('At least one language')
  }
  if (step === 1) {
    if (!p.title.trim()) m.push('Professional title')
    if (p.bio.trim().length < 40) m.push('Bio (at least 40 characters)')
    if (cfg.portal.licenceLabel && pro.role === 'doctor' && !p.licenceNo.trim()) m.push(cfg.portal.licenceLabel)
    if (pro.role !== 'worker' && !p.education.some((e) => e.degree.trim() && e.school.trim())) m.push('At least one degree')
  }
  if (step === 2) {
    if (!(Number(p.price) > 0)) m.push(cfg.portal.priceLabel)
    if (!p.services.some((s) => s.name.trim() && Number(s.price) > 0)) m.push('At least one service with a price')
    if (!p.days.length) m.push('Working days')
  }
  if (step === 3) {
    cfg.portal.credentials.filter((c) => !c.optional && !pro.kyc[c.key]).forEach((c) => m.push(c.label))
    if (!pro.payout.account.trim() || !pro.payout.title.trim()) m.push('Payout account details')
  }
  return m
}

// Turns a portal account into the public provider shape used across the hiring site.
export const toPublic = (pro, orders = []) => {
  const p = pro.profile
  const reviewed = orders.filter((o) => o.providerId === pro.id && o.clientReview)
  const done = orders.filter((o) => o.providerId === pro.id && ['completed', 'reviewed'].includes(o.status))
  const rating = reviewed.length ? reviewed.reduce((s, o) => s + o.clientReview.rating, 0) / reviewed.length : 0
  const online = pro.role === 'nutritionist'
  return {
    id: pro.id,
    self: true,
    hidden: !!pro.paused,
    category: pro.role,
    name: p.name,
    specialty: p.specialty,
    title: p.title,
    image: p.image,
    gender: p.gender,
    rating: Math.round(rating * 10) / 10,
    reviewsCount: reviewed.length,
    jobs: done.length,
    distanceKm: online ? null : 1.5,
    area: online ? `Online · ${p.city}` : `${p.area}, ${p.city}`,
    experience: Number(p.experience) || 0,
    price: Number(p.price),
    responseTime: '~5 min',
    availableToday: pro.accepting,
    elderlyCare: p.elderlyCare,
    languages: p.languages,
    days: p.days,
    hours: `${fmtHour(p.from)} – ${fmtHour(p.to)}`,
    tags: p.tags.length ? p.tags : [p.specialty],
    bio: p.bio,
    education: p.education.filter((e) => e.degree.trim()).map((e) => ({ ...e, year: e.year || '' })),
    verified: true,
    online,
    services: p.services.filter((s) => s.name.trim()).map((s) => ({ ...s, price: Number(s.price) })),
    reviews: reviewed.map((o) => ({
      id: `${o.id}-r`,
      name: o.client?.name || 'Servify client',
      image: o.client?.image || '1472099645785-5658abf4ff4e',
      rating: o.clientReview.rating,
      text: o.clientReview.text,
      date: o.completedAt || o.createdAt,
    })),
  }
}

// Conversations/orders from the signed-in client (you, testing both sides) carry no `client` field.
export const clientOf = (x, user) => x.client || { name: user.name, image: user.image }
