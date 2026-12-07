import { workoutView } from './workout.js'
import { setValue, today } from './store.js'

const state = {
  view: 'workout',
  dayId: 1,
  date: today(),
  extraSets: {}, // extra empty set rows added with "+ Add set", per exercise
}

const viewEl = document.getElementById('view')
const navEl = document.getElementById('nav')

const views = {
  workout: () => workoutView(state),
  history: () => `<p class="muted">Your past sessions will show here.</p>`,
  progress: () => `<p class="muted">Your progress charts will show here.</p>`,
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

viewEl.addEventListener('change', (e) => {
  if (e.target.id === 'workout-date' && e.target.value) {
    state.date = e.target.value > today() ? today() : e.target.value
    state.extraSets = {}
    render()
  }
})

render()
