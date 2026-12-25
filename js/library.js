// The exercise library offered when you add an exercise.
//
// data/library.json is a compact list built from the public-domain free-exercise-db
// project (see tools/build_library.py). Picking an exercise from it gives the new
// exercise a demo photo, target muscles and step-by-step form instructions.

import { escapeHtml } from './format.js'
import { MUSCLE_NAMES } from './muscles.js'

const DETAILS = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises'

let library = null
let loading = null

// Loaded once, the first time the name box is used.
export function loadLibrary() {
  loading ??= fetch('data/library.json')
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Library not found'))))
    .then((rows) => {
      library = rows.map((row) => ({ ...row, key: plain(row.name) }))
      return library
    })
    .catch(() => {
      loading = null // try again on the next use
      return []
    })
  return loading
}

// "Push-Ups" and "pushups" should find each other: compare letters and digits only.
const plain = (text) => text.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim()

export function searchLibrary(query, limit = 12) {
  const words = plain(query).split(' ').filter(Boolean)
  if (!library || plain(query).length < 2) return []
  const matches = []
  for (const row of library) {
    const squashed = row.key.replaceAll(' ', '')
    if (!words.every((w) => row.key.includes(w) || squashed.includes(w))) continue
    // Names that start with what was typed come first, then shorter names.
    const rank = (row.key.startsWith(words[0]) ? 0 : 1000) + row.key.length
    matches.push({ row, rank })
  }
  return matches
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map((m) => m.row)
}

export function libraryExercise(id) {
  return library?.find((row) => row.id === id) ?? null
}

export function suggestionList(rows) {
  return rows
    .map((row) => {
      const muscles = row.t.map((key) => MUSCLE_NAMES[key]).join(', ')
      const detail = [muscles, row.eq].filter(Boolean).join(' · ')
      return `
        <button type="button" class="suggestion" data-lib-pick="${escapeHtml(row.id)}">
          <strong>${escapeHtml(row.name)}</strong>
          <small>${escapeHtml(detail)}</small>
        </button>`
    })
    .join('')
}

// Everything a picked exercise adds to a plain custom exercise.
// The form steps are fetched now and saved, so they also show without internet later.
export async function libraryDetails(id) {
  const row = libraryExercise(id)
  if (!row) return {}
  const details = { demo: row.id, target: row.t, assist: row.a, tips: [] }
  try {
    const res = await fetch(`${DETAILS}/${row.id}.json`, { signal: AbortSignal.timeout(6000) })
    if (res.ok) details.tips = (await res.json()).instructions ?? []
  } catch {
    // No internet or a slow connection: add the exercise without the steps.
  }
  return details
}
