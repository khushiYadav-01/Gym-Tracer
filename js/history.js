import { DAYS } from './data.js'
import { sessionDates, getSession, getExercise, allDayExercises } from './store.js'
import { niceDate, setText, escapeHtml } from './format.js'

// Which training days a session covered, e.g. "Chest" or "Chest + Arms".
function dayNames(entries) {
  const ids = new Set(entries.map((e) => e.exId))
  const matches = (d) => allDayExercises(d.id).filter((id) => ids.has(id)).length
  const names = DAYS.filter((d) => matches(d) > 0)
    // A shared exercise (Cable Push Down) should not label a Chest session as Arms too.
    .filter((d, _, all) => all.length === 1 || matches(d) > 1)
    .map((d) => d.name)
  return names.join(' + ')
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

function sessionCard(date) {
  const entries = getSession(date)
  const setCount = entries.reduce((n, e) => n + e.sets.length, 0)
  const rows = entries
    .map(({ exId, sets }) => {
      const ex = getExercise(exId)
      if (!ex) return ''
      return `<li><span>${escapeHtml(ex.name)}</span><span>${sets.map((s) => setText(ex, s)).join(' · ')}</span></li>`
    })
    .join('')
  return `
    <article class="card">
      <div class="card-head">
        <div>
          <div class="session-days">${dayNames(entries) || 'Workout'}</div>
          <h3>${niceDate(date)}</h3>
        </div>
        <span class="tag">${plural(entries.length, 'exercise')} · ${plural(setCount, 'set')}</span>
      </div>
      <ul class="rows">${rows}</ul>
      <button class="danger" data-delete-session="${date}">Delete this session</button>
    </article>`
}

export function historyView() {
  const dates = sessionDates()
  if (!dates.length) {
    return `
      <h2 class="section-title">History</h2>
      <div class="empty">No workouts logged yet. Enter your weights on the Workout page and they will show up here.</div>`
  }
  return `
    <h2 class="section-title">History</h2>
    <p class="muted">${dates.length} session${dates.length === 1 ? '' : 's'} logged</p>
    <div class="cards" style="margin-top:12px">${dates.map(sessionCard).join('')}</div>`
}
