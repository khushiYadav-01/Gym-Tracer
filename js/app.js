import { workoutView } from './workout.js'
import { historyView } from './history.js'
import { progressView } from './progress.js'
import { setValue, deleteSession, today, getExercise, addExercise, hideExercise, restoreDay } from './store.js'
import { niceDate } from './format.js'

const state = {
  view: 'workout',
  dayId: 1,
  date: today(),
  extraSets: {}, // extra empty set rows added with "+ Add set", per exercise
  progressEx: null, // exercise shown on the Progress page
}

const viewEl = document.getElementById('view')
const navEl = document.getElementById('nav')

const views = {
  workout: () => workoutView(state),
  history: () => historyView(),
  progress: () => progressView(state),
}

function render() {
  for (const btn of navEl.querySelectorAll('button')) {
    btn.classList.toggle('active', btn.dataset.view === state.view)
  }
  viewEl.innerHTML = views[state.view]()
}

navEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-view]')
  if (!btn) return
  state.view = btn.dataset.view
  render()
})

viewEl.addEventListener('click', (e) => {
  const dayBtn = e.target.closest('[data-day]')
  if (dayBtn) {
    state.dayId = Number(dayBtn.dataset.day)
    state.extraSets = {}
    render()
    return
  }

  const addSet = e.target.closest('[data-add-set]')
  if (addSet) {
    const exId = addSet.dataset.addSet
    state.extraSets[exId] = (state.extraSets[exId] ?? 0) + 1
    render()
    return
  }

  const remove = e.target.closest('[data-remove-ex]')
  if (remove) {
    const exId = remove.dataset.removeEx
    const name = getExercise(exId)?.name ?? 'this exercise'
    if (confirm(`Remove ${name} from this day? Your logged sessions stay in History.`)) {
      hideExercise(state.dayId, exId)
      render()
    }
    return
  }

  const restore = e.target.closest('[data-restore-day]')
  if (restore) {
    restoreDay(state.dayId)
    render()
    return
  }

  const del = e.target.closest('[data-delete-session]')
  if (del) {
    const date = del.dataset.deleteSession
    if (confirm(`Delete the session of ${niceDate(date)}? This cannot be undone.`)) {
      deleteSession(date)
      render()
    }
  }
})

// Save each weight / reps box as it is typed, without redrawing the page.
viewEl.addEventListener('input', (e) => {
  const input = e.target.closest('input[data-ex]')
  if (!input) return
  const value = input.value.trim()
  if (value !== '' && !(Number(value) >= 0)) return
  const ok = setValue(state.date, input.dataset.ex, Number(input.dataset.set), input.dataset.field, value)
  const note = document.getElementById('save-note')
  if (note) {
    note.textContent = ok ? 'Saved ✓' : 'Could not save — browser storage is blocked or full.'
    note.classList.toggle('error', !ok)
  }
})

viewEl.addEventListener('submit', (e) => {
  if (e.target.id !== 'add-exercise') return
  e.preventDefault()
  const form = new FormData(e.target)
  const name = String(form.get('name')).trim()
  if (!name) return
  addExercise(state.dayId, name, form.get('type'))
  render()
})

viewEl.addEventListener('change', (e) => {
  if (e.target.id === 'progress-exercise') {
    state.progressEx = e.target.value
    render()
    return
  }
  if (e.target.id === 'workout-date' && e.target.value) {
    state.date = e.target.value > today() ? today() : e.target.value
    state.extraSets = {}
    render()
  }
})

render()
