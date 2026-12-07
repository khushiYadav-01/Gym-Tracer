// Small helpers for showing dates and sets as text.

export function niceDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// "5 kg × 12", "15 reps", "45 sec"
export function setText(ex, set) {
  if (ex.type === 'weight') {
    if (set.w && set.r) return `${set.w} kg × ${set.r}`
    return set.w ? `${set.w} kg` : `${set.r} reps`
  }
  if (ex.type === 'time') return `${set.r} ${ex.unit}`
  return `${set.r} reps`
}

export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
}
