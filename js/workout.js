import { DAYS, EXERCISES } from './data.js'
import { getSets, lastSession, today } from './store.js'
import { niceDate, setText, escapeHtml } from './format.js'

const TYPE_LABEL = {
  weight: 'Weight × Reps',
  reps: 'Reps only',
  time: 'Timed',
}

const MIN_SETS = 3

function dayTabs(state) {
  return `<div class="days">${DAYS.map(
    (d) => `
      <button class="day ${d.id === state.dayId ? 'active' : ''}" data-day="${d.id}">
        <small>Day ${d.id}</small><strong>${d.name}</strong>
      </button>`,
  ).join('')}</div>`
}

function formTips(ex) {
  return `
    <details class="tips">
      <summary>Form tips</summary>
      <ol>${ex.tips.map((t) => `<li>${t}</li>`).join('')}</ol>
      <p class="avoid"><strong>Avoid:</strong> ${ex.avoid}</p>
    </details>`
}

function box(exId, setIndex, field, value, label) {
  return `
    <label class="box">
      <input type="number" inputmode="decimal" min="0" step="any" placeholder="0"
        data-ex="${exId}" data-set="${setIndex}" data-field="${field}" value="${escapeHtml(value ?? '')}" />
      <span>${label}</span>
    </label>`
}

function setRow(exId, ex, set, setIndex) {
  const boxes =
    ex.type === 'weight'
      ? `${box(exId, setIndex, 'w', set?.w, 'kg')}<span class="times">×</span>${box(exId, setIndex, 'r', set?.r, 'reps')}`
      : box(exId, setIndex, 'r', set?.r, ex.type === 'time' ? ex.unit : 'reps')
  return `<div class="set"><span class="set-name">Set ${setIndex + 1}</span>${boxes}</div>`
}

function lastTime(exId, ex, date) {
  const last = lastSession(exId, date)
  if (!last) return `<p class="last">No earlier entry yet — this will be your first.</p>`
  return `<p class="last"><strong>Last time</strong> (${niceDate(last.date)}): ${last.sets
    .map((s) => setText(ex, s))
    .join(' · ')}</p>`
}

function exerciseCard(exId, index, state) {
  const ex = EXERCISES[exId]
  const saved = getSets(state.date, exId)
  const extra = state.extraSets[exId] ?? 0
  const count = Math.max(MIN_SETS, saved.length) + extra
  const rows = Array.from({ length: count }, (_, i) => setRow(exId, ex, saved[i], i)).join('')
  return `
    <article class="card">
      <div class="card-head">
        <h3><span class="num">${index + 1}</span>${ex.name}</h3>
        <span class="tag">${TYPE_LABEL[ex.type]}</span>
      </div>
      ${lastTime(exId, ex, state.date)}
      <div class="sets">${rows}</div>
      <button class="link" data-add-set="${exId}">+ Add set</button>
      ${formTips(ex)}
    </article>`
}

export function workoutView(state) {
  const day = DAYS.find((d) => d.id === state.dayId)
  return `
    ${dayTabs(state)}
    <div class="day-head">
      <div>
        <h2>Day ${day.id} · ${day.name}</h2>
        <p class="muted">${day.focus} · ${day.exercises.length} exercises</p>
      </div>
      <label class="date">
        <span>Workout date</span>
        <input type="date" id="workout-date" value="${state.date}" max="${today()}" />
      </label>
    </div>
    <p class="save-note" id="save-note">Entries save automatically as you type.</p>
    <div class="cards">${day.exercises.map((id, i) => exerciseCard(id, i, state)).join('')}</div>`
}
