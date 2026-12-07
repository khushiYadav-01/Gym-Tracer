import { DAYS } from './data.js'

const state = {
  view: 'workout',
  dayId: 1,
}

const viewEl = document.getElementById('view')
const navEl = document.getElementById('nav')

function dayTabs() {
  return `<div class="days">${DAYS.map(
    (d) => `
      <button class="day ${d.id === state.dayId ? 'active' : ''}" data-day="${d.id}">
        <small>Day ${d.id}</small><strong>${d.name}</strong>
      </button>`,
  ).join('')}</div>`
}

function workoutView() {
  const day = DAYS.find((d) => d.id === state.dayId)
  return `
    ${dayTabs()}
    <div class="day-head">
      <h2>Day ${day.id} · ${day.name}</h2>
      <p class="muted">${day.focus}</p>
    </div>`
}

const views = {
  workout: workoutView,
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
