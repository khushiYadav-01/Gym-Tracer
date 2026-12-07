import { workoutView } from './workout.js'

const state = {
  view: 'workout',
  dayId: 1,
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
    render()
  }
})

render()
