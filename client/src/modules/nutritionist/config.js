export const nutritionistConfig = {
  key: 'nutritionist',
  path: '/nutrition',
  label: 'Nutrition',
  singular: 'Nutritionist',
  tagline: 'Online diet plans from certified nutritionists',
  description:
    'Chat or video-consult with certified dietitians for diabetes, heart health, weight and senior nutrition plans.',
  image: '1512621776951-a57141f2eefd',
  priceUnit: 'consult',
  mode: 'Online',
  payment: 'Bank transfer after consult',
  specialties: [
    'Diabetes Diet',
    'Senior Nutrition',
    'Weight Management',
    'Heart Health',
    'Sports Nutrition',
    "Women's Health",
  ],
  services: [
    { name: 'First consultation + diet plan', mult: 1, duration: '40 min' },
    { name: 'Follow-up & plan update', mult: 0.6, duration: '20 min' },
    { name: '3-month coaching (weekly check-ins)', mult: 6, duration: '12 weeks' },
  ],
}
