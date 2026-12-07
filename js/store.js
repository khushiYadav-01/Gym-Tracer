// All workout data lives in this browser's localStorage. Nothing is sent to a server.
//
// Shape: { logs: { 'YYYY-MM-DD': { exerciseId: [{ w: '5', r: '12' }, ...] } } }
// For 'reps' and 'time' exercises only `r` is used (reps, seconds or minutes).

const KEY = 'gym-tracker-v1'

function read() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY))
    if (data && typeof data.logs === 'object') return data
  } catch {
    // Unreadable or blocked storage: start empty.
  }
  return { logs: {} }
}

const data = read()

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

export function today() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function isFilled(set) {
  return Boolean(set && (set.w || set.r))
}

export function getSets(date, exId) {
  return data.logs[date]?.[exId] ?? []
}

// Save one box (weight or reps) of one set. Empty sessions are removed again.
export function setValue(date, exId, setIndex, field, value) {
  const day = (data.logs[date] ??= {})
  const sets = (day[exId] ??= [])
  while (sets.length <= setIndex) sets.push({ w: '', r: '' })
  sets[setIndex][field] = value

  while (sets.length && !isFilled(sets[sets.length - 1])) sets.pop()
  if (!sets.length) delete day[exId]
  if (!Object.keys(day).length) delete data.logs[date]
  return persist()
}

// The most recent earlier session of this exercise, or null.
export function lastSession(exId, beforeDate) {
  const dates = Object.keys(data.logs)
    .filter((d) => d < beforeDate && data.logs[d][exId]?.some(isFilled))
    .sort()
  if (!dates.length) return null
  const date = dates[dates.length - 1]
  return { date, sets: data.logs[date][exId].filter(isFilled) }
}

// ---------- History ----------

// Dates that have at least one entry, newest first.
export function sessionDates() {
  return Object.keys(data.logs).sort().reverse()
}

// [{ exId, sets }] for one date, filled sets only.
export function getSession(date) {
  return Object.entries(data.logs[date] ?? {})
    .map(([exId, sets]) => ({ exId, sets: sets.filter(isFilled) }))
    .filter((entry) => entry.sets.length)
}

export function deleteSession(date) {
  delete data.logs[date]
  return persist()
}

// Every session of one exercise, oldest first: [{ date, sets }]
export function exerciseHistory(exId) {
  return Object.keys(data.logs)
    .sort()
    .map((date) => ({ date, sets: (data.logs[date][exId] ?? []).filter(isFilled) }))
    .filter((entry) => entry.sets.length)
}
