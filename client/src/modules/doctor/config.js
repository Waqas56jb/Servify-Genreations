export const doctorConfig = {
  key: 'doctor',
  path: '/doctors',
  label: 'Doctors',
  singular: 'Doctor',
  tagline: 'Verified doctors who come to your home',
  description:
    'Book specialists for home check-ups, follow-ups and long-term elderly care. Every doctor is licence-checked by our team.',
  image: '1576765608535-5f04d1e3f289',
  priceUnit: 'visit',
  mode: 'Home visit',
  payment: 'Cash after visit',
  specialties: [
    'Geriatrics',
    'Family Medicine',
    'Cardiology',
    'Endocrinology',
    'General Physician',
    'Physiotherapy',
    'Pulmonology',
    'Neurology',
  ],
  services: [
    { name: 'Home visit & full check-up', mult: 1, duration: '45 min' },
    { name: 'Follow-up visit', mult: 0.7, duration: '30 min' },
    { name: 'Monthly elderly care plan (4 visits)', mult: 3.4, duration: '4 visits' },
  ],
}
