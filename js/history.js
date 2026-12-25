import { DAYS } from './data.js'
import { sessionDates, getSession, getExercise, allDayExercises, today } from './store.js'
import { niceDate, escapeHtml } from './format.js'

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

// One set in the table: the main number on top, the detail under it.
// Weight exercises show "5 kg" over "12 reps", like the Wt. / Reps boxes on a gym card.
function setCell(ex, set) {
  if (!set) return '<td class="none">–</td>'
  if (ex.type === 'time') return `<td><strong>${set.r}</strong><small>${ex.unit}</small></td>`
  if (ex.type === 'reps' || !set.w) return `<td><strong>${set.r}</strong><small>reps</small></td>`
  return `<td><strong>${set.w} kg</strong><small>${set.r ? `${set.r} reps` : '&nbsp;'}</small></td>`
}

function sessionCard(date) {
  const entries = getSession(date).filter((e) => getExercise(e.exId))
  const setCount = entries.reduce((n, e) => n + e.sets.length, 0)
  const columns = Math.max(3, ...entries.map((e) => e.sets.length))
  const head = Array.from({ length: columns }, (_, i) => `<th scope="col">Set ${i + 1}</th>`).join('')
  const rows = entries
    .map(({ exId, sets }) => {
      const ex = getExercise(exId)
      const cells = Array.from({ length: columns }, (_, i) => setCell(ex, sets[i])).join('')
      return `<tr><th scope="row">${escapeHtml(ex.name)}</th>${cells}</tr>`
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
      <div class="table-scroll">
        <table class="session-table">
          <thead><tr><th scope="col">Exercise</th>${head}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <button class="danger" data-delete-session="${date}">Delete this session</button>
    </article>`
}

// Your data lives only in this browser, so a backup file is the way to keep or move it.
function backupCard(hasData) {
  return `
    <article class="card backup">
      <h3>Backup</h3>
      <p class="muted">Your workouts are stored only in this browser. Download a backup file to keep them safe or to move them to another phone or laptop.</p>
      <div class="backup-actions">
        <button class="primary" data-export ${hasData ? '' : 'disabled'}>Download backup</button>
        <label class="ghost">
          Restore from backup
          <input type="file" id="import-file" accept="application/json,.json" hidden />
        </label>
      </div>
      <p class="save-note" id="backup-note"></p>
    </article>`
}

// ---------- Calendar ----------

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const pad = (n) => String(n).padStart(2, '0')

// Move a 'YYYY-MM' month forward or back by a number of months.
export function shiftMonth(month, by) {
  const [y, m] = month.split('-').map(Number)
  const d = new Date(y, m - 1 + by, 1)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`
}

function monthTitle(month) {
  const [y, m] = month.split('-').map(Number)
  return new Date(y, m - 1, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
}

// The date and month the History page shows: what the user picked,
// otherwise the most recent workout, otherwise today.
export function historySelection(state) {
  const date = state.historyDate ?? sessionDates()[0] ?? today()
  return { date, month: state.historyMonth ?? date.slice(0, 7) }
}

function calendar(month, selected, logged) {
  const [y, m] = month.split('-').map(Number)
  const daysInMonth = new Date(y, m, 0).getDate()
  const blanks = (new Date(y, m - 1, 1).getDay() + 6) % 7 // weeks start on Monday
  const now = today()

  const cells = Array.from({ length: daysInMonth }, (_, i) => {
    const date = `${month}-${pad(i + 1)}`
    const has = logged.has(date)
    const classes = ['cal-day', has && 'has', date === selected && 'selected', date === now && 'today'].filter(Boolean).join(' ')
    const label = `${niceDate(date)}${has ? ', workout logged' : ''}`
    return `<button class="${classes}" data-cal-date="${date}" aria-label="${label}" aria-pressed="${date === selected}" ${date > now ? 'disabled' : ''}>${i + 1}</button>`
  }).join('')

  const inMonth = [...logged].filter((d) => d.startsWith(month)).length
  return `
    <article class="card calendar">
      <div class="cal-head">
        <button class="cal-nav" data-cal-nav="-1" aria-label="Previous month">‹</button>
        <div>
          <h3>${monthTitle(month)}</h3>
          <p class="muted">${inMonth ? plural(inMonth, 'workout') : 'No workouts'} this month</p>
        </div>
        <button class="cal-nav" data-cal-nav="1" aria-label="Next month" ${month >= now.slice(0, 7) ? 'disabled' : ''}>›</button>
      </div>
      <div class="cal-grid cal-week">${WEEKDAYS.map((d) => `<span>${d}</span>`).join('')}</div>
      <div class="cal-grid">${'<span></span>'.repeat(blanks)}${cells}</div>
      <div class="cal-foot">
        <span class="cal-key"><i class="has"></i>Workout logged</span>
        <button class="link" data-cal-today>Go to today</button>
      </div>
    </article>`
}

function emptyDay(date) {
  return `
    <article class="card empty-day">
      <h3>${niceDate(date)}</h3>
      <p class="muted">No workout logged on this date.</p>
      <button class="primary" data-log-date="${date}">Log a workout for this date</button>
    </article>`
}

export function historyView(state) {
  const dates = sessionDates()
  const logged = new Set(dates)
  const { date, month } = historySelection(state)
  return `
    <h2 class="section-title">History</h2>
    <p class="muted">Pick a date on the calendar to see that day's workout. ${plural(dates.length, 'session')} logged in total.</p>
    ${calendar(month, date, logged)}
    <div class="cards" style="margin-top:12px">${logged.has(date) ? sessionCard(date) : emptyDay(date)}</div>
    ${backupCard(dates.length > 0)}`
}
