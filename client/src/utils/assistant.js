// Rule-based matcher for the AI assistant demo. Will be replaced by an LLM call on the server.
import { categoryByKey, listedProviders } from '../data/providers.js'

const has = (q, words) => words.some((w) => q.includes(w))

const specialtyWords = {
  Cardiology: ['heart', 'cardio', 'chest pain', 'bp', 'blood pressure'],
  Geriatrics: ['elder', 'old', 'senior', 'father', 'mother', 'grand', 'dementia', 'memory'],
  Endocrinology: ['sugar', 'diabet', 'thyroid', 'insulin'],
  Physiotherapy: ['physio', 'back pain', 'knee', 'stroke rehab', 'walk'],
  Pulmonology: ['asthma', 'breath', 'lung', 'cough', 'oxygen'],
  Neurology: ['parkinson', 'neuro', 'headache', 'stroke'],
  'Bathroom & Deep Clean': ['bathroom', 'deep clean', 'tank'],
  'Cooking & Kitchen': ['cook', 'kitchen', 'meal', 'food'],
  'Laundry & Ironing': ['laundry', 'iron', 'clothes'],
  'Elderly Companion': ['companion', 'caregiver', 'care taker', 'caretaker', 'look after'],
  Babysitting: ['baby', 'child', 'kids', 'nanny'],
  'Diabetes Diet': ['diabet', 'sugar'],
  'Weight Management': ['weight', 'fat', 'slim'],
  'Heart Health': ['cholesterol', 'heart'],
  'Senior Nutrition': ['elder', 'senior', 'old'],
}

export function askAssistant(input) {
  const q = input.toLowerCase()

  let category = null
  if (has(q, ['diet', 'nutrition', 'dietitian', 'meal plan', 'weight', 'cholesterol'])) category = 'nutritionist'
  else if (has(q, ['clean', 'maid', 'cook', 'kitchen', 'laundry', 'iron', 'helper', 'worker', 'baby', 'nanny', 'companion', 'caretaker', 'bathroom']))
    category = 'worker'
  else if (has(q, ['doctor', 'dr', 'physician', 'specialist', 'checkup', 'check-up', 'fever', 'bp', 'pain', 'physio', 'heart', 'sugar']))
    category = 'doctor'

  let list = listedProviders().filter((p) => !category || p.category === category)

  const specialties = Object.entries(specialtyWords)
    .filter(([s, words]) => has(q, words) && list.some((p) => p.specialty === s))
    .map(([s]) => s)
  if (specialties.length) list = list.filter((p) => specialties.includes(p.specialty))

  if (has(q, ['elder', 'old', 'senior', 'father', 'mother', 'grand'])) list = list.filter((p) => p.elderlyCare)
  if (has(q, ['today', 'now', 'urgent', 'asap'])) list = list.filter((p) => p.availableToday)
  if (has(q, ['female', 'lady', 'woman'])) list = list.filter((p) => p.gender === 'Female')

  let reason = 'best overall match (rating, reviews and distance)'
  if (has(q, ['near', 'close', 'nearby', 'nearest'])) {
    list.sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0))
    reason = 'nearest to you'
  } else if (has(q, ['cheap', 'afford', 'budget', 'low price', 'lowest'])) {
    list.sort((a, b) => a.price - b.price)
    reason = 'most affordable'
  } else if (has(q, ['famous', 'popular', 'most review', 'experienced'])) {
    list.sort((a, b) => b.reviewsCount - a.reviewsCount)
    reason = 'most popular'
  } else {
    const score = (p) => p.rating * 20 + Math.log(1 + p.reviewsCount) * 3 - (p.distanceKm ?? 0)
    list.sort((a, b) => score(b) - score(a))
    if (has(q, ['best', 'top', 'rated', 'good'])) reason = 'highest rated with strong reviews'
  }

  const results = list.slice(0, 3)
  if (!results.length) {
    return {
      text: 'I couldn\u2019t find an exact match. Try asking for a doctor, home help or a nutritionist — for example "best heart doctor near me".',
      results: [],
    }
  }
  const label = category ? categoryByKey[category].label.toLowerCase() : 'professionals'
  return {
    text: `Here are the ${label} I recommend — ${reason}${specialties.length ? ` for ${specialties.join(', ')}` : ''}:`,
    results,
  }
}

export const openAssistant = (prompt) =>
  window.dispatchEvent(new CustomEvent('servify:assistant', { detail: { prompt } }))
