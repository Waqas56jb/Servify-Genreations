// Accepts an Unsplash photo id, or a full URL / uploaded data URL (provider photos).
export const img = (id, w = 800, h) =>
  !id
    ? ''
    : /^(data:|https?:|blob:)/.test(id)
      ? id
      : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`

export const money = (n) => `$${Number(n).toLocaleString('en-US')}`

export const formatDate = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(iso).toLocaleDateString('en-US', opts)

export const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

export const formatDateTime = (iso) =>
  `${formatDate(iso, { weekday: 'short', day: 'numeric', month: 'short' })} · ${formatTime(iso)}`

export const timeAgo = (iso) => {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  if (s < 604800) return `${Math.floor(s / 86400)}d ago`
  return formatDate(iso, { day: 'numeric', month: 'short' })
}

export const uid = (prefix = 'id') => `${prefix}_${Math.random().toString(36).slice(2, 9)}`

export const greeting = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}
