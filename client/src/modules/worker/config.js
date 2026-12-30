export const workerConfig = {
  key: 'worker',
  path: '/home-help',
  label: 'Home Help',
  singular: 'Home helper',
  tagline: 'Trusted helpers for cleaning, cooking and care',
  description:
    'Background-checked helpers for cleaning, bathrooms, kitchen work, laundry and companionship for elders.',
  image: '1581578731548-c64695cc6952',
  priceUnit: 'hour',
  mode: 'At your home',
  payment: 'Cash after work',
  specialties: [
    'Home Cleaning',
    'Bathroom & Deep Clean',
    'Cooking & Kitchen',
    'Laundry & Ironing',
    'Elderly Companion',
    'Babysitting',
  ],
  services: [
    { name: 'Standard visit (3 hours)', mult: 3, duration: '3 hrs' },
    { name: 'Deep clean / full day (6 hours)', mult: 6, duration: '6 hrs' },
    { name: 'Weekly plan (5 visits × 3 hrs)', mult: 14, duration: '5 visits' },
  ],
}
