// All workout data lives in this browser's localStorage. Nothing is sent to a server.
//
// Shape: {
//   logs:   { 'YYYY-MM-DD': { exerciseId: [{ w: '5', r: '12' }, ...] } },
//   custom: { exerciseId: { name, type, unit, dayId } },   exercises you added
//   hidden: { dayId: [exerciseId, ...] },                  exercises you removed from a day
// }
// For 'reps' and 'time' exercises only `r` is used (reps, seconds or minutes).

import { DAYS, EXERCISES } from './data.js'

const KEY = 'gym-tracker-v1'

function read() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY))
    if (data && typeof data.logs === 'object') {
      data.custom ??= {}
      data.hidden ??= {}
      return data
    }
  } catch {
    // Unreadable or blocked storage: start empty.
  }
  return { logs: {}, custom: {}, hidden: {} }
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

// ---------- Exercise list (built-in + your own) ----------

export function getExercise(exId) {
  return EXERCISES[exId] ?? data.custom[exId] ?? null
}

// Every exercise that belongs to a day, including ones removed from view.
export function allDayExercises(dayId) {
  const builtIn = DAYS.find((d) => d.id === dayId)?.exercises ?? []
  const added = Object.keys(data.custom).filter((id) => data.custom[id].dayId === dayId)
  return [...builtIn, ...added]
}

// The exercises shown on the Workout page for a day.
export function dayExercises(dayId) {
  const hidden = data.hidden[dayId] ?? []
  return allDayExercises(dayId).filter((id) => !hidden.includes(id))
}

export function hiddenCount(dayId) {
  return (data.hidden[dayId] ?? []).length
}

export function addExercise(dayId, name, type) {
  const id = `custom-${Date.now().toString(36)}`
  data.custom[id] = { name, type, dayId, ...(type === 'time' ? { unit: 'sec' } : {}) }
  persist()
  return id
}

// Removing only hides the exercise from the day; logged sessions are kept.
export function hideExercise(dayId, exId) {
  const hidden = (data.hidden[dayId] ??= [])
  if (!hidden.includes(exId)) hidden.push(exId)
  return persist()
}

export function restoreDay(dayId) {
  delete data.hidden[dayId]
  return persist()
}

// ---------- Backup ----------

export function exportData() {
  return JSON.stringify({ app: 'gym-tracker', version: 1, exportedAt: new Date().toISOString(), ...data }, null, 2)
}

const num = (v) => (v === '' || v == null || !(Number(v) >= 0) ? '' : String(v))

// Replace everything with the contents of a backup file.
// Returns the number of sessions restored, or throws if the file is not a backup.
export function importData(text) {
  const input = JSON.parse(text)
  if (!input || typeof input.logs !== 'object' || Array.isArray(input.logs)) throw new Error('Not a Gym Tracker backup')

  const logs = {}
  for (const [date, day] of Object.entries(input.logs)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !day || typeof day !== 'object') continue
    for (const [exId, sets] of Object.entries(day)) {
      if (!Array.isArray(sets)) continue
      const clean = sets.map((s) => ({ w: num(s?.w), r: num(s?.r) }))
      if (clean.some(isFilled)) (logs[date] ??= {})[exId] = clean
    }
  }

  const custom = {}
  for (const [id, ex] of Object.entries(input.custom ?? {})) {
    const dayId = Number(ex?.dayId)
    if (typeof ex?.name !== 'string' || !['weight', 'reps', 'time'].includes(ex.type) || !DAYS.some((d) => d.id === dayId)) continue
    custom[id] = { name: ex.name.slice(0, 40), type: ex.type, dayId, ...(ex.type === 'time' ? { unit: 'sec' } : {}) }
  }

  const hidden = {}
  for (const [dayId, ids] of Object.entries(input.hidden ?? {})) {
    if (Array.isArray(ids)) hidden[dayId] = ids.filter((id) => typeof id === 'string')
  }

  data.logs = logs
  data.custom = custom
  data.hidden = hidden
  persist()
  return Object.keys(logs).length
}
