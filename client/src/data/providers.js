import { doctorConfig, doctors } from '../modules/doctor/index.js'
import { workerConfig, workers } from '../modules/worker/index.js'
import { nutritionistConfig, nutritionists } from '../modules/nutritionist/index.js'

export const categories = [doctorConfig, workerConfig, nutritionistConfig]
export const categoryByKey = Object.fromEntries(categories.map((c) => [c.key, c]))

const reviewers = [
  { name: 'Ahmed Raza', image: '1472099645785-5658abf4ff4e' },
  { name: 'Hina Shah', image: '1438761681033-6461ffad8d80' },
  { name: 'Kamran Ali', image: '1500648767791-00dcc994a43e' },
  { name: 'Saima Tariq', image: '1517841905240-472988babdf9' },
  { name: 'Naveed Akram', image: '1552058544-f2b08422138a' },
  { name: 'Mehwish Khan', image: '1542740348-39501cd6e2b4' },
  { name: 'Yasir Hussain', image: '1537368910025-700350fe46c7' },
]

const reviewTexts = {
  doctor: [
    'Came on time and checked my mother very patiently. Explained every medicine in simple Urdu. Highly recommended.',
    'My father is 78 and cannot travel. The home visit saved us a whole day at the hospital. Very professional.',
    'Fair fee after a quick chat, and the follow-up call the next day was a lovely touch.',
    'Calm, kind and knowledgeable. We have booked the monthly plan for my grandmother.',
  ],
  worker: [
    'The house was spotless. Very respectful with my elderly parents and finished on time.',
    'Honest and hard-working. We agreed the price in chat and there were no surprises.',
    'Booked for a deep clean before Eid — kitchen and bathrooms look brand new.',
    'Punctual and careful with our things. Will book every week now.',
  ],
  nutritionist: [
    'My sugar levels came down within a month. The meal plan uses normal desi food — so easy to follow.',
    'Very clear plan and quick replies on chat. Worth every rupee.',
    'She understood my father\u2019s medicines and made a soft diet he actually enjoys.',
    'Weekly check-ins kept me motivated. Lost 6 kg the healthy way.',
  ],
}

const enrich = (p, cfg, i) => ({
  ...p,
  category: cfg.key,
  verified: true,
  online: cfg.key === 'nutritionist',
  services: cfg.services.map((s) => ({ ...s, price: Math.round(p.price * s.mult) })),
  reviews: reviewTexts[cfg.key].map((text, j) => {
    const r = reviewers[(i + j * 2) % reviewers.length]
    return {
      id: `${p.id}-r${j}`,
      ...r,
      rating: j === 2 && p.rating < 4.8 ? 4 : 5,
      text,
      date: new Date(Date.now() - (j * 9 + i + 2) * 86400000).toISOString(),
    }
  }),
})

export const providers = [
  ...doctors.map((p, i) => enrich(p, doctorConfig, i)),
  ...workers.map((p, i) => enrich(p, workerConfig, i + 3)),
  ...nutritionists.map((p, i) => enrich(p, nutritionistConfig, i + 5)),
]

export const getProvider = (id) => providers.find((p) => p.id === id)

export const priceLabel = (p) => `/${categoryByKey[p.category].priceUnit}`

// ---- Registry for profiles created in the provider portal ----
// Approved self-made profiles are added here so every page (explore, profile, chat, AI) sees them.
export const upsertProvider = (profile) => {
  const i = providers.findIndex((p) => p.id === profile.id)
  if (i === -1) providers.unshift(profile)
  else providers[i] = profile
}

export const removeProvider = (id) => {
  const i = providers.findIndex((p) => p.id === id)
  if (i !== -1) providers.splice(i, 1)
}

// Providers shown in public listings (paused profiles stay reachable from old chats only).
export const listedProviders = () => providers.filter((p) => !p.hidden)
