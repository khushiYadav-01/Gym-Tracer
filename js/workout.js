import { DAYS } from './data.js'
import { getSets, lastSession, today, getExercise, dayExercises, hiddenCount } from './store.js'
import { niceDate, setText, escapeHtml } from './format.js'
import { demo } from './media.js'
import { muscleMap } from './muscles.js'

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

// Built-in exercises have short hand-written tips. Exercises picked from the library
// carry the library's own steps, which are outside text and so are escaped.
function formTips(ex, fromLibrary) {
  if (!ex.tips?.length) return ''
  const steps = ex.tips.map((t) => `<li>${fromLibrary ? escapeHtml(t) : t}</li>`).join('')
  return `
    <details class="tips">
      <summary>${fromLibrary ? 'How to do it' : 'Form tips'}</summary>
      <ol>${steps}</ol>
      ${ex.avoid ? `<p class="avoid"><strong>Avoid:</strong> ${ex.avoid}</p>` : ''}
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
  const ex = getExercise(exId)
  const saved = getSets(state.date, exId)
  const extra = state.extraSets[exId] ?? 0
  const count = Math.max(MIN_SETS, saved.length) + extra
  const rows = Array.from({ length: count }, (_, i) => setRow(exId, ex, saved[i], i)).join('')
  const media = demo(ex) + muscleMap(ex)
  return `
    <article class="card">
      <div class="card-head">
        <h3><span class="num">${index + 1}</span>${escapeHtml(ex.name)}</h3>
        <span class="tag">${TYPE_LABEL[ex.type]}</span>
      </div>
      <div class="card-body ${media ? 'with-media' : ''}">
        ${media ? `<div class="media">${media}</div>` : ''}
        <div>
          ${lastTime(exId, ex, state.date)}
          <div class="sets">${rows}</div>
          <div class="card-actions">
            <button class="link" data-add-set="${exId}">+ Add set</button>
            <button class="danger" data-remove-ex="${exId}">Remove</button>
          </div>
          ${formTips(ex, exId.startsWith('custom-'))}
        </div>
      </div>
    </article>`
}

function addExerciseForm(dayId) {
  const hidden = hiddenCount(dayId)
  return `
    <form class="card add-form" id="add-exercise">
      <h3>Add an exercise</h3>
      <p class="add-help">Type a name and pick it from the list to get its photo, target muscles and form steps. Not in the list? Just type your own name.</p>
      <input type="hidden" name="lib" />
      <div class="add-row">
        <input class="select" name="name" maxlength="60" placeholder="Search, e.g. hammer curl" autocomplete="off" required />
        <select class="select" name="type">
          <option value="weight">Weight × Reps</option>
          <option value="reps">Reps only</option>
          <option value="time">Timed (sec)</option>
        </select>
        <button class="primary" type="submit">Add</button>
      </div>
      <div class="suggestions" id="lib-suggestions" hidden></div>
      <p class="add-note" id="lib-note" hidden></p>
    </form>
    ${hidden ? `<button class="link" data-restore-day="${dayId}">Bring back ${hidden} removed exercise${hidden === 1 ? '' : 's'}</button>` : ''}`
}

export function workoutView(state) {
  const day = DAYS.find((d) => d.id === state.dayId)
  const exercises = dayExercises(day.id)
  return `
    ${dayTabs(state)}
    <div class="day-head">
      <div>
        <h2>Day ${day.id} · ${day.name}</h2>
        <p class="muted">${day.focus} · ${exercises.length} exercises</p>
      </div>
      <label class="date">
        <span>Workout date</span>
        <input type="date" id="workout-date" value="${state.date}" max="${today()}" />
      </label>
    </div>
    <p class="save-note" id="save-note">Entries save automatically as you type.</p>
    <div class="cards">${exercises.map((id, i) => exerciseCard(id, i, state)).join('')}</div>
    ${addExerciseForm(day.id)}`
}
