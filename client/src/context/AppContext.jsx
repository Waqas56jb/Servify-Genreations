import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { seedConversations, seedOrders, seedUser } from '../data/seed.js'
import { categoryByKey, getProvider } from '../data/providers.js'
import { uid } from '../utils/format.js'

const STORAGE_KEY = 'servify:client:v1'

const initialState = () => ({
  user: seedUser,
  signedIn: true,
  saved: ['d1', 'n2', 'w3'],
  conversations: seedConversations,
  orders: seedOrders,
  settings: { largeText: false, notifications: true, smsAlerts: true },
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

  const providerSays = useCallback((convoId, message, delay = 1400) => {
    setTyping((t) => ({ ...t, [convoId]: true }))
    setTimeout(() => {
      dispatch({ type: 'addMessage', convoId, message: { from: 'provider', ...message } })
      setTyping((t) => ({ ...t, [convoId]: false }))
    }, delay)
  }, [])

  // Conversations created in this tick are not in stateRef yet, so keep a fallback copy.
  const freshConvos = useRef({})
  const getConvo = (id) => stateRef.current.conversations.find((c) => c.id === id) || freshConvos.current[id]

  const actions = useMemo(
    () => ({
      toggleSaved: (id) => dispatch({ type: 'toggleSaved', id }),

      // Returns the conversation id with this provider, creating one if needed.
      startConversation: (providerId) => {
        const existing = stateRef.current.conversations.find((c) => c.providerId === providerId)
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
        const pool = textReplies[p.category]
        const count = convo.messages.filter((m) => m.from === 'provider').length
        providerSays(convoId, { type: 'text', text: pool[count % pool.length] })
      },

      // Client proposes a price (inDrive-style). The provider answers with a formal offer.
      sendProposal: (convoId, amount, text, service) => {
        dispatch({ type: 'addMessage', convoId, message: { from: 'client', type: 'proposal', amount, text, service } })
        const convo = getConvo(convoId)
        const p = getProvider(convo.providerId)
        const lastOffer = [...convo.messages].reverse().find((m) => m.type === 'offer' && m.status === 'pending')
        const chosen = p.services.find((s) => s.name === service) || p.services[0]
        const ref = lastOffer?.amount ?? chosen.price
        if (lastOffer) dispatch({ type: 'setOfferStatus', convoId, messageId: lastOffer.id, status: 'countered' })
        let offer
        if (amount >= ref * 0.9) offer = { amount, text: 'That works for me. Here is my offer \u2014 accept it to lock the order.' }
        else if (amount < ref * 0.5) offer = { amount: Math.round(ref * 0.85), text: 'That is too low for me, sorry. This is my best price:' }
        else offer = { amount: Math.round((amount + ref) / 2), text: 'Let\u2019s meet in the middle:' }
        providerSays(convoId, { type: 'offer', status: 'pending', service: lastOffer?.service || chosen.name, ...offer }, 1800)
      },

      acceptOffer: (convoId, messageId) => {
        const s = stateRef.current
        const convo = s.conversations.find((c) => c.id === convoId)
        const msg = convo.messages.find((m) => m.id === messageId)
        const p = getProvider(convo.providerId)
        const next = Math.max(...s.orders.map((o) => Number(o.id.replace('SV-', '')) || 1000)) + 1
        const id = `SV-${next}`
        const method = p.category === 'nutritionist' ? 'Bank transfer' : 'Cash'
        const scheduled = new Date(Date.now() + 86400000)
        scheduled.setHours(11, 0, 0, 0)
        dispatch({ type: 'setOfferStatus', convoId, messageId, status: 'accepted' })
        dispatch({
          type: 'addOrder',
          order: {
            id, providerId: p.id, convoId, service: msg.service, amount: msg.amount, status: 'confirmed',
            scheduledAt: scheduled.toISOString(), createdAt: now(), paymentMethod: method,
          },
        })
        dispatch({
          type: 'addMessage', convoId,
          message: {
            from: 'system', type: 'text',
            text: `Order ${id} locked at $${msg.amount}. ${categoryByKey[p.category].payment}.`,
          },
        })
        providerSays(convoId, { type: 'text', text: 'Thank you! Your order is confirmed. See you soon.' })
        return id
      },

      declineOffer: (convoId, messageId) => {
        dispatch({ type: 'setOfferStatus', convoId, messageId, status: 'declined' })
        providerSays(convoId, { type: 'text', text: 'No problem. Send me your price and we can work something out.' })
      },

      // Cash flow: the provider marks the job done after collecting payment.
      completeOrder: (orderId) => {
        const o = stateRef.current.orders.find((x) => x.id === orderId)
        dispatch({ type: 'updateOrder', id: orderId, patch: { status: 'completed', completedAt: now() } })
        if (o?.convoId)
          dispatch({ type: 'addMessage', convoId: o.convoId, message: { from: 'system', type: 'text', text: `Order ${orderId} marked as completed. Please leave a review.` } })
      },

      submitReview: (orderId, rating, text) =>
        dispatch({
          type: 'updateOrder', id: orderId,
          patch: {
            status: 'reviewed',
            clientReview: { rating, text },
            providerReview: { rating: 5, text: 'Great client \u2014 clear instructions and very respectful. Thank you!' },
          },
        }),

      cancelOrder: (orderId) => dispatch({ type: 'updateOrder', id: orderId, patch: { status: 'cancelled' } }),
      updateUser: (patch) => dispatch({ type: 'updateUser', patch }),
      updateSettings: (patch) => dispatch({ type: 'updateSettings', patch }),
      signIn: () => dispatch({ type: 'signIn' }),
      signOut: () => dispatch({ type: 'signOut' }),
      resetDemo: () => dispatch({ type: 'reset' }),
    }),
    [providerSays]
  )

  const value = useMemo(() => ({ ...state, typing, ...actions }), [state, typing, actions])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)
