import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { seedConversations, seedOrders, seedUser } from '../data/seed.js'
import { categoryByKey, getProvider, removeProvider, upsertProvider } from '../data/providers.js'
import { emptyProfile, toPublic } from '../portal/profile.js'
import { uid } from '../utils/format.js'

const STORAGE_KEY = 'servify:client:v1'

const initialState = () => ({
  user: seedUser,
  signedIn: true,
  saved: ['d1', 'n2', 'w3'],
  conversations: seedConversations,
  orders: seedOrders,
  settings: { largeText: false, notifications: true, smsAlerts: true },
  pro: null, // provider account created in the portal
})

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...initialState(), ...JSON.parse(raw) } : initialState()
  } catch {
    return initialState()
  }
}

const now = () => new Date().toISOString()
const day = 86400000
const at = (offsetDays, hour = 10) => {
  const d = new Date(Date.now() + offsetDays * day)
  d.setHours(hour, 0, 0, 0)
  return d.toISOString()
}

const addMessage = (state, convoId, msg) => ({
  ...state,
  conversations: state.conversations.map((c) =>
    c.id === convoId ? { ...c, messages: [...c.messages, { id: uid('m'), ts: now(), ...msg }] } : c
  ),
})

function reducer(state, action) {
  switch (action.type) {
    case 'toggleSaved':
      return {
        ...state,
        saved: state.saved.includes(action.id) ? state.saved.filter((s) => s !== action.id) : [...state.saved, action.id],
      }
    case 'createConversation':
      return {
        ...state,
        conversations: [
          {
            id: action.id,
            providerId: action.providerId,
            messages: [{ id: uid('m'), from: 'system', type: 'text', ts: now(), text: 'Chat started. Describe what you need and propose your price.' }],
          },
          ...state.conversations,
        ],
      }
    case 'addConversations':
      return { ...state, conversations: [...action.list, ...state.conversations] }
    case 'addMessage':
      return addMessage(state, action.convoId, action.message)
    case 'setOfferStatus':
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.convoId
            ? { ...c, messages: c.messages.map((m) => (m.id === action.messageId ? { ...m, status: action.status } : m)) }
            : c
        ),
      }
    case 'addOrder':
      return { ...state, orders: [action.order, ...state.orders] }
    case 'addOrders':
      return { ...state, orders: [...action.list, ...state.orders] }
    case 'updateOrder':
      return { ...state, orders: state.orders.map((o) => (o.id === action.id ? { ...o, ...action.patch } : o)) }
    case 'updateUser':
      return { ...state, user: { ...state.user, ...action.patch } }
    case 'updateSettings':
      return { ...state, settings: { ...state.settings, ...action.patch } }
    case 'signIn':
      return { ...state, signedIn: true }
    case 'signOut':
      return { ...state, signedIn: false }
    case 'setPro':
      return { ...state, pro: action.pro }
    case 'updatePro':
      return state.pro ? { ...state, pro: { ...state.pro, ...action.patch } } : state
    case 'updateProProfile':
      return state.pro ? { ...state, pro: { ...state.pro, profile: { ...state.pro.profile, ...action.patch } } } : state
    case 'deletePro': {
      const id = state.pro?.id
      return {
        ...state,
        pro: null,
        conversations: state.conversations.filter((c) => !(c.providerId === id && c.client)),
        orders: state.orders.filter((o) => !(o.providerId === id && o.client)),
      }
    }
    case 'reset':
      return initialState()
    default:
      return state
  }
}

const textReplies = {
  doctor: [
    'Thank you for the details. Could you share the patient\u2019s age and current medicines?',
    'I can visit at your preferred time. Please send your offer and I will confirm.',
    'Noted. I will bring a BP machine and glucometer with me.',
  ],
  worker: [
    'Sure! How many rooms and bathrooms are there?',
    'I am available. Send your offer and I will confirm the time.',
    'No problem, I can bring my own cleaning supplies.',
  ],
  nutritionist: [
    'Happy to help! Please share age, weight, and any recent reports.',
    'We can do the consultation on a video call. Send your offer to confirm.',
    'I will prepare a plan that fits your daily routine and food habits.',
  ],
}

const clientReplies = [
  'Thank you! That sounds good.',
  'Okay, please let me know the time that suits you.',
  'Great, my address is in the order details. JazakAllah!',
]

// Demo clients who message a newly approved provider, so the portal has real-looking activity.
const demoActivity = (pro) => {
  const cfg = categoryByKey[pro.role]
  const p = pro.profile
  const first = p.services[0] || { name: cfg.services[0].name, price: p.price }
  const rukhsana = { name: 'Rukhsana Begum', image: '1438761681033-6461ffad8d80' }
  const bilal = { name: 'Bilal Chaudhry', image: '1500648767791-00dcc994a43e' }
  const sadia = { name: 'Sadia Noor', image: '1517841905240-472988babdf9' }
  const method = pro.role === 'nutritionist' ? 'Bank transfer' : 'Cash'
  const sys = (text, ts) => ({ id: uid('m'), from: 'system', type: 'text', text, ts })
  const conversations = [
    {
      id: uid('c'), providerId: pro.id, client: rukhsana,
      messages: [
        sys('Chat started. Describe what you need and propose your price.', at(0, 8)),
        { id: uid('m'), from: 'client', type: 'text', text: cfg.portal.demoRequest, ts: at(0, 8) },
        { id: uid('m'), from: 'client', type: 'proposal', amount: Math.max(1, Math.round(first.price * 0.8)), service: first.name, text: `Can you do it for $${Math.max(1, Math.round(first.price * 0.8))}?`, ts: at(0, 9) },
      ],
    },
    {
      id: 'c_demo_bilal', providerId: pro.id, client: bilal,
      messages: [
        sys('Chat started. Describe what you need and propose your price.', at(-1, 15)),
        { id: uid('m'), from: 'client', type: 'text', text: 'Hello, are you available this week?', ts: at(-1, 15) },
        { id: uid('m'), from: 'provider', type: 'offer', amount: first.price, service: first.name, status: 'accepted', text: 'Yes, here is my offer.', ts: at(-1, 16) },
        sys(`Order SV-2001 locked at $${first.price}. ${cfg.payment}.`, at(-1, 16)),
      ],
    },
    {
      id: 'c_demo_sadia', providerId: pro.id, client: sadia,
      messages: [sys('Order SV-2000 completed. Thank you for using Servify.', at(-3, 13))],
    },
  ]
  const orders = [
    {
      id: 'SV-2001', providerId: pro.id, convoId: 'c_demo_bilal', client: bilal, service: first.name, amount: first.price,
      status: 'confirmed', scheduledAt: at(2, 11), createdAt: at(-1, 16), paymentMethod: method,
    },
    {
      id: 'SV-2000', providerId: pro.id, convoId: 'c_demo_sadia', client: sadia, service: first.name, amount: first.price,
      status: 'reviewed', scheduledAt: at(-3, 11), createdAt: at(-5, 10), completedAt: at(-3, 13), paymentMethod: method,
      clientReview: { rating: 5, text: 'Very professional, kind and on time. Highly recommended!' },
    },
  ]
  return { conversations, orders }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [typing, setTyping] = useState({})
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Storage can be blocked (private mode, embedded frames) — the app keeps working in memory.
    }
  }, [state])

  useEffect(() => {
    document.documentElement.classList.toggle('large-text', state.settings.largeText)
  }, [state.settings.largeText])

  // Keep the public registry in sync with the provider's own profile (runs before children render).
  const lastProId = useRef(null)
  useMemo(() => {
    const pro = state.pro
    if (pro?.status === 'approved') {
      upsertProvider(toPublic(pro, state.orders))
      lastProId.current = pro.id
    } else if (lastProId.current) {
      removeProvider(lastProId.current)
      lastProId.current = null
    }
  }, [state.pro, state.orders])

  const say = useCallback((from, convoId, message, delay = 1400) => {
    setTyping((t) => ({ ...t, [convoId]: true }))
    setTimeout(() => {
      dispatch({ type: 'addMessage', convoId, message: { from, ...message } })
      setTyping((t) => ({ ...t, [convoId]: false }))
    }, delay)
  }, [])

  // Conversations created in this tick are not in stateRef yet, so keep a fallback copy.
  const freshConvos = useRef({})
  const getConvo = (id) => stateRef.current.conversations.find((c) => c.id === id) || freshConvos.current[id]
  const isSelf = (providerId) => !!getProvider(providerId)?.self

  const actions = useMemo(() => {
    const acceptOffer = (convoId, messageId) => {
      const s = stateRef.current
      const convo = s.conversations.find((c) => c.id === convoId)
      const msg = convo.messages.find((m) => m.id === messageId)
      const p = getProvider(convo.providerId)
      const next = Math.max(...s.orders.map((o) => Number(o.id.replace('SV-', '')) || 1000)) + 1
      const id = `SV-${next}`
      const scheduled = new Date(Date.now() + day)
      scheduled.setHours(11, 0, 0, 0)
      dispatch({ type: 'setOfferStatus', convoId, messageId, status: 'accepted' })
      dispatch({
        type: 'addOrder',
        order: {
          id, providerId: p.id, convoId, client: convo.client, service: msg.service, amount: msg.amount, status: 'confirmed',
          scheduledAt: scheduled.toISOString(), createdAt: now(), paymentMethod: p.category === 'nutritionist' ? 'Bank transfer' : 'Cash',
        },
      })
      dispatch({
        type: 'addMessage', convoId,
        message: { from: 'system', type: 'text', text: `Order ${id} locked at $${msg.amount}. ${categoryByKey[p.category].payment}.` },
      })
      if (!p.self) say('provider', convoId, { type: 'text', text: 'Thank you! Your order is confirmed. See you soon.' })
      return id
    }

    const completeOrder = (orderId) => {
      const o = stateRef.current.orders.find((x) => x.id === orderId)
      dispatch({ type: 'updateOrder', id: orderId, patch: { status: 'completed', completedAt: now() } })
      if (o?.convoId)
        dispatch({ type: 'addMessage', convoId: o.convoId, message: { from: 'system', type: 'text', text: `Order ${orderId} marked as completed. Please leave a review.` } })
      // Demo clients review the provider shortly after the job is marked done.
      if (o?.client)
        setTimeout(() => dispatch({
          type: 'updateOrder', id: orderId,
          patch: { status: 'reviewed', clientReview: { rating: 5, text: 'Excellent service — punctual, polite and very caring. Thank you!' } },
        }), 1500)
    }

    return {
      toggleSaved: (id) => dispatch({ type: 'toggleSaved', id }),

      // ---------- Client side ----------
      startConversation: (providerId) => {
        const existing = stateRef.current.conversations.find((c) => c.providerId === providerId && !c.client)
        if (existing) return existing.id
        const id = uid('c')
        freshConvos.current[id] = { id, providerId, messages: [] }
        dispatch({ type: 'createConversation', id, providerId })
        return id
      },

      sendText: (convoId, text) => {
        dispatch({ type: 'addMessage', convoId, message: { from: 'client', type: 'text', text } })
        const convo = getConvo(convoId)
        const p = getProvider(convo.providerId)
        if (p.self) return // a real provider (you, in the portal) answers
        const pool = textReplies[p.category]
        const count = convo.messages.filter((m) => m.from === 'provider').length
        say('provider', convoId, { type: 'text', text: pool[count % pool.length] })
      },

      // Client proposes a price (inDrive-style). Demo providers answer with a formal offer.
      sendProposal: (convoId, amount, text, service) => {
        const convo = getConvo(convoId)
        const p = getProvider(convo.providerId)
        const lastOffer = [...convo.messages].reverse().find((m) => m.type === 'offer' && m.status === 'pending')
        const chosen = p.services.find((s) => s.name === service) || p.services[0]
        if (lastOffer) dispatch({ type: 'setOfferStatus', convoId, messageId: lastOffer.id, status: 'countered' })
        dispatch({ type: 'addMessage', convoId, message: { from: 'client', type: 'proposal', amount, text, service: lastOffer?.service || chosen.name } })
        if (p.self) return
        const ref = lastOffer?.amount ?? chosen.price
        let offer
        if (amount >= ref * 0.9) offer = { amount, text: 'That works for me. Here is my offer \u2014 accept it to lock the order.' }
        else if (amount < ref * 0.5) offer = { amount: Math.round(ref * 0.85), text: 'That is too low for me, sorry. This is my best price:' }
        else offer = { amount: Math.round((amount + ref) / 2), text: 'Let\u2019s meet in the middle:' }
        say('provider', convoId, { type: 'offer', status: 'pending', service: lastOffer?.service || chosen.name, ...offer }, 1800)
      },

      acceptOffer,

      declineOffer: (convoId, messageId) => {
        dispatch({ type: 'setOfferStatus', convoId, messageId, status: 'declined' })
        if (!isSelf(getConvo(convoId).providerId))
          say('provider', convoId, { type: 'text', text: 'No problem. Send me your price and we can work something out.' })
      },

      completeOrder,

      submitReview: (orderId, rating, text) => {
        const o = stateRef.current.orders.find((x) => x.id === orderId)
        const patch = { status: 'reviewed', clientReview: { rating, text } }
        if (!isSelf(o.providerId)) patch.providerReview = { rating: 5, text: 'Great client \u2014 clear instructions and very respectful. Thank you!' }
        dispatch({ type: 'updateOrder', id: orderId, patch })
      },

      cancelOrder: (orderId) => dispatch({ type: 'updateOrder', id: orderId, patch: { status: 'cancelled' } }),
      updateUser: (patch) => dispatch({ type: 'updateUser', patch }),
      updateSettings: (patch) => dispatch({ type: 'updateSettings', patch }),
      signIn: () => dispatch({ type: 'signIn' }),
      signOut: () => dispatch({ type: 'signOut' }),
      resetDemo: () => dispatch({ type: 'reset' }),

      // ---------- Provider portal ----------
      createProAccount: ({ role, name, email, phone, city }) =>
        dispatch({
          type: 'setPro',
          pro: {
            id: uid('me'), role, status: 'draft', step: 0, accepting: true, paused: false, createdAt: now(),
            account: { name, email, phone },
            profile: emptyProfile(role, { name, city }),
            kyc: {},
            payout: { method: role === 'nutritionist' ? 'Bank transfer' : 'Cash + bank transfer', bank: '', title: name, account: '' },
          },
        }),

      // Changing role (only while the profile is a draft) resets role-specific fields.
      setProRole: (role) => {
        const pro = stateRef.current.pro
        const base = emptyProfile(role, { name: pro.profile.name, city: pro.profile.city })
        dispatch({
          type: 'updatePro',
          patch: { role, kyc: {}, profile: { ...pro.profile, specialty: base.specialty, price: base.price, services: base.services, licenceNo: '' } },
        })
      },

      updatePro: (patch) => dispatch({ type: 'updatePro', patch }),
      updateProProfile: (patch) => dispatch({ type: 'updateProProfile', patch }),
      submitPro: () => dispatch({ type: 'updatePro', patch: { status: 'pending', submittedAt: now() } }),

      // Stand-in for the admin panel's KYC approval.
      approvePro: () => {
        const pro = stateRef.current.pro
        if (!pro) return
        const already = stateRef.current.orders.some((o) => o.providerId === pro.id)
        dispatch({ type: 'updatePro', patch: { status: 'approved', approvedAt: now() } })
        if (!already) {
          const demo = demoActivity(pro)
          dispatch({ type: 'addConversations', list: demo.conversations })
          dispatch({ type: 'addOrders', list: demo.orders })
        }
      },

      proSendText: (convoId, text) => {
        dispatch({ type: 'addMessage', convoId, message: { from: 'provider', type: 'text', text } })
        const convo = getConvo(convoId)
        if (convo.client) {
          const n = convo.messages.filter((m) => m.from === 'client' && m.type === 'text').length
          say('client', convoId, { type: 'text', text: clientReplies[n % clientReplies.length] })
        }
      },

      // Provider sends a formal offer (Fiverr-style). Demo clients accept it.
      proSendOffer: (convoId, amount, service, text) => {
        const convo = getConvo(convoId)
        convo.messages
          .filter((m) => m.type === 'offer' && m.status === 'pending')
          .forEach((m) => dispatch({ type: 'setOfferStatus', convoId, messageId: m.id, status: 'replaced' }))
        const messageId = uid('m')
        dispatch({ type: 'addMessage', convoId, message: { id: messageId, from: 'provider', type: 'offer', status: 'pending', amount, service, text } })
        if (convo.client) {
          setTyping((t) => ({ ...t, [convoId]: true }))
          setTimeout(() => {
            setTyping((t) => ({ ...t, [convoId]: false }))
            acceptOffer(convoId, messageId)
            dispatch({ type: 'addMessage', convoId, message: { from: 'client', type: 'text', text: 'Accepted! Thank you, see you then.' } })
          }, 2000)
        }
      },

      proReviewClient: (orderId, rating, text) => dispatch({ type: 'updateOrder', id: orderId, patch: { providerReview: { rating, text } } }),
      deletePro: () => dispatch({ type: 'deletePro' }),
    }
  }, [say])

  const value = useMemo(() => {
    const proId = state.pro?.id
    return {
      ...state,
      // Client views only see the signed-in client's own chats and orders.
      conversations: state.conversations.filter((c) => !c.client),
      orders: state.orders.filter((o) => !o.client),
      allOrders: state.orders,
      proConversations: proId ? state.conversations.filter((c) => c.providerId === proId) : [],
      proOrders: proId ? state.orders.filter((o) => o.providerId === proId) : [],
      typing,
      ...actions,
    }
  }, [state, typing, actions])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)
