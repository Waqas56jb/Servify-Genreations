// Demo state for the client dashboard. Replaced by API data later.
const day = 86400000
const at = (offsetDays, hour = 10, min = 0) => {
  const d = new Date(Date.now() + offsetDays * day)
  d.setHours(hour, min, 0, 0)
  return d.toISOString()
}

export const seedUser = {
  name: 'Ahmed Raza',
  email: 'ahmed.raza@example.com',
  phone: '+92 300 1234567',
  address: 'House 24, Street 7, Model Town',
  city: 'Lahore',
  image: '1472099645785-5658abf4ff4e',
}

export const seedConversations = [
  {
    id: 'c1',
    providerId: 'd1',
    messages: [
      { id: 'm1', from: 'system', type: 'text', text: 'Chat started. Describe what you need and propose your price.', ts: at(0, 9, 2) },
      { id: 'm2', from: 'client', type: 'text', text: 'Assalam o Alaikum Doctor. My father is 72 and needs a BP and sugar check-up at home.', ts: at(0, 9, 3) },
      { id: 'm3', from: 'provider', type: 'text', text: 'Walaikum Assalam! I can visit tomorrow at 11 AM. My home visit fee is $60.', ts: at(0, 9, 8) },
      { id: 'm4', from: 'client', type: 'proposal', amount: 45, text: 'Could you do $45? It is only a routine check-up.', ts: at(0, 9, 10) },
      { id: 'm5', from: 'provider', type: 'offer', amount: 55, service: 'Home visit & full check-up', status: 'pending', text: 'I can do $55 including a sugar test kit.', ts: at(0, 9, 14) },
    ],
  },
  {
    id: 'c2',
    providerId: 'w1',
    messages: [
      { id: 'm1', from: 'system', type: 'text', text: 'Chat started. Describe what you need and propose your price.', ts: at(-1, 15, 0) },
      { id: 'm2', from: 'client', type: 'text', text: 'Hi Nadia, I need a full house cleaning for 4 hours tomorrow.', ts: at(-1, 15, 1) },
      { id: 'm3', from: 'provider', type: 'offer', amount: 36, service: 'Deep home cleaning · 4 hrs', status: 'accepted', text: '4 hours at $9/hr. I will bring my own supplies.', ts: at(-1, 15, 6) },
      { id: 'm4', from: 'system', type: 'text', text: 'Order SV-1042 locked at $36. Pay cash after the work is done.', ts: at(-1, 15, 7) },
      { id: 'm5', from: 'provider', type: 'text', text: 'Thank you! See you tomorrow at 10 AM \u{1F60A}', ts: at(-1, 15, 9) },
    ],
  },
  {
    id: 'c3',
    providerId: 'n1',
    messages: [
      { id: 'm1', from: 'system', type: 'text', text: 'Chat started. Describe what you need and propose your price.', ts: at(-5, 12, 0) },
      { id: 'm2', from: 'client', type: 'text', text: 'My father has type 2 diabetes. Can you make a diet plan for him?', ts: at(-5, 12, 2) },
      { id: 'm3', from: 'provider', type: 'offer', amount: 35, service: 'First consultation + diet plan', status: 'accepted', text: 'Of course. A 40-minute consult and a full plan.', ts: at(-5, 12, 10) },
      { id: 'm4', from: 'system', type: 'text', text: 'Order SV-1031 locked at $35. Pay by bank transfer after the consultation.', ts: at(-5, 12, 11) },
      { id: 'm5', from: 'provider', type: 'text', text: 'Here is the plan PDF. Account: Meezan Bank · Maham Javed · 0102-0105-4421. Please share feedback after a week!', ts: at(-3, 18, 30) },
    ],
  },
  {
    id: 'c4',
    providerId: 'd3',
    messages: [
      { id: 'm1', from: 'system', type: 'text', text: 'Order SV-1018 completed. Thank you for using Servify.', ts: at(-12, 13, 0) },
      { id: 'm2', from: 'provider', type: 'text', text: 'Please call me if the fever comes back. Get well soon!', ts: at(-12, 13, 5) },
    ],
  },
]

export const seedOrders = [
  {
    id: 'SV-1042', providerId: 'w1', convoId: 'c2', service: 'Deep home cleaning · 4 hrs', amount: 36,
    status: 'confirmed', scheduledAt: at(1, 10), createdAt: at(-1, 15, 7), paymentMethod: 'Cash',
  },
  {
    id: 'SV-1031', providerId: 'n1', convoId: 'c3', service: 'First consultation + diet plan', amount: 35,
    status: 'completed', scheduledAt: at(-3, 17), createdAt: at(-5, 12, 11), completedAt: at(-3, 18, 30),
    paymentMethod: 'Bank transfer',
  },
  {
    id: 'SV-1018', providerId: 'd3', convoId: 'c4', service: 'Home visit & full check-up', amount: 45,
    status: 'reviewed', scheduledAt: at(-12, 12), createdAt: at(-13, 20), completedAt: at(-12, 13),
    paymentMethod: 'Cash',
    clientReview: { rating: 5, text: 'Came within an hour and treated my son\u2019s fever very kindly.' },
    providerReview: { rating: 5, text: 'Lovely family, clear directions and ready on time.' },
  },
  {
    id: 'SV-1007', providerId: 'w3', convoId: null, service: 'Elderly companion · 6 hrs', amount: 70,
    status: 'reviewed', scheduledAt: at(-25, 9), createdAt: at(-27, 11), completedAt: at(-25, 15),
    paymentMethod: 'Cash',
    clientReview: { rating: 5, text: 'My mother loved her company. Very caring and responsible.' },
    providerReview: { rating: 5, text: 'Respectful household, a pleasure to work with.' },
  },
  {
    id: 'SV-0995', providerId: 'd6', convoId: null, service: 'Follow-up visit', amount: 25,
    status: 'cancelled', scheduledAt: at(-30, 19), createdAt: at(-31, 10), paymentMethod: 'Cash',
  },
]
